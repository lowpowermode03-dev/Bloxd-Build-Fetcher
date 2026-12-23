export const id = 324;
export const ids = [324];
export const modules = {
  44582: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      LobbyManageView: () => OG
    });
    var kV = FV(76),
      iV = FV(1996),
      lV = FV(42695),
      fV = FV(4316),
      KV = FV(4319),
      yV = FV(42550),
      IV = FV(1414),
      dV = FV.n(IV),
      XV = FV(1565),
      MV = FV(39313),
      LV = FV(1897),
      jV = FV(1988),
      RV = FV(1194);
    var eV = FV(2696),
      gV = FV(5574),
      YV = FV(1979),
      wV = FV(42213),
      oV = FV(5431),
      OV = FV(5580),
      tV = FV(2694),
      qV = FV(42436),
      AV = FV(2223),
      TV = FV(5288),
      cV = FV(42688),
      pV = FV(2605),
      aV = FV(2351),
      BV = FV(1444);

    function mV(VV) {
      let {
        status: GV
      } = VV;
      return (0, BV.jsx)("span", {
        className: dV()("LobbyManageStatus", {
          LobbyManageStatusRefused: !GV.ok
        }),
        children: (0, BV.jsx)(pV.c, {
          text: GV.text
        })
      })
    }

    function DV(VV) {
      let {
        names: GV,
        cap: FV,
        filterFrom: iV,
        moreLabel: lV,
        reveal: fV = null,
        renderRow: KV
      } = VV;
      const {
        t: yV
      } = (0, XV.D)(), [IV, dV] = (0, kV.useState)(!1), [MV, jV] = (0, kV.useState)(""), RV = IV || null !== fV && GV.indexOf(fV) >= FV, eV = (RV || GV.length <= FV) && null !== iV && GV.length > iV, YV = MV.trim().toLowerCase();
      let wV = RV ? GV : GV.slice(0, FV);
      return eV && "" !== YV && (wV = wV.filter((VV => VV.toLowerCase().includes(YV)))), (0, BV.jsxs)(BV.Fragment, {
        children: [eV && (0, BV.jsx)(aV.c, {
          className: "LobbyManageFilter",
          placeholderText: yV("lobbyManage:findName"),
          ariaLabel: yV("lobbyManage:findName"),
          onValueChange: VV => {
            jV(VV)
          }
        }), wV.length > 0 && (0, BV.jsx)("div", {
          className: "PlayerRows",
          children: wV.map(((VV, GV) => KV(VV, wV.length - GV)))
        }), !RV && GV.length > FV && (0, BV.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, BV.jsx)(gV.g, {
            label: (0, BV.jsxs)(BV.Fragment, {
              children: [lV, " ", (0, BV.jsx)(LV.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              dV(!0)
            }
          })
        })]
      })
    }

    function CV(VV) {
      let {
        value: GV,
        placeholder: FV,
        ariaLabel: iV,
        maxLength: lV,
        wide: fV = !1,
        onSave: KV
      } = VV;
      const yV = (0, kV.useRef)(null),
        [IV, XV] = (0, kV.useState)(0),
        MV = (0, kV.useRef)(!0),
        LV = (0, kV.useRef)(null),
        jV = (0, kV.useRef)({
          value: GV,
          onSave: KV
        });
      jV.current = {
        value: GV,
        onSave: KV
      };
      const RV = () => {
        const VV = LV.current;
        LV.current = null, null !== VV && VV !== jV.current.value && jV.current.onSave(VV).then((() => {
          MV.current && XV((VV => VV + 1))
        }))
      };
      return (0, kV.useEffect)((() => {
        null === LV.current && yV.current && (yV.current.value = GV)
      }), [GV, IV]), (0, kV.useEffect)((() => () => {
        MV.current = !1, RV()
      }), []), (0, BV.jsx)("div", {
        className: dV()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: fV
        }),
        onBlur: RV,
        children: (0, BV.jsx)(aV.c, {
          domRef: yV,
          defaultValue: GV,
          placeholderText: FV,
          ariaLabel: iV,
          maxLength: lV,
          onValueChange: VV => {
            LV.current = VV
          },
          onEnter: RV
        })
      })
    }
    const UV = ["mod", "coOwner"],
      JV = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function EV(VV) {
      var GV, FV, lV, fV;
      let {
        name: KV,
        place: IV,
        openedIn: dV,
        isYou: MV,
        manage: jV,
        hiddenNames: RV,
        zIndex: eV
      } = VV;
      const {
        t: gV,
        selectedLanguage: pV
      } = (0, XV.D)(), [aV, DV] = (0, kV.useState)(null), {
        state: CV
      } = jV, EV = `player:${KV}`, uV = (0, wV.i)(IV, null !== CV.gamemodes), rV = jV.statusOf(EV), ZV = jV.isPending(EV), WV = (0, yV.h)(), vV = Date.now(), SV = VV => {
        var GV, FV;
        return null !== (GV = null === (FV = (VV => CV.roles.find((GV => GV.role === VV)))(VV)) || void 0 === FV ? void 0 : FV.label) && void 0 !== GV ? GV : VV
      }, PV = VV => {
        const GV = JV[VV];
        return void 0 === GV ? void 0 : gV(GV)
      }, HV = "here" === IV.section || "away" === IV.section ? IV.player : null, nV = null !== (GV = WV.get("role")) && void 0 !== GV ? GV : null === HV || void 0 === HV ? void 0 : HV.role, xV = "here" === IV.section ? IV.player.id : null, sV = (0, tV.e)(KV), NV = null === xV ? null !== (FV = (0, OV.c)(KV)) && void 0 !== FV ? FV : (0, qV.k)(KV, null) : (0, OV.j)(xV, KV).playerSocialPreview, zV = function() {
        jV.send(...arguments)
      }, bV = (VV, GV) => {
        WV.hold("role", VV, jV.send({
          type: "setRole",
          name: KV,
          role: VV
        }, EV, GV))
      };
      let hV = null;
      if ("ban" === (null === aV || void 0 === aV ? void 0 : aV.kind)) hV = gV("lobbyManageEntry:banConfirm", {
        playerName: KV
      });
      else if ("role" === (null === aV || void 0 === aV ? void 0 : aV.kind)) {
        var QV;
        hV = `${gV("lobbyManage:roleConfirm",{playerName:KV,role:SV(aV.role)})} ${null!==(QV=PV(aV.role))&&void 0!==QV?QV:""}`
      } else if (rV) hV = (0, BV.jsx)(mV, {
        status: rV
      });
      else if (MV) hV = gV("lobbyManage:you");
      else if ("here" === IV.section) "none" === IV.player.role && vV - IV.player.at < 6e5 && (hV = (0, cV.f)(gV, pV.code, "lobbyManage:joinedAgo", IV.player.at, vV));
      else if ("away" === IV.section) {
        if (IV.player.at > 0) {
          const VV = "kicked" === IV.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          hV = (0, cV.f)(gV, pV.code, VV, IV.player.at, vV)
        }
      } else "banned" === IV.section ? null !== IV.bannedAt && (hV = (0, cV.f)(gV, pV.code, "lobbyManage:bannedAgo", IV.bannedAt, vV)) : "banned" === dV && (hV = gV("lobbyManageEntry:unbanned"));
      return (0, BV.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": KV,
        children: (0, BV.jsxs)(oV.g, {
          playerSocialPreview: NV,
          isFriend: sV,
          onFriendRemoved: VV => {
            AV.c.removeFriendFromState(VV)
          },
          status: hV,
          opensProfileCard: !MV && (0, OV.l)(!0, KV, RV),
          zIndex: eV,
          children: [null !== aV && (0, BV.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === aV.kind && (0, BV.jsxs)(YV.N, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                DV(null), zV({
                  type: "ban",
                  name: KV
                }, EV)
              },
              children: [(0, BV.jsx)(LV.e, {
                name: "gavel"
              }), (0, BV.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: gV("lobbyManageEntry:ban")
              })]
            }), "role" === aV.kind && (0, BV.jsx)(YV.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: aV.role
              },
              onClick: () => {
                DV(null), bV(aV.role)
              },
              children: gV("lobbyManage:makeRole", {
                role: SV(aV.role)
              })
            }), (0, BV.jsx)(YV.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                DV(null)
              },
              children: gV("general:cancel")
            })]
          }), null === aV && (0, BV.jsxs)(BV.Fragment, {
            children: [(0, BV.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [uV.gamemode && null !== HV && (0, BV.jsx)(TV.b, {
                options: (null !== (lV = CV.gamemodes) && void 0 !== lV ? lV : []).map((VV => ({
                  value: VV.value,
                  label: (0, cV.d)(gV, VV.label, RV)
                }))),
                value: null !== (fV = WV.get("gamemode")) && void 0 !== fV ? fV : HV.gamemode,
                disabled: ZV,
                revealOnOpen: !0,
                onChange: VV => {
                  (0, iV.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: VV.value
                  }), WV.hold("gamemode", VV.value, jV.send({
                    type: "setGamemode",
                    name: KV,
                    gamemode: VV.value
                  }, EV))
                }
              }), uV.roles.length > 0 && null !== HV && (0, BV.jsx)(TV.b, {
                options: [...CV.roles].reverse().filter((VV => uV.roles.includes(VV.role))).map((VV => ({
                  value: VV.role,
                  label: VV.label
                }))),
                value: "none" === nV ? void 0 : nV,
                placeholder: gV("lobbyManageEntry:giveRole"),
                disabled: ZV,
                revealOnOpen: !0,
                onChange: VV => {
                  var GV;
                  (GV = VV.value) !== (null === HV || void 0 === HV ? void 0 : HV.role) && (UV.includes(GV) ? DV({
                    kind: "role",
                    role: GV
                  }) : ((0, iV.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: GV
                  }), bV(GV, PV(GV))))
                }
              }), null !== uV.fixedRole && (0, BV.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: SV(uV.fixedRole)
              })]
            }), (0, BV.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [uV.kick && (0, BV.jsxs)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gV("lobbyManageEntry:kick")} ${KV}`,
                disabled: ZV,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  zV({
                    type: "kick",
                    name: KV
                  }, EV)
                },
                children: [(0, BV.jsx)(LV.e, {
                  name: "person-falling-burst"
                }), (0, BV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gV("lobbyManageEntry:kick")
                })]
              }), uV.ban && (0, BV.jsxs)(YV.P, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${gV("lobbyManageEntry:ban")} ${KV}`,
                disabled: ZV,
                padDestructive: !0,
                onClick: () => {
                  DV({
                    kind: "ban"
                  })
                },
                children: [(0, BV.jsx)(LV.e, {
                  name: "gavel"
                }), (0, BV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gV("lobbyManageEntry:ban")
                })]
              }), uV.unban && (0, BV.jsxs)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gV("lobbyManageEntry:unban")} ${KV}`,
                disabled: ZV,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  zV({
                    type: "unban",
                    name: KV
                  }, EV)
                },
                children: [(0, BV.jsx)(LV.e, {
                  name: "user-unlock"
                }), (0, BV.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gV("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var uV = FV(5675);

    function rV(VV) {
      var GV, FV, iV, lV;
      let {
        manage: fV,
        focusRequest: KV,
        onFocused: yV
      } = VV;
      const {
        t: IV
      } = (0, XV.D)(), dV = (0, eV.i)("players"), MV = (0, eV.i)("hiddenPlayerNames"), jV = (0, kV.useRef)(null), {
        state: RV
      } = fV, oV = null === dV.localId ? null : null !== (GV = null === (FV = dV.byId[dV.localId]) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : null, [OV] = (0, kV.useState)((() => (0, wV.q)(RV, oV))), tV = (0, wV.l)(OV, RV, oV), [qV, AV] = (0, kV.useState)(!1), TV = (0, wV.f)(RV, oV), cV = fV.statusOf("kickAll");
      (0, kV.useEffect)((() => {
        var VV, GV;
        if (null === KV) return;
        const FV = null === (VV = jV.current) || void 0 === VV ? void 0 : VV.querySelector(`[data-lobby-manage-row="${CSS.escape(KV.name)}"]`);
        null === FV || void 0 === FV || FV.scrollIntoView({
          block: "center"
        }), null === FV || void 0 === FV || null === (GV = FV.querySelector(".ProfilePreview")) || void 0 === GV || GV.focus({
          preventScroll: !0
        }), yV(KV.seq)
      }), [null === KV || void 0 === KV ? void 0 : KV.seq]);
      const pV = VV => (GV, FV) => (0, BV.jsx)(EV, {
        name: GV,
        place: (0, wV.d)(RV, GV),
        openedIn: VV,
        isYou: GV === oV,
        manage: fV,
        hiddenNames: MV,
        zIndex: FV
      }, GV);
      return (0, BV.jsxs)("div", {
        ref: jV,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [tV.here.length > 0 && (0, BV.jsxs)(uV.c, {
          className: "LobbyManageBox",
          children: [(0, BV.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, BV.jsx)(gV.g, {
              label: IV("lobbyManage:here"),
              meta: RV.here.length
            }), TV >= wV.m && !qV && (0, BV.jsxs)(YV.P, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: fV.isPending("kickAll"),
              onClick: () => {
                AV(!0)
              },
              children: [(0, BV.jsx)(LV.e, {
                name: "person-falling-burst"
              }), " ", IV("lobbyManage:kickAll")]
            })]
          }), qV && TV >= wV.m && (0, BV.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, BV.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: IV("lobbyManage:kickAllConfirm", {
                count: TV
              })
            }), (0, BV.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, BV.jsx)(YV.N, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  AV(!1), fV.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: IV("lobbyManage:kickAll")
              }), (0, BV.jsx)(YV.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  AV(!1)
                },
                children: IV("general:cancel")
              })]
            })]
          }), cV && (0, BV.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, BV.jsx)(mV, {
              status: cV
            })
          }), (0, BV.jsx)(DV, {
            names: tV.here,
            cap: tV.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: pV("here")
          })]
        }), tV.away.length > 0 && (0, BV.jsxs)(uV.c, {
          className: "LobbyManageBox",
          children: [(0, BV.jsx)(gV.g, {
            label: IV("lobbyManage:notHere"),
            meta: tV.away.length
          }), (0, BV.jsx)(DV, {
            names: tV.away,
            cap: 5,
            filterFrom: null,
            moreLabel: IV("lobbyManage:allCount", {
              count: tV.away.length
            }),
            reveal: null !== (iV = null === KV || void 0 === KV ? void 0 : KV.name) && void 0 !== iV ? iV : null,
            renderRow: pV("away")
          })]
        }), tV.banned.length > 0 && (0, BV.jsxs)(uV.c, {
          className: "LobbyManageBox",
          children: [(0, BV.jsx)(gV.g, {
            label: IV("lobbyManage:banned"),
            meta: tV.banned.length
          }), (0, BV.jsx)(DV, {
            names: tV.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: IV("lobbyManage:allCount", {
              count: tV.banned.length
            }),
            reveal: null !== (lV = null === KV || void 0 === KV ? void 0 : KV.name) && void 0 !== lV ? lV : null,
            renderRow: pV("banned")
          })]
        })]
      })
    }
    var ZV = FV(7126),
      WV = FV(42411),
      vV = FV(42433),
      SV = FV(42426),
      PV = FV(42419),
      HV = FV(3090),
      nV = FV(42441),
      xV = FV(42449);

    function sV(VV) {
      const GV = new Set;
      for (const FV of VV) GV.add(FV.toLowerCase());
      return GV
    }

    function NV(VV) {
      var GV, FV;
      let {
        state: iV,
        lobbyName: lV,
        listed: fV,
        isListed: KV,
        Jw: yV,
        JC: IV,
        statusOf: dV
      } = VV;
      const {
        t: MV,
        selectedLanguage: LV
      } = (0, XV.D)(), jV = (0, AV.j)(), RV = (0, eV.i)("players"), YV = null === RV.localId ? null : null !== (GV = null === (FV = RV.byId[RV.localId]) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : null, wV = (0, kV.useMemo)((() => (0, PV.f)(jV.friends, lV, iV.here.map((VV => VV.name)))), [jV.friends, lV, iV.here]), oV = new Map(wV.map((VV => [VV.friend.name.toLowerCase(), VV]))), tV = function(VV) {
        let {
          refused: GV,
          listed: FV,
          here: kV,
          friends: iV,
          excluded: lV
        } = VV;
        const fV = sV(lV),
          KV = VV => VV.filter((VV => {
            const GV = VV.toLowerCase();
            return !fV.has(GV) && (fV.add(GV), !0)
          }));
        return {
          added: [],
          refused: KV(GV),
          listed: KV(FV),
          suggested: KV([...kV, ...iV])
        }
      }({
        refused: iV.refused.map((VV => VV.name)),
        listed: fV,
        here: iV.here.map((VV => VV.name)),
        friends: wV.flatMap((VV => "here" === VV.place ? [] : [VV.friend.name])),
        excluded: [...null === YV ? [] : [YV], ...[...iV.here, ...iV.away].flatMap((VV => "none" === VV.role || (0, PV.g)(fV, VV.name) ? [] : [VV.name]))]
      }), [TV] = (0, kV.useState)(tV), [pV, aV] = (0, kV.useState)([]), CV = function(VV, GV, FV) {
        const kV = sV(FV),
          iV = sV([...FV, ...VV.refused, ...VV.listed, ...VV.suggested]),
          lV = FV => [...VV[FV].filter((VV => !kV.has(VV.toLowerCase()))), ...GV[FV].filter((VV => {
            const GV = VV.toLowerCase();
            return !iV.has(GV) && (iV.add(GV), !0)
          }))];
        return {
          added: [...FV],
          refused: lV("refused"),
          listed: lV("listed"),
          suggested: lV("suggested")
        }
      }(TV, tV, pV), UV = (VV, GV) => {
        var FV, kV;
        const lV = VV.toLowerCase(),
          fV = oV.get(lV),
          IV = iV.here.find((VV => VV.name.toLowerCase() === lV)),
          XV = iV.refused.find((VV => VV.name.toLowerCase() === lV)),
          jV = null !== (FV = null === dV || void 0 === dV ? void 0 : dV(VV)) && void 0 !== FV ? FV : null;
        let RV = null;
        jV ? RV = (0, BV.jsx)(mV, {
          status: jV
        }) : XV ? RV = (0, cV.f)(MV, LV.code, "lobbyManage:triedToJoinAgo", XV.at, Date.now()) : fV && IV ? RV = MV("lobbyManage:friendHere") : fV ? RV = "online" === fV.place ? MV("lobbyManage:friendOnline") : MV("lobbyManage:friend") : IV && (RV = MV("lobbyManage:hereStatus"));
        let eV = null !== (kV = null === fV || void 0 === fV ? void 0 : fV.friend) && void 0 !== kV ? kV : (0, qV.k)(VV, null);
        return !fV && null !== IV && void 0 !== IV && IV.id && (eV = (0, OV.j)(IV.id, IV.name).playerSocialPreview), (0, BV.jsx)(nV.d, {
          playerSocialPreview: eV,
          isFriend: void 0 !== fV,
          hideFriendBadge: !0,
          status: RV,
          zIndex: GV,
          PX: {
            on: KV(VV),
            onChange: GV => {
              yV(VV, GV)
            }
          }
        }, lV)
      }, JV = [...CV.added, ...CV.refused];
      return (0, BV.jsxs)(uV.c, {
        className: "LobbyManageBox",
        children: [(0, BV.jsx)(gV.g, {
          label: MV("worldSocial:whitelist"),
          meta: fV.length
        }), (0, BV.jsx)(xV.b, {
          label: MV("lobbyManage:add"),
          icon: "user-check",
          placeholder: MV("socialBar:enterPlayerName"),
          onSubmit: async VV => {
            const GV = await IV(VV);
            return GV.ok && aV((GV => [VV, ...GV])), GV
          }
        }), JV.length > 0 && (0, BV.jsx)("div", {
          className: "PlayerRows",
          children: JV.map(((VV, GV) => UV(VV, JV.length - GV)))
        }), (0, BV.jsx)(DV, {
          names: CV.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: MV("lobbyManage:allOnWhitelist", {
            count: CV.listed.length
          }),
          renderRow: UV
        }), (0, BV.jsx)(DV, {
          names: CV.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: MV("lobbyManage:allCount", {
            count: CV.suggested.length
          }),
          renderRow: UV
        })]
      })
    }

    function zV(VV) {
      let {
        manage: GV,
        listing: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), lV = (VV, FV) => ((0, iV.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: VV
      }), GV.send({
        type: "setListing",
        field: VV,
        value: FV
      }, `listing:${VV}`)), fV = VV => {
        const FV = GV.statusOf(`listing:${VV}`);
        return FV && !FV.ok && (0, BV.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, BV.jsx)(mV, {
            status: FV
          })
        })
      };
      return (0, BV.jsxs)(uV.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, BV.jsx)(gV.g, {
          label: kV("lobbyManage:inWorldsList")
        }), (0, BV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, BV.jsx)("div", {
            className: "SliderText",
            children: kV("lobbyManage:description")
          }), (0, BV.jsx)(CV, {
            value: FV.description,
            ariaLabel: kV("lobbyManage:description"),
            wide: !0,
            onSave: VV => lV("description", VV)
          })]
        }), fV("description"), (0, BV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, BV.jsx)("div", {
            className: "SliderText",
            children: kV("lobbyManage:emojis")
          }), (0, BV.jsx)(CV, {
            value: FV.emojis,
            ariaLabel: kV("lobbyManage:emojis"),
            onSave: VV => lV("emojis", VV)
          })]
        }), fV("emojis"), (0, BV.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, BV.jsx)("div", {
            className: "SliderText",
            children: kV("lobbyManage:colour")
          }), (0, BV.jsx)(bV, {
            value: FV.colour,
            ariaLabel: kV("lobbyManage:colour"),
            onSave: VV => {
              lV("colour", VV)
            }
          })]
        }), fV("colour")]
      })
    }

    function bV(VV) {
      let {
        value: GV,
        ariaLabel: FV,
        onSave: iV
      } = VV;
      const lV = (0, kV.useRef)(null),
        fV = (0, kV.useRef)({
          value: GV,
          onSave: iV
        });
      fV.current = {
        value: GV,
        onSave: iV
      };
      const KV = (0, kV.useRef)(null),
        yV = (0, kV.useRef)(!1),
        IV = VV => {
          yV.current && VV.value !== fV.current.value && VV.value !== KV.current && (KV.current = VV.value, fV.current.onSave(VV.value))
        };
      return (0, kV.useEffect)((() => {
        lV.current && document.activeElement !== lV.current && (lV.current.value = GV)
      }), [GV]), (0, kV.useEffect)((() => {
        const VV = lV.current,
          GV = () => {
            IV(VV)
          };
        return VV.addEventListener("change", GV), () => {
          VV.removeEventListener("change", GV), IV(VV)
        }
      }), []), (0, BV.jsx)("input", {
        ref: lV,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: GV,
        "aria-label": FV,
        onInput: () => {
          yV.current = !0
        },
        onBlur: VV => {
          IV(VV.currentTarget)
        }
      })
    }

    function hV(VV) {
      let {
        manage: GV
      } = VV;
      const {
        lobbyName: FV,
        shownLobbyName: kV
      } = (0, eV.i)("connectedGame");
      return GV.state.you.canSetVisibility && null !== FV ? (0, BV.jsx)(VG, {
        manage: GV,
        lobbyName: FV,
        worldCode: null !== kV && void 0 !== kV ? kV : FV
      }, FV) : (0, BV.jsx)(GG, {
        manage: GV,
        lobbyName: null !== FV && void 0 !== FV ? FV : ""
      })
    }

    function QV(VV) {
      return VV.map((VV => VV.toLowerCase())).sort().join(",")
    }

    function VG(VV) {
      var GV;
      let {
        manage: FV,
        lobbyName: lV,
        worldCode: fV
      } = VV;
      const {
        t: KV
      } = (0, XV.D)(), {
        settings: yV,
        loading: IV,
        change: dV,
        retry: MV,
        refresh: LV
      } = (0, WV.j)(lV), RV = (0, AV.j)(), {
        state: eV
      } = FV, wV = (0, kV.useRef)(yV);
      wV.current = yV;
      const oV = QV(null !== (GV = eV.whitelist) && void 0 !== GV ? GV : []),
        OV = null !== eV.whitelist;
      (0, kV.useEffect)((() => {
        const VV = wV.current;
        null !== VV && (VV.visibility !== eV.visibility || OV && QV(VV.whitelist) !== oV) && LV()
      }), [eV.visibility, oV, OV, LV]);
      const tV = async (VV, GV) => {
        let FV = null;
        return await dV(VV, GV, {
          quiet: !0,
          onAnswer: VV => {
            FV = VV
          }
        }), FV
      }, qV = (VV, GV) => {
        null !== GV && "error" in GV && FV.showStatus(VV, {
          ok: !1,
          text: [KV(GV.error)]
        })
      }, TV = async VV => {
        if (null === yV || VV === yV.visibility) return;
        (0, iV.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: VV
        });
        const GV = "whitelist" === VV ? (0, PV.d)((0, PV.f)(RV.friends, lV, eV.here.map((VV => VV.name))), HV.g.getRecentlyInvited(lV), yV.whitelist) : [],
          FV = await tV({
            setVisibility: VV
          }, (GV => ({
            ...GV,
            visibility: VV
          })));
        qV("mode", FV), null === FV || "error" in FV || await (async VV => {
          for (const GV of (0, PV.j)(VV, ZV.z))
            if (!await dV({
                whitelistAdd: GV
              }, (VV => (0, PV.q)(VV, GV, !0)))) return !1;
          return !0
        })(GV)
      }, cV = (0, kV.useMemo)((() => {
        var VV;
        if (null === yV) return [];
        const GV = null !== (VV = eV.whitelist) && void 0 !== VV ? VV : [];
        return [...GV.filter((VV => (0, PV.g)(yV.whitelist, VV))), ...yV.whitelist.filter((VV => !(0, PV.g)(GV, VV)))]
      }), [yV, eV.whitelist]), pV = FV.statusOf("mode");
      return (0, BV.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, BV.jsxs)(uV.c, {
          className: "LobbyManageBox",
          children: [(0, BV.jsx)(gV.g, {
            label: KV("worldSocial:whoCanJoin")
          }), null === yV && IV && (0, BV.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, BV.jsx)(jV.c, {})
          }), null === yV && !IV && (0, BV.jsx)(YV.e, {
            className: "SmallTextLight",
            onClick: MV,
            children: KV("worldSocial:loadFailed")
          }), null !== yV && (0, BV.jsx)(vV.b, {
            visibility: yV.visibility,
            onPick: VV => {
              TV(VV)
            }
          }), pV && (0, BV.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, BV.jsx)(mV, {
              status: pV
            })
          }), null !== yV && "private" !== yV.visibility && (0, BV.jsx)(SV.d, {
            worldCode: fV,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === yV || void 0 === yV ? void 0 : yV.visibility) && (0, BV.jsx)(NV, {
          state: eV,
          lobbyName: lV,
          listed: cV,
          isListed: VV => (0, PV.g)(yV.whitelist, VV),
          Jw: (VV, GV) => {
            (0, iV.reportAnalyticsClick)(GV ? {
              id: "lobby_manage.whitelist_add",
              value: "PX"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), tV(GV ? {
              whitelistAdd: [VV]
            } : {
              whitelistRemove: VV
            }, (FV => (0, PV.q)(FV, [VV], GV))).then((GV => {
              qV(`whitelist:${VV.toLowerCase()}`, GV)
            }))
          },
          JC: async VV => {
            (0, iV.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const GV = await tV({
              whitelistAdd: [VV]
            }, (GV => (0, PV.q)(GV, [VV], !0)));
            return null === GV ? {
              ok: !1,
              error: KV("worldSocial:changeFailed")
            } : "error" in GV ? {
              ok: !1,
              error: KV(GV.error)
            } : (0, PV.g)(GV.notFound, VV) ? {
              ok: !1,
              error: KV("lobbyManage:noPlayerCalled", {
                playerName: VV
              })
            } : {
              ok: !0
            }
          },
          statusOf: VV => FV.statusOf(`whitelist:${VV.toLowerCase()}`)
        }), "public" === (null === yV || void 0 === yV ? void 0 : yV.visibility) && null !== eV.listing && (0, BV.jsx)(zV, {
          manage: FV,
          listing: eV.listing
        })]
      })
    }

    function GG(VV) {
      var GV;
      let {
        manage: FV,
        lobbyName: kV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), {
        state: fV
      } = FV, KV = (0, yV.h)(), IV = null !== (GV = fV.whitelist) && void 0 !== GV ? GV : [];
      return (0, BV.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, BV.jsxs)(uV.c, {
          className: "LobbyManageBox",
          children: [(0, BV.jsx)(gV.g, {
            label: lV("worldSocial:whoCanJoin")
          }), (0, BV.jsx)("div", {
            className: "LobbyManageModeText",
            children: lV(`worldSocial:${fV.visibility}`)
          })]
        }), "whitelist" === fV.visibility && fV.you.canEditWhitelist && (0, BV.jsx)(NV, {
          state: fV,
          lobbyName: kV,
          listed: IV,
          isListed: VV => {
            var GV;
            return null !== (GV = KV.get(VV.toLowerCase())) && void 0 !== GV ? GV : (0, PV.g)(IV, VV)
          },
          Jw: (VV, GV) => {
            (0, iV.reportAnalyticsClick)(GV ? {
              id: "lobby_manage.whitelist_add",
              value: "PX"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const kV = VV.toLowerCase();
            KV.hold(kV, GV, FV.send(GV ? {
              type: "whitelistAdd",
              names: [VV]
            } : {
              type: "whitelistRemove",
              name: VV
            }, `whitelist:${kV}`))
          },
          JC: async VV => {
            (0, iV.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const GV = await FV.send({
              type: "whitelistAdd",
              names: [VV]
            }, "whitelist-field");
            return GV.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, BV.jsx)(pV.c, {
                text: GV.message
              })
            }
          },
          statusOf: VV => FV.statusOf(`whitelist:${VV.toLowerCase()}`)
        }), "public" === fV.visibility && null !== fV.listing && (0, BV.jsx)(zV, {
          manage: FV,
          listing: fV.listing
        })]
      })
    }
    var FG = FV(10440),
      kG = FV(1878);
    const iG = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const lG = (0, kV.memo)((function(VV) {
      var GV;
      let {
        rule: FV,
        value: kV,
        status: iV,
        pending: lV,
        hiddenNames: fV,
        UH: KV,
        onAction: yV
      } = VV;
      const {
        t: IV
      } = (0, XV.D)(), dV = VV => KV(FV, VV), MV = (VV, GV) => {
        yV(FV, VV, GV)
      }, LV = (0, cV.d)(IV, FV.label, fV), jV = FV.info ? (0, cV.d)(IV, FV.info, fV) : void 0, RV = FV.placeholder ? (0, cV.d)(IV, FV.placeholder, fV) : void 0, eV = (null !== (GV = FV.options) && void 0 !== GV ? GV : []).map((VV => ({
        value: VV.value,
        label: (0, cV.d)(IV, VV.label, fV)
      }))), gV = Math.max(0, ...eV.map((VV => function(VV) {
        let GV = 0;
        for (const FV of VV) GV += iG.test(FV) ? 2 : 1;
        return GV
      }(VV.label)))), wV = iV && (0, BV.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, BV.jsx)(mV, {
          status: iV
        })
      }), oV = (0, BV.jsxs)("div", {
        className: "SliderText",
        children: [LV, void 0 !== jV && (0, BV.jsx)(kG.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: jV
        })]
      });
      return "toggle" === FV.kind ? (0, BV.jsxs)(BV.Fragment, {
        children: [(0, BV.jsx)(FG.d, {
          label: LV,
          checked: !0 === kV,
          circleInfoText: jV,
          disabled: lV,
          onClick: dV
        }), wV]
      }) : "choice" === FV.kind && eV.length <= 3 ? (0, BV.jsxs)(BV.Fragment, {
        children: [(0, BV.jsx)(FG.e, {
          label: LV,
          options: eV,
          value: String(kV),
          circleInfoText: jV,
          onChange: dV
        }), wV]
      }) : (0, BV.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [oV, "choice" === FV.kind && (0, BV.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": gV
          },
          children: (0, BV.jsx)(TV.b, {
            options: eV,
            value: String(kV),
            disabled: lV,
            revealOnOpen: !0,
            onChange: VV => {
              dV(VV.value)
            }
          })
        }), ("number" === FV.kind || "text" === FV.kind) && (0, BV.jsx)(CV, {
          value: null === kV ? "" : String(kV),
          placeholder: RV,
          ariaLabel: LV,
          onSave: VV => {
            const GV = VV.trim(),
              kV = Number(GV);
            return dV("number" === FV.kind && "" !== GV && Number.isFinite(kV) ? kV : GV)
          }
        }), "action" === FV.kind && (0, BV.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [eV.length > 3 && (0, BV.jsx)(TV.b, {
            options: eV,
            value: {
              value: "",
              label: null !== RV && void 0 !== RV ? RV : LV
            },
            disabled: lV,
            revealOnOpen: !0,
            onChange: VV => {
              MV(VV.value)
            }
          }), eV.length > 0 && eV.length <= 3 && eV.map((VV => (0, BV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: lV,
            onClick: () => {
              MV(VV.value)
            },
            children: VV.label
          }, VV.value))), 0 === eV.length && (0, BV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: lV,
            onClick: () => {
              MV()
            },
            children: null !== RV && void 0 !== RV ? RV : LV
          })]
        }), "names" === FV.kind && (0, BV.jsx)(fG, {
          names: Array.isArray(kV) ? kV : [],
          pending: lV,
          onAction: MV
        }), wV]
      })
    }));

    function fG(VV) {
      let {
        names: GV,
        pending: FV,
        onAction: iV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = (0, kV.useRef)(null), [KV, yV] = (0, kV.useState)(""), IV = () => {
        const VV = KV.trim();
        "" !== VV && (iV(VV, "add"), fV.current && (fV.current.value = ""), yV(""))
      };
      return (0, BV.jsxs)("div", {
        className: "LobbyManageNames",
        children: [GV.map((VV => (0, BV.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, BV.jsx)("span", {
            className: "LobbyManageNameText",
            children: VV
          }), (0, BV.jsx)(YV.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: lV("lobbyManage:removeName", {
              name: VV
            }),
            disabled: FV,
            onClick: () => {
              iV(VV, "remove")
            },
            children: (0, BV.jsx)(LV.e, {
              name: "xmark"
            })
          })]
        }, VV))), (0, BV.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, BV.jsx)(aV.c, {
            domRef: fV,
            placeholderText: lV("lobbyManage:namePlaceholder"),
            ariaLabel: lV("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: VV => {
              yV(VV)
            },
            onEnter: IV
          }), (0, BV.jsx)(YV.e, {
            className: "SmallTextLight",
            disabled: FV || "" === KV.trim(),
            onClick: IV,
            children: lV("lobbyManage:addHere")
          })]
        })]
      })
    }
    const KG = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function yG(VV, GV) {
      return KG.map((FV => {
        let {
          group: kV,
          title: iV
        } = FV;
        const lV = VV.filter((VV => VV.group === kV && void 0 === VV.parent)).map((FV => {
          const kV = !0 === GV(FV) ? VV.filter((VV => VV.parent === FV.key)) : [];
          return {
            rule: FV,
            children: kV
          }
        }));
        return {
          group: kV,
          title: iV,
          items: lV
        }
      }))
    }

    function IG(VV) {
      return VV.flatMap((VV => {
        let {
          items: GV
        } = VV;
        return GV.flatMap((VV => {
          let {
            rule: GV,
            children: FV
          } = VV;
          return [GV, ...FV]
        }))
      }))
    }

    function dG(VV) {
      let {
        manage: GV,
        rowsShown: FV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = (0, eV.i)("hiddenPlayerNames"), {
        rules: KV
      } = GV.state, IV = (0, yV.h)(), dV = VV => {
        const GV = IV.get(VV.key);
        return void 0 === GV ? VV.value : GV
      }, MV = yG(KV, dV), [LV] = (0, kV.useState)((() => IG(MV).map((VV => VV.key)))), jV = FV === 1 / 0 ? null : new Set(LV.slice(0, FV)), RV = VV => null === jV || jV.has(VV.key), {
        hold: YV
      } = IV, wV = (0, kV.useCallback)(((VV, FV) => {
        (0, iV.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: VV.key
        });
        const kV = GV.send({
          type: "setRule",
          key: VV.key,
          value: FV
        }, `rule:${VV.key}`);
        return YV(VV.key, FV, kV), kV
      }), [GV, YV]), oV = (0, kV.useCallback)(((VV, FV, kV) => {
        (0, iV.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: VV.key
        }), GV.send({
          type: "ruleAction",
          key: VV.key,
          ...void 0 === FV ? {} : {
            arg: FV
          },
          ...void 0 === kV ? {} : {
            op: kV
          }
        }, `rule:${VV.key}`, void 0 === kV ? lV("lobbyManage:setJustNow") : void 0)
      }), [GV, lV]), OV = VV => {
        const FV = `rule:${VV.key}`;
        return (0, BV.jsx)(lG, {
          rule: VV,
          value: dV(VV),
          status: GV.statusOf(FV),
          pending: GV.isPending(FV),
          hiddenNames: fV,
          UH: wV,
          onAction: oV
        }, VV.key)
      };
      return (0, BV.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: MV.map((VV => {
          let {
            group: GV,
            title: FV,
            items: iV
          } = VV;
          const fV = iV.filter((VV => {
            let {
              rule: GV
            } = VV;
            return RV(GV)
          }));
          return 0 === fV.length ? null : (0, BV.jsxs)(kV.Fragment, {
            children: [(0, BV.jsx)(gV.g, {
              label: lV(FV)
            }), fV.map((VV => {
              let {
                rule: GV,
                children: FV
              } = VV;
              return 0 === FV.length ? OV(GV) : (0, BV.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [OV(GV), FV.filter(RV).map(OV)]
              }, GV.key)
            }))]
          }, GV)
        }))
      })
    }
    var XG = FV(39069),
      MG = FV(39062);

    function LG(VV) {
      let {
        sectionRef: GV,
        held: FV,
        heading: kV,
        children: iV
      } = VV;
      return (0, BV.jsxs)("section", {
        ref: GV,
        className: "ScrollSection",
        "data-pad-initial-area": FV || void 0,
        children: [kV && (0, BV.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": FV || void 0,
          "data-pad-unavailable": FV || void 0,
          children: (0, BV.jsx)(gV.g, {
            label: kV
          })
        }), iV]
      })
    }
    var jG = FV(44528);
    const RG = {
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
      eG = 5,
      gG = (0, kV.memo)((function(VV) {
        let {
          page: GV,
          manage: FV,
          leaderboard: iV,
          focusRequest: lV,
          onFocused: fV,
          ruleRowsShown: KV
        } = VV;
        return "leaderboard" === GV ? (0, BV.jsx)(kV.Suspense, {
          fallback: (0, BV.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, BV.jsx)(jV.c, {})
          }),
          children: iV
        }) : "joining" === GV ? (0, BV.jsx)(hV, {
          manage: FV
        }) : "rules" === GV ? (0, BV.jsx)(dG, {
          manage: FV,
          rowsShown: KV
        }) : (0, BV.jsx)(rV, {
          manage: FV,
          focusRequest: lV,
          onFocused: fV
        })
      }));

    function YG(VV) {
      let {
        page: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)(), kV = RG[GV];
      return (0, BV.jsxs)(BV.Fragment, {
        children: [(0, BV.jsx)(LV.e, {
          name: kV.icon
        }), " ", FV(kV.title)]
      })
    }

    function wG(VV) {
      var GV;
      const {
        t: FV
      } = (0, XV.D)(), {
        pages: lV,
        landing: fV
      } = VV, KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), IV = (0, kV.useRef)(null), [LV] = (0, kV.useState)(null !== (GV = null === fV || void 0 === fV ? void 0 : fV.page) && void 0 !== GV ? GV : null), jV = null !== LV && lV.includes(LV) ? [LV, ...lV.filter((VV => VV !== LV))] : lV, [eV] = (0, kV.useState)((() => {
        const GV = IG(yG(VV.manage.state.rules, (VV => VV.value)));
        return Math.max(1, Math.ceil(GV.length / eG))
      })), gV = jV.flatMap((VV => "rules" === VV ? Array(eV).fill(VV) : [VV])), YV = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)(VV), lV = FV >= GV;
        return lV && FV !== 1 / 0 && iV(1 / 0), (0, kV.useLayoutEffect)((() => {
          if (lV) return;
          let VV = !0;
          return (0, RV.h)().then((() => {
            VV && iV((VV => VV + 1))
          })), () => {
            VV = !1
          }
        }), [FV, lV]), lV ? 1 / 0 : FV
      }(1, gV.length), wV = gV.slice(0, YV), oV = new Set(wV), OV = YV < gV.length, tV = OV ? wV.filter((VV => "rules" === VV)).length * eG : 1 / 0, qV = (0, kV.useRef)(VV.focusRequest);
      qV.current = VV.focusRequest;
      const AV = (0, jG.c)({
          pages: lV,
          bodyRef: KV,
          innerRef: yV,
          tabsRef: IV,
          mountedCount: YV,
          lastMounted: OV ? gV[YV - 1] : null,
          placeFocused: VV => {
            const GV = document.activeElement,
              FV = qV.current,
              kV = null === FV ? null : VV.querySelector(`[data-lobby-manage-row="${CSS.escape(FV.name)}"]`);
            return !!(GV instanceof HTMLElement && null !== kV && void 0 !== kV && kV.contains(GV)) && (GV.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        TV = VV => {
          (0, iV.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: VV
          }), AV.jumpTo(VV)
        };
      (0, kV.useLayoutEffect)((() => {
        null !== fV && lV.includes(fV.page) && TV(fV.page)
      }), [null === fV || void 0 === fV ? void 0 : fV.seq]);
      const {
        onFocused: cV
      } = VV, {
        placeHeld: pV
      } = AV, aV = (0, kV.useCallback)((VV => {
        pV(), cV(VV)
      }), [cV]);
      return (0, BV.jsx)(MG.c, {
        children: (0, BV.jsxs)("div", {
          ref: KV,
          className: "LobbyManage",
          ...AV.scrollerProps,
          children: [lV.length > 1 && (0, BV.jsx)(XG.d, {
            tabs: lV.map((VV => ({
              value: VV,
              icon: RG[VV].icon,
              label: FV(RG[VV].title)
            }))),
            value: AV.lit,
            ariaLabel: FV("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: TV,
            rowRef: IV
          }), (0, BV.jsx)(MV.c, {}), (0, BV.jsx)("div", {
            ref: yV,
            className: dV()("ScrollSections", {
              Staging: OV
            }),
            children: lV.filter((VV => oV.has(VV))).map((GV => (0, BV.jsx)(LG, {
              sectionRef: AV.sectionRef(GV),
              held: GV === AV.held,
              heading: lV.length > 1 && (0, BV.jsx)(YG, {
                page: GV
              }),
              children: (0, BV.jsx)(gG, {
                page: GV,
                manage: VV.manage,
                leaderboard: VV.leaderboard,
                focusRequest: VV.focusRequest,
                onFocused: aV,
                ruleRowsShown: "rules" === GV ? tV : 1 / 0
              })
            }, GV)))
          })]
        })
      })
    }

    function oG(VV) {
      return void 0 === (null === VV || void 0 === VV ? void 0 : VV.page) ? null : {
        page: VV.page,
        seq: VV.seq
      }
    }

    function OG(VV) {
      let {
        leaderboard: GV
      } = VV;
      const FV = (0, yV.d)(),
        IV = (0, KV.f)((0, lV.b)()),
        dV = (0, fV.i)(),
        [XV, MV] = (0, kV.useState)((() => oG(dV))),
        [LV, jV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        null === dV && (0, iV.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kV.useEffect)((() => {
        null !== dV && (MV((VV => (null === VV || void 0 === VV ? void 0 : VV.seq) === dV.seq ? VV : oG(dV))), void 0 !== dV.focusName && "players" === dV.page ? jV({
          name: dV.focusName,
          seq: dV.seq
        }) : (0, fV.f)(dV.seq))
      }), [null === dV || void 0 === dV ? void 0 : dV.seq]), null === FV ? null : (0, BV.jsx)(wG, {
        pages: (0, KV.d)(FV.state, IV),
        manage: FV,
        leaderboard: GV,
        focusRequest: LV,
        onFocused: fV.f,
        landing: XV
      })
    }
  },
  42204: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      f: () => yV
    });
    var kV = FV(1996),
      iV = FV(2674),
      lV = FV(2645);
    const fV = 1e4;
    let KV = 0;

    function yV(VV) {
      const GV = ++KV;
      return new Promise((FV => {
        const KV = GV => {
            yV(), clearTimeout(IV), !1 === (null === GV || void 0 === GV ? void 0 : GV.ok) && (0, kV.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: VV.type
            }), FV(GV)
          },
          yV = iV.b.subscribe("lobbyManage", (VV => {
            const FV = function(VV, GV) {
              var FV;
              return null !== (FV = null === VV || void 0 === VV ? void 0 : VV.results.find((VV => VV.requestId === GV))) && void 0 !== FV ? FV : null
            }(VV, GV);
            null !== FV && KV(FV)
          })),
          IV = setTimeout((() => {
            KV(null)
          }), fV);
        lV.gameBridge.send("lobbyManage", {
          ...VV,
          requestId: GV
        })
      }))
    }
    const IV = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class dV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV;
        this.onChange = VV, this.sendAction = GV, this.pending = new Map, this.statuses = new Map
      }
      send(VV, GV, FV) {
        var kV;
        return this.statuses.delete(GV), this.pending.set(GV, (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 0) + 1), this.sendAction(VV).then((VV => {
          var kV;
          const iV = null !== VV && void 0 !== VV ? VV : {
              requestId: -1,
              ok: !1,
              message: IV
            },
            lV = (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 1) - 1;
          lV > 0 ? this.pending.set(GV, lV) : this.pending.delete(GV);
          const fV = !iV.ok || iV.message.length > 0 ? iV.message : null === FV ? null : [FV];
          return null !== fV && this.statuses.set(GV, {
            ok: iV.ok,
            text: fV,
            until: Date.now() + 4e3
          }), this.onChange(), iV
        }))
      }
      show(VV, GV) {
        this.statuses.set(VV, {
          ...GV,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(VV) {
        for (const [GV, FV] of this.statuses) FV.until <= VV && this.statuses.delete(GV)
      }
      nextDeadline() {
        let VV = null;
        for (const FV of this.statuses.values()) {
          var GV;
          VV = Math.min(null !== (GV = VV) && void 0 !== GV ? GV : 1 / 0, FV.until)
        }
        return VV
      }
      statusOf(VV, GV) {
        const FV = this.statuses.get(VV);
        return !FV || FV.until <= GV ? null : {
          ok: FV.ok,
          text: FV.text
        }
      }
      isPending(VV) {
        return this.pending.has(VV)
      }
    }
  },
  42688: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV
    });
    var kV = FV(169),
      iV = FV(1565);

    function lV(VV, GV, FV) {
      return GV.map((GV => {
        if ("string" === typeof GV) return GV;
        const kV = "str" in GV ? GV.str : GV;
        return "string" === typeof kV ? kV : "entityName" in kV ? kV.entityName : "translationKey" in kV ? VV(kV.translationKey, (0, iV.s)(kV.params, FV)) : ""
      })).join("")
    }

    function fV(VV, GV, FV, lV, fV) {
      return fV - lV < 6e4 ? VV(`${FV}JustNow`) : VV(FV, {
        time: (0, kV.R)((0, iV.p)(GV, FV), lV, fV)
      })
    }
  },
  42213: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => XV,
      i: () => dV,
      k: () => IV,
      l: () => fV,
      m: () => kV,
      q: () => lV
    });
    const kV = 2;

    function iV(VV, GV, FV) {
      const kV = VV.filter((VV => VV.name !== GV)),
        iV = kV.filter((VV => "none" === VV.role)).sort(((VV, GV) => GV.at - VV.at)),
        lV = kV.filter((VV => "none" !== VV.role)).sort(((VV, GV) => FV.indexOf(VV.role) - FV.indexOf(GV.role) || GV.at - VV.at));
      return [...VV.some((VV => VV.name === GV)) && null !== GV ? [GV] : [], ...[...iV, ...lV].map((VV => VV.name))]
    }

    function lV(VV, GV) {
      const FV = VV.banned.map((VV => VV.name)),
        kV = new Set(FV);
      return {
        here: iV(VV.here, GV, VV.roles.map((VV => VV.role))),
        away: VV.away.filter((VV => !kV.has(VV.name))).map((VV => VV.name)),
        banned: FV
      }
    }

    function fV(VV, GV, FV) {
      const kV = new Set([...VV.here, ...VV.away, ...VV.banned]),
        iV = lV(GV, FV),
        fV = GV => {
          const FV = iV[GV].filter((VV => !kV.has(VV)));
          for (const VV of FV) kV.add(VV);
          return [...VV[GV], ...FV]
        };
      return {
        here: fV("here"),
        away: fV("away"),
        banned: fV("banned")
      }
    }

    function KV(VV, GV) {
      const FV = VV.here.find((VV => VV.name === GV));
      if (FV) return {
        section: "here",
        player: FV
      };
      const kV = VV.banned.find((VV => VV.name === GV));
      if (kV) return {
        section: "banned",
        bannedAt: kV.at
      };
      const iV = VV.away.find((VV => VV.name === GV));
      return iV ? {
        section: "away",
        player: iV
      } : {
        section: "gone"
      }
    }
    const yV = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function IV(VV) {
      const GV = VV.can.roles.filter((GV => "none" !== GV || "none" !== VV.role));
      return GV.some((GV => GV !== VV.role)) ? GV : []
    }

    function dV(VV, GV) {
      if ("banned" === VV.section) return {
        ...yV,
        unban: !0
      };
      if ("gone" === VV.section) return yV;
      const {
        player: FV
      } = VV, kV = "here" === VV.section, iV = IV(FV), lV = kV && GV && null !== FV.gamemode && FV.can.gamemode;
      return {
        gamemode: lV,
        roles: iV,
        fixedRole: 0 !== iV.length || "none" === FV.role && !lV ? null : FV.role,
        kick: kV && FV.can.kick,
        ban: FV.can.ban,
        unban: !1
      }
    }

    function XV(VV, GV) {
      return VV.here.filter((VV => VV.name !== GV && "none" === VV.role && VV.can.kick)).length
    }
  },
  42550: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => KV
    });
    var kV = FV(76),
      iV = FV(4304),
      lV = FV(42204);

    function fV() {
      const VV = (0, iV.l)("lobbyManage"),
        [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0),
        [fV] = (0, kV.useState)((() => new lV.c(FV)));
      return (0, kV.useEffect)((() => {
        const VV = fV.nextDeadline();
        if (null === VV) return;
        const GV = setTimeout((() => {
          fV.expire(Date.now()), FV()
        }), Math.max(0, VV - Date.now()));
        return () => {
          clearTimeout(GV)
        }
      })), (0, kV.useMemo)((() => null === VV ? null : {
        state: VV,
        send: (VV, GV, kV) => {
          const iV = fV.send(VV, GV, null !== kV && void 0 !== kV ? kV : null);
          return FV(), iV
        },
        statusOf: VV => fV.statusOf(VV, Date.now()),
        showStatus: (VV, GV) => {
          fV.show(VV, GV)
        },
        isPending: VV => fV.isPending(VV)
      }), [VV, GV, fV])
    }

    function KV() {
      const [VV, GV] = (0, kV.useState)(new Map);
      return {
        get: GV => VV.get(GV),
        hold: (0, kV.useCallback)(((VV, FV, kV) => {
          GV((GV => new Map(GV).set(VV, FV))), kV.then((() => {
            GV((GV => {
              const FV = new Map(GV);
              return FV.delete(VV), FV
            }))
          }))
        }), [])
      }
    }
  },
  44528: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(76);

    function iV(VV) {
      let {
        pages: GV,
        bodyRef: FV,
        innerRef: iV,
        tabsRef: lV,
        mountedCount: fV,
        lastMounted: KV,
        placeFocused: yV
      } = VV;
      const IV = (0, kV.useRef)(new Map),
        [dV, XV] = (0, kV.useState)(null),
        MV = (0, kV.useRef)(dV),
        LV = (0, kV.useRef)(0),
        [jV, RV] = (0, kV.useState)(GV[0]),
        eV = null !== dV && void 0 !== dV ? dV : GV.includes(jV) ? jV : GV[0],
        gV = (0, kV.useRef)(yV);
      gV.current = yV;
      const YV = VV => {
          MV.current = VV, XV(VV)
        },
        wV = VV => {
          var GV;
          const kV = FV.current,
            iV = IV.current.get(VV);
          void 0 !== iV && (!0 !== (null === (GV = gV.current) || void 0 === GV ? void 0 : GV.call(gV, iV)) && (null === iV.previousElementSibling ? kV.scrollTop = 0 : iV.scrollIntoView({
            block: "start"
          })), LV.current = kV.scrollTop)
        },
        oV = () => {
          null !== MV.current && wV(MV.current)
        },
        OV = () => {
          const VV = FV.current,
            kV = VV.getBoundingClientRect().top,
            iV = GV.map((VV => {
              var GV, FV;
              return (null !== (GV = null === (FV = IV.current.get(VV)) || void 0 === FV ? void 0 : FV.getBoundingClientRect().top) && void 0 !== GV ? GV : 1 / 0) - kV
            })),
            lV = null === KV && VV.scrollTop + VV.clientHeight >= VV.scrollHeight - 1;
          RV(GV[function(VV, GV) {
            if (GV) return VV.length - 1;
            const FV = VV.findLastIndex((VV => VV <= 1));
            return Math.max(0, FV)
          }(iV, lV)])
        },
        tV = () => {
          null !== MV.current && (YV(null), OV())
        };
      (0, kV.useLayoutEffect)((() => {
        null === MV.current || GV.includes(MV.current) || tV()
      })), (0, kV.useLayoutEffect)((() => {
        const VV = MV.current;
        null !== VV && (null === KV || GV.indexOf(KV) < GV.indexOf(VV)) && wV(VV)
      }), [fV]), (0, kV.useEffect)((() => {
        const VV = new ResizeObserver(oV);
        return VV.observe(FV.current), VV.observe(iV.current), () => {
          VV.disconnect()
        }
      }), []);
      const qV = (0, kV.useRef)(new Map);
      return {
        lit: eV,
        held: dV,
        jumpTo: VV => {
          YV(VV), wV(VV)
        },
        placeHeld: oV,
        sectionRef: VV => {
          let GV = qV.current.get(VV);
          return void 0 === GV && (GV = GV => {
            GV ? IV.current.set(VV, GV) : IV.current.delete(VV)
          }, qV.current.set(VV, GV)), GV
        },
        scrollerProps: {
          onScroll: () => {
            null === MV.current ? OV() : Math.abs(FV.current.scrollTop - LV.current) > 1 && tV()
          },
          onClick: VV => {
            var GV;
            null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
          },
          onFocus: VV => {
            var GV;
            const FV = null === MV.current ? null : IV.current.get(MV.current);
            !FV || FV.contains(VV.target) || null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
          }
        }
      }
    }
  },
  42449: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(2351),
      KV = FV(1979),
      yV = FV(1988),
      IV = FV(1897),
      dV = FV(1444);

    function XV(VV) {
      let {
        label: GV,
        icon: FV,
        placeholder: iV,
        onSubmit: XV
      } = VV;
      const MV = (0, kV.useRef)(null),
        [LV, jV] = (0, kV.useState)(""),
        [RV, eV] = (0, kV.useState)("Enter"),
        [gV, YV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        if ("Success" !== RV && "Error" !== RV) return;
        const VV = setTimeout((() => {
          "Success" === RV && MV.current && (MV.current.value = "", jV("")), eV("Enter")
        }), "Success" === RV ? 1e3 : 4e3);
        return () => {
          clearTimeout(VV)
        }
      }), [RV]);
      const wV = () => {
        const VV = LV.trim();
        "" !== VV && "Enter" === RV && (eV("Loading"), XV(VV).then((VV => {
          MV.current && ("error" in VV ? null === VV.error ? eV("Enter") : (YV(VV.error), eV("Error")) : eV("Success"))
        })))
      };
      return (0, dV.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: VV => {
          VV.target === MV.current && "Escape" !== VV.key && VV.stopPropagation()
        },
        children: [(0, dV.jsxs)("div", {
          className: lV()("AddFriendBodyOverlay", `AddFriendBodyOverlay${RV}`),
          children: ["Loading" === RV && (0, dV.jsx)(yV.c, {}), "Success" === RV && (0, dV.jsx)(IV.e, {
            name: "check"
          }), "Error" === RV && gV]
        }), (0, dV.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, dV.jsx)(fV.c, {
            className: "PlayerSearchInput",
            domRef: MV,
            maxLength: 32,
            placeholderText: iV,
            ariaLabel: iV,
            stopPropagation: !1,
            onValueChange: VV => {
              jV(VV)
            },
            onEnter: wV
          }), (0, dV.jsxs)(KV.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== RV || "" === LV.trim(),
            onClick: wV,
            children: [(0, dV.jsx)(IV.e, {
              name: FV
            }), " ", GV]
          })]
        })]
      })
    }
  },
  42433: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1444);
    const IV = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      dV = ["unlisted", "public", "whitelist", "private"];

    function XV(VV) {
      let {
        visibility: GV,
        onPick: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), XV = (0, kV.useRef)([]);
      return (0, yV.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": iV("worldSocial:whoCanJoin"),
        children: dV.map(((VV, kV) => {
          const fV = VV === GV;
          return (0, yV.jsxs)("button", {
            ref: VV => {
              XV.current[kV] = VV
            },
            type: "button",
            className: lV()("WorldSocialTile", {
              WorldSocialTileSelected: fV
            }),
            "aria-pressed": fV,
            tabIndex: fV ? 0 : -1,
            onKeyDown: VV => {
              ((VV, GV) => {
                const FV = "ArrowRight" === VV.key || "ArrowDown" === VV.key ? 1 : "ArrowLeft" === VV.key || "ArrowUp" === VV.key ? -1 : 0;
                var kV;
                0 !== FV && (VV.preventDefault(), null === (kV = XV.current[(GV + FV + dV.length) % dV.length]) || void 0 === kV || kV.focus())
              })(VV, kV)
            },
            onClick: () => {
              FV(VV)
            },
            children: [(0, yV.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, yV.jsx)(KV.e, {
                name: IV[VV]
              })
            }), (0, yV.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, yV.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: iV(`worldSocial:${VV}`)
              }), (0, yV.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: iV(`worldSocial:${VV}Description`)
              })]
            })]
          }, VV)
        }))
      })
    }
  },
  42441: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(1565),
      iV = FV(5431),
      lV = FV(6816),
      fV = FV(1444);

    function KV(VV) {
      let {
        PX: GV,
        children: FV,
        ...KV
      } = VV;
      const {
        t: yV
      } = (0, kV.D)();
      return (0, fV.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          GV.onChange(!GV.on)
        },
        children: (0, fV.jsx)(iV.g, {
          ...KV,
          opensProfileCard: !1,
          children: (0, fV.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: VV => {
              VV.stopPropagation()
            },
            children: [FV, (0, fV.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, fV.jsx)(lV.e, {
                checked: GV.on,
                disabled: !1,
                ariaLabel: yV("worldSocial:letJoin", {
                  playerName: KV.playerSocialPreview.name
                }),
                onChange: VV => {
                  GV.onChange(VV.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42426: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(2235),
      yV = FV(116),
      IV = FV(21),
      dV = FV(1996),
      XV = FV(5488),
      MV = FV(6719),
      LV = FV(39135),
      jV = FV(1979),
      RV = FV(1897),
      eV = FV(1649),
      gV = FV(1444);

    function YV(VV) {
      let {
        worldCode: GV,
        message: FV,
        discordInvite: iV,
        pending: YV
      } = VV;
      const {
        t: wV
      } = (0, fV.D)(), {
        isTouchScreen: oV
      } = (0, IV.l)(["isTouchScreen"]), [OV] = (0, kV.useState)(oV), tV = yV.featureFlags.canUseInviteLinks || (0, XV.d)(), qV = (0, LV.g)(tV && null === FV), [AV, TV] = (0, XV.j)(), cV = (0, kV.useRef)(null);
      if (null !== FV) return (0, gV.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, gV.jsx)(RV.e, {
          name: "lock"
        }), (0, gV.jsx)("span", {
          children: FV
        })]
      });
      const pV = tV ? qV : GV,
        aV = OV && tV && (0, XV.f)(),
        BV = VV => {
          null !== pV && (0, XV.g)(pV, {
            useShareSheet: VV,
            shareText: wV("socialBar:worldLinkShareText"),
            onOutcome: VV => {
              if ((0, dV.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== VV || tV ? VV : "code"
                }), "copied" === VV) TV();
              else if ("failed" === VV) {
                var GV;
                null === (GV = cV.current) || void 0 === GV || GV.focus(), KV.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, gV.jsxs)("div", {
        className: lV()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: aV
        }),
        children: [!tV && (0, gV.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: wV("worldSocial:worldCode")
        }), (0, gV.jsx)(eV.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: cV,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== pV && void 0 !== pV ? pV : "",
          "aria-label": wV(tV ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: VV => {
            VV.currentTarget.select()
          }
        }), (0, gV.jsxs)(jV.d, {
          className: "WorldSocialCopy",
          disabled: YV || null === pV,
          onClick: () => {
            BV(!1)
          },
          children: [(0, gV.jsx)(RV.e, {
            name: AV ? "check" : "copy"
          }), " ", wV(AV ? "general:copied" : "general:copy")]
        }), iV && (0, gV.jsxs)(jV.d, {
          className: "WorldSocialCopy",
          disabled: YV,
          onClick: MV.openDiscordInvite,
          children: [(0, gV.jsx)(RV.e, {
            name: "user-plus"
          }), " ", wV("general:invite")]
        }), aV && (0, gV.jsxs)(jV.d, {
          className: "WorldSocialShare",
          disabled: YV || null === pV,
          onClick: () => {
            BV(!0)
          },
          children: [(0, gV.jsx)(RV.e, {
            name: "up-from-bracket"
          }), " ", wV("worldSocial:share")]
        })]
      })
    }
  },
  42436: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV,
      h: () => MV,
      k: () => XV
    });
    var kV = FV(448),
      iV = FV(1565),
      lV = FV(2223),
      fV = FV(5431),
      KV = FV(4969),
      yV = FV(1979),
      IV = FV(42441),
      dV = FV(1444);

    function XV(VV, GV) {
      var FV;
      return {
        isError: !1,
        name: VV,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== GV && void 0 !== GV ? GV : {},
        nameColour: null !== (FV = null === GV || void 0 === GV ? void 0 : GV.nameColour) && void 0 !== FV ? FV : kV.e,
        location: {
          status: "offline"
        }
      }
    }

    function MV(VV) {
      let {
        player: GV,
        isFriend: FV = !1,
        status: kV,
        showLocation: yV = void 0 === kV,
        PX: XV,
        onSendFriendRequest: MV,
        actions: LV,
        zIndex: jV
      } = VV;
      const {
        t: RV
      } = (0, iV.D)();
      let eV = kV;
      null !== XV && void 0 !== XV && XV.on && (eV = (0, dV.jsxs)(dV.Fragment, {
        children: [null !== kV && void 0 !== kV ? kV : (0, dV.jsx)(KV.d, {
          socialPreview: GV
        }), (0, dV.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", RV("worldSocial:canJoin")]
        })]
      }));
      const gV = {
        playerSocialPreview: GV,
        isFriend: FV,
        hideFriendBadge: !0,
        onFriendRemoved: FV ? VV => {
          lV.c.removeFriendFromState(VV)
        } : void 0,
        status: eV,
        showLocation: yV,
        onSendFriendRequest: MV,
        zIndex: jV
      };
      return XV ? (0, dV.jsx)(IV.d, {
        ...gV,
        PX: XV,
        children: LV
      }) : (0, dV.jsx)(fV.g, {
        ...gV,
        opensProfileCard: !1,
        children: LV || void 0
      })
    }

    function LV(VV) {
      let {
        row: GV,
        PX: FV,
        canInvite: kV,
        pending: lV,
        invited: fV,
        onInvite: KV,
        zIndex: IV
      } = VV;
      const {
        t: XV
      } = (0, iV.D)(), LV = "online" === GV.place ? yV.d : yV.e;
      return (0, dV.jsx)(MV, {
        player: GV.friend,
        isFriend: !0,
        status: "here" === GV.place ? XV("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        PX: FV,
        zIndex: IV,
        actions: kV && (0, dV.jsx)(LV, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: lV || fV,
          onClick: KV,
          ariaLabel: `${XV("worldSocial:invite")} ${GV.friend.name}`,
          children: XV(fV ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42411: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      g: () => yV,
      j: () => LV
    });
    var kV = FV(76),
      iV = FV(3108),
      lV = FV(2674),
      fV = FV(1475),
      KV = FV(2235);

    function yV(VV) {
      const GV = {
        lobbyName: VV,
        answer: null,
        response: iV.d.getSocialSettings(VV)
      };
      return GV.response.then((VV => {
        GV.answer = VV
      })), GV
    }
    const IV = new Map;

    function dV(VV) {
      IV.set(VV.lobbyName, VV)
    }
    const XV = new Map;

    function MV() {
      var VV, GV;
      return null !== (VV = null === (GV = fV.userContextManager.peekCurrentUserContextOwner()) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
    }

    function LV(VV) {
      const [GV] = (0, kV.useState)((() => function(VV) {
        var GV;
        const FV = null !== (GV = IV.get(VV)) && void 0 !== GV ? GV : null;
        return null !== FV && void 0 !== FV && FV.answer && "error" in FV.answer ? null : FV
      }(VV))), [FV] = (0, kV.useState)((() => function(VV, GV) {
        if (null !== GV && void 0 !== GV && GV.answer && "settings" in GV.answer) return {
          settings: GV.answer.settings,
          cached: !1
        };
        const FV = function(VV) {
          var GV;
          if (!VV) return null;
          const FV = "owner" === VV.you.role || "coOwner" === VV.you.role;
          return {
            visibility: VV.visibility,
            canManage: FV,
            whitelist: FV ? [...null !== (GV = VV.whitelist) && void 0 !== GV ? GV : []] : []
          }
        }(lV.b.get("lobbyManage"));
        if (FV) return {
          settings: FV,
          cached: !1
        };
        const kV = XV.get(VV),
          iV = MV(),
          fV = kV && null !== iV && kV.account === iV && !kV.settings.canManage ? kV.settings : null;
        return {
          settings: fV,
          cached: null !== fV
        }
      }(VV, GV))), [fV, yV] = (0, kV.useState)(FV.settings), [dV, LV] = (0, kV.useState)(null === FV.settings || FV.cached), [jV, RV] = (0, kV.useState)(!0), eV = (0, kV.useRef)(fV);
      eV.current = fV;
      const gV = (0, kV.useRef)(FV.cached),
        YV = (0, kV.useRef)(0),
        wV = (0, kV.useRef)(0),
        oV = (0, kV.useRef)(!1),
        OV = (0, kV.useRef)(!0),
        tV = (0, kV.useCallback)(((GV, FV) => {
          gV.current = !1, null !== FV && FV === MV() && XV.set(VV, {
            account: FV,
            settings: GV
          })
        }), [VV]),
        qV = (0, kV.useCallback)((async GV => {
          const FV = ++YV.current,
            kV = MV(),
            lV = await (null !== GV && void 0 !== GV ? GV : iV.d.getSocialSettings(VV));
          OV.current && FV === YV.current && (RV(!1), LV(!1), "error" in lV ? gV.current && (gV.current = !1, XV.delete(VV), eV.current = null, yV(null)) : (tV(lV.settings, kV), yV(lV.settings)))
        }), [VV, tV]),
        AV = (0, kV.useCallback)((() => {
          RV(!0), qV()
        }), [qV]),
        TV = (0, kV.useCallback)((() => {
          wV.current > 0 ? oV.current = !0 : qV()
        }), [qV]);
      (0, kV.useEffect)((() => (OV.current = !0, IV.delete(VV), RV(!0), qV(null === GV || void 0 === GV ? void 0 : GV.response), () => {
        OV.current = !1
      })), [qV, VV, GV]);
      const cV = VV => {
        YV.current++, gV.current = !1, RV(!1), LV(!1), eV.current = VV, yV(VV)
      };
      return {
        settings: fV,
        unconfirmed: dV,
        loading: jV,
        retry: AV,
        refresh: TV,
        change: async function(GV, FV) {
          let {
            quiet: kV = !1,
            onAnswer: lV
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const fV = eV.current;
          if (null === fV) return !1;
          const yV = MV();
          cV(FV(fV)), wV.current > 0 && (oV.current = !0), wV.current++;
          const IV = await iV.d.setSocialSettings(VV, GV);
          wV.current--;
          const dV = !("error" in IV);
          if (!OV.current) return dV;
          if (null === lV || void 0 === lV || lV(IV), kV);
          else if ("error" in IV) KV.i.showMessage({
            translationKey: IV.error
          });
          else
            for (const VV of IV.notFound) KV.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: VV
              }
            });
          if (wV.current > 0) return dV;
          const XV = oV.current;
          return oV.current = !1, !XV && "settings" in IV ? (tV(IV.settings, yV), cV(IV.settings)) : (XV || cV(fV), qV()), dV
        }
      }
    }
  },
  42419: (VV, GV, FV) => {
    function kV(VV, GV) {
      const FV = GV.toLowerCase();
      for (const kV of VV)
        if (kV.toLowerCase() === FV) return !0;
      return !1
    }

    function iV(VV, GV, FV) {
      const iV = [],
        lV = [],
        fV = [];
      for (const KV of VV) !KV.isError && KV.name && ("inGame" === KV.location.status && KV.location.inLobbyName === GV || kV(FV, KV.name) ? lV.push({
        friend: KV,
        place: "here"
      }) : "offline" === KV.location.status ? fV.push({
        friend: KV,
        place: "offline"
      }) : iV.push({
        friend: KV,
        place: "online"
      }));
      return [...iV, ...lV, ...fV]
    }

    function lV(VV, GV, FV) {
      const iV = [],
        lV = VV.flatMap((VV => "here" === VV.place ? [VV.friend.name] : []));
      for (const fV of [...lV, ...GV]) kV(iV, fV) || kV(FV, fV) || iV.push(fV);
      return iV
    }

    function fV(VV, GV) {
      return null === VV || void 0 === VV || !VV.canManage || kV(VV.whitelist, GV) ? "none" : "whitelist" === VV.visibility ? "required" : "quiet"
    }

    function KV(VV) {
      if (null === VV) return !0;
      const {
        visibility: GV
      } = VV;
      return "public" === GV || "unlisted" === GV || "whitelist" === GV && VV.canManage
    }

    function yV(VV, GV, FV) {
      if (FV) {
        const FV = GV.filter((GV => !kV(VV.whitelist, GV)));
        return {
          ...VV,
          whitelist: [...VV.whitelist, ...FV]
        }
      }
      return {
        ...VV,
        whitelist: VV.whitelist.filter((VV => !kV(GV, VV)))
      }
    }

    function IV(VV, GV) {
      const FV = [];
      for (let kV = 0; kV < VV.length; kV += GV) FV.push(VV.slice(kV, kV + GV));
      return FV
    }
    FV.d(GV, {
      b: () => KV,
      d: () => lV,
      f: () => iV,
      g: () => kV,
      j: () => IV,
      n: () => fV,
      q: () => yV
    })
  },
  42695: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(76),
      iV = FV(4304);

    function lV() {
      const VV = (0, iV.l)("lobbyLeaderboardInfo");
      return (0, kV.useMemo)((() => function(VV) {
        if (null === VV) return null;
        const GV = Object.entries(VV),
          FV = GV.filter((VV => {
            let [, GV] = VV;
            return void 0 !== GV
          }));
        if (FV.length === GV.length) return VV;
        const kV = Object.fromEntries(FV),
          iV = Object.keys(VV).filter((VV => !Object.hasOwn(kV, VV)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${iV.join(", ")}`), kV
      }(VV)), [VV])
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);