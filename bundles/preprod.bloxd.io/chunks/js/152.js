export const id = 152;
export const ids = [149, 152];
export const modules = {
  45140: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      LobbyManageView: () => Jf
    });
    var aZ = QZ(74),
      sZ = QZ(1937),
      GZ = QZ(43255),
      pZ = QZ(4594),
      yZ = QZ(4598),
      rZ = QZ(43081),
      NZ = QZ(1360),
      gZ = QZ.n(NZ),
      IZ = QZ(1509),
      CZ = QZ(39865),
      KZ = QZ(1829),
      vZ = QZ(1923),
      uZ = QZ(1173);
    var qZ = QZ(2696),
      zZ = QZ(5978),
      hZ = QZ(1909),
      oZ = QZ(42843),
      nZ = QZ(5824),
      JZ = QZ(5987),
      cZ = QZ(2694),
      bZ = QZ(42976),
      AZ = QZ(2143),
      WZ = QZ(5697),
      SZ = QZ(43246),
      LZ = QZ(2593),
      eZ = QZ(2253),
      MZ = QZ(1395);

    function XZ(ZZ) {
      let {
        status: fZ
      } = ZZ;
      return (0, MZ.jsx)("span", {
        className: gZ()("LobbyManageStatus", {
          LobbyManageStatusRefused: !fZ.ok
        }),
        children: (0, MZ.jsx)(LZ.c, {
          text: fZ.text
        })
      })
    }

    function dZ(ZZ) {
      let {
        names: fZ,
        cap: QZ,
        filterFrom: sZ,
        moreLabel: GZ,
        reveal: pZ = null,
        renderRow: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, IZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), [CZ, vZ] = (0, aZ.useState)(""), uZ = NZ || null !== pZ && fZ.indexOf(pZ) >= QZ, qZ = (uZ || fZ.length <= QZ) && null !== sZ && fZ.length > sZ, hZ = CZ.trim().toLowerCase();
      let oZ = uZ ? fZ : fZ.slice(0, QZ);
      return qZ && "" !== hZ && (oZ = oZ.filter((ZZ => ZZ.toLowerCase().includes(hZ)))), (0, MZ.jsxs)(MZ.Fragment, {
        children: [qZ && (0, MZ.jsx)(eZ.e, {
          className: "LobbyManageFilter",
          placeholderText: rZ("lobbyManage:findName"),
          ariaLabel: rZ("lobbyManage:findName"),
          onValueChange: ZZ => {
            vZ(ZZ)
          }
        }), oZ.length > 0 && (0, MZ.jsx)("div", {
          className: "PlayerRows",
          children: oZ.map(((ZZ, fZ) => yZ(ZZ, oZ.length - fZ)))
        }), !uZ && fZ.length > QZ && (0, MZ.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, MZ.jsx)(zZ.i, {
            label: (0, MZ.jsxs)(MZ.Fragment, {
              children: [GZ, " ", (0, MZ.jsx)(KZ.d, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              gZ(!0)
            }
          })
        })]
      })
    }

    function EZ(ZZ) {
      let {
        value: fZ,
        placeholder: QZ,
        ariaLabel: sZ,
        maxLength: GZ,
        wide: pZ = !1,
        onSave: yZ
      } = ZZ;
      const rZ = (0, aZ.useRef)(null),
        [NZ, IZ] = (0, aZ.useState)(0),
        CZ = (0, aZ.useRef)(!0),
        KZ = (0, aZ.useRef)(null),
        vZ = (0, aZ.useRef)({
          value: fZ,
          onSave: yZ
        });
      vZ.current = {
        value: fZ,
        onSave: yZ
      };
      const uZ = () => {
        const ZZ = KZ.current;
        KZ.current = null, null !== ZZ && ZZ !== vZ.current.value && vZ.current.onSave(ZZ).then((() => {
          CZ.current && IZ((ZZ => ZZ + 1))
        }))
      };
      return (0, aZ.useEffect)((() => {
        null === KZ.current && rZ.current && (rZ.current.value = fZ)
      }), [fZ, NZ]), (0, aZ.useEffect)((() => () => {
        CZ.current = !1, uZ()
      }), []), (0, MZ.jsx)("div", {
        className: gZ()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: pZ
        }),
        onBlur: uZ,
        children: (0, MZ.jsx)(eZ.e, {
          domRef: rZ,
          defaultValue: fZ,
          placeholderText: QZ,
          ariaLabel: sZ,
          maxLength: GZ,
          onValueChange: ZZ => {
            KZ.current = ZZ
          },
          onEnter: uZ
        })
      })
    }
    const tZ = ["mod", "coOwner"],
      iZ = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function HZ(ZZ) {
      var fZ, QZ, GZ, pZ;
      let {
        name: yZ,
        place: NZ,
        openedIn: gZ,
        isYou: CZ,
        manage: vZ,
        hiddenNames: uZ,
        zIndex: qZ
      } = ZZ;
      const {
        t: zZ,
        selectedLanguage: LZ
      } = (0, IZ.J)(), [eZ, dZ] = (0, aZ.useState)(null), {
        state: EZ
      } = vZ, HZ = `player:${yZ}`, PZ = (0, oZ.h)(NZ, null !== EZ.gamemodes), UZ = vZ.statusOf(HZ), kZ = vZ.isPending(HZ), VZ = (0, rZ.g)(), DZ = Date.now(), YZ = ZZ => {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = (ZZ => EZ.roles.find((fZ => fZ.role === ZZ)))(ZZ)) || void 0 === QZ ? void 0 : QZ.label) && void 0 !== fZ ? fZ : ZZ
      }, OZ = ZZ => {
        const fZ = iZ[ZZ];
        return void 0 === fZ ? void 0 : zZ(fZ)
      }, FZ = "here" === NZ.section || "away" === NZ.section ? NZ.player : null, TZ = null !== (fZ = VZ.get("role")) && void 0 !== fZ ? fZ : null === FZ || void 0 === FZ ? void 0 : FZ.role, RZ = "here" === NZ.section ? NZ.player.id : null, mZ = (0, cZ.b)(yZ), lZ = null === RZ ? null !== (QZ = (0, JZ.c)(yZ)) && void 0 !== QZ ? QZ : (0, bZ.g)(yZ, null) : (0, JZ.h)(RZ, yZ).playerSocialPreview, xZ = function() {
        vZ.send(...arguments)
      }, wZ = (ZZ, fZ) => {
        VZ.hold("role", ZZ, vZ.send({
          type: "setRole",
          name: yZ,
          role: ZZ
        }, HZ, fZ))
      };
      let jZ = null;
      if ("ban" === (null === eZ || void 0 === eZ ? void 0 : eZ.kind)) jZ = zZ("lobbyManageEntry:banConfirm", {
        playerName: yZ
      });
      else if ("role" === (null === eZ || void 0 === eZ ? void 0 : eZ.kind)) {
        var BZ;
        jZ = `${zZ("lobbyManage:roleConfirm",{playerName:yZ,role:YZ(eZ.role)})} ${null!==(BZ=OZ(eZ.role))&&void 0!==BZ?BZ:""}`
      } else if (UZ) jZ = (0, MZ.jsx)(XZ, {
        status: UZ
      });
      else if (CZ) jZ = zZ("lobbyManage:you");
      else if ("here" === NZ.section) "none" === NZ.player.role && DZ - NZ.player.at < 6e5 && (jZ = (0, SZ.f)(zZ, LZ.code, "lobbyManage:joinedAgo", NZ.player.at, DZ));
      else if ("away" === NZ.section) {
        if (NZ.player.at > 0) {
          const ZZ = "kicked" === NZ.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          jZ = (0, SZ.f)(zZ, LZ.code, ZZ, NZ.player.at, DZ)
        }
      } else "banned" === NZ.section ? null !== NZ.bannedAt && (jZ = (0, SZ.f)(zZ, LZ.code, "lobbyManage:bannedAgo", NZ.bannedAt, DZ)) : "banned" === gZ && (jZ = zZ("lobbyManageEntry:unbanned"));
      return (0, MZ.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": yZ,
        children: (0, MZ.jsxs)(nZ.e, {
          playerSocialPreview: lZ,
          isFriend: mZ,
          onFriendRemoved: ZZ => {
            AZ.e.removeFriendFromState(ZZ)
          },
          status: jZ,
          opensProfileCard: !CZ && (0, JZ.i)(!0, yZ, uZ),
          zIndex: qZ,
          children: [null !== eZ && (0, MZ.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === eZ.kind && (0, MZ.jsxs)(hZ.M, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                dZ(null), xZ({
                  type: "ban",
                  name: yZ
                }, HZ)
              },
              children: [(0, MZ.jsx)(KZ.d, {
                name: "gavel"
              }), (0, MZ.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: zZ("lobbyManageEntry:ban")
              })]
            }), "role" === eZ.kind && (0, MZ.jsx)(hZ.d, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: eZ.role
              },
              onClick: () => {
                dZ(null), wZ(eZ.role)
              },
              children: zZ("lobbyManage:makeRole", {
                role: YZ(eZ.role)
              })
            }), (0, MZ.jsx)(hZ.g, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                dZ(null)
              },
              children: zZ("general:cancel")
            })]
          }), null === eZ && (0, MZ.jsxs)(MZ.Fragment, {
            children: [(0, MZ.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [PZ.gamemode && null !== FZ && (0, MZ.jsx)(WZ.c, {
                options: (null !== (GZ = EZ.gamemodes) && void 0 !== GZ ? GZ : []).map((ZZ => ({
                  value: ZZ.value,
                  label: (0, SZ.b)(zZ, ZZ.label, uZ)
                }))),
                value: null !== (pZ = VZ.get("gamemode")) && void 0 !== pZ ? pZ : FZ.gamemode,
                disabled: kZ,
                revealOnOpen: !0,
                onChange: ZZ => {
                  (0, sZ.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: ZZ.value
                  }), VZ.hold("gamemode", ZZ.value, vZ.send({
                    type: "setGamemode",
                    name: yZ,
                    gamemode: ZZ.value
                  }, HZ))
                }
              }), PZ.roles.length > 0 && null !== FZ && (0, MZ.jsx)(WZ.c, {
                options: [...EZ.roles].reverse().filter((ZZ => PZ.roles.includes(ZZ.role))).map((ZZ => ({
                  value: ZZ.role,
                  label: ZZ.label
                }))),
                value: "none" === TZ ? void 0 : TZ,
                placeholder: zZ("lobbyManageEntry:giveRole"),
                disabled: kZ,
                revealOnOpen: !0,
                onChange: ZZ => {
                  var fZ;
                  (fZ = ZZ.value) !== (null === FZ || void 0 === FZ ? void 0 : FZ.role) && (tZ.includes(fZ) ? dZ({
                    kind: "role",
                    role: fZ
                  }) : ((0, sZ.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: fZ
                  }), wZ(fZ, OZ(fZ))))
                }
              }), null !== PZ.fixedRole && (0, MZ.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: YZ(PZ.fixedRole)
              })]
            }), (0, MZ.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [PZ.kick && (0, MZ.jsxs)(hZ.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zZ("lobbyManageEntry:kick")} ${yZ}`,
                disabled: kZ,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  xZ({
                    type: "kick",
                    name: yZ
                  }, HZ)
                },
                children: [(0, MZ.jsx)(KZ.d, {
                  name: "person-falling-burst"
                }), (0, MZ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zZ("lobbyManageEntry:kick")
                })]
              }), PZ.ban && (0, MZ.jsxs)(hZ.P, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${zZ("lobbyManageEntry:ban")} ${yZ}`,
                disabled: kZ,
                padDestructive: !0,
                onClick: () => {
                  dZ({
                    kind: "ban"
                  })
                },
                children: [(0, MZ.jsx)(KZ.d, {
                  name: "gavel"
                }), (0, MZ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zZ("lobbyManageEntry:ban")
                })]
              }), PZ.unban && (0, MZ.jsxs)(hZ.g, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${zZ("lobbyManageEntry:unban")} ${yZ}`,
                disabled: kZ,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  xZ({
                    type: "unban",
                    name: yZ
                  }, HZ)
                },
                children: [(0, MZ.jsx)(KZ.d, {
                  name: "user-unlock"
                }), (0, MZ.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: zZ("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var PZ = QZ(6073);

    function UZ(ZZ) {
      var fZ, QZ, sZ, GZ;
      let {
        manage: pZ,
        focusRequest: yZ,
        onFocused: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, IZ.J)(), gZ = (0, qZ.i)("players"), CZ = (0, qZ.i)("hiddenPlayerNames"), vZ = (0, aZ.useRef)(null), {
        state: uZ
      } = pZ, nZ = null === gZ.localId ? null : null !== (fZ = null === (QZ = gZ.byId[gZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, [JZ] = (0, aZ.useState)((() => (0, oZ.q)(uZ, nZ))), cZ = (0, oZ.m)(JZ, uZ, nZ), [bZ, AZ] = (0, aZ.useState)(!1), WZ = (0, oZ.e)(uZ, nZ), SZ = pZ.statusOf("kickAll");
      (0, aZ.useEffect)((() => {
        var ZZ, fZ;
        if (null === yZ) return;
        const QZ = null === (ZZ = vZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(`[data-lobby-manage-row="${CSS.escape(yZ.name)}"]`);
        null === QZ || void 0 === QZ || QZ.scrollIntoView({
          block: "center"
        }), null === QZ || void 0 === QZ || null === (fZ = QZ.querySelector(".ProfilePreview")) || void 0 === fZ || fZ.focus({
          preventScroll: !0
        }), rZ(yZ.seq)
      }), [null === yZ || void 0 === yZ ? void 0 : yZ.seq]);
      const LZ = ZZ => (fZ, QZ) => (0, MZ.jsx)(HZ, {
        name: fZ,
        place: (0, oZ.d)(uZ, fZ),
        openedIn: ZZ,
        isYou: fZ === nZ,
        manage: pZ,
        hiddenNames: CZ,
        zIndex: QZ
      }, fZ);
      return (0, MZ.jsxs)("div", {
        ref: vZ,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [cZ.here.length > 0 && (0, MZ.jsxs)(PZ.e, {
          className: "LobbyManageBox",
          children: [(0, MZ.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, MZ.jsx)(zZ.i, {
              label: NZ("lobbyManage:here"),
              meta: uZ.here.length
            }), WZ >= oZ.o && !bZ && (0, MZ.jsxs)(hZ.P, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: pZ.isPending("kickAll"),
              onClick: () => {
                AZ(!0)
              },
              children: [(0, MZ.jsx)(KZ.d, {
                name: "person-falling-burst"
              }), " ", NZ("lobbyManage:kickAll")]
            })]
          }), bZ && WZ >= oZ.o && (0, MZ.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, MZ.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: NZ("lobbyManage:kickAllConfirm", {
                count: WZ
              })
            }), (0, MZ.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, MZ.jsx)(hZ.M, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  AZ(!1), pZ.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: NZ("lobbyManage:kickAll")
              }), (0, MZ.jsx)(hZ.g, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  AZ(!1)
                },
                children: NZ("general:cancel")
              })]
            })]
          }), SZ && (0, MZ.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, MZ.jsx)(XZ, {
              status: SZ
            })
          }), (0, MZ.jsx)(dZ, {
            names: cZ.here,
            cap: cZ.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: LZ("here")
          })]
        }), cZ.away.length > 0 && (0, MZ.jsxs)(PZ.e, {
          className: "LobbyManageBox",
          children: [(0, MZ.jsx)(zZ.i, {
            label: NZ("lobbyManage:notHere"),
            meta: cZ.away.length
          }), (0, MZ.jsx)(dZ, {
            names: cZ.away,
            cap: 5,
            filterFrom: null,
            moreLabel: NZ("lobbyManage:allCount", {
              count: cZ.away.length
            }),
            reveal: null !== (sZ = null === yZ || void 0 === yZ ? void 0 : yZ.name) && void 0 !== sZ ? sZ : null,
            renderRow: LZ("away")
          })]
        }), cZ.banned.length > 0 && (0, MZ.jsxs)(PZ.e, {
          className: "LobbyManageBox",
          children: [(0, MZ.jsx)(zZ.i, {
            label: NZ("lobbyManage:banned"),
            meta: cZ.banned.length
          }), (0, MZ.jsx)(dZ, {
            names: cZ.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: NZ("lobbyManage:allCount", {
              count: cZ.banned.length
            }),
            reveal: null !== (GZ = null === yZ || void 0 === yZ ? void 0 : yZ.name) && void 0 !== GZ ? GZ : null,
            renderRow: LZ("banned")
          })]
        })]
      })
    }
    var kZ = QZ(8518),
      VZ = QZ(42946),
      DZ = QZ(42967),
      YZ = QZ(42958),
      OZ = QZ(42951),
      FZ = QZ(3115),
      TZ = QZ(42979),
      RZ = QZ(42984);

    function mZ(ZZ) {
      const fZ = new Set;
      for (const QZ of ZZ) fZ.add(QZ.toLowerCase());
      return fZ
    }

    function lZ(ZZ) {
      var fZ, QZ;
      let {
        state: sZ,
        lobbyName: GZ,
        listed: pZ,
        isListed: yZ,
        zW: rZ,
        qP: NZ,
        statusOf: gZ
      } = ZZ;
      const {
        t: CZ,
        selectedLanguage: KZ
      } = (0, IZ.J)(), vZ = (0, AZ.k)(), uZ = (0, qZ.i)("players"), hZ = null === uZ.localId ? null : null !== (fZ = null === (QZ = uZ.byId[uZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, oZ = (0, aZ.useMemo)((() => (0, OZ.l)(vZ.friends, GZ, sZ.here.map((ZZ => ZZ.name)))), [vZ.friends, GZ, sZ.here]), nZ = new Map(oZ.map((ZZ => [ZZ.friend.name.toLowerCase(), ZZ]))), cZ = function(ZZ) {
        let {
          refused: fZ,
          listed: QZ,
          here: aZ,
          friends: sZ,
          excluded: GZ
        } = ZZ;
        const pZ = mZ(GZ),
          yZ = ZZ => ZZ.filter((ZZ => {
            const fZ = ZZ.toLowerCase();
            return !pZ.has(fZ) && (pZ.add(fZ), !0)
          }));
        return {
          added: [],
          refused: yZ(fZ),
          listed: yZ(QZ),
          suggested: yZ([...aZ, ...sZ])
        }
      }({
        refused: sZ.refused.map((ZZ => ZZ.name)),
        listed: pZ,
        here: sZ.here.map((ZZ => ZZ.name)),
        friends: oZ.flatMap((ZZ => "here" === ZZ.place ? [] : [ZZ.friend.name])),
        excluded: [...null === hZ ? [] : [hZ], ...[...sZ.here, ...sZ.away].flatMap((ZZ => "none" === ZZ.role || (0, OZ.n)(pZ, ZZ.name) ? [] : [ZZ.name]))]
      }), [WZ] = (0, aZ.useState)(cZ), [LZ, eZ] = (0, aZ.useState)([]), EZ = function(ZZ, fZ, QZ) {
        const aZ = mZ(QZ),
          sZ = mZ([...QZ, ...ZZ.refused, ...ZZ.listed, ...ZZ.suggested]),
          GZ = QZ => [...ZZ[QZ].filter((ZZ => !aZ.has(ZZ.toLowerCase()))), ...fZ[QZ].filter((ZZ => {
            const fZ = ZZ.toLowerCase();
            return !sZ.has(fZ) && (sZ.add(fZ), !0)
          }))];
        return {
          added: [...QZ],
          refused: GZ("refused"),
          listed: GZ("listed"),
          suggested: GZ("suggested")
        }
      }(WZ, cZ, LZ), tZ = (ZZ, fZ) => {
        var QZ, aZ;
        const GZ = ZZ.toLowerCase(),
          pZ = nZ.get(GZ),
          NZ = sZ.here.find((ZZ => ZZ.name.toLowerCase() === GZ)),
          IZ = sZ.refused.find((ZZ => ZZ.name.toLowerCase() === GZ)),
          vZ = null !== (QZ = null === gZ || void 0 === gZ ? void 0 : gZ(ZZ)) && void 0 !== QZ ? QZ : null;
        let uZ = null;
        vZ ? uZ = (0, MZ.jsx)(XZ, {
          status: vZ
        }) : IZ ? uZ = (0, SZ.f)(CZ, KZ.code, "lobbyManage:triedToJoinAgo", IZ.at, Date.now()) : pZ && NZ ? uZ = CZ("lobbyManage:friendHere") : pZ ? uZ = "online" === pZ.place ? CZ("lobbyManage:friendOnline") : CZ("lobbyManage:friend") : NZ && (uZ = CZ("lobbyManage:hereStatus"));
        let qZ = null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.friend) && void 0 !== aZ ? aZ : (0, bZ.g)(ZZ, null);
        return !pZ && null !== NZ && void 0 !== NZ && NZ.id && (qZ = (0, JZ.h)(NZ.id, NZ.name).playerSocialPreview), (0, MZ.jsx)(TZ.e, {
          playerSocialPreview: qZ,
          isFriend: void 0 !== pZ,
          hideFriendBadge: !0,
          status: uZ,
          zIndex: fZ,
          oC: {
            on: yZ(ZZ),
            onChange: fZ => {
              rZ(ZZ, fZ)
            }
          }
        }, GZ)
      }, iZ = [...EZ.added, ...EZ.refused];
      return (0, MZ.jsxs)(PZ.e, {
        className: "LobbyManageBox",
        children: [(0, MZ.jsx)(zZ.i, {
          label: CZ("worldSocial:whitelist"),
          meta: pZ.length
        }), (0, MZ.jsx)(RZ.e, {
          label: CZ("lobbyManage:add"),
          icon: "user-check",
          placeholder: CZ("socialBar:enterPlayerName"),
          onSubmit: async ZZ => {
            const fZ = await NZ(ZZ);
            return fZ.ok && eZ((fZ => [ZZ, ...fZ])), fZ
          }
        }), iZ.length > 0 && (0, MZ.jsx)("div", {
          className: "PlayerRows",
          children: iZ.map(((ZZ, fZ) => tZ(ZZ, iZ.length - fZ)))
        }), (0, MZ.jsx)(dZ, {
          names: EZ.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: CZ("lobbyManage:allOnWhitelist", {
            count: EZ.listed.length
          }),
          renderRow: tZ
        }), (0, MZ.jsx)(dZ, {
          names: EZ.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: CZ("lobbyManage:allCount", {
            count: EZ.suggested.length
          }),
          renderRow: tZ
        })]
      })
    }

    function xZ(ZZ) {
      let {
        manage: fZ,
        listing: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), GZ = (ZZ, QZ) => ((0, sZ.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: ZZ
      }), fZ.send({
        type: "setListing",
        field: ZZ,
        value: QZ
      }, `listing:${ZZ}`)), pZ = ZZ => {
        const QZ = fZ.statusOf(`listing:${ZZ}`);
        return QZ && !QZ.ok && (0, MZ.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, MZ.jsx)(XZ, {
            status: QZ
          })
        })
      };
      return (0, MZ.jsxs)(PZ.e, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, MZ.jsx)(zZ.i, {
          label: aZ("lobbyManage:inWorldsList")
        }), (0, MZ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, MZ.jsx)("div", {
            className: "SliderText",
            children: aZ("lobbyManage:description")
          }), (0, MZ.jsx)(EZ, {
            value: QZ.description,
            ariaLabel: aZ("lobbyManage:description"),
            wide: !0,
            onSave: ZZ => GZ("description", ZZ)
          })]
        }), pZ("description"), (0, MZ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, MZ.jsx)("div", {
            className: "SliderText",
            children: aZ("lobbyManage:emojis")
          }), (0, MZ.jsx)(EZ, {
            value: QZ.emojis,
            ariaLabel: aZ("lobbyManage:emojis"),
            onSave: ZZ => GZ("emojis", ZZ)
          })]
        }), pZ("emojis"), (0, MZ.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, MZ.jsx)("div", {
            className: "SliderText",
            children: aZ("lobbyManage:colour")
          }), (0, MZ.jsx)(wZ, {
            value: QZ.colour,
            ariaLabel: aZ("lobbyManage:colour"),
            onSave: ZZ => {
              GZ("colour", ZZ)
            }
          })]
        }), pZ("colour")]
      })
    }

    function wZ(ZZ) {
      let {
        value: fZ,
        ariaLabel: QZ,
        onSave: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null),
        pZ = (0, aZ.useRef)({
          value: fZ,
          onSave: sZ
        });
      pZ.current = {
        value: fZ,
        onSave: sZ
      };
      const yZ = (0, aZ.useRef)(null),
        rZ = (0, aZ.useRef)(!1),
        NZ = ZZ => {
          rZ.current && ZZ.value !== pZ.current.value && ZZ.value !== yZ.current && (yZ.current = ZZ.value, pZ.current.onSave(ZZ.value))
        };
      return (0, aZ.useEffect)((() => {
        GZ.current && document.activeElement !== GZ.current && (GZ.current.value = fZ)
      }), [fZ]), (0, aZ.useEffect)((() => {
        const ZZ = GZ.current,
          fZ = () => {
            NZ(ZZ)
          };
        return ZZ.addEventListener("change", fZ), () => {
          ZZ.removeEventListener("change", fZ), NZ(ZZ)
        }
      }), []), (0, MZ.jsx)("input", {
        ref: GZ,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: fZ,
        "aria-label": QZ,
        onInput: () => {
          rZ.current = !0
        },
        onBlur: ZZ => {
          NZ(ZZ.currentTarget)
        }
      })
    }

    function jZ(ZZ) {
      let {
        manage: fZ
      } = ZZ;
      const {
        lobbyName: QZ,
        shownLobbyName: aZ
      } = (0, qZ.i)("connectedGame");
      return fZ.state.you.canSetVisibility && null !== QZ ? (0, MZ.jsx)(Zf, {
        manage: fZ,
        lobbyName: QZ,
        worldCode: null !== aZ && void 0 !== aZ ? aZ : QZ
      }, QZ) : (0, MZ.jsx)(ff, {
        manage: fZ,
        lobbyName: null !== QZ && void 0 !== QZ ? QZ : ""
      })
    }

    function BZ(ZZ) {
      return ZZ.map((ZZ => ZZ.toLowerCase())).sort().join(",")
    }

    function Zf(ZZ) {
      var fZ;
      let {
        manage: QZ,
        lobbyName: GZ,
        worldCode: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, IZ.J)(), {
        settings: rZ,
        loading: NZ,
        change: gZ,
        retry: CZ,
        refresh: KZ
      } = (0, VZ.m)(GZ), uZ = (0, AZ.k)(), {
        state: qZ
      } = QZ, oZ = (0, aZ.useRef)(rZ);
      oZ.current = rZ;
      const nZ = BZ(null !== (fZ = qZ.whitelist) && void 0 !== fZ ? fZ : []),
        JZ = null !== qZ.whitelist;
      (0, aZ.useEffect)((() => {
        const ZZ = oZ.current;
        null !== ZZ && (ZZ.visibility !== qZ.visibility || JZ && BZ(ZZ.whitelist) !== nZ) && KZ()
      }), [qZ.visibility, nZ, JZ, KZ]);
      const cZ = async (ZZ, fZ) => {
        let QZ = null;
        return await gZ(ZZ, fZ, {
          quiet: !0,
          onAnswer: ZZ => {
            QZ = ZZ
          }
        }), QZ
      }, bZ = (ZZ, fZ) => {
        null !== fZ && "error" in fZ && QZ.showStatus(ZZ, {
          ok: !1,
          text: [yZ(fZ.error)]
        })
      }, WZ = async ZZ => {
        if (null === rZ || ZZ === rZ.visibility) return;
        (0, sZ.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: ZZ
        });
        const fZ = "whitelist" === ZZ ? (0, OZ.h)((0, OZ.l)(uZ.friends, GZ, qZ.here.map((ZZ => ZZ.name))), FZ.e.getRecentlyInvited(GZ), rZ.whitelist) : [],
          QZ = await cZ({
            setVisibility: ZZ
          }, (fZ => ({
            ...fZ,
            visibility: ZZ
          })));
        bZ("mode", QZ), null === QZ || "error" in QZ || await (async ZZ => {
          for (const fZ of (0, OZ.r)(ZZ, kZ.w))
            if (!await gZ({
                whitelistAdd: fZ
              }, (ZZ => (0, OZ.x)(ZZ, fZ, !0)))) return !1;
          return !0
        })(fZ)
      }, SZ = (0, aZ.useMemo)((() => {
        var ZZ;
        if (null === rZ) return [];
        const fZ = null !== (ZZ = qZ.whitelist) && void 0 !== ZZ ? ZZ : [];
        return [...fZ.filter((ZZ => (0, OZ.n)(rZ.whitelist, ZZ))), ...rZ.whitelist.filter((ZZ => !(0, OZ.n)(fZ, ZZ)))]
      }), [rZ, qZ.whitelist]), LZ = QZ.statusOf("mode");
      return (0, MZ.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, MZ.jsxs)(PZ.e, {
          className: "LobbyManageBox",
          children: [(0, MZ.jsx)(zZ.i, {
            label: yZ("worldSocial:whoCanJoin")
          }), null === rZ && NZ && (0, MZ.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, MZ.jsx)(vZ.d, {})
          }), null === rZ && !NZ && (0, MZ.jsx)(hZ.g, {
            className: "SmallTextLight",
            onClick: CZ,
            children: yZ("worldSocial:loadFailed")
          }), null !== rZ && (0, MZ.jsx)(DZ.d, {
            visibility: rZ.visibility,
            onPick: ZZ => {
              WZ(ZZ)
            }
          }), LZ && (0, MZ.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, MZ.jsx)(XZ, {
              status: LZ
            })
          }), null !== rZ && "private" !== rZ.visibility && (0, MZ.jsx)(YZ.d, {
            worldCode: pZ,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === rZ || void 0 === rZ ? void 0 : rZ.visibility) && (0, MZ.jsx)(lZ, {
          state: qZ,
          lobbyName: GZ,
          listed: SZ,
          isListed: ZZ => (0, OZ.n)(rZ.whitelist, ZZ),
          zW: (ZZ, fZ) => {
            (0, sZ.reportAnalyticsClick)(fZ ? {
              id: "lobby_manage.whitelist_add",
              value: "oC"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), cZ(fZ ? {
              whitelistAdd: [ZZ]
            } : {
              whitelistRemove: ZZ
            }, (QZ => (0, OZ.x)(QZ, [ZZ], fZ))).then((fZ => {
              bZ(`whitelist:${ZZ.toLowerCase()}`, fZ)
            }))
          },
          qP: async ZZ => {
            (0, sZ.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const fZ = await cZ({
              whitelistAdd: [ZZ]
            }, (fZ => (0, OZ.x)(fZ, [ZZ], !0)));
            return null === fZ ? {
              ok: !1,
              error: yZ("worldSocial:changeFailed")
            } : "error" in fZ ? {
              ok: !1,
              error: yZ(fZ.error)
            } : (0, OZ.n)(fZ.notFound, ZZ) ? {
              ok: !1,
              error: yZ("lobbyManage:noPlayerCalled", {
                playerName: ZZ
              })
            } : {
              ok: !0
            }
          },
          statusOf: ZZ => QZ.statusOf(`whitelist:${ZZ.toLowerCase()}`)
        }), "public" === (null === rZ || void 0 === rZ ? void 0 : rZ.visibility) && null !== qZ.listing && (0, MZ.jsx)(xZ, {
          manage: QZ,
          listing: qZ.listing
        })]
      })
    }

    function ff(ZZ) {
      var fZ;
      let {
        manage: QZ,
        lobbyName: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), {
        state: pZ
      } = QZ, yZ = (0, rZ.g)(), NZ = null !== (fZ = pZ.whitelist) && void 0 !== fZ ? fZ : [];
      return (0, MZ.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, MZ.jsxs)(PZ.e, {
          className: "LobbyManageBox",
          children: [(0, MZ.jsx)(zZ.i, {
            label: GZ("worldSocial:whoCanJoin")
          }), (0, MZ.jsx)("div", {
            className: "LobbyManageModeText",
            children: GZ(`worldSocial:${pZ.visibility}`)
          })]
        }), "whitelist" === pZ.visibility && pZ.you.canEditWhitelist && (0, MZ.jsx)(lZ, {
          state: pZ,
          lobbyName: aZ,
          listed: NZ,
          isListed: ZZ => {
            var fZ;
            return null !== (fZ = yZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : (0, OZ.n)(NZ, ZZ)
          },
          zW: (ZZ, fZ) => {
            (0, sZ.reportAnalyticsClick)(fZ ? {
              id: "lobby_manage.whitelist_add",
              value: "oC"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const aZ = ZZ.toLowerCase();
            yZ.hold(aZ, fZ, QZ.send(fZ ? {
              type: "whitelistAdd",
              names: [ZZ]
            } : {
              type: "whitelistRemove",
              name: ZZ
            }, `whitelist:${aZ}`))
          },
          qP: async ZZ => {
            (0, sZ.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const fZ = await QZ.send({
              type: "whitelistAdd",
              names: [ZZ]
            }, "whitelist-field");
            return fZ.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, MZ.jsx)(LZ.c, {
                text: fZ.message
              })
            }
          },
          statusOf: ZZ => QZ.statusOf(`whitelist:${ZZ.toLowerCase()}`)
        }), "public" === pZ.visibility && null !== pZ.listing && (0, MZ.jsx)(xZ, {
          manage: QZ,
          listing: pZ.listing
        })]
      })
    }
    var Qf = QZ(10927),
      af = QZ(1794);
    const sf = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const Gf = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        rule: QZ,
        value: aZ,
        status: sZ,
        pending: GZ,
        hiddenNames: pZ,
        YF: yZ,
        onAction: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, IZ.J)(), gZ = ZZ => yZ(QZ, ZZ), CZ = (ZZ, fZ) => {
        rZ(QZ, ZZ, fZ)
      }, KZ = (0, SZ.b)(NZ, QZ.label, pZ), vZ = QZ.info ? (0, SZ.b)(NZ, QZ.info, pZ) : void 0, uZ = QZ.placeholder ? (0, SZ.b)(NZ, QZ.placeholder, pZ) : void 0, qZ = (null !== (fZ = QZ.options) && void 0 !== fZ ? fZ : []).map((ZZ => ({
        value: ZZ.value,
        label: (0, SZ.b)(NZ, ZZ.label, pZ)
      }))), zZ = Math.max(0, ...qZ.map((ZZ => function(ZZ) {
        let fZ = 0;
        for (const QZ of ZZ) fZ += sf.test(QZ) ? 2 : 1;
        return fZ
      }(ZZ.label)))), oZ = sZ && (0, MZ.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, MZ.jsx)(XZ, {
          status: sZ
        })
      }), nZ = (0, MZ.jsxs)("div", {
        className: "SliderText",
        children: [KZ, void 0 !== vZ && (0, MZ.jsx)(af.e, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: vZ
        })]
      });
      return "toggle" === QZ.kind ? (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(Qf.b, {
          label: KZ,
          checked: !0 === aZ,
          circleInfoText: vZ,
          disabled: GZ,
          onClick: gZ
        }), oZ]
      }) : "choice" === QZ.kind && qZ.length <= 3 ? (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(Qf.f, {
          label: KZ,
          options: qZ,
          value: String(aZ),
          circleInfoText: vZ,
          onChange: gZ
        }), oZ]
      }) : (0, MZ.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [nZ, "choice" === QZ.kind && (0, MZ.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": zZ
          },
          children: (0, MZ.jsx)(WZ.c, {
            options: qZ,
            value: String(aZ),
            disabled: GZ,
            revealOnOpen: !0,
            onChange: ZZ => {
              gZ(ZZ.value)
            }
          })
        }), ("number" === QZ.kind || "text" === QZ.kind) && (0, MZ.jsx)(EZ, {
          value: null === aZ ? "" : String(aZ),
          placeholder: uZ,
          ariaLabel: KZ,
          onSave: ZZ => {
            const fZ = ZZ.trim(),
              aZ = Number(fZ);
            return gZ("number" === QZ.kind && "" !== fZ && Number.isFinite(aZ) ? aZ : fZ)
          }
        }), "action" === QZ.kind && (0, MZ.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [qZ.length > 3 && (0, MZ.jsx)(WZ.c, {
            options: qZ,
            value: {
              value: "",
              label: null !== uZ && void 0 !== uZ ? uZ : KZ
            },
            disabled: GZ,
            revealOnOpen: !0,
            onChange: ZZ => {
              CZ(ZZ.value)
            }
          }), qZ.length > 0 && qZ.length <= 3 && qZ.map((ZZ => (0, MZ.jsx)(hZ.g, {
            className: "SmallTextLight",
            disabled: GZ,
            onClick: () => {
              CZ(ZZ.value)
            },
            children: ZZ.label
          }, ZZ.value))), 0 === qZ.length && (0, MZ.jsx)(hZ.g, {
            className: "SmallTextLight",
            disabled: GZ,
            onClick: () => {
              CZ()
            },
            children: null !== uZ && void 0 !== uZ ? uZ : KZ
          })]
        }), "names" === QZ.kind && (0, MZ.jsx)(pf, {
          names: Array.isArray(aZ) ? aZ : [],
          pending: GZ,
          onAction: CZ
        }), oZ]
      })
    }));

    function pf(ZZ) {
      let {
        names: fZ,
        pending: QZ,
        onAction: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = (0, aZ.useRef)(null), [yZ, rZ] = (0, aZ.useState)(""), NZ = () => {
        const ZZ = yZ.trim();
        "" !== ZZ && (sZ(ZZ, "add"), pZ.current && (pZ.current.value = ""), rZ(""))
      };
      return (0, MZ.jsxs)("div", {
        className: "LobbyManageNames",
        children: [fZ.map((ZZ => (0, MZ.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, MZ.jsx)("span", {
            className: "LobbyManageNameText",
            children: ZZ
          }), (0, MZ.jsx)(hZ.g, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: GZ("lobbyManage:removeName", {
              name: ZZ
            }),
            disabled: QZ,
            onClick: () => {
              sZ(ZZ, "remove")
            },
            children: (0, MZ.jsx)(KZ.d, {
              name: "xmark"
            })
          })]
        }, ZZ))), (0, MZ.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, MZ.jsx)(eZ.e, {
            domRef: pZ,
            placeholderText: GZ("lobbyManage:namePlaceholder"),
            ariaLabel: GZ("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: ZZ => {
              rZ(ZZ)
            },
            onEnter: NZ
          }), (0, MZ.jsx)(hZ.g, {
            className: "SmallTextLight",
            disabled: QZ || "" === yZ.trim(),
            onClick: NZ,
            children: GZ("lobbyManage:addHere")
          })]
        })]
      })
    }
    const yf = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function rf(ZZ, fZ) {
      return yf.map((QZ => {
        let {
          group: aZ,
          title: sZ
        } = QZ;
        const GZ = ZZ.filter((ZZ => ZZ.group === aZ && void 0 === ZZ.parent)).map((QZ => {
          const aZ = !0 === fZ(QZ) ? ZZ.filter((ZZ => ZZ.parent === QZ.key)) : [];
          return {
            rule: QZ,
            children: aZ
          }
        }));
        return {
          group: aZ,
          title: sZ,
          items: GZ
        }
      }))
    }

    function Nf(ZZ) {
      return ZZ.flatMap((ZZ => {
        let {
          items: fZ
        } = ZZ;
        return fZ.flatMap((ZZ => {
          let {
            rule: fZ,
            children: QZ
          } = ZZ;
          return [fZ, ...QZ]
        }))
      }))
    }

    function gf(ZZ) {
      let {
        manage: fZ,
        rowsShown: QZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = (0, qZ.i)("hiddenPlayerNames"), {
        rules: yZ
      } = fZ.state, NZ = (0, rZ.g)(), gZ = ZZ => {
        const fZ = NZ.get(ZZ.key);
        return void 0 === fZ ? ZZ.value : fZ
      }, CZ = rf(yZ, gZ), [KZ] = (0, aZ.useState)((() => Nf(CZ).map((ZZ => ZZ.key)))), vZ = QZ === 1 / 0 ? null : new Set(KZ.slice(0, QZ)), uZ = ZZ => null === vZ || vZ.has(ZZ.key), {
        hold: hZ
      } = NZ, oZ = (0, aZ.useCallback)(((ZZ, QZ) => {
        (0, sZ.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ZZ.key
        });
        const aZ = fZ.send({
          type: "setRule",
          key: ZZ.key,
          value: QZ
        }, `rule:${ZZ.key}`);
        return hZ(ZZ.key, QZ, aZ), aZ
      }), [fZ, hZ]), nZ = (0, aZ.useCallback)(((ZZ, QZ, aZ) => {
        (0, sZ.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: ZZ.key
        }), fZ.send({
          type: "ruleAction",
          key: ZZ.key,
          ...void 0 === QZ ? {} : {
            arg: QZ
          },
          ...void 0 === aZ ? {} : {
            op: aZ
          }
        }, `rule:${ZZ.key}`, void 0 === aZ ? GZ("lobbyManage:setJustNow") : void 0)
      }), [fZ, GZ]), JZ = ZZ => {
        const QZ = `rule:${ZZ.key}`;
        return (0, MZ.jsx)(Gf, {
          rule: ZZ,
          value: gZ(ZZ),
          status: fZ.statusOf(QZ),
          pending: fZ.isPending(QZ),
          hiddenNames: pZ,
          YF: oZ,
          onAction: nZ
        }, ZZ.key)
      };
      return (0, MZ.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: CZ.map((ZZ => {
          let {
            group: fZ,
            title: QZ,
            items: sZ
          } = ZZ;
          const pZ = sZ.filter((ZZ => {
            let {
              rule: fZ
            } = ZZ;
            return uZ(fZ)
          }));
          return 0 === pZ.length ? null : (0, MZ.jsxs)(aZ.Fragment, {
            children: [(0, MZ.jsx)(zZ.i, {
              label: GZ(QZ)
            }), pZ.map((ZZ => {
              let {
                rule: fZ,
                children: QZ
              } = ZZ;
              return 0 === QZ.length ? JZ(fZ) : (0, MZ.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [JZ(fZ), QZ.filter(uZ).map(JZ)]
              }, fZ.key)
            }))]
          }, fZ)
        }))
      })
    }
    var If = QZ(39628),
      Cf = QZ(39620);

    function Kf(ZZ) {
      let {
        sectionRef: fZ,
        held: QZ,
        heading: aZ,
        children: sZ
      } = ZZ;
      return (0, MZ.jsxs)("section", {
        ref: fZ,
        className: "ScrollSection",
        "data-pad-initial-area": QZ || void 0,
        children: [aZ && (0, MZ.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": QZ || void 0,
          "data-pad-unavailable": QZ || void 0,
          children: (0, MZ.jsx)(zZ.i, {
            label: aZ
          })
        }), sZ]
      })
    }
    var vf = QZ(45070);
    const uf = {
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
      qf = 5,
      zf = (0, aZ.memo)((function(ZZ) {
        let {
          page: fZ,
          manage: QZ,
          leaderboard: sZ,
          focusRequest: GZ,
          onFocused: pZ,
          ruleRowsShown: yZ
        } = ZZ;
        return "leaderboard" === fZ ? (0, MZ.jsx)(aZ.Suspense, {
          fallback: (0, MZ.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, MZ.jsx)(vZ.d, {})
          }),
          children: sZ
        }) : "joining" === fZ ? (0, MZ.jsx)(jZ, {
          manage: QZ
        }) : "rules" === fZ ? (0, MZ.jsx)(gf, {
          manage: QZ,
          rowsShown: yZ
        }) : (0, MZ.jsx)(UZ, {
          manage: QZ,
          focusRequest: GZ,
          onFocused: pZ
        })
      }));

    function hf(ZZ) {
      let {
        page: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)(), aZ = uf[fZ];
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(KZ.d, {
          name: aZ.icon
        }), " ", QZ(aZ.title)]
      })
    }

    function of(ZZ) {
      var fZ;
      const {
        t: QZ
      } = (0, IZ.J)(), {
        pages: GZ,
        landing: pZ
      } = ZZ, yZ = (0, aZ.useRef)(null), rZ = (0, aZ.useRef)(null), NZ = (0, aZ.useRef)(null), [KZ] = (0, aZ.useState)(null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.page) && void 0 !== fZ ? fZ : null), vZ = null !== KZ && GZ.includes(KZ) ? [KZ, ...GZ.filter((ZZ => ZZ !== KZ))] : GZ, [qZ] = (0, aZ.useState)((() => {
        const fZ = Nf(rf(ZZ.manage.state.rules, (ZZ => ZZ.value)));
        return Math.max(1, Math.ceil(fZ.length / qf))
      })), zZ = vZ.flatMap((ZZ => "rules" === ZZ ? Array(qZ).fill(ZZ) : [ZZ])), hZ = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)(ZZ), GZ = QZ >= fZ;
        return GZ && QZ !== 1 / 0 && sZ(1 / 0), (0, aZ.useLayoutEffect)((() => {
          if (GZ) return;
          let ZZ = !0;
          return (0, uZ.c)().then((() => {
            ZZ && sZ((ZZ => ZZ + 1))
          })), () => {
            ZZ = !1
          }
        }), [QZ, GZ]), GZ ? 1 / 0 : QZ
      }(1, zZ.length), oZ = zZ.slice(0, hZ), nZ = new Set(oZ), JZ = hZ < zZ.length, cZ = JZ ? oZ.filter((ZZ => "rules" === ZZ)).length * qf : 1 / 0, bZ = (0, aZ.useRef)(ZZ.focusRequest);
      bZ.current = ZZ.focusRequest;
      const AZ = (0, vf.e)({
          pages: GZ,
          bodyRef: yZ,
          innerRef: rZ,
          tabsRef: NZ,
          mountedCount: hZ,
          lastMounted: JZ ? zZ[hZ - 1] : null,
          placeFocused: ZZ => {
            const fZ = document.activeElement,
              QZ = bZ.current,
              aZ = null === QZ ? null : ZZ.querySelector(`[data-lobby-manage-row="${CSS.escape(QZ.name)}"]`);
            return !!(fZ instanceof HTMLElement && null !== aZ && void 0 !== aZ && aZ.contains(fZ)) && (fZ.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        WZ = ZZ => {
          (0, sZ.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ZZ
          }), AZ.jumpTo(ZZ)
        };
      (0, aZ.useLayoutEffect)((() => {
        null !== pZ && GZ.includes(pZ.page) && WZ(pZ.page)
      }), [null === pZ || void 0 === pZ ? void 0 : pZ.seq]);
      const {
        onFocused: SZ
      } = ZZ, {
        placeHeld: LZ
      } = AZ, eZ = (0, aZ.useCallback)((ZZ => {
        LZ(), SZ(ZZ)
      }), [SZ]);
      return (0, MZ.jsx)(Cf.e, {
        children: (0, MZ.jsxs)("div", {
          ref: yZ,
          className: "LobbyManage",
          ...AZ.scrollerProps,
          children: [GZ.length > 1 && (0, MZ.jsx)(If.d, {
            tabs: GZ.map((ZZ => ({
              value: ZZ,
              icon: uf[ZZ].icon,
              label: QZ(uf[ZZ].title)
            }))),
            value: AZ.lit,
            ariaLabel: QZ("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: WZ,
            rowRef: NZ
          }), (0, MZ.jsx)(CZ.d, {}), (0, MZ.jsx)("div", {
            ref: rZ,
            className: gZ()("ScrollSections", {
              Staging: JZ
            }),
            children: GZ.filter((ZZ => nZ.has(ZZ))).map((fZ => (0, MZ.jsx)(Kf, {
              sectionRef: AZ.sectionRef(fZ),
              held: fZ === AZ.held,
              heading: GZ.length > 1 && (0, MZ.jsx)(hf, {
                page: fZ
              }),
              children: (0, MZ.jsx)(zf, {
                page: fZ,
                manage: ZZ.manage,
                leaderboard: ZZ.leaderboard,
                focusRequest: ZZ.focusRequest,
                onFocused: eZ,
                ruleRowsShown: "rules" === fZ ? cZ : 1 / 0
              })
            }, fZ)))
          })]
        })
      })
    }

    function nf(ZZ) {
      return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.page) ? null : {
        page: ZZ.page,
        seq: ZZ.seq
      }
    }

    function Jf(ZZ) {
      let {
        leaderboard: fZ
      } = ZZ;
      const QZ = (0, rZ.e)(),
        NZ = (0, yZ.j)((0, GZ.d)()),
        gZ = (0, pZ.k)(),
        [IZ, CZ] = (0, aZ.useState)((() => nf(gZ))),
        [KZ, vZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        null === gZ && (0, sZ.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, aZ.useEffect)((() => {
        null !== gZ && (CZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.seq) === gZ.seq ? ZZ : nf(gZ))), void 0 !== gZ.focusName && "players" === gZ.page ? vZ({
          name: gZ.focusName,
          seq: gZ.seq
        }) : (0, pZ.j)(gZ.seq))
      }), [null === gZ || void 0 === gZ ? void 0 : gZ.seq]), null === QZ ? null : (0, MZ.jsx)(of, {
        pages: (0, yZ.g)(QZ.state, NZ),
        manage: QZ,
        leaderboard: fZ,
        focusRequest: KZ,
        onFocused: pZ.j,
        landing: IZ
      })
    }
  },
  42838: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      h: () => rZ
    });
    var aZ = QZ(1937),
      sZ = QZ(2671),
      GZ = QZ(2637);
    const pZ = 1e4;
    let yZ = 0;

    function rZ(ZZ) {
      const fZ = ++yZ;
      return new Promise((QZ => {
        const yZ = fZ => {
            rZ(), clearTimeout(NZ), !1 === (null === fZ || void 0 === fZ ? void 0 : fZ.ok) && (0, aZ.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ZZ.type
            }), QZ(fZ)
          },
          rZ = sZ.c.subscribe("lobbyManage", (ZZ => {
            const QZ = function(ZZ, fZ) {
              var QZ;
              return null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.results.find((ZZ => ZZ.requestId === fZ))) && void 0 !== QZ ? QZ : null
            }(ZZ, fZ);
            null !== QZ && yZ(QZ)
          })),
          NZ = setTimeout((() => {
            yZ(null)
          }), pZ);
        GZ.gameBridge.send("lobbyManage", {
          ...ZZ,
          requestId: fZ
        })
      }))
    }
    const NZ = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class gZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ;
        this.onChange = ZZ, this.sendAction = fZ, this.pending = new Map, this.statuses = new Map
      }
      send(ZZ, fZ, QZ) {
        var aZ;
        return this.statuses.delete(fZ), this.pending.set(fZ, (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 0) + 1), this.sendAction(ZZ).then((ZZ => {
          var aZ;
          const sZ = null !== ZZ && void 0 !== ZZ ? ZZ : {
              requestId: -1,
              ok: !1,
              message: NZ
            },
            GZ = (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 1) - 1;
          GZ > 0 ? this.pending.set(fZ, GZ) : this.pending.delete(fZ);
          const pZ = !sZ.ok || sZ.message.length > 0 ? sZ.message : null === QZ ? null : [QZ];
          return null !== pZ && this.statuses.set(fZ, {
            ok: sZ.ok,
            text: pZ,
            until: Date.now() + 4e3
          }), this.onChange(), sZ
        }))
      }
      show(ZZ, fZ) {
        this.statuses.set(ZZ, {
          ...fZ,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ZZ) {
        for (const [fZ, QZ] of this.statuses) QZ.until <= ZZ && this.statuses.delete(fZ)
      }
      nextDeadline() {
        let ZZ = null;
        for (const QZ of this.statuses.values()) {
          var fZ;
          ZZ = Math.min(null !== (fZ = ZZ) && void 0 !== fZ ? fZ : 1 / 0, QZ.until)
        }
        return ZZ
      }
      statusOf(ZZ, fZ) {
        const QZ = this.statuses.get(ZZ);
        return !QZ || QZ.until <= fZ ? null : {
          ok: QZ.ok,
          text: QZ.text
        }
      }
      isPending(ZZ) {
        return this.pending.has(ZZ)
      }
    }
  },
  43246: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      f: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(1509);

    function GZ(ZZ, fZ, QZ) {
      return fZ.map((fZ => {
        if ("string" === typeof fZ) return fZ;
        const aZ = "str" in fZ ? fZ.str : fZ;
        return "string" === typeof aZ ? aZ : "entityName" in aZ ? aZ.entityName : "translationKey" in aZ ? ZZ(aZ.translationKey, (0, sZ.v)(aZ.params, QZ)) : ""
      })).join("")
    }

    function pZ(ZZ, fZ, QZ, GZ, pZ) {
      return pZ - GZ < 6e4 ? ZZ(`${QZ}JustNow`) : ZZ(QZ, {
        time: (0, aZ.W)((0, sZ.r)(fZ, QZ), GZ, pZ)
      })
    }
  },
  42843: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      e: () => IZ,
      h: () => gZ,
      k: () => NZ,
      m: () => pZ,
      o: () => aZ,
      q: () => GZ
    });
    const aZ = 2;

    function sZ(ZZ, fZ, QZ) {
      const aZ = ZZ.filter((ZZ => ZZ.name !== fZ)),
        sZ = aZ.filter((ZZ => "none" === ZZ.role)).sort(((ZZ, fZ) => fZ.at - ZZ.at)),
        GZ = aZ.filter((ZZ => "none" !== ZZ.role)).sort(((ZZ, fZ) => QZ.indexOf(ZZ.role) - QZ.indexOf(fZ.role) || fZ.at - ZZ.at));
      return [...ZZ.some((ZZ => ZZ.name === fZ)) && null !== fZ ? [fZ] : [], ...[...sZ, ...GZ].map((ZZ => ZZ.name))]
    }

    function GZ(ZZ, fZ) {
      const QZ = ZZ.banned.map((ZZ => ZZ.name)),
        aZ = new Set(QZ);
      return {
        here: sZ(ZZ.here, fZ, ZZ.roles.map((ZZ => ZZ.role))),
        away: ZZ.away.filter((ZZ => !aZ.has(ZZ.name))).map((ZZ => ZZ.name)),
        banned: QZ
      }
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = new Set([...ZZ.here, ...ZZ.away, ...ZZ.banned]),
        sZ = GZ(fZ, QZ),
        pZ = fZ => {
          const QZ = sZ[fZ].filter((ZZ => !aZ.has(ZZ)));
          for (const ZZ of QZ) aZ.add(ZZ);
          return [...ZZ[fZ], ...QZ]
        };
      return {
        here: pZ("here"),
        away: pZ("away"),
        banned: pZ("banned")
      }
    }

    function yZ(ZZ, fZ) {
      const QZ = ZZ.here.find((ZZ => ZZ.name === fZ));
      if (QZ) return {
        section: "here",
        player: QZ
      };
      const aZ = ZZ.banned.find((ZZ => ZZ.name === fZ));
      if (aZ) return {
        section: "banned",
        bannedAt: aZ.at
      };
      const sZ = ZZ.away.find((ZZ => ZZ.name === fZ));
      return sZ ? {
        section: "away",
        player: sZ
      } : {
        section: "gone"
      }
    }
    const rZ = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function NZ(ZZ) {
      const fZ = ZZ.can.roles.filter((fZ => "none" !== fZ || "none" !== ZZ.role));
      return fZ.some((fZ => fZ !== ZZ.role)) ? fZ : []
    }

    function gZ(ZZ, fZ) {
      if ("banned" === ZZ.section) return {
        ...rZ,
        unban: !0
      };
      if ("gone" === ZZ.section) return rZ;
      const {
        player: QZ
      } = ZZ, aZ = "here" === ZZ.section, sZ = NZ(QZ), GZ = aZ && fZ && null !== QZ.gamemode && QZ.can.gamemode;
      return {
        gamemode: GZ,
        roles: sZ,
        fixedRole: 0 !== sZ.length || "none" === QZ.role && !GZ ? null : QZ.role,
        kick: aZ && QZ.can.kick,
        ban: QZ.can.ban,
        unban: !1
      }
    }

    function IZ(ZZ, fZ) {
      return ZZ.here.filter((ZZ => ZZ.name !== fZ && "none" === ZZ.role && ZZ.can.kick)).length
    }
  },
  43081: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(4573),
      GZ = QZ(42838);

    function pZ() {
      const ZZ = (0, sZ.i)("lobbyManage"),
        [fZ, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0),
        [pZ] = (0, aZ.useState)((() => new GZ.e(QZ)));
      return (0, aZ.useEffect)((() => {
        const ZZ = pZ.nextDeadline();
        if (null === ZZ) return;
        const fZ = setTimeout((() => {
          pZ.expire(Date.now()), QZ()
        }), Math.max(0, ZZ - Date.now()));
        return () => {
          clearTimeout(fZ)
        }
      })), (0, aZ.useMemo)((() => null === ZZ ? null : {
        state: ZZ,
        send: (ZZ, fZ, aZ) => {
          const sZ = pZ.send(ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
          return QZ(), sZ
        },
        statusOf: ZZ => pZ.statusOf(ZZ, Date.now()),
        showStatus: (ZZ, fZ) => {
          pZ.show(ZZ, fZ)
        },
        isPending: ZZ => pZ.isPending(ZZ)
      }), [ZZ, fZ, pZ])
    }

    function yZ() {
      const [ZZ, fZ] = (0, aZ.useState)(new Map);
      return {
        get: fZ => ZZ.get(fZ),
        hold: (0, aZ.useCallback)(((ZZ, QZ, aZ) => {
          fZ((fZ => new Map(fZ).set(ZZ, QZ))), aZ.then((() => {
            fZ((fZ => {
              const QZ = new Map(fZ);
              return QZ.delete(ZZ), QZ
            }))
          }))
        }), [])
      }
    }
  },
  45070: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      let {
        pages: fZ,
        bodyRef: QZ,
        innerRef: sZ,
        tabsRef: GZ,
        mountedCount: pZ,
        lastMounted: yZ,
        placeFocused: rZ
      } = ZZ;
      const NZ = (0, aZ.useRef)(new Map),
        [gZ, IZ] = (0, aZ.useState)(null),
        CZ = (0, aZ.useRef)(gZ),
        KZ = (0, aZ.useRef)(0),
        [vZ, uZ] = (0, aZ.useState)(fZ[0]),
        qZ = null !== gZ && void 0 !== gZ ? gZ : fZ.includes(vZ) ? vZ : fZ[0],
        zZ = (0, aZ.useRef)(rZ);
      zZ.current = rZ;
      const hZ = ZZ => {
          CZ.current = ZZ, IZ(ZZ)
        },
        oZ = ZZ => {
          var fZ;
          const aZ = QZ.current,
            sZ = NZ.current.get(ZZ);
          void 0 !== sZ && (!0 !== (null === (fZ = zZ.current) || void 0 === fZ ? void 0 : fZ.call(zZ, sZ)) && (null === sZ.previousElementSibling ? aZ.scrollTop = 0 : sZ.scrollIntoView({
            block: "start"
          })), KZ.current = aZ.scrollTop)
        },
        nZ = () => {
          null !== CZ.current && oZ(CZ.current)
        },
        JZ = () => {
          const ZZ = QZ.current,
            aZ = ZZ.getBoundingClientRect().top,
            sZ = fZ.map((ZZ => {
              var fZ, QZ;
              return (null !== (fZ = null === (QZ = NZ.current.get(ZZ)) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect().top) && void 0 !== fZ ? fZ : 1 / 0) - aZ
            })),
            GZ = null === yZ && ZZ.scrollTop + ZZ.clientHeight >= ZZ.scrollHeight - 1;
          uZ(fZ[function(ZZ, fZ) {
            if (fZ) return ZZ.length - 1;
            const QZ = ZZ.findLastIndex((ZZ => ZZ <= 1));
            return Math.max(0, QZ)
          }(sZ, GZ)])
        },
        cZ = () => {
          null !== CZ.current && (hZ(null), JZ())
        };
      (0, aZ.useLayoutEffect)((() => {
        null === CZ.current || fZ.includes(CZ.current) || cZ()
      })), (0, aZ.useLayoutEffect)((() => {
        const ZZ = CZ.current;
        null !== ZZ && (null === yZ || fZ.indexOf(yZ) < fZ.indexOf(ZZ)) && oZ(ZZ)
      }), [pZ]), (0, aZ.useEffect)((() => {
        const ZZ = new ResizeObserver(nZ);
        return ZZ.observe(QZ.current), ZZ.observe(sZ.current), () => {
          ZZ.disconnect()
        }
      }), []);
      const bZ = (0, aZ.useRef)(new Map);
      return {
        lit: qZ,
        held: gZ,
        jumpTo: ZZ => {
          hZ(ZZ), oZ(ZZ)
        },
        placeHeld: nZ,
        sectionRef: ZZ => {
          let fZ = bZ.current.get(ZZ);
          return void 0 === fZ && (fZ = fZ => {
            fZ ? NZ.current.set(ZZ, fZ) : NZ.current.delete(ZZ)
          }, bZ.current.set(ZZ, fZ)), fZ
        },
        scrollerProps: {
          onScroll: () => {
            null === CZ.current ? JZ() : Math.abs(QZ.current.scrollTop - KZ.current) > 1 && cZ()
          },
          onClick: ZZ => {
            var fZ;
            null !== (fZ = GZ.current) && void 0 !== fZ && fZ.contains(ZZ.target) || cZ()
          },
          onFocus: ZZ => {
            var fZ;
            const QZ = null === CZ.current ? null : NZ.current.get(CZ.current);
            !QZ || QZ.contains(ZZ.target) || null !== (fZ = GZ.current) && void 0 !== fZ && fZ.contains(ZZ.target) || cZ()
          }
        }
      }
    }
  },
  42984: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2253),
      yZ = QZ(1909),
      rZ = QZ(1923),
      NZ = QZ(1829),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        label: fZ,
        icon: QZ,
        placeholder: sZ,
        onSubmit: IZ
      } = ZZ;
      const CZ = (0, aZ.useRef)(null),
        [KZ, vZ] = (0, aZ.useState)(""),
        [uZ, qZ] = (0, aZ.useState)("Enter"),
        [zZ, hZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        if ("Success" !== uZ && "Error" !== uZ) return;
        const ZZ = setTimeout((() => {
          "Success" === uZ && CZ.current && (CZ.current.value = "", vZ("")), qZ("Enter")
        }), "Success" === uZ ? 1e3 : 4e3);
        return () => {
          clearTimeout(ZZ)
        }
      }), [uZ]);
      const oZ = () => {
        const ZZ = KZ.trim();
        "" !== ZZ && "Enter" === uZ && (qZ("Loading"), IZ(ZZ).then((ZZ => {
          CZ.current && ("error" in ZZ ? null === ZZ.error ? qZ("Enter") : (hZ(ZZ.error), qZ("Error")) : qZ("Success"))
        })))
      };
      return (0, gZ.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ZZ => {
          ZZ.target === CZ.current && "Escape" !== ZZ.key && ZZ.stopPropagation()
        },
        children: [(0, gZ.jsxs)("div", {
          className: GZ()("AddFriendBodyOverlay", `AddFriendBodyOverlay${uZ}`),
          children: ["Loading" === uZ && (0, gZ.jsx)(rZ.d, {}), "Success" === uZ && (0, gZ.jsx)(NZ.d, {
            name: "check"
          }), "Error" === uZ && zZ]
        }), (0, gZ.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, gZ.jsx)(pZ.e, {
            className: "PlayerSearchInput",
            domRef: CZ,
            maxLength: 32,
            placeholderText: sZ,
            ariaLabel: sZ,
            stopPropagation: !1,
            onValueChange: ZZ => {
              vZ(ZZ)
            },
            onEnter: oZ
          }), (0, gZ.jsxs)(yZ.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== uZ || "" === KZ.trim(),
            onClick: oZ,
            children: [(0, gZ.jsx)(NZ.d, {
              name: QZ
            }), " ", fZ]
          })]
        })]
      })
    }
  },
  42967: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(1395);
    const NZ = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      gZ = ["unlisted", "public", "whitelist", "private"];

    function IZ(ZZ) {
      let {
        visibility: fZ,
        onPick: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)(), IZ = (0, aZ.useRef)([]);
      return (0, rZ.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sZ("worldSocial:whoCanJoin"),
        children: gZ.map(((ZZ, aZ) => {
          const pZ = ZZ === fZ;
          return (0, rZ.jsxs)("button", {
            ref: ZZ => {
              IZ.current[aZ] = ZZ
            },
            type: "button",
            className: GZ()("WorldSocialTile", {
              WorldSocialTileSelected: pZ
            }),
            "aria-pressed": pZ,
            tabIndex: pZ ? 0 : -1,
            onKeyDown: ZZ => {
              ((ZZ, fZ) => {
                const QZ = "ArrowRight" === ZZ.key || "ArrowDown" === ZZ.key ? 1 : "ArrowLeft" === ZZ.key || "ArrowUp" === ZZ.key ? -1 : 0;
                var aZ;
                0 !== QZ && (ZZ.preventDefault(), null === (aZ = IZ.current[(fZ + QZ + gZ.length) % gZ.length]) || void 0 === aZ || aZ.focus())
              })(ZZ, aZ)
            },
            onClick: () => {
              QZ(ZZ)
            },
            children: [(0, rZ.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, rZ.jsx)(yZ.d, {
                name: NZ[ZZ]
              })
            }), (0, rZ.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, rZ.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sZ(`worldSocial:${ZZ}`)
              }), (0, rZ.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sZ(`worldSocial:${ZZ}Description`)
              })]
            })]
          }, ZZ)
        }))
      })
    }
  },
  42979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(1509),
      sZ = QZ(5824),
      GZ = QZ(7242),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        oC: fZ,
        children: QZ,
        ...yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, aZ.J)();
      return (0, pZ.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          fZ.onChange(!fZ.on)
        },
        children: (0, pZ.jsx)(sZ.e, {
          ...yZ,
          opensProfileCard: !1,
          children: (0, pZ.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ZZ => {
              ZZ.stopPropagation()
            },
            children: [QZ, (0, pZ.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, pZ.jsx)(GZ.c, {
                checked: fZ.on,
                disabled: !1,
                ariaLabel: rZ("worldSocial:letJoin", {
                  playerName: yZ.playerSocialPreview.name
                }),
                onChange: ZZ => {
                  fZ.onChange(ZZ.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => hZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(2158),
      rZ = QZ(116),
      NZ = QZ(20),
      gZ = QZ(1937),
      IZ = QZ(5876),
      CZ = QZ(7165),
      KZ = QZ(39692),
      vZ = QZ(1909),
      uZ = QZ(1829),
      qZ = QZ(1581),
      zZ = QZ(1395);

    function hZ(ZZ) {
      let {
        worldCode: fZ,
        message: QZ,
        discordInvite: sZ,
        pending: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, pZ.J)(), {
        isTouchScreen: nZ
      } = (0, NZ.p)(["isTouchScreen"]), [JZ] = (0, aZ.useState)(nZ), cZ = rZ.featureFlags.canUseInviteLinks || (0, IZ.c)(), bZ = (0, KZ.i)(cZ && null === QZ), [AZ, WZ] = (0, IZ.l)(), SZ = (0, aZ.useRef)(null);
      if (null !== QZ) return (0, zZ.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, zZ.jsx)(uZ.d, {
          name: "lock"
        }), (0, zZ.jsx)("span", {
          children: QZ
        })]
      });
      const LZ = cZ ? bZ : fZ,
        eZ = JZ && cZ && (0, IZ.e)(),
        MZ = ZZ => {
          null !== LZ && (0, IZ.h)(LZ, {
            useShareSheet: ZZ,
            shareText: oZ("socialBar:worldLinkShareText"),
            onOutcome: ZZ => {
              if ((0, gZ.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ZZ || cZ ? ZZ : "code"
                }), "copied" === ZZ) WZ();
              else if ("failed" === ZZ) {
                var fZ;
                null === (fZ = SZ.current) || void 0 === fZ || fZ.focus(), yZ.k.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, zZ.jsxs)("div", {
        className: GZ()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: eZ
        }),
        children: [!cZ && (0, zZ.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: oZ("worldSocial:worldCode")
        }), (0, zZ.jsx)(qZ.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: SZ,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== LZ && void 0 !== LZ ? LZ : "",
          "aria-label": oZ(cZ ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ZZ => {
            ZZ.currentTarget.select()
          }
        }), (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialCopy",
          disabled: hZ || null === LZ,
          onClick: () => {
            MZ(!1)
          },
          children: [(0, zZ.jsx)(uZ.d, {
            name: AZ ? "check" : "copy"
          }), " ", oZ(AZ ? "general:copied" : "general:copy")]
        }), sZ && (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialCopy",
          disabled: hZ,
          onClick: CZ.openDiscordInvite,
          children: [(0, zZ.jsx)(uZ.d, {
            name: "user-plus"
          }), " ", oZ("general:invite")]
        }), eZ && (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialShare",
          disabled: hZ || null === LZ,
          onClick: () => {
            MZ(!0)
          },
          children: [(0, zZ.jsx)(uZ.d, {
            name: "up-from-bracket"
          }), " ", oZ("worldSocial:share")]
        })]
      })
    }
  },
  42976: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ,
      e: () => CZ,
      g: () => IZ
    });
    var aZ = QZ(450),
      sZ = QZ(1509),
      GZ = QZ(2143),
      pZ = QZ(5824),
      yZ = QZ(5331),
      rZ = QZ(1909),
      NZ = QZ(42979),
      gZ = QZ(1395);

    function IZ(ZZ, fZ) {
      var QZ;
      return {
        isError: !1,
        name: ZZ,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== fZ && void 0 !== fZ ? fZ : {},
        nameColour: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.nameColour) && void 0 !== QZ ? QZ : aZ.e,
        location: {
          status: "offline"
        }
      }
    }

    function CZ(ZZ) {
      let {
        player: fZ,
        isFriend: QZ = !1,
        status: aZ,
        showLocation: rZ = void 0 === aZ,
        oC: IZ,
        onSendFriendRequest: CZ,
        actions: KZ,
        zIndex: vZ
      } = ZZ;
      const {
        t: uZ
      } = (0, sZ.J)();
      let qZ = aZ;
      null !== IZ && void 0 !== IZ && IZ.on && (qZ = (0, gZ.jsxs)(gZ.Fragment, {
        children: [null !== aZ && void 0 !== aZ ? aZ : (0, gZ.jsx)(yZ.e, {
          socialPreview: fZ
        }), (0, gZ.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", uZ("worldSocial:canJoin")]
        })]
      }));
      const zZ = {
        playerSocialPreview: fZ,
        isFriend: QZ,
        hideFriendBadge: !0,
        onFriendRemoved: QZ ? ZZ => {
          GZ.e.removeFriendFromState(ZZ)
        } : void 0,
        status: qZ,
        showLocation: rZ,
        onSendFriendRequest: CZ,
        zIndex: vZ
      };
      return IZ ? (0, gZ.jsx)(NZ.e, {
        ...zZ,
        oC: IZ,
        children: KZ
      }) : (0, gZ.jsx)(pZ.e, {
        ...zZ,
        opensProfileCard: !1,
        children: KZ || void 0
      })
    }

    function KZ(ZZ) {
      let {
        row: fZ,
        oC: QZ,
        canInvite: aZ,
        pending: GZ,
        invited: pZ,
        onInvite: yZ,
        zIndex: NZ
      } = ZZ;
      const {
        t: IZ
      } = (0, sZ.J)(), KZ = "online" === fZ.place ? rZ.d : rZ.g;
      return (0, gZ.jsx)(CZ, {
        player: fZ.friend,
        isFriend: !0,
        status: "here" === fZ.place ? IZ("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        oC: QZ,
        zIndex: NZ,
        actions: aZ && (0, gZ.jsx)(KZ, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: GZ || pZ,
          onClick: yZ,
          ariaLabel: `${IZ("worldSocial:invite")} ${fZ.friend.name}`,
          children: IZ(pZ ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42946: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      i: () => rZ,
      m: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(3127),
      GZ = QZ(2671),
      pZ = QZ(1428),
      yZ = QZ(2158);

    function rZ(ZZ) {
      const fZ = {
        lobbyName: ZZ,
        answer: null,
        response: sZ.c.getSocialSettings(ZZ)
      };
      return fZ.response.then((ZZ => {
        fZ.answer = ZZ
      })), fZ
    }
    const NZ = new Map;

    function gZ(ZZ) {
      NZ.set(ZZ.lobbyName, ZZ)
    }
    const IZ = new Map;

    function CZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = pZ.userContextManager.peekCurrentUserContextOwner()) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
    }

    function KZ(ZZ) {
      const [fZ] = (0, aZ.useState)((() => function(ZZ) {
        var fZ;
        const QZ = null !== (fZ = NZ.get(ZZ)) && void 0 !== fZ ? fZ : null;
        return null !== QZ && void 0 !== QZ && QZ.answer && "error" in QZ.answer ? null : QZ
      }(ZZ))), [QZ] = (0, aZ.useState)((() => function(ZZ, fZ) {
        if (null !== fZ && void 0 !== fZ && fZ.answer && "settings" in fZ.answer) return {
          settings: fZ.answer.settings,
          cached: !1
        };
        const QZ = function(ZZ) {
          var fZ;
          if (!ZZ) return null;
          const QZ = "owner" === ZZ.you.role || "coOwner" === ZZ.you.role;
          return {
            visibility: ZZ.visibility,
            canManage: QZ,
            whitelist: QZ ? [...null !== (fZ = ZZ.whitelist) && void 0 !== fZ ? fZ : []] : []
          }
        }(GZ.c.get("lobbyManage"));
        if (QZ) return {
          settings: QZ,
          cached: !1
        };
        const aZ = IZ.get(ZZ),
          sZ = CZ(),
          pZ = aZ && null !== sZ && aZ.account === sZ && !aZ.settings.canManage ? aZ.settings : null;
        return {
          settings: pZ,
          cached: null !== pZ
        }
      }(ZZ, fZ))), [pZ, rZ] = (0, aZ.useState)(QZ.settings), [gZ, KZ] = (0, aZ.useState)(null === QZ.settings || QZ.cached), [vZ, uZ] = (0, aZ.useState)(!0), qZ = (0, aZ.useRef)(pZ);
      qZ.current = pZ;
      const zZ = (0, aZ.useRef)(QZ.cached),
        hZ = (0, aZ.useRef)(0),
        oZ = (0, aZ.useRef)(0),
        nZ = (0, aZ.useRef)(!1),
        JZ = (0, aZ.useRef)(!0),
        cZ = (0, aZ.useCallback)(((fZ, QZ) => {
          zZ.current = !1, null !== QZ && QZ === CZ() && IZ.set(ZZ, {
            account: QZ,
            settings: fZ
          })
        }), [ZZ]),
        bZ = (0, aZ.useCallback)((async fZ => {
          const QZ = ++hZ.current,
            aZ = CZ(),
            GZ = await (null !== fZ && void 0 !== fZ ? fZ : sZ.c.getSocialSettings(ZZ));
          JZ.current && QZ === hZ.current && (uZ(!1), KZ(!1), "error" in GZ ? zZ.current && (zZ.current = !1, IZ.delete(ZZ), qZ.current = null, rZ(null)) : (cZ(GZ.settings, aZ), rZ(GZ.settings)))
        }), [ZZ, cZ]),
        AZ = (0, aZ.useCallback)((() => {
          uZ(!0), bZ()
        }), [bZ]),
        WZ = (0, aZ.useCallback)((() => {
          oZ.current > 0 ? nZ.current = !0 : bZ()
        }), [bZ]);
      (0, aZ.useEffect)((() => (JZ.current = !0, NZ.delete(ZZ), uZ(!0), bZ(null === fZ || void 0 === fZ ? void 0 : fZ.response), () => {
        JZ.current = !1
      })), [bZ, ZZ, fZ]);
      const SZ = ZZ => {
        hZ.current++, zZ.current = !1, uZ(!1), KZ(!1), qZ.current = ZZ, rZ(ZZ)
      };
      return {
        settings: pZ,
        unconfirmed: gZ,
        loading: vZ,
        retry: AZ,
        refresh: WZ,
        change: async function(fZ, QZ) {
          let {
            quiet: aZ = !1,
            onAnswer: GZ
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const pZ = qZ.current;
          if (null === pZ) return !1;
          const rZ = CZ();
          SZ(QZ(pZ)), oZ.current > 0 && (nZ.current = !0), oZ.current++;
          const NZ = await sZ.c.setSocialSettings(ZZ, fZ);
          oZ.current--;
          const gZ = !("error" in NZ);
          if (!JZ.current) return gZ;
          if (null === GZ || void 0 === GZ || GZ(NZ), aZ);
          else if ("error" in NZ) yZ.k.showMessage({
            translationKey: NZ.error
          });
          else
            for (const ZZ of NZ.notFound) yZ.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ZZ
              }
            });
          if (oZ.current > 0) return gZ;
          const IZ = nZ.current;
          return nZ.current = !1, !IZ && "settings" in NZ ? (cZ(NZ.settings, rZ), SZ(NZ.settings)) : (IZ || SZ(pZ), bZ()), gZ
        }
      }
    }
  },
  42951: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      const QZ = fZ.toLowerCase();
      for (const aZ of ZZ)
        if (aZ.toLowerCase() === QZ) return !0;
      return !1
    }

    function sZ(ZZ, fZ, QZ) {
      const sZ = [],
        GZ = [],
        pZ = [];
      for (const yZ of ZZ) !yZ.isError && yZ.name && ("inGame" === yZ.location.status && yZ.location.inLobbyName === fZ || aZ(QZ, yZ.name) ? GZ.push({
        friend: yZ,
        place: "here"
      }) : "offline" === yZ.location.status ? pZ.push({
        friend: yZ,
        place: "offline"
      }) : sZ.push({
        friend: yZ,
        place: "online"
      }));
      return [...sZ, ...GZ, ...pZ]
    }

    function GZ(ZZ, fZ, QZ) {
      const sZ = [],
        GZ = ZZ.flatMap((ZZ => "here" === ZZ.place ? [ZZ.friend.name] : []));
      for (const pZ of [...GZ, ...fZ]) aZ(sZ, pZ) || aZ(QZ, pZ) || sZ.push(pZ);
      return sZ
    }

    function pZ(ZZ, fZ) {
      return null === ZZ || void 0 === ZZ || !ZZ.canManage || aZ(ZZ.whitelist, fZ) ? "none" : "whitelist" === ZZ.visibility ? "required" : "quiet"
    }

    function yZ(ZZ) {
      if (null === ZZ) return !0;
      const {
        visibility: fZ
      } = ZZ;
      return "public" === fZ || "unlisted" === fZ || "whitelist" === fZ && ZZ.canManage
    }

    function rZ(ZZ, fZ, QZ) {
      if (QZ) {
        const QZ = fZ.filter((fZ => !aZ(ZZ.whitelist, fZ)));
        return {
          ...ZZ,
          whitelist: [...ZZ.whitelist, ...QZ]
        }
      }
      return {
        ...ZZ,
        whitelist: ZZ.whitelist.filter((ZZ => !aZ(fZ, ZZ)))
      }
    }

    function NZ(ZZ, fZ) {
      const QZ = [];
      for (let aZ = 0; aZ < ZZ.length; aZ += fZ) QZ.push(ZZ.slice(aZ, aZ + fZ));
      return QZ
    }
    QZ.d(fZ, {
      d: () => yZ,
      h: () => GZ,
      l: () => sZ,
      n: () => aZ,
      r: () => NZ,
      t: () => pZ,
      x: () => rZ
    })
  },
  43255: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(4573);

    function GZ() {
      const ZZ = (0, sZ.i)("lobbyLeaderboardInfo");
      return (0, aZ.useMemo)((() => function(ZZ) {
        if (null === ZZ) return null;
        const fZ = Object.entries(ZZ),
          QZ = fZ.filter((ZZ => {
            let [, fZ] = ZZ;
            return void 0 !== fZ
          }));
        if (QZ.length === fZ.length) return ZZ;
        const aZ = Object.fromEntries(QZ),
          sZ = Object.keys(ZZ).filter((ZZ => !Object.hasOwn(aZ, ZZ)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sZ.join(", ")}`), aZ
      }(ZZ)), [ZZ])
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);