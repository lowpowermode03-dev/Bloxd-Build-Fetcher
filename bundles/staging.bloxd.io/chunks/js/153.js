export const id = 153;
export const ids = [150, 153];
export const modules = {
  45402: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      LobbyManageView: () => KH
    });
    var dm = Um(50),
      xm = Um(1972),
      Am = Um(43486),
      Dm = Um(4989),
      Bm = Um(4996),
      Pm = Um(43335),
      Lm = Um(1319),
      Fm = Um.n(Lm),
      hm = Um(1471),
      bm = Um(40085),
      am = Um(1844),
      km = Um(1957),
      Rm = Um(1147);
    var lm = Um(2755),
      Im = Um(3994),
      Nm = Um(1946),
      sm = Um(43117),
      pm = Um(3979),
      Mm = Um(3935),
      Km = Um(2746),
      Qm = Um(43227),
      qm = Um(2191),
      cm = Um(5958),
      Xm = Um(43481),
      tm = Um(2660),
      jm = Um(2317),
      Zm = Um(1361);

    function Cm(mm) {
      let {
        status: Hm
      } = mm;
      return (0, Zm.jsx)("span", {
        className: Fm()("LobbyManageStatus", {
          LobbyManageStatusRefused: !Hm.ok
        }),
        children: (0, Zm.jsx)(tm.d, {
          text: Hm.text
        })
      })
    }

    function nm(mm) {
      let {
        names: Hm,
        cap: Um,
        filterFrom: xm,
        moreLabel: Am,
        reveal: Dm = null,
        renderRow: Bm
      } = mm;
      const {
        t: Pm
      } = (0, hm.I)(), [Lm, Fm] = (0, dm.useState)(!1), [bm, km] = (0, dm.useState)(""), Rm = Lm || null !== Dm && Hm.indexOf(Dm) >= Um, lm = (Rm || Hm.length <= Um) && null !== xm && Hm.length > xm, Nm = bm.trim().toLowerCase();
      let sm = Rm ? Hm : Hm.slice(0, Um);
      return lm && "" !== Nm && (sm = sm.filter((mm => mm.toLowerCase().includes(Nm)))), (0, Zm.jsxs)(Zm.Fragment, {
        children: [lm && (0, Zm.jsx)(jm.b, {
          className: "LobbyManageFilter",
          placeholderText: Pm("lobbyManage:findName"),
          ariaLabel: Pm("lobbyManage:findName"),
          onValueChange: mm => {
            km(mm)
          }
        }), sm.length > 0 && (0, Zm.jsx)("div", {
          className: "PlayerRows",
          children: sm.map(((mm, Hm) => Bm(mm, sm.length - Hm)))
        }), !Rm && Hm.length > Um && (0, Zm.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Zm.jsx)(Im.f, {
            label: (0, Zm.jsxs)(Zm.Fragment, {
              children: [Am, " ", (0, Zm.jsx)(am.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Fm(!0)
            }
          })
        })]
      })
    }

    function om(mm) {
      let {
        value: Hm,
        placeholder: Um,
        ariaLabel: xm,
        maxLength: Am,
        wide: Dm = !1,
        onSave: Bm
      } = mm;
      const Pm = (0, dm.useRef)(null),
        [Lm, hm] = (0, dm.useState)(0),
        bm = (0, dm.useRef)(!0),
        am = (0, dm.useRef)(null),
        km = (0, dm.useRef)({
          value: Hm,
          onSave: Bm
        });
      km.current = {
        value: Hm,
        onSave: Bm
      };
      const Rm = () => {
        const mm = am.current;
        am.current = null, null !== mm && mm !== km.current.value && km.current.onSave(mm).then((() => {
          bm.current && hm((mm => mm + 1))
        }))
      };
      return (0, dm.useEffect)((() => {
        null === am.current && Pm.current && (Pm.current.value = Hm)
      }), [Hm, Lm]), (0, dm.useEffect)((() => () => {
        bm.current = !1, Rm()
      }), []), (0, Zm.jsx)("div", {
        className: Fm()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Dm
        }),
        onBlur: Rm,
        children: (0, Zm.jsx)(jm.b, {
          domRef: Pm,
          defaultValue: Hm,
          placeholderText: Um,
          ariaLabel: xm,
          maxLength: Am,
          onValueChange: mm => {
            am.current = mm
          },
          onEnter: Rm
        })
      })
    }
    const zm = ["mod", "coOwner"],
      Jm = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function um(mm) {
      var Hm, Um, Am, Dm;
      let {
        name: Bm,
        place: Lm,
        openedIn: Fm,
        isYou: bm,
        manage: km,
        hiddenNames: Rm,
        zIndex: lm
      } = mm;
      const {
        t: Im,
        selectedLanguage: tm
      } = (0, hm.I)(), [jm, nm] = (0, dm.useState)(null), {
        state: om
      } = km, um = `player:${Bm}`, Tm = (0, sm.j)(Lm, null !== om.gamemodes), em = km.statusOf(um), Sm = km.isPending(um), rm = (0, Pm.e)(), gm = Date.now(), ym = mm => {
        var Hm, Um;
        return null !== (Hm = null === (Um = (mm => om.roles.find((Hm => Hm.role === mm)))(mm)) || void 0 === Um ? void 0 : Um.label) && void 0 !== Hm ? Hm : mm
      }, Em = mm => {
        const Hm = Jm[mm];
        return void 0 === Hm ? void 0 : Im(Hm)
      }, Vm = "here" === Lm.section || "away" === Lm.section ? Lm.player : null, Wm = null !== (Hm = rm.get("role")) && void 0 !== Hm ? Hm : null === Vm || void 0 === Vm ? void 0 : Vm.role, Om = "here" === Lm.section ? Lm.player.id : null, fm = (0, Km.e)(Bm), Gm = null === Om ? null !== (Um = (0, Mm.e)(Bm)) && void 0 !== Um ? Um : (0, Qm.f)(Bm, null) : (0, Mm.l)(Om, Bm).playerSocialPreview, wm = function() {
        km.send(...arguments)
      }, Ym = (mm, Hm) => {
        rm.hold("role", mm, km.send({
          type: "setRole",
          name: Bm,
          role: mm
        }, um, Hm))
      };
      let im = null;
      if ("ban" === (null === jm || void 0 === jm ? void 0 : jm.kind)) im = Im("lobbyManageEntry:banConfirm", {
        playerName: Bm
      });
      else if ("role" === (null === jm || void 0 === jm ? void 0 : jm.kind)) {
        var mH;
        im = `${Im("lobbyManage:roleConfirm",{playerName:Bm,role:ym(jm.role)})} ${null!==(mH=Em(jm.role))&&void 0!==mH?mH:""}`
      } else if (em) im = (0, Zm.jsx)(Cm, {
        status: em
      });
      else if (bm) im = Im("lobbyManage:you");
      else if ("here" === Lm.section) "none" === Lm.player.role && gm - Lm.player.at < 6e5 && (im = (0, Xm.f)(Im, tm.code, "lobbyManage:joinedAgo", Lm.player.at, gm));
      else if ("away" === Lm.section) {
        if (Lm.player.at > 0) {
          const mm = "kicked" === Lm.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          im = (0, Xm.f)(Im, tm.code, mm, Lm.player.at, gm)
        }
      } else "banned" === Lm.section ? null !== Lm.bannedAt && (im = (0, Xm.f)(Im, tm.code, "lobbyManage:bannedAgo", Lm.bannedAt, gm)) : "banned" === Fm && (im = Im("lobbyManageEntry:unbanned"));
      return (0, Zm.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Bm,
        children: (0, Zm.jsxs)(pm.f, {
          playerSocialPreview: Gm,
          isFriend: fm,
          onFriendRemoved: mm => {
            qm.d.removeFriendFromState(mm)
          },
          status: im,
          opensProfileCard: !bm && (0, Mm.m)(!0, Bm, Rm),
          zIndex: lm,
          children: [null !== jm && (0, Zm.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === jm.kind && (0, Zm.jsxs)(Nm.N, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                nm(null), wm({
                  type: "ban",
                  name: Bm
                }, um)
              },
              children: [(0, Zm.jsx)(am.d, {
                name: "gavel"
              }), (0, Zm.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Im("lobbyManageEntry:ban")
              })]
            }), "role" === jm.kind && (0, Zm.jsx)(Nm.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: jm.role
              },
              onClick: () => {
                nm(null), Ym(jm.role)
              },
              children: Im("lobbyManage:makeRole", {
                role: ym(jm.role)
              })
            }), (0, Zm.jsx)(Nm.e, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                nm(null)
              },
              children: Im("general:cancel")
            })]
          }), null === jm && (0, Zm.jsxs)(Zm.Fragment, {
            children: [(0, Zm.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Tm.gamemode && null !== Vm && (0, Zm.jsx)(cm.d, {
                options: (null !== (Am = om.gamemodes) && void 0 !== Am ? Am : []).map((mm => ({
                  value: mm.value,
                  label: (0, Xm.c)(Im, mm.label, Rm)
                }))),
                value: null !== (Dm = rm.get("gamemode")) && void 0 !== Dm ? Dm : Vm.gamemode,
                disabled: Sm,
                revealOnOpen: !0,
                onChange: mm => {
                  (0, xm.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: mm.value
                  }), rm.hold("gamemode", mm.value, km.send({
                    type: "setGamemode",
                    name: Bm,
                    gamemode: mm.value
                  }, um))
                }
              }), Tm.roles.length > 0 && null !== Vm && (0, Zm.jsx)(cm.d, {
                options: [...om.roles].reverse().filter((mm => Tm.roles.includes(mm.role))).map((mm => ({
                  value: mm.role,
                  label: mm.label
                }))),
                value: "none" === Wm ? void 0 : Wm,
                placeholder: Im("lobbyManageEntry:giveRole"),
                disabled: Sm,
                revealOnOpen: !0,
                onChange: mm => {
                  var Hm;
                  (Hm = mm.value) !== (null === Vm || void 0 === Vm ? void 0 : Vm.role) && (zm.includes(Hm) ? nm({
                    kind: "role",
                    role: Hm
                  }) : ((0, xm.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: Hm
                  }), Ym(Hm, Em(Hm))))
                }
              }), null !== Tm.fixedRole && (0, Zm.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: ym(Tm.fixedRole)
              })]
            }), (0, Zm.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Tm.kick && (0, Zm.jsxs)(Nm.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Im("lobbyManageEntry:kick")} ${Bm}`,
                disabled: Sm,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  wm({
                    type: "kick",
                    name: Bm
                  }, um)
                },
                children: [(0, Zm.jsx)(am.d, {
                  name: "person-falling-burst"
                }), (0, Zm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Im("lobbyManageEntry:kick")
                })]
              }), Tm.ban && (0, Zm.jsxs)(Nm.Q, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Im("lobbyManageEntry:ban")} ${Bm}`,
                disabled: Sm,
                padDestructive: !0,
                onClick: () => {
                  nm({
                    kind: "ban"
                  })
                },
                children: [(0, Zm.jsx)(am.d, {
                  name: "gavel"
                }), (0, Zm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Im("lobbyManageEntry:ban")
                })]
              }), Tm.unban && (0, Zm.jsxs)(Nm.e, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Im("lobbyManageEntry:unban")} ${Bm}`,
                disabled: Sm,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  wm({
                    type: "unban",
                    name: Bm
                  }, um)
                },
                children: [(0, Zm.jsx)(am.d, {
                  name: "user-unlock"
                }), (0, Zm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Im("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Tm = Um(4007);

    function em(mm) {
      var Hm, Um, xm, Am;
      let {
        manage: Dm,
        focusRequest: Bm,
        onFocused: Pm
      } = mm;
      const {
        t: Lm
      } = (0, hm.I)(), Fm = (0, lm.h)("players"), bm = (0, lm.h)("hiddenPlayerNames"), km = (0, dm.useRef)(null), {
        state: Rm
      } = Dm, pm = null === Fm.localId ? null : null !== (Hm = null === (Um = Fm.byId[Fm.localId]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : null, [Mm] = (0, dm.useState)((() => (0, sm.u)(Rm, pm))), Km = (0, sm.q)(Mm, Rm, pm), [Qm, qm] = (0, dm.useState)(!1), cm = (0, sm.g)(Rm, pm), Xm = Dm.statusOf("kickAll");
      (0, dm.useEffect)((() => {
        var mm, Hm;
        if (null === Bm) return;
        const Um = null === (mm = km.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(Bm.name)}"]`);
        null === Um || void 0 === Um || Um.scrollIntoView({
          block: "center"
        }), null === Um || void 0 === Um || null === (Hm = Um.querySelector(".ProfilePreview")) || void 0 === Hm || Hm.focus({
          preventScroll: !0
        }), Pm(Bm.seq)
      }), [null === Bm || void 0 === Bm ? void 0 : Bm.seq]);
      const tm = mm => (Hm, Um) => (0, Zm.jsx)(um, {
        name: Hm,
        place: (0, sm.d)(Rm, Hm),
        openedIn: mm,
        isYou: Hm === pm,
        manage: Dm,
        hiddenNames: bm,
        zIndex: Um
      }, Hm);
      return (0, Zm.jsxs)("div", {
        ref: km,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Km.here.length > 0 && (0, Zm.jsxs)(Tm.c, {
          className: "LobbyManageBox",
          children: [(0, Zm.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Zm.jsx)(Im.f, {
              label: Lm("lobbyManage:here"),
              meta: Rm.here.length
            }), cm >= sm.r && !Qm && (0, Zm.jsxs)(Nm.Q, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Dm.isPending("kickAll"),
              onClick: () => {
                qm(!0)
              },
              children: [(0, Zm.jsx)(am.d, {
                name: "person-falling-burst"
              }), " ", Lm("lobbyManage:kickAll")]
            })]
          }), Qm && cm >= sm.r && (0, Zm.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Zm.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Lm("lobbyManage:kickAllConfirm", {
                count: cm
              })
            }), (0, Zm.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Zm.jsx)(Nm.N, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  qm(!1), Dm.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Lm("lobbyManage:kickAll")
              }), (0, Zm.jsx)(Nm.e, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  qm(!1)
                },
                children: Lm("general:cancel")
              })]
            })]
          }), Xm && (0, Zm.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Zm.jsx)(Cm, {
              status: Xm
            })
          }), (0, Zm.jsx)(nm, {
            names: Km.here,
            cap: Km.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: tm("here")
          })]
        }), Km.away.length > 0 && (0, Zm.jsxs)(Tm.c, {
          className: "LobbyManageBox",
          children: [(0, Zm.jsx)(Im.f, {
            label: Lm("lobbyManage:notHere"),
            meta: Km.away.length
          }), (0, Zm.jsx)(nm, {
            names: Km.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Lm("lobbyManage:allCount", {
              count: Km.away.length
            }),
            reveal: null !== (xm = null === Bm || void 0 === Bm ? void 0 : Bm.name) && void 0 !== xm ? xm : null,
            renderRow: tm("away")
          })]
        }), Km.banned.length > 0 && (0, Zm.jsxs)(Tm.c, {
          className: "LobbyManageBox",
          children: [(0, Zm.jsx)(Im.f, {
            label: Lm("lobbyManage:banned"),
            meta: Km.banned.length
          }), (0, Zm.jsx)(nm, {
            names: Km.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Lm("lobbyManage:allCount", {
              count: Km.banned.length
            }),
            reveal: null !== (Am = null === Bm || void 0 === Bm ? void 0 : Bm.name) && void 0 !== Am ? Am : null,
            renderRow: tm("banned")
          })]
        })]
      })
    }
    var Sm = Um(8729),
      rm = Um(43211),
      gm = Um(43222),
      ym = Um(43220),
      Em = Um(43216),
      Vm = Um(3224),
      Wm = Um(43233),
      Om = Um(43240);

    function fm(mm) {
      const Hm = new Set;
      for (const Um of mm) Hm.add(Um.toLowerCase());
      return Hm
    }

    function Gm(mm) {
      var Hm, Um;
      let {
        state: xm,
        lobbyName: Am,
        listed: Dm,
        isListed: Bm,
        qN: Pm,
        ZC: Lm,
        statusOf: Fm
      } = mm;
      const {
        t: bm,
        selectedLanguage: am
      } = (0, hm.I)(), km = (0, qm.l)(), Rm = (0, lm.h)("players"), Nm = null === Rm.localId ? null : null !== (Hm = null === (Um = Rm.byId[Rm.localId]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : null, sm = (0, dm.useMemo)((() => (0, Em.j)(km.friends, Am, xm.here.map((mm => mm.name)))), [km.friends, Am, xm.here]), pm = new Map(sm.map((mm => [mm.friend.name.toLowerCase(), mm]))), Km = function(mm) {
        let {
          refused: Hm,
          listed: Um,
          here: dm,
          friends: xm,
          excluded: Am
        } = mm;
        const Dm = fm(Am),
          Bm = mm => mm.filter((mm => {
            const Hm = mm.toLowerCase();
            return !Dm.has(Hm) && (Dm.add(Hm), !0)
          }));
        return {
          added: [],
          refused: Bm(Hm),
          listed: Bm(Um),
          suggested: Bm([...dm, ...xm])
        }
      }({
        refused: xm.refused.map((mm => mm.name)),
        listed: Dm,
        here: xm.here.map((mm => mm.name)),
        friends: sm.flatMap((mm => "here" === mm.place ? [] : [mm.friend.name])),
        excluded: [...null === Nm ? [] : [Nm], ...[...xm.here, ...xm.away].flatMap((mm => "none" === mm.role || (0, Em.k)(Dm, mm.name) ? [] : [mm.name]))]
      }), [cm] = (0, dm.useState)(Km), [tm, jm] = (0, dm.useState)([]), om = function(mm, Hm, Um) {
        const dm = fm(Um),
          xm = fm([...Um, ...mm.refused, ...mm.listed, ...mm.suggested]),
          Am = Um => [...mm[Um].filter((mm => !dm.has(mm.toLowerCase()))), ...Hm[Um].filter((mm => {
            const Hm = mm.toLowerCase();
            return !xm.has(Hm) && (xm.add(Hm), !0)
          }))];
        return {
          added: [...Um],
          refused: Am("refused"),
          listed: Am("listed"),
          suggested: Am("suggested")
        }
      }(cm, Km, tm), zm = (mm, Hm) => {
        var Um, dm;
        const Am = mm.toLowerCase(),
          Dm = pm.get(Am),
          Lm = xm.here.find((mm => mm.name.toLowerCase() === Am)),
          hm = xm.refused.find((mm => mm.name.toLowerCase() === Am)),
          km = null !== (Um = null === Fm || void 0 === Fm ? void 0 : Fm(mm)) && void 0 !== Um ? Um : null;
        let Rm = null;
        km ? Rm = (0, Zm.jsx)(Cm, {
          status: km
        }) : hm ? Rm = (0, Xm.f)(bm, am.code, "lobbyManage:triedToJoinAgo", hm.at, Date.now()) : Dm && Lm ? Rm = bm("lobbyManage:friendHere") : Dm ? Rm = "online" === Dm.place ? bm("lobbyManage:friendOnline") : bm("lobbyManage:friend") : Lm && (Rm = bm("lobbyManage:hereStatus"));
        let lm = null !== (dm = null === Dm || void 0 === Dm ? void 0 : Dm.friend) && void 0 !== dm ? dm : (0, Qm.f)(mm, null);
        return !Dm && null !== Lm && void 0 !== Lm && Lm.id && (lm = (0, Mm.l)(Lm.id, Lm.name).playerSocialPreview), (0, Zm.jsx)(Wm.e, {
          playerSocialPreview: lm,
          isFriend: void 0 !== Dm,
          hideFriendBadge: !0,
          status: Rm,
          zIndex: Hm,
          Rb: {
            on: Bm(mm),
            onChange: Hm => {
              Pm(mm, Hm)
            }
          }
        }, Am)
      }, Jm = [...om.added, ...om.refused];
      return (0, Zm.jsxs)(Tm.c, {
        className: "LobbyManageBox",
        children: [(0, Zm.jsx)(Im.f, {
          label: bm("worldSocial:whitelist"),
          meta: Dm.length
        }), (0, Zm.jsx)(Om.b, {
          label: bm("lobbyManage:add"),
          icon: "user-check",
          placeholder: bm("socialBar:enterPlayerName"),
          onSubmit: async mm => {
            const Hm = await Lm(mm);
            return Hm.ok && jm((Hm => [mm, ...Hm])), Hm
          }
        }), Jm.length > 0 && (0, Zm.jsx)("div", {
          className: "PlayerRows",
          children: Jm.map(((mm, Hm) => zm(mm, Jm.length - Hm)))
        }), (0, Zm.jsx)(nm, {
          names: om.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: bm("lobbyManage:allOnWhitelist", {
            count: om.listed.length
          }),
          renderRow: zm
        }), (0, Zm.jsx)(nm, {
          names: om.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: bm("lobbyManage:allCount", {
            count: om.suggested.length
          }),
          renderRow: zm
        })]
      })
    }

    function wm(mm) {
      let {
        manage: Hm,
        listing: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), Am = (mm, Um) => ((0, xm.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: mm
      }), Hm.send({
        type: "setListing",
        field: mm,
        value: Um
      }, `listing:${mm}`)), Dm = mm => {
        const Um = Hm.statusOf(`listing:${mm}`);
        return Um && !Um.ok && (0, Zm.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Zm.jsx)(Cm, {
            status: Um
          })
        })
      };
      return (0, Zm.jsxs)(Tm.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Zm.jsx)(Im.f, {
          label: dm("lobbyManage:inWorldsList")
        }), (0, Zm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zm.jsx)("div", {
            className: "SliderText",
            children: dm("lobbyManage:description")
          }), (0, Zm.jsx)(om, {
            value: Um.description,
            ariaLabel: dm("lobbyManage:description"),
            wide: !0,
            onSave: mm => Am("description", mm)
          })]
        }), Dm("description"), (0, Zm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zm.jsx)("div", {
            className: "SliderText",
            children: dm("lobbyManage:emojis")
          }), (0, Zm.jsx)(om, {
            value: Um.emojis,
            ariaLabel: dm("lobbyManage:emojis"),
            onSave: mm => Am("emojis", mm)
          })]
        }), Dm("emojis"), (0, Zm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Zm.jsx)("div", {
            className: "SliderText",
            children: dm("lobbyManage:colour")
          }), (0, Zm.jsx)(Ym, {
            value: Um.colour,
            ariaLabel: dm("lobbyManage:colour"),
            onSave: mm => {
              Am("colour", mm)
            }
          })]
        }), Dm("colour")]
      })
    }

    function Ym(mm) {
      let {
        value: Hm,
        ariaLabel: Um,
        onSave: xm
      } = mm;
      const Am = (0, dm.useRef)(null),
        Dm = (0, dm.useRef)({
          value: Hm,
          onSave: xm
        });
      Dm.current = {
        value: Hm,
        onSave: xm
      };
      const Bm = (0, dm.useRef)(null),
        Pm = (0, dm.useRef)(!1),
        Lm = mm => {
          Pm.current && mm.value !== Dm.current.value && mm.value !== Bm.current && (Bm.current = mm.value, Dm.current.onSave(mm.value))
        };
      return (0, dm.useEffect)((() => {
        Am.current && document.activeElement !== Am.current && (Am.current.value = Hm)
      }), [Hm]), (0, dm.useEffect)((() => {
        const mm = Am.current,
          Hm = () => {
            Lm(mm)
          };
        return mm.addEventListener("change", Hm), () => {
          mm.removeEventListener("change", Hm), Lm(mm)
        }
      }), []), (0, Zm.jsx)("input", {
        ref: Am,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: Hm,
        "aria-label": Um,
        onInput: () => {
          Pm.current = !0
        },
        onBlur: mm => {
          Lm(mm.currentTarget)
        }
      })
    }

    function im(mm) {
      let {
        manage: Hm
      } = mm;
      const {
        lobbyName: Um,
        shownLobbyName: dm
      } = (0, lm.h)("connectedGame");
      return Hm.state.you.canSetVisibility && null !== Um ? (0, Zm.jsx)(HH, {
        manage: Hm,
        lobbyName: Um,
        worldCode: null !== dm && void 0 !== dm ? dm : Um
      }, Um) : (0, Zm.jsx)(UH, {
        manage: Hm,
        lobbyName: null !== Um && void 0 !== Um ? Um : ""
      })
    }

    function mH(mm) {
      return mm.map((mm => mm.toLowerCase())).sort().join(",")
    }

    function HH(mm) {
      var Hm;
      let {
        manage: Um,
        lobbyName: Am,
        worldCode: Dm
      } = mm;
      const {
        t: Bm
      } = (0, hm.I)(), {
        settings: Pm,
        loading: Lm,
        change: Fm,
        retry: bm,
        refresh: am
      } = (0, rm.i)(Am), Rm = (0, qm.l)(), {
        state: lm
      } = Um, sm = (0, dm.useRef)(Pm);
      sm.current = Pm;
      const pm = mH(null !== (Hm = lm.whitelist) && void 0 !== Hm ? Hm : []),
        Mm = null !== lm.whitelist;
      (0, dm.useEffect)((() => {
        const mm = sm.current;
        null !== mm && (mm.visibility !== lm.visibility || Mm && mH(mm.whitelist) !== pm) && am()
      }), [lm.visibility, pm, Mm, am]);
      const Km = async (mm, Hm) => {
        let Um = null;
        return await Fm(mm, Hm, {
          quiet: !0,
          onAnswer: mm => {
            Um = mm
          }
        }), Um
      }, Qm = (mm, Hm) => {
        null !== Hm && "error" in Hm && Um.showStatus(mm, {
          ok: !1,
          text: [Bm(Hm.error)]
        })
      }, cm = async mm => {
        if (null === Pm || mm === Pm.visibility) return;
        (0, xm.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: mm
        });
        const Hm = "whitelist" === mm ? (0, Em.i)((0, Em.j)(Rm.friends, Am, lm.here.map((mm => mm.name))), Vm.f.getRecentlyInvited(Am), Pm.whitelist) : [],
          Um = await Km({
            setVisibility: mm
          }, (Hm => ({
            ...Hm,
            visibility: mm
          })));
        Qm("mode", Um), null === Um || "error" in Um || await (async mm => {
          for (const Hm of (0, Em.n)(mm, Sm.C))
            if (!await Fm({
                whitelistAdd: Hm
              }, (mm => (0, Em.t)(mm, Hm, !0)))) return !1;
          return !0
        })(Hm)
      }, Xm = (0, dm.useMemo)((() => {
        var mm;
        if (null === Pm) return [];
        const Hm = null !== (mm = lm.whitelist) && void 0 !== mm ? mm : [];
        return [...Hm.filter((mm => (0, Em.k)(Pm.whitelist, mm))), ...Pm.whitelist.filter((mm => !(0, Em.k)(Hm, mm)))]
      }), [Pm, lm.whitelist]), tm = Um.statusOf("mode");
      return (0, Zm.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Zm.jsxs)(Tm.c, {
          className: "LobbyManageBox",
          children: [(0, Zm.jsx)(Im.f, {
            label: Bm("worldSocial:whoCanJoin")
          }), null === Pm && Lm && (0, Zm.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Zm.jsx)(km.e, {})
          }), null === Pm && !Lm && (0, Zm.jsx)(Nm.e, {
            className: "SmallTextLight",
            onClick: bm,
            children: Bm("worldSocial:loadFailed")
          }), null !== Pm && (0, Zm.jsx)(gm.d, {
            visibility: Pm.visibility,
            onPick: mm => {
              cm(mm)
            }
          }), tm && (0, Zm.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Zm.jsx)(Cm, {
              status: tm
            })
          }), null !== Pm && "private" !== Pm.visibility && (0, Zm.jsx)(ym.c, {
            worldCode: Dm,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Pm || void 0 === Pm ? void 0 : Pm.visibility) && (0, Zm.jsx)(Gm, {
          state: lm,
          lobbyName: Am,
          listed: Xm,
          isListed: mm => (0, Em.k)(Pm.whitelist, mm),
          qN: (mm, Hm) => {
            (0, xm.reportAnalyticsClick)(Hm ? {
              id: "lobby_manage.whitelist_add",
              value: "Rb"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Km(Hm ? {
              whitelistAdd: [mm]
            } : {
              whitelistRemove: mm
            }, (Um => (0, Em.t)(Um, [mm], Hm))).then((Hm => {
              Qm(`whitelist:${mm.toLowerCase()}`, Hm)
            }))
          },
          ZC: async mm => {
            (0, xm.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Hm = await Km({
              whitelistAdd: [mm]
            }, (Hm => (0, Em.t)(Hm, [mm], !0)));
            return null === Hm ? {
              ok: !1,
              error: Bm("worldSocial:changeFailed")
            } : "error" in Hm ? {
              ok: !1,
              error: Bm(Hm.error)
            } : (0, Em.k)(Hm.notFound, mm) ? {
              ok: !1,
              error: Bm("lobbyManage:noPlayerCalled", {
                playerName: mm
              })
            } : {
              ok: !0
            }
          },
          statusOf: mm => Um.statusOf(`whitelist:${mm.toLowerCase()}`)
        }), "public" === (null === Pm || void 0 === Pm ? void 0 : Pm.visibility) && null !== lm.listing && (0, Zm.jsx)(wm, {
          manage: Um,
          listing: lm.listing
        })]
      })
    }

    function UH(mm) {
      var Hm;
      let {
        manage: Um,
        lobbyName: dm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), {
        state: Dm
      } = Um, Bm = (0, Pm.e)(), Lm = null !== (Hm = Dm.whitelist) && void 0 !== Hm ? Hm : [];
      return (0, Zm.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Zm.jsxs)(Tm.c, {
          className: "LobbyManageBox",
          children: [(0, Zm.jsx)(Im.f, {
            label: Am("worldSocial:whoCanJoin")
          }), (0, Zm.jsx)("div", {
            className: "LobbyManageModeText",
            children: Am(`worldSocial:${Dm.visibility}`)
          })]
        }), "whitelist" === Dm.visibility && Dm.you.canEditWhitelist && (0, Zm.jsx)(Gm, {
          state: Dm,
          lobbyName: dm,
          listed: Lm,
          isListed: mm => {
            var Hm;
            return null !== (Hm = Bm.get(mm.toLowerCase())) && void 0 !== Hm ? Hm : (0, Em.k)(Lm, mm)
          },
          qN: (mm, Hm) => {
            (0, xm.reportAnalyticsClick)(Hm ? {
              id: "lobby_manage.whitelist_add",
              value: "Rb"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const dm = mm.toLowerCase();
            Bm.hold(dm, Hm, Um.send(Hm ? {
              type: "whitelistAdd",
              names: [mm]
            } : {
              type: "whitelistRemove",
              name: mm
            }, `whitelist:${dm}`))
          },
          ZC: async mm => {
            (0, xm.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const Hm = await Um.send({
              type: "whitelistAdd",
              names: [mm]
            }, "whitelist-field");
            return Hm.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Zm.jsx)(tm.d, {
                text: Hm.message
              })
            }
          },
          statusOf: mm => Um.statusOf(`whitelist:${mm.toLowerCase()}`)
        }), "public" === Dm.visibility && null !== Dm.listing && (0, Zm.jsx)(wm, {
          manage: Um,
          listing: Dm.listing
        })]
      })
    }
    var dH = Um(11135),
      xH = Um(1822);
    const AH = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const DH = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        rule: Um,
        value: dm,
        status: xm,
        pending: Am,
        hiddenNames: Dm,
        hG: Bm,
        onAction: Pm
      } = mm;
      const {
        t: Lm
      } = (0, hm.I)(), Fm = mm => Bm(Um, mm), bm = (mm, Hm) => {
        Pm(Um, mm, Hm)
      }, am = (0, Xm.c)(Lm, Um.label, Dm), km = Um.info ? (0, Xm.c)(Lm, Um.info, Dm) : void 0, Rm = Um.placeholder ? (0, Xm.c)(Lm, Um.placeholder, Dm) : void 0, lm = (null !== (Hm = Um.options) && void 0 !== Hm ? Hm : []).map((mm => ({
        value: mm.value,
        label: (0, Xm.c)(Lm, mm.label, Dm)
      }))), Im = Math.max(0, ...lm.map((mm => function(mm) {
        let Hm = 0;
        for (const Um of mm) Hm += AH.test(Um) ? 2 : 1;
        return Hm
      }(mm.label)))), sm = xm && (0, Zm.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Zm.jsx)(Cm, {
          status: xm
        })
      }), pm = (0, Zm.jsxs)("div", {
        className: "SliderText",
        children: [am, void 0 !== km && (0, Zm.jsx)(xH.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: km
        })]
      });
      return "toggle" === Um.kind ? (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(dH.c, {
          label: am,
          checked: !0 === dm,
          circleInfoText: km,
          disabled: Am,
          onClick: Fm
        }), sm]
      }) : "choice" === Um.kind && lm.length <= 3 ? (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(dH.d, {
          label: am,
          options: lm,
          value: String(dm),
          circleInfoText: km,
          onChange: Fm
        }), sm]
      }) : (0, Zm.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [pm, "choice" === Um.kind && (0, Zm.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Im
          },
          children: (0, Zm.jsx)(cm.d, {
            options: lm,
            value: String(dm),
            disabled: Am,
            revealOnOpen: !0,
            onChange: mm => {
              Fm(mm.value)
            }
          })
        }), ("number" === Um.kind || "text" === Um.kind) && (0, Zm.jsx)(om, {
          value: null === dm ? "" : String(dm),
          placeholder: Rm,
          ariaLabel: am,
          onSave: mm => {
            const Hm = mm.trim(),
              dm = Number(Hm);
            return Fm("number" === Um.kind && "" !== Hm && Number.isFinite(dm) ? dm : Hm)
          }
        }), "action" === Um.kind && (0, Zm.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [lm.length > 3 && (0, Zm.jsx)(cm.d, {
            options: lm,
            value: {
              value: "",
              label: null !== Rm && void 0 !== Rm ? Rm : am
            },
            disabled: Am,
            revealOnOpen: !0,
            onChange: mm => {
              bm(mm.value)
            }
          }), lm.length > 0 && lm.length <= 3 && lm.map((mm => (0, Zm.jsx)(Nm.e, {
            className: "SmallTextLight",
            disabled: Am,
            onClick: () => {
              bm(mm.value)
            },
            children: mm.label
          }, mm.value))), 0 === lm.length && (0, Zm.jsx)(Nm.e, {
            className: "SmallTextLight",
            disabled: Am,
            onClick: () => {
              bm()
            },
            children: null !== Rm && void 0 !== Rm ? Rm : am
          })]
        }), "names" === Um.kind && (0, Zm.jsx)(BH, {
          names: Array.isArray(dm) ? dm : [],
          pending: Am,
          onAction: bm
        }), sm]
      })
    }));

    function BH(mm) {
      let {
        names: Hm,
        pending: Um,
        onAction: xm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = (0, dm.useRef)(null), [Bm, Pm] = (0, dm.useState)(""), Lm = () => {
        const mm = Bm.trim();
        "" !== mm && (xm(mm, "add"), Dm.current && (Dm.current.value = ""), Pm(""))
      };
      return (0, Zm.jsxs)("div", {
        className: "LobbyManageNames",
        children: [Hm.map((mm => (0, Zm.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Zm.jsx)("span", {
            className: "LobbyManageNameText",
            children: mm
          }), (0, Zm.jsx)(Nm.e, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Am("lobbyManage:removeName", {
              name: mm
            }),
            disabled: Um,
            onClick: () => {
              xm(mm, "remove")
            },
            children: (0, Zm.jsx)(am.d, {
              name: "xmark"
            })
          })]
        }, mm))), (0, Zm.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Zm.jsx)(jm.b, {
            domRef: Dm,
            placeholderText: Am("lobbyManage:namePlaceholder"),
            ariaLabel: Am("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: mm => {
              Pm(mm)
            },
            onEnter: Lm
          }), (0, Zm.jsx)(Nm.e, {
            className: "SmallTextLight",
            disabled: Um || "" === Bm.trim(),
            onClick: Lm,
            children: Am("lobbyManage:addHere")
          })]
        })]
      })
    }
    const PH = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function LH(mm, Hm) {
      return PH.map((Um => {
        let {
          group: dm,
          title: xm
        } = Um;
        const Am = mm.filter((mm => mm.group === dm && void 0 === mm.parent)).map((Um => {
          const dm = !0 === Hm(Um) ? mm.filter((mm => mm.parent === Um.key)) : [];
          return {
            rule: Um,
            children: dm
          }
        }));
        return {
          group: dm,
          title: xm,
          items: Am
        }
      }))
    }

    function FH(mm) {
      return mm.flatMap((mm => {
        let {
          items: Hm
        } = mm;
        return Hm.flatMap((mm => {
          let {
            rule: Hm,
            children: Um
          } = mm;
          return [Hm, ...Um]
        }))
      }))
    }

    function hH(mm) {
      let {
        manage: Hm,
        rowsShown: Um
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = (0, lm.h)("hiddenPlayerNames"), {
        rules: Bm
      } = Hm.state, Lm = (0, Pm.e)(), Fm = mm => {
        const Hm = Lm.get(mm.key);
        return void 0 === Hm ? mm.value : Hm
      }, bm = LH(Bm, Fm), [am] = (0, dm.useState)((() => FH(bm).map((mm => mm.key)))), km = Um === 1 / 0 ? null : new Set(am.slice(0, Um)), Rm = mm => null === km || km.has(mm.key), {
        hold: Nm
      } = Lm, sm = (0, dm.useCallback)(((mm, Um) => {
        (0, xm.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: mm.key
        });
        const dm = Hm.send({
          type: "setRule",
          key: mm.key,
          value: Um
        }, `rule:${mm.key}`);
        return Nm(mm.key, Um, dm), dm
      }), [Hm, Nm]), pm = (0, dm.useCallback)(((mm, Um, dm) => {
        (0, xm.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: mm.key
        }), Hm.send({
          type: "ruleAction",
          key: mm.key,
          ...void 0 === Um ? {} : {
            arg: Um
          },
          ...void 0 === dm ? {} : {
            op: dm
          }
        }, `rule:${mm.key}`, void 0 === dm ? Am("lobbyManage:setJustNow") : void 0)
      }), [Hm, Am]), Mm = mm => {
        const Um = `rule:${mm.key}`;
        return (0, Zm.jsx)(DH, {
          rule: mm,
          value: Fm(mm),
          status: Hm.statusOf(Um),
          pending: Hm.isPending(Um),
          hiddenNames: Dm,
          hG: sm,
          onAction: pm
        }, mm.key)
      };
      return (0, Zm.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: bm.map((mm => {
          let {
            group: Hm,
            title: Um,
            items: xm
          } = mm;
          const Dm = xm.filter((mm => {
            let {
              rule: Hm
            } = mm;
            return Rm(Hm)
          }));
          return 0 === Dm.length ? null : (0, Zm.jsxs)(dm.Fragment, {
            children: [(0, Zm.jsx)(Im.f, {
              label: Am(Um)
            }), Dm.map((mm => {
              let {
                rule: Hm,
                children: Um
              } = mm;
              return 0 === Um.length ? Mm(Hm) : (0, Zm.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Mm(Hm), Um.filter(Rm).map(Mm)]
              }, Hm.key)
            }))]
          }, Hm)
        }))
      })
    }
    var bH = Um(39830),
      aH = Um(39828);

    function kH(mm) {
      let {
        sectionRef: Hm,
        held: Um,
        heading: dm,
        children: xm
      } = mm;
      return (0, Zm.jsxs)("section", {
        ref: Hm,
        className: "ScrollSection",
        "data-pad-initial-area": Um || void 0,
        children: [dm && (0, Zm.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Um || void 0,
          "data-pad-unavailable": Um || void 0,
          children: (0, Zm.jsx)(Im.f, {
            label: dm
          })
        }), xm]
      })
    }
    var RH = Um(45354);
    const lH = {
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
      IH = 5,
      NH = (0, dm.memo)((function(mm) {
        let {
          page: Hm,
          manage: Um,
          leaderboard: xm,
          focusRequest: Am,
          onFocused: Dm,
          ruleRowsShown: Bm
        } = mm;
        return "leaderboard" === Hm ? (0, Zm.jsx)(dm.Suspense, {
          fallback: (0, Zm.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Zm.jsx)(km.e, {})
          }),
          children: xm
        }) : "joining" === Hm ? (0, Zm.jsx)(im, {
          manage: Um
        }) : "rules" === Hm ? (0, Zm.jsx)(hH, {
          manage: Um,
          rowsShown: Bm
        }) : (0, Zm.jsx)(em, {
          manage: Um,
          focusRequest: Am,
          onFocused: Dm
        })
      }));

    function sH(mm) {
      let {
        page: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)(), dm = lH[Hm];
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(am.d, {
          name: dm.icon
        }), " ", Um(dm.title)]
      })
    }

    function pH(mm) {
      var Hm;
      const {
        t: Um
      } = (0, hm.I)(), {
        pages: Am,
        landing: Dm
      } = mm, Bm = (0, dm.useRef)(null), Pm = (0, dm.useRef)(null), Lm = (0, dm.useRef)(null), [am] = (0, dm.useState)(null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.page) && void 0 !== Hm ? Hm : null), km = null !== am && Am.includes(am) ? [am, ...Am.filter((mm => mm !== am))] : Am, [lm] = (0, dm.useState)((() => {
        const Hm = FH(LH(mm.manage.state.rules, (mm => mm.value)));
        return Math.max(1, Math.ceil(Hm.length / IH))
      })), Im = km.flatMap((mm => "rules" === mm ? Array(lm).fill(mm) : [mm])), Nm = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)(mm), Am = Um >= Hm;
        return Am && Um !== 1 / 0 && xm(1 / 0), (0, dm.useLayoutEffect)((() => {
          if (Am) return;
          let mm = !0;
          return (0, Rm.g)().then((() => {
            mm && xm((mm => mm + 1))
          })), () => {
            mm = !1
          }
        }), [Um, Am]), Am ? 1 / 0 : Um
      }(1, Im.length), sm = Im.slice(0, Nm), pm = new Set(sm), Mm = Nm < Im.length, Km = Mm ? sm.filter((mm => "rules" === mm)).length * IH : 1 / 0, Qm = (0, dm.useRef)(mm.focusRequest);
      Qm.current = mm.focusRequest;
      const qm = (0, RH.b)({
          pages: Am,
          bodyRef: Bm,
          innerRef: Pm,
          tabsRef: Lm,
          mountedCount: Nm,
          lastMounted: Mm ? Im[Nm - 1] : null,
          placeFocused: mm => {
            const Hm = document.activeElement,
              Um = Qm.current,
              dm = null === Um ? null : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(Um.name)}"]`);
            return !!(Hm instanceof HTMLElement && null !== dm && void 0 !== dm && dm.contains(Hm)) && (Hm.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        cm = mm => {
          (0, xm.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: mm
          }), qm.jumpTo(mm)
        };
      (0, dm.useLayoutEffect)((() => {
        null !== Dm && Am.includes(Dm.page) && cm(Dm.page)
      }), [null === Dm || void 0 === Dm ? void 0 : Dm.seq]);
      const {
        onFocused: Xm
      } = mm, {
        placeHeld: tm
      } = qm, jm = (0, dm.useCallback)((mm => {
        tm(), Xm(mm)
      }), [Xm]);
      return (0, Zm.jsx)(aH.d, {
        children: (0, Zm.jsxs)("div", {
          ref: Bm,
          className: "LobbyManage",
          ...qm.scrollerProps,
          children: [Am.length > 1 && (0, Zm.jsx)(bH.c, {
            tabs: Am.map((mm => ({
              value: mm,
              icon: lH[mm].icon,
              label: Um(lH[mm].title)
            }))),
            value: qm.lit,
            ariaLabel: Um("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: cm,
            rowRef: Lm
          }), (0, Zm.jsx)(bm.e, {}), (0, Zm.jsx)("div", {
            ref: Pm,
            className: Fm()("ScrollSections", {
              Staging: Mm
            }),
            children: Am.filter((mm => pm.has(mm))).map((Hm => (0, Zm.jsx)(kH, {
              sectionRef: qm.sectionRef(Hm),
              held: Hm === qm.held,
              heading: Am.length > 1 && (0, Zm.jsx)(sH, {
                page: Hm
              }),
              children: (0, Zm.jsx)(NH, {
                page: Hm,
                manage: mm.manage,
                leaderboard: mm.leaderboard,
                focusRequest: mm.focusRequest,
                onFocused: jm,
                ruleRowsShown: "rules" === Hm ? Km : 1 / 0
              })
            }, Hm)))
          })]
        })
      })
    }

    function MH(mm) {
      return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
        page: mm.page,
        seq: mm.seq
      }
    }

    function KH(mm) {
      let {
        leaderboard: Hm
      } = mm;
      const Um = (0, Pm.b)(),
        Lm = (0, Bm.j)((0, Am.e)()),
        Fm = (0, Dm.j)(),
        [hm, bm] = (0, dm.useState)((() => MH(Fm))),
        [am, km] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        null === Fm && (0, xm.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, dm.useEffect)((() => {
        null !== Fm && (bm((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Fm.seq ? mm : MH(Fm))), void 0 !== Fm.focusName && "players" === Fm.page ? km({
          name: Fm.focusName,
          seq: Fm.seq
        }) : (0, Dm.h)(Fm.seq))
      }), [null === Fm || void 0 === Fm ? void 0 : Fm.seq]), null === Um ? null : (0, Zm.jsx)(pH, {
        pages: (0, Bm.f)(Um.state, Lm),
        manage: Um,
        leaderboard: Hm,
        focusRequest: am,
        onFocused: Dm.h,
        landing: hm
      })
    }
  },
  43111: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => Pm
    });
    var dm = Um(1972),
      xm = Um(2727),
      Am = Um(2704);
    const Dm = 1e4;
    let Bm = 0;

    function Pm(mm) {
      const Hm = ++Bm;
      return new Promise((Um => {
        const Bm = Hm => {
            Pm(), clearTimeout(Lm), !1 === (null === Hm || void 0 === Hm ? void 0 : Hm.ok) && (0, dm.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: mm.type
            }), Um(Hm)
          },
          Pm = xm.c.subscribe("lobbyManage", (mm => {
            const Um = function(mm, Hm) {
              var Um;
              return null !== (Um = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === Hm))) && void 0 !== Um ? Um : null
            }(mm, Hm);
            null !== Um && Bm(Um)
          })),
          Lm = setTimeout((() => {
            Bm(null)
          }), Dm);
        Am.gameBridge.send("lobbyManage", {
          ...mm,
          requestId: Hm
        })
      }))
    }
    const Lm = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Fm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
        this.onChange = mm, this.sendAction = Hm, this.pending = new Map, this.statuses = new Map
      }
      send(mm, Hm, Um) {
        var dm;
        return this.statuses.delete(Hm), this.pending.set(Hm, (null !== (dm = this.pending.get(Hm)) && void 0 !== dm ? dm : 0) + 1), this.sendAction(mm).then((mm => {
          var dm;
          const xm = null !== mm && void 0 !== mm ? mm : {
              requestId: -1,
              ok: !1,
              message: Lm
            },
            Am = (null !== (dm = this.pending.get(Hm)) && void 0 !== dm ? dm : 1) - 1;
          Am > 0 ? this.pending.set(Hm, Am) : this.pending.delete(Hm);
          const Dm = !xm.ok || xm.message.length > 0 ? xm.message : null === Um ? null : [Um];
          return null !== Dm && this.statuses.set(Hm, {
            ok: xm.ok,
            text: Dm,
            until: Date.now() + 4e3
          }), this.onChange(), xm
        }))
      }
      show(mm, Hm) {
        this.statuses.set(mm, {
          ...Hm,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(mm) {
        for (const [Hm, Um] of this.statuses) Um.until <= mm && this.statuses.delete(Hm)
      }
      nextDeadline() {
        let mm = null;
        for (const Um of this.statuses.values()) {
          var Hm;
          mm = Math.min(null !== (Hm = mm) && void 0 !== Hm ? Hm : 1 / 0, Um.until)
        }
        return mm
      }
      statusOf(mm, Hm) {
        const Um = this.statuses.get(mm);
        return !Um || Um.until <= Hm ? null : {
          ok: Um.ok,
          text: Um.text
        }
      }
      isPending(mm) {
        return this.pending.has(mm)
      }
    }
  },
  43481: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm
    });
    var dm = Um(151),
      xm = Um(1471);

    function Am(mm, Hm, Um) {
      return Hm.map((Hm => {
        if ("string" === typeof Hm) return Hm;
        const dm = "str" in Hm ? Hm.str : Hm;
        return "string" === typeof dm ? dm : "entityName" in dm ? dm.entityName : "translationKey" in dm ? mm(dm.translationKey, (0, xm.v)(dm.params, Um)) : ""
      })).join("")
    }

    function Dm(mm, Hm, Um, Am, Dm) {
      return Dm - Am < 6e4 ? mm(`${Um}JustNow`) : mm(Um, {
        time: (0, dm.O)((0, xm.s)(Hm, Um), Am, Dm)
      })
    }
  },
  43117: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      g: () => hm,
      j: () => Fm,
      m: () => Lm,
      q: () => Dm,
      r: () => dm,
      u: () => Am
    });
    const dm = 2;

    function xm(mm, Hm, Um) {
      const dm = mm.filter((mm => mm.name !== Hm)),
        xm = dm.filter((mm => "none" === mm.role)).sort(((mm, Hm) => Hm.at - mm.at)),
        Am = dm.filter((mm => "none" !== mm.role)).sort(((mm, Hm) => Um.indexOf(mm.role) - Um.indexOf(Hm.role) || Hm.at - mm.at));
      return [...mm.some((mm => mm.name === Hm)) && null !== Hm ? [Hm] : [], ...[...xm, ...Am].map((mm => mm.name))]
    }

    function Am(mm, Hm) {
      const Um = mm.banned.map((mm => mm.name)),
        dm = new Set(Um);
      return {
        here: xm(mm.here, Hm, mm.roles.map((mm => mm.role))),
        away: mm.away.filter((mm => !dm.has(mm.name))).map((mm => mm.name)),
        banned: Um
      }
    }

    function Dm(mm, Hm, Um) {
      const dm = new Set([...mm.here, ...mm.away, ...mm.banned]),
        xm = Am(Hm, Um),
        Dm = Hm => {
          const Um = xm[Hm].filter((mm => !dm.has(mm)));
          for (const mm of Um) dm.add(mm);
          return [...mm[Hm], ...Um]
        };
      return {
        here: Dm("here"),
        away: Dm("away"),
        banned: Dm("banned")
      }
    }

    function Bm(mm, Hm) {
      const Um = mm.here.find((mm => mm.name === Hm));
      if (Um) return {
        section: "here",
        player: Um
      };
      const dm = mm.banned.find((mm => mm.name === Hm));
      if (dm) return {
        section: "banned",
        bannedAt: dm.at
      };
      const xm = mm.away.find((mm => mm.name === Hm));
      return xm ? {
        section: "away",
        player: xm
      } : {
        section: "gone"
      }
    }
    const Pm = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Lm(mm) {
      const Hm = mm.can.roles.filter((Hm => "none" !== Hm || "none" !== mm.role));
      return Hm.some((Hm => Hm !== mm.role)) ? Hm : []
    }

    function Fm(mm, Hm) {
      if ("banned" === mm.section) return {
        ...Pm,
        unban: !0
      };
      if ("gone" === mm.section) return Pm;
      const {
        player: Um
      } = mm, dm = "here" === mm.section, xm = Lm(Um), Am = dm && Hm && null !== Um.gamemode && Um.can.gamemode;
      return {
        gamemode: Am,
        roles: xm,
        fixedRole: 0 !== xm.length || "none" === Um.role && !Am ? null : Um.role,
        kick: dm && Um.can.kick,
        ban: Um.can.ban,
        unban: !1
      }
    }

    function hm(mm, Hm) {
      return mm.here.filter((mm => mm.name !== Hm && "none" === mm.role && mm.can.kick)).length
    }
  },
  43335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Bm
    });
    var dm = Um(50),
      xm = Um(4965),
      Am = Um(43111);

    function Dm() {
      const mm = (0, xm.n)("lobbyManage"),
        [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0),
        [Dm] = (0, dm.useState)((() => new Am.e(Um)));
      return (0, dm.useEffect)((() => {
        const mm = Dm.nextDeadline();
        if (null === mm) return;
        const Hm = setTimeout((() => {
          Dm.expire(Date.now()), Um()
        }), Math.max(0, mm - Date.now()));
        return () => {
          clearTimeout(Hm)
        }
      })), (0, dm.useMemo)((() => null === mm ? null : {
        state: mm,
        send: (mm, Hm, dm) => {
          const xm = Dm.send(mm, Hm, null !== dm && void 0 !== dm ? dm : null);
          return Um(), xm
        },
        statusOf: mm => Dm.statusOf(mm, Date.now()),
        showStatus: (mm, Hm) => {
          Dm.show(mm, Hm)
        },
        isPending: mm => Dm.isPending(mm)
      }), [mm, Hm, Dm])
    }

    function Bm() {
      const [mm, Hm] = (0, dm.useState)(new Map);
      return {
        get: Hm => mm.get(Hm),
        hold: (0, dm.useCallback)(((mm, Um, dm) => {
          Hm((Hm => new Map(Hm).set(mm, Um))), dm.then((() => {
            Hm((Hm => {
              const Um = new Map(Hm);
              return Um.delete(mm), Um
            }))
          }))
        }), [])
      }
    }
  },
  45354: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(50);

    function xm(mm) {
      let {
        pages: Hm,
        bodyRef: Um,
        innerRef: xm,
        tabsRef: Am,
        mountedCount: Dm,
        lastMounted: Bm,
        placeFocused: Pm
      } = mm;
      const Lm = (0, dm.useRef)(new Map),
        [Fm, hm] = (0, dm.useState)(null),
        bm = (0, dm.useRef)(Fm),
        am = (0, dm.useRef)(0),
        [km, Rm] = (0, dm.useState)(Hm[0]),
        lm = null !== Fm && void 0 !== Fm ? Fm : Hm.includes(km) ? km : Hm[0],
        Im = (0, dm.useRef)(Pm);
      Im.current = Pm;
      const Nm = mm => {
          bm.current = mm, hm(mm)
        },
        sm = mm => {
          var Hm;
          const dm = Um.current,
            xm = Lm.current.get(mm);
          void 0 !== xm && (!0 !== (null === (Hm = Im.current) || void 0 === Hm ? void 0 : Hm.call(Im, xm)) && (null === xm.previousElementSibling ? dm.scrollTop = 0 : xm.scrollIntoView({
            block: "start"
          })), am.current = dm.scrollTop)
        },
        pm = () => {
          null !== bm.current && sm(bm.current)
        },
        Mm = () => {
          const mm = Um.current,
            dm = mm.getBoundingClientRect().top,
            xm = Hm.map((mm => {
              var Hm, Um;
              return (null !== (Hm = null === (Um = Lm.current.get(mm)) || void 0 === Um ? void 0 : Um.getBoundingClientRect().top) && void 0 !== Hm ? Hm : 1 / 0) - dm
            })),
            Am = null === Bm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
          Rm(Hm[function(mm, Hm) {
            if (Hm) return mm.length - 1;
            const Um = mm.findLastIndex((mm => mm <= 1));
            return Math.max(0, Um)
          }(xm, Am)])
        },
        Km = () => {
          null !== bm.current && (Nm(null), Mm())
        };
      (0, dm.useLayoutEffect)((() => {
        null === bm.current || Hm.includes(bm.current) || Km()
      })), (0, dm.useLayoutEffect)((() => {
        const mm = bm.current;
        null !== mm && (null === Bm || Hm.indexOf(Bm) < Hm.indexOf(mm)) && sm(mm)
      }), [Dm]), (0, dm.useEffect)((() => {
        const mm = new ResizeObserver(pm);
        return mm.observe(Um.current), mm.observe(xm.current), () => {
          mm.disconnect()
        }
      }), []);
      const Qm = (0, dm.useRef)(new Map);
      return {
        lit: lm,
        held: Fm,
        jumpTo: mm => {
          Nm(mm), sm(mm)
        },
        placeHeld: pm,
        sectionRef: mm => {
          let Hm = Qm.current.get(mm);
          return void 0 === Hm && (Hm = Hm => {
            Hm ? Lm.current.set(mm, Hm) : Lm.current.delete(mm)
          }, Qm.current.set(mm, Hm)), Hm
        },
        scrollerProps: {
          onScroll: () => {
            null === bm.current ? Mm() : Math.abs(Um.current.scrollTop - am.current) > 1 && Km()
          },
          onClick: mm => {
            var Hm;
            null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
          },
          onFocus: mm => {
            var Hm;
            const Um = null === bm.current ? null : Lm.current.get(bm.current);
            !Um || Um.contains(mm.target) || null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
          }
        }
      }
    }
  },
  43240: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2317),
      Bm = Um(1946),
      Pm = Um(1957),
      Lm = Um(1844),
      Fm = Um(1361);

    function hm(mm) {
      let {
        label: Hm,
        icon: Um,
        placeholder: xm,
        onSubmit: hm
      } = mm;
      const bm = (0, dm.useRef)(null),
        [am, km] = (0, dm.useState)(""),
        [Rm, lm] = (0, dm.useState)("Enter"),
        [Im, Nm] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        if ("Success" !== Rm && "Error" !== Rm) return;
        const mm = setTimeout((() => {
          "Success" === Rm && bm.current && (bm.current.value = "", km("")), lm("Enter")
        }), "Success" === Rm ? 1e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Rm]);
      const sm = () => {
        const mm = am.trim();
        "" !== mm && "Enter" === Rm && (lm("Loading"), hm(mm).then((mm => {
          bm.current && ("error" in mm ? null === mm.error ? lm("Enter") : (Nm(mm.error), lm("Error")) : lm("Success"))
        })))
      };
      return (0, Fm.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: mm => {
          mm.target === bm.current && "Escape" !== mm.key && mm.stopPropagation()
        },
        children: [(0, Fm.jsxs)("div", {
          className: Am()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Rm}`),
          children: ["Loading" === Rm && (0, Fm.jsx)(Pm.e, {}), "Success" === Rm && (0, Fm.jsx)(Lm.d, {
            name: "check"
          }), "Error" === Rm && Im]
        }), (0, Fm.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Fm.jsx)(Dm.b, {
            className: "PlayerSearchInput",
            domRef: bm,
            maxLength: 32,
            placeholderText: xm,
            ariaLabel: xm,
            stopPropagation: !1,
            onValueChange: mm => {
              km(mm)
            },
            onEnter: sm
          }), (0, Fm.jsxs)(Bm.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Rm || "" === am.trim(),
            onClick: sm,
            children: [(0, Fm.jsx)(Lm.d, {
              name: Um
            }), " ", Hm]
          })]
        })]
      })
    }
  },
  43222: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(1361);
    const Lm = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Fm = ["unlisted", "public", "whitelist", "private"];

    function hm(mm) {
      let {
        visibility: Hm,
        onPick: Um
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)(), hm = (0, dm.useRef)([]);
      return (0, Pm.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": xm("worldSocial:whoCanJoin"),
        children: Fm.map(((mm, dm) => {
          const Dm = mm === Hm;
          return (0, Pm.jsxs)("button", {
            ref: mm => {
              hm.current[dm] = mm
            },
            type: "button",
            className: Am()("WorldSocialTile", {
              WorldSocialTileSelected: Dm
            }),
            "aria-pressed": Dm,
            tabIndex: Dm ? 0 : -1,
            onKeyDown: mm => {
              ((mm, Hm) => {
                const Um = "ArrowRight" === mm.key || "ArrowDown" === mm.key ? 1 : "ArrowLeft" === mm.key || "ArrowUp" === mm.key ? -1 : 0;
                var dm;
                0 !== Um && (mm.preventDefault(), null === (dm = hm.current[(Hm + Um + Fm.length) % Fm.length]) || void 0 === dm || dm.focus())
              })(mm, dm)
            },
            onClick: () => {
              Um(mm)
            },
            children: [(0, Pm.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Pm.jsx)(Bm.d, {
                name: Lm[mm]
              })
            }), (0, Pm.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Pm.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: xm(`worldSocial:${mm}`)
              }), (0, Pm.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: xm(`worldSocial:${mm}Description`)
              })]
            })]
          }, mm)
        }))
      })
    }
  },
  43233: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm
    });
    var dm = Um(1471),
      xm = Um(3979),
      Am = Um(7428),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        Rb: Hm,
        children: Um,
        ...Bm
      } = mm;
      const {
        t: Pm
      } = (0, dm.I)();
      return (0, Dm.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          Hm.onChange(!Hm.on)
        },
        children: (0, Dm.jsx)(xm.f, {
          ...Bm,
          opensProfileCard: !1,
          children: (0, Dm.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: mm => {
              mm.stopPropagation()
            },
            children: [Um, (0, Dm.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Dm.jsx)(Am.b, {
                checked: Hm.on,
                disabled: !1,
                ariaLabel: Pm("worldSocial:letJoin", {
                  playerName: Bm.playerSocialPreview.name
                }),
                onChange: mm => {
                  Hm.onChange(mm.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43220: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Nm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(2202),
      Pm = Um(92),
      Lm = Um(14),
      Fm = Um(1972),
      hm = Um(6127),
      bm = Um(7343),
      am = Um(39895),
      km = Um(1946),
      Rm = Um(1844),
      lm = Um(1544),
      Im = Um(1361);

    function Nm(mm) {
      let {
        worldCode: Hm,
        message: Um,
        discordInvite: xm,
        pending: Nm
      } = mm;
      const {
        t: sm
      } = (0, Dm.I)(), {
        isTouchScreen: pm
      } = (0, Lm.l)(["isTouchScreen"]), [Mm] = (0, dm.useState)(pm), Km = Pm.featureFlags.canUseInviteLinks || (0, hm.d)(), Qm = (0, am.j)(Km && null === Um), [qm, cm] = (0, hm.k)(), Xm = (0, dm.useRef)(null);
      if (null !== Um) return (0, Im.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Im.jsx)(Rm.d, {
          name: "lock"
        }), (0, Im.jsx)("span", {
          children: Um
        })]
      });
      const tm = Km ? Qm : Hm,
        jm = Mm && Km && (0, hm.e)(),
        Zm = mm => {
          null !== tm && (0, hm.g)(tm, {
            useShareSheet: mm,
            shareText: sm("socialBar:worldLinkShareText"),
            onOutcome: mm => {
              if ((0, Fm.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== mm || Km ? mm : "code"
                }), "copied" === mm) cm();
              else if ("failed" === mm) {
                var Hm;
                null === (Hm = Xm.current) || void 0 === Hm || Hm.focus(), Bm.h.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Im.jsxs)("div", {
        className: Am()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: jm
        }),
        children: [!Km && (0, Im.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: sm("worldSocial:worldCode")
        }), (0, Im.jsx)(lm.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Xm,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== tm && void 0 !== tm ? tm : "",
          "aria-label": sm(Km ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: mm => {
            mm.currentTarget.select()
          }
        }), (0, Im.jsxs)(km.d, {
          className: "WorldSocialCopy",
          disabled: Nm || null === tm,
          onClick: () => {
            Zm(!1)
          },
          children: [(0, Im.jsx)(Rm.d, {
            name: qm ? "check" : "copy"
          }), " ", sm(qm ? "general:copied" : "general:copy")]
        }), xm && (0, Im.jsxs)(km.d, {
          className: "WorldSocialCopy",
          disabled: Nm,
          onClick: bm.openDiscordInvite,
          children: [(0, Im.jsx)(Rm.d, {
            name: "user-plus"
          }), " ", sm("general:invite")]
        }), jm && (0, Im.jsxs)(km.d, {
          className: "WorldSocialShare",
          disabled: Nm || null === tm,
          onClick: () => {
            Zm(!0)
          },
          children: [(0, Im.jsx)(Rm.d, {
            name: "up-from-bracket"
          }), " ", sm("worldSocial:share")]
        })]
      })
    }
  },
  43227: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => am,
      c: () => bm,
      f: () => hm
    });
    var dm = Um(451),
      xm = Um(1471),
      Am = Um(2191),
      Dm = Um(3979),
      Bm = Um(3420),
      Pm = Um(1946),
      Lm = Um(43233),
      Fm = Um(1361);

    function hm(mm, Hm) {
      var Um;
      return {
        isError: !1,
        name: mm,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Hm && void 0 !== Hm ? Hm : {},
        nameColour: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.nameColour) && void 0 !== Um ? Um : dm.e,
        location: {
          status: "offline"
        }
      }
    }

    function bm(mm) {
      let {
        player: Hm,
        isFriend: Um = !1,
        status: dm,
        showLocation: Pm = void 0 === dm,
        Rb: hm,
        onSendFriendRequest: bm,
        actions: am,
        zIndex: km
      } = mm;
      const {
        t: Rm
      } = (0, xm.I)();
      let lm = dm;
      null !== hm && void 0 !== hm && hm.on && (lm = (0, Fm.jsxs)(Fm.Fragment, {
        children: [null !== dm && void 0 !== dm ? dm : (0, Fm.jsx)(Bm.c, {
          socialPreview: Hm
        }), (0, Fm.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Rm("worldSocial:canJoin")]
        })]
      }));
      const Im = {
        playerSocialPreview: Hm,
        isFriend: Um,
        hideFriendBadge: !0,
        onFriendRemoved: Um ? mm => {
          Am.d.removeFriendFromState(mm)
        } : void 0,
        status: lm,
        showLocation: Pm,
        onSendFriendRequest: bm,
        zIndex: km
      };
      return hm ? (0, Fm.jsx)(Lm.e, {
        ...Im,
        Rb: hm,
        children: am
      }) : (0, Fm.jsx)(Dm.f, {
        ...Im,
        opensProfileCard: !1,
        children: am || void 0
      })
    }

    function am(mm) {
      let {
        row: Hm,
        Rb: Um,
        canInvite: dm,
        pending: Am,
        invited: Dm,
        onInvite: Bm,
        zIndex: Lm
      } = mm;
      const {
        t: hm
      } = (0, xm.I)(), am = "online" === Hm.place ? Pm.d : Pm.e;
      return (0, Fm.jsx)(bm, {
        player: Hm.friend,
        isFriend: !0,
        status: "here" === Hm.place ? hm("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Rb: Um,
        zIndex: Lm,
        actions: dm && (0, Fm.jsx)(am, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Am || Dm,
          onClick: Bm,
          ariaLabel: `${hm("worldSocial:invite")} ${Hm.friend.name}`,
          children: hm(Dm ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43211: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => Pm,
      i: () => am
    });
    var dm = Um(50),
      xm = Um(3240),
      Am = Um(2727),
      Dm = Um(1385),
      Bm = Um(2202);

    function Pm(mm) {
      const Hm = {
        lobbyName: mm,
        answer: null,
        response: xm.c.getSocialSettings(mm)
      };
      return Hm.response.then((mm => {
        Hm.answer = mm
      })), Hm
    }
    const Lm = new Map;

    function Fm(mm) {
      Lm.set(mm.lobbyName, mm)
    }
    const hm = new Map;

    function bm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Dm.userContextManager.peekCurrentUserContextOwner()) || void 0 === Hm ? void 0 : Hm.whamm) && void 0 !== mm ? mm : null
    }

    function am(mm) {
      const [Hm] = (0, dm.useState)((() => function(mm) {
        var Hm;
        const Um = null !== (Hm = Lm.get(mm)) && void 0 !== Hm ? Hm : null;
        return null !== Um && void 0 !== Um && Um.answer && "error" in Um.answer ? null : Um
      }(mm))), [Um] = (0, dm.useState)((() => function(mm, Hm) {
        if (null !== Hm && void 0 !== Hm && Hm.answer && "settings" in Hm.answer) return {
          settings: Hm.answer.settings,
          cached: !1
        };
        const Um = function(mm) {
          var Hm;
          if (!mm) return null;
          const Um = "owner" === mm.you.role || "coOwner" === mm.you.role;
          return {
            visibility: mm.visibility,
            canManage: Um,
            whitelist: Um ? [...null !== (Hm = mm.whitelist) && void 0 !== Hm ? Hm : []] : []
          }
        }(Am.c.get("lobbyManage"));
        if (Um) return {
          settings: Um,
          cached: !1
        };
        const dm = hm.get(mm),
          xm = bm(),
          Dm = dm && null !== xm && dm.account === xm && !dm.settings.canManage ? dm.settings : null;
        return {
          settings: Dm,
          cached: null !== Dm
        }
      }(mm, Hm))), [Dm, Pm] = (0, dm.useState)(Um.settings), [Fm, am] = (0, dm.useState)(null === Um.settings || Um.cached), [km, Rm] = (0, dm.useState)(!0), lm = (0, dm.useRef)(Dm);
      lm.current = Dm;
      const Im = (0, dm.useRef)(Um.cached),
        Nm = (0, dm.useRef)(0),
        sm = (0, dm.useRef)(0),
        pm = (0, dm.useRef)(!1),
        Mm = (0, dm.useRef)(!0),
        Km = (0, dm.useCallback)(((Hm, Um) => {
          Im.current = !1, null !== Um && Um === bm() && hm.set(mm, {
            account: Um,
            settings: Hm
          })
        }), [mm]),
        Qm = (0, dm.useCallback)((async Hm => {
          const Um = ++Nm.current,
            dm = bm(),
            Am = await (null !== Hm && void 0 !== Hm ? Hm : xm.c.getSocialSettings(mm));
          Mm.current && Um === Nm.current && (Rm(!1), am(!1), "error" in Am ? Im.current && (Im.current = !1, hm.delete(mm), lm.current = null, Pm(null)) : (Km(Am.settings, dm), Pm(Am.settings)))
        }), [mm, Km]),
        qm = (0, dm.useCallback)((() => {
          Rm(!0), Qm()
        }), [Qm]),
        cm = (0, dm.useCallback)((() => {
          sm.current > 0 ? pm.current = !0 : Qm()
        }), [Qm]);
      (0, dm.useEffect)((() => (Mm.current = !0, Lm.delete(mm), Rm(!0), Qm(null === Hm || void 0 === Hm ? void 0 : Hm.response), () => {
        Mm.current = !1
      })), [Qm, mm, Hm]);
      const Xm = mm => {
        Nm.current++, Im.current = !1, Rm(!1), am(!1), lm.current = mm, Pm(mm)
      };
      return {
        settings: Dm,
        unconfirmed: Fm,
        loading: km,
        retry: qm,
        refresh: cm,
        change: async function(Hm, Um) {
          let {
            quiet: dm = !1,
            onAnswer: Am
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Dm = lm.current;
          if (null === Dm) return !1;
          const Pm = bm();
          Xm(Um(Dm)), sm.current > 0 && (pm.current = !0), sm.current++;
          const Lm = await xm.c.setSocialSettings(mm, Hm);
          sm.current--;
          const Fm = !("error" in Lm);
          if (!Mm.current) return Fm;
          if (null === Am || void 0 === Am || Am(Lm), dm);
          else if ("error" in Lm) Bm.h.showMessage({
            translationKey: Lm.error
          });
          else
            for (const mm of Lm.notFound) Bm.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: mm
              }
            });
          if (sm.current > 0) return Fm;
          const hm = pm.current;
          return pm.current = !1, !hm && "settings" in Lm ? (Km(Lm.settings, Pm), Xm(Lm.settings)) : (hm || Xm(Dm), Qm()), Fm
        }
      }
    }
  },
  43216: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      const Um = Hm.toLowerCase();
      for (const dm of mm)
        if (dm.toLowerCase() === Um) return !0;
      return !1
    }

    function xm(mm, Hm, Um) {
      const xm = [],
        Am = [],
        Dm = [];
      for (const Bm of mm) !Bm.isError && Bm.name && ("inGame" === Bm.location.status && Bm.location.inLobbyName === Hm || dm(Um, Bm.name) ? Am.push({
        friend: Bm,
        place: "here"
      }) : "offline" === Bm.location.status ? Dm.push({
        friend: Bm,
        place: "offline"
      }) : xm.push({
        friend: Bm,
        place: "online"
      }));
      return [...xm, ...Am, ...Dm]
    }

    function Am(mm, Hm, Um) {
      const xm = [],
        Am = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
      for (const Dm of [...Am, ...Hm]) dm(xm, Dm) || dm(Um, Dm) || xm.push(Dm);
      return xm
    }

    function Dm(mm, Hm) {
      return null === mm || void 0 === mm || !mm.canManage || dm(mm.whitelist, Hm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
    }

    function Bm(mm) {
      if (null === mm) return !0;
      const {
        visibility: Hm
      } = mm;
      return "public" === Hm || "unlisted" === Hm || "whitelist" === Hm && mm.canManage
    }

    function Pm(mm, Hm, Um) {
      if (Um) {
        const Um = Hm.filter((Hm => !dm(mm.whitelist, Hm)));
        return {
          ...mm,
          whitelist: [...mm.whitelist, ...Um]
        }
      }
      return {
        ...mm,
        whitelist: mm.whitelist.filter((mm => !dm(Hm, mm)))
      }
    }

    function Lm(mm, Hm) {
      const Um = [];
      for (let dm = 0; dm < mm.length; dm += Hm) Um.push(mm.slice(dm, dm + Hm));
      return Um
    }
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      j: () => xm,
      k: () => dm,
      n: () => Lm,
      p: () => Dm,
      t: () => Pm
    })
  },
  43486: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am
    });
    var dm = Um(50),
      xm = Um(4965);

    function Am() {
      const mm = (0, xm.n)("lobbyLeaderboardInfo");
      return (0, dm.useMemo)((() => function(mm) {
        if (null === mm) return null;
        const Hm = Object.entries(mm),
          Um = Hm.filter((mm => {
            let [, Hm] = mm;
            return void 0 !== Hm
          }));
        if (Um.length === Hm.length) return mm;
        const dm = Object.fromEntries(Um),
          xm = Object.keys(mm).filter((mm => !Object.hasOwn(dm, mm)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${xm.join(", ")}`), dm
      }(mm)), [mm])
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);