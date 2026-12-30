export const id = 154;
export const ids = [151, 154];
export const modules = {
  44998: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      LobbyManageView: () => Ax
    });
    var am = Qm(54),
      Xm = Qm(1969),
      Om = Qm(43124),
      nm = Qm(5088),
      gm = Qm(5092),
      Ym = Qm(42958),
      cm = Qm(1349),
      Km = Qm.n(cm),
      ym = Qm(1469),
      em = Qm(39801),
      Fm = Qm(1835),
      bm = Qm(1949),
      Vm = Qm(1139);
    var Dm = Qm(2762),
      um = Qm(4014),
      Pm = Qm(1934),
      tm = Qm(42719),
      Jm = Qm(3999),
      Am = Qm(3947),
      Zm = Qm(2759),
      km = Qm(42859),
      om = Qm(2177),
      Sm = Qm(6111),
      Tm = Qm(43115),
      rm = Qm(2653),
      dm = Qm(2307),
      sm = Qm(1375);

    function Gm(mm) {
      let {
        status: xm
      } = mm;
      return (0, sm.jsx)("span", {
        className: Km()("LobbyManageStatus", {
          LobbyManageStatusRefused: !xm.ok
        }),
        children: (0, sm.jsx)(rm.b, {
          text: xm.text
        })
      })
    }

    function fm(mm) {
      let {
        names: xm,
        cap: Qm,
        filterFrom: Xm,
        moreLabel: Om,
        reveal: nm = null,
        renderRow: gm
      } = mm;
      const {
        t: Ym
      } = (0, ym.A)(), [cm, Km] = (0, am.useState)(!1), [em, bm] = (0, am.useState)(""), Vm = cm || null !== nm && xm.indexOf(nm) >= Qm, Dm = (Vm || xm.length <= Qm) && null !== Xm && xm.length > Xm, Pm = em.trim().toLowerCase();
      let tm = Vm ? xm : xm.slice(0, Qm);
      return Dm && "" !== Pm && (tm = tm.filter((mm => mm.toLowerCase().includes(Pm)))), (0, sm.jsxs)(sm.Fragment, {
        children: [Dm && (0, sm.jsx)(dm.b, {
          className: "LobbyManageFilter",
          placeholderText: Ym("lobbyManage:findName"),
          ariaLabel: Ym("lobbyManage:findName"),
          onValueChange: mm => {
            bm(mm)
          }
        }), tm.length > 0 && (0, sm.jsx)("div", {
          className: "PlayerRows",
          children: tm.map(((mm, xm) => gm(mm, tm.length - xm)))
        }), !Vm && xm.length > Qm && (0, sm.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, sm.jsx)(um.f, {
            label: (0, sm.jsxs)(sm.Fragment, {
              children: [Om, " ", (0, sm.jsx)(Fm.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Km(!0)
            }
          })
        })]
      })
    }

    function hm(mm) {
      let {
        value: xm,
        placeholder: Qm,
        ariaLabel: Xm,
        maxLength: Om,
        wide: nm = !1,
        onSave: gm
      } = mm;
      const Ym = (0, am.useRef)(null),
        [cm, ym] = (0, am.useState)(0),
        em = (0, am.useRef)(!0),
        Fm = (0, am.useRef)(null),
        bm = (0, am.useRef)({
          value: xm,
          onSave: gm
        });
      bm.current = {
        value: xm,
        onSave: gm
      };
      const Vm = () => {
        const mm = Fm.current;
        Fm.current = null, null !== mm && mm !== bm.current.value && bm.current.onSave(mm).then((() => {
          em.current && ym((mm => mm + 1))
        }))
      };
      return (0, am.useEffect)((() => {
        null === Fm.current && Ym.current && (Ym.current.value = xm)
      }), [xm, cm]), (0, am.useEffect)((() => () => {
        em.current = !1, Vm()
      }), []), (0, sm.jsx)("div", {
        className: Km()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: nm
        }),
        onBlur: Vm,
        children: (0, sm.jsx)(dm.b, {
          domRef: Ym,
          defaultValue: xm,
          placeholderText: Qm,
          ariaLabel: Xm,
          maxLength: Om,
          onValueChange: mm => {
            Fm.current = mm
          },
          onEnter: Vm
        })
      })
    }
    const Um = ["mod", "coOwner"],
      Nm = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function wm(mm) {
      var xm, Qm, Om, nm;
      let {
        name: gm,
        place: cm,
        openedIn: Km,
        isYou: em,
        manage: bm,
        hiddenNames: Vm,
        zIndex: Dm
      } = mm;
      const {
        t: um,
        selectedLanguage: rm
      } = (0, ym.A)(), [dm, fm] = (0, am.useState)(null), {
        state: hm
      } = bm, wm = `player:${gm}`, Im = (0, tm.i)(cm, null !== hm.gamemodes), Em = bm.statusOf(wm), Bm = bm.isPending(wm), pm = (0, Ym.c)(), lm = Date.now(), Mm = mm => {
        var xm, Qm;
        return null !== (xm = null === (Qm = (mm => hm.roles.find((xm => xm.role === mm)))(mm)) || void 0 === Qm ? void 0 : Qm.label) && void 0 !== xm ? xm : mm
      }, im = mm => {
        const xm = Nm[mm];
        return void 0 === xm ? void 0 : um(xm)
      }, Wm = "here" === cm.section || "away" === cm.section ? cm.player : null, jm = null !== (xm = pm.get("role")) && void 0 !== xm ? xm : null === Wm || void 0 === Wm ? void 0 : Wm.role, qm = "here" === cm.section ? cm.player.id : null, zm = (0, Zm.e)(gm), Lm = null === qm ? null !== (Qm = (0, Am.d)(gm)) && void 0 !== Qm ? Qm : (0, km.l)(gm, null) : (0, Am.i)(qm, gm).playerSocialPreview, Cm = function() {
        bm.send(...arguments)
      }, Rm = (mm, xm) => {
        pm.hold("role", mm, bm.send({
          type: "setRole",
          name: gm,
          role: mm
        }, wm, xm))
      };
      let Hm = null;
      if ("ban" === (null === dm || void 0 === dm ? void 0 : dm.kind)) Hm = um("lobbyManageEntry:banConfirm", {
        playerName: gm
      });
      else if ("role" === (null === dm || void 0 === dm ? void 0 : dm.kind)) {
        var mx;
        Hm = `${um("lobbyManage:roleConfirm",{playerName:gm,role:Mm(dm.role)})} ${null!==(mx=im(dm.role))&&void 0!==mx?mx:""}`
      } else if (Em) Hm = (0, sm.jsx)(Gm, {
        status: Em
      });
      else if (em) Hm = um("lobbyManage:you");
      else if ("here" === cm.section) "none" === cm.player.role && lm - cm.player.at < 6e5 && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:joinedAgo", cm.player.at, lm));
      else if ("away" === cm.section) {
        if (cm.player.at > 0) {
          const mm = "kicked" === cm.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Hm = (0, Tm.g)(um, rm.code, mm, cm.player.at, lm)
        }
      } else "banned" === cm.section ? null !== cm.bannedAt && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:bannedAgo", cm.bannedAt, lm)) : "banned" === Km && (Hm = um("lobbyManageEntry:unbanned"));
      return (0, sm.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": gm,
        children: (0, sm.jsxs)(Jm.f, {
          playerSocialPreview: Lm,
          isFriend: zm,
          onFriendRemoved: mm => {
            om.d.removeFriendFromState(mm)
          },
          status: Hm,
          opensProfileCard: !em && (0, Am.l)(!0, gm, Vm),
          zIndex: Dm,
          children: [null !== dm && (0, sm.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === dm.kind && (0, sm.jsxs)(Pm.T, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                fm(null), Cm({
                  type: "ban",
                  name: gm
                }, wm)
              },
              children: [(0, sm.jsx)(Fm.d, {
                name: "gavel"
              }), (0, sm.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: um("lobbyManageEntry:ban")
              })]
            }), "role" === dm.kind && (0, sm.jsx)(Pm.f, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: dm.role
              },
              onClick: () => {
                fm(null), Rm(dm.role)
              },
              children: um("lobbyManage:makeRole", {
                role: Mm(dm.role)
              })
            }), (0, sm.jsx)(Pm.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                fm(null)
              },
              children: um("general:cancel")
            })]
          }), null === dm && (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Im.gamemode && null !== Wm && (0, sm.jsx)(Sm.c, {
                options: (null !== (Om = hm.gamemodes) && void 0 !== Om ? Om : []).map((mm => ({
                  value: mm.value,
                  label: (0, Tm.e)(um, mm.label, Vm)
                }))),
                value: null !== (nm = pm.get("gamemode")) && void 0 !== nm ? nm : Wm.gamemode,
                disabled: Bm,
                revealOnOpen: !0,
                onChange: mm => {
                  (0, Xm.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: mm.value
                  }), pm.hold("gamemode", mm.value, bm.send({
                    type: "setGamemode",
                    name: gm,
                    gamemode: mm.value
                  }, wm))
                }
              }), Im.roles.length > 0 && null !== Wm && (0, sm.jsx)(Sm.c, {
                options: [...hm.roles].reverse().filter((mm => Im.roles.includes(mm.role))).map((mm => ({
                  value: mm.role,
                  label: mm.label
                }))),
                value: "none" === jm ? void 0 : jm,
                placeholder: um("lobbyManageEntry:giveRole"),
                disabled: Bm,
                revealOnOpen: !0,
                onChange: mm => {
                  var xm;
                  (xm = mm.value) !== (null === Wm || void 0 === Wm ? void 0 : Wm.role) && (Um.includes(xm) ? fm({
                    kind: "role",
                    role: xm
                  }) : ((0, Xm.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: xm
                  }), Rm(xm, im(xm))))
                }
              }), null !== Im.fixedRole && (0, sm.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Mm(Im.fixedRole)
              })]
            }), (0, sm.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Im.kick && (0, sm.jsxs)(Pm.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${um("lobbyManageEntry:kick")} ${gm}`,
                disabled: Bm,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Cm({
                    type: "kick",
                    name: gm
                  }, wm)
                },
                children: [(0, sm.jsx)(Fm.d, {
                  name: "person-falling-burst"
                }), (0, sm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: um("lobbyManageEntry:kick")
                })]
              }), Im.ban && (0, sm.jsxs)(Pm.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${um("lobbyManageEntry:ban")} ${gm}`,
                disabled: Bm,
                padDestructive: !0,
                onClick: () => {
                  fm({
                    kind: "ban"
                  })
                },
                children: [(0, sm.jsx)(Fm.d, {
                  name: "gavel"
                }), (0, sm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: um("lobbyManageEntry:ban")
                })]
              }), Im.unban && (0, sm.jsxs)(Pm.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${um("lobbyManageEntry:unban")} ${gm}`,
                disabled: Bm,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Cm({
                    type: "unban",
                    name: gm
                  }, wm)
                },
                children: [(0, sm.jsx)(Fm.d, {
                  name: "user-unlock"
                }), (0, sm.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: um("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Im = Qm(4025);

    function Em(mm) {
      var xm, Qm, Xm, Om;
      let {
        manage: nm,
        focusRequest: gm,
        onFocused: Ym
      } = mm;
      const {
        t: cm
      } = (0, ym.A)(), Km = (0, Dm.k)("players"), em = (0, Dm.k)("hiddenPlayerNames"), bm = (0, am.useRef)(null), {
        state: Vm
      } = nm, Jm = null === Km.localId ? null : null !== (xm = null === (Qm = Km.byId[Km.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, [Am] = (0, am.useState)((() => (0, tm.s)(Vm, Jm))), Zm = (0, tm.l)(Am, Vm, Jm), [km, om] = (0, am.useState)(!1), Sm = (0, tm.f)(Vm, Jm), Tm = nm.statusOf("kickAll");
      (0, am.useEffect)((() => {
        var mm, xm;
        if (null === gm) return;
        const Qm = null === (mm = bm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(gm.name)}"]`);
        null === Qm || void 0 === Qm || Qm.scrollIntoView({
          block: "center"
        }), null === Qm || void 0 === Qm || null === (xm = Qm.querySelector(".ProfilePreview")) || void 0 === xm || xm.focus({
          preventScroll: !0
        }), Ym(gm.seq)
      }), [null === gm || void 0 === gm ? void 0 : gm.seq]);
      const rm = mm => (xm, Qm) => (0, sm.jsx)(wm, {
        name: xm,
        place: (0, tm.c)(Vm, xm),
        openedIn: mm,
        isYou: xm === Jm,
        manage: nm,
        hiddenNames: em,
        zIndex: Qm
      }, xm);
      return (0, sm.jsxs)("div", {
        ref: bm,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Zm.here.length > 0 && (0, sm.jsxs)(Im.d, {
          className: "LobbyManageBox",
          children: [(0, sm.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, sm.jsx)(um.f, {
              label: cm("lobbyManage:here"),
              meta: Vm.here.length
            }), Sm >= tm.o && !km && (0, sm.jsxs)(Pm.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: nm.isPending("kickAll"),
              onClick: () => {
                om(!0)
              },
              children: [(0, sm.jsx)(Fm.d, {
                name: "person-falling-burst"
              }), " ", cm("lobbyManage:kickAll")]
            })]
          }), km && Sm >= tm.o && (0, sm.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, sm.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: cm("lobbyManage:kickAllConfirm", {
                count: Sm
              })
            }), (0, sm.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, sm.jsx)(Pm.T, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  om(!1), nm.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: cm("lobbyManage:kickAll")
              }), (0, sm.jsx)(Pm.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  om(!1)
                },
                children: cm("general:cancel")
              })]
            })]
          }), Tm && (0, sm.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, sm.jsx)(Gm, {
              status: Tm
            })
          }), (0, sm.jsx)(fm, {
            names: Zm.here,
            cap: Zm.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: rm("here")
          })]
        }), Zm.away.length > 0 && (0, sm.jsxs)(Im.d, {
          className: "LobbyManageBox",
          children: [(0, sm.jsx)(um.f, {
            label: cm("lobbyManage:notHere"),
            meta: Zm.away.length
          }), (0, sm.jsx)(fm, {
            names: Zm.away,
            cap: 5,
            filterFrom: null,
            moreLabel: cm("lobbyManage:allCount", {
              count: Zm.away.length
            }),
            reveal: null !== (Xm = null === gm || void 0 === gm ? void 0 : gm.name) && void 0 !== Xm ? Xm : null,
            renderRow: rm("away")
          })]
        }), Zm.banned.length > 0 && (0, sm.jsxs)(Im.d, {
          className: "LobbyManageBox",
          children: [(0, sm.jsx)(um.f, {
            label: cm("lobbyManage:banned"),
            meta: Zm.banned.length
          }), (0, sm.jsx)(fm, {
            names: Zm.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: cm("lobbyManage:allCount", {
              count: Zm.banned.length
            }),
            reveal: null !== (Om = null === gm || void 0 === gm ? void 0 : gm.name) && void 0 !== Om ? Om : null,
            renderRow: rm("banned")
          })]
        })]
      })
    }
    var Bm = Qm(8682),
      pm = Qm(42830),
      lm = Qm(42851),
      Mm = Qm(42842),
      im = Qm(42835),
      Wm = Qm(3203),
      jm = Qm(42863),
      qm = Qm(42870);

    function zm(mm) {
      const xm = new Set;
      for (const Qm of mm) xm.add(Qm.toLowerCase());
      return xm
    }

    function Lm(mm) {
      var xm, Qm;
      let {
        state: Xm,
        lobbyName: Om,
        listed: nm,
        isListed: gm,
        qP: Ym,
        hG: cm,
        statusOf: Km
      } = mm;
      const {
        t: em,
        selectedLanguage: Fm
      } = (0, ym.A)(), bm = (0, om.i)(), Vm = (0, Dm.k)("players"), Pm = null === Vm.localId ? null : null !== (xm = null === (Qm = Vm.byId[Vm.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, tm = (0, am.useMemo)((() => (0, im.h)(bm.friends, Om, Xm.here.map((mm => mm.name)))), [bm.friends, Om, Xm.here]), Jm = new Map(tm.map((mm => [mm.friend.name.toLowerCase(), mm]))), Zm = function(mm) {
        let {
          refused: xm,
          listed: Qm,
          here: am,
          friends: Xm,
          excluded: Om
        } = mm;
        const nm = zm(Om),
          gm = mm => mm.filter((mm => {
            const xm = mm.toLowerCase();
            return !nm.has(xm) && (nm.add(xm), !0)
          }));
        return {
          added: [],
          refused: gm(xm),
          listed: gm(Qm),
          suggested: gm([...am, ...Xm])
        }
      }({
        refused: Xm.refused.map((mm => mm.name)),
        listed: nm,
        here: Xm.here.map((mm => mm.name)),
        friends: tm.flatMap((mm => "here" === mm.place ? [] : [mm.friend.name])),
        excluded: [...null === Pm ? [] : [Pm], ...[...Xm.here, ...Xm.away].flatMap((mm => "none" === mm.role || (0, im.l)(nm, mm.name) ? [] : [mm.name]))]
      }), [Sm] = (0, am.useState)(Zm), [rm, dm] = (0, am.useState)([]), hm = function(mm, xm, Qm) {
        const am = zm(Qm),
          Xm = zm([...Qm, ...mm.refused, ...mm.listed, ...mm.suggested]),
          Om = Qm => [...mm[Qm].filter((mm => !am.has(mm.toLowerCase()))), ...xm[Qm].filter((mm => {
            const xm = mm.toLowerCase();
            return !Xm.has(xm) && (Xm.add(xm), !0)
          }))];
        return {
          added: [...Qm],
          refused: Om("refused"),
          listed: Om("listed"),
          suggested: Om("suggested")
        }
      }(Sm, Zm, rm), Um = (mm, xm) => {
        var Qm, am;
        const Om = mm.toLowerCase(),
          nm = Jm.get(Om),
          cm = Xm.here.find((mm => mm.name.toLowerCase() === Om)),
          ym = Xm.refused.find((mm => mm.name.toLowerCase() === Om)),
          bm = null !== (Qm = null === Km || void 0 === Km ? void 0 : Km(mm)) && void 0 !== Qm ? Qm : null;
        let Vm = null;
        bm ? Vm = (0, sm.jsx)(Gm, {
          status: bm
        }) : ym ? Vm = (0, Tm.g)(em, Fm.code, "lobbyManage:triedToJoinAgo", ym.at, Date.now()) : nm && cm ? Vm = em("lobbyManage:friendHere") : nm ? Vm = "online" === nm.place ? em("lobbyManage:friendOnline") : em("lobbyManage:friend") : cm && (Vm = em("lobbyManage:hereStatus"));
        let Dm = null !== (am = null === nm || void 0 === nm ? void 0 : nm.friend) && void 0 !== am ? am : (0, km.l)(mm, null);
        return !nm && null !== cm && void 0 !== cm && cm.id && (Dm = (0, Am.i)(cm.id, cm.name).playerSocialPreview), (0, sm.jsx)(jm.d, {
          playerSocialPreview: Dm,
          isFriend: void 0 !== nm,
          hideFriendBadge: !0,
          status: Vm,
          zIndex: xm,
          Py: {
            on: gm(mm),
            onChange: xm => {
              Ym(mm, xm)
            }
          }
        }, Om)
      }, Nm = [...hm.added, ...hm.refused];
      return (0, sm.jsxs)(Im.d, {
        className: "LobbyManageBox",
        children: [(0, sm.jsx)(um.f, {
          label: em("worldSocial:whitelist"),
          meta: nm.length
        }), (0, sm.jsx)(qm.c, {
          label: em("lobbyManage:add"),
          icon: "user-check",
          placeholder: em("socialBar:enterPlayerName"),
          onSubmit: async mm => {
            const xm = await cm(mm);
            return xm.ok && dm((xm => [mm, ...xm])), xm
          }
        }), Nm.length > 0 && (0, sm.jsx)("div", {
          className: "PlayerRows",
          children: Nm.map(((mm, xm) => Um(mm, Nm.length - xm)))
        }), (0, sm.jsx)(fm, {
          names: hm.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: em("lobbyManage:allOnWhitelist", {
            count: hm.listed.length
          }),
          renderRow: Um
        }), (0, sm.jsx)(fm, {
          names: hm.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: em("lobbyManage:allCount", {
            count: hm.suggested.length
          }),
          renderRow: Um
        })]
      })
    }

    function Cm(mm) {
      let {
        manage: xm,
        listing: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Om = (mm, Qm) => ((0, Xm.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: mm
      }), xm.send({
        type: "setListing",
        field: mm,
        value: Qm
      }, `listing:${mm}`)), nm = mm => {
        const Qm = xm.statusOf(`listing:${mm}`);
        return Qm && !Qm.ok && (0, sm.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, sm.jsx)(Gm, {
            status: Qm
          })
        })
      };
      return (0, sm.jsxs)(Im.d, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, sm.jsx)(um.f, {
          label: am("lobbyManage:inWorldsList")
        }), (0, sm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, sm.jsx)("div", {
            className: "SliderText",
            children: am("lobbyManage:description")
          }), (0, sm.jsx)(hm, {
            value: Qm.description,
            ariaLabel: am("lobbyManage:description"),
            wide: !0,
            onSave: mm => Om("description", mm)
          })]
        }), nm("description"), (0, sm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, sm.jsx)("div", {
            className: "SliderText",
            children: am("lobbyManage:emojis")
          }), (0, sm.jsx)(hm, {
            value: Qm.emojis,
            ariaLabel: am("lobbyManage:emojis"),
            onSave: mm => Om("emojis", mm)
          })]
        }), nm("emojis"), (0, sm.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, sm.jsx)("div", {
            className: "SliderText",
            children: am("lobbyManage:colour")
          }), (0, sm.jsx)(Rm, {
            value: Qm.colour,
            ariaLabel: am("lobbyManage:colour"),
            onSave: mm => {
              Om("colour", mm)
            }
          })]
        }), nm("colour")]
      })
    }

    function Rm(mm) {
      let {
        value: xm,
        ariaLabel: Qm,
        onSave: Xm
      } = mm;
      const Om = (0, am.useRef)(null),
        nm = (0, am.useRef)({
          value: xm,
          onSave: Xm
        });
      nm.current = {
        value: xm,
        onSave: Xm
      };
      const gm = (0, am.useRef)(null),
        Ym = (0, am.useRef)(!1),
        cm = mm => {
          Ym.current && mm.value !== nm.current.value && mm.value !== gm.current && (gm.current = mm.value, nm.current.onSave(mm.value))
        };
      return (0, am.useEffect)((() => {
        Om.current && document.activeElement !== Om.current && (Om.current.value = xm)
      }), [xm]), (0, am.useEffect)((() => {
        const mm = Om.current,
          xm = () => {
            cm(mm)
          };
        return mm.addEventListener("change", xm), () => {
          mm.removeEventListener("change", xm), cm(mm)
        }
      }), []), (0, sm.jsx)("input", {
        ref: Om,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: xm,
        "aria-label": Qm,
        onInput: () => {
          Ym.current = !0
        },
        onBlur: mm => {
          cm(mm.currentTarget)
        }
      })
    }

    function Hm(mm) {
      let {
        manage: xm
      } = mm;
      const {
        lobbyName: Qm,
        shownLobbyName: am
      } = (0, Dm.k)("connectedGame");
      return xm.state.you.canSetVisibility && null !== Qm ? (0, sm.jsx)(xx, {
        manage: xm,
        lobbyName: Qm,
        worldCode: null !== am && void 0 !== am ? am : Qm
      }, Qm) : (0, sm.jsx)(Qx, {
        manage: xm,
        lobbyName: null !== Qm && void 0 !== Qm ? Qm : ""
      })
    }

    function mx(mm) {
      return mm.map((mm => mm.toLowerCase())).sort().join(",")
    }

    function xx(mm) {
      var xm;
      let {
        manage: Qm,
        lobbyName: Om,
        worldCode: nm
      } = mm;
      const {
        t: gm
      } = (0, ym.A)(), {
        settings: Ym,
        loading: cm,
        change: Km,
        retry: em,
        refresh: Fm
      } = (0, pm.k)(Om), Vm = (0, om.i)(), {
        state: Dm
      } = Qm, tm = (0, am.useRef)(Ym);
      tm.current = Ym;
      const Jm = mx(null !== (xm = Dm.whitelist) && void 0 !== xm ? xm : []),
        Am = null !== Dm.whitelist;
      (0, am.useEffect)((() => {
        const mm = tm.current;
        null !== mm && (mm.visibility !== Dm.visibility || Am && mx(mm.whitelist) !== Jm) && Fm()
      }), [Dm.visibility, Jm, Am, Fm]);
      const Zm = async (mm, xm) => {
        let Qm = null;
        return await Km(mm, xm, {
          quiet: !0,
          onAnswer: mm => {
            Qm = mm
          }
        }), Qm
      }, km = (mm, xm) => {
        null !== xm && "error" in xm && Qm.showStatus(mm, {
          ok: !1,
          text: [gm(xm.error)]
        })
      }, Sm = async mm => {
        if (null === Ym || mm === Ym.visibility) return;
        (0, Xm.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: mm
        });
        const xm = "whitelist" === mm ? (0, im.e)((0, im.h)(Vm.friends, Om, Dm.here.map((mm => mm.name))), Wm.e.getRecentlyInvited(Om), Ym.whitelist) : [],
          Qm = await Zm({
            setVisibility: mm
          }, (xm => ({
            ...xm,
            visibility: mm
          })));
        km("mode", Qm), null === Qm || "error" in Qm || await (async mm => {
          for (const xm of (0, im.n)(mm, Bm.E))
            if (!await Km({
                whitelistAdd: xm
              }, (mm => (0, im.p)(mm, xm, !0)))) return !1;
          return !0
        })(xm)
      }, Tm = (0, am.useMemo)((() => {
        var mm;
        if (null === Ym) return [];
        const xm = null !== (mm = Dm.whitelist) && void 0 !== mm ? mm : [];
        return [...xm.filter((mm => (0, im.l)(Ym.whitelist, mm))), ...Ym.whitelist.filter((mm => !(0, im.l)(xm, mm)))]
      }), [Ym, Dm.whitelist]), rm = Qm.statusOf("mode");
      return (0, sm.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, sm.jsxs)(Im.d, {
          className: "LobbyManageBox",
          children: [(0, sm.jsx)(um.f, {
            label: gm("worldSocial:whoCanJoin")
          }), null === Ym && cm && (0, sm.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, sm.jsx)(bm.c, {})
          }), null === Ym && !cm && (0, sm.jsx)(Pm.g, {
            className: "SmallTextLight",
            onClick: em,
            children: gm("worldSocial:loadFailed")
          }), null !== Ym && (0, sm.jsx)(lm.e, {
            visibility: Ym.visibility,
            onPick: mm => {
              Sm(mm)
            }
          }), rm && (0, sm.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, sm.jsx)(Gm, {
              status: rm
            })
          }), null !== Ym && "private" !== Ym.visibility && (0, sm.jsx)(Mm.e, {
            worldCode: nm,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Ym || void 0 === Ym ? void 0 : Ym.visibility) && (0, sm.jsx)(Lm, {
          state: Dm,
          lobbyName: Om,
          listed: Tm,
          isListed: mm => (0, im.l)(Ym.whitelist, mm),
          qP: (mm, xm) => {
            (0, Xm.reportAnalyticsClick)(xm ? {
              id: "lobby_manage.whitelist_add",
              value: "Py"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Zm(xm ? {
              whitelistAdd: [mm]
            } : {
              whitelistRemove: mm
            }, (Qm => (0, im.p)(Qm, [mm], xm))).then((xm => {
              km(`whitelist:${mm.toLowerCase()}`, xm)
            }))
          },
          hG: async mm => {
            (0, Xm.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const xm = await Zm({
              whitelistAdd: [mm]
            }, (xm => (0, im.p)(xm, [mm], !0)));
            return null === xm ? {
              ok: !1,
              error: gm("worldSocial:changeFailed")
            } : "error" in xm ? {
              ok: !1,
              error: gm(xm.error)
            } : (0, im.l)(xm.notFound, mm) ? {
              ok: !1,
              error: gm("lobbyManage:noPlayerCalled", {
                playerName: mm
              })
            } : {
              ok: !0
            }
          },
          statusOf: mm => Qm.statusOf(`whitelist:${mm.toLowerCase()}`)
        }), "public" === (null === Ym || void 0 === Ym ? void 0 : Ym.visibility) && null !== Dm.listing && (0, sm.jsx)(Cm, {
          manage: Qm,
          listing: Dm.listing
        })]
      })
    }

    function Qx(mm) {
      var xm;
      let {
        manage: Qm,
        lobbyName: am
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), {
        state: nm
      } = Qm, gm = (0, Ym.c)(), cm = null !== (xm = nm.whitelist) && void 0 !== xm ? xm : [];
      return (0, sm.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, sm.jsxs)(Im.d, {
          className: "LobbyManageBox",
          children: [(0, sm.jsx)(um.f, {
            label: Om("worldSocial:whoCanJoin")
          }), (0, sm.jsx)("div", {
            className: "LobbyManageModeText",
            children: Om(`worldSocial:${nm.visibility}`)
          })]
        }), "whitelist" === nm.visibility && nm.you.canEditWhitelist && (0, sm.jsx)(Lm, {
          state: nm,
          lobbyName: am,
          listed: cm,
          isListed: mm => {
            var xm;
            return null !== (xm = gm.get(mm.toLowerCase())) && void 0 !== xm ? xm : (0, im.l)(cm, mm)
          },
          qP: (mm, xm) => {
            (0, Xm.reportAnalyticsClick)(xm ? {
              id: "lobby_manage.whitelist_add",
              value: "Py"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const am = mm.toLowerCase();
            gm.hold(am, xm, Qm.send(xm ? {
              type: "whitelistAdd",
              names: [mm]
            } : {
              type: "whitelistRemove",
              name: mm
            }, `whitelist:${am}`))
          },
          hG: async mm => {
            (0, Xm.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const xm = await Qm.send({
              type: "whitelistAdd",
              names: [mm]
            }, "whitelist-field");
            return xm.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, sm.jsx)(rm.b, {
                text: xm.message
              })
            }
          },
          statusOf: mm => Qm.statusOf(`whitelist:${mm.toLowerCase()}`)
        }), "public" === nm.visibility && null !== nm.listing && (0, sm.jsx)(Cm, {
          manage: Qm,
          listing: nm.listing
        })]
      })
    }
    var ax = Qm(11133),
      Xx = Qm(1809);
    const Ox = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const nx = (0, am.memo)((function(mm) {
      var xm;
      let {
        rule: Qm,
        value: am,
        status: Xm,
        pending: Om,
        hiddenNames: nm,
        vW: gm,
        onAction: Ym
      } = mm;
      const {
        t: cm
      } = (0, ym.A)(), Km = mm => gm(Qm, mm), em = (mm, xm) => {
        Ym(Qm, mm, xm)
      }, Fm = (0, Tm.e)(cm, Qm.label, nm), bm = Qm.info ? (0, Tm.e)(cm, Qm.info, nm) : void 0, Vm = Qm.placeholder ? (0, Tm.e)(cm, Qm.placeholder, nm) : void 0, Dm = (null !== (xm = Qm.options) && void 0 !== xm ? xm : []).map((mm => ({
        value: mm.value,
        label: (0, Tm.e)(cm, mm.label, nm)
      }))), um = Math.max(0, ...Dm.map((mm => function(mm) {
        let xm = 0;
        for (const Qm of mm) xm += Ox.test(Qm) ? 2 : 1;
        return xm
      }(mm.label)))), tm = Xm && (0, sm.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, sm.jsx)(Gm, {
          status: Xm
        })
      }), Jm = (0, sm.jsxs)("div", {
        className: "SliderText",
        children: [Fm, void 0 !== bm && (0, sm.jsx)(Xx.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: bm
        })]
      });
      return "toggle" === Qm.kind ? (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(ax.e, {
          label: Fm,
          checked: !0 === am,
          circleInfoText: bm,
          disabled: Om,
          onClick: Km
        }), tm]
      }) : "choice" === Qm.kind && Dm.length <= 3 ? (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(ax.g, {
          label: Fm,
          options: Dm,
          value: String(am),
          circleInfoText: bm,
          onChange: Km
        }), tm]
      }) : (0, sm.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [Jm, "choice" === Qm.kind && (0, sm.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": um
          },
          children: (0, sm.jsx)(Sm.c, {
            options: Dm,
            value: String(am),
            disabled: Om,
            revealOnOpen: !0,
            onChange: mm => {
              Km(mm.value)
            }
          })
        }), ("number" === Qm.kind || "text" === Qm.kind) && (0, sm.jsx)(hm, {
          value: null === am ? "" : String(am),
          placeholder: Vm,
          ariaLabel: Fm,
          onSave: mm => {
            const xm = mm.trim(),
              am = Number(xm);
            return Km("number" === Qm.kind && "" !== xm && Number.isFinite(am) ? am : xm)
          }
        }), "action" === Qm.kind && (0, sm.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Dm.length > 3 && (0, sm.jsx)(Sm.c, {
            options: Dm,
            value: {
              value: "",
              label: null !== Vm && void 0 !== Vm ? Vm : Fm
            },
            disabled: Om,
            revealOnOpen: !0,
            onChange: mm => {
              em(mm.value)
            }
          }), Dm.length > 0 && Dm.length <= 3 && Dm.map((mm => (0, sm.jsx)(Pm.g, {
            className: "SmallTextLight",
            disabled: Om,
            onClick: () => {
              em(mm.value)
            },
            children: mm.label
          }, mm.value))), 0 === Dm.length && (0, sm.jsx)(Pm.g, {
            className: "SmallTextLight",
            disabled: Om,
            onClick: () => {
              em()
            },
            children: null !== Vm && void 0 !== Vm ? Vm : Fm
          })]
        }), "names" === Qm.kind && (0, sm.jsx)(gx, {
          names: Array.isArray(am) ? am : [],
          pending: Om,
          onAction: em
        }), tm]
      })
    }));

    function gx(mm) {
      let {
        names: xm,
        pending: Qm,
        onAction: Xm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = (0, am.useRef)(null), [gm, Ym] = (0, am.useState)(""), cm = () => {
        const mm = gm.trim();
        "" !== mm && (Xm(mm, "add"), nm.current && (nm.current.value = ""), Ym(""))
      };
      return (0, sm.jsxs)("div", {
        className: "LobbyManageNames",
        children: [xm.map((mm => (0, sm.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, sm.jsx)("span", {
            className: "LobbyManageNameText",
            children: mm
          }), (0, sm.jsx)(Pm.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: Om("lobbyManage:removeName", {
              name: mm
            }),
            disabled: Qm,
            onClick: () => {
              Xm(mm, "remove")
            },
            children: (0, sm.jsx)(Fm.d, {
              name: "xmark"
            })
          })]
        }, mm))), (0, sm.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, sm.jsx)(dm.b, {
            domRef: nm,
            placeholderText: Om("lobbyManage:namePlaceholder"),
            ariaLabel: Om("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: mm => {
              Ym(mm)
            },
            onEnter: cm
          }), (0, sm.jsx)(Pm.g, {
            className: "SmallTextLight",
            disabled: Qm || "" === gm.trim(),
            onClick: cm,
            children: Om("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Yx = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function vx(mm, xm) {
      return Yx.map((Qm => {
        let {
          group: am,
          title: Xm
        } = Qm;
        const Om = mm.filter((mm => mm.group === am && void 0 === mm.parent)).map((Qm => {
          const am = !0 === xm(Qm) ? mm.filter((mm => mm.parent === Qm.key)) : [];
          return {
            rule: Qm,
            children: am
          }
        }));
        return {
          group: am,
          title: Xm,
          items: Om
        }
      }))
    }

    function cx(mm) {
      return mm.flatMap((mm => {
        let {
          items: xm
        } = mm;
        return xm.flatMap((mm => {
          let {
            rule: xm,
            children: Qm
          } = mm;
          return [xm, ...Qm]
        }))
      }))
    }

    function Kx(mm) {
      let {
        manage: xm,
        rowsShown: Qm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = (0, Dm.k)("hiddenPlayerNames"), {
        rules: gm
      } = xm.state, cm = (0, Ym.c)(), Km = mm => {
        const xm = cm.get(mm.key);
        return void 0 === xm ? mm.value : xm
      }, em = vx(gm, Km), [Fm] = (0, am.useState)((() => cx(em).map((mm => mm.key)))), bm = Qm === 1 / 0 ? null : new Set(Fm.slice(0, Qm)), Vm = mm => null === bm || bm.has(mm.key), {
        hold: Pm
      } = cm, tm = (0, am.useCallback)(((mm, Qm) => {
        (0, Xm.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: mm.key
        });
        const am = xm.send({
          type: "setRule",
          key: mm.key,
          value: Qm
        }, `rule:${mm.key}`);
        return Pm(mm.key, Qm, am), am
      }), [xm, Pm]), Jm = (0, am.useCallback)(((mm, Qm, am) => {
        (0, Xm.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: mm.key
        }), xm.send({
          type: "ruleAction",
          key: mm.key,
          ...void 0 === Qm ? {} : {
            arg: Qm
          },
          ...void 0 === am ? {} : {
            op: am
          }
        }, `rule:${mm.key}`, void 0 === am ? Om("lobbyManage:setJustNow") : void 0)
      }), [xm, Om]), Am = mm => {
        const Qm = `rule:${mm.key}`;
        return (0, sm.jsx)(nx, {
          rule: mm,
          value: Km(mm),
          status: xm.statusOf(Qm),
          pending: xm.isPending(Qm),
          hiddenNames: nm,
          vW: tm,
          onAction: Jm
        }, mm.key)
      };
      return (0, sm.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: em.map((mm => {
          let {
            group: xm,
            title: Qm,
            items: Xm
          } = mm;
          const nm = Xm.filter((mm => {
            let {
              rule: xm
            } = mm;
            return Vm(xm)
          }));
          return 0 === nm.length ? null : (0, sm.jsxs)(am.Fragment, {
            children: [(0, sm.jsx)(um.f, {
              label: Om(Qm)
            }), nm.map((mm => {
              let {
                rule: xm,
                children: Qm
              } = mm;
              return 0 === Qm.length ? Am(xm) : (0, sm.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Am(xm), Qm.filter(Vm).map(Am)]
              }, xm.key)
            }))]
          }, xm)
        }))
      })
    }
    var yx = Qm(39549),
      ex = Qm(39542);

    function Fx(mm) {
      let {
        sectionRef: xm,
        held: Qm,
        heading: am,
        children: Xm
      } = mm;
      return (0, sm.jsxs)("section", {
        ref: xm,
        className: "ScrollSection",
        "data-pad-initial-area": Qm || void 0,
        children: [am && (0, sm.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Qm || void 0,
          "data-pad-unavailable": Qm || void 0,
          children: (0, sm.jsx)(um.f, {
            label: am
          })
        }), Xm]
      })
    }
    var bx = Qm(44947);
    const Vx = {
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
      Dx = 5,
      ux = (0, am.memo)((function(mm) {
        let {
          page: xm,
          manage: Qm,
          leaderboard: Xm,
          focusRequest: Om,
          onFocused: nm,
          ruleRowsShown: gm
        } = mm;
        return "leaderboard" === xm ? (0, sm.jsx)(am.Suspense, {
          fallback: (0, sm.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, sm.jsx)(bm.c, {})
          }),
          children: Xm
        }) : "joining" === xm ? (0, sm.jsx)(Hm, {
          manage: Qm
        }) : "rules" === xm ? (0, sm.jsx)(Kx, {
          manage: Qm,
          rowsShown: gm
        }) : (0, sm.jsx)(Em, {
          manage: Qm,
          focusRequest: Om,
          onFocused: nm
        })
      }));

    function Px(mm) {
      let {
        page: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)(), am = Vx[xm];
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(Fm.d, {
          name: am.icon
        }), " ", Qm(am.title)]
      })
    }

    function tx(mm) {
      var xm;
      const {
        t: Qm
      } = (0, ym.A)(), {
        pages: Om,
        landing: nm
      } = mm, gm = (0, am.useRef)(null), Ym = (0, am.useRef)(null), cm = (0, am.useRef)(null), [Fm] = (0, am.useState)(null !== (xm = null === nm || void 0 === nm ? void 0 : nm.page) && void 0 !== xm ? xm : null), bm = null !== Fm && Om.includes(Fm) ? [Fm, ...Om.filter((mm => mm !== Fm))] : Om, [Dm] = (0, am.useState)((() => {
        const xm = cx(vx(mm.manage.state.rules, (mm => mm.value)));
        return Math.max(1, Math.ceil(xm.length / Dx))
      })), um = bm.flatMap((mm => "rules" === mm ? Array(Dm).fill(mm) : [mm])), Pm = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)(mm), Om = Qm >= xm;
        return Om && Qm !== 1 / 0 && Xm(1 / 0), (0, am.useLayoutEffect)((() => {
          if (Om) return;
          let mm = !0;
          return (0, Vm.c)().then((() => {
            mm && Xm((mm => mm + 1))
          })), () => {
            mm = !1
          }
        }), [Qm, Om]), Om ? 1 / 0 : Qm
      }(1, um.length), tm = um.slice(0, Pm), Jm = new Set(tm), Am = Pm < um.length, Zm = Am ? tm.filter((mm => "rules" === mm)).length * Dx : 1 / 0, km = (0, am.useRef)(mm.focusRequest);
      km.current = mm.focusRequest;
      const om = (0, bx.e)({
          pages: Om,
          bodyRef: gm,
          innerRef: Ym,
          tabsRef: cm,
          mountedCount: Pm,
          lastMounted: Am ? um[Pm - 1] : null,
          placeFocused: mm => {
            const xm = document.activeElement,
              Qm = km.current,
              am = null === Qm ? null : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(Qm.name)}"]`);
            return !!(xm instanceof HTMLElement && null !== am && void 0 !== am && am.contains(xm)) && (xm.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        Sm = mm => {
          (0, Xm.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: mm
          }), om.jumpTo(mm)
        };
      (0, am.useLayoutEffect)((() => {
        null !== nm && Om.includes(nm.page) && Sm(nm.page)
      }), [null === nm || void 0 === nm ? void 0 : nm.seq]);
      const {
        onFocused: Tm
      } = mm, {
        placeHeld: rm
      } = om, dm = (0, am.useCallback)((mm => {
        rm(), Tm(mm)
      }), [Tm]);
      return (0, sm.jsx)(ex.d, {
        children: (0, sm.jsxs)("div", {
          ref: gm,
          className: "LobbyManage",
          ...om.scrollerProps,
          children: [Om.length > 1 && (0, sm.jsx)(yx.d, {
            tabs: Om.map((mm => ({
              value: mm,
              icon: Vx[mm].icon,
              label: Qm(Vx[mm].title)
            }))),
            value: om.lit,
            ariaLabel: Qm("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Sm,
            rowRef: cm
          }), (0, sm.jsx)(em.c, {}), (0, sm.jsx)("div", {
            ref: Ym,
            className: Km()("ScrollSections", {
              Staging: Am
            }),
            children: Om.filter((mm => Jm.has(mm))).map((xm => (0, sm.jsx)(Fx, {
              sectionRef: om.sectionRef(xm),
              held: xm === om.held,
              heading: Om.length > 1 && (0, sm.jsx)(Px, {
                page: xm
              }),
              children: (0, sm.jsx)(ux, {
                page: xm,
                manage: mm.manage,
                leaderboard: mm.leaderboard,
                focusRequest: mm.focusRequest,
                onFocused: dm,
                ruleRowsShown: "rules" === xm ? Zm : 1 / 0
              })
            }, xm)))
          })]
        })
      })
    }

    function Jx(mm) {
      return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
        page: mm.page,
        seq: mm.seq
      }
    }

    function Ax(mm) {
      let {
        leaderboard: xm
      } = mm;
      const Qm = (0, Ym.b)(),
        cm = (0, gm.g)((0, Om.e)()),
        Km = (0, nm.k)(),
        [ym, em] = (0, am.useState)((() => Jx(Km))),
        [Fm, bm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        null === Km && (0, Xm.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, am.useEffect)((() => {
        null !== Km && (em((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Km.seq ? mm : Jx(Km))), void 0 !== Km.focusName && "players" === Km.page ? bm({
          name: Km.focusName,
          seq: Km.seq
        }) : (0, nm.i)(Km.seq))
      }), [null === Km || void 0 === Km ? void 0 : Km.seq]), null === Qm ? null : (0, sm.jsx)(tx, {
        pages: (0, gm.f)(Qm.state, cm),
        manage: Qm,
        leaderboard: xm,
        focusRequest: Fm,
        onFocused: nm.i,
        landing: ym
      })
    }
  },
  42713: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      h: () => Ym
    });
    var am = Qm(1969),
      Xm = Qm(2724),
      Om = Qm(2695);
    const nm = 1e4;
    let gm = 0;

    function Ym(mm) {
      const xm = ++gm;
      return new Promise((Qm => {
        const gm = xm => {
            Ym(), clearTimeout(cm), !1 === (null === xm || void 0 === xm ? void 0 : xm.ok) && (0, am.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: mm.type
            }), Qm(xm)
          },
          Ym = Xm.d.subscribe("lobbyManage", (mm => {
            const Qm = function(mm, xm) {
              var Qm;
              return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === xm))) && void 0 !== Qm ? Qm : null
            }(mm, xm);
            null !== Qm && gm(Qm)
          })),
          cm = setTimeout((() => {
            gm(null)
          }), nm);
        Om.gameBridge.send("lobbyManage", {
          ...mm,
          requestId: xm
        })
      }))
    }
    const cm = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Km {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym;
        this.onChange = mm, this.sendAction = xm, this.pending = new Map, this.statuses = new Map
      }
      send(mm, xm, Qm) {
        var am;
        return this.statuses.delete(xm), this.pending.set(xm, (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 0) + 1), this.sendAction(mm).then((mm => {
          var am;
          const Xm = null !== mm && void 0 !== mm ? mm : {
              requestId: -1,
              ok: !1,
              message: cm
            },
            Om = (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 1) - 1;
          Om > 0 ? this.pending.set(xm, Om) : this.pending.delete(xm);
          const nm = !Xm.ok || Xm.message.length > 0 ? Xm.message : null === Qm ? null : [Qm];
          return null !== nm && this.statuses.set(xm, {
            ok: Xm.ok,
            text: nm,
            until: Date.now() + 4e3
          }), this.onChange(), Xm
        }))
      }
      show(mm, xm) {
        this.statuses.set(mm, {
          ...xm,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(mm) {
        for (const [xm, Qm] of this.statuses) Qm.until <= mm && this.statuses.delete(xm)
      }
      nextDeadline() {
        let mm = null;
        for (const Qm of this.statuses.values()) {
          var xm;
          mm = Math.min(null !== (xm = mm) && void 0 !== xm ? xm : 1 / 0, Qm.until)
        }
        return mm
      }
      statusOf(mm, xm) {
        const Qm = this.statuses.get(mm);
        return !Qm || Qm.until <= xm ? null : {
          ok: Qm.ok,
          text: Qm.text
        }
      }
      isPending(mm) {
        return this.pending.has(mm)
      }
    }
  },
  43115: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => nm
    });
    var am = Qm(135),
      Xm = Qm(1469);

    function Om(mm, xm, Qm) {
      return xm.map((xm => {
        if ("string" === typeof xm) return xm;
        const am = "str" in xm ? xm.str : xm;
        return "string" === typeof am ? am : "entityName" in am ? am.entityName : "translationKey" in am ? mm(am.translationKey, (0, Xm.q)(am.params, Qm)) : ""
      })).join("")
    }

    function nm(mm, xm, Qm, Om, nm) {
      return nm - Om < 6e4 ? mm(`${Qm}JustNow`) : mm(Qm, {
        time: (0, am.K)((0, Xm.n)(xm, Qm), Om, nm)
      })
    }
  },
  42719: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => ym,
      i: () => Km,
      j: () => cm,
      l: () => nm,
      o: () => am,
      s: () => Om
    });
    const am = 2;

    function Xm(mm, xm, Qm) {
      const am = mm.filter((mm => mm.name !== xm)),
        Xm = am.filter((mm => "none" === mm.role)).sort(((mm, xm) => xm.at - mm.at)),
        Om = am.filter((mm => "none" !== mm.role)).sort(((mm, xm) => Qm.indexOf(mm.role) - Qm.indexOf(xm.role) || xm.at - mm.at));
      return [...mm.some((mm => mm.name === xm)) && null !== xm ? [xm] : [], ...[...Xm, ...Om].map((mm => mm.name))]
    }

    function Om(mm, xm) {
      const Qm = mm.banned.map((mm => mm.name)),
        am = new Set(Qm);
      return {
        here: Xm(mm.here, xm, mm.roles.map((mm => mm.role))),
        away: mm.away.filter((mm => !am.has(mm.name))).map((mm => mm.name)),
        banned: Qm
      }
    }

    function nm(mm, xm, Qm) {
      const am = new Set([...mm.here, ...mm.away, ...mm.banned]),
        Xm = Om(xm, Qm),
        nm = xm => {
          const Qm = Xm[xm].filter((mm => !am.has(mm)));
          for (const mm of Qm) am.add(mm);
          return [...mm[xm], ...Qm]
        };
      return {
        here: nm("here"),
        away: nm("away"),
        banned: nm("banned")
      }
    }

    function gm(mm, xm) {
      const Qm = mm.here.find((mm => mm.name === xm));
      if (Qm) return {
        section: "here",
        player: Qm
      };
      const am = mm.banned.find((mm => mm.name === xm));
      if (am) return {
        section: "banned",
        bannedAt: am.at
      };
      const Xm = mm.away.find((mm => mm.name === xm));
      return Xm ? {
        section: "away",
        player: Xm
      } : {
        section: "gone"
      }
    }
    const Ym = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function cm(mm) {
      const xm = mm.can.roles.filter((xm => "none" !== xm || "none" !== mm.role));
      return xm.some((xm => xm !== mm.role)) ? xm : []
    }

    function Km(mm, xm) {
      if ("banned" === mm.section) return {
        ...Ym,
        unban: !0
      };
      if ("gone" === mm.section) return Ym;
      const {
        player: Qm
      } = mm, am = "here" === mm.section, Xm = cm(Qm), Om = am && xm && null !== Qm.gamemode && Qm.can.gamemode;
      return {
        gamemode: Om,
        roles: Xm,
        fixedRole: 0 !== Xm.length || "none" === Qm.role && !Om ? null : Qm.role,
        kick: am && Qm.can.kick,
        ban: Qm.can.ban,
        unban: !1
      }
    }

    function ym(mm, xm) {
      return mm.here.filter((mm => mm.name !== xm && "none" === mm.role && mm.can.kick)).length
    }
  },
  42958: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(5067),
      Om = Qm(42713);

    function nm() {
      const mm = (0, Xm.j)("lobbyManage"),
        [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0),
        [nm] = (0, am.useState)((() => new Om.e(Qm)));
      return (0, am.useEffect)((() => {
        const mm = nm.nextDeadline();
        if (null === mm) return;
        const xm = setTimeout((() => {
          nm.expire(Date.now()), Qm()
        }), Math.max(0, mm - Date.now()));
        return () => {
          clearTimeout(xm)
        }
      })), (0, am.useMemo)((() => null === mm ? null : {
        state: mm,
        send: (mm, xm, am) => {
          const Xm = nm.send(mm, xm, null !== am && void 0 !== am ? am : null);
          return Qm(), Xm
        },
        statusOf: mm => nm.statusOf(mm, Date.now()),
        showStatus: (mm, xm) => {
          nm.show(mm, xm)
        },
        isPending: mm => nm.isPending(mm)
      }), [mm, xm, nm])
    }

    function gm() {
      const [mm, xm] = (0, am.useState)(new Map);
      return {
        get: xm => mm.get(xm),
        hold: (0, am.useCallback)(((mm, Qm, am) => {
          xm((xm => new Map(xm).set(mm, Qm))), am.then((() => {
            xm((xm => {
              const Qm = new Map(xm);
              return Qm.delete(mm), Qm
            }))
          }))
        }), [])
      }
    }
  },
  44947: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(54);

    function Xm(mm) {
      let {
        pages: xm,
        bodyRef: Qm,
        innerRef: Xm,
        tabsRef: Om,
        mountedCount: nm,
        lastMounted: gm,
        placeFocused: Ym
      } = mm;
      const cm = (0, am.useRef)(new Map),
        [Km, ym] = (0, am.useState)(null),
        em = (0, am.useRef)(Km),
        Fm = (0, am.useRef)(0),
        [bm, Vm] = (0, am.useState)(xm[0]),
        Dm = null !== Km && void 0 !== Km ? Km : xm.includes(bm) ? bm : xm[0],
        um = (0, am.useRef)(Ym);
      um.current = Ym;
      const Pm = mm => {
          em.current = mm, ym(mm)
        },
        tm = mm => {
          var xm;
          const am = Qm.current,
            Xm = cm.current.get(mm);
          void 0 !== Xm && (!0 !== (null === (xm = um.current) || void 0 === xm ? void 0 : xm.call(um, Xm)) && (null === Xm.previousElementSibling ? am.scrollTop = 0 : Xm.scrollIntoView({
            block: "start"
          })), Fm.current = am.scrollTop)
        },
        Jm = () => {
          null !== em.current && tm(em.current)
        },
        Am = () => {
          const mm = Qm.current,
            am = mm.getBoundingClientRect().top,
            Xm = xm.map((mm => {
              var xm, Qm;
              return (null !== (xm = null === (Qm = cm.current.get(mm)) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect().top) && void 0 !== xm ? xm : 1 / 0) - am
            })),
            Om = null === gm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
          Vm(xm[function(mm, xm) {
            if (xm) return mm.length - 1;
            const Qm = mm.findLastIndex((mm => mm <= 1));
            return Math.max(0, Qm)
          }(Xm, Om)])
        },
        Zm = () => {
          null !== em.current && (Pm(null), Am())
        };
      (0, am.useLayoutEffect)((() => {
        null === em.current || xm.includes(em.current) || Zm()
      })), (0, am.useLayoutEffect)((() => {
        const mm = em.current;
        null !== mm && (null === gm || xm.indexOf(gm) < xm.indexOf(mm)) && tm(mm)
      }), [nm]), (0, am.useEffect)((() => {
        const mm = new ResizeObserver(Jm);
        return mm.observe(Qm.current), mm.observe(Xm.current), () => {
          mm.disconnect()
        }
      }), []);
      const km = (0, am.useRef)(new Map);
      return {
        lit: Dm,
        held: Km,
        jumpTo: mm => {
          Pm(mm), tm(mm)
        },
        placeHeld: Jm,
        sectionRef: mm => {
          let xm = km.current.get(mm);
          return void 0 === xm && (xm = xm => {
            xm ? cm.current.set(mm, xm) : cm.current.delete(mm)
          }, km.current.set(mm, xm)), xm
        },
        scrollerProps: {
          onScroll: () => {
            null === em.current ? Am() : Math.abs(Qm.current.scrollTop - Fm.current) > 1 && Zm()
          },
          onClick: mm => {
            var xm;
            null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
          },
          onFocus: mm => {
            var xm;
            const Qm = null === em.current ? null : cm.current.get(em.current);
            !Qm || Qm.contains(mm.target) || null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
          }
        }
      }
    }
  },
  42870: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2307),
      gm = Qm(1934),
      Ym = Qm(1949),
      cm = Qm(1835),
      Km = Qm(1375);

    function ym(mm) {
      let {
        label: xm,
        icon: Qm,
        placeholder: Xm,
        onSubmit: ym
      } = mm;
      const em = (0, am.useRef)(null),
        [Fm, bm] = (0, am.useState)(""),
        [Vm, Dm] = (0, am.useState)("Enter"),
        [um, Pm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        if ("Success" !== Vm && "Error" !== Vm) return;
        const mm = setTimeout((() => {
          "Success" === Vm && em.current && (em.current.value = "", bm("")), Dm("Enter")
        }), "Success" === Vm ? 1e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Vm]);
      const tm = () => {
        const mm = Fm.trim();
        "" !== mm && "Enter" === Vm && (Dm("Loading"), ym(mm).then((mm => {
          em.current && ("error" in mm ? null === mm.error ? Dm("Enter") : (Pm(mm.error), Dm("Error")) : Dm("Success"))
        })))
      };
      return (0, Km.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: mm => {
          mm.target === em.current && "Escape" !== mm.key && mm.stopPropagation()
        },
        children: [(0, Km.jsxs)("div", {
          className: Om()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vm}`),
          children: ["Loading" === Vm && (0, Km.jsx)(Ym.c, {}), "Success" === Vm && (0, Km.jsx)(cm.d, {
            name: "check"
          }), "Error" === Vm && um]
        }), (0, Km.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Km.jsx)(nm.b, {
            className: "PlayerSearchInput",
            domRef: em,
            maxLength: 32,
            placeholderText: Xm,
            ariaLabel: Xm,
            stopPropagation: !1,
            onValueChange: mm => {
              bm(mm)
            },
            onEnter: tm
          }), (0, Km.jsxs)(gm.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Vm || "" === Fm.trim(),
            onClick: tm,
            children: [(0, Km.jsx)(cm.d, {
              name: Qm
            }), " ", xm]
          })]
        })]
      })
    }
  },
  42851: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(1375);
    const cm = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Km = ["unlisted", "public", "whitelist", "private"];

    function ym(mm) {
      let {
        visibility: xm,
        onPick: Qm
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)(), ym = (0, am.useRef)([]);
      return (0, Ym.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Xm("worldSocial:whoCanJoin"),
        children: Km.map(((mm, am) => {
          const nm = mm === xm;
          return (0, Ym.jsxs)("button", {
            ref: mm => {
              ym.current[am] = mm
            },
            type: "button",
            className: Om()("WorldSocialTile", {
              WorldSocialTileSelected: nm
            }),
            "aria-pressed": nm,
            tabIndex: nm ? 0 : -1,
            onKeyDown: mm => {
              ((mm, xm) => {
                const Qm = "ArrowRight" === mm.key || "ArrowDown" === mm.key ? 1 : "ArrowLeft" === mm.key || "ArrowUp" === mm.key ? -1 : 0;
                var am;
                0 !== Qm && (mm.preventDefault(), null === (am = ym.current[(xm + Qm + Km.length) % Km.length]) || void 0 === am || am.focus())
              })(mm, am)
            },
            onClick: () => {
              Qm(mm)
            },
            children: [(0, Ym.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Ym.jsx)(gm.d, {
                name: cm[mm]
              })
            }), (0, Ym.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Ym.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Xm(`worldSocial:${mm}`)
              }), (0, Ym.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Xm(`worldSocial:${mm}Description`)
              })]
            })]
          }, mm)
        }))
      })
    }
  },
  42863: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(1469),
      Xm = Qm(3999),
      Om = Qm(7469),
      nm = Qm(1375);

    function gm(mm) {
      let {
        Py: xm,
        children: Qm,
        ...gm
      } = mm;
      const {
        t: Ym
      } = (0, am.A)();
      return (0, nm.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          xm.onChange(!xm.on)
        },
        children: (0, nm.jsx)(Xm.f, {
          ...gm,
          opensProfileCard: !1,
          children: (0, nm.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: mm => {
              mm.stopPropagation()
            },
            children: [Qm, (0, nm.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, nm.jsx)(Om.c, {
                checked: xm.on,
                disabled: !1,
                ariaLabel: Ym("worldSocial:letJoin", {
                  playerName: gm.playerSocialPreview.name
                }),
                onChange: mm => {
                  xm.onChange(mm.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42842: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    var am = Qm(1469),
      Xm = Qm(5111),
      Om = Qm(7380),
      nm = Qm(39607),
      gm = Qm(39611),
      Ym = Qm(1934),
      cm = Qm(1835),
      Km = Qm(1375);

    function ym(mm) {
      let {
        worldCode: xm,
        message: Qm,
        discordInvite: ym,
        pending: em
      } = mm;
      const {
        t: Fm
      } = (0, am.A)(), bm = (0, Xm.e)(), Vm = (0, nm.e)(bm && null === Qm);
      return null !== Qm ? (0, Km.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, Km.jsx)(cm.d, {
          name: "lock"
        }), (0, Km.jsx)("span", {
          children: Qm
        })]
      }) : (0, Km.jsx)(gm.e, {
        kind: bm ? "link" : "code",
        text: bm ? Vm : xm,
        label: Fm(bm ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: em,
        extraButton: ym && (0, Km.jsxs)(Ym.f, {
          className: "InviteLinkRowCopy",
          disabled: em,
          onClick: Om.openDiscordInvite,
          children: [(0, Km.jsx)(cm.d, {
            name: "user-plus"
          }), " ", Fm("general:invite")]
        })
      })
    }
  },
  42859: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm,
      h: () => em,
      l: () => ym
    });
    var am = Qm(428),
      Xm = Qm(1469),
      Om = Qm(2177),
      nm = Qm(3999),
      gm = Qm(3392),
      Ym = Qm(1934),
      cm = Qm(42863),
      Km = Qm(1375);

    function ym(mm, xm) {
      var Qm;
      return {
        isError: !1,
        name: mm,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== xm && void 0 !== xm ? xm : {},
        nameColour: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.nameColour) && void 0 !== Qm ? Qm : am.b,
        location: {
          status: "offline"
        }
      }
    }

    function em(mm) {
      let {
        player: xm,
        isFriend: Qm = !1,
        status: am,
        showLocation: Ym = void 0 === am,
        Py: ym,
        onSendFriendRequest: em,
        actions: Fm,
        zIndex: bm
      } = mm;
      const {
        t: Vm
      } = (0, Xm.A)();
      let Dm = am;
      null !== ym && void 0 !== ym && ym.on && (Dm = (0, Km.jsxs)(Km.Fragment, {
        children: [null !== am && void 0 !== am ? am : (0, Km.jsx)(gm.c, {
          socialPreview: xm
        }), (0, Km.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Vm("worldSocial:canJoin")]
        })]
      }));
      const um = {
        playerSocialPreview: xm,
        isFriend: Qm,
        hideFriendBadge: !0,
        onFriendRemoved: Qm ? mm => {
          Om.d.removeFriendFromState(mm)
        } : void 0,
        status: Dm,
        showLocation: Ym,
        onSendFriendRequest: em,
        zIndex: bm
      };
      return ym ? (0, Km.jsx)(cm.d, {
        ...um,
        Py: ym,
        children: Fm
      }) : (0, Km.jsx)(nm.f, {
        ...um,
        opensProfileCard: !1,
        children: Fm || void 0
      })
    }

    function Fm(mm) {
      let {
        row: xm,
        Py: Qm,
        canInvite: am,
        pending: Om,
        invited: nm,
        onInvite: gm,
        zIndex: cm
      } = mm;
      const {
        t: ym
      } = (0, Xm.A)(), Fm = "online" === xm.place ? Ym.f : Ym.g;
      return (0, Km.jsx)(em, {
        player: xm.friend,
        isFriend: !0,
        status: "here" === xm.place ? ym("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Py: Qm,
        zIndex: cm,
        actions: am && (0, Km.jsx)(Fm, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Om || nm,
          onClick: gm,
          ariaLabel: `${ym("worldSocial:invite")} ${xm.friend.name}`,
          children: ym(nm ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42830: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      g: () => Ym,
      k: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(3216),
      Om = Qm(2724),
      nm = Qm(1397),
      gm = Qm(2196);

    function Ym(mm) {
      const xm = {
        lobbyName: mm,
        answer: null,
        response: Xm.b.getSocialSettings(mm)
      };
      return xm.response.then((mm => {
        xm.answer = mm
      })), xm
    }
    const cm = new Map;

    function Km(mm) {
      cm.set(mm.lobbyName, mm)
    }
    const ym = new Map;

    function em() {
      var mm, xm;
      return null !== (mm = null === (xm = nm.userContextManager.peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
    }

    function Fm(mm) {
      const [xm] = (0, am.useState)((() => function(mm) {
        var xm;
        const Qm = null !== (xm = cm.get(mm)) && void 0 !== xm ? xm : null;
        return null !== Qm && void 0 !== Qm && Qm.answer && "error" in Qm.answer ? null : Qm
      }(mm))), [Qm] = (0, am.useState)((() => function(mm, xm) {
        if (null !== xm && void 0 !== xm && xm.answer && "settings" in xm.answer) return {
          settings: xm.answer.settings,
          cached: !1
        };
        const Qm = function(mm) {
          var xm;
          if (!mm) return null;
          const Qm = "owner" === mm.you.role || "coOwner" === mm.you.role;
          return {
            visibility: mm.visibility,
            canManage: Qm,
            whitelist: Qm ? [...null !== (xm = mm.whitelist) && void 0 !== xm ? xm : []] : []
          }
        }(Om.d.get("lobbyManage"));
        if (Qm) return {
          settings: Qm,
          cached: !1
        };
        const am = ym.get(mm),
          Xm = em(),
          nm = am && null !== Xm && am.account === Xm && !am.settings.canManage ? am.settings : null;
        return {
          settings: nm,
          cached: null !== nm
        }
      }(mm, xm))), [nm, Ym] = (0, am.useState)(Qm.settings), [Km, Fm] = (0, am.useState)(null === Qm.settings || Qm.cached), [bm, Vm] = (0, am.useState)(!0), Dm = (0, am.useRef)(nm);
      Dm.current = nm;
      const um = (0, am.useRef)(Qm.cached),
        Pm = (0, am.useRef)(0),
        tm = (0, am.useRef)(0),
        Jm = (0, am.useRef)(!1),
        Am = (0, am.useRef)(!0),
        Zm = (0, am.useCallback)(((xm, Qm) => {
          um.current = !1, null !== Qm && Qm === em() && ym.set(mm, {
            account: Qm,
            settings: xm
          })
        }), [mm]),
        km = (0, am.useCallback)((async xm => {
          const Qm = ++Pm.current,
            am = em(),
            Om = await (null !== xm && void 0 !== xm ? xm : Xm.b.getSocialSettings(mm));
          Am.current && Qm === Pm.current && (Vm(!1), Fm(!1), "error" in Om ? um.current && (um.current = !1, ym.delete(mm), Dm.current = null, Ym(null)) : (Zm(Om.settings, am), Ym(Om.settings)))
        }), [mm, Zm]),
        om = (0, am.useCallback)((() => {
          Vm(!0), km()
        }), [km]),
        Sm = (0, am.useCallback)((() => {
          tm.current > 0 ? Jm.current = !0 : km()
        }), [km]);
      (0, am.useEffect)((() => (Am.current = !0, cm.delete(mm), Vm(!0), km(null === xm || void 0 === xm ? void 0 : xm.response), () => {
        Am.current = !1
      })), [km, mm, xm]);
      const Tm = mm => {
        Pm.current++, um.current = !1, Vm(!1), Fm(!1), Dm.current = mm, Ym(mm)
      };
      return {
        settings: nm,
        unconfirmed: Km,
        loading: bm,
        retry: om,
        refresh: Sm,
        change: async function(xm, Qm) {
          let {
            quiet: am = !1,
            onAnswer: Om
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const nm = Dm.current;
          if (null === nm) return !1;
          const Ym = em();
          Tm(Qm(nm)), tm.current > 0 && (Jm.current = !0), tm.current++;
          const cm = await Xm.b.setSocialSettings(mm, xm);
          tm.current--;
          const Km = !("error" in cm);
          if (!Am.current) return Km;
          if (null === Om || void 0 === Om || Om(cm), am);
          else if ("error" in cm) gm.i.showMessage({
            translationKey: cm.error
          });
          else
            for (const mm of cm.notFound) gm.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: mm
              }
            });
          if (tm.current > 0) return Km;
          const ym = Jm.current;
          return Jm.current = !1, !ym && "settings" in cm ? (Zm(cm.settings, Ym), Tm(cm.settings)) : (ym || Tm(nm), km()), Km
        }
      }
    }
  },
  42835: (mm, xm, Qm) => {
    function am(mm, xm) {
      const Qm = xm.toLowerCase();
      for (const am of mm)
        if (am.toLowerCase() === Qm) return !0;
      return !1
    }

    function Xm(mm, xm, Qm) {
      const Xm = [],
        Om = [],
        nm = [];
      for (const gm of mm) !gm.isError && gm.name && ("inGame" === gm.location.status && gm.location.inLobbyName === xm || am(Qm, gm.name) ? Om.push({
        friend: gm,
        place: "here"
      }) : "offline" === gm.location.status ? nm.push({
        friend: gm,
        place: "offline"
      }) : Xm.push({
        friend: gm,
        place: "online"
      }));
      return [...Xm, ...Om, ...nm]
    }

    function Om(mm, xm, Qm) {
      const Xm = [],
        Om = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
      for (const nm of [...Om, ...xm]) am(Xm, nm) || am(Qm, nm) || Xm.push(nm);
      return Xm
    }

    function nm(mm, xm) {
      return null === mm || void 0 === mm || !mm.canManage || am(mm.whitelist, xm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
    }

    function gm(mm) {
      if (null === mm) return !0;
      const {
        visibility: xm
      } = mm;
      return "public" === xm || "unlisted" === xm || "whitelist" === xm && mm.canManage
    }

    function Ym(mm, xm, Qm) {
      if (Qm) {
        const Qm = xm.filter((xm => !am(mm.whitelist, xm)));
        return {
          ...mm,
          whitelist: [...mm.whitelist, ...Qm]
        }
      }
      return {
        ...mm,
        whitelist: mm.whitelist.filter((mm => !am(xm, mm)))
      }
    }

    function cm(mm, xm) {
      const Qm = [];
      for (let am = 0; am < mm.length; am += xm) Qm.push(mm.slice(am, am + xm));
      return Qm
    }
    Qm.d(xm, {
      c: () => gm,
      e: () => Om,
      h: () => Xm,
      l: () => am,
      n: () => cm,
      o: () => nm,
      p: () => Ym
    })
  },
  43124: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    var am = Qm(54),
      Xm = Qm(5067);

    function Om() {
      const mm = (0, Xm.j)("lobbyLeaderboardInfo");
      return (0, am.useMemo)((() => function(mm) {
        if (null === mm) return null;
        const xm = Object.entries(mm),
          Qm = xm.filter((mm => {
            let [, xm] = mm;
            return void 0 !== xm
          }));
        if (Qm.length === xm.length) return mm;
        const am = Object.fromEntries(Qm),
          Xm = Object.keys(mm).filter((mm => !Object.hasOwn(am, mm)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Xm.join(", ")}`), am
      }(mm)), [mm])
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);