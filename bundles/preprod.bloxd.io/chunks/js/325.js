export const id = 325;
export const ids = [325];
export const modules = {
  44569: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      LobbyManageView: () => om
    });
    var Qk = Gk(68),
      hk = Gk(1935),
      ck = Gk(42731),
      xk = Gk(4275),
      Hk = Gk(4283),
      Jk = Gk(42559),
      dk = Gk(1291),
      Zk = Gk.n(dk),
      jk = Gk(1424),
      Mk = Gk(39175),
      nk = Gk(1807),
      ek = Gk(1922),
      Xk = Gk(1114);
    var Uk = Gk(2629),
      gk = Gk(5560),
      lk = Gk(1913),
      pk = Gk(42175),
      qk = Gk(5426),
      Ck = Gk(5566),
      Rk = Gk(2620),
      Pk = Gk(42439),
      Lk = Gk(2122),
      ik = Gk(5296),
      Ik = Gk(42725),
      Tk = Gk(2548),
      vk = Gk(2214),
      Sk = Gk(1322);

    function uk(kk) {
      let {
        status: mk
      } = kk;
      return (0, Sk.jsx)("span", {
        className: Zk()("LobbyManageStatus", {
          LobbyManageStatusRefused: !mk.ok
        }),
        children: (0, Sk.jsx)(Tk.d, {
          text: mk.text
        })
      })
    }

    function Dk(kk) {
      let {
        names: mk,
        cap: Gk,
        filterFrom: hk,
        moreLabel: ck,
        reveal: xk = null,
        renderRow: Hk
      } = kk;
      const {
        t: Jk
      } = (0, jk.F)(), [dk, Zk] = (0, Qk.useState)(!1), [Mk, ek] = (0, Qk.useState)(""), Xk = dk || null !== xk && mk.indexOf(xk) >= Gk, Uk = (Xk || mk.length <= Gk) && null !== hk && mk.length > hk, lk = Mk.trim().toLowerCase();
      let pk = Xk ? mk : mk.slice(0, Gk);
      return Uk && "" !== lk && (pk = pk.filter((kk => kk.toLowerCase().includes(lk)))), (0, Sk.jsxs)(Sk.Fragment, {
        children: [Uk && (0, Sk.jsx)(vk.d, {
          className: "LobbyManageFilter",
          placeholderText: Jk("lobbyManage:findName"),
          ariaLabel: Jk("lobbyManage:findName"),
          onValueChange: kk => {
            ek(kk)
          }
        }), pk.length > 0 && (0, Sk.jsx)("div", {
          className: "PlayerRows",
          children: pk.map(((kk, mk) => Hk(kk, pk.length - mk)))
        }), !Xk && mk.length > Gk && (0, Sk.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Sk.jsx)(gk.e, {
            label: (0, Sk.jsxs)(Sk.Fragment, {
              children: [ck, " ", (0, Sk.jsx)(nk.c, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              Zk(!0)
            }
          })
        })]
      })
    }

    function ak(kk) {
      let {
        value: mk,
        placeholder: Gk,
        ariaLabel: hk,
        maxLength: ck,
        wide: xk = !1,
        onSave: Hk
      } = kk;
      const Jk = (0, Qk.useRef)(null),
        [dk, jk] = (0, Qk.useState)(0),
        Mk = (0, Qk.useRef)(!0),
        nk = (0, Qk.useRef)(null),
        ek = (0, Qk.useRef)({
          value: mk,
          onSave: Hk
        });
      ek.current = {
        value: mk,
        onSave: Hk
      };
      const Xk = () => {
        const kk = nk.current;
        nk.current = null, null !== kk && kk !== ek.current.value && ek.current.onSave(kk).then((() => {
          Mk.current && jk((kk => kk + 1))
        }))
      };
      return (0, Qk.useEffect)((() => {
        null === nk.current && Jk.current && (Jk.current.value = mk)
      }), [mk, dk]), (0, Qk.useEffect)((() => () => {
        Mk.current = !1, Xk()
      }), []), (0, Sk.jsx)("div", {
        className: Zk()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: xk
        }),
        onBlur: Xk,
        children: (0, Sk.jsx)(vk.d, {
          domRef: Jk,
          defaultValue: mk,
          placeholderText: Gk,
          ariaLabel: hk,
          maxLength: ck,
          onValueChange: kk => {
            nk.current = kk
          },
          onEnter: Xk
        })
      })
    }
    const wk = ["mod", "coOwner"],
      Ek = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Yk(kk) {
      var mk, Gk, ck, xk;
      let {
        name: Hk,
        place: dk,
        openedIn: Zk,
        isYou: Mk,
        manage: ek,
        hiddenNames: Xk,
        zIndex: Uk
      } = kk;
      const {
        t: gk,
        selectedLanguage: Tk
      } = (0, jk.F)(), [vk, Dk] = (0, Qk.useState)(null), {
        state: ak
      } = ek, Yk = `player:${Hk}`, Ok = (0, pk.g)(dk, null !== ak.gamemodes), Kk = ek.statusOf(Yk), bk = ek.isPending(Yk), tk = (0, Jk.e)(), Bk = Date.now(), Nk = kk => {
        var mk, Gk;
        return null !== (mk = null === (Gk = (kk => ak.roles.find((mk => mk.role === kk)))(kk)) || void 0 === Gk ? void 0 : Gk.label) && void 0 !== mk ? mk : kk
      }, Wk = kk => {
        const mk = Ek[kk];
        return void 0 === mk ? void 0 : gk(mk)
      }, Vk = "here" === dk.section || "away" === dk.section ? dk.player : null, zk = null !== (mk = tk.get("role")) && void 0 !== mk ? mk : null === Vk || void 0 === Vk ? void 0 : Vk.role, Ak = "here" === dk.section ? dk.player.id : null, yk = (0, Rk.e)(Hk), Fk = null === Ak ? null !== (Gk = (0, Ck.e)(Hk)) && void 0 !== Gk ? Gk : (0, Pk.m)(Hk, null) : (0, Ck.m)(Ak, Hk).playerSocialPreview, fk = function() {
        ek.send(...arguments)
      }, rk = (kk, mk) => {
        tk.hold("role", kk, ek.send({
          type: "setRole",
          name: Hk,
          role: kk
        }, Yk, mk))
      };
      let sk = null;
      if ("ban" === (null === vk || void 0 === vk ? void 0 : vk.kind)) sk = gk("lobbyManageEntry:banConfirm", {
        playerName: Hk
      });
      else if ("role" === (null === vk || void 0 === vk ? void 0 : vk.kind)) {
        var km;
        sk = `${gk("lobbyManage:roleConfirm",{playerName:Hk,role:Nk(vk.role)})} ${null!==(km=Wk(vk.role))&&void 0!==km?km:""}`
      } else if (Kk) sk = (0, Sk.jsx)(uk, {
        status: Kk
      });
      else if (Mk) sk = gk("lobbyManage:you");
      else if ("here" === dk.section) "none" === dk.player.role && Bk - dk.player.at < 6e5 && (sk = (0, Ik.g)(gk, Tk.code, "lobbyManage:joinedAgo", dk.player.at, Bk));
      else if ("away" === dk.section) {
        if (dk.player.at > 0) {
          const kk = "kicked" === dk.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          sk = (0, Ik.g)(gk, Tk.code, kk, dk.player.at, Bk)
        }
      } else "banned" === dk.section ? null !== dk.bannedAt && (sk = (0, Ik.g)(gk, Tk.code, "lobbyManage:bannedAgo", dk.bannedAt, Bk)) : "banned" === Zk && (sk = gk("lobbyManageEntry:unbanned"));
      return (0, Sk.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": Hk,
        children: (0, Sk.jsxs)(qk.g, {
          playerSocialPreview: Fk,
          isFriend: yk,
          onFriendRemoved: kk => {
            Lk.d.removeFriendFromState(kk)
          },
          status: sk,
          opensProfileCard: !Mk && (0, Ck.p)(!0, Hk, Xk),
          zIndex: Uk,
          children: [null !== vk && (0, Sk.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === vk.kind && (0, Sk.jsxs)(lk.S, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Dk(null), fk({
                  type: "ban",
                  name: Hk
                }, Yk)
              },
              children: [(0, Sk.jsx)(nk.c, {
                name: "gavel"
              }), (0, Sk.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: gk("lobbyManageEntry:ban")
              })]
            }), "role" === vk.kind && (0, Sk.jsx)(lk.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: vk.role
              },
              onClick: () => {
                Dk(null), rk(vk.role)
              },
              children: gk("lobbyManage:makeRole", {
                role: Nk(vk.role)
              })
            }), (0, Sk.jsx)(lk.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Dk(null)
              },
              children: gk("general:cancel")
            })]
          }), null === vk && (0, Sk.jsxs)(Sk.Fragment, {
            children: [(0, Sk.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [Ok.gamemode && null !== Vk && (0, Sk.jsx)(ik.b, {
                options: (null !== (ck = ak.gamemodes) && void 0 !== ck ? ck : []).map((kk => ({
                  value: kk.value,
                  label: (0, Ik.e)(gk, kk.label, Xk)
                }))),
                value: null !== (xk = tk.get("gamemode")) && void 0 !== xk ? xk : Vk.gamemode,
                disabled: bk,
                revealOnOpen: !0,
                onChange: kk => {
                  (0, hk.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: kk.value
                  }), tk.hold("gamemode", kk.value, ek.send({
                    type: "setGamemode",
                    name: Hk,
                    gamemode: kk.value
                  }, Yk))
                }
              }), Ok.roles.length > 0 && null !== Vk && (0, Sk.jsx)(ik.b, {
                options: [...ak.roles].reverse().filter((kk => Ok.roles.includes(kk.role))).map((kk => ({
                  value: kk.role,
                  label: kk.label
                }))),
                value: "none" === zk ? void 0 : zk,
                placeholder: gk("lobbyManageEntry:giveRole"),
                disabled: bk,
                revealOnOpen: !0,
                onChange: kk => {
                  var mk;
                  (mk = kk.value) !== (null === Vk || void 0 === Vk ? void 0 : Vk.role) && (wk.includes(mk) ? Dk({
                    kind: "role",
                    role: mk
                  }) : ((0, hk.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: mk
                  }), rk(mk, Wk(mk))))
                }
              }), null !== Ok.fixedRole && (0, Sk.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: Nk(Ok.fixedRole)
              })]
            }), (0, Sk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [Ok.kick && (0, Sk.jsxs)(lk.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gk("lobbyManageEntry:kick")} ${Hk}`,
                disabled: bk,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  fk({
                    type: "kick",
                    name: Hk
                  }, Yk)
                },
                children: [(0, Sk.jsx)(nk.c, {
                  name: "person-falling-burst"
                }), (0, Sk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gk("lobbyManageEntry:kick")
                })]
              }), Ok.ban && (0, Sk.jsxs)(lk.V, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${gk("lobbyManageEntry:ban")} ${Hk}`,
                disabled: bk,
                padDestructive: !0,
                onClick: () => {
                  Dk({
                    kind: "ban"
                  })
                },
                children: [(0, Sk.jsx)(nk.c, {
                  name: "gavel"
                }), (0, Sk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gk("lobbyManageEntry:ban")
                })]
              }), Ok.unban && (0, Sk.jsxs)(lk.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${gk("lobbyManageEntry:unban")} ${Hk}`,
                disabled: bk,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  fk({
                    type: "unban",
                    name: Hk
                  }, Yk)
                },
                children: [(0, Sk.jsx)(nk.c, {
                  name: "user-unlock"
                }), (0, Sk.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: gk("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var Ok = Gk(5678);

    function Kk(kk) {
      var mk, Gk, hk, ck;
      let {
        manage: xk,
        focusRequest: Hk,
        onFocused: Jk
      } = kk;
      const {
        t: dk
      } = (0, jk.F)(), Zk = (0, Uk.l)("players"), Mk = (0, Uk.l)("hiddenPlayerNames"), ek = (0, Qk.useRef)(null), {
        state: Xk
      } = xk, qk = null === Zk.localId ? null : null !== (mk = null === (Gk = Zk.byId[Zk.localId]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : null, [Ck] = (0, Qk.useState)((() => (0, pk.n)(Xk, qk))), Rk = (0, pk.i)(Ck, Xk, qk), [Pk, Lk] = (0, Qk.useState)(!1), ik = (0, pk.f)(Xk, qk), Ik = xk.statusOf("kickAll");
      (0, Qk.useEffect)((() => {
        var kk, mk;
        if (null === Hk) return;
        const Gk = null === (kk = ek.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(Hk.name)}"]`);
        null === Gk || void 0 === Gk || Gk.scrollIntoView({
          block: "center"
        }), null === Gk || void 0 === Gk || null === (mk = Gk.querySelector(".ProfilePreview")) || void 0 === mk || mk.focus({
          preventScroll: !0
        }), Jk(Hk.seq)
      }), [null === Hk || void 0 === Hk ? void 0 : Hk.seq]);
      const Tk = kk => (mk, Gk) => (0, Sk.jsx)(Yk, {
        name: mk,
        place: (0, pk.d)(Xk, mk),
        openedIn: kk,
        isYou: mk === qk,
        manage: xk,
        hiddenNames: Mk,
        zIndex: Gk
      }, mk);
      return (0, Sk.jsxs)("div", {
        ref: ek,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Rk.here.length > 0 && (0, Sk.jsxs)(Ok.d, {
          className: "LobbyManageBox",
          children: [(0, Sk.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Sk.jsx)(gk.e, {
              label: dk("lobbyManage:here"),
              meta: Xk.here.length
            }), ik >= pk.j && !Pk && (0, Sk.jsxs)(lk.V, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: xk.isPending("kickAll"),
              onClick: () => {
                Lk(!0)
              },
              children: [(0, Sk.jsx)(nk.c, {
                name: "person-falling-burst"
              }), " ", dk("lobbyManage:kickAll")]
            })]
          }), Pk && ik >= pk.j && (0, Sk.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Sk.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: dk("lobbyManage:kickAllConfirm", {
                count: ik
              })
            }), (0, Sk.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Sk.jsx)(lk.S, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Lk(!1), xk.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: dk("lobbyManage:kickAll")
              }), (0, Sk.jsx)(lk.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Lk(!1)
                },
                children: dk("general:cancel")
              })]
            })]
          }), Ik && (0, Sk.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Sk.jsx)(uk, {
              status: Ik
            })
          }), (0, Sk.jsx)(Dk, {
            names: Rk.here,
            cap: Rk.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: Tk("here")
          })]
        }), Rk.away.length > 0 && (0, Sk.jsxs)(Ok.d, {
          className: "LobbyManageBox",
          children: [(0, Sk.jsx)(gk.e, {
            label: dk("lobbyManage:notHere"),
            meta: Rk.away.length
          }), (0, Sk.jsx)(Dk, {
            names: Rk.away,
            cap: 5,
            filterFrom: null,
            moreLabel: dk("lobbyManage:allCount", {
              count: Rk.away.length
            }),
            reveal: null !== (hk = null === Hk || void 0 === Hk ? void 0 : Hk.name) && void 0 !== hk ? hk : null,
            renderRow: Tk("away")
          })]
        }), Rk.banned.length > 0 && (0, Sk.jsxs)(Ok.d, {
          className: "LobbyManageBox",
          children: [(0, Sk.jsx)(gk.e, {
            label: dk("lobbyManage:banned"),
            meta: Rk.banned.length
          }), (0, Sk.jsx)(Dk, {
            names: Rk.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: dk("lobbyManage:allCount", {
              count: Rk.banned.length
            }),
            reveal: null !== (ck = null === Hk || void 0 === Hk ? void 0 : Hk.name) && void 0 !== ck ? ck : null,
            renderRow: Tk("banned")
          })]
        })]
      })
    }
    var bk = Gk(7066),
      tk = Gk(42411),
      Bk = Gk(42433),
      Nk = Gk(42424),
      Wk = Gk(42420),
      Vk = Gk(3059),
      zk = Gk(42445),
      Ak = Gk(42451);

    function yk(kk) {
      const mk = new Set;
      for (const Gk of kk) mk.add(Gk.toLowerCase());
      return mk
    }

    function Fk(kk) {
      var mk, Gk;
      let {
        state: hk,
        lobbyName: ck,
        listed: xk,
        isListed: Hk,
        pC: Jk,
        rD: dk,
        statusOf: Zk
      } = kk;
      const {
        t: Mk,
        selectedLanguage: nk
      } = (0, jk.F)(), ek = (0, Lk.k)(), Xk = (0, Uk.l)("players"), lk = null === Xk.localId ? null : null !== (mk = null === (Gk = Xk.byId[Xk.localId]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : null, pk = (0, Qk.useMemo)((() => (0, Wk.k)(ek.friends, ck, hk.here.map((kk => kk.name)))), [ek.friends, ck, hk.here]), qk = new Map(pk.map((kk => [kk.friend.name.toLowerCase(), kk]))), Rk = function(kk) {
        let {
          refused: mk,
          listed: Gk,
          here: Qk,
          friends: hk,
          excluded: ck
        } = kk;
        const xk = yk(ck),
          Hk = kk => kk.filter((kk => {
            const mk = kk.toLowerCase();
            return !xk.has(mk) && (xk.add(mk), !0)
          }));
        return {
          added: [],
          refused: Hk(mk),
          listed: Hk(Gk),
          suggested: Hk([...Qk, ...hk])
        }
      }({
        refused: hk.refused.map((kk => kk.name)),
        listed: xk,
        here: hk.here.map((kk => kk.name)),
        friends: pk.flatMap((kk => "here" === kk.place ? [] : [kk.friend.name])),
        excluded: [...null === lk ? [] : [lk], ...[...hk.here, ...hk.away].flatMap((kk => "none" === kk.role || (0, Wk.o)(xk, kk.name) ? [] : [kk.name]))]
      }), [ik] = (0, Qk.useState)(Rk), [Tk, vk] = (0, Qk.useState)([]), ak = function(kk, mk, Gk) {
        const Qk = yk(Gk),
          hk = yk([...Gk, ...kk.refused, ...kk.listed, ...kk.suggested]),
          ck = Gk => [...kk[Gk].filter((kk => !Qk.has(kk.toLowerCase()))), ...mk[Gk].filter((kk => {
            const mk = kk.toLowerCase();
            return !hk.has(mk) && (hk.add(mk), !0)
          }))];
        return {
          added: [...Gk],
          refused: ck("refused"),
          listed: ck("listed"),
          suggested: ck("suggested")
        }
      }(ik, Rk, Tk), wk = (kk, mk) => {
        var Gk, Qk;
        const ck = kk.toLowerCase(),
          xk = qk.get(ck),
          dk = hk.here.find((kk => kk.name.toLowerCase() === ck)),
          jk = hk.refused.find((kk => kk.name.toLowerCase() === ck)),
          ek = null !== (Gk = null === Zk || void 0 === Zk ? void 0 : Zk(kk)) && void 0 !== Gk ? Gk : null;
        let Xk = null;
        ek ? Xk = (0, Sk.jsx)(uk, {
          status: ek
        }) : jk ? Xk = (0, Ik.g)(Mk, nk.code, "lobbyManage:triedToJoinAgo", jk.at, Date.now()) : xk && dk ? Xk = Mk("lobbyManage:friendHere") : xk ? Xk = "online" === xk.place ? Mk("lobbyManage:friendOnline") : Mk("lobbyManage:friend") : dk && (Xk = Mk("lobbyManage:hereStatus"));
        let Uk = null !== (Qk = null === xk || void 0 === xk ? void 0 : xk.friend) && void 0 !== Qk ? Qk : (0, Pk.m)(kk, null);
        return !xk && null !== dk && void 0 !== dk && dk.id && (Uk = (0, Ck.m)(dk.id, dk.name).playerSocialPreview), (0, Sk.jsx)(zk.d, {
          playerSocialPreview: Uk,
          isFriend: void 0 !== xk,
          hideFriendBadge: !0,
          status: Xk,
          zIndex: mk,
          kM: {
            on: Hk(kk),
            onChange: mk => {
              Jk(kk, mk)
            }
          }
        }, ck)
      }, Ek = [...ak.added, ...ak.refused];
      return (0, Sk.jsxs)(Ok.d, {
        className: "LobbyManageBox",
        children: [(0, Sk.jsx)(gk.e, {
          label: Mk("worldSocial:whitelist"),
          meta: xk.length
        }), (0, Sk.jsx)(Ak.e, {
          label: Mk("lobbyManage:add"),
          icon: "user-check",
          placeholder: Mk("socialBar:enterPlayerName"),
          onSubmit: async kk => {
            const mk = await dk(kk);
            return mk.ok && vk((mk => [kk, ...mk])), mk
          }
        }), Ek.length > 0 && (0, Sk.jsx)("div", {
          className: "PlayerRows",
          children: Ek.map(((kk, mk) => wk(kk, Ek.length - mk)))
        }), (0, Sk.jsx)(Dk, {
          names: ak.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Mk("lobbyManage:allOnWhitelist", {
            count: ak.listed.length
          }),
          renderRow: wk
        }), (0, Sk.jsx)(Dk, {
          names: ak.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Mk("lobbyManage:allCount", {
            count: ak.suggested.length
          }),
          renderRow: wk
        })]
      })
    }

    function fk(kk) {
      let {
        manage: mk,
        listing: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), ck = (kk, Gk) => ((0, hk.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: kk
      }), mk.send({
        type: "setListing",
        field: kk,
        value: Gk
      }, `listing:${kk}`)), xk = kk => {
        const Gk = mk.statusOf(`listing:${kk}`);
        return Gk && !Gk.ok && (0, Sk.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Sk.jsx)(uk, {
            status: Gk
          })
        })
      };
      return (0, Sk.jsxs)(Ok.d, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Sk.jsx)(gk.e, {
          label: Qk("lobbyManage:inWorldsList")
        }), (0, Sk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Sk.jsx)("div", {
            className: "SliderText",
            children: Qk("lobbyManage:description")
          }), (0, Sk.jsx)(ak, {
            value: Gk.description,
            ariaLabel: Qk("lobbyManage:description"),
            wide: !0,
            onSave: kk => ck("description", kk)
          })]
        }), xk("description"), (0, Sk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Sk.jsx)("div", {
            className: "SliderText",
            children: Qk("lobbyManage:emojis")
          }), (0, Sk.jsx)(ak, {
            value: Gk.emojis,
            ariaLabel: Qk("lobbyManage:emojis"),
            onSave: kk => ck("emojis", kk)
          })]
        }), xk("emojis"), (0, Sk.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Sk.jsx)("div", {
            className: "SliderText",
            children: Qk("lobbyManage:colour")
          }), (0, Sk.jsx)(rk, {
            value: Gk.colour,
            ariaLabel: Qk("lobbyManage:colour"),
            onSave: kk => {
              ck("colour", kk)
            }
          })]
        }), xk("colour")]
      })
    }

    function rk(kk) {
      let {
        value: mk,
        ariaLabel: Gk,
        onSave: hk
      } = kk;
      const ck = (0, Qk.useRef)(null),
        xk = (0, Qk.useRef)({
          value: mk,
          onSave: hk
        });
      xk.current = {
        value: mk,
        onSave: hk
      };
      const Hk = (0, Qk.useRef)(null),
        Jk = (0, Qk.useRef)(!1),
        dk = kk => {
          Jk.current && kk.value !== xk.current.value && kk.value !== Hk.current && (Hk.current = kk.value, xk.current.onSave(kk.value))
        };
      return (0, Qk.useEffect)((() => {
        ck.current && document.activeElement !== ck.current && (ck.current.value = mk)
      }), [mk]), (0, Qk.useEffect)((() => {
        const kk = ck.current,
          mk = () => {
            dk(kk)
          };
        return kk.addEventListener("change", mk), () => {
          kk.removeEventListener("change", mk), dk(kk)
        }
      }), []), (0, Sk.jsx)("input", {
        ref: ck,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: mk,
        "aria-label": Gk,
        onInput: () => {
          Jk.current = !0
        },
        onBlur: kk => {
          dk(kk.currentTarget)
        }
      })
    }

    function sk(kk) {
      let {
        manage: mk
      } = kk;
      const {
        lobbyName: Gk,
        shownLobbyName: Qk
      } = (0, Uk.l)("connectedGame");
      return mk.state.you.canSetVisibility && null !== Gk ? (0, Sk.jsx)(mm, {
        manage: mk,
        lobbyName: Gk,
        worldCode: null !== Qk && void 0 !== Qk ? Qk : Gk
      }, Gk) : (0, Sk.jsx)(Gm, {
        manage: mk,
        lobbyName: null !== Gk && void 0 !== Gk ? Gk : ""
      })
    }

    function km(kk) {
      return kk.map((kk => kk.toLowerCase())).sort().join(",")
    }

    function mm(kk) {
      var mk;
      let {
        manage: Gk,
        lobbyName: ck,
        worldCode: xk
      } = kk;
      const {
        t: Hk
      } = (0, jk.F)(), {
        settings: Jk,
        loading: dk,
        change: Zk,
        retry: Mk,
        refresh: nk
      } = (0, tk.j)(ck), Xk = (0, Lk.k)(), {
        state: Uk
      } = Gk, pk = (0, Qk.useRef)(Jk);
      pk.current = Jk;
      const qk = km(null !== (mk = Uk.whitelist) && void 0 !== mk ? mk : []),
        Ck = null !== Uk.whitelist;
      (0, Qk.useEffect)((() => {
        const kk = pk.current;
        null !== kk && (kk.visibility !== Uk.visibility || Ck && km(kk.whitelist) !== qk) && nk()
      }), [Uk.visibility, qk, Ck, nk]);
      const Rk = async (kk, mk) => {
        let Gk = null;
        return await Zk(kk, mk, {
          quiet: !0,
          onAnswer: kk => {
            Gk = kk
          }
        }), Gk
      }, Pk = (kk, mk) => {
        null !== mk && "error" in mk && Gk.showStatus(kk, {
          ok: !1,
          text: [Hk(mk.error)]
        })
      }, ik = async kk => {
        if (null === Jk || kk === Jk.visibility) return;
        (0, hk.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: kk
        });
        const mk = "whitelist" === kk ? (0, Wk.g)((0, Wk.k)(Xk.friends, ck, Uk.here.map((kk => kk.name))), Vk.e.getRecentlyInvited(ck), Jk.whitelist) : [],
          Gk = await Rk({
            setVisibility: kk
          }, (mk => ({
            ...mk,
            visibility: kk
          })));
        Pk("mode", Gk), null === Gk || "error" in Gk || await (async kk => {
          for (const mk of (0, Wk.r)(kk, bk.u))
            if (!await Zk({
                whitelistAdd: mk
              }, (kk => (0, Wk.t)(kk, mk, !0)))) return !1;
          return !0
        })(mk)
      }, Ik = (0, Qk.useMemo)((() => {
        var kk;
        if (null === Jk) return [];
        const mk = null !== (kk = Uk.whitelist) && void 0 !== kk ? kk : [];
        return [...mk.filter((kk => (0, Wk.o)(Jk.whitelist, kk))), ...Jk.whitelist.filter((kk => !(0, Wk.o)(mk, kk)))]
      }), [Jk, Uk.whitelist]), Tk = Gk.statusOf("mode");
      return (0, Sk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Sk.jsxs)(Ok.d, {
          className: "LobbyManageBox",
          children: [(0, Sk.jsx)(gk.e, {
            label: Hk("worldSocial:whoCanJoin")
          }), null === Jk && dk && (0, Sk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Sk.jsx)(ek.b, {})
          }), null === Jk && !dk && (0, Sk.jsx)(lk.f, {
            className: "SmallTextLight",
            onClick: Mk,
            children: Hk("worldSocial:loadFailed")
          }), null !== Jk && (0, Sk.jsx)(Bk.d, {
            visibility: Jk.visibility,
            onPick: kk => {
              ik(kk)
            }
          }), Tk && (0, Sk.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Sk.jsx)(uk, {
              status: Tk
            })
          }), null !== Jk && "private" !== Jk.visibility && (0, Sk.jsx)(Nk.e, {
            worldCode: xk,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Jk || void 0 === Jk ? void 0 : Jk.visibility) && (0, Sk.jsx)(Fk, {
          state: Uk,
          lobbyName: ck,
          listed: Ik,
          isListed: kk => (0, Wk.o)(Jk.whitelist, kk),
          pC: (kk, mk) => {
            (0, hk.reportAnalyticsClick)(mk ? {
              id: "lobby_manage.whitelist_add",
              value: "kM"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Rk(mk ? {
              whitelistAdd: [kk]
            } : {
              whitelistRemove: kk
            }, (Gk => (0, Wk.t)(Gk, [kk], mk))).then((mk => {
              Pk(`whitelist:${kk.toLowerCase()}`, mk)
            }))
          },
          rD: async kk => {
            (0, hk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const mk = await Rk({
              whitelistAdd: [kk]
            }, (mk => (0, Wk.t)(mk, [kk], !0)));
            return null === mk ? {
              ok: !1,
              error: Hk("worldSocial:changeFailed")
            } : "error" in mk ? {
              ok: !1,
              error: Hk(mk.error)
            } : (0, Wk.o)(mk.notFound, kk) ? {
              ok: !1,
              error: Hk("lobbyManage:noPlayerCalled", {
                playerName: kk
              })
            } : {
              ok: !0
            }
          },
          statusOf: kk => Gk.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === (null === Jk || void 0 === Jk ? void 0 : Jk.visibility) && null !== Uk.listing && (0, Sk.jsx)(fk, {
          manage: Gk,
          listing: Uk.listing
        })]
      })
    }

    function Gm(kk) {
      var mk;
      let {
        manage: Gk,
        lobbyName: Qk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), {
        state: xk
      } = Gk, Hk = (0, Jk.e)(), dk = null !== (mk = xk.whitelist) && void 0 !== mk ? mk : [];
      return (0, Sk.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Sk.jsxs)(Ok.d, {
          className: "LobbyManageBox",
          children: [(0, Sk.jsx)(gk.e, {
            label: ck("worldSocial:whoCanJoin")
          }), (0, Sk.jsx)("div", {
            className: "LobbyManageModeText",
            children: ck(`worldSocial:${xk.visibility}`)
          })]
        }), "whitelist" === xk.visibility && xk.you.canEditWhitelist && (0, Sk.jsx)(Fk, {
          state: xk,
          lobbyName: Qk,
          listed: dk,
          isListed: kk => {
            var mk;
            return null !== (mk = Hk.get(kk.toLowerCase())) && void 0 !== mk ? mk : (0, Wk.o)(dk, kk)
          },
          pC: (kk, mk) => {
            (0, hk.reportAnalyticsClick)(mk ? {
              id: "lobby_manage.whitelist_add",
              value: "kM"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const Qk = kk.toLowerCase();
            Hk.hold(Qk, mk, Gk.send(mk ? {
              type: "whitelistAdd",
              names: [kk]
            } : {
              type: "whitelistRemove",
              name: kk
            }, `whitelist:${Qk}`))
          },
          rD: async kk => {
            (0, hk.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const mk = await Gk.send({
              type: "whitelistAdd",
              names: [kk]
            }, "whitelist-field");
            return mk.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Sk.jsx)(Tk.d, {
                text: mk.message
              })
            }
          },
          statusOf: kk => Gk.statusOf(`whitelist:${kk.toLowerCase()}`)
        }), "public" === xk.visibility && null !== xk.listing && (0, Sk.jsx)(fk, {
          manage: Gk,
          listing: xk.listing
        })]
      })
    }
    var Qm = Gk(10414),
      hm = Gk(1770);
    const cm = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const xm = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        rule: Gk,
        value: Qk,
        status: hk,
        pending: ck,
        hiddenNames: xk,
        FW: Hk,
        onAction: Jk
      } = kk;
      const {
        t: dk
      } = (0, jk.F)(), Zk = kk => Hk(Gk, kk), Mk = (kk, mk) => {
        Jk(Gk, kk, mk)
      }, nk = (0, Ik.e)(dk, Gk.label, xk), ek = Gk.info ? (0, Ik.e)(dk, Gk.info, xk) : void 0, Xk = Gk.placeholder ? (0, Ik.e)(dk, Gk.placeholder, xk) : void 0, Uk = (null !== (mk = Gk.options) && void 0 !== mk ? mk : []).map((kk => ({
        value: kk.value,
        label: (0, Ik.e)(dk, kk.label, xk)
      }))), gk = Math.max(0, ...Uk.map((kk => function(kk) {
        let mk = 0;
        for (const Gk of kk) mk += cm.test(Gk) ? 2 : 1;
        return mk
      }(kk.label)))), pk = hk && (0, Sk.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Sk.jsx)(uk, {
          status: hk
        })
      }), qk = (0, Sk.jsxs)("div", {
        className: "SliderText",
        children: [nk, void 0 !== ek && (0, Sk.jsx)(hm.d, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: ek
        })]
      });
      return "toggle" === Gk.kind ? (0, Sk.jsxs)(Sk.Fragment, {
        children: [(0, Sk.jsx)(Qm.b, {
          label: nk,
          checked: !0 === Qk,
          circleInfoText: ek,
          disabled: ck,
          onClick: Zk
        }), pk]
      }) : "choice" === Gk.kind && Uk.length <= 3 ? (0, Sk.jsxs)(Sk.Fragment, {
        children: [(0, Sk.jsx)(Qm.c, {
          label: nk,
          options: Uk,
          value: String(Qk),
          circleInfoText: ek,
          onChange: Zk
        }), pk]
      }) : (0, Sk.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [qk, "choice" === Gk.kind && (0, Sk.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": gk
          },
          children: (0, Sk.jsx)(ik.b, {
            options: Uk,
            value: String(Qk),
            disabled: ck,
            revealOnOpen: !0,
            onChange: kk => {
              Zk(kk.value)
            }
          })
        }), ("number" === Gk.kind || "text" === Gk.kind) && (0, Sk.jsx)(ak, {
          value: null === Qk ? "" : String(Qk),
          placeholder: Xk,
          ariaLabel: nk,
          onSave: kk => {
            const mk = kk.trim(),
              Qk = Number(mk);
            return Zk("number" === Gk.kind && "" !== mk && Number.isFinite(Qk) ? Qk : mk)
          }
        }), "action" === Gk.kind && (0, Sk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [Uk.length > 3 && (0, Sk.jsx)(ik.b, {
            options: Uk,
            value: {
              value: "",
              label: null !== Xk && void 0 !== Xk ? Xk : nk
            },
            disabled: ck,
            revealOnOpen: !0,
            onChange: kk => {
              Mk(kk.value)
            }
          }), Uk.length > 0 && Uk.length <= 3 && Uk.map((kk => (0, Sk.jsx)(lk.f, {
            className: "SmallTextLight",
            disabled: ck,
            onClick: () => {
              Mk(kk.value)
            },
            children: kk.label
          }, kk.value))), 0 === Uk.length && (0, Sk.jsx)(lk.f, {
            className: "SmallTextLight",
            disabled: ck,
            onClick: () => {
              Mk()
            },
            children: null !== Xk && void 0 !== Xk ? Xk : nk
          })]
        }), "names" === Gk.kind && (0, Sk.jsx)(Hm, {
          names: Array.isArray(Qk) ? Qk : [],
          pending: ck,
          onAction: Mk
        }), pk]
      })
    }));

    function Hm(kk) {
      let {
        names: mk,
        pending: Gk,
        onAction: hk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = (0, Qk.useRef)(null), [Hk, Jk] = (0, Qk.useState)(""), dk = () => {
        const kk = Hk.trim();
        "" !== kk && (hk(kk, "add"), xk.current && (xk.current.value = ""), Jk(""))
      };
      return (0, Sk.jsxs)("div", {
        className: "LobbyManageNames",
        children: [mk.map((kk => (0, Sk.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Sk.jsx)("span", {
            className: "LobbyManageNameText",
            children: kk
          }), (0, Sk.jsx)(lk.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: ck("lobbyManage:removeName", {
              name: kk
            }),
            disabled: Gk,
            onClick: () => {
              hk(kk, "remove")
            },
            children: (0, Sk.jsx)(nk.c, {
              name: "xmark"
            })
          })]
        }, kk))), (0, Sk.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Sk.jsx)(vk.d, {
            domRef: xk,
            placeholderText: ck("lobbyManage:namePlaceholder"),
            ariaLabel: ck("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: kk => {
              Jk(kk)
            },
            onEnter: dk
          }), (0, Sk.jsx)(lk.f, {
            className: "SmallTextLight",
            disabled: Gk || "" === Hk.trim(),
            onClick: dk,
            children: ck("lobbyManage:addHere")
          })]
        })]
      })
    }
    const Jm = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function dm(kk, mk) {
      return Jm.map((Gk => {
        let {
          group: Qk,
          title: hk
        } = Gk;
        const ck = kk.filter((kk => kk.group === Qk && void 0 === kk.parent)).map((Gk => {
          const Qk = !0 === mk(Gk) ? kk.filter((kk => kk.parent === Gk.key)) : [];
          return {
            rule: Gk,
            children: Qk
          }
        }));
        return {
          group: Qk,
          title: hk,
          items: ck
        }
      }))
    }

    function Zm(kk) {
      return kk.flatMap((kk => {
        let {
          items: mk
        } = kk;
        return mk.flatMap((kk => {
          let {
            rule: mk,
            children: Gk
          } = kk;
          return [mk, ...Gk]
        }))
      }))
    }

    function jm(kk) {
      let {
        manage: mk,
        rowsShown: Gk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = (0, Uk.l)("hiddenPlayerNames"), {
        rules: Hk
      } = mk.state, dk = (0, Jk.e)(), Zk = kk => {
        const mk = dk.get(kk.key);
        return void 0 === mk ? kk.value : mk
      }, Mk = dm(Hk, Zk), [nk] = (0, Qk.useState)((() => Zm(Mk).map((kk => kk.key)))), ek = Gk === 1 / 0 ? null : new Set(nk.slice(0, Gk)), Xk = kk => null === ek || ek.has(kk.key), {
        hold: lk
      } = dk, pk = (0, Qk.useCallback)(((kk, Gk) => {
        (0, hk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        });
        const Qk = mk.send({
          type: "setRule",
          key: kk.key,
          value: Gk
        }, `rule:${kk.key}`);
        return lk(kk.key, Gk, Qk), Qk
      }), [mk, lk]), qk = (0, Qk.useCallback)(((kk, Gk, Qk) => {
        (0, hk.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: kk.key
        }), mk.send({
          type: "ruleAction",
          key: kk.key,
          ...void 0 === Gk ? {} : {
            arg: Gk
          },
          ...void 0 === Qk ? {} : {
            op: Qk
          }
        }, `rule:${kk.key}`, void 0 === Qk ? ck("lobbyManage:setJustNow") : void 0)
      }), [mk, ck]), Ck = kk => {
        const Gk = `rule:${kk.key}`;
        return (0, Sk.jsx)(xm, {
          rule: kk,
          value: Zk(kk),
          status: mk.statusOf(Gk),
          pending: mk.isPending(Gk),
          hiddenNames: xk,
          FW: pk,
          onAction: qk
        }, kk.key)
      };
      return (0, Sk.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Mk.map((kk => {
          let {
            group: mk,
            title: Gk,
            items: hk
          } = kk;
          const xk = hk.filter((kk => {
            let {
              rule: mk
            } = kk;
            return Xk(mk)
          }));
          return 0 === xk.length ? null : (0, Sk.jsxs)(Qk.Fragment, {
            children: [(0, Sk.jsx)(gk.e, {
              label: ck(Gk)
            }), xk.map((kk => {
              let {
                rule: mk,
                children: Gk
              } = kk;
              return 0 === Gk.length ? Ck(mk) : (0, Sk.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [Ck(mk), Gk.filter(Xk).map(Ck)]
              }, mk.key)
            }))]
          }, mk)
        }))
      })
    }
    var Mm = Gk(38949),
      nm = Gk(38941);

    function em(kk) {
      let {
        sectionRef: mk,
        held: Gk,
        heading: Qk,
        children: hk
      } = kk;
      return (0, Sk.jsxs)("section", {
        ref: mk,
        className: "ScrollSection",
        "data-pad-initial-area": Gk || void 0,
        children: [Qk && (0, Sk.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Gk || void 0,
          "data-pad-unavailable": Gk || void 0,
          children: (0, Sk.jsx)(gk.e, {
            label: Qk
          })
        }), hk]
      })
    }
    var Xm = Gk(44519);
    const Um = {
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
      gm = 5,
      lm = (0, Qk.memo)((function(kk) {
        let {
          page: mk,
          manage: Gk,
          leaderboard: hk,
          focusRequest: ck,
          onFocused: xk,
          ruleRowsShown: Hk
        } = kk;
        return "leaderboard" === mk ? (0, Sk.jsx)(Qk.Suspense, {
          fallback: (0, Sk.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Sk.jsx)(ek.b, {})
          }),
          children: hk
        }) : "joining" === mk ? (0, Sk.jsx)(sk, {
          manage: Gk
        }) : "rules" === mk ? (0, Sk.jsx)(jm, {
          manage: Gk,
          rowsShown: Hk
        }) : (0, Sk.jsx)(Kk, {
          manage: Gk,
          focusRequest: ck,
          onFocused: xk
        })
      }));

    function pm(kk) {
      let {
        page: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)(), Qk = Um[mk];
      return (0, Sk.jsxs)(Sk.Fragment, {
        children: [(0, Sk.jsx)(nk.c, {
          name: Qk.icon
        }), " ", Gk(Qk.title)]
      })
    }

    function qm(kk) {
      var mk;
      const {
        t: Gk
      } = (0, jk.F)(), {
        pages: ck,
        landing: xk
      } = kk, Hk = (0, Qk.useRef)(null), Jk = (0, Qk.useRef)(null), dk = (0, Qk.useRef)(null), [nk] = (0, Qk.useState)(null !== (mk = null === xk || void 0 === xk ? void 0 : xk.page) && void 0 !== mk ? mk : null), ek = null !== nk && ck.includes(nk) ? [nk, ...ck.filter((kk => kk !== nk))] : ck, [Uk] = (0, Qk.useState)((() => {
        const mk = Zm(dm(kk.manage.state.rules, (kk => kk.value)));
        return Math.max(1, Math.ceil(mk.length / gm))
      })), gk = ek.flatMap((kk => "rules" === kk ? Array(Uk).fill(kk) : [kk])), lk = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)(kk), ck = Gk >= mk;
        return ck && Gk !== 1 / 0 && hk(1 / 0), (0, Qk.useLayoutEffect)((() => {
          if (ck) return;
          let kk = !0;
          return (0, Xk.d)().then((() => {
            kk && hk((kk => kk + 1))
          })), () => {
            kk = !1
          }
        }), [Gk, ck]), ck ? 1 / 0 : Gk
      }(1, gk.length), pk = gk.slice(0, lk), qk = new Set(pk), Ck = lk < gk.length, Rk = Ck ? pk.filter((kk => "rules" === kk)).length * gm : 1 / 0, Pk = (0, Qk.useRef)(kk.focusRequest);
      Pk.current = kk.focusRequest;
      const Lk = (0, Xm.d)({
          pages: ck,
          bodyRef: Hk,
          innerRef: Jk,
          tabsRef: dk,
          mountedCount: lk,
          lastMounted: Ck ? gk[lk - 1] : null,
          placeFocused: kk => {
            const mk = document.activeElement,
              Gk = Pk.current,
              Qk = null === Gk ? null : kk.querySelector(`[data-lobby-manage-row="${CSS.escape(Gk.name)}"]`);
            return !!(mk instanceof HTMLElement && null !== Qk && void 0 !== Qk && Qk.contains(mk)) && (mk.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        ik = kk => {
          (0, hk.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: kk
          }), Lk.jumpTo(kk)
        };
      (0, Qk.useLayoutEffect)((() => {
        null !== xk && ck.includes(xk.page) && ik(xk.page)
      }), [null === xk || void 0 === xk ? void 0 : xk.seq]);
      const {
        onFocused: Ik
      } = kk, {
        placeHeld: Tk
      } = Lk, vk = (0, Qk.useCallback)((kk => {
        Tk(), Ik(kk)
      }), [Ik]);
      return (0, Sk.jsx)(nm.d, {
        children: (0, Sk.jsxs)("div", {
          ref: Hk,
          className: "LobbyManage",
          ...Lk.scrollerProps,
          children: [ck.length > 1 && (0, Sk.jsx)(Mm.e, {
            tabs: ck.map((kk => ({
              value: kk,
              icon: Um[kk].icon,
              label: Gk(Um[kk].title)
            }))),
            value: Lk.lit,
            ariaLabel: Gk("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: ik,
            rowRef: dk
          }), (0, Sk.jsx)(Mk.c, {}), (0, Sk.jsx)("div", {
            ref: Jk,
            className: Zk()("ScrollSections", {
              Staging: Ck
            }),
            children: ck.filter((kk => qk.has(kk))).map((mk => (0, Sk.jsx)(em, {
              sectionRef: Lk.sectionRef(mk),
              held: mk === Lk.held,
              heading: ck.length > 1 && (0, Sk.jsx)(pm, {
                page: mk
              }),
              children: (0, Sk.jsx)(lm, {
                page: mk,
                manage: kk.manage,
                leaderboard: kk.leaderboard,
                focusRequest: kk.focusRequest,
                onFocused: vk,
                ruleRowsShown: "rules" === mk ? Rk : 1 / 0
              })
            }, mk)))
          })]
        })
      })
    }

    function Cm(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.page) ? null : {
        page: kk.page,
        seq: kk.seq
      }
    }

    function om(kk) {
      let {
        leaderboard: mk
      } = kk;
      const Gk = (0, Jk.b)(),
        dk = (0, Hk.j)((0, ck.c)()),
        Zk = (0, xk.h)(),
        [jk, Mk] = (0, Qk.useState)((() => Cm(Zk))),
        [nk, ek] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        null === Zk && (0, hk.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Qk.useEffect)((() => {
        null !== Zk && (Mk((kk => (null === kk || void 0 === kk ? void 0 : kk.seq) === Zk.seq ? kk : Cm(Zk))), void 0 !== Zk.focusName && "players" === Zk.page ? ek({
          name: Zk.focusName,
          seq: Zk.seq
        }) : (0, xk.e)(Zk.seq))
      }), [null === Zk || void 0 === Zk ? void 0 : Zk.seq]), null === Gk ? null : (0, Sk.jsx)(qm, {
        pages: (0, Hk.g)(Gk.state, dk),
        manage: Gk,
        leaderboard: mk,
        focusRequest: nk,
        onFocused: xk.e,
        landing: jk
      })
    }
  },
  42168: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => Jk
    });
    var Qk = Gk(1935),
      hk = Gk(2600),
      ck = Gk(2579);
    const xk = 1e4;
    let Hk = 0;

    function Jk(kk) {
      const mk = ++Hk;
      return new Promise((Gk => {
        const Hk = mk => {
            Jk(), clearTimeout(dk), !1 === (null === mk || void 0 === mk ? void 0 : mk.ok) && (0, Qk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), Gk(mk)
          },
          Jk = hk.c.subscribe("lobbyManage", (kk => {
            const Gk = function(kk, mk) {
              var Gk;
              return null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === mk))) && void 0 !== Gk ? Gk : null
            }(kk, mk);
            null !== Gk && Hk(Gk)
          })),
          dk = setTimeout((() => {
            Hk(null)
          }), xk);
        ck.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: mk
        })
      }))
    }
    const dk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Zk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
        this.onChange = kk, this.sendAction = mk, this.pending = new Map, this.statuses = new Map
      }
      send(kk, mk, Gk) {
        var Qk;
        return this.statuses.delete(mk), this.pending.set(mk, (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 0) + 1), this.sendAction(kk).then((kk => {
          var Qk;
          const hk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: dk
            },
            ck = (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 1) - 1;
          ck > 0 ? this.pending.set(mk, ck) : this.pending.delete(mk);
          const xk = !hk.ok || hk.message.length > 0 ? hk.message : null === Gk ? null : [Gk];
          return null !== xk && this.statuses.set(mk, {
            ok: hk.ok,
            text: xk,
            until: Date.now() + 4e3
          }), this.onChange(), hk
        }))
      }
      show(kk, mk) {
        this.statuses.set(kk, {
          ...mk,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [mk, Gk] of this.statuses) Gk.until <= kk && this.statuses.delete(mk)
      }
      nextDeadline() {
        let kk = null;
        for (const Gk of this.statuses.values()) {
          var mk;
          kk = Math.min(null !== (mk = kk) && void 0 !== mk ? mk : 1 / 0, Gk.until)
        }
        return kk
      }
      statusOf(kk, mk) {
        const Gk = this.statuses.get(kk);
        return !Gk || Gk.until <= mk ? null : {
          ok: Gk.ok,
          text: Gk.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  42725: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => xk
    });
    var Qk = Gk(450),
      hk = Gk(1424);

    function ck(kk, mk, Gk) {
      return mk.map((mk => {
        if ("string" === typeof mk) return mk;
        const Qk = "str" in mk ? mk.str : mk;
        return "string" === typeof Qk ? Qk : "entityName" in Qk ? Qk.entityName : "translationKey" in Qk ? kk(Qk.translationKey, (0, hk.q)(Qk.params, Gk)) : ""
      })).join("")
    }

    function xk(kk, mk, Gk, ck, xk) {
      return xk - ck < 6e4 ? kk(`${Gk}JustNow`) : kk(Gk, {
        time: (0, Qk.V)((0, hk.o)(mk, Gk), ck, xk)
      })
    }
  },
  42175: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      f: () => jk,
      g: () => Zk,
      h: () => dk,
      i: () => xk,
      j: () => Qk,
      n: () => ck
    });
    const Qk = 2;

    function hk(kk, mk, Gk) {
      const Qk = kk.filter((kk => kk.name !== mk)),
        hk = Qk.filter((kk => "none" === kk.role)).sort(((kk, mk) => mk.at - kk.at)),
        ck = Qk.filter((kk => "none" !== kk.role)).sort(((kk, mk) => Gk.indexOf(kk.role) - Gk.indexOf(mk.role) || mk.at - kk.at));
      return [...kk.some((kk => kk.name === mk)) && null !== mk ? [mk] : [], ...[...hk, ...ck].map((kk => kk.name))]
    }

    function ck(kk, mk) {
      const Gk = kk.banned.map((kk => kk.name)),
        Qk = new Set(Gk);
      return {
        here: hk(kk.here, mk, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !Qk.has(kk.name))).map((kk => kk.name)),
        banned: Gk
      }
    }

    function xk(kk, mk, Gk) {
      const Qk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        hk = ck(mk, Gk),
        xk = mk => {
          const Gk = hk[mk].filter((kk => !Qk.has(kk)));
          for (const kk of Gk) Qk.add(kk);
          return [...kk[mk], ...Gk]
        };
      return {
        here: xk("here"),
        away: xk("away"),
        banned: xk("banned")
      }
    }

    function Hk(kk, mk) {
      const Gk = kk.here.find((kk => kk.name === mk));
      if (Gk) return {
        section: "here",
        player: Gk
      };
      const Qk = kk.banned.find((kk => kk.name === mk));
      if (Qk) return {
        section: "banned",
        bannedAt: Qk.at
      };
      const hk = kk.away.find((kk => kk.name === mk));
      return hk ? {
        section: "away",
        player: hk
      } : {
        section: "gone"
      }
    }
    const Jk = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function dk(kk) {
      const mk = kk.can.roles.filter((mk => "none" !== mk || "none" !== kk.role));
      return mk.some((mk => mk !== kk.role)) ? mk : []
    }

    function Zk(kk, mk) {
      if ("banned" === kk.section) return {
        ...Jk,
        unban: !0
      };
      if ("gone" === kk.section) return Jk;
      const {
        player: Gk
      } = kk, Qk = "here" === kk.section, hk = dk(Gk), ck = Qk && mk && null !== Gk.gamemode && Gk.can.gamemode;
      return {
        gamemode: ck,
        roles: hk,
        fixedRole: 0 !== hk.length || "none" === Gk.role && !ck ? null : Gk.role,
        kick: Qk && Gk.can.kick,
        ban: Gk.can.ban,
        unban: !1
      }
    }

    function jk(kk, mk) {
      return kk.here.filter((kk => kk.name !== mk && "none" === kk.role && kk.can.kick)).length
    }
  },
  42559: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      e: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(4249),
      ck = Gk(42168);

    function xk() {
      const kk = (0, hk.n)("lobbyManage"),
        [mk, Gk] = (0, Qk.useReducer)((kk => kk + 1), 0),
        [xk] = (0, Qk.useState)((() => new ck.d(Gk)));
      return (0, Qk.useEffect)((() => {
        const kk = xk.nextDeadline();
        if (null === kk) return;
        const mk = setTimeout((() => {
          xk.expire(Date.now()), Gk()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(mk)
        }
      })), (0, Qk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, mk, Qk) => {
          const hk = xk.send(kk, mk, null !== Qk && void 0 !== Qk ? Qk : null);
          return Gk(), hk
        },
        statusOf: kk => xk.statusOf(kk, Date.now()),
        showStatus: (kk, mk) => {
          xk.show(kk, mk)
        },
        isPending: kk => xk.isPending(kk)
      }), [kk, mk, xk])
    }

    function Hk() {
      const [kk, mk] = (0, Qk.useState)(new Map);
      return {
        get: mk => kk.get(mk),
        hold: (0, Qk.useCallback)(((kk, Gk, Qk) => {
          mk((mk => new Map(mk).set(kk, Gk))), Qk.then((() => {
            mk((mk => {
              const Gk = new Map(mk);
              return Gk.delete(kk), Gk
            }))
          }))
        }), [])
      }
    }
  },
  44519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(68);

    function hk(kk) {
      let {
        pages: mk,
        bodyRef: Gk,
        innerRef: hk,
        tabsRef: ck,
        mountedCount: xk,
        lastMounted: Hk,
        placeFocused: Jk
      } = kk;
      const dk = (0, Qk.useRef)(new Map),
        [Zk, jk] = (0, Qk.useState)(null),
        Mk = (0, Qk.useRef)(Zk),
        nk = (0, Qk.useRef)(0),
        [ek, Xk] = (0, Qk.useState)(mk[0]),
        Uk = null !== Zk && void 0 !== Zk ? Zk : mk.includes(ek) ? ek : mk[0],
        gk = (0, Qk.useRef)(Jk);
      gk.current = Jk;
      const lk = kk => {
          Mk.current = kk, jk(kk)
        },
        pk = kk => {
          var mk;
          const Qk = Gk.current,
            hk = dk.current.get(kk);
          void 0 !== hk && (!0 !== (null === (mk = gk.current) || void 0 === mk ? void 0 : mk.call(gk, hk)) && (null === hk.previousElementSibling ? Qk.scrollTop = 0 : hk.scrollIntoView({
            block: "start"
          })), nk.current = Qk.scrollTop)
        },
        qk = () => {
          null !== Mk.current && pk(Mk.current)
        },
        Ck = () => {
          const kk = Gk.current,
            Qk = kk.getBoundingClientRect().top,
            hk = mk.map((kk => {
              var mk, Gk;
              return (null !== (mk = null === (Gk = dk.current.get(kk)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().top) && void 0 !== mk ? mk : 1 / 0) - Qk
            })),
            ck = null === Hk && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Xk(mk[function(kk, mk) {
            if (mk) return kk.length - 1;
            const Gk = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, Gk)
          }(hk, ck)])
        },
        Rk = () => {
          null !== Mk.current && (lk(null), Ck())
        };
      (0, Qk.useLayoutEffect)((() => {
        null === Mk.current || mk.includes(Mk.current) || Rk()
      })), (0, Qk.useLayoutEffect)((() => {
        const kk = Mk.current;
        null !== kk && (null === Hk || mk.indexOf(Hk) < mk.indexOf(kk)) && pk(kk)
      }), [xk]), (0, Qk.useEffect)((() => {
        const kk = new ResizeObserver(qk);
        return kk.observe(Gk.current), kk.observe(hk.current), () => {
          kk.disconnect()
        }
      }), []);
      const Pk = (0, Qk.useRef)(new Map);
      return {
        lit: Uk,
        held: Zk,
        jumpTo: kk => {
          lk(kk), pk(kk)
        },
        placeHeld: qk,
        sectionRef: kk => {
          let mk = Pk.current.get(kk);
          return void 0 === mk && (mk = mk => {
            mk ? dk.current.set(kk, mk) : dk.current.delete(kk)
          }, Pk.current.set(kk, mk)), mk
        },
        scrollerProps: {
          onScroll: () => {
            null === Mk.current ? Ck() : Math.abs(Gk.current.scrollTop - nk.current) > 1 && Rk()
          },
          onClick: kk => {
            var mk;
            null !== (mk = ck.current) && void 0 !== mk && mk.contains(kk.target) || Rk()
          },
          onFocus: kk => {
            var mk;
            const Gk = null === Mk.current ? null : dk.current.get(Mk.current);
            !Gk || Gk.contains(kk.target) || null !== (mk = ck.current) && void 0 !== mk && mk.contains(kk.target) || Rk()
          }
        }
      }
    }
  },
  42451: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(2214),
      Hk = Gk(1913),
      Jk = Gk(1922),
      dk = Gk(1807),
      Zk = Gk(1322);

    function jk(kk) {
      let {
        label: mk,
        icon: Gk,
        placeholder: hk,
        onSubmit: jk
      } = kk;
      const Mk = (0, Qk.useRef)(null),
        [nk, ek] = (0, Qk.useState)(""),
        [Xk, Uk] = (0, Qk.useState)("Enter"),
        [gk, lk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        if ("Success" !== Xk && "Error" !== Xk) return;
        const kk = setTimeout((() => {
          "Success" === Xk && Mk.current && (Mk.current.value = "", ek("")), Uk("Enter")
        }), "Success" === Xk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Xk]);
      const pk = () => {
        const kk = nk.trim();
        "" !== kk && "Enter" === Xk && (Uk("Loading"), jk(kk).then((kk => {
          Mk.current && ("error" in kk ? null === kk.error ? Uk("Enter") : (lk(kk.error), Uk("Error")) : Uk("Success"))
        })))
      };
      return (0, Zk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === Mk.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Zk.jsxs)("div", {
          className: ck()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Xk}`),
          children: ["Loading" === Xk && (0, Zk.jsx)(Jk.b, {}), "Success" === Xk && (0, Zk.jsx)(dk.c, {
            name: "check"
          }), "Error" === Xk && gk]
        }), (0, Zk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Zk.jsx)(xk.d, {
            className: "PlayerSearchInput",
            domRef: Mk,
            maxLength: 32,
            placeholderText: hk,
            ariaLabel: hk,
            stopPropagation: !1,
            onValueChange: kk => {
              ek(kk)
            },
            onEnter: pk
          }), (0, Zk.jsxs)(Hk.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Xk || "" === nk.trim(),
            onClick: pk,
            children: [(0, Zk.jsx)(dk.c, {
              name: Gk
            }), " ", mk]
          })]
        })]
      })
    }
  },
  42433: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1322);
    const dk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Zk = ["unlisted", "public", "whitelist", "private"];

    function jk(kk) {
      let {
        visibility: mk,
        onPick: Gk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), jk = (0, Qk.useRef)([]);
      return (0, Jk.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": hk("worldSocial:whoCanJoin"),
        children: Zk.map(((kk, Qk) => {
          const xk = kk === mk;
          return (0, Jk.jsxs)("button", {
            ref: kk => {
              jk.current[Qk] = kk
            },
            type: "button",
            className: ck()("WorldSocialTile", {
              WorldSocialTileSelected: xk
            }),
            "aria-pressed": xk,
            tabIndex: xk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, mk) => {
                const Gk = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var Qk;
                0 !== Gk && (kk.preventDefault(), null === (Qk = jk.current[(mk + Gk + Zk.length) % Zk.length]) || void 0 === Qk || Qk.focus())
              })(kk, Qk)
            },
            onClick: () => {
              Gk(kk)
            },
            children: [(0, Jk.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Jk.jsx)(Hk.c, {
                name: dk[kk]
              })
            }), (0, Jk.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Jk.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: hk(`worldSocial:${kk}`)
              }), (0, Jk.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: hk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  42445: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1424),
      hk = Gk(5426),
      ck = Gk(6769),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        kM: mk,
        children: Gk,
        ...Hk
      } = kk;
      const {
        t: Jk
      } = (0, Qk.F)();
      return (0, xk.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          mk.onChange(!mk.on)
        },
        children: (0, xk.jsx)(hk.g, {
          ...Hk,
          opensProfileCard: !1,
          children: (0, xk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [Gk, (0, xk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, xk.jsx)(ck.d, {
                checked: mk.on,
                disabled: !1,
                ariaLabel: Jk("worldSocial:letJoin", {
                  playerName: Hk.playerSocialPreview.name
                }),
                onChange: kk => {
                  mk.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42424: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(2132),
      Jk = Gk(110),
      dk = Gk(19),
      Zk = Gk(1935),
      jk = Gk(5482),
      Mk = Gk(6683),
      nk = Gk(38996),
      ek = Gk(1913),
      Xk = Gk(1807),
      Uk = Gk(1500),
      gk = Gk(1322);

    function lk(kk) {
      let {
        worldCode: mk,
        message: Gk,
        discordInvite: hk,
        pending: lk
      } = kk;
      const {
        t: pk
      } = (0, xk.F)(), {
        isTouchScreen: qk
      } = (0, dk.o)(["isTouchScreen"]), [Ck] = (0, Qk.useState)(qk), Rk = Jk.featureFlags.canUseInviteLinks || (0, jk.e)(), Pk = (0, nk.h)(Rk && null === Gk), [Lk, ik] = (0, jk.m)(), Ik = (0, Qk.useRef)(null);
      if (null !== Gk) return (0, gk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, gk.jsx)(Xk.c, {
          name: "lock"
        }), (0, gk.jsx)("span", {
          children: Gk
        })]
      });
      const Tk = Rk ? Pk : mk,
        vk = Ck && Rk && (0, jk.i)(),
        Sk = kk => {
          null !== Tk && (0, jk.k)(Tk, {
            useShareSheet: kk,
            shareText: pk("socialBar:worldLinkShareText"),
            onOutcome: kk => {
              if ((0, Zk.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== kk || Rk ? kk : "code"
                }), "copied" === kk) ik();
              else if ("failed" === kk) {
                var mk;
                null === (mk = Ik.current) || void 0 === mk || mk.focus(), Hk.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, gk.jsxs)("div", {
        className: ck()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: vk
        }),
        children: [!Rk && (0, gk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pk("worldSocial:worldCode")
        }), (0, gk.jsx)(Uk.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Ik,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Tk && void 0 !== Tk ? Tk : "",
          "aria-label": pk(Rk ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, gk.jsxs)(ek.d, {
          className: "WorldSocialCopy",
          disabled: lk || null === Tk,
          onClick: () => {
            Sk(!1)
          },
          children: [(0, gk.jsx)(Xk.c, {
            name: Lk ? "check" : "copy"
          }), " ", pk(Lk ? "general:copied" : "general:copy")]
        }), hk && (0, gk.jsxs)(ek.d, {
          className: "WorldSocialCopy",
          disabled: lk,
          onClick: Mk.openDiscordInvite,
          children: [(0, gk.jsx)(Xk.c, {
            name: "user-plus"
          }), " ", pk("general:invite")]
        }), vk && (0, gk.jsxs)(ek.d, {
          className: "WorldSocialShare",
          disabled: lk || null === Tk,
          onClick: () => {
            Sk(!0)
          },
          children: [(0, gk.jsx)(Xk.c, {
            name: "up-from-bracket"
          }), " ", pk("worldSocial:share")]
        })]
      })
    }
  },
  42439: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => nk,
      i: () => Mk,
      m: () => jk
    });
    var Qk = Gk(722),
      hk = Gk(1424),
      ck = Gk(2122),
      xk = Gk(5426),
      Hk = Gk(4925),
      Jk = Gk(1913),
      dk = Gk(42445),
      Zk = Gk(1322);

    function jk(kk, mk) {
      var Gk;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== mk && void 0 !== mk ? mk : {},
        nameColour: null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.nameColour) && void 0 !== Gk ? Gk : Qk.c,
        location: {
          status: "offline"
        }
      }
    }

    function Mk(kk) {
      let {
        player: mk,
        isFriend: Gk = !1,
        status: Qk,
        showLocation: Jk = void 0 === Qk,
        kM: jk,
        onSendFriendRequest: Mk,
        actions: nk,
        zIndex: ek
      } = kk;
      const {
        t: Xk
      } = (0, hk.F)();
      let Uk = Qk;
      null !== jk && void 0 !== jk && jk.on && (Uk = (0, Zk.jsxs)(Zk.Fragment, {
        children: [null !== Qk && void 0 !== Qk ? Qk : (0, Zk.jsx)(Hk.c, {
          socialPreview: mk
        }), (0, Zk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Xk("worldSocial:canJoin")]
        })]
      }));
      const gk = {
        playerSocialPreview: mk,
        isFriend: Gk,
        hideFriendBadge: !0,
        onFriendRemoved: Gk ? kk => {
          ck.d.removeFriendFromState(kk)
        } : void 0,
        status: Uk,
        showLocation: Jk,
        onSendFriendRequest: Mk,
        zIndex: ek
      };
      return jk ? (0, Zk.jsx)(dk.d, {
        ...gk,
        kM: jk,
        children: nk
      }) : (0, Zk.jsx)(xk.g, {
        ...gk,
        opensProfileCard: !1,
        children: nk || void 0
      })
    }

    function nk(kk) {
      let {
        row: mk,
        kM: Gk,
        canInvite: Qk,
        pending: ck,
        invited: xk,
        onInvite: Hk,
        zIndex: dk
      } = kk;
      const {
        t: jk
      } = (0, hk.F)(), nk = "online" === mk.place ? Jk.d : Jk.f;
      return (0, Zk.jsx)(Mk, {
        player: mk.friend,
        isFriend: !0,
        status: "here" === mk.place ? jk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kM: Gk,
        zIndex: dk,
        actions: Qk && (0, Zk.jsx)(nk, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ck || xk,
          onClick: Hk,
          ariaLabel: `${jk("worldSocial:invite")} ${mk.friend.name}`,
          children: jk(xk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42411: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => Jk,
      j: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(3070),
      ck = Gk(2600),
      xk = Gk(1362),
      Hk = Gk(2132);

    function Jk(kk) {
      const mk = {
        lobbyName: kk,
        answer: null,
        response: hk.b.getSocialSettings(kk)
      };
      return mk.response.then((kk => {
        mk.answer = kk
      })), mk
    }
    const dk = new Map;

    function Zk(kk) {
      dk.set(kk.lobbyName, kk)
    }
    const jk = new Map;

    function Mk() {
      var kk, mk;
      return null !== (kk = null === (mk = xk.userContextManager.peekCurrentUserContextOwner()) || void 0 === mk ? void 0 : mk.whamm) && void 0 !== kk ? kk : null
    }

    function nk(kk) {
      const [mk] = (0, Qk.useState)((() => function(kk) {
        var mk;
        const Gk = null !== (mk = dk.get(kk)) && void 0 !== mk ? mk : null;
        return null !== Gk && void 0 !== Gk && Gk.answer && "error" in Gk.answer ? null : Gk
      }(kk))), [Gk] = (0, Qk.useState)((() => function(kk, mk) {
        if (null !== mk && void 0 !== mk && mk.answer && "settings" in mk.answer) return {
          settings: mk.answer.settings,
          cached: !1
        };
        const Gk = function(kk) {
          var mk;
          if (!kk) return null;
          const Gk = "owner" === kk.you.role || "coOwner" === kk.you.role;
          return {
            visibility: kk.visibility,
            canManage: Gk,
            whitelist: Gk ? [...null !== (mk = kk.whitelist) && void 0 !== mk ? mk : []] : []
          }
        }(ck.c.get("lobbyManage"));
        if (Gk) return {
          settings: Gk,
          cached: !1
        };
        const Qk = jk.get(kk),
          hk = Mk(),
          xk = Qk && null !== hk && Qk.account === hk && !Qk.settings.canManage ? Qk.settings : null;
        return {
          settings: xk,
          cached: null !== xk
        }
      }(kk, mk))), [xk, Jk] = (0, Qk.useState)(Gk.settings), [Zk, nk] = (0, Qk.useState)(null === Gk.settings || Gk.cached), [ek, Xk] = (0, Qk.useState)(!0), Uk = (0, Qk.useRef)(xk);
      Uk.current = xk;
      const gk = (0, Qk.useRef)(Gk.cached),
        lk = (0, Qk.useRef)(0),
        pk = (0, Qk.useRef)(0),
        qk = (0, Qk.useRef)(!1),
        Ck = (0, Qk.useRef)(!0),
        Rk = (0, Qk.useCallback)(((mk, Gk) => {
          gk.current = !1, null !== Gk && Gk === Mk() && jk.set(kk, {
            account: Gk,
            settings: mk
          })
        }), [kk]),
        Pk = (0, Qk.useCallback)((async mk => {
          const Gk = ++lk.current,
            Qk = Mk(),
            ck = await (null !== mk && void 0 !== mk ? mk : hk.b.getSocialSettings(kk));
          Ck.current && Gk === lk.current && (Xk(!1), nk(!1), "error" in ck ? gk.current && (gk.current = !1, jk.delete(kk), Uk.current = null, Jk(null)) : (Rk(ck.settings, Qk), Jk(ck.settings)))
        }), [kk, Rk]),
        Lk = (0, Qk.useCallback)((() => {
          Xk(!0), Pk()
        }), [Pk]),
        ik = (0, Qk.useCallback)((() => {
          pk.current > 0 ? qk.current = !0 : Pk()
        }), [Pk]);
      (0, Qk.useEffect)((() => (Ck.current = !0, dk.delete(kk), Xk(!0), Pk(null === mk || void 0 === mk ? void 0 : mk.response), () => {
        Ck.current = !1
      })), [Pk, kk, mk]);
      const Ik = kk => {
        lk.current++, gk.current = !1, Xk(!1), nk(!1), Uk.current = kk, Jk(kk)
      };
      return {
        settings: xk,
        unconfirmed: Zk,
        loading: ek,
        retry: Lk,
        refresh: ik,
        change: async function(mk, Gk) {
          let {
            quiet: Qk = !1,
            onAnswer: ck
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const xk = Uk.current;
          if (null === xk) return !1;
          const Jk = Mk();
          Ik(Gk(xk)), pk.current > 0 && (qk.current = !0), pk.current++;
          const dk = await hk.b.setSocialSettings(kk, mk);
          pk.current--;
          const Zk = !("error" in dk);
          if (!Ck.current) return Zk;
          if (null === ck || void 0 === ck || ck(dk), Qk);
          else if ("error" in dk) Hk.i.showMessage({
            translationKey: dk.error
          });
          else
            for (const kk of dk.notFound) Hk.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (pk.current > 0) return Zk;
          const jk = qk.current;
          return qk.current = !1, !jk && "settings" in dk ? (Rk(dk.settings, Jk), Ik(dk.settings)) : (jk || Ik(xk), Pk()), Zk
        }
      }
    }
  },
  42420: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      const Gk = mk.toLowerCase();
      for (const Qk of kk)
        if (Qk.toLowerCase() === Gk) return !0;
      return !1
    }

    function hk(kk, mk, Gk) {
      const hk = [],
        ck = [],
        xk = [];
      for (const Hk of kk) !Hk.isError && Hk.name && ("inGame" === Hk.location.status && Hk.location.inLobbyName === mk || Qk(Gk, Hk.name) ? ck.push({
        friend: Hk,
        place: "here"
      }) : "offline" === Hk.location.status ? xk.push({
        friend: Hk,
        place: "offline"
      }) : hk.push({
        friend: Hk,
        place: "online"
      }));
      return [...hk, ...ck, ...xk]
    }

    function ck(kk, mk, Gk) {
      const hk = [],
        ck = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const xk of [...ck, ...mk]) Qk(hk, xk) || Qk(Gk, xk) || hk.push(xk);
      return hk
    }

    function xk(kk, mk) {
      return null === kk || void 0 === kk || !kk.canManage || Qk(kk.whitelist, mk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function Hk(kk) {
      if (null === kk) return !0;
      const {
        visibility: mk
      } = kk;
      return "public" === mk || "unlisted" === mk || "whitelist" === mk && kk.canManage
    }

    function Jk(kk, mk, Gk) {
      if (Gk) {
        const Gk = mk.filter((mk => !Qk(kk.whitelist, mk)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...Gk]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !Qk(mk, kk)))
      }
    }

    function dk(kk, mk) {
      const Gk = [];
      for (let Qk = 0; Qk < kk.length; Qk += mk) Gk.push(kk.slice(Qk, Qk + mk));
      return Gk
    }
    Gk.d(mk, {
      c: () => Hk,
      g: () => ck,
      k: () => hk,
      o: () => Qk,
      r: () => dk,
      s: () => xk,
      t: () => Jk
    })
  },
  42731: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(4249);

    function ck() {
      const kk = (0, hk.n)("lobbyLeaderboardInfo");
      return (0, Qk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const mk = Object.entries(kk),
          Gk = mk.filter((kk => {
            let [, mk] = kk;
            return void 0 !== mk
          }));
        if (Gk.length === mk.length) return kk;
        const Qk = Object.fromEntries(Gk),
          hk = Object.keys(kk).filter((kk => !Object.hasOwn(Qk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${hk.join(", ")}`), Qk
      }(kk)), [kk])
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);