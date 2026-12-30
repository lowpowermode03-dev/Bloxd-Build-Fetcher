export const id = 153;
export const ids = [150, 153];
export const modules = {
  45058: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      LobbyManageView: () => gw
    });
    var pK = iK(59),
      aK = iK(2004),
      AK = iK(43153),
      XK = iK(5021),
      VK = iK(5028),
      rK = iK(42995),
      QK = iK(1340),
      WK = iK.n(QK),
      UK = iK(1496),
      vK = iK(39849),
      sK = iK(1884),
      jK = iK(1988),
      tK = iK(1143);
    var RK = iK(2796),
      cK = iK(3985),
      PK = iK(1974),
      uK = iK(42790),
      YK = iK(3974),
      qK = iK(3931),
      gK = iK(2789),
      IK = iK(42895),
      LK = iK(2198),
      HK = iK(6021),
      hK = iK(43146),
      NK = iK(2713),
      bK = iK(2337),
      CK = iK(1368);

    function DK(KK) {
      let {
        status: wK
      } = KK;
      return (0, CK.jsx)("span", {
        className: WK()("LobbyManageStatus", {
          LobbyManageStatusRefused: !wK.ok
        }),
        children: (0, CK.jsx)(NK.b, {
          text: wK.text
        })
      })
    }

    function JK(KK) {
      let {
        names: wK,
        cap: iK,
        filterFrom: aK,
        moreLabel: AK,
        reveal: XK = null,
        renderRow: VK
      } = KK;
      const {
        t: rK
      } = (0, UK.C)(), [QK, WK] = (0, pK.useState)(!1), [vK, jK] = (0, pK.useState)(""), tK = QK || null !== XK && wK.indexOf(XK) >= iK, RK = (tK || wK.length <= iK) && null !== aK && wK.length > aK, PK = vK.trim().toLowerCase();
      let uK = tK ? wK : wK.slice(0, iK);
      return RK && "" !== PK && (uK = uK.filter((KK => KK.toLowerCase().includes(PK)))), (0, CK.jsxs)(CK.Fragment, {
        children: [RK && (0, CK.jsx)(bK.d, {
          className: "LobbyManageFilter",
          placeholderText: rK("lobbyManage:findName"),
          ariaLabel: rK("lobbyManage:findName"),
          onValueChange: KK => {
            jK(KK)
          }
        }), uK.length > 0 && (0, CK.jsx)("div", {
          className: "PlayerRows",
          children: uK.map(((KK, wK) => VK(KK, uK.length - wK)))
        }), !tK && wK.length > iK && (0, CK.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, CK.jsx)(cK.e, {
            label: (0, CK.jsxs)(CK.Fragment, {
              children: [AK, " ", (0, CK.jsx)(sK.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              WK(!0)
            }
          })
        })]
      })
    }

    function MK(KK) {
      let {
        value: wK,
        placeholder: iK,
        ariaLabel: aK,
        maxLength: AK,
        wide: XK = !1,
        onSave: VK
      } = KK;
      const rK = (0, pK.useRef)(null),
        [QK, UK] = (0, pK.useState)(0),
        vK = (0, pK.useRef)(!0),
        sK = (0, pK.useRef)(null),
        jK = (0, pK.useRef)({
          value: wK,
          onSave: VK
        });
      jK.current = {
        value: wK,
        onSave: VK
      };
      const tK = () => {
        const KK = sK.current;
        sK.current = null, null !== KK && KK !== jK.current.value && jK.current.onSave(KK).then((() => {
          vK.current && UK((KK => KK + 1))
        }))
      };
      return (0, pK.useEffect)((() => {
        null === sK.current && rK.current && (rK.current.value = wK)
      }), [wK, QK]), (0, pK.useEffect)((() => () => {
        vK.current = !1, tK()
      }), []), (0, CK.jsx)("div", {
        className: WK()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: XK
        }),
        onBlur: tK,
        children: (0, CK.jsx)(bK.d, {
          domRef: rK,
          defaultValue: wK,
          placeholderText: iK,
          ariaLabel: aK,
          maxLength: AK,
          onValueChange: KK => {
            sK.current = KK
          },
          onEnter: tK
        })
      })
    }
    const OK = ["mod", "coOwner"],
      dK = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function fK(KK) {
      var wK, iK, AK, XK;
      let {
        name: VK,
        place: QK,
        openedIn: WK,
        isYou: vK,
        manage: jK,
        hiddenNames: tK,
        zIndex: RK
      } = KK;
      const {
        t: cK,
        selectedLanguage: NK
      } = (0, UK.C)(), [bK, JK] = (0, pK.useState)(null), {
        state: MK
      } = jK, fK = `player:${VK}`, eK = (0, uK.h)(QK, null !== MK.gamemodes), oK = jK.statusOf(fK), FK = jK.isPending(fK), ZK = (0, rK.g)(), xK = Date.now(), yK = KK => {
        var wK, iK;
        return null !== (wK = null === (iK = (KK => MK.roles.find((wK => wK.role === KK)))(KK)) || void 0 === iK ? void 0 : iK.label) && void 0 !== wK ? wK : KK
      }, zK = KK => {
        const wK = dK[KK];
        return void 0 === wK ? void 0 : cK(wK)
      }, SK = "here" === QK.section || "away" === QK.section ? QK.player : null, mK = null !== (wK = ZK.get("role")) && void 0 !== wK ? wK : null === SK || void 0 === SK ? void 0 : SK.role, TK = "here" === QK.section ? QK.player.id : null, GK = (0, gK.e)(VK), EK = null === TK ? null !== (iK = (0, qK.b)(VK)) && void 0 !== iK ? iK : (0, IK.h)(VK, null) : (0, qK.h)(TK, VK).playerSocialPreview, kK = function() {
        jK.send(...arguments)
      }, lK = (KK, wK) => {
        ZK.hold("role", KK, jK.send({
          type: "setRole",
          name: VK,
          role: KK
        }, fK, wK))
      };
      let nK = null;
      if ("ban" === (null === bK || void 0 === bK ? void 0 : bK.kind)) nK = cK("lobbyManageEntry:banConfirm", {
        playerName: VK
      });
      else if ("role" === (null === bK || void 0 === bK ? void 0 : bK.kind)) {
        var BK;
        nK = `${cK("lobbyManage:roleConfirm",{playerName:VK,role:yK(bK.role)})} ${null!==(BK=zK(bK.role))&&void 0!==BK?BK:""}`
      } else if (oK) nK = (0, CK.jsx)(DK, {
        status: oK
      });
      else if (vK) nK = cK("lobbyManage:you");
      else if ("here" === QK.section) "none" === QK.player.role && xK - QK.player.at < 6e5 && (nK = (0, hK.d)(cK, NK.code, "lobbyManage:joinedAgo", QK.player.at, xK));
      else if ("away" === QK.section) {
        if (QK.player.at > 0) {
          const KK = "kicked" === QK.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          nK = (0, hK.d)(cK, NK.code, KK, QK.player.at, xK)
        }
      } else "banned" === QK.section ? null !== QK.bannedAt && (nK = (0, hK.d)(cK, NK.code, "lobbyManage:bannedAgo", QK.bannedAt, xK)) : "banned" === WK && (nK = cK("lobbyManageEntry:unbanned"));
      return (0, CK.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": VK,
        children: (0, CK.jsxs)(YK.h, {
          playerSocialPreview: EK,
          isFriend: GK,
          onFriendRemoved: KK => {
            LK.c.removeFriendFromState(KK)
          },
          status: nK,
          opensProfileCard: !vK && (0, qK.l)(!0, VK, tK),
          zIndex: RK,
          children: [null !== bK && (0, CK.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === bK.kind && (0, CK.jsxs)(PK.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                JK(null), kK({
                  type: "ban",
                  name: VK
                }, fK)
              },
              children: [(0, CK.jsx)(sK.b, {
                name: "gavel"
              }), (0, CK.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: cK("lobbyManageEntry:ban")
              })]
            }), "role" === bK.kind && (0, CK.jsx)(PK.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: bK.role
              },
              onClick: () => {
                JK(null), lK(bK.role)
              },
              children: cK("lobbyManage:makeRole", {
                role: yK(bK.role)
              })
            }), (0, CK.jsx)(PK.h, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                JK(null)
              },
              children: cK("general:cancel")
            })]
          }), null === bK && (0, CK.jsxs)(CK.Fragment, {
            children: [(0, CK.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [eK.gamemode && null !== SK && (0, CK.jsx)(HK.d, {
                options: (null !== (AK = MK.gamemodes) && void 0 !== AK ? AK : []).map((KK => ({
                  value: KK.value,
                  label: (0, hK.b)(cK, KK.label, tK)
                }))),
                value: null !== (XK = ZK.get("gamemode")) && void 0 !== XK ? XK : SK.gamemode,
                disabled: FK,
                revealOnOpen: !0,
                onChange: KK => {
                  (0, aK.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: KK.value
                  }), ZK.hold("gamemode", KK.value, jK.send({
                    type: "setGamemode",
                    name: VK,
                    gamemode: KK.value
                  }, fK))
                }
              }), eK.roles.length > 0 && null !== SK && (0, CK.jsx)(HK.d, {
                options: [...MK.roles].reverse().filter((KK => eK.roles.includes(KK.role))).map((KK => ({
                  value: KK.role,
                  label: KK.label
                }))),
                value: "none" === mK ? void 0 : mK,
                placeholder: cK("lobbyManageEntry:giveRole"),
                disabled: FK,
                revealOnOpen: !0,
                onChange: KK => {
                  var wK;
                  (wK = KK.value) !== (null === SK || void 0 === SK ? void 0 : SK.role) && (OK.includes(wK) ? JK({
                    kind: "role",
                    role: wK
                  }) : ((0, aK.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: wK
                  }), lK(wK, zK(wK))))
                }
              }), null !== eK.fixedRole && (0, CK.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: yK(eK.fixedRole)
              })]
            }), (0, CK.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [eK.kick && (0, CK.jsxs)(PK.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${cK("lobbyManageEntry:kick")} ${VK}`,
                disabled: FK,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  kK({
                    type: "kick",
                    name: VK
                  }, fK)
                },
                children: [(0, CK.jsx)(sK.b, {
                  name: "person-falling-burst"
                }), (0, CK.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cK("lobbyManageEntry:kick")
                })]
              }), eK.ban && (0, CK.jsxs)(PK.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${cK("lobbyManageEntry:ban")} ${VK}`,
                disabled: FK,
                padDestructive: !0,
                onClick: () => {
                  JK({
                    kind: "ban"
                  })
                },
                children: [(0, CK.jsx)(sK.b, {
                  name: "gavel"
                }), (0, CK.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cK("lobbyManageEntry:ban")
                })]
              }), eK.unban && (0, CK.jsxs)(PK.h, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${cK("lobbyManageEntry:unban")} ${VK}`,
                disabled: FK,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  kK({
                    type: "unban",
                    name: VK
                  }, fK)
                },
                children: [(0, CK.jsx)(sK.b, {
                  name: "user-unlock"
                }), (0, CK.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: cK("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var eK = iK(3994);

    function oK(KK) {
      var wK, iK, aK, AK;
      let {
        manage: XK,
        focusRequest: VK,
        onFocused: rK
      } = KK;
      const {
        t: QK
      } = (0, UK.C)(), WK = (0, RK.k)("players"), vK = (0, RK.k)("hiddenPlayerNames"), jK = (0, pK.useRef)(null), {
        state: tK
      } = XK, YK = null === WK.localId ? null : null !== (wK = null === (iK = WK.byId[WK.localId]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : null, [qK] = (0, pK.useState)((() => (0, uK.p)(tK, YK))), gK = (0, uK.n)(qK, tK, YK), [IK, LK] = (0, pK.useState)(!1), HK = (0, uK.e)(tK, YK), hK = XK.statusOf("kickAll");
      (0, pK.useEffect)((() => {
        var KK, wK;
        if (null === VK) return;
        const iK = null === (KK = jK.current) || void 0 === KK ? void 0 : KK.querySelector(`[data-lobby-manage-row="${CSS.escape(VK.name)}"]`);
        null === iK || void 0 === iK || iK.scrollIntoView({
          block: "center"
        }), null === iK || void 0 === iK || null === (wK = iK.querySelector(".ProfilePreview")) || void 0 === wK || wK.focus({
          preventScroll: !0
        }), rK(VK.seq)
      }), [null === VK || void 0 === VK ? void 0 : VK.seq]);
      const NK = KK => (wK, iK) => (0, CK.jsx)(fK, {
        name: wK,
        place: (0, uK.c)(tK, wK),
        openedIn: KK,
        isYou: wK === YK,
        manage: XK,
        hiddenNames: vK,
        zIndex: iK
      }, wK);
      return (0, CK.jsxs)("div", {
        ref: jK,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [gK.here.length > 0 && (0, CK.jsxs)(eK.e, {
          className: "LobbyManageBox",
          children: [(0, CK.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, CK.jsx)(cK.e, {
              label: QK("lobbyManage:here"),
              meta: tK.here.length
            }), HK >= uK.o && !IK && (0, CK.jsxs)(PK.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: XK.isPending("kickAll"),
              onClick: () => {
                LK(!0)
              },
              children: [(0, CK.jsx)(sK.b, {
                name: "person-falling-burst"
              }), " ", QK("lobbyManage:kickAll")]
            })]
          }), IK && HK >= uK.o && (0, CK.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, CK.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: QK("lobbyManage:kickAllConfirm", {
                count: HK
              })
            }), (0, CK.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, CK.jsx)(PK.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  LK(!1), XK.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: QK("lobbyManage:kickAll")
              }), (0, CK.jsx)(PK.h, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  LK(!1)
                },
                children: QK("general:cancel")
              })]
            })]
          }), hK && (0, CK.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, CK.jsx)(DK, {
              status: hK
            })
          }), (0, CK.jsx)(JK, {
            names: gK.here,
            cap: gK.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: NK("here")
          })]
        }), gK.away.length > 0 && (0, CK.jsxs)(eK.e, {
          className: "LobbyManageBox",
          children: [(0, CK.jsx)(cK.e, {
            label: QK("lobbyManage:notHere"),
            meta: gK.away.length
          }), (0, CK.jsx)(JK, {
            names: gK.away,
            cap: 5,
            filterFrom: null,
            moreLabel: QK("lobbyManage:allCount", {
              count: gK.away.length
            }),
            reveal: null !== (aK = null === VK || void 0 === VK ? void 0 : VK.name) && void 0 !== aK ? aK : null,
            renderRow: NK("away")
          })]
        }), gK.banned.length > 0 && (0, CK.jsxs)(eK.e, {
          className: "LobbyManageBox",
          children: [(0, CK.jsx)(cK.e, {
            label: QK("lobbyManage:banned"),
            meta: gK.banned.length
          }), (0, CK.jsx)(JK, {
            names: gK.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: QK("lobbyManage:allCount", {
              count: gK.banned.length
            }),
            reveal: null !== (AK = null === VK || void 0 === VK ? void 0 : VK.name) && void 0 !== AK ? AK : null,
            renderRow: NK("banned")
          })]
        })]
      })
    }
    var FK = iK(8773),
      ZK = iK(42877),
      xK = iK(42891),
      yK = iK(42888),
      zK = iK(42880),
      SK = iK(3240),
      mK = iK(42900),
      TK = iK(42903);

    function GK(KK) {
      const wK = new Set;
      for (const iK of KK) wK.add(iK.toLowerCase());
      return wK
    }

    function EK(KK) {
      var wK, iK;
      let {
        state: aK,
        lobbyName: AK,
        listed: XK,
        isListed: VK,
        vI: rK,
        cD: QK,
        statusOf: WK
      } = KK;
      const {
        t: vK,
        selectedLanguage: sK
      } = (0, UK.C)(), jK = (0, LK.h)(), tK = (0, RK.k)("players"), PK = null === tK.localId ? null : null !== (wK = null === (iK = tK.byId[tK.localId]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : null, uK = (0, pK.useMemo)((() => (0, zK.g)(jK.friends, AK, aK.here.map((KK => KK.name)))), [jK.friends, AK, aK.here]), YK = new Map(uK.map((KK => [KK.friend.name.toLowerCase(), KK]))), gK = function(KK) {
        let {
          refused: wK,
          listed: iK,
          here: pK,
          friends: aK,
          excluded: AK
        } = KK;
        const XK = GK(AK),
          VK = KK => KK.filter((KK => {
            const wK = KK.toLowerCase();
            return !XK.has(wK) && (XK.add(wK), !0)
          }));
        return {
          added: [],
          refused: VK(wK),
          listed: VK(iK),
          suggested: VK([...pK, ...aK])
        }
      }({
        refused: aK.refused.map((KK => KK.name)),
        listed: XK,
        here: aK.here.map((KK => KK.name)),
        friends: uK.flatMap((KK => "here" === KK.place ? [] : [KK.friend.name])),
        excluded: [...null === PK ? [] : [PK], ...[...aK.here, ...aK.away].flatMap((KK => "none" === KK.role || (0, zK.k)(XK, KK.name) ? [] : [KK.name]))]
      }), [HK] = (0, pK.useState)(gK), [NK, bK] = (0, pK.useState)([]), MK = function(KK, wK, iK) {
        const pK = GK(iK),
          aK = GK([...iK, ...KK.refused, ...KK.listed, ...KK.suggested]),
          AK = iK => [...KK[iK].filter((KK => !pK.has(KK.toLowerCase()))), ...wK[iK].filter((KK => {
            const wK = KK.toLowerCase();
            return !aK.has(wK) && (aK.add(wK), !0)
          }))];
        return {
          added: [...iK],
          refused: AK("refused"),
          listed: AK("listed"),
          suggested: AK("suggested")
        }
      }(HK, gK, NK), OK = (KK, wK) => {
        var iK, pK;
        const AK = KK.toLowerCase(),
          XK = YK.get(AK),
          QK = aK.here.find((KK => KK.name.toLowerCase() === AK)),
          UK = aK.refused.find((KK => KK.name.toLowerCase() === AK)),
          jK = null !== (iK = null === WK || void 0 === WK ? void 0 : WK(KK)) && void 0 !== iK ? iK : null;
        let tK = null;
        jK ? tK = (0, CK.jsx)(DK, {
          status: jK
        }) : UK ? tK = (0, hK.d)(vK, sK.code, "lobbyManage:triedToJoinAgo", UK.at, Date.now()) : XK && QK ? tK = vK("lobbyManage:friendHere") : XK ? tK = "online" === XK.place ? vK("lobbyManage:friendOnline") : vK("lobbyManage:friend") : QK && (tK = vK("lobbyManage:hereStatus"));
        let RK = null !== (pK = null === XK || void 0 === XK ? void 0 : XK.friend) && void 0 !== pK ? pK : (0, IK.h)(KK, null);
        return !XK && null !== QK && void 0 !== QK && QK.id && (RK = (0, qK.h)(QK.id, QK.name).playerSocialPreview), (0, CK.jsx)(mK.c, {
          playerSocialPreview: RK,
          isFriend: void 0 !== XK,
          hideFriendBadge: !0,
          status: tK,
          zIndex: wK,
          wv: {
            on: VK(KK),
            onChange: wK => {
              rK(KK, wK)
            }
          }
        }, AK)
      }, dK = [...MK.added, ...MK.refused];
      return (0, CK.jsxs)(eK.e, {
        className: "LobbyManageBox",
        children: [(0, CK.jsx)(cK.e, {
          label: vK("worldSocial:whitelist"),
          meta: XK.length
        }), (0, CK.jsx)(TK.d, {
          label: vK("lobbyManage:add"),
          icon: "user-check",
          placeholder: vK("socialBar:enterPlayerName"),
          onSubmit: async KK => {
            const wK = await QK(KK);
            return wK.ok && bK((wK => [KK, ...wK])), wK
          }
        }), dK.length > 0 && (0, CK.jsx)("div", {
          className: "PlayerRows",
          children: dK.map(((KK, wK) => OK(KK, dK.length - wK)))
        }), (0, CK.jsx)(JK, {
          names: MK.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: vK("lobbyManage:allOnWhitelist", {
            count: MK.listed.length
          }),
          renderRow: OK
        }), (0, CK.jsx)(JK, {
          names: MK.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: vK("lobbyManage:allCount", {
            count: MK.suggested.length
          }),
          renderRow: OK
        })]
      })
    }

    function kK(KK) {
      let {
        manage: wK,
        listing: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), AK = (KK, iK) => ((0, aK.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: KK
      }), wK.send({
        type: "setListing",
        field: KK,
        value: iK
      }, `listing:${KK}`)), XK = KK => {
        const iK = wK.statusOf(`listing:${KK}`);
        return iK && !iK.ok && (0, CK.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, CK.jsx)(DK, {
            status: iK
          })
        })
      };
      return (0, CK.jsxs)(eK.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, CK.jsx)(cK.e, {
          label: pK("lobbyManage:inWorldsList")
        }), (0, CK.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, CK.jsx)("div", {
            className: "SliderText",
            children: pK("lobbyManage:description")
          }), (0, CK.jsx)(MK, {
            value: iK.description,
            ariaLabel: pK("lobbyManage:description"),
            wide: !0,
            onSave: KK => AK("description", KK)
          })]
        }), XK("description"), (0, CK.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, CK.jsx)("div", {
            className: "SliderText",
            children: pK("lobbyManage:emojis")
          }), (0, CK.jsx)(MK, {
            value: iK.emojis,
            ariaLabel: pK("lobbyManage:emojis"),
            onSave: KK => AK("emojis", KK)
          })]
        }), XK("emojis"), (0, CK.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, CK.jsx)("div", {
            className: "SliderText",
            children: pK("lobbyManage:colour")
          }), (0, CK.jsx)(lK, {
            value: iK.colour,
            ariaLabel: pK("lobbyManage:colour"),
            onSave: KK => {
              AK("colour", KK)
            }
          })]
        }), XK("colour")]
      })
    }

    function lK(KK) {
      let {
        value: wK,
        ariaLabel: iK,
        onSave: aK
      } = KK;
      const AK = (0, pK.useRef)(null),
        XK = (0, pK.useRef)({
          value: wK,
          onSave: aK
        });
      XK.current = {
        value: wK,
        onSave: aK
      };
      const VK = (0, pK.useRef)(null),
        rK = (0, pK.useRef)(!1),
        QK = KK => {
          rK.current && KK.value !== XK.current.value && KK.value !== VK.current && (VK.current = KK.value, XK.current.onSave(KK.value))
        };
      return (0, pK.useEffect)((() => {
        AK.current && document.activeElement !== AK.current && (AK.current.value = wK)
      }), [wK]), (0, pK.useEffect)((() => {
        const KK = AK.current,
          wK = () => {
            QK(KK)
          };
        return KK.addEventListener("change", wK), () => {
          KK.removeEventListener("change", wK), QK(KK)
        }
      }), []), (0, CK.jsx)("input", {
        ref: AK,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: wK,
        "aria-label": iK,
        onInput: () => {
          rK.current = !0
        },
        onBlur: KK => {
          QK(KK.currentTarget)
        }
      })
    }

    function nK(KK) {
      let {
        manage: wK
      } = KK;
      const {
        lobbyName: iK,
        shownLobbyName: pK
      } = (0, RK.k)("connectedGame");
      return wK.state.you.canSetVisibility && null !== iK ? (0, CK.jsx)(Kw, {
        manage: wK,
        lobbyName: iK,
        worldCode: null !== pK && void 0 !== pK ? pK : iK
      }, iK) : (0, CK.jsx)(ww, {
        manage: wK,
        lobbyName: null !== iK && void 0 !== iK ? iK : ""
      })
    }

    function BK(KK) {
      return KK.map((KK => KK.toLowerCase())).sort().join(",")
    }

    function Kw(KK) {
      var wK;
      let {
        manage: iK,
        lobbyName: AK,
        worldCode: XK
      } = KK;
      const {
        t: VK
      } = (0, UK.C)(), {
        settings: rK,
        loading: QK,
        change: WK,
        retry: vK,
        refresh: sK
      } = (0, ZK.j)(AK), tK = (0, LK.h)(), {
        state: RK
      } = iK, uK = (0, pK.useRef)(rK);
      uK.current = rK;
      const YK = BK(null !== (wK = RK.whitelist) && void 0 !== wK ? wK : []),
        qK = null !== RK.whitelist;
      (0, pK.useEffect)((() => {
        const KK = uK.current;
        null !== KK && (KK.visibility !== RK.visibility || qK && BK(KK.whitelist) !== YK) && sK()
      }), [RK.visibility, YK, qK, sK]);
      const gK = async (KK, wK) => {
        let iK = null;
        return await WK(KK, wK, {
          quiet: !0,
          onAnswer: KK => {
            iK = KK
          }
        }), iK
      }, IK = (KK, wK) => {
        null !== wK && "error" in wK && iK.showStatus(KK, {
          ok: !1,
          text: [VK(wK.error)]
        })
      }, HK = async KK => {
        if (null === rK || KK === rK.visibility) return;
        (0, aK.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: KK
        });
        const wK = "whitelist" === KK ? (0, zK.f)((0, zK.g)(tK.friends, AK, RK.here.map((KK => KK.name))), SK.e.getRecentlyInvited(AK), rK.whitelist) : [],
          iK = await gK({
            setVisibility: KK
          }, (wK => ({
            ...wK,
            visibility: KK
          })));
        IK("mode", iK), null === iK || "error" in iK || await (async KK => {
          for (const wK of (0, zK.l)(KK, FK.I))
            if (!await WK({
                whitelistAdd: wK
              }, (KK => (0, zK.q)(KK, wK, !0)))) return !1;
          return !0
        })(wK)
      }, hK = (0, pK.useMemo)((() => {
        var KK;
        if (null === rK) return [];
        const wK = null !== (KK = RK.whitelist) && void 0 !== KK ? KK : [];
        return [...wK.filter((KK => (0, zK.k)(rK.whitelist, KK))), ...rK.whitelist.filter((KK => !(0, zK.k)(wK, KK)))]
      }), [rK, RK.whitelist]), NK = iK.statusOf("mode");
      return (0, CK.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, CK.jsxs)(eK.e, {
          className: "LobbyManageBox",
          children: [(0, CK.jsx)(cK.e, {
            label: VK("worldSocial:whoCanJoin")
          }), null === rK && QK && (0, CK.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, CK.jsx)(jK.e, {})
          }), null === rK && !QK && (0, CK.jsx)(PK.h, {
            className: "SmallTextLight",
            onClick: vK,
            children: VK("worldSocial:loadFailed")
          }), null !== rK && (0, CK.jsx)(xK.b, {
            visibility: rK.visibility,
            onPick: KK => {
              HK(KK)
            }
          }), NK && (0, CK.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, CK.jsx)(DK, {
              status: NK
            })
          }), null !== rK && "private" !== rK.visibility && (0, CK.jsx)(yK.c, {
            worldCode: XK,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === rK || void 0 === rK ? void 0 : rK.visibility) && (0, CK.jsx)(EK, {
          state: RK,
          lobbyName: AK,
          listed: hK,
          isListed: KK => (0, zK.k)(rK.whitelist, KK),
          vI: (KK, wK) => {
            (0, aK.reportAnalyticsClick)(wK ? {
              id: "lobby_manage.whitelist_add",
              value: "wv"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), gK(wK ? {
              whitelistAdd: [KK]
            } : {
              whitelistRemove: KK
            }, (iK => (0, zK.q)(iK, [KK], wK))).then((wK => {
              IK(`whitelist:${KK.toLowerCase()}`, wK)
            }))
          },
          cD: async KK => {
            (0, aK.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const wK = await gK({
              whitelistAdd: [KK]
            }, (wK => (0, zK.q)(wK, [KK], !0)));
            return null === wK ? {
              ok: !1,
              error: VK("worldSocial:changeFailed")
            } : "error" in wK ? {
              ok: !1,
              error: VK(wK.error)
            } : (0, zK.k)(wK.notFound, KK) ? {
              ok: !1,
              error: VK("lobbyManage:noPlayerCalled", {
                playerName: KK
              })
            } : {
              ok: !0
            }
          },
          statusOf: KK => iK.statusOf(`whitelist:${KK.toLowerCase()}`)
        }), "public" === (null === rK || void 0 === rK ? void 0 : rK.visibility) && null !== RK.listing && (0, CK.jsx)(kK, {
          manage: iK,
          listing: RK.listing
        })]
      })
    }

    function ww(KK) {
      var wK;
      let {
        manage: iK,
        lobbyName: pK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), {
        state: XK
      } = iK, VK = (0, rK.g)(), QK = null !== (wK = XK.whitelist) && void 0 !== wK ? wK : [];
      return (0, CK.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, CK.jsxs)(eK.e, {
          className: "LobbyManageBox",
          children: [(0, CK.jsx)(cK.e, {
            label: AK("worldSocial:whoCanJoin")
          }), (0, CK.jsx)("div", {
            className: "LobbyManageModeText",
            children: AK(`worldSocial:${XK.visibility}`)
          })]
        }), "whitelist" === XK.visibility && XK.you.canEditWhitelist && (0, CK.jsx)(EK, {
          state: XK,
          lobbyName: pK,
          listed: QK,
          isListed: KK => {
            var wK;
            return null !== (wK = VK.get(KK.toLowerCase())) && void 0 !== wK ? wK : (0, zK.k)(QK, KK)
          },
          vI: (KK, wK) => {
            (0, aK.reportAnalyticsClick)(wK ? {
              id: "lobby_manage.whitelist_add",
              value: "wv"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const pK = KK.toLowerCase();
            VK.hold(pK, wK, iK.send(wK ? {
              type: "whitelistAdd",
              names: [KK]
            } : {
              type: "whitelistRemove",
              name: KK
            }, `whitelist:${pK}`))
          },
          cD: async KK => {
            (0, aK.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const wK = await iK.send({
              type: "whitelistAdd",
              names: [KK]
            }, "whitelist-field");
            return wK.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, CK.jsx)(NK.b, {
                text: wK.message
              })
            }
          },
          statusOf: KK => iK.statusOf(`whitelist:${KK.toLowerCase()}`)
        }), "public" === XK.visibility && null !== XK.listing && (0, CK.jsx)(kK, {
          manage: iK,
          listing: XK.listing
        })]
      })
    }
    var iw = iK(11264),
      pw = iK(1862);
    const aw = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Aw = (0, pK.memo)((function(KK) {
      var wK;
      let {
        rule: iK,
        value: pK,
        status: aK,
        pending: AK,
        hiddenNames: XK,
        IG: VK,
        onAction: rK
      } = KK;
      const {
        t: QK
      } = (0, UK.C)(), WK = KK => VK(iK, KK), vK = (KK, wK) => {
        rK(iK, KK, wK)
      }, sK = (0, hK.b)(QK, iK.label, XK), jK = iK.info ? (0, hK.b)(QK, iK.info, XK) : void 0, tK = iK.placeholder ? (0, hK.b)(QK, iK.placeholder, XK) : void 0, RK = (null !== (wK = iK.options) && void 0 !== wK ? wK : []).map((KK => ({
        value: KK.value,
        label: (0, hK.b)(QK, KK.label, XK)
      }))), cK = Math.max(0, ...RK.map((KK => function(KK) {
        let wK = 0;
        for (const iK of KK) wK += aw.test(iK) ? 2 : 1;
        return wK
      }(KK.label)))), uK = aK && (0, CK.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, CK.jsx)(DK, {
          status: aK
        })
      }), YK = (0, CK.jsxs)("div", {
        className: "SliderText",
        children: [sK, void 0 !== jK && (0, CK.jsx)(pw.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: jK
        })]
      });
      return "toggle" === iK.kind ? (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(iw.b, {
          label: sK,
          checked: !0 === pK,
          circleInfoText: jK,
          disabled: AK,
          onClick: WK
        }), uK]
      }) : "choice" === iK.kind && RK.length <= 3 ? (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(iw.c, {
          label: sK,
          options: RK,
          value: String(pK),
          circleInfoText: jK,
          onChange: WK
        }), uK]
      }) : (0, CK.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [YK, "choice" === iK.kind && (0, CK.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": cK
          },
          children: (0, CK.jsx)(HK.d, {
            options: RK,
            value: String(pK),
            disabled: AK,
            revealOnOpen: !0,
            onChange: KK => {
              WK(KK.value)
            }
          })
        }), ("number" === iK.kind || "text" === iK.kind) && (0, CK.jsx)(MK, {
          value: null === pK ? "" : String(pK),
          placeholder: tK,
          ariaLabel: sK,
          onSave: KK => {
            const wK = KK.trim(),
              pK = Number(wK);
            return WK("number" === iK.kind && "" !== wK && Number.isFinite(pK) ? pK : wK)
          }
        }), "action" === iK.kind && (0, CK.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [RK.length > 3 && (0, CK.jsx)(HK.d, {
            options: RK,
            value: {
              value: "",
              label: null !== tK && void 0 !== tK ? tK : sK
            },
            disabled: AK,
            revealOnOpen: !0,
            onChange: KK => {
              vK(KK.value)
            }
          }), RK.length > 0 && RK.length <= 3 && RK.map((KK => (0, CK.jsx)(PK.h, {
            className: "SmallTextLight",
            disabled: AK,
            onClick: () => {
              vK(KK.value)
            },
            children: KK.label
          }, KK.value))), 0 === RK.length && (0, CK.jsx)(PK.h, {
            className: "SmallTextLight",
            disabled: AK,
            onClick: () => {
              vK()
            },
            children: null !== tK && void 0 !== tK ? tK : sK
          })]
        }), "names" === iK.kind && (0, CK.jsx)(Xw, {
          names: Array.isArray(pK) ? pK : [],
          pending: AK,
          onAction: vK
        }), uK]
      })
    }));

    function Xw(KK) {
      let {
        names: wK,
        pending: iK,
        onAction: aK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = (0, pK.useRef)(null), [VK, rK] = (0, pK.useState)(""), QK = () => {
        const KK = VK.trim();
        "" !== KK && (aK(KK, "add"), XK.current && (XK.current.value = ""), rK(""))
      };
      return (0, CK.jsxs)("div", {
        className: "LobbyManageNames",
        children: [wK.map((KK => (0, CK.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, CK.jsx)("span", {
            className: "LobbyManageNameText",
            children: KK
          }), (0, CK.jsx)(PK.h, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: AK("lobbyManage:removeName", {
              name: KK
            }),
            disabled: iK,
            onClick: () => {
              aK(KK, "remove")
            },
            children: (0, CK.jsx)(sK.b, {
              name: "xmark"
            })
          })]
        }, KK))), (0, CK.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, CK.jsx)(bK.d, {
            domRef: XK,
            placeholderText: AK("lobbyManage:namePlaceholder"),
            ariaLabel: AK("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: KK => {
              rK(KK)
            },
            onEnter: QK
          }), (0, CK.jsx)(PK.h, {
            className: "SmallTextLight",
            disabled: iK || "" === VK.trim(),
            onClick: QK,
            children: AK("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Vw = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function rw(KK, wK) {
      return Vw.map((iK => {
        let {
          group: pK,
          title: aK
        } = iK;
        const AK = KK.filter((KK => KK.group === pK && void 0 === KK.parent)).map((iK => {
          const pK = !0 === wK(iK) ? KK.filter((KK => KK.parent === iK.key)) : [];
          return {
            rule: iK,
            children: pK
          }
        }));
        return {
          group: pK,
          title: aK,
          items: AK
        }
      }))
    }

    function Qw(KK) {
      return KK.flatMap((KK => {
        let {
          items: wK
        } = KK;
        return wK.flatMap((KK => {
          let {
            rule: wK,
            children: iK
          } = KK;
          return [wK, ...iK]
        }))
      }))
    }

    function Ww(KK) {
      let {
        manage: wK,
        rowsShown: iK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = (0, RK.k)("hiddenPlayerNames"), {
        rules: VK
      } = wK.state, QK = (0, rK.g)(), WK = KK => {
        const wK = QK.get(KK.key);
        return void 0 === wK ? KK.value : wK
      }, vK = rw(VK, WK), [sK] = (0, pK.useState)((() => Qw(vK).map((KK => KK.key)))), jK = iK === 1 / 0 ? null : new Set(sK.slice(0, iK)), tK = KK => null === jK || jK.has(KK.key), {
        hold: PK
      } = QK, uK = (0, pK.useCallback)(((KK, iK) => {
        (0, aK.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: KK.key
        });
        const pK = wK.send({
          type: "setRule",
          key: KK.key,
          value: iK
        }, `rule:${KK.key}`);
        return PK(KK.key, iK, pK), pK
      }), [wK, PK]), YK = (0, pK.useCallback)(((KK, iK, pK) => {
        (0, aK.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: KK.key
        }), wK.send({
          type: "ruleAction",
          key: KK.key,
          ...void 0 === iK ? {} : {
            arg: iK
          },
          ...void 0 === pK ? {} : {
            op: pK
          }
        }, `rule:${KK.key}`, void 0 === pK ? AK("lobbyManage:setJustNow") : void 0)
      }), [wK, AK]), qK = KK => {
        const iK = `rule:${KK.key}`;
        return (0, CK.jsx)(Aw, {
          rule: KK,
          value: WK(KK),
          status: wK.statusOf(iK),
          pending: wK.isPending(iK),
          hiddenNames: XK,
          IG: uK,
          onAction: YK
        }, KK.key)
      };
      return (0, CK.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: vK.map((KK => {
          let {
            group: wK,
            title: iK,
            items: aK
          } = KK;
          const XK = aK.filter((KK => {
            let {
              rule: wK
            } = KK;
            return tK(wK)
          }));
          return 0 === XK.length ? null : (0, CK.jsxs)(pK.Fragment, {
            children: [(0, CK.jsx)(cK.e, {
              label: AK(iK)
            }), XK.map((KK => {
              let {
                rule: wK,
                children: iK
              } = KK;
              return 0 === iK.length ? qK(wK) : (0, CK.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [qK(wK), iK.filter(tK).map(qK)]
              }, wK.key)
            }))]
          }, wK)
        }))
      })
    }
    var Uw = iK(39597),
      vw = iK(39595);

    function sw(KK) {
      let {
        sectionRef: wK,
        held: iK,
        heading: pK,
        children: aK
      } = KK;
      return (0, CK.jsxs)("section", {
        ref: wK,
        className: "ScrollSection",
        "data-pad-initial-area": iK || void 0,
        children: [pK && (0, CK.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": iK || void 0,
          "data-pad-unavailable": iK || void 0,
          children: (0, CK.jsx)(cK.e, {
            label: pK
          })
        }), aK]
      })
    }
    var jw = iK(45012);
    const tw = {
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
      Rw = 5,
      Pw = (0, pK.memo)((function(KK) {
        let {
          page: wK,
          manage: iK,
          leaderboard: aK,
          focusRequest: AK,
          onFocused: XK,
          ruleRowsShown: VK
        } = KK;
        return "leaderboard" === wK ? (0, CK.jsx)(pK.Suspense, {
          fallback: (0, CK.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, CK.jsx)(jK.e, {})
          }),
          children: aK
        }) : "joining" === wK ? (0, CK.jsx)(nK, {
          manage: iK
        }) : "rules" === wK ? (0, CK.jsx)(Ww, {
          manage: iK,
          rowsShown: VK
        }) : (0, CK.jsx)(oK, {
          manage: iK,
          focusRequest: AK,
          onFocused: XK
        })
      }));

    function uw(KK) {
      let {
        page: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)(), pK = tw[wK];
      return (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(sK.b, {
          name: pK.icon
        }), " ", iK(pK.title)]
      })
    }

    function Yw(KK) {
      var wK;
      const {
        t: iK
      } = (0, UK.C)(), {
        pages: AK,
        landing: XK
      } = KK, VK = (0, pK.useRef)(null), rK = (0, pK.useRef)(null), QK = (0, pK.useRef)(null), [sK] = (0, pK.useState)(null !== (wK = null === XK || void 0 === XK ? void 0 : XK.page) && void 0 !== wK ? wK : null), jK = null !== sK && AK.includes(sK) ? [sK, ...AK.filter((KK => KK !== sK))] : AK, [RK] = (0, pK.useState)((() => {
        const wK = Qw(rw(KK.manage.state.rules, (KK => KK.value)));
        return Math.max(1, Math.ceil(wK.length / Rw))
      })), cK = jK.flatMap((KK => "rules" === KK ? Array(RK).fill(KK) : [KK])), PK = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)(KK), AK = iK >= wK;
        return AK && iK !== 1 / 0 && aK(1 / 0), (0, pK.useLayoutEffect)((() => {
          if (AK) return;
          let KK = !0;
          return (0, tK.i)().then((() => {
            KK && aK((KK => KK + 1))
          })), () => {
            KK = !1
          }
        }), [iK, AK]), AK ? 1 / 0 : iK
      }(1, cK.length), uK = cK.slice(0, PK), YK = new Set(uK), qK = PK < cK.length, gK = qK ? uK.filter((KK => "rules" === KK)).length * Rw : 1 / 0, IK = (0, pK.useRef)(KK.focusRequest);
      IK.current = KK.focusRequest;
      const LK = (0, jw.c)({
          pages: AK,
          bodyRef: VK,
          innerRef: rK,
          tabsRef: QK,
          mountedCount: PK,
          lastMounted: qK ? cK[PK - 1] : null,
          placeFocused: KK => {
            const wK = document.activeElement,
              iK = IK.current,
              pK = null === iK ? null : KK.querySelector(`[data-lobby-manage-row="${CSS.escape(iK.name)}"]`);
            return !!(wK instanceof HTMLElement && null !== pK && void 0 !== pK && pK.contains(wK)) && (wK.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        HK = KK => {
          (0, aK.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: KK
          }), LK.jumpTo(KK)
        };
      (0, pK.useLayoutEffect)((() => {
        null !== XK && AK.includes(XK.page) && HK(XK.page)
      }), [null === XK || void 0 === XK ? void 0 : XK.seq]);
      const {
        onFocused: hK
      } = KK, {
        placeHeld: NK
      } = LK, bK = (0, pK.useCallback)((KK => {
        NK(), hK(KK)
      }), [hK]);
      return (0, CK.jsx)(vw.d, {
        children: (0, CK.jsxs)("div", {
          ref: VK,
          className: "LobbyManage",
          ...LK.scrollerProps,
          children: [AK.length > 1 && (0, CK.jsx)(Uw.c, {
            tabs: AK.map((KK => ({
              value: KK,
              icon: tw[KK].icon,
              label: iK(tw[KK].title)
            }))),
            value: LK.lit,
            ariaLabel: iK("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: HK,
            rowRef: QK
          }), (0, CK.jsx)(vK.b, {}), (0, CK.jsx)("div", {
            ref: rK,
            className: WK()("ScrollSections", {
              Staging: qK
            }),
            children: AK.filter((KK => YK.has(KK))).map((wK => (0, CK.jsx)(sw, {
              sectionRef: LK.sectionRef(wK),
              held: wK === LK.held,
              heading: AK.length > 1 && (0, CK.jsx)(uw, {
                page: wK
              }),
              children: (0, CK.jsx)(Pw, {
                page: wK,
                manage: KK.manage,
                leaderboard: KK.leaderboard,
                focusRequest: KK.focusRequest,
                onFocused: bK,
                ruleRowsShown: "rules" === wK ? gK : 1 / 0
              })
            }, wK)))
          })]
        })
      })
    }

    function qw(KK) {
      return void 0 === (null === KK || void 0 === KK ? void 0 : KK.page) ? null : {
        page: KK.page,
        seq: KK.seq
      }
    }

    function gw(KK) {
      let {
        leaderboard: wK
      } = KK;
      const iK = (0, rK.e)(),
        QK = (0, VK.f)((0, AK.e)()),
        WK = (0, XK.l)(),
        [UK, vK] = (0, pK.useState)((() => qw(WK))),
        [sK, jK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        null === WK && (0, aK.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, pK.useEffect)((() => {
        null !== WK && (vK((KK => (null === KK || void 0 === KK ? void 0 : KK.seq) === WK.seq ? KK : qw(WK))), void 0 !== WK.focusName && "players" === WK.page ? jK({
          name: WK.focusName,
          seq: WK.seq
        }) : (0, XK.j)(WK.seq))
      }), [null === WK || void 0 === WK ? void 0 : WK.seq]), null === iK ? null : (0, CK.jsx)(Yw, {
        pages: (0, VK.d)(iK.state, QK),
        manage: iK,
        leaderboard: wK,
        focusRequest: sK,
        onFocused: XK.j,
        landing: UK
      })
    }
  },
  42781: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      e: () => rK
    });
    var pK = iK(2004),
      aK = iK(2765),
      AK = iK(2742);
    const XK = 1e4;
    let VK = 0;

    function rK(KK) {
      const wK = ++VK;
      return new Promise((iK => {
        const VK = wK => {
            rK(), clearTimeout(QK), !1 === (null === wK || void 0 === wK ? void 0 : wK.ok) && (0, pK.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: KK.type
            }), iK(wK)
          },
          rK = aK.e.subscribe("lobbyManage", (KK => {
            const iK = function(KK, wK) {
              var iK;
              return null !== (iK = null === KK || void 0 === KK ? void 0 : KK.results.find((KK => KK.requestId === wK))) && void 0 !== iK ? iK : null
            }(KK, wK);
            null !== iK && VK(iK)
          })),
          QK = setTimeout((() => {
            VK(null)
          }), XK);
        AK.gameBridge.send("lobbyManage", {
          ...KK,
          requestId: wK
        })
      }))
    }
    const QK = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class WK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK;
        this.onChange = KK, this.sendAction = wK, this.pending = new Map, this.statuses = new Map
      }
      send(KK, wK, iK) {
        var pK;
        return this.statuses.delete(wK), this.pending.set(wK, (null !== (pK = this.pending.get(wK)) && void 0 !== pK ? pK : 0) + 1), this.sendAction(KK).then((KK => {
          var pK;
          const aK = null !== KK && void 0 !== KK ? KK : {
              requestId: -1,
              ok: !1,
              message: QK
            },
            AK = (null !== (pK = this.pending.get(wK)) && void 0 !== pK ? pK : 1) - 1;
          AK > 0 ? this.pending.set(wK, AK) : this.pending.delete(wK);
          const XK = !aK.ok || aK.message.length > 0 ? aK.message : null === iK ? null : [iK];
          return null !== XK && this.statuses.set(wK, {
            ok: aK.ok,
            text: XK,
            until: Date.now() + 4e3
          }), this.onChange(), aK
        }))
      }
      show(KK, wK) {
        this.statuses.set(KK, {
          ...wK,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(KK) {
        for (const [wK, iK] of this.statuses) iK.until <= KK && this.statuses.delete(wK)
      }
      nextDeadline() {
        let KK = null;
        for (const iK of this.statuses.values()) {
          var wK;
          KK = Math.min(null !== (wK = KK) && void 0 !== wK ? wK : 1 / 0, iK.until)
        }
        return KK
      }
      statusOf(KK, wK) {
        const iK = this.statuses.get(KK);
        return !iK || iK.until <= wK ? null : {
          ok: iK.ok,
          text: iK.text
        }
      }
      isPending(KK) {
        return this.pending.has(KK)
      }
    }
  },
  43146: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      d: () => XK
    });
    var pK = iK(146),
      aK = iK(1496);

    function AK(KK, wK, iK) {
      return wK.map((wK => {
        if ("string" === typeof wK) return wK;
        const pK = "str" in wK ? wK.str : wK;
        return "string" === typeof pK ? pK : "entityName" in pK ? pK.entityName : "translationKey" in pK ? KK(pK.translationKey, (0, aK.p)(pK.params, iK)) : ""
      })).join("")
    }

    function XK(KK, wK, iK, AK, XK) {
      return XK - AK < 6e4 ? KK(`${iK}JustNow`) : KK(iK, {
        time: (0, pK.T)((0, aK.m)(wK, iK), AK, XK)
      })
    }
  },
  42790: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => UK,
      h: () => WK,
      j: () => QK,
      n: () => XK,
      o: () => pK,
      p: () => AK
    });
    const pK = 2;

    function aK(KK, wK, iK) {
      const pK = KK.filter((KK => KK.name !== wK)),
        aK = pK.filter((KK => "none" === KK.role)).sort(((KK, wK) => wK.at - KK.at)),
        AK = pK.filter((KK => "none" !== KK.role)).sort(((KK, wK) => iK.indexOf(KK.role) - iK.indexOf(wK.role) || wK.at - KK.at));
      return [...KK.some((KK => KK.name === wK)) && null !== wK ? [wK] : [], ...[...aK, ...AK].map((KK => KK.name))]
    }

    function AK(KK, wK) {
      const iK = KK.banned.map((KK => KK.name)),
        pK = new Set(iK);
      return {
        here: aK(KK.here, wK, KK.roles.map((KK => KK.role))),
        away: KK.away.filter((KK => !pK.has(KK.name))).map((KK => KK.name)),
        banned: iK
      }
    }

    function XK(KK, wK, iK) {
      const pK = new Set([...KK.here, ...KK.away, ...KK.banned]),
        aK = AK(wK, iK),
        XK = wK => {
          const iK = aK[wK].filter((KK => !pK.has(KK)));
          for (const KK of iK) pK.add(KK);
          return [...KK[wK], ...iK]
        };
      return {
        here: XK("here"),
        away: XK("away"),
        banned: XK("banned")
      }
    }

    function VK(KK, wK) {
      const iK = KK.here.find((KK => KK.name === wK));
      if (iK) return {
        section: "here",
        player: iK
      };
      const pK = KK.banned.find((KK => KK.name === wK));
      if (pK) return {
        section: "banned",
        bannedAt: pK.at
      };
      const aK = KK.away.find((KK => KK.name === wK));
      return aK ? {
        section: "away",
        player: aK
      } : {
        section: "gone"
      }
    }
    const rK = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function QK(KK) {
      const wK = KK.can.roles.filter((wK => "none" !== wK || "none" !== KK.role));
      return wK.some((wK => wK !== KK.role)) ? wK : []
    }

    function WK(KK, wK) {
      if ("banned" === KK.section) return {
        ...rK,
        unban: !0
      };
      if ("gone" === KK.section) return rK;
      const {
        player: iK
      } = KK, pK = "here" === KK.section, aK = QK(iK), AK = pK && wK && null !== iK.gamemode && iK.can.gamemode;
      return {
        gamemode: AK,
        roles: aK,
        fixedRole: 0 !== aK.length || "none" === iK.role && !AK ? null : iK.role,
        kick: pK && iK.can.kick,
        ban: iK.can.ban,
        unban: !1
      }
    }

    function UK(KK, wK) {
      return KK.here.filter((KK => KK.name !== wK && "none" === KK.role && KK.can.kick)).length
    }
  },
  42995: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      g: () => VK
    });
    var pK = iK(59),
      aK = iK(4996),
      AK = iK(42781);

    function XK() {
      const KK = (0, aK.h)("lobbyManage"),
        [wK, iK] = (0, pK.useReducer)((KK => KK + 1), 0),
        [XK] = (0, pK.useState)((() => new AK.c(iK)));
      return (0, pK.useEffect)((() => {
        const KK = XK.nextDeadline();
        if (null === KK) return;
        const wK = setTimeout((() => {
          XK.expire(Date.now()), iK()
        }), Math.max(0, KK - Date.now()));
        return () => {
          clearTimeout(wK)
        }
      })), (0, pK.useMemo)((() => null === KK ? null : {
        state: KK,
        send: (KK, wK, pK) => {
          const aK = XK.send(KK, wK, null !== pK && void 0 !== pK ? pK : null);
          return iK(), aK
        },
        statusOf: KK => XK.statusOf(KK, Date.now()),
        showStatus: (KK, wK) => {
          XK.show(KK, wK)
        },
        isPending: KK => XK.isPending(KK)
      }), [KK, wK, XK])
    }

    function VK() {
      const [KK, wK] = (0, pK.useState)(new Map);
      return {
        get: wK => KK.get(wK),
        hold: (0, pK.useCallback)(((KK, iK, pK) => {
          wK((wK => new Map(wK).set(KK, iK))), pK.then((() => {
            wK((wK => {
              const iK = new Map(wK);
              return iK.delete(KK), iK
            }))
          }))
        }), [])
      }
    }
  },
  45012: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK) {
      let {
        pages: wK,
        bodyRef: iK,
        innerRef: aK,
        tabsRef: AK,
        mountedCount: XK,
        lastMounted: VK,
        placeFocused: rK
      } = KK;
      const QK = (0, pK.useRef)(new Map),
        [WK, UK] = (0, pK.useState)(null),
        vK = (0, pK.useRef)(WK),
        sK = (0, pK.useRef)(0),
        [jK, tK] = (0, pK.useState)(wK[0]),
        RK = null !== WK && void 0 !== WK ? WK : wK.includes(jK) ? jK : wK[0],
        cK = (0, pK.useRef)(rK);
      cK.current = rK;
      const PK = KK => {
          vK.current = KK, UK(KK)
        },
        uK = KK => {
          var wK;
          const pK = iK.current,
            aK = QK.current.get(KK);
          void 0 !== aK && (!0 !== (null === (wK = cK.current) || void 0 === wK ? void 0 : wK.call(cK, aK)) && (null === aK.previousElementSibling ? pK.scrollTop = 0 : aK.scrollIntoView({
            block: "start"
          })), sK.current = pK.scrollTop)
        },
        YK = () => {
          null !== vK.current && uK(vK.current)
        },
        qK = () => {
          const KK = iK.current,
            pK = KK.getBoundingClientRect().top,
            aK = wK.map((KK => {
              var wK, iK;
              return (null !== (wK = null === (iK = QK.current.get(KK)) || void 0 === iK ? void 0 : iK.getBoundingClientRect().top) && void 0 !== wK ? wK : 1 / 0) - pK
            })),
            AK = null === VK && KK.scrollTop + KK.clientHeight >= KK.scrollHeight - 1;
          tK(wK[function(KK, wK) {
            if (wK) return KK.length - 1;
            const iK = KK.findLastIndex((KK => KK <= 1));
            return Math.max(0, iK)
          }(aK, AK)])
        },
        gK = () => {
          null !== vK.current && (PK(null), qK())
        };
      (0, pK.useLayoutEffect)((() => {
        null === vK.current || wK.includes(vK.current) || gK()
      })), (0, pK.useLayoutEffect)((() => {
        const KK = vK.current;
        null !== KK && (null === VK || wK.indexOf(VK) < wK.indexOf(KK)) && uK(KK)
      }), [XK]), (0, pK.useEffect)((() => {
        const KK = new ResizeObserver(YK);
        return KK.observe(iK.current), KK.observe(aK.current), () => {
          KK.disconnect()
        }
      }), []);
      const IK = (0, pK.useRef)(new Map);
      return {
        lit: RK,
        held: WK,
        jumpTo: KK => {
          PK(KK), uK(KK)
        },
        placeHeld: YK,
        sectionRef: KK => {
          let wK = IK.current.get(KK);
          return void 0 === wK && (wK = wK => {
            wK ? QK.current.set(KK, wK) : QK.current.delete(KK)
          }, IK.current.set(KK, wK)), wK
        },
        scrollerProps: {
          onScroll: () => {
            null === vK.current ? qK() : Math.abs(iK.current.scrollTop - sK.current) > 1 && gK()
          },
          onClick: KK => {
            var wK;
            null !== (wK = AK.current) && void 0 !== wK && wK.contains(KK.target) || gK()
          },
          onFocus: KK => {
            var wK;
            const iK = null === vK.current ? null : QK.current.get(vK.current);
            !iK || iK.contains(KK.target) || null !== (wK = AK.current) && void 0 !== wK && wK.contains(KK.target) || gK()
          }
        }
      }
    }
  },
  42903: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2337),
      VK = iK(1974),
      rK = iK(1988),
      QK = iK(1884),
      WK = iK(1368);

    function UK(KK) {
      let {
        label: wK,
        icon: iK,
        placeholder: aK,
        onSubmit: UK
      } = KK;
      const vK = (0, pK.useRef)(null),
        [sK, jK] = (0, pK.useState)(""),
        [tK, RK] = (0, pK.useState)("Enter"),
        [cK, PK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        if ("Success" !== tK && "Error" !== tK) return;
        const KK = setTimeout((() => {
          "Success" === tK && vK.current && (vK.current.value = "", jK("")), RK("Enter")
        }), "Success" === tK ? 1e3 : 4e3);
        return () => {
          clearTimeout(KK)
        }
      }), [tK]);
      const uK = () => {
        const KK = sK.trim();
        "" !== KK && "Enter" === tK && (RK("Loading"), UK(KK).then((KK => {
          vK.current && ("error" in KK ? null === KK.error ? RK("Enter") : (PK(KK.error), RK("Error")) : RK("Success"))
        })))
      };
      return (0, WK.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: KK => {
          KK.target === vK.current && "Escape" !== KK.key && KK.stopPropagation()
        },
        children: [(0, WK.jsxs)("div", {
          className: AK()("AddFriendBodyOverlay", `AddFriendBodyOverlay${tK}`),
          children: ["Loading" === tK && (0, WK.jsx)(rK.e, {}), "Success" === tK && (0, WK.jsx)(QK.b, {
            name: "check"
          }), "Error" === tK && cK]
        }), (0, WK.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, WK.jsx)(XK.d, {
            className: "PlayerSearchInput",
            domRef: vK,
            maxLength: 32,
            placeholderText: aK,
            ariaLabel: aK,
            stopPropagation: !1,
            onValueChange: KK => {
              jK(KK)
            },
            onEnter: uK
          }), (0, WK.jsxs)(VK.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== tK || "" === sK.trim(),
            onClick: uK,
            children: [(0, WK.jsx)(QK.b, {
              name: iK
            }), " ", wK]
          })]
        })]
      })
    }
  },
  42891: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(1368);
    const QK = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      WK = ["unlisted", "public", "whitelist", "private"];

    function UK(KK) {
      let {
        visibility: wK,
        onPick: iK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)(), UK = (0, pK.useRef)([]);
      return (0, rK.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": aK("worldSocial:whoCanJoin"),
        children: WK.map(((KK, pK) => {
          const XK = KK === wK;
          return (0, rK.jsxs)("button", {
            ref: KK => {
              UK.current[pK] = KK
            },
            type: "button",
            className: AK()("WorldSocialTile", {
              WorldSocialTileSelected: XK
            }),
            "aria-pressed": XK,
            tabIndex: XK ? 0 : -1,
            onKeyDown: KK => {
              ((KK, wK) => {
                const iK = "ArrowRight" === KK.key || "ArrowDown" === KK.key ? 1 : "ArrowLeft" === KK.key || "ArrowUp" === KK.key ? -1 : 0;
                var pK;
                0 !== iK && (KK.preventDefault(), null === (pK = UK.current[(wK + iK + WK.length) % WK.length]) || void 0 === pK || pK.focus())
              })(KK, pK)
            },
            onClick: () => {
              iK(KK)
            },
            children: [(0, rK.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, rK.jsx)(VK.b, {
                name: QK[KK]
              })
            }), (0, rK.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, rK.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: aK(`worldSocial:${KK}`)
              }), (0, rK.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: aK(`worldSocial:${KK}Description`)
              })]
            })]
          }, KK)
        }))
      })
    }
  },
  42900: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(1496),
      aK = iK(3974),
      AK = iK(7487),
      XK = iK(1368);

    function VK(KK) {
      let {
        wv: wK,
        children: iK,
        ...VK
      } = KK;
      const {
        t: rK
      } = (0, pK.C)();
      return (0, XK.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          wK.onChange(!wK.on)
        },
        children: (0, XK.jsx)(aK.h, {
          ...VK,
          opensProfileCard: !1,
          children: (0, XK.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: KK => {
              KK.stopPropagation()
            },
            children: [iK, (0, XK.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, XK.jsx)(AK.d, {
                checked: wK.on,
                disabled: !1,
                ariaLabel: rK("worldSocial:letJoin", {
                  playerName: VK.playerSocialPreview.name
                }),
                onChange: KK => {
                  wK.onChange(KK.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42888: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => PK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(2219),
      rK = iK(96),
      QK = iK(26),
      WK = iK(2004),
      UK = iK(6171),
      vK = iK(7393),
      sK = iK(39660),
      jK = iK(1974),
      tK = iK(1884),
      RK = iK(1574),
      cK = iK(1368);

    function PK(KK) {
      let {
        worldCode: wK,
        message: iK,
        discordInvite: aK,
        pending: PK
      } = KK;
      const {
        t: uK
      } = (0, XK.C)(), {
        isTouchScreen: YK
      } = (0, QK.t)(["isTouchScreen"]), [qK] = (0, pK.useState)(YK), gK = rK.featureFlags.canUseInviteLinks || (0, UK.e)(), IK = (0, sK.h)(gK && null === iK), [LK, HK] = (0, UK.n)(), hK = (0, pK.useRef)(null);
      if (null !== iK) return (0, cK.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, cK.jsx)(tK.b, {
          name: "lock"
        }), (0, cK.jsx)("span", {
          children: iK
        })]
      });
      const NK = gK ? IK : wK,
        bK = qK && gK && (0, UK.f)(),
        CK = KK => {
          null !== NK && (0, UK.j)(NK, {
            useShareSheet: KK,
            shareText: uK("socialBar:worldLinkShareText"),
            onOutcome: KK => {
              if ((0, WK.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== KK || gK ? KK : "code"
                }), "copied" === KK) HK();
              else if ("failed" === KK) {
                var wK;
                null === (wK = hK.current) || void 0 === wK || wK.focus(), VK.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, cK.jsxs)("div", {
        className: AK()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: bK
        }),
        children: [!gK && (0, cK.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: uK("worldSocial:worldCode")
        }), (0, cK.jsx)(RK.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: hK,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== NK && void 0 !== NK ? NK : "",
          "aria-label": uK(gK ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: KK => {
            KK.currentTarget.select()
          }
        }), (0, cK.jsxs)(jK.f, {
          className: "WorldSocialCopy",
          disabled: PK || null === NK,
          onClick: () => {
            CK(!1)
          },
          children: [(0, cK.jsx)(tK.b, {
            name: LK ? "check" : "copy"
          }), " ", uK(LK ? "general:copied" : "general:copy")]
        }), aK && (0, cK.jsxs)(jK.f, {
          className: "WorldSocialCopy",
          disabled: PK,
          onClick: vK.openDiscordInvite,
          children: [(0, cK.jsx)(tK.b, {
            name: "user-plus"
          }), " ", uK("general:invite")]
        }), bK && (0, cK.jsxs)(jK.f, {
          className: "WorldSocialShare",
          disabled: PK || null === NK,
          onClick: () => {
            CK(!0)
          },
          children: [(0, cK.jsx)(tK.b, {
            name: "up-from-bracket"
          }), " ", uK("worldSocial:share")]
        })]
      })
    }
  },
  42895: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => sK,
      e: () => vK,
      h: () => UK
    });
    var pK = iK(407),
      aK = iK(1496),
      AK = iK(2198),
      XK = iK(3974),
      VK = iK(3406),
      rK = iK(1974),
      QK = iK(42900),
      WK = iK(1368);

    function UK(KK, wK) {
      var iK;
      return {
        isError: !1,
        name: KK,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== wK && void 0 !== wK ? wK : {},
        nameColour: null !== (iK = null === wK || void 0 === wK ? void 0 : wK.nameColour) && void 0 !== iK ? iK : pK.b,
        location: {
          status: "offline"
        }
      }
    }

    function vK(KK) {
      let {
        player: wK,
        isFriend: iK = !1,
        status: pK,
        showLocation: rK = void 0 === pK,
        wv: UK,
        onSendFriendRequest: vK,
        actions: sK,
        zIndex: jK
      } = KK;
      const {
        t: tK
      } = (0, aK.C)();
      let RK = pK;
      null !== UK && void 0 !== UK && UK.on && (RK = (0, WK.jsxs)(WK.Fragment, {
        children: [null !== pK && void 0 !== pK ? pK : (0, WK.jsx)(VK.b, {
          socialPreview: wK
        }), (0, WK.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", tK("worldSocial:canJoin")]
        })]
      }));
      const cK = {
        playerSocialPreview: wK,
        isFriend: iK,
        hideFriendBadge: !0,
        onFriendRemoved: iK ? KK => {
          AK.c.removeFriendFromState(KK)
        } : void 0,
        status: RK,
        showLocation: rK,
        onSendFriendRequest: vK,
        zIndex: jK
      };
      return UK ? (0, WK.jsx)(QK.c, {
        ...cK,
        wv: UK,
        children: sK
      }) : (0, WK.jsx)(XK.h, {
        ...cK,
        opensProfileCard: !1,
        children: sK || void 0
      })
    }

    function sK(KK) {
      let {
        row: wK,
        wv: iK,
        canInvite: pK,
        pending: AK,
        invited: XK,
        onInvite: VK,
        zIndex: QK
      } = KK;
      const {
        t: UK
      } = (0, aK.C)(), sK = "online" === wK.place ? rK.f : rK.h;
      return (0, WK.jsx)(vK, {
        player: wK.friend,
        isFriend: !0,
        status: "here" === wK.place ? UK("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        wv: iK,
        zIndex: QK,
        actions: pK && (0, WK.jsx)(sK, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: AK || XK,
          onClick: VK,
          ariaLabel: `${UK("worldSocial:invite")} ${wK.friend.name}`,
          children: UK(XK ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42877: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => rK,
      j: () => sK
    });
    var pK = iK(59),
      aK = iK(3254),
      AK = iK(2765),
      XK = iK(1403),
      VK = iK(2219);

    function rK(KK) {
      const wK = {
        lobbyName: KK,
        answer: null,
        response: aK.d.getSocialSettings(KK)
      };
      return wK.response.then((KK => {
        wK.answer = KK
      })), wK
    }
    const QK = new Map;

    function WK(KK) {
      QK.set(KK.lobbyName, KK)
    }
    const UK = new Map;

    function vK() {
      var KK, wK;
      return null !== (KK = null === (wK = XK.userContextManager.peekCurrentUserContextOwner()) || void 0 === wK ? void 0 : wK.whamm) && void 0 !== KK ? KK : null
    }

    function sK(KK) {
      const [wK] = (0, pK.useState)((() => function(KK) {
        var wK;
        const iK = null !== (wK = QK.get(KK)) && void 0 !== wK ? wK : null;
        return null !== iK && void 0 !== iK && iK.answer && "error" in iK.answer ? null : iK
      }(KK))), [iK] = (0, pK.useState)((() => function(KK, wK) {
        if (null !== wK && void 0 !== wK && wK.answer && "settings" in wK.answer) return {
          settings: wK.answer.settings,
          cached: !1
        };
        const iK = function(KK) {
          var wK;
          if (!KK) return null;
          const iK = "owner" === KK.you.role || "coOwner" === KK.you.role;
          return {
            visibility: KK.visibility,
            canManage: iK,
            whitelist: iK ? [...null !== (wK = KK.whitelist) && void 0 !== wK ? wK : []] : []
          }
        }(AK.e.get("lobbyManage"));
        if (iK) return {
          settings: iK,
          cached: !1
        };
        const pK = UK.get(KK),
          aK = vK(),
          XK = pK && null !== aK && pK.account === aK && !pK.settings.canManage ? pK.settings : null;
        return {
          settings: XK,
          cached: null !== XK
        }
      }(KK, wK))), [XK, rK] = (0, pK.useState)(iK.settings), [WK, sK] = (0, pK.useState)(null === iK.settings || iK.cached), [jK, tK] = (0, pK.useState)(!0), RK = (0, pK.useRef)(XK);
      RK.current = XK;
      const cK = (0, pK.useRef)(iK.cached),
        PK = (0, pK.useRef)(0),
        uK = (0, pK.useRef)(0),
        YK = (0, pK.useRef)(!1),
        qK = (0, pK.useRef)(!0),
        gK = (0, pK.useCallback)(((wK, iK) => {
          cK.current = !1, null !== iK && iK === vK() && UK.set(KK, {
            account: iK,
            settings: wK
          })
        }), [KK]),
        IK = (0, pK.useCallback)((async wK => {
          const iK = ++PK.current,
            pK = vK(),
            AK = await (null !== wK && void 0 !== wK ? wK : aK.d.getSocialSettings(KK));
          qK.current && iK === PK.current && (tK(!1), sK(!1), "error" in AK ? cK.current && (cK.current = !1, UK.delete(KK), RK.current = null, rK(null)) : (gK(AK.settings, pK), rK(AK.settings)))
        }), [KK, gK]),
        LK = (0, pK.useCallback)((() => {
          tK(!0), IK()
        }), [IK]),
        HK = (0, pK.useCallback)((() => {
          uK.current > 0 ? YK.current = !0 : IK()
        }), [IK]);
      (0, pK.useEffect)((() => (qK.current = !0, QK.delete(KK), tK(!0), IK(null === wK || void 0 === wK ? void 0 : wK.response), () => {
        qK.current = !1
      })), [IK, KK, wK]);
      const hK = KK => {
        PK.current++, cK.current = !1, tK(!1), sK(!1), RK.current = KK, rK(KK)
      };
      return {
        settings: XK,
        unconfirmed: WK,
        loading: jK,
        retry: LK,
        refresh: HK,
        change: async function(wK, iK) {
          let {
            quiet: pK = !1,
            onAnswer: AK
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const XK = RK.current;
          if (null === XK) return !1;
          const rK = vK();
          hK(iK(XK)), uK.current > 0 && (YK.current = !0), uK.current++;
          const QK = await aK.d.setSocialSettings(KK, wK);
          uK.current--;
          const WK = !("error" in QK);
          if (!qK.current) return WK;
          if (null === AK || void 0 === AK || AK(QK), pK);
          else if ("error" in QK) VK.i.showMessage({
            translationKey: QK.error
          });
          else
            for (const KK of QK.notFound) VK.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: KK
              }
            });
          if (uK.current > 0) return WK;
          const UK = YK.current;
          return YK.current = !1, !UK && "settings" in QK ? (gK(QK.settings, rK), hK(QK.settings)) : (UK || hK(XK), IK()), WK
        }
      }
    }
  },
  42880: (KK, wK, iK) => {
    function pK(KK, wK) {
      const iK = wK.toLowerCase();
      for (const pK of KK)
        if (pK.toLowerCase() === iK) return !0;
      return !1
    }

    function aK(KK, wK, iK) {
      const aK = [],
        AK = [],
        XK = [];
      for (const VK of KK) !VK.isError && VK.name && ("inGame" === VK.location.status && VK.location.inLobbyName === wK || pK(iK, VK.name) ? AK.push({
        friend: VK,
        place: "here"
      }) : "offline" === VK.location.status ? XK.push({
        friend: VK,
        place: "offline"
      }) : aK.push({
        friend: VK,
        place: "online"
      }));
      return [...aK, ...AK, ...XK]
    }

    function AK(KK, wK, iK) {
      const aK = [],
        AK = KK.flatMap((KK => "here" === KK.place ? [KK.friend.name] : []));
      for (const XK of [...AK, ...wK]) pK(aK, XK) || pK(iK, XK) || aK.push(XK);
      return aK
    }

    function XK(KK, wK) {
      return null === KK || void 0 === KK || !KK.canManage || pK(KK.whitelist, wK) ? "none" : "whitelist" === KK.visibility ? "required" : "quiet"
    }

    function VK(KK) {
      if (null === KK) return !0;
      const {
        visibility: wK
      } = KK;
      return "public" === wK || "unlisted" === wK || "whitelist" === wK && KK.canManage
    }

    function rK(KK, wK, iK) {
      if (iK) {
        const iK = wK.filter((wK => !pK(KK.whitelist, wK)));
        return {
          ...KK,
          whitelist: [...KK.whitelist, ...iK]
        }
      }
      return {
        ...KK,
        whitelist: KK.whitelist.filter((KK => !pK(wK, KK)))
      }
    }

    function QK(KK, wK) {
      const iK = [];
      for (let pK = 0; pK < KK.length; pK += wK) iK.push(KK.slice(pK, pK + wK));
      return iK
    }
    iK.d(wK, {
      d: () => VK,
      f: () => AK,
      g: () => aK,
      k: () => pK,
      l: () => QK,
      p: () => XK,
      q: () => rK
    })
  },
  43153: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(59),
      aK = iK(4996);

    function AK() {
      const KK = (0, aK.h)("lobbyLeaderboardInfo");
      return (0, pK.useMemo)((() => function(KK) {
        if (null === KK) return null;
        const wK = Object.entries(KK),
          iK = wK.filter((KK => {
            let [, wK] = KK;
            return void 0 !== wK
          }));
        if (iK.length === wK.length) return KK;
        const pK = Object.fromEntries(iK),
          aK = Object.keys(KK).filter((KK => !Object.hasOwn(pK, KK)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aK.join(", ")}`), pK
      }(KK)), [KK])
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);