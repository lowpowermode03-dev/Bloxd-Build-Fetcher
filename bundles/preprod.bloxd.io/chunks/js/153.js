export const id = 153;
export const ids = [150, 153];
export const modules = {
  45044: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      LobbyManageView: () => lb
    });
    var xh = Bh(52),
      Vh = Bh(1950),
      kh = Bh(43155),
      Oh = Bh(4893),
      vh = Bh(4901),
      Zh = Bh(43002),
      Rh = Bh(1326),
      nh = Bh.n(Rh),
      oh = Bh(1467),
      Wh = Bh(39827),
      Th = Bh(1835),
      Hh = Bh(1937),
      th = Bh(1123);
    var fh = Bh(2706),
      Xh = Bh(3867),
      Kh = Bh(1924),
      mh = Bh(42798),
      wh = Bh(3860),
      lh = Bh(3812),
      Ch = Bh(2699),
      ih = Bh(42913),
      Yh = Bh(2139),
      Qh = Bh(5858),
      Lh = Bh(43150),
      ph = Bh(2601),
      dh = Bh(2240),
      Ih = Bh(1364);

    function Jh(hh) {
      let {
        status: bh
      } = hh;
      return (0, Ih.jsx)("span", {
        className: nh()("LobbyManageStatus", {
          LobbyManageStatusRefused: !bh.ok
        }),
        children: (0, Ih.jsx)(ph.c, {
          text: bh.text
        })
      })
    }

    function Sh(hh) {
      let {
        names: bh,
        cap: Bh,
        filterFrom: Vh,
        moreLabel: kh,
        reveal: Oh = null,
        renderRow: vh
      } = hh;
      const {
        t: Zh
      } = (0, oh.D)(), [Rh, nh] = (0, xh.useState)(!1), [Wh, Hh] = (0, xh.useState)(""), th = Rh || null !== Oh && bh.indexOf(Oh) >= Bh, fh = (th || bh.length <= Bh) && null !== Vh && bh.length > Vh, Kh = Wh.trim().toLowerCase();
      let mh = th ? bh : bh.slice(0, Bh);
      return fh && "" !== Kh && (mh = mh.filter((hh => hh.toLowerCase().includes(Kh)))), (0, Ih.jsxs)(Ih.Fragment, {
        children: [fh && (0, Ih.jsx)(dh.b, {
          className: "LobbyManageFilter",
          placeholderText: Zh("lobbyManage:findName"),
          ariaLabel: Zh("lobbyManage:findName"),
          onValueChange: hh => {
            Hh(hh)
          }
        }), mh.length > 0 && (0, Ih.jsx)("div", {
          className: "PlayerRows",
          children: mh.map(((hh, bh) => vh(hh, mh.length - bh)))
        }), !th && bh.length > Bh && (0, Ih.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, Ih.jsx)(Xh.e, {
            label: (0, Ih.jsxs)(Ih.Fragment, {
              children: [kh, " ", (0, Ih.jsx)(Th.b, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              nh(!0)
            }
          })
        })]
      })
    }

    function ah(hh) {
      let {
        value: bh,
        placeholder: Bh,
        ariaLabel: Vh,
        maxLength: kh,
        wide: Oh = !1,
        onSave: vh
      } = hh;
      const Zh = (0, xh.useRef)(null),
        [Rh, oh] = (0, xh.useState)(0),
        Wh = (0, xh.useRef)(!0),
        Th = (0, xh.useRef)(null),
        Hh = (0, xh.useRef)({
          value: bh,
          onSave: vh
        });
      Hh.current = {
        value: bh,
        onSave: vh
      };
      const th = () => {
        const hh = Th.current;
        Th.current = null, null !== hh && hh !== Hh.current.value && Hh.current.onSave(hh).then((() => {
          Wh.current && oh((hh => hh + 1))
        }))
      };
      return (0, xh.useEffect)((() => {
        null === Th.current && Zh.current && (Zh.current.value = bh)
      }), [bh, Rh]), (0, xh.useEffect)((() => () => {
        Wh.current = !1, th()
      }), []), (0, Ih.jsx)("div", {
        className: nh()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: Oh
        }),
        onBlur: th,
        children: (0, Ih.jsx)(dh.b, {
          domRef: Zh,
          defaultValue: bh,
          placeholderText: Bh,
          ariaLabel: Vh,
          maxLength: kh,
          onValueChange: hh => {
            Th.current = hh
          },
          onEnter: th
        })
      })
    }
    const Nh = ["mod", "coOwner"],
      gh = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function Fh(hh) {
      var bh, Bh, kh, Oh;
      let {
        name: vh,
        place: Rh,
        openedIn: nh,
        isYou: Wh,
        manage: Hh,
        hiddenNames: th,
        zIndex: fh
      } = hh;
      const {
        t: Xh,
        selectedLanguage: ph
      } = (0, oh.D)(), [dh, Sh] = (0, xh.useState)(null), {
        state: ah
      } = Hh, Fh = `player:${vh}`, sh = (0, mh.d)(Rh, null !== ah.gamemodes), qh = Hh.statusOf(Fh), zh = Hh.isPending(Fh), ch = (0, Zh.f)(), Dh = Date.now(), jh = hh => {
        var bh, Bh;
        return null !== (bh = null === (Bh = (hh => ah.roles.find((bh => bh.role === hh)))(hh)) || void 0 === Bh ? void 0 : Bh.label) && void 0 !== bh ? bh : hh
      }, eh = hh => {
        const bh = gh[hh];
        return void 0 === bh ? void 0 : Xh(bh)
      }, Gh = "here" === Rh.section || "away" === Rh.section ? Rh.player : null, yh = null !== (bh = ch.get("role")) && void 0 !== bh ? bh : null === Gh || void 0 === Gh ? void 0 : Gh.role, Ph = "here" === Rh.section ? Rh.player.id : null, rh = (0, Ch.b)(vh), Uh = null === Ph ? null !== (Bh = (0, lh.d)(vh)) && void 0 !== Bh ? Bh : (0, ih.i)(vh, null) : (0, lh.g)(Ph, vh).playerSocialPreview, Ah = function() {
        Hh.send(...arguments)
      }, Mh = (hh, bh) => {
        ch.hold("role", hh, Hh.send({
          type: "setRole",
          name: vh,
          role: hh
        }, Fh, bh))
      };
      let Eh = null;
      if ("ban" === (null === dh || void 0 === dh ? void 0 : dh.kind)) Eh = Xh("lobbyManageEntry:banConfirm", {
        playerName: vh
      });
      else if ("role" === (null === dh || void 0 === dh ? void 0 : dh.kind)) {
        var uh;
        Eh = `${Xh("lobbyManage:roleConfirm",{playerName:vh,role:jh(dh.role)})} ${null!==(uh=eh(dh.role))&&void 0!==uh?uh:""}`
      } else if (qh) Eh = (0, Ih.jsx)(Jh, {
        status: qh
      });
      else if (Wh) Eh = Xh("lobbyManage:you");
      else if ("here" === Rh.section) "none" === Rh.player.role && Dh - Rh.player.at < 6e5 && (Eh = (0, Lh.d)(Xh, ph.code, "lobbyManage:joinedAgo", Rh.player.at, Dh));
      else if ("away" === Rh.section) {
        if (Rh.player.at > 0) {
          const hh = "kicked" === Rh.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          Eh = (0, Lh.d)(Xh, ph.code, hh, Rh.player.at, Dh)
        }
      } else "banned" === Rh.section ? null !== Rh.bannedAt && (Eh = (0, Lh.d)(Xh, ph.code, "lobbyManage:bannedAgo", Rh.bannedAt, Dh)) : "banned" === nh && (Eh = Xh("lobbyManageEntry:unbanned"));
      return (0, Ih.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": vh,
        children: (0, Ih.jsxs)(wh.g, {
          playerSocialPreview: Uh,
          isFriend: rh,
          onFriendRemoved: hh => {
            Yh.d.removeFriendFromState(hh)
          },
          status: Eh,
          opensProfileCard: !Wh && (0, lh.i)(!0, vh, th),
          zIndex: fh,
          children: [null !== dh && (0, Ih.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === dh.kind && (0, Ih.jsxs)(Kh.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                Sh(null), Ah({
                  type: "ban",
                  name: vh
                }, Fh)
              },
              children: [(0, Ih.jsx)(Th.b, {
                name: "gavel"
              }), (0, Ih.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: Xh("lobbyManageEntry:ban")
              })]
            }), "role" === dh.kind && (0, Ih.jsx)(Kh.c, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: dh.role
              },
              onClick: () => {
                Sh(null), Mh(dh.role)
              },
              children: Xh("lobbyManage:makeRole", {
                role: jh(dh.role)
              })
            }), (0, Ih.jsx)(Kh.f, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                Sh(null)
              },
              children: Xh("general:cancel")
            })]
          }), null === dh && (0, Ih.jsxs)(Ih.Fragment, {
            children: [(0, Ih.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [sh.gamemode && null !== Gh && (0, Ih.jsx)(Qh.e, {
                options: (null !== (kh = ah.gamemodes) && void 0 !== kh ? kh : []).map((hh => ({
                  value: hh.value,
                  label: (0, Lh.c)(Xh, hh.label, th)
                }))),
                value: null !== (Oh = ch.get("gamemode")) && void 0 !== Oh ? Oh : Gh.gamemode,
                disabled: zh,
                revealOnOpen: !0,
                onChange: hh => {
                  (0, Vh.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: hh.value
                  }), ch.hold("gamemode", hh.value, Hh.send({
                    type: "setGamemode",
                    name: vh,
                    gamemode: hh.value
                  }, Fh))
                }
              }), sh.roles.length > 0 && null !== Gh && (0, Ih.jsx)(Qh.e, {
                options: [...ah.roles].reverse().filter((hh => sh.roles.includes(hh.role))).map((hh => ({
                  value: hh.role,
                  label: hh.label
                }))),
                value: "none" === yh ? void 0 : yh,
                placeholder: Xh("lobbyManageEntry:giveRole"),
                disabled: zh,
                revealOnOpen: !0,
                onChange: hh => {
                  var bh;
                  (bh = hh.value) !== (null === Gh || void 0 === Gh ? void 0 : Gh.role) && (Nh.includes(bh) ? Sh({
                    kind: "role",
                    role: bh
                  }) : ((0, Vh.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: bh
                  }), Mh(bh, eh(bh))))
                }
              }), null !== sh.fixedRole && (0, Ih.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: jh(sh.fixedRole)
              })]
            }), (0, Ih.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [sh.kick && (0, Ih.jsxs)(Kh.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Xh("lobbyManageEntry:kick")} ${vh}`,
                disabled: zh,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  Ah({
                    type: "kick",
                    name: vh
                  }, Fh)
                },
                children: [(0, Ih.jsx)(Th.b, {
                  name: "person-falling-burst"
                }), (0, Ih.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Xh("lobbyManageEntry:kick")
                })]
              }), sh.ban && (0, Ih.jsxs)(Kh.U, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${Xh("lobbyManageEntry:ban")} ${vh}`,
                disabled: zh,
                padDestructive: !0,
                onClick: () => {
                  Sh({
                    kind: "ban"
                  })
                },
                children: [(0, Ih.jsx)(Th.b, {
                  name: "gavel"
                }), (0, Ih.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Xh("lobbyManageEntry:ban")
                })]
              }), sh.unban && (0, Ih.jsxs)(Kh.f, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${Xh("lobbyManageEntry:unban")} ${vh}`,
                disabled: zh,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  Ah({
                    type: "unban",
                    name: vh
                  }, Fh)
                },
                children: [(0, Ih.jsx)(Th.b, {
                  name: "user-unlock"
                }), (0, Ih.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: Xh("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var sh = Bh(3880);

    function qh(hh) {
      var bh, Bh, Vh, kh;
      let {
        manage: Oh,
        focusRequest: vh,
        onFocused: Zh
      } = hh;
      const {
        t: Rh
      } = (0, oh.D)(), nh = (0, fh.m)("players"), Wh = (0, fh.m)("hiddenPlayerNames"), Hh = (0, xh.useRef)(null), {
        state: th
      } = Oh, wh = null === nh.localId ? null : null !== (bh = null === (Bh = nh.byId[nh.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, [lh] = (0, xh.useState)((() => (0, mh.k)(th, wh))), Ch = (0, mh.g)(lh, th, wh), [ih, Yh] = (0, xh.useState)(!1), Qh = (0, mh.c)(th, wh), Lh = Oh.statusOf("kickAll");
      (0, xh.useEffect)((() => {
        var hh, bh;
        if (null === vh) return;
        const Bh = null === (hh = Hh.current) || void 0 === hh ? void 0 : hh.querySelector(`[data-lobby-manage-row="${CSS.escape(vh.name)}"]`);
        null === Bh || void 0 === Bh || Bh.scrollIntoView({
          block: "center"
        }), null === Bh || void 0 === Bh || null === (bh = Bh.querySelector(".ProfilePreview")) || void 0 === bh || bh.focus({
          preventScroll: !0
        }), Zh(vh.seq)
      }), [null === vh || void 0 === vh ? void 0 : vh.seq]);
      const ph = hh => (bh, Bh) => (0, Ih.jsx)(Fh, {
        name: bh,
        place: (0, mh.b)(th, bh),
        openedIn: hh,
        isYou: bh === wh,
        manage: Oh,
        hiddenNames: Wh,
        zIndex: Bh
      }, bh);
      return (0, Ih.jsxs)("div", {
        ref: Hh,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [Ch.here.length > 0 && (0, Ih.jsxs)(sh.e, {
          className: "LobbyManageBox",
          children: [(0, Ih.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, Ih.jsx)(Xh.e, {
              label: Rh("lobbyManage:here"),
              meta: th.here.length
            }), Qh >= mh.h && !ih && (0, Ih.jsxs)(Kh.U, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: Oh.isPending("kickAll"),
              onClick: () => {
                Yh(!0)
              },
              children: [(0, Ih.jsx)(Th.b, {
                name: "person-falling-burst"
              }), " ", Rh("lobbyManage:kickAll")]
            })]
          }), ih && Qh >= mh.h && (0, Ih.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, Ih.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: Rh("lobbyManage:kickAllConfirm", {
                count: Qh
              })
            }), (0, Ih.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, Ih.jsx)(Kh.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  Yh(!1), Oh.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: Rh("lobbyManage:kickAll")
              }), (0, Ih.jsx)(Kh.f, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  Yh(!1)
                },
                children: Rh("general:cancel")
              })]
            })]
          }), Lh && (0, Ih.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, Ih.jsx)(Jh, {
              status: Lh
            })
          }), (0, Ih.jsx)(Sh, {
            names: Ch.here,
            cap: Ch.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: ph("here")
          })]
        }), Ch.away.length > 0 && (0, Ih.jsxs)(sh.e, {
          className: "LobbyManageBox",
          children: [(0, Ih.jsx)(Xh.e, {
            label: Rh("lobbyManage:notHere"),
            meta: Ch.away.length
          }), (0, Ih.jsx)(Sh, {
            names: Ch.away,
            cap: 5,
            filterFrom: null,
            moreLabel: Rh("lobbyManage:allCount", {
              count: Ch.away.length
            }),
            reveal: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.name) && void 0 !== Vh ? Vh : null,
            renderRow: ph("away")
          })]
        }), Ch.banned.length > 0 && (0, Ih.jsxs)(sh.e, {
          className: "LobbyManageBox",
          children: [(0, Ih.jsx)(Xh.e, {
            label: Rh("lobbyManage:banned"),
            meta: Ch.banned.length
          }), (0, Ih.jsx)(Sh, {
            names: Ch.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: Rh("lobbyManage:allCount", {
              count: Ch.banned.length
            }),
            reveal: null !== (kh = null === vh || void 0 === vh ? void 0 : vh.name) && void 0 !== kh ? kh : null,
            renderRow: ph("banned")
          })]
        })]
      })
    }
    var zh = Bh(8533),
      ch = Bh(42899),
      Dh = Bh(42911),
      jh = Bh(42908),
      eh = Bh(42905),
      Gh = Bh(3118),
      yh = Bh(42916),
      Ph = Bh(42921);

    function rh(hh) {
      const bh = new Set;
      for (const Bh of hh) bh.add(Bh.toLowerCase());
      return bh
    }

    function Uh(hh) {
      var bh, Bh;
      let {
        state: Vh,
        lobbyName: kh,
        listed: Oh,
        isListed: vh,
        ZC: Zh,
        kS: Rh,
        statusOf: nh
      } = hh;
      const {
        t: Wh,
        selectedLanguage: Th
      } = (0, oh.D)(), Hh = (0, Yh.n)(), th = (0, fh.m)("players"), Kh = null === th.localId ? null : null !== (bh = null === (Bh = th.byId[th.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, mh = (0, xh.useMemo)((() => (0, eh.j)(Hh.friends, kh, Vh.here.map((hh => hh.name)))), [Hh.friends, kh, Vh.here]), wh = new Map(mh.map((hh => [hh.friend.name.toLowerCase(), hh]))), Ch = function(hh) {
        let {
          refused: bh,
          listed: Bh,
          here: xh,
          friends: Vh,
          excluded: kh
        } = hh;
        const Oh = rh(kh),
          vh = hh => hh.filter((hh => {
            const bh = hh.toLowerCase();
            return !Oh.has(bh) && (Oh.add(bh), !0)
          }));
        return {
          added: [],
          refused: vh(bh),
          listed: vh(Bh),
          suggested: vh([...xh, ...Vh])
        }
      }({
        refused: Vh.refused.map((hh => hh.name)),
        listed: Oh,
        here: Vh.here.map((hh => hh.name)),
        friends: mh.flatMap((hh => "here" === hh.place ? [] : [hh.friend.name])),
        excluded: [...null === Kh ? [] : [Kh], ...[...Vh.here, ...Vh.away].flatMap((hh => "none" === hh.role || (0, eh.l)(Oh, hh.name) ? [] : [hh.name]))]
      }), [Qh] = (0, xh.useState)(Ch), [ph, dh] = (0, xh.useState)([]), ah = function(hh, bh, Bh) {
        const xh = rh(Bh),
          Vh = rh([...Bh, ...hh.refused, ...hh.listed, ...hh.suggested]),
          kh = Bh => [...hh[Bh].filter((hh => !xh.has(hh.toLowerCase()))), ...bh[Bh].filter((hh => {
            const bh = hh.toLowerCase();
            return !Vh.has(bh) && (Vh.add(bh), !0)
          }))];
        return {
          added: [...Bh],
          refused: kh("refused"),
          listed: kh("listed"),
          suggested: kh("suggested")
        }
      }(Qh, Ch, ph), Nh = (hh, bh) => {
        var Bh, xh;
        const kh = hh.toLowerCase(),
          Oh = wh.get(kh),
          Rh = Vh.here.find((hh => hh.name.toLowerCase() === kh)),
          oh = Vh.refused.find((hh => hh.name.toLowerCase() === kh)),
          Hh = null !== (Bh = null === nh || void 0 === nh ? void 0 : nh(hh)) && void 0 !== Bh ? Bh : null;
        let th = null;
        Hh ? th = (0, Ih.jsx)(Jh, {
          status: Hh
        }) : oh ? th = (0, Lh.d)(Wh, Th.code, "lobbyManage:triedToJoinAgo", oh.at, Date.now()) : Oh && Rh ? th = Wh("lobbyManage:friendHere") : Oh ? th = "online" === Oh.place ? Wh("lobbyManage:friendOnline") : Wh("lobbyManage:friend") : Rh && (th = Wh("lobbyManage:hereStatus"));
        let fh = null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.friend) && void 0 !== xh ? xh : (0, ih.i)(hh, null);
        return !Oh && null !== Rh && void 0 !== Rh && Rh.id && (fh = (0, lh.g)(Rh.id, Rh.name).playerSocialPreview), (0, Ih.jsx)(yh.d, {
          playerSocialPreview: fh,
          isFriend: void 0 !== Oh,
          hideFriendBadge: !0,
          status: th,
          zIndex: bh,
          pW: {
            on: vh(hh),
            onChange: bh => {
              Zh(hh, bh)
            }
          }
        }, kh)
      }, gh = [...ah.added, ...ah.refused];
      return (0, Ih.jsxs)(sh.e, {
        className: "LobbyManageBox",
        children: [(0, Ih.jsx)(Xh.e, {
          label: Wh("worldSocial:whitelist"),
          meta: Oh.length
        }), (0, Ih.jsx)(Ph.e, {
          label: Wh("lobbyManage:add"),
          icon: "user-check",
          placeholder: Wh("socialBar:enterPlayerName"),
          onSubmit: async hh => {
            const bh = await Rh(hh);
            return bh.ok && dh((bh => [hh, ...bh])), bh
          }
        }), gh.length > 0 && (0, Ih.jsx)("div", {
          className: "PlayerRows",
          children: gh.map(((hh, bh) => Nh(hh, gh.length - bh)))
        }), (0, Ih.jsx)(Sh, {
          names: ah.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: Wh("lobbyManage:allOnWhitelist", {
            count: ah.listed.length
          }),
          renderRow: Nh
        }), (0, Ih.jsx)(Sh, {
          names: ah.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: Wh("lobbyManage:allCount", {
            count: ah.suggested.length
          }),
          renderRow: Nh
        })]
      })
    }

    function Ah(hh) {
      let {
        manage: bh,
        listing: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), kh = (hh, Bh) => ((0, Vh.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: hh
      }), bh.send({
        type: "setListing",
        field: hh,
        value: Bh
      }, `listing:${hh}`)), Oh = hh => {
        const Bh = bh.statusOf(`listing:${hh}`);
        return Bh && !Bh.ok && (0, Ih.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, Ih.jsx)(Jh, {
            status: Bh
          })
        })
      };
      return (0, Ih.jsxs)(sh.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, Ih.jsx)(Xh.e, {
          label: xh("lobbyManage:inWorldsList")
        }), (0, Ih.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ih.jsx)("div", {
            className: "SliderText",
            children: xh("lobbyManage:description")
          }), (0, Ih.jsx)(ah, {
            value: Bh.description,
            ariaLabel: xh("lobbyManage:description"),
            wide: !0,
            onSave: hh => kh("description", hh)
          })]
        }), Oh("description"), (0, Ih.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ih.jsx)("div", {
            className: "SliderText",
            children: xh("lobbyManage:emojis")
          }), (0, Ih.jsx)(ah, {
            value: Bh.emojis,
            ariaLabel: xh("lobbyManage:emojis"),
            onSave: hh => kh("emojis", hh)
          })]
        }), Oh("emojis"), (0, Ih.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, Ih.jsx)("div", {
            className: "SliderText",
            children: xh("lobbyManage:colour")
          }), (0, Ih.jsx)(Mh, {
            value: Bh.colour,
            ariaLabel: xh("lobbyManage:colour"),
            onSave: hh => {
              kh("colour", hh)
            }
          })]
        }), Oh("colour")]
      })
    }

    function Mh(hh) {
      let {
        value: bh,
        ariaLabel: Bh,
        onSave: Vh
      } = hh;
      const kh = (0, xh.useRef)(null),
        Oh = (0, xh.useRef)({
          value: bh,
          onSave: Vh
        });
      Oh.current = {
        value: bh,
        onSave: Vh
      };
      const vh = (0, xh.useRef)(null),
        Zh = (0, xh.useRef)(!1),
        Rh = hh => {
          Zh.current && hh.value !== Oh.current.value && hh.value !== vh.current && (vh.current = hh.value, Oh.current.onSave(hh.value))
        };
      return (0, xh.useEffect)((() => {
        kh.current && document.activeElement !== kh.current && (kh.current.value = bh)
      }), [bh]), (0, xh.useEffect)((() => {
        const hh = kh.current,
          bh = () => {
            Rh(hh)
          };
        return hh.addEventListener("change", bh), () => {
          hh.removeEventListener("change", bh), Rh(hh)
        }
      }), []), (0, Ih.jsx)("input", {
        ref: kh,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: bh,
        "aria-label": Bh,
        onInput: () => {
          Zh.current = !0
        },
        onBlur: hh => {
          Rh(hh.currentTarget)
        }
      })
    }

    function Eh(hh) {
      let {
        manage: bh
      } = hh;
      const {
        lobbyName: Bh,
        shownLobbyName: xh
      } = (0, fh.m)("connectedGame");
      return bh.state.you.canSetVisibility && null !== Bh ? (0, Ih.jsx)(hb, {
        manage: bh,
        lobbyName: Bh,
        worldCode: null !== xh && void 0 !== xh ? xh : Bh
      }, Bh) : (0, Ih.jsx)(bb, {
        manage: bh,
        lobbyName: null !== Bh && void 0 !== Bh ? Bh : ""
      })
    }

    function uh(hh) {
      return hh.map((hh => hh.toLowerCase())).sort().join(",")
    }

    function hb(hh) {
      var bh;
      let {
        manage: Bh,
        lobbyName: kh,
        worldCode: Oh
      } = hh;
      const {
        t: vh
      } = (0, oh.D)(), {
        settings: Zh,
        loading: Rh,
        change: nh,
        retry: Wh,
        refresh: Th
      } = (0, ch.k)(kh), th = (0, Yh.n)(), {
        state: fh
      } = Bh, mh = (0, xh.useRef)(Zh);
      mh.current = Zh;
      const wh = uh(null !== (bh = fh.whitelist) && void 0 !== bh ? bh : []),
        lh = null !== fh.whitelist;
      (0, xh.useEffect)((() => {
        const hh = mh.current;
        null !== hh && (hh.visibility !== fh.visibility || lh && uh(hh.whitelist) !== wh) && Th()
      }), [fh.visibility, wh, lh, Th]);
      const Ch = async (hh, bh) => {
        let Bh = null;
        return await nh(hh, bh, {
          quiet: !0,
          onAnswer: hh => {
            Bh = hh
          }
        }), Bh
      }, ih = (hh, bh) => {
        null !== bh && "error" in bh && Bh.showStatus(hh, {
          ok: !1,
          text: [vh(bh.error)]
        })
      }, Qh = async hh => {
        if (null === Zh || hh === Zh.visibility) return;
        (0, Vh.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: hh
        });
        const bh = "whitelist" === hh ? (0, eh.g)((0, eh.j)(th.friends, kh, fh.here.map((hh => hh.name))), Gh.f.getRecentlyInvited(kh), Zh.whitelist) : [],
          Bh = await Ch({
            setVisibility: hh
          }, (bh => ({
            ...bh,
            visibility: hh
          })));
        ih("mode", Bh), null === Bh || "error" in Bh || await (async hh => {
          for (const bh of (0, eh.n)(hh, zh.D))
            if (!await nh({
                whitelistAdd: bh
              }, (hh => (0, eh.q)(hh, bh, !0)))) return !1;
          return !0
        })(bh)
      }, Lh = (0, xh.useMemo)((() => {
        var hh;
        if (null === Zh) return [];
        const bh = null !== (hh = fh.whitelist) && void 0 !== hh ? hh : [];
        return [...bh.filter((hh => (0, eh.l)(Zh.whitelist, hh))), ...Zh.whitelist.filter((hh => !(0, eh.l)(bh, hh)))]
      }), [Zh, fh.whitelist]), ph = Bh.statusOf("mode");
      return (0, Ih.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Ih.jsxs)(sh.e, {
          className: "LobbyManageBox",
          children: [(0, Ih.jsx)(Xh.e, {
            label: vh("worldSocial:whoCanJoin")
          }), null === Zh && Rh && (0, Ih.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Ih.jsx)(Hh.c, {})
          }), null === Zh && !Rh && (0, Ih.jsx)(Kh.f, {
            className: "SmallTextLight",
            onClick: Wh,
            children: vh("worldSocial:loadFailed")
          }), null !== Zh && (0, Ih.jsx)(Dh.b, {
            visibility: Zh.visibility,
            onPick: hh => {
              Qh(hh)
            }
          }), ph && (0, Ih.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, Ih.jsx)(Jh, {
              status: ph
            })
          }), null !== Zh && "private" !== Zh.visibility && (0, Ih.jsx)(jh.e, {
            worldCode: Oh,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === Zh || void 0 === Zh ? void 0 : Zh.visibility) && (0, Ih.jsx)(Uh, {
          state: fh,
          lobbyName: kh,
          listed: Lh,
          isListed: hh => (0, eh.l)(Zh.whitelist, hh),
          ZC: (hh, bh) => {
            (0, Vh.reportAnalyticsClick)(bh ? {
              id: "lobby_manage.whitelist_add",
              value: "pW"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), Ch(bh ? {
              whitelistAdd: [hh]
            } : {
              whitelistRemove: hh
            }, (Bh => (0, eh.q)(Bh, [hh], bh))).then((bh => {
              ih(`whitelist:${hh.toLowerCase()}`, bh)
            }))
          },
          kS: async hh => {
            (0, Vh.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const bh = await Ch({
              whitelistAdd: [hh]
            }, (bh => (0, eh.q)(bh, [hh], !0)));
            return null === bh ? {
              ok: !1,
              error: vh("worldSocial:changeFailed")
            } : "error" in bh ? {
              ok: !1,
              error: vh(bh.error)
            } : (0, eh.l)(bh.notFound, hh) ? {
              ok: !1,
              error: vh("lobbyManage:noPlayerCalled", {
                playerName: hh
              })
            } : {
              ok: !0
            }
          },
          statusOf: hh => Bh.statusOf(`whitelist:${hh.toLowerCase()}`)
        }), "public" === (null === Zh || void 0 === Zh ? void 0 : Zh.visibility) && null !== fh.listing && (0, Ih.jsx)(Ah, {
          manage: Bh,
          listing: fh.listing
        })]
      })
    }

    function bb(hh) {
      var bh;
      let {
        manage: Bh,
        lobbyName: xh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), {
        state: Oh
      } = Bh, vh = (0, Zh.f)(), Rh = null !== (bh = Oh.whitelist) && void 0 !== bh ? bh : [];
      return (0, Ih.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, Ih.jsxs)(sh.e, {
          className: "LobbyManageBox",
          children: [(0, Ih.jsx)(Xh.e, {
            label: kh("worldSocial:whoCanJoin")
          }), (0, Ih.jsx)("div", {
            className: "LobbyManageModeText",
            children: kh(`worldSocial:${Oh.visibility}`)
          })]
        }), "whitelist" === Oh.visibility && Oh.you.canEditWhitelist && (0, Ih.jsx)(Uh, {
          state: Oh,
          lobbyName: xh,
          listed: Rh,
          isListed: hh => {
            var bh;
            return null !== (bh = vh.get(hh.toLowerCase())) && void 0 !== bh ? bh : (0, eh.l)(Rh, hh)
          },
          ZC: (hh, bh) => {
            (0, Vh.reportAnalyticsClick)(bh ? {
              id: "lobby_manage.whitelist_add",
              value: "pW"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const xh = hh.toLowerCase();
            vh.hold(xh, bh, Bh.send(bh ? {
              type: "whitelistAdd",
              names: [hh]
            } : {
              type: "whitelistRemove",
              name: hh
            }, `whitelist:${xh}`))
          },
          kS: async hh => {
            (0, Vh.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const bh = await Bh.send({
              type: "whitelistAdd",
              names: [hh]
            }, "whitelist-field");
            return bh.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, Ih.jsx)(ph.c, {
                text: bh.message
              })
            }
          },
          statusOf: hh => Bh.statusOf(`whitelist:${hh.toLowerCase()}`)
        }), "public" === Oh.visibility && null !== Oh.listing && (0, Ih.jsx)(Ah, {
          manage: Bh,
          listing: Oh.listing
        })]
      })
    }
    var Bb = Bh(10949),
      xb = Bh(1815);
    const Vb = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const kb = (0, xh.memo)((function(hh) {
      var bh;
      let {
        rule: Bh,
        value: xh,
        status: Vh,
        pending: kh,
        hiddenNames: Oh,
        rM: vh,
        onAction: Zh
      } = hh;
      const {
        t: Rh
      } = (0, oh.D)(), nh = hh => vh(Bh, hh), Wh = (hh, bh) => {
        Zh(Bh, hh, bh)
      }, Th = (0, Lh.c)(Rh, Bh.label, Oh), Hh = Bh.info ? (0, Lh.c)(Rh, Bh.info, Oh) : void 0, th = Bh.placeholder ? (0, Lh.c)(Rh, Bh.placeholder, Oh) : void 0, fh = (null !== (bh = Bh.options) && void 0 !== bh ? bh : []).map((hh => ({
        value: hh.value,
        label: (0, Lh.c)(Rh, hh.label, Oh)
      }))), Xh = Math.max(0, ...fh.map((hh => function(hh) {
        let bh = 0;
        for (const Bh of hh) bh += Vb.test(Bh) ? 2 : 1;
        return bh
      }(hh.label)))), mh = Vh && (0, Ih.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, Ih.jsx)(Jh, {
          status: Vh
        })
      }), wh = (0, Ih.jsxs)("div", {
        className: "SliderText",
        children: [Th, void 0 !== Hh && (0, Ih.jsx)(xb.b, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: Hh
        })]
      });
      return "toggle" === Bh.kind ? (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(Bb.b, {
          label: Th,
          checked: !0 === xh,
          circleInfoText: Hh,
          disabled: kh,
          onClick: nh
        }), mh]
      }) : "choice" === Bh.kind && fh.length <= 3 ? (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(Bb.f, {
          label: Th,
          options: fh,
          value: String(xh),
          circleInfoText: Hh,
          onChange: nh
        }), mh]
      }) : (0, Ih.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [wh, "choice" === Bh.kind && (0, Ih.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": Xh
          },
          children: (0, Ih.jsx)(Qh.e, {
            options: fh,
            value: String(xh),
            disabled: kh,
            revealOnOpen: !0,
            onChange: hh => {
              nh(hh.value)
            }
          })
        }), ("number" === Bh.kind || "text" === Bh.kind) && (0, Ih.jsx)(ah, {
          value: null === xh ? "" : String(xh),
          placeholder: th,
          ariaLabel: Th,
          onSave: hh => {
            const bh = hh.trim(),
              xh = Number(bh);
            return nh("number" === Bh.kind && "" !== bh && Number.isFinite(xh) ? xh : bh)
          }
        }), "action" === Bh.kind && (0, Ih.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [fh.length > 3 && (0, Ih.jsx)(Qh.e, {
            options: fh,
            value: {
              value: "",
              label: null !== th && void 0 !== th ? th : Th
            },
            disabled: kh,
            revealOnOpen: !0,
            onChange: hh => {
              Wh(hh.value)
            }
          }), fh.length > 0 && fh.length <= 3 && fh.map((hh => (0, Ih.jsx)(Kh.f, {
            className: "SmallTextLight",
            disabled: kh,
            onClick: () => {
              Wh(hh.value)
            },
            children: hh.label
          }, hh.value))), 0 === fh.length && (0, Ih.jsx)(Kh.f, {
            className: "SmallTextLight",
            disabled: kh,
            onClick: () => {
              Wh()
            },
            children: null !== th && void 0 !== th ? th : Th
          })]
        }), "names" === Bh.kind && (0, Ih.jsx)(Ob, {
          names: Array.isArray(xh) ? xh : [],
          pending: kh,
          onAction: Wh
        }), mh]
      })
    }));

    function Ob(hh) {
      let {
        names: bh,
        pending: Bh,
        onAction: Vh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = (0, xh.useRef)(null), [vh, Zh] = (0, xh.useState)(""), Rh = () => {
        const hh = vh.trim();
        "" !== hh && (Vh(hh, "add"), Oh.current && (Oh.current.value = ""), Zh(""))
      };
      return (0, Ih.jsxs)("div", {
        className: "LobbyManageNames",
        children: [bh.map((hh => (0, Ih.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, Ih.jsx)("span", {
            className: "LobbyManageNameText",
            children: hh
          }), (0, Ih.jsx)(Kh.f, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: kh("lobbyManage:removeName", {
              name: hh
            }),
            disabled: Bh,
            onClick: () => {
              Vh(hh, "remove")
            },
            children: (0, Ih.jsx)(Th.b, {
              name: "xmark"
            })
          })]
        }, hh))), (0, Ih.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, Ih.jsx)(dh.b, {
            domRef: Oh,
            placeholderText: kh("lobbyManage:namePlaceholder"),
            ariaLabel: kh("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: hh => {
              Zh(hh)
            },
            onEnter: Rh
          }), (0, Ih.jsx)(Kh.f, {
            className: "SmallTextLight",
            disabled: Bh || "" === vh.trim(),
            onClick: Rh,
            children: kh("lobbyManage:addHere")
          })]
        })]
      })
    }
    const vb = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function Zb(hh, bh) {
      return vb.map((Bh => {
        let {
          group: xh,
          title: Vh
        } = Bh;
        const kh = hh.filter((hh => hh.group === xh && void 0 === hh.parent)).map((Bh => {
          const xh = !0 === bh(Bh) ? hh.filter((hh => hh.parent === Bh.key)) : [];
          return {
            rule: Bh,
            children: xh
          }
        }));
        return {
          group: xh,
          title: Vh,
          items: kh
        }
      }))
    }

    function Rb(hh) {
      return hh.flatMap((hh => {
        let {
          items: bh
        } = hh;
        return bh.flatMap((hh => {
          let {
            rule: bh,
            children: Bh
          } = hh;
          return [bh, ...Bh]
        }))
      }))
    }

    function nb(hh) {
      let {
        manage: bh,
        rowsShown: Bh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = (0, fh.m)("hiddenPlayerNames"), {
        rules: vh
      } = bh.state, Rh = (0, Zh.f)(), nh = hh => {
        const bh = Rh.get(hh.key);
        return void 0 === bh ? hh.value : bh
      }, Wh = Zb(vh, nh), [Th] = (0, xh.useState)((() => Rb(Wh).map((hh => hh.key)))), Hh = Bh === 1 / 0 ? null : new Set(Th.slice(0, Bh)), th = hh => null === Hh || Hh.has(hh.key), {
        hold: Kh
      } = Rh, mh = (0, xh.useCallback)(((hh, Bh) => {
        (0, Vh.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: hh.key
        });
        const xh = bh.send({
          type: "setRule",
          key: hh.key,
          value: Bh
        }, `rule:${hh.key}`);
        return Kh(hh.key, Bh, xh), xh
      }), [bh, Kh]), wh = (0, xh.useCallback)(((hh, Bh, xh) => {
        (0, Vh.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: hh.key
        }), bh.send({
          type: "ruleAction",
          key: hh.key,
          ...void 0 === Bh ? {} : {
            arg: Bh
          },
          ...void 0 === xh ? {} : {
            op: xh
          }
        }, `rule:${hh.key}`, void 0 === xh ? kh("lobbyManage:setJustNow") : void 0)
      }), [bh, kh]), lh = hh => {
        const Bh = `rule:${hh.key}`;
        return (0, Ih.jsx)(kb, {
          rule: hh,
          value: nh(hh),
          status: bh.statusOf(Bh),
          pending: bh.isPending(Bh),
          hiddenNames: Oh,
          rM: mh,
          onAction: wh
        }, hh.key)
      };
      return (0, Ih.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: Wh.map((hh => {
          let {
            group: bh,
            title: Bh,
            items: Vh
          } = hh;
          const Oh = Vh.filter((hh => {
            let {
              rule: bh
            } = hh;
            return th(bh)
          }));
          return 0 === Oh.length ? null : (0, Ih.jsxs)(xh.Fragment, {
            children: [(0, Ih.jsx)(Xh.e, {
              label: kh(Bh)
            }), Oh.map((hh => {
              let {
                rule: bh,
                children: Bh
              } = hh;
              return 0 === Bh.length ? lh(bh) : (0, Ih.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [lh(bh), Bh.filter(th).map(lh)]
              }, bh.key)
            }))]
          }, bh)
        }))
      })
    }
    var ob = Bh(39557),
      Wb = Bh(39554);

    function Tb(hh) {
      let {
        sectionRef: bh,
        held: Bh,
        heading: xh,
        children: Vh
      } = hh;
      return (0, Ih.jsxs)("section", {
        ref: bh,
        className: "ScrollSection",
        "data-pad-initial-area": Bh || void 0,
        children: [xh && (0, Ih.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Bh || void 0,
          "data-pad-unavailable": Bh || void 0,
          children: (0, Ih.jsx)(Xh.e, {
            label: xh
          })
        }), Vh]
      })
    }
    var Hb = Bh(44987);
    const tb = {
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
      fb = 5,
      Xb = (0, xh.memo)((function(hh) {
        let {
          page: bh,
          manage: Bh,
          leaderboard: Vh,
          focusRequest: kh,
          onFocused: Oh,
          ruleRowsShown: vh
        } = hh;
        return "leaderboard" === bh ? (0, Ih.jsx)(xh.Suspense, {
          fallback: (0, Ih.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Ih.jsx)(Hh.c, {})
          }),
          children: Vh
        }) : "joining" === bh ? (0, Ih.jsx)(Eh, {
          manage: Bh
        }) : "rules" === bh ? (0, Ih.jsx)(nb, {
          manage: Bh,
          rowsShown: vh
        }) : (0, Ih.jsx)(qh, {
          manage: Bh,
          focusRequest: kh,
          onFocused: Oh
        })
      }));

    function Kb(hh) {
      let {
        page: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)(), xh = tb[bh];
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(Th.b, {
          name: xh.icon
        }), " ", Bh(xh.title)]
      })
    }

    function mb(hh) {
      var bh;
      const {
        t: Bh
      } = (0, oh.D)(), {
        pages: kh,
        landing: Oh
      } = hh, vh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), [Th] = (0, xh.useState)(null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.page) && void 0 !== bh ? bh : null), Hh = null !== Th && kh.includes(Th) ? [Th, ...kh.filter((hh => hh !== Th))] : kh, [fh] = (0, xh.useState)((() => {
        const bh = Rb(Zb(hh.manage.state.rules, (hh => hh.value)));
        return Math.max(1, Math.ceil(bh.length / fb))
      })), Xh = Hh.flatMap((hh => "rules" === hh ? Array(fh).fill(hh) : [hh])), Kh = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)(hh), kh = Bh >= bh;
        return kh && Bh !== 1 / 0 && Vh(1 / 0), (0, xh.useLayoutEffect)((() => {
          if (kh) return;
          let hh = !0;
          return (0, th.g)().then((() => {
            hh && Vh((hh => hh + 1))
          })), () => {
            hh = !1
          }
        }), [Bh, kh]), kh ? 1 / 0 : Bh
      }(1, Xh.length), mh = Xh.slice(0, Kh), wh = new Set(mh), lh = Kh < Xh.length, Ch = lh ? mh.filter((hh => "rules" === hh)).length * fb : 1 / 0, ih = (0, xh.useRef)(hh.focusRequest);
      ih.current = hh.focusRequest;
      const Yh = (0, Hb.c)({
          pages: kh,
          bodyRef: vh,
          innerRef: Zh,
          tabsRef: Rh,
          mountedCount: Kh,
          lastMounted: lh ? Xh[Kh - 1] : null,
          placeFocused: hh => {
            const bh = document.activeElement,
              Bh = ih.current,
              xh = null === Bh ? null : hh.querySelector(`[data-lobby-manage-row="${CSS.escape(Bh.name)}"]`);
            return !!(bh instanceof HTMLElement && null !== xh && void 0 !== xh && xh.contains(bh)) && (bh.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        Qh = hh => {
          (0, Vh.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: hh
          }), Yh.jumpTo(hh)
        };
      (0, xh.useLayoutEffect)((() => {
        null !== Oh && kh.includes(Oh.page) && Qh(Oh.page)
      }), [null === Oh || void 0 === Oh ? void 0 : Oh.seq]);
      const {
        onFocused: Lh
      } = hh, {
        placeHeld: ph
      } = Yh, dh = (0, xh.useCallback)((hh => {
        ph(), Lh(hh)
      }), [Lh]);
      return (0, Ih.jsx)(Wb.d, {
        children: (0, Ih.jsxs)("div", {
          ref: vh,
          className: "LobbyManage",
          ...Yh.scrollerProps,
          children: [kh.length > 1 && (0, Ih.jsx)(ob.d, {
            tabs: kh.map((hh => ({
              value: hh,
              icon: tb[hh].icon,
              label: Bh(tb[hh].title)
            }))),
            value: Yh.lit,
            ariaLabel: Bh("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Qh,
            rowRef: Rh
          }), (0, Ih.jsx)(Wh.d, {}), (0, Ih.jsx)("div", {
            ref: Zh,
            className: nh()("ScrollSections", {
              Staging: lh
            }),
            children: kh.filter((hh => wh.has(hh))).map((bh => (0, Ih.jsx)(Tb, {
              sectionRef: Yh.sectionRef(bh),
              held: bh === Yh.held,
              heading: kh.length > 1 && (0, Ih.jsx)(Kb, {
                page: bh
              }),
              children: (0, Ih.jsx)(Xb, {
                page: bh,
                manage: hh.manage,
                leaderboard: hh.leaderboard,
                focusRequest: hh.focusRequest,
                onFocused: dh,
                ruleRowsShown: "rules" === bh ? Ch : 1 / 0
              })
            }, bh)))
          })]
        })
      })
    }

    function wb(hh) {
      return void 0 === (null === hh || void 0 === hh ? void 0 : hh.page) ? null : {
        page: hh.page,
        seq: hh.seq
      }
    }

    function lb(hh) {
      let {
        leaderboard: bh
      } = hh;
      const Bh = (0, Zh.b)(),
        Rh = (0, vh.l)((0, kh.d)()),
        nh = (0, Oh.j)(),
        [oh, Wh] = (0, xh.useState)((() => wb(nh))),
        [Th, Hh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        null === nh && (0, Vh.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, xh.useEffect)((() => {
        null !== nh && (Wh((hh => (null === hh || void 0 === hh ? void 0 : hh.seq) === nh.seq ? hh : wb(nh))), void 0 !== nh.focusName && "players" === nh.page ? Hh({
          name: nh.focusName,
          seq: nh.seq
        }) : (0, Oh.h)(nh.seq))
      }), [null === nh || void 0 === nh ? void 0 : nh.seq]), null === Bh ? null : (0, Ih.jsx)(mb, {
        pages: (0, vh.h)(Bh.state, Rh),
        manage: Bh,
        leaderboard: bh,
        focusRequest: Th,
        onFocused: Oh.h,
        landing: oh
      })
    }
  },
  42792: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      h: () => Zh
    });
    var xh = Bh(1950),
      Vh = Bh(2678),
      kh = Bh(2639);
    const Oh = 1e4;
    let vh = 0;

    function Zh(hh) {
      const bh = ++vh;
      return new Promise((Bh => {
        const vh = bh => {
            Zh(), clearTimeout(Rh), !1 === (null === bh || void 0 === bh ? void 0 : bh.ok) && (0, xh.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: hh.type
            }), Bh(bh)
          },
          Zh = Vh.c.subscribe("lobbyManage", (hh => {
            const Bh = function(hh, bh) {
              var Bh;
              return null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.results.find((hh => hh.requestId === bh))) && void 0 !== Bh ? Bh : null
            }(hh, bh);
            null !== Bh && vh(Bh)
          })),
          Rh = setTimeout((() => {
            vh(null)
          }), Oh);
        kh.gameBridge.send("lobbyManage", {
          ...hh,
          requestId: bh
        })
      }))
    }
    const Rh = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class nh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
        this.onChange = hh, this.sendAction = bh, this.pending = new Map, this.statuses = new Map
      }
      send(hh, bh, Bh) {
        var xh;
        return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
          var xh;
          const Vh = null !== hh && void 0 !== hh ? hh : {
              requestId: -1,
              ok: !1,
              message: Rh
            },
            kh = (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 1) - 1;
          kh > 0 ? this.pending.set(bh, kh) : this.pending.delete(bh);
          const Oh = !Vh.ok || Vh.message.length > 0 ? Vh.message : null === Bh ? null : [Bh];
          return null !== Oh && this.statuses.set(bh, {
            ok: Vh.ok,
            text: Oh,
            until: Date.now() + 4e3
          }), this.onChange(), Vh
        }))
      }
      show(hh, bh) {
        this.statuses.set(hh, {
          ...bh,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(hh) {
        for (const [bh, Bh] of this.statuses) Bh.until <= hh && this.statuses.delete(bh)
      }
      nextDeadline() {
        let hh = null;
        for (const Bh of this.statuses.values()) {
          var bh;
          hh = Math.min(null !== (bh = hh) && void 0 !== bh ? bh : 1 / 0, Bh.until)
        }
        return hh
      }
      statusOf(hh, bh) {
        const Bh = this.statuses.get(hh);
        return !Bh || Bh.until <= bh ? null : {
          ok: Bh.ok,
          text: Bh.text
        }
      }
      isPending(hh) {
        return this.pending.has(hh)
      }
    }
  },
  43150: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      d: () => Oh
    });
    var xh = Bh(133),
      Vh = Bh(1467);

    function kh(hh, bh, Bh) {
      return bh.map((bh => {
        if ("string" === typeof bh) return bh;
        const xh = "str" in bh ? bh.str : bh;
        return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
      })).join("")
    }

    function Oh(hh, bh, Bh, kh, Oh) {
      return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
        time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
      })
    }
  },
  42798: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => oh,
      d: () => nh,
      e: () => Rh,
      g: () => Oh,
      h: () => xh,
      k: () => kh
    });
    const xh = 2;

    function Vh(hh, bh, Bh) {
      const xh = hh.filter((hh => hh.name !== bh)),
        Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
        kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
      return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
    }

    function kh(hh, bh) {
      const Bh = hh.banned.map((hh => hh.name)),
        xh = new Set(Bh);
      return {
        here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
        away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
        banned: Bh
      }
    }

    function Oh(hh, bh, Bh) {
      const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
        Vh = kh(bh, Bh),
        Oh = bh => {
          const Bh = Vh[bh].filter((hh => !xh.has(hh)));
          for (const hh of Bh) xh.add(hh);
          return [...hh[bh], ...Bh]
        };
      return {
        here: Oh("here"),
        away: Oh("away"),
        banned: Oh("banned")
      }
    }

    function vh(hh, bh) {
      const Bh = hh.here.find((hh => hh.name === bh));
      if (Bh) return {
        section: "here",
        player: Bh
      };
      const xh = hh.banned.find((hh => hh.name === bh));
      if (xh) return {
        section: "banned",
        bannedAt: xh.at
      };
      const Vh = hh.away.find((hh => hh.name === bh));
      return Vh ? {
        section: "away",
        player: Vh
      } : {
        section: "gone"
      }
    }
    const Zh = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Rh(hh) {
      const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
      return bh.some((bh => bh !== hh.role)) ? bh : []
    }

    function nh(hh, bh) {
      if ("banned" === hh.section) return {
        ...Zh,
        unban: !0
      };
      if ("gone" === hh.section) return Zh;
      const {
        player: Bh
      } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
      return {
        gamemode: kh,
        roles: Vh,
        fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
        kick: xh && Bh.can.kick,
        ban: Bh.can.ban,
        unban: !1
      }
    }

    function oh(hh, bh) {
      return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
    }
  },
  43002: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      f: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(4869),
      kh = Bh(42792);

    function Oh() {
      const hh = (0, Vh.h)("lobbyManage"),
        [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0),
        [Oh] = (0, xh.useState)((() => new kh.e(Bh)));
      return (0, xh.useEffect)((() => {
        const hh = Oh.nextDeadline();
        if (null === hh) return;
        const bh = setTimeout((() => {
          Oh.expire(Date.now()), Bh()
        }), Math.max(0, hh - Date.now()));
        return () => {
          clearTimeout(bh)
        }
      })), (0, xh.useMemo)((() => null === hh ? null : {
        state: hh,
        send: (hh, bh, xh) => {
          const Vh = Oh.send(hh, bh, null !== xh && void 0 !== xh ? xh : null);
          return Bh(), Vh
        },
        statusOf: hh => Oh.statusOf(hh, Date.now()),
        showStatus: (hh, bh) => {
          Oh.show(hh, bh)
        },
        isPending: hh => Oh.isPending(hh)
      }), [hh, bh, Oh])
    }

    function vh() {
      const [hh, bh] = (0, xh.useState)(new Map);
      return {
        get: bh => hh.get(bh),
        hold: (0, xh.useCallback)(((hh, Bh, xh) => {
          bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
            bh((bh => {
              const Bh = new Map(bh);
              return Bh.delete(hh), Bh
            }))
          }))
        }), [])
      }
    }
  },
  44987: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh) {
      let {
        pages: bh,
        bodyRef: Bh,
        innerRef: Vh,
        tabsRef: kh,
        mountedCount: Oh,
        lastMounted: vh,
        placeFocused: Zh
      } = hh;
      const Rh = (0, xh.useRef)(new Map),
        [nh, oh] = (0, xh.useState)(null),
        Wh = (0, xh.useRef)(nh),
        Th = (0, xh.useRef)(0),
        [Hh, th] = (0, xh.useState)(bh[0]),
        fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
        Xh = (0, xh.useRef)(Zh);
      Xh.current = Zh;
      const Kh = hh => {
          Wh.current = hh, oh(hh)
        },
        mh = hh => {
          var bh;
          const xh = Bh.current,
            Vh = Rh.current.get(hh);
          void 0 !== Vh && (!0 !== (null === (bh = Xh.current) || void 0 === bh ? void 0 : bh.call(Xh, Vh)) && (null === Vh.previousElementSibling ? xh.scrollTop = 0 : Vh.scrollIntoView({
            block: "start"
          })), Th.current = xh.scrollTop)
        },
        wh = () => {
          null !== Wh.current && mh(Wh.current)
        },
        lh = () => {
          const hh = Bh.current,
            xh = hh.getBoundingClientRect().top,
            Vh = bh.map((hh => {
              var bh, Bh;
              return (null !== (bh = null === (Bh = Rh.current.get(hh)) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect().top) && void 0 !== bh ? bh : 1 / 0) - xh
            })),
            kh = null === vh && hh.scrollTop + hh.clientHeight >= hh.scrollHeight - 1;
          th(bh[function(hh, bh) {
            if (bh) return hh.length - 1;
            const Bh = hh.findLastIndex((hh => hh <= 1));
            return Math.max(0, Bh)
          }(Vh, kh)])
        },
        Ch = () => {
          null !== Wh.current && (Kh(null), lh())
        };
      (0, xh.useLayoutEffect)((() => {
        null === Wh.current || bh.includes(Wh.current) || Ch()
      })), (0, xh.useLayoutEffect)((() => {
        const hh = Wh.current;
        null !== hh && (null === vh || bh.indexOf(vh) < bh.indexOf(hh)) && mh(hh)
      }), [Oh]), (0, xh.useEffect)((() => {
        const hh = new ResizeObserver(wh);
        return hh.observe(Bh.current), hh.observe(Vh.current), () => {
          hh.disconnect()
        }
      }), []);
      const ih = (0, xh.useRef)(new Map);
      return {
        lit: fh,
        held: nh,
        jumpTo: hh => {
          Kh(hh), mh(hh)
        },
        placeHeld: wh,
        sectionRef: hh => {
          let bh = ih.current.get(hh);
          return void 0 === bh && (bh = bh => {
            bh ? Rh.current.set(hh, bh) : Rh.current.delete(hh)
          }, ih.current.set(hh, bh)), bh
        },
        scrollerProps: {
          onScroll: () => {
            null === Wh.current ? lh() : Math.abs(Bh.current.scrollTop - Th.current) > 1 && Ch()
          },
          onClick: hh => {
            var bh;
            null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
          },
          onFocus: hh => {
            var bh;
            const Bh = null === Wh.current ? null : Rh.current.get(Wh.current);
            !Bh || Bh.contains(hh.target) || null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
          }
        }
      }
    }
  },
  42921: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2240),
      vh = Bh(1924),
      Zh = Bh(1937),
      Rh = Bh(1835),
      nh = Bh(1364);

    function oh(hh) {
      let {
        label: bh,
        icon: Bh,
        placeholder: Vh,
        onSubmit: oh
      } = hh;
      const Wh = (0, xh.useRef)(null),
        [Th, Hh] = (0, xh.useState)(""),
        [th, fh] = (0, xh.useState)("Enter"),
        [Xh, Kh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        if ("Success" !== th && "Error" !== th) return;
        const hh = setTimeout((() => {
          "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
        }), "Success" === th ? 1e3 : 4e3);
        return () => {
          clearTimeout(hh)
        }
      }), [th]);
      const mh = () => {
        const hh = Th.trim();
        "" !== hh && "Enter" === th && (fh("Loading"), oh(hh).then((hh => {
          Wh.current && ("error" in hh ? null === hh.error ? fh("Enter") : (Kh(hh.error), fh("Error")) : fh("Success"))
        })))
      };
      return (0, nh.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: hh => {
          hh.target === Wh.current && "Escape" !== hh.key && hh.stopPropagation()
        },
        children: [(0, nh.jsxs)("div", {
          className: kh()("AddFriendBodyOverlay", `AddFriendBodyOverlay${th}`),
          children: ["Loading" === th && (0, nh.jsx)(Zh.c, {}), "Success" === th && (0, nh.jsx)(Rh.b, {
            name: "check"
          }), "Error" === th && Xh]
        }), (0, nh.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, nh.jsx)(Oh.b, {
            className: "PlayerSearchInput",
            domRef: Wh,
            maxLength: 32,
            placeholderText: Vh,
            ariaLabel: Vh,
            stopPropagation: !1,
            onValueChange: hh => {
              Hh(hh)
            },
            onEnter: mh
          }), (0, nh.jsxs)(vh.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== th || "" === Th.trim(),
            onClick: mh,
            children: [(0, nh.jsx)(Rh.b, {
              name: Bh
            }), " ", bh]
          })]
        })]
      })
    }
  },
  42911: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(1364);
    const Rh = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      nh = ["unlisted", "public", "whitelist", "private"];

    function oh(hh) {
      let {
        visibility: bh,
        onPick: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
      return (0, Zh.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Vh("worldSocial:whoCanJoin"),
        children: nh.map(((hh, xh) => {
          const Oh = hh === bh;
          return (0, Zh.jsxs)("button", {
            ref: hh => {
              oh.current[xh] = hh
            },
            type: "button",
            className: kh()("WorldSocialTile", {
              WorldSocialTileSelected: Oh
            }),
            "aria-pressed": Oh,
            tabIndex: Oh ? 0 : -1,
            onKeyDown: hh => {
              ((hh, bh) => {
                const Bh = "ArrowRight" === hh.key || "ArrowDown" === hh.key ? 1 : "ArrowLeft" === hh.key || "ArrowUp" === hh.key ? -1 : 0;
                var xh;
                0 !== Bh && (hh.preventDefault(), null === (xh = oh.current[(bh + Bh + nh.length) % nh.length]) || void 0 === xh || xh.focus())
              })(hh, xh)
            },
            onClick: () => {
              Bh(hh)
            },
            children: [(0, Zh.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Zh.jsx)(vh.b, {
                name: Rh[hh]
              })
            }), (0, Zh.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Zh.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Vh(`worldSocial:${hh}`)
              }), (0, Zh.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Vh(`worldSocial:${hh}Description`)
              })]
            })]
          }, hh)
        }))
      })
    }
  },
  42916: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(1467),
      Vh = Bh(3860),
      kh = Bh(7290),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        pW: bh,
        children: Bh,
        ...vh
      } = hh;
      const {
        t: Zh
      } = (0, xh.D)();
      return (0, Oh.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          bh.onChange(!bh.on)
        },
        children: (0, Oh.jsx)(Vh.g, {
          ...vh,
          opensProfileCard: !1,
          children: (0, Oh.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: hh => {
              hh.stopPropagation()
            },
            children: [Bh, (0, Oh.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Oh.jsx)(kh.c, {
                checked: bh.on,
                disabled: !1,
                ariaLabel: Zh("worldSocial:letJoin", {
                  playerName: vh.playerSocialPreview.name
                }),
                onChange: hh => {
                  bh.onChange(hh.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42908: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Kh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(2150),
      Zh = Bh(87),
      Rh = Bh(19),
      nh = Bh(1950),
      oh = Bh(6017),
      Wh = Bh(7226),
      Th = Bh(39615),
      Hh = Bh(1924),
      th = Bh(1835),
      fh = Bh(1546),
      Xh = Bh(1364);

    function Kh(hh) {
      let {
        worldCode: bh,
        message: Bh,
        discordInvite: Vh,
        pending: Kh
      } = hh;
      const {
        t: mh
      } = (0, Oh.D)(), {
        isTouchScreen: wh
      } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
      if (null !== Bh) return (0, Xh.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Xh.jsx)(th.b, {
          name: "lock"
        }), (0, Xh.jsx)("span", {
          children: Bh
        })]
      });
      const ph = Ch ? ih : bh,
        dh = lh && Ch && (0, oh.d)(),
        Ih = hh => {
          null !== ph && (0, oh.g)(ph, {
            useShareSheet: hh,
            shareText: mh("socialBar:worldLinkShareText"),
            onOutcome: hh => {
              if ((0, nh.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== hh || Ch ? hh : "code"
                }), "copied" === hh) Qh();
              else if ("failed" === hh) {
                var bh;
                null === (bh = Lh.current) || void 0 === bh || bh.focus(), vh.f.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Xh.jsxs)("div", {
        className: kh()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: dh
        }),
        children: [!Ch && (0, Xh.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: mh("worldSocial:worldCode")
        }), (0, Xh.jsx)(fh.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Lh,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ph && void 0 !== ph ? ph : "",
          "aria-label": mh(Ch ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: hh => {
            hh.currentTarget.select()
          }
        }), (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialCopy",
          disabled: Kh || null === ph,
          onClick: () => {
            Ih(!1)
          },
          children: [(0, Xh.jsx)(th.b, {
            name: Yh ? "check" : "copy"
          }), " ", mh(Yh ? "general:copied" : "general:copy")]
        }), Vh && (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialCopy",
          disabled: Kh,
          onClick: Wh.openDiscordInvite,
          children: [(0, Xh.jsx)(th.b, {
            name: "user-plus"
          }), " ", mh("general:invite")]
        }), dh && (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialShare",
          disabled: Kh || null === ph,
          onClick: () => {
            Ih(!0)
          },
          children: [(0, Xh.jsx)(th.b, {
            name: "up-from-bracket"
          }), " ", mh("worldSocial:share")]
        })]
      })
    }
  },
  42913: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Th,
      h: () => Wh,
      i: () => oh
    });
    var xh = Bh(391),
      Vh = Bh(1467),
      kh = Bh(2139),
      Oh = Bh(3860),
      vh = Bh(3306),
      Zh = Bh(1924),
      Rh = Bh(42916),
      nh = Bh(1364);

    function oh(hh, bh) {
      var Bh;
      return {
        isError: !1,
        name: hh,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== bh && void 0 !== bh ? bh : {},
        nameColour: null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.nameColour) && void 0 !== Bh ? Bh : xh.b,
        location: {
          status: "offline"
        }
      }
    }

    function Wh(hh) {
      let {
        player: bh,
        isFriend: Bh = !1,
        status: xh,
        showLocation: Zh = void 0 === xh,
        pW: oh,
        onSendFriendRequest: Wh,
        actions: Th,
        zIndex: Hh
      } = hh;
      const {
        t: th
      } = (0, Vh.D)();
      let fh = xh;
      null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
        children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
          socialPreview: bh
        }), (0, nh.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", th("worldSocial:canJoin")]
        })]
      }));
      const Xh = {
        playerSocialPreview: bh,
        isFriend: Bh,
        hideFriendBadge: !0,
        onFriendRemoved: Bh ? hh => {
          kh.d.removeFriendFromState(hh)
        } : void 0,
        status: fh,
        showLocation: Zh,
        onSendFriendRequest: Wh,
        zIndex: Hh
      };
      return oh ? (0, nh.jsx)(Rh.d, {
        ...Xh,
        pW: oh,
        children: Th
      }) : (0, nh.jsx)(Oh.g, {
        ...Xh,
        opensProfileCard: !1,
        children: Th || void 0
      })
    }

    function Th(hh) {
      let {
        row: bh,
        pW: Bh,
        canInvite: xh,
        pending: kh,
        invited: Oh,
        onInvite: vh,
        zIndex: Rh
      } = hh;
      const {
        t: oh
      } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
      return (0, nh.jsx)(Wh, {
        player: bh.friend,
        isFriend: !0,
        status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        pW: Bh,
        zIndex: Rh,
        actions: xh && (0, nh.jsx)(Th, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: kh || Oh,
          onClick: vh,
          ariaLabel: `${oh("worldSocial:invite")} ${bh.friend.name}`,
          children: oh(Oh ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42899: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      h: () => Zh,
      k: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(3127),
      kh = Bh(2678),
      Oh = Bh(1391),
      vh = Bh(2150);

    function Zh(hh) {
      const bh = {
        lobbyName: hh,
        answer: null,
        response: Vh.e.getSocialSettings(hh)
      };
      return bh.response.then((hh => {
        bh.answer = hh
      })), bh
    }
    const Rh = new Map;

    function nh(hh) {
      Rh.set(hh.lobbyName, hh)
    }
    const oh = new Map;

    function Wh() {
      var hh, bh;
      return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
    }

    function Th(hh) {
      const [bh] = (0, xh.useState)((() => function(hh) {
        var bh;
        const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
        return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
      }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
        if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
          settings: bh.answer.settings,
          cached: !1
        };
        const Bh = function(hh) {
          var bh;
          if (!hh) return null;
          const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
          return {
            visibility: hh.visibility,
            canManage: Bh,
            whitelist: Bh ? [...null !== (bh = hh.whitelist) && void 0 !== bh ? bh : []] : []
          }
        }(kh.c.get("lobbyManage"));
        if (Bh) return {
          settings: Bh,
          cached: !1
        };
        const xh = oh.get(hh),
          Vh = Wh(),
          Oh = xh && null !== Vh && xh.account === Vh && !xh.settings.canManage ? xh.settings : null;
        return {
          settings: Oh,
          cached: null !== Oh
        }
      }(hh, bh))), [Oh, Zh] = (0, xh.useState)(Bh.settings), [nh, Th] = (0, xh.useState)(null === Bh.settings || Bh.cached), [Hh, th] = (0, xh.useState)(!0), fh = (0, xh.useRef)(Oh);
      fh.current = Oh;
      const Xh = (0, xh.useRef)(Bh.cached),
        Kh = (0, xh.useRef)(0),
        mh = (0, xh.useRef)(0),
        wh = (0, xh.useRef)(!1),
        lh = (0, xh.useRef)(!0),
        Ch = (0, xh.useCallback)(((bh, Bh) => {
          Xh.current = !1, null !== Bh && Bh === Wh() && oh.set(hh, {
            account: Bh,
            settings: bh
          })
        }), [hh]),
        ih = (0, xh.useCallback)((async bh => {
          const Bh = ++Kh.current,
            xh = Wh(),
            kh = await (null !== bh && void 0 !== bh ? bh : Vh.e.getSocialSettings(hh));
          lh.current && Bh === Kh.current && (th(!1), Th(!1), "error" in kh ? Xh.current && (Xh.current = !1, oh.delete(hh), fh.current = null, Zh(null)) : (Ch(kh.settings, xh), Zh(kh.settings)))
        }), [hh, Ch]),
        Yh = (0, xh.useCallback)((() => {
          th(!0), ih()
        }), [ih]),
        Qh = (0, xh.useCallback)((() => {
          mh.current > 0 ? wh.current = !0 : ih()
        }), [ih]);
      (0, xh.useEffect)((() => (lh.current = !0, Rh.delete(hh), th(!0), ih(null === bh || void 0 === bh ? void 0 : bh.response), () => {
        lh.current = !1
      })), [ih, hh, bh]);
      const Lh = hh => {
        Kh.current++, Xh.current = !1, th(!1), Th(!1), fh.current = hh, Zh(hh)
      };
      return {
        settings: Oh,
        unconfirmed: nh,
        loading: Hh,
        retry: Yh,
        refresh: Qh,
        change: async function(bh, Bh) {
          let {
            quiet: xh = !1,
            onAnswer: kh
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Oh = fh.current;
          if (null === Oh) return !1;
          const Zh = Wh();
          Lh(Bh(Oh)), mh.current > 0 && (wh.current = !0), mh.current++;
          const Rh = await Vh.e.setSocialSettings(hh, bh);
          mh.current--;
          const nh = !("error" in Rh);
          if (!lh.current) return nh;
          if (null === kh || void 0 === kh || kh(Rh), xh);
          else if ("error" in Rh) vh.f.showMessage({
            translationKey: Rh.error
          });
          else
            for (const hh of Rh.notFound) vh.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: hh
              }
            });
          if (mh.current > 0) return nh;
          const oh = wh.current;
          return wh.current = !1, !oh && "settings" in Rh ? (Ch(Rh.settings, Zh), Lh(Rh.settings)) : (oh || Lh(Oh), ih()), nh
        }
      }
    }
  },
  42905: (hh, bh, Bh) => {
    function xh(hh, bh) {
      const Bh = bh.toLowerCase();
      for (const xh of hh)
        if (xh.toLowerCase() === Bh) return !0;
      return !1
    }

    function Vh(hh, bh, Bh) {
      const Vh = [],
        kh = [],
        Oh = [];
      for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
        friend: vh,
        place: "here"
      }) : "offline" === vh.location.status ? Oh.push({
        friend: vh,
        place: "offline"
      }) : Vh.push({
        friend: vh,
        place: "online"
      }));
      return [...Vh, ...kh, ...Oh]
    }

    function kh(hh, bh, Bh) {
      const Vh = [],
        kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
      for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
      return Vh
    }

    function Oh(hh, bh) {
      return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
    }

    function vh(hh) {
      if (null === hh) return !0;
      const {
        visibility: bh
      } = hh;
      return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
    }

    function Zh(hh, bh, Bh) {
      if (Bh) {
        const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
        return {
          ...hh,
          whitelist: [...hh.whitelist, ...Bh]
        }
      }
      return {
        ...hh,
        whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
      }
    }

    function Rh(hh, bh) {
      const Bh = [];
      for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
      return Bh
    }
    Bh.d(bh, {
      c: () => vh,
      g: () => kh,
      j: () => Vh,
      l: () => xh,
      n: () => Rh,
      o: () => Oh,
      q: () => Zh
    })
  },
  43155: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(4869);

    function kh() {
      const hh = (0, Vh.h)("lobbyLeaderboardInfo");
      return (0, xh.useMemo)((() => function(hh) {
        if (null === hh) return null;
        const bh = Object.entries(hh),
          Bh = bh.filter((hh => {
            let [, bh] = hh;
            return void 0 !== bh
          }));
        if (Bh.length === bh.length) return hh;
        const xh = Object.fromEntries(Bh),
          Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
      }(hh)), [hh])
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);