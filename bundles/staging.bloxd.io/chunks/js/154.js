export const id = 154;
export const ids = [151, 154];
export const modules = {
  45410: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      LobbyManageView: () => wE
    });
    var cD = aD(70),
      mD = aD(2040),
      kD = aD(43475),
      TD = aD(4989),
      vD = aD(4991),
      nD = aD(43316),
      sD = aD(1399),
      ID = aD.n(sD),
      uD = aD(1522),
      yD = aD(40131),
      SD = aD(1911),
      CD = aD(2025),
      FD = aD(1178);
    var jD = aD(2820),
      VD = aD(4022),
      eD = aD(2012),
      bD = aD(43087),
      WD = aD(4014),
      wD = aD(3979),
      MD = aD(2816),
      AD = aD(43196),
      PD = aD(2246),
      ND = aD(6082),
      GD = aD(43468),
      tD = aD(2729),
      KD = aD(2361),
      HD = aD(1435);

    function QD(DD) {
      let {
        status: ED
      } = DD;
      return (0, HD.jsx)("span", {
        className: ID()("LobbyManageStatus", {
          LobbyManageStatusRefused: !ED.ok
        }),
        children: (0, HD.jsx)(tD.c, {
          text: ED.text
        })
      })
    }

    function rD(DD) {
      let {
        names: ED,
        cap: aD,
        filterFrom: mD,
        moreLabel: kD,
        reveal: TD = null,
        renderRow: vD
      } = DD;
      const {
        t: nD
      } = (0, uD.H)(), [sD, ID] = (0, cD.useState)(!1), [yD, CD] = (0, cD.useState)(""), FD = sD || null !== TD && ED.indexOf(TD) >= aD, jD = (FD || ED.length <= aD) && null !== mD && ED.length > mD, eD = yD.trim().toLowerCase();
      let bD = FD ? ED : ED.slice(0, aD);
      return jD && "" !== eD && (bD = bD.filter((DD => DD.toLowerCase().includes(eD)))), (0, HD.jsxs)(HD.Fragment, {
        children: [jD && (0, HD.jsx)(KD.c, {
          className: "LobbyManageFilter",
          placeholderText: nD("lobbyManage:findName"),
          ariaLabel: nD("lobbyManage:findName"),
          onValueChange: DD => {
            CD(DD)
          }
        }), bD.length > 0 && (0, HD.jsx)("div", {
          className: "PlayerRows",
          children: bD.map(((DD, ED) => vD(DD, bD.length - ED)))
        }), !FD && ED.length > aD && (0, HD.jsx)("div", {
          className: "LobbyManageMore",
          children: (0, HD.jsx)(VD.i, {
            label: (0, HD.jsxs)(HD.Fragment, {
              children: [kD, " ", (0, HD.jsx)(SD.e, {
                name: "angle-down"
              })]
            }),
            onClick: () => {
              ID(!0)
            }
          })
        })]
      })
    }

    function qD(DD) {
      let {
        value: ED,
        placeholder: aD,
        ariaLabel: mD,
        maxLength: kD,
        wide: TD = !1,
        onSave: vD
      } = DD;
      const nD = (0, cD.useRef)(null),
        [sD, uD] = (0, cD.useState)(0),
        yD = (0, cD.useRef)(!0),
        SD = (0, cD.useRef)(null),
        CD = (0, cD.useRef)({
          value: ED,
          onSave: vD
        });
      CD.current = {
        value: ED,
        onSave: vD
      };
      const FD = () => {
        const DD = SD.current;
        SD.current = null, null !== DD && DD !== CD.current.value && CD.current.onSave(DD).then((() => {
          yD.current && uD((DD => DD + 1))
        }))
      };
      return (0, cD.useEffect)((() => {
        null === SD.current && nD.current && (nD.current.value = ED)
      }), [ED, sD]), (0, cD.useEffect)((() => () => {
        yD.current = !1, FD()
      }), []), (0, HD.jsx)("div", {
        className: ID()("LobbyManageRuleInput", {
          LobbyManageRuleInputWide: TD
        }),
        onBlur: FD,
        children: (0, HD.jsx)(KD.c, {
          domRef: nD,
          defaultValue: ED,
          placeholderText: aD,
          ariaLabel: mD,
          maxLength: kD,
          onValueChange: DD => {
            SD.current = DD
          },
          onEnter: FD
        })
      })
    }
    const BD = ["mod", "coOwner"],
      JD = {
        coOwner: "lobbyManage:roleCanCoOwner",
        mod: "lobbyManage:roleCanMod",
        coder: "lobbyManage:roleCanCoder",
        builder: "lobbyManage:roleCanBuilder"
      };

    function RD(DD) {
      var ED, aD, kD, TD;
      let {
        name: vD,
        place: sD,
        openedIn: ID,
        isYou: yD,
        manage: CD,
        hiddenNames: FD,
        zIndex: jD
      } = DD;
      const {
        t: VD,
        selectedLanguage: tD
      } = (0, uD.H)(), [KD, rD] = (0, cD.useState)(null), {
        state: qD
      } = CD, RD = `player:${vD}`, XD = (0, bD.j)(sD, null !== qD.gamemodes), oD = CD.statusOf(RD), LD = CD.isPending(RD), xD = (0, nD.c)(), iD = Date.now(), zD = DD => {
        var ED, aD;
        return null !== (ED = null === (aD = (DD => qD.roles.find((ED => ED.role === DD)))(DD)) || void 0 === aD ? void 0 : aD.label) && void 0 !== ED ? ED : DD
      }, fD = DD => {
        const ED = JD[DD];
        return void 0 === ED ? void 0 : VD(ED)
      }, lD = "here" === sD.section || "away" === sD.section ? sD.player : null, hD = null !== (ED = xD.get("role")) && void 0 !== ED ? ED : null === lD || void 0 === lD ? void 0 : lD.role, YD = "here" === sD.section ? sD.player.id : null, UD = (0, MD.e)(vD), pD = null === YD ? null !== (aD = (0, wD.b)(vD)) && void 0 !== aD ? aD : (0, AD.k)(vD, null) : (0, wD.h)(YD, vD).playerSocialPreview, gD = function() {
        CD.send(...arguments)
      }, ZD = (DD, ED) => {
        xD.hold("role", DD, CD.send({
          type: "setRole",
          name: vD,
          role: DD
        }, RD, ED))
      };
      let OD = null;
      if ("ban" === (null === KD || void 0 === KD ? void 0 : KD.kind)) OD = VD("lobbyManageEntry:banConfirm", {
        playerName: vD
      });
      else if ("role" === (null === KD || void 0 === KD ? void 0 : KD.kind)) {
        var dD;
        OD = `${VD("lobbyManage:roleConfirm",{playerName:vD,role:zD(KD.role)})} ${null!==(dD=fD(KD.role))&&void 0!==dD?dD:""}`
      } else if (oD) OD = (0, HD.jsx)(QD, {
        status: oD
      });
      else if (yD) OD = VD("lobbyManage:you");
      else if ("here" === sD.section) "none" === sD.player.role && iD - sD.player.at < 6e5 && (OD = (0, GD.f)(VD, tD.code, "lobbyManage:joinedAgo", sD.player.at, iD));
      else if ("away" === sD.section) {
        if (sD.player.at > 0) {
          const DD = "kicked" === sD.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
          OD = (0, GD.f)(VD, tD.code, DD, sD.player.at, iD)
        }
      } else "banned" === sD.section ? null !== sD.bannedAt && (OD = (0, GD.f)(VD, tD.code, "lobbyManage:bannedAgo", sD.bannedAt, iD)) : "banned" === ID && (OD = VD("lobbyManageEntry:unbanned"));
      return (0, HD.jsx)("div", {
        className: "LobbyManagePlayerRow",
        "data-lobby-manage-row": vD,
        children: (0, HD.jsxs)(WD.g, {
          playerSocialPreview: pD,
          isFriend: UD,
          onFriendRemoved: DD => {
            PD.b.removeFriendFromState(DD)
          },
          status: OD,
          opensProfileCard: !yD && (0, wD.j)(!0, vD, FD),
          zIndex: jD,
          children: [null !== KD && (0, HD.jsxs)("div", {
            className: "LobbyManageButtons",
            children: ["ban" === KD.kind && (0, HD.jsxs)(eD.R, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.ban",
                value: "row"
              },
              onClick: () => {
                rD(null), gD({
                  type: "ban",
                  name: vD
                }, RD)
              },
              children: [(0, HD.jsx)(SD.e, {
                name: "gavel"
              }), (0, HD.jsx)("span", {
                className: "LobbyManageButtonLabel",
                children: VD("lobbyManageEntry:ban")
              })]
            }), "role" === KD.kind && (0, HD.jsx)(eD.h, {
              className: "LobbyManageIconButton SmallTextLight",
              analyticsClick: {
                id: "lobby_manage.set_role",
                value: KD.role
              },
              onClick: () => {
                rD(null), ZD(KD.role)
              },
              children: VD("lobbyManage:makeRole", {
                role: zD(KD.role)
              })
            }), (0, HD.jsx)(eD.i, {
              className: "LobbyManageIconButton SmallTextLight",
              onClick: () => {
                rD(null)
              },
              children: VD("general:cancel")
            })]
          }), null === KD && (0, HD.jsxs)(HD.Fragment, {
            children: [(0, HD.jsxs)("div", {
              className: "LobbyManageChoices",
              children: [XD.gamemode && null !== lD && (0, HD.jsx)(ND.c, {
                options: (null !== (kD = qD.gamemodes) && void 0 !== kD ? kD : []).map((DD => ({
                  value: DD.value,
                  label: (0, GD.e)(VD, DD.label, FD)
                }))),
                value: null !== (TD = xD.get("gamemode")) && void 0 !== TD ? TD : lD.gamemode,
                disabled: LD,
                revealOnOpen: !0,
                onChange: DD => {
                  (0, mD.reportAnalyticsClick)({
                    id: "lobby_manage.set_gamemode",
                    value: DD.value
                  }), xD.hold("gamemode", DD.value, CD.send({
                    type: "setGamemode",
                    name: vD,
                    gamemode: DD.value
                  }, RD))
                }
              }), XD.roles.length > 0 && null !== lD && (0, HD.jsx)(ND.c, {
                options: [...qD.roles].reverse().filter((DD => XD.roles.includes(DD.role))).map((DD => ({
                  value: DD.role,
                  label: DD.label
                }))),
                value: "none" === hD ? void 0 : hD,
                placeholder: VD("lobbyManageEntry:giveRole"),
                disabled: LD,
                revealOnOpen: !0,
                onChange: DD => {
                  var ED;
                  (ED = DD.value) !== (null === lD || void 0 === lD ? void 0 : lD.role) && (BD.includes(ED) ? rD({
                    kind: "role",
                    role: ED
                  }) : ((0, mD.reportAnalyticsClick)({
                    id: "lobby_manage.set_role",
                    value: ED
                  }), ZD(ED, fD(ED))))
                }
              }), null !== XD.fixedRole && (0, HD.jsx)("div", {
                className: "LobbyManageChoiceFixed",
                children: zD(XD.fixedRole)
              })]
            }), (0, HD.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [XD.kick && (0, HD.jsxs)(eD.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${VD("lobbyManageEntry:kick")} ${vD}`,
                disabled: LD,
                analyticsClick: {
                  id: "lobby_manage.kick",
                  value: "row"
                },
                onClick: () => {
                  gD({
                    type: "kick",
                    name: vD
                  }, RD)
                },
                children: [(0, HD.jsx)(SD.e, {
                  name: "person-falling-burst"
                }), (0, HD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VD("lobbyManageEntry:kick")
                })]
              }), XD.ban && (0, HD.jsxs)(eD.U, {
                className: "LobbyManageOutlineButton SmallTextLight",
                ariaLabel: `${VD("lobbyManageEntry:ban")} ${vD}`,
                disabled: LD,
                padDestructive: !0,
                onClick: () => {
                  rD({
                    kind: "ban"
                  })
                },
                children: [(0, HD.jsx)(SD.e, {
                  name: "gavel"
                }), (0, HD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VD("lobbyManageEntry:ban")
                })]
              }), XD.unban && (0, HD.jsxs)(eD.i, {
                className: "LobbyManageIconButton SmallTextLight",
                ariaLabel: `${VD("lobbyManageEntry:unban")} ${vD}`,
                disabled: LD,
                analyticsClick: {
                  id: "lobby_manage.unban"
                },
                onClick: () => {
                  gD({
                    type: "unban",
                    name: vD
                  }, RD)
                },
                children: [(0, HD.jsx)(SD.e, {
                  name: "user-unlock"
                }), (0, HD.jsx)("span", {
                  className: "LobbyManageButtonLabel",
                  children: VD("lobbyManageEntry:unban")
                })]
              })]
            })]
          })]
        })
      })
    }
    var XD = aD(4036);

    function oD(DD) {
      var ED, aD, mD, kD;
      let {
        manage: TD,
        focusRequest: vD,
        onFocused: nD
      } = DD;
      const {
        t: sD
      } = (0, uD.H)(), ID = (0, jD.j)("players"), yD = (0, jD.j)("hiddenPlayerNames"), CD = (0, cD.useRef)(null), {
        state: FD
      } = TD, WD = null === ID.localId ? null : null !== (ED = null === (aD = ID.byId[ID.localId]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : null, [wD] = (0, cD.useState)((() => (0, bD.r)(FD, WD))), MD = (0, bD.m)(wD, FD, WD), [AD, PD] = (0, cD.useState)(!1), ND = (0, bD.g)(FD, WD), GD = TD.statusOf("kickAll");
      (0, cD.useEffect)((() => {
        var DD, ED;
        if (null === vD) return;
        const aD = null === (DD = CD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(vD.name)}"]`);
        null === aD || void 0 === aD || aD.scrollIntoView({
          block: "center"
        }), null === aD || void 0 === aD || null === (ED = aD.querySelector(".ProfilePreview")) || void 0 === ED || ED.focus({
          preventScroll: !0
        }), nD(vD.seq)
      }), [null === vD || void 0 === vD ? void 0 : vD.seq]);
      const tD = DD => (ED, aD) => (0, HD.jsx)(RD, {
        name: ED,
        place: (0, bD.c)(FD, ED),
        openedIn: DD,
        isYou: ED === WD,
        manage: TD,
        hiddenNames: yD,
        zIndex: aD
      }, ED);
      return (0, HD.jsxs)("div", {
        ref: CD,
        className: "LobbyManagePage LobbyManagePlayers",
        children: [MD.here.length > 0 && (0, HD.jsxs)(XD.c, {
          className: "LobbyManageBox",
          children: [(0, HD.jsxs)("div", {
            className: "LobbyManageBoxHeading",
            children: [(0, HD.jsx)(VD.i, {
              label: sD("lobbyManage:here"),
              meta: FD.here.length
            }), ND >= bD.p && !AD && (0, HD.jsxs)(eD.U, {
              className: "LobbyManageTitleAction SmallTextLight",
              padDestructive: !0,
              disabled: TD.isPending("kickAll"),
              onClick: () => {
                PD(!0)
              },
              children: [(0, HD.jsx)(SD.e, {
                name: "person-falling-burst"
              }), " ", sD("lobbyManage:kickAll")]
            })]
          }), AD && ND >= bD.p && (0, HD.jsxs)("div", {
            className: "LobbyManageConfirm",
            children: [(0, HD.jsx)("span", {
              className: "LobbyManageConfirmText",
              children: sD("lobbyManage:kickAllConfirm", {
                count: ND
              })
            }), (0, HD.jsxs)("div", {
              className: "LobbyManageButtons",
              children: [(0, HD.jsx)(eD.R, {
                className: "LobbyManageIconButton SmallTextLight",
                analyticsClick: {
                  id: "lobby_manage.kick_all"
                },
                onClick: () => {
                  PD(!1), TD.send({
                    type: "kickAll"
                  }, "kickAll")
                },
                children: sD("lobbyManage:kickAll")
              }), (0, HD.jsx)(eD.i, {
                className: "LobbyManageIconButton SmallTextLight",
                onClick: () => {
                  PD(!1)
                },
                children: sD("general:cancel")
              })]
            })]
          }), GD && (0, HD.jsx)("div", {
            className: "LobbyManageBoxStatus",
            children: (0, HD.jsx)(QD, {
              status: GD
            })
          }), (0, HD.jsx)(rD, {
            names: MD.here,
            cap: MD.here.length,
            filterFrom: 20,
            moreLabel: "",
            renderRow: tD("here")
          })]
        }), MD.away.length > 0 && (0, HD.jsxs)(XD.c, {
          className: "LobbyManageBox",
          children: [(0, HD.jsx)(VD.i, {
            label: sD("lobbyManage:notHere"),
            meta: MD.away.length
          }), (0, HD.jsx)(rD, {
            names: MD.away,
            cap: 5,
            filterFrom: null,
            moreLabel: sD("lobbyManage:allCount", {
              count: MD.away.length
            }),
            reveal: null !== (mD = null === vD || void 0 === vD ? void 0 : vD.name) && void 0 !== mD ? mD : null,
            renderRow: tD("away")
          })]
        }), MD.banned.length > 0 && (0, HD.jsxs)(XD.c, {
          className: "LobbyManageBox",
          children: [(0, HD.jsx)(VD.i, {
            label: sD("lobbyManage:banned"),
            meta: MD.banned.length
          }), (0, HD.jsx)(rD, {
            names: MD.banned,
            cap: 5,
            filterFrom: 20,
            moreLabel: sD("lobbyManage:allCount", {
              count: MD.banned.length
            }),
            reveal: null !== (kD = null === vD || void 0 === vD ? void 0 : vD.name) && void 0 !== kD ? kD : null,
            renderRow: tD("banned")
          })]
        })]
      })
    }
    var LD = aD(8726),
      xD = aD(43177),
      iD = aD(43193),
      zD = aD(43191),
      fD = aD(43183),
      lD = aD(3237),
      hD = aD(43201),
      YD = aD(43208);

    function UD(DD) {
      const ED = new Set;
      for (const aD of DD) ED.add(aD.toLowerCase());
      return ED
    }

    function pD(DD) {
      var ED, aD;
      let {
        state: mD,
        lobbyName: kD,
        listed: TD,
        isListed: vD,
        wW: nD,
        iK: sD,
        statusOf: ID
      } = DD;
      const {
        t: yD,
        selectedLanguage: SD
      } = (0, uD.H)(), CD = (0, PD.j)(), FD = (0, jD.j)("players"), eD = null === FD.localId ? null : null !== (ED = null === (aD = FD.byId[FD.localId]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : null, bD = (0, cD.useMemo)((() => (0, fD.i)(CD.friends, kD, mD.here.map((DD => DD.name)))), [CD.friends, kD, mD.here]), WD = new Map(bD.map((DD => [DD.friend.name.toLowerCase(), DD]))), MD = function(DD) {
        let {
          refused: ED,
          listed: aD,
          here: cD,
          friends: mD,
          excluded: kD
        } = DD;
        const TD = UD(kD),
          vD = DD => DD.filter((DD => {
            const ED = DD.toLowerCase();
            return !TD.has(ED) && (TD.add(ED), !0)
          }));
        return {
          added: [],
          refused: vD(ED),
          listed: vD(aD),
          suggested: vD([...cD, ...mD])
        }
      }({
        refused: mD.refused.map((DD => DD.name)),
        listed: TD,
        here: mD.here.map((DD => DD.name)),
        friends: bD.flatMap((DD => "here" === DD.place ? [] : [DD.friend.name])),
        excluded: [...null === eD ? [] : [eD], ...[...mD.here, ...mD.away].flatMap((DD => "none" === DD.role || (0, fD.m)(TD, DD.name) ? [] : [DD.name]))]
      }), [ND] = (0, cD.useState)(MD), [tD, KD] = (0, cD.useState)([]), qD = function(DD, ED, aD) {
        const cD = UD(aD),
          mD = UD([...aD, ...DD.refused, ...DD.listed, ...DD.suggested]),
          kD = aD => [...DD[aD].filter((DD => !cD.has(DD.toLowerCase()))), ...ED[aD].filter((DD => {
            const ED = DD.toLowerCase();
            return !mD.has(ED) && (mD.add(ED), !0)
          }))];
        return {
          added: [...aD],
          refused: kD("refused"),
          listed: kD("listed"),
          suggested: kD("suggested")
        }
      }(ND, MD, tD), BD = (DD, ED) => {
        var aD, cD;
        const kD = DD.toLowerCase(),
          TD = WD.get(kD),
          sD = mD.here.find((DD => DD.name.toLowerCase() === kD)),
          uD = mD.refused.find((DD => DD.name.toLowerCase() === kD)),
          CD = null !== (aD = null === ID || void 0 === ID ? void 0 : ID(DD)) && void 0 !== aD ? aD : null;
        let FD = null;
        CD ? FD = (0, HD.jsx)(QD, {
          status: CD
        }) : uD ? FD = (0, GD.f)(yD, SD.code, "lobbyManage:triedToJoinAgo", uD.at, Date.now()) : TD && sD ? FD = yD("lobbyManage:friendHere") : TD ? FD = "online" === TD.place ? yD("lobbyManage:friendOnline") : yD("lobbyManage:friend") : sD && (FD = yD("lobbyManage:hereStatus"));
        let jD = null !== (cD = null === TD || void 0 === TD ? void 0 : TD.friend) && void 0 !== cD ? cD : (0, AD.k)(DD, null);
        return !TD && null !== sD && void 0 !== sD && sD.id && (jD = (0, wD.h)(sD.id, sD.name).playerSocialPreview), (0, HD.jsx)(hD.d, {
          playerSocialPreview: jD,
          isFriend: void 0 !== TD,
          hideFriendBadge: !0,
          status: FD,
          zIndex: ED,
          My: {
            on: vD(DD),
            onChange: ED => {
              nD(DD, ED)
            }
          }
        }, kD)
      }, JD = [...qD.added, ...qD.refused];
      return (0, HD.jsxs)(XD.c, {
        className: "LobbyManageBox",
        children: [(0, HD.jsx)(VD.i, {
          label: yD("worldSocial:whitelist"),
          meta: TD.length
        }), (0, HD.jsx)(YD.b, {
          label: yD("lobbyManage:add"),
          icon: "user-check",
          placeholder: yD("socialBar:enterPlayerName"),
          onSubmit: async DD => {
            const ED = await sD(DD);
            return ED.ok && KD((ED => [DD, ...ED])), ED
          }
        }), JD.length > 0 && (0, HD.jsx)("div", {
          className: "PlayerRows",
          children: JD.map(((DD, ED) => BD(DD, JD.length - ED)))
        }), (0, HD.jsx)(rD, {
          names: qD.listed,
          cap: 8,
          filterFrom: 8,
          moreLabel: yD("lobbyManage:allOnWhitelist", {
            count: qD.listed.length
          }),
          renderRow: BD
        }), (0, HD.jsx)(rD, {
          names: qD.suggested,
          cap: 8,
          filterFrom: null,
          moreLabel: yD("lobbyManage:allCount", {
            count: qD.suggested.length
          }),
          renderRow: BD
        })]
      })
    }

    function gD(DD) {
      let {
        manage: ED,
        listing: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), kD = (DD, aD) => ((0, mD.reportAnalyticsClick)({
        id: "lobby_manage.set_listing",
        value: DD
      }), ED.send({
        type: "setListing",
        field: DD,
        value: aD
      }, `listing:${DD}`)), TD = DD => {
        const aD = ED.statusOf(`listing:${DD}`);
        return aD && !aD.ok && (0, HD.jsx)("div", {
          className: "LobbyManageFieldError",
          children: (0, HD.jsx)(QD, {
            status: aD
          })
        })
      };
      return (0, HD.jsxs)(XD.c, {
        className: "LobbyManageBox LobbyManageListing",
        children: [(0, HD.jsx)(VD.i, {
          label: cD("lobbyManage:inWorldsList")
        }), (0, HD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HD.jsx)("div", {
            className: "SliderText",
            children: cD("lobbyManage:description")
          }), (0, HD.jsx)(qD, {
            value: aD.description,
            ariaLabel: cD("lobbyManage:description"),
            wide: !0,
            onSave: DD => kD("description", DD)
          })]
        }), TD("description"), (0, HD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HD.jsx)("div", {
            className: "SliderText",
            children: cD("lobbyManage:emojis")
          }), (0, HD.jsx)(qD, {
            value: aD.emojis,
            ariaLabel: cD("lobbyManage:emojis"),
            onSave: DD => kD("emojis", DD)
          })]
        }), TD("emojis"), (0, HD.jsxs)("div", {
          className: "LobbyManageRuleRow",
          children: [(0, HD.jsx)("div", {
            className: "SliderText",
            children: cD("lobbyManage:colour")
          }), (0, HD.jsx)(ZD, {
            value: aD.colour,
            ariaLabel: cD("lobbyManage:colour"),
            onSave: DD => {
              kD("colour", DD)
            }
          })]
        }), TD("colour")]
      })
    }

    function ZD(DD) {
      let {
        value: ED,
        ariaLabel: aD,
        onSave: mD
      } = DD;
      const kD = (0, cD.useRef)(null),
        TD = (0, cD.useRef)({
          value: ED,
          onSave: mD
        });
      TD.current = {
        value: ED,
        onSave: mD
      };
      const vD = (0, cD.useRef)(null),
        nD = (0, cD.useRef)(!1),
        sD = DD => {
          nD.current && DD.value !== TD.current.value && DD.value !== vD.current && (vD.current = DD.value, TD.current.onSave(DD.value))
        };
      return (0, cD.useEffect)((() => {
        kD.current && document.activeElement !== kD.current && (kD.current.value = ED)
      }), [ED]), (0, cD.useEffect)((() => {
        const DD = kD.current,
          ED = () => {
            sD(DD)
          };
        return DD.addEventListener("change", ED), () => {
          DD.removeEventListener("change", ED), sD(DD)
        }
      }), []), (0, HD.jsx)("input", {
        ref: kD,
        type: "color",
        className: "LobbyManageColour",
        defaultValue: ED,
        "aria-label": aD,
        onInput: () => {
          nD.current = !0
        },
        onBlur: DD => {
          sD(DD.currentTarget)
        }
      })
    }

    function OD(DD) {
      let {
        manage: ED
      } = DD;
      const {
        lobbyName: aD,
        shownLobbyName: cD
      } = (0, jD.j)("connectedGame");
      return ED.state.you.canSetVisibility && null !== aD ? (0, HD.jsx)(DE, {
        manage: ED,
        lobbyName: aD,
        worldCode: null !== cD && void 0 !== cD ? cD : aD
      }, aD) : (0, HD.jsx)(EE, {
        manage: ED,
        lobbyName: null !== aD && void 0 !== aD ? aD : ""
      })
    }

    function dD(DD) {
      return DD.map((DD => DD.toLowerCase())).sort().join(",")
    }

    function DE(DD) {
      var ED;
      let {
        manage: aD,
        lobbyName: kD,
        worldCode: TD
      } = DD;
      const {
        t: vD
      } = (0, uD.H)(), {
        settings: nD,
        loading: sD,
        change: ID,
        retry: yD,
        refresh: SD
      } = (0, xD.j)(kD), FD = (0, PD.j)(), {
        state: jD
      } = aD, bD = (0, cD.useRef)(nD);
      bD.current = nD;
      const WD = dD(null !== (ED = jD.whitelist) && void 0 !== ED ? ED : []),
        wD = null !== jD.whitelist;
      (0, cD.useEffect)((() => {
        const DD = bD.current;
        null !== DD && (DD.visibility !== jD.visibility || wD && dD(DD.whitelist) !== WD) && SD()
      }), [jD.visibility, WD, wD, SD]);
      const MD = async (DD, ED) => {
        let aD = null;
        return await ID(DD, ED, {
          quiet: !0,
          onAnswer: DD => {
            aD = DD
          }
        }), aD
      }, AD = (DD, ED) => {
        null !== ED && "error" in ED && aD.showStatus(DD, {
          ok: !1,
          text: [vD(ED.error)]
        })
      }, ND = async DD => {
        if (null === nD || DD === nD.visibility) return;
        (0, mD.reportAnalyticsClick)({
          id: "lobby_manage.set_mode",
          value: DD
        });
        const ED = "whitelist" === DD ? (0, fD.f)((0, fD.i)(FD.friends, kD, jD.here.map((DD => DD.name))), lD.f.getRecentlyInvited(kD), nD.whitelist) : [],
          aD = await MD({
            setVisibility: DD
          }, (ED => ({
            ...ED,
            visibility: DD
          })));
        AD("mode", aD), null === aD || "error" in aD || await (async DD => {
          for (const ED of (0, fD.n)(DD, LD.D))
            if (!await ID({
                whitelistAdd: ED
              }, (DD => (0, fD.s)(DD, ED, !0)))) return !1;
          return !0
        })(ED)
      }, GD = (0, cD.useMemo)((() => {
        var DD;
        if (null === nD) return [];
        const ED = null !== (DD = jD.whitelist) && void 0 !== DD ? DD : [];
        return [...ED.filter((DD => (0, fD.m)(nD.whitelist, DD))), ...nD.whitelist.filter((DD => !(0, fD.m)(ED, DD)))]
      }), [nD, jD.whitelist]), tD = aD.statusOf("mode");
      return (0, HD.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, HD.jsxs)(XD.c, {
          className: "LobbyManageBox",
          children: [(0, HD.jsx)(VD.i, {
            label: vD("worldSocial:whoCanJoin")
          }), null === nD && sD && (0, HD.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, HD.jsx)(CD.c, {})
          }), null === nD && !sD && (0, HD.jsx)(eD.i, {
            className: "SmallTextLight",
            onClick: yD,
            children: vD("worldSocial:loadFailed")
          }), null !== nD && (0, HD.jsx)(iD.e, {
            visibility: nD.visibility,
            onPick: DD => {
              ND(DD)
            }
          }), tD && (0, HD.jsx)("div", {
            className: "LobbyManageFieldError",
            children: (0, HD.jsx)(QD, {
              status: tD
            })
          }), null !== nD && "private" !== nD.visibility && (0, HD.jsx)(zD.c, {
            worldCode: TD,
            message: null,
            discordInvite: !1,
            pending: !1
          })]
        }), "whitelist" === (null === nD || void 0 === nD ? void 0 : nD.visibility) && (0, HD.jsx)(pD, {
          state: jD,
          lobbyName: kD,
          listed: GD,
          isListed: DD => (0, fD.m)(nD.whitelist, DD),
          wW: (DD, ED) => {
            (0, mD.reportAnalyticsClick)(ED ? {
              id: "lobby_manage.whitelist_add",
              value: "My"
            } : {
              id: "lobby_manage.whitelist_remove"
            }), MD(ED ? {
              whitelistAdd: [DD]
            } : {
              whitelistRemove: DD
            }, (aD => (0, fD.s)(aD, [DD], ED))).then((ED => {
              AD(`whitelist:${DD.toLowerCase()}`, ED)
            }))
          },
          iK: async DD => {
            (0, mD.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ED = await MD({
              whitelistAdd: [DD]
            }, (ED => (0, fD.s)(ED, [DD], !0)));
            return null === ED ? {
              ok: !1,
              error: vD("worldSocial:changeFailed")
            } : "error" in ED ? {
              ok: !1,
              error: vD(ED.error)
            } : (0, fD.m)(ED.notFound, DD) ? {
              ok: !1,
              error: vD("lobbyManage:noPlayerCalled", {
                playerName: DD
              })
            } : {
              ok: !0
            }
          },
          statusOf: DD => aD.statusOf(`whitelist:${DD.toLowerCase()}`)
        }), "public" === (null === nD || void 0 === nD ? void 0 : nD.visibility) && null !== jD.listing && (0, HD.jsx)(gD, {
          manage: aD,
          listing: jD.listing
        })]
      })
    }

    function EE(DD) {
      var ED;
      let {
        manage: aD,
        lobbyName: cD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), {
        state: TD
      } = aD, vD = (0, nD.c)(), sD = null !== (ED = TD.whitelist) && void 0 !== ED ? ED : [];
      return (0, HD.jsxs)("div", {
        className: "LobbyManagePage",
        children: [(0, HD.jsxs)(XD.c, {
          className: "LobbyManageBox",
          children: [(0, HD.jsx)(VD.i, {
            label: kD("worldSocial:whoCanJoin")
          }), (0, HD.jsx)("div", {
            className: "LobbyManageModeText",
            children: kD(`worldSocial:${TD.visibility}`)
          })]
        }), "whitelist" === TD.visibility && TD.you.canEditWhitelist && (0, HD.jsx)(pD, {
          state: TD,
          lobbyName: cD,
          listed: sD,
          isListed: DD => {
            var ED;
            return null !== (ED = vD.get(DD.toLowerCase())) && void 0 !== ED ? ED : (0, fD.m)(sD, DD)
          },
          wW: (DD, ED) => {
            (0, mD.reportAnalyticsClick)(ED ? {
              id: "lobby_manage.whitelist_add",
              value: "My"
            } : {
              id: "lobby_manage.whitelist_remove"
            });
            const cD = DD.toLowerCase();
            vD.hold(cD, ED, aD.send(ED ? {
              type: "whitelistAdd",
              names: [DD]
            } : {
              type: "whitelistRemove",
              name: DD
            }, `whitelist:${cD}`))
          },
          iK: async DD => {
            (0, mD.reportAnalyticsClick)({
              id: "lobby_manage.whitelist_add",
              value: "field"
            });
            const ED = await aD.send({
              type: "whitelistAdd",
              names: [DD]
            }, "whitelist-field");
            return ED.ok ? {
              ok: !0
            } : {
              ok: !1,
              error: (0, HD.jsx)(tD.c, {
                text: ED.message
              })
            }
          },
          statusOf: DD => aD.statusOf(`whitelist:${DD.toLowerCase()}`)
        }), "public" === TD.visibility && null !== TD.listing && (0, HD.jsx)(gD, {
          manage: aD,
          listing: TD.listing
        })]
      })
    }
    var aE = aD(11157),
      cE = aD(1883);
    const mE = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
    const kE = (0, cD.memo)((function(DD) {
      var ED;
      let {
        rule: aD,
        value: cD,
        status: mD,
        pending: kD,
        hiddenNames: TD,
        aY: vD,
        onAction: nD
      } = DD;
      const {
        t: sD
      } = (0, uD.H)(), ID = DD => vD(aD, DD), yD = (DD, ED) => {
        nD(aD, DD, ED)
      }, SD = (0, GD.e)(sD, aD.label, TD), CD = aD.info ? (0, GD.e)(sD, aD.info, TD) : void 0, FD = aD.placeholder ? (0, GD.e)(sD, aD.placeholder, TD) : void 0, jD = (null !== (ED = aD.options) && void 0 !== ED ? ED : []).map((DD => ({
        value: DD.value,
        label: (0, GD.e)(sD, DD.label, TD)
      }))), VD = Math.max(0, ...jD.map((DD => function(DD) {
        let ED = 0;
        for (const aD of DD) ED += mE.test(aD) ? 2 : 1;
        return ED
      }(DD.label)))), bD = mD && (0, HD.jsx)("div", {
        className: "LobbyManageRuleStatus",
        children: (0, HD.jsx)(QD, {
          status: mD
        })
      }), WD = (0, HD.jsxs)("div", {
        className: "SliderText",
        children: [SD, void 0 !== CD && (0, HD.jsx)(cE.c, {
          className: "SettingsTextInputCircleInfo",
          hoverInfo: CD
        })]
      });
      return "toggle" === aD.kind ? (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(aE.d, {
          label: SD,
          checked: !0 === cD,
          circleInfoText: CD,
          disabled: kD,
          onClick: ID
        }), bD]
      }) : "choice" === aD.kind && jD.length <= 3 ? (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(aE.g, {
          label: SD,
          options: jD,
          value: String(cD),
          circleInfoText: CD,
          onChange: ID
        }), bD]
      }) : (0, HD.jsxs)("div", {
        className: "SettingBox LobbyManageRuleRow",
        children: [WD, "choice" === aD.kind && (0, HD.jsx)("span", {
          className: "LobbyManageRuleChoice",
          style: {
            "--lobby-choice-chars": VD
          },
          children: (0, HD.jsx)(ND.c, {
            options: jD,
            value: String(cD),
            disabled: kD,
            revealOnOpen: !0,
            onChange: DD => {
              ID(DD.value)
            }
          })
        }), ("number" === aD.kind || "text" === aD.kind) && (0, HD.jsx)(qD, {
          value: null === cD ? "" : String(cD),
          placeholder: FD,
          ariaLabel: SD,
          onSave: DD => {
            const ED = DD.trim(),
              cD = Number(ED);
            return ID("number" === aD.kind && "" !== ED && Number.isFinite(cD) ? cD : ED)
          }
        }), "action" === aD.kind && (0, HD.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [jD.length > 3 && (0, HD.jsx)(ND.c, {
            options: jD,
            value: {
              value: "",
              label: null !== FD && void 0 !== FD ? FD : SD
            },
            disabled: kD,
            revealOnOpen: !0,
            onChange: DD => {
              yD(DD.value)
            }
          }), jD.length > 0 && jD.length <= 3 && jD.map((DD => (0, HD.jsx)(eD.i, {
            className: "SmallTextLight",
            disabled: kD,
            onClick: () => {
              yD(DD.value)
            },
            children: DD.label
          }, DD.value))), 0 === jD.length && (0, HD.jsx)(eD.i, {
            className: "SmallTextLight",
            disabled: kD,
            onClick: () => {
              yD()
            },
            children: null !== FD && void 0 !== FD ? FD : SD
          })]
        }), "names" === aD.kind && (0, HD.jsx)(TE, {
          names: Array.isArray(cD) ? cD : [],
          pending: kD,
          onAction: yD
        }), bD]
      })
    }));

    function TE(DD) {
      let {
        names: ED,
        pending: aD,
        onAction: mD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = (0, cD.useRef)(null), [vD, nD] = (0, cD.useState)(""), sD = () => {
        const DD = vD.trim();
        "" !== DD && (mD(DD, "add"), TD.current && (TD.current.value = ""), nD(""))
      };
      return (0, HD.jsxs)("div", {
        className: "LobbyManageNames",
        children: [ED.map((DD => (0, HD.jsxs)("div", {
          className: "LobbyManageName",
          children: [(0, HD.jsx)("span", {
            className: "LobbyManageNameText",
            children: DD
          }), (0, HD.jsx)(eD.i, {
            className: "LobbyManageIconButton SmallTextLight",
            ariaLabel: kD("lobbyManage:removeName", {
              name: DD
            }),
            disabled: aD,
            onClick: () => {
              mD(DD, "remove")
            },
            children: (0, HD.jsx)(SD.e, {
              name: "xmark"
            })
          })]
        }, DD))), (0, HD.jsxs)("div", {
          className: "LobbyManageRuleInput",
          children: [(0, HD.jsx)(KD.c, {
            domRef: TD,
            placeholderText: kD("lobbyManage:namePlaceholder"),
            ariaLabel: kD("lobbyManage:namePlaceholder"),
            maxLength: 32,
            onValueChange: DD => {
              nD(DD)
            },
            onEnter: sD
          }), (0, HD.jsx)(eD.i, {
            className: "SmallTextLight",
            disabled: aD || "" === vD.trim(),
            onClick: sD,
            children: kD("lobbyManage:addHere")
          })]
        })]
      })
    }
    const vE = [{
      group: "gameplay",
      title: "lobbyManage:gameplay"
    }, {
      group: "world",
      title: "lobbyManage:world"
    }];

    function nE(DD, ED) {
      return vE.map((aD => {
        let {
          group: cD,
          title: mD
        } = aD;
        const kD = DD.filter((DD => DD.group === cD && void 0 === DD.parent)).map((aD => {
          const cD = !0 === ED(aD) ? DD.filter((DD => DD.parent === aD.key)) : [];
          return {
            rule: aD,
            children: cD
          }
        }));
        return {
          group: cD,
          title: mD,
          items: kD
        }
      }))
    }

    function sE(DD) {
      return DD.flatMap((DD => {
        let {
          items: ED
        } = DD;
        return ED.flatMap((DD => {
          let {
            rule: ED,
            children: aD
          } = DD;
          return [ED, ...aD]
        }))
      }))
    }

    function IE(DD) {
      let {
        manage: ED,
        rowsShown: aD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = (0, jD.j)("hiddenPlayerNames"), {
        rules: vD
      } = ED.state, sD = (0, nD.c)(), ID = DD => {
        const ED = sD.get(DD.key);
        return void 0 === ED ? DD.value : ED
      }, yD = nE(vD, ID), [SD] = (0, cD.useState)((() => sE(yD).map((DD => DD.key)))), CD = aD === 1 / 0 ? null : new Set(SD.slice(0, aD)), FD = DD => null === CD || CD.has(DD.key), {
        hold: eD
      } = sD, bD = (0, cD.useCallback)(((DD, aD) => {
        (0, mD.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: DD.key
        });
        const cD = ED.send({
          type: "setRule",
          key: DD.key,
          value: aD
        }, `rule:${DD.key}`);
        return eD(DD.key, aD, cD), cD
      }), [ED, eD]), WD = (0, cD.useCallback)(((DD, aD, cD) => {
        (0, mD.reportAnalyticsClick)({
          id: "lobby_manage.set_rule",
          value: DD.key
        }), ED.send({
          type: "ruleAction",
          key: DD.key,
          ...void 0 === aD ? {} : {
            arg: aD
          },
          ...void 0 === cD ? {} : {
            op: cD
          }
        }, `rule:${DD.key}`, void 0 === cD ? kD("lobbyManage:setJustNow") : void 0)
      }), [ED, kD]), wD = DD => {
        const aD = `rule:${DD.key}`;
        return (0, HD.jsx)(kE, {
          rule: DD,
          value: ID(DD),
          status: ED.statusOf(aD),
          pending: ED.isPending(aD),
          hiddenNames: TD,
          aY: bD,
          onAction: WD
        }, DD.key)
      };
      return (0, HD.jsx)("div", {
        className: "LobbyManagePage LobbyManageRules",
        children: yD.map((DD => {
          let {
            group: ED,
            title: aD,
            items: mD
          } = DD;
          const TD = mD.filter((DD => {
            let {
              rule: ED
            } = DD;
            return FD(ED)
          }));
          return 0 === TD.length ? null : (0, HD.jsxs)(cD.Fragment, {
            children: [(0, HD.jsx)(VD.i, {
              label: kD(aD)
            }), TD.map((DD => {
              let {
                rule: ED,
                children: aD
              } = DD;
              return 0 === aD.length ? wD(ED) : (0, HD.jsxs)("div", {
                className: "SettingBoxGroup",
                children: [wD(ED), aD.filter(FD).map(wD)]
              }, ED.key)
            }))]
          }, ED)
        }))
      })
    }
    var uE = aD(39860),
      yE = aD(39851);

    function SE(DD) {
      let {
        sectionRef: ED,
        held: aD,
        heading: cD,
        children: mD
      } = DD;
      return (0, HD.jsxs)("section", {
        ref: ED,
        className: "ScrollSection",
        "data-pad-initial-area": aD || void 0,
        children: [cD && (0, HD.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": aD || void 0,
          "data-pad-unavailable": aD || void 0,
          children: (0, HD.jsx)(VD.i, {
            label: cD
          })
        }), mD]
      })
    }
    var CE = aD(45356);
    const FE = {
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
      jE = 5,
      VE = (0, cD.memo)((function(DD) {
        let {
          page: ED,
          manage: aD,
          leaderboard: mD,
          focusRequest: kD,
          onFocused: TD,
          ruleRowsShown: vD
        } = DD;
        return "leaderboard" === ED ? (0, HD.jsx)(cD.Suspense, {
          fallback: (0, HD.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, HD.jsx)(CD.c, {})
          }),
          children: mD
        }) : "joining" === ED ? (0, HD.jsx)(OD, {
          manage: aD
        }) : "rules" === ED ? (0, HD.jsx)(IE, {
          manage: aD,
          rowsShown: vD
        }) : (0, HD.jsx)(oD, {
          manage: aD,
          focusRequest: kD,
          onFocused: TD
        })
      }));

    function eE(DD) {
      let {
        page: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)(), cD = FE[ED];
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(SD.e, {
          name: cD.icon
        }), " ", aD(cD.title)]
      })
    }

    function bE(DD) {
      var ED;
      const {
        t: aD
      } = (0, uD.H)(), {
        pages: kD,
        landing: TD
      } = DD, vD = (0, cD.useRef)(null), nD = (0, cD.useRef)(null), sD = (0, cD.useRef)(null), [SD] = (0, cD.useState)(null !== (ED = null === TD || void 0 === TD ? void 0 : TD.page) && void 0 !== ED ? ED : null), CD = null !== SD && kD.includes(SD) ? [SD, ...kD.filter((DD => DD !== SD))] : kD, [jD] = (0, cD.useState)((() => {
        const ED = sE(nE(DD.manage.state.rules, (DD => DD.value)));
        return Math.max(1, Math.ceil(ED.length / jE))
      })), VD = CD.flatMap((DD => "rules" === DD ? Array(jD).fill(DD) : [DD])), eD = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)(DD), kD = aD >= ED;
        return kD && aD !== 1 / 0 && mD(1 / 0), (0, cD.useLayoutEffect)((() => {
          if (kD) return;
          let DD = !0;
          return (0, FD.d)().then((() => {
            DD && mD((DD => DD + 1))
          })), () => {
            DD = !1
          }
        }), [aD, kD]), kD ? 1 / 0 : aD
      }(1, VD.length), bD = VD.slice(0, eD), WD = new Set(bD), wD = eD < VD.length, MD = wD ? bD.filter((DD => "rules" === DD)).length * jE : 1 / 0, AD = (0, cD.useRef)(DD.focusRequest);
      AD.current = DD.focusRequest;
      const PD = (0, CE.d)({
          pages: kD,
          bodyRef: vD,
          innerRef: nD,
          tabsRef: sD,
          mountedCount: eD,
          lastMounted: wD ? VD[eD - 1] : null,
          placeFocused: DD => {
            const ED = document.activeElement,
              aD = AD.current,
              cD = null === aD ? null : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(aD.name)}"]`);
            return !!(ED instanceof HTMLElement && null !== cD && void 0 !== cD && cD.contains(ED)) && (ED.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        ND = DD => {
          (0, mD.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: DD
          }), PD.jumpTo(DD)
        };
      (0, cD.useLayoutEffect)((() => {
        null !== TD && kD.includes(TD.page) && ND(TD.page)
      }), [null === TD || void 0 === TD ? void 0 : TD.seq]);
      const {
        onFocused: GD
      } = DD, {
        placeHeld: tD
      } = PD, KD = (0, cD.useCallback)((DD => {
        tD(), GD(DD)
      }), [GD]);
      return (0, HD.jsx)(yE.e, {
        children: (0, HD.jsxs)("div", {
          ref: vD,
          className: "LobbyManage",
          ...PD.scrollerProps,
          children: [kD.length > 1 && (0, HD.jsx)(uE.b, {
            tabs: kD.map((DD => ({
              value: DD,
              icon: FE[DD].icon,
              label: aD(FE[DD].title)
            }))),
            value: PD.lit,
            ariaLabel: aD("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: ND,
            rowRef: sD
          }), (0, HD.jsx)(yD.d, {}), (0, HD.jsx)("div", {
            ref: nD,
            className: ID()("ScrollSections", {
              Staging: wD
            }),
            children: kD.filter((DD => WD.has(DD))).map((ED => (0, HD.jsx)(SE, {
              sectionRef: PD.sectionRef(ED),
              held: ED === PD.held,
              heading: kD.length > 1 && (0, HD.jsx)(eE, {
                page: ED
              }),
              children: (0, HD.jsx)(VE, {
                page: ED,
                manage: DD.manage,
                leaderboard: DD.leaderboard,
                focusRequest: DD.focusRequest,
                onFocused: KD,
                ruleRowsShown: "rules" === ED ? MD : 1 / 0
              })
            }, ED)))
          })]
        })
      })
    }

    function WE(DD) {
      return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
        page: DD.page,
        seq: DD.seq
      }
    }

    function wE(DD) {
      let {
        leaderboard: ED
      } = DD;
      const aD = (0, nD.b)(),
        sD = (0, vD.m)((0, kD.c)()),
        ID = (0, TD.m)(),
        [uD, yD] = (0, cD.useState)((() => WE(ID))),
        [SD, CD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        null === ID && (0, mD.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, cD.useEffect)((() => {
        null !== ID && (yD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === ID.seq ? DD : WE(ID))), void 0 !== ID.focusName && "players" === ID.page ? CD({
          name: ID.focusName,
          seq: ID.seq
        }) : (0, TD.j)(ID.seq))
      }), [null === ID || void 0 === ID ? void 0 : ID.seq]), null === aD ? null : (0, HD.jsx)(bE, {
        pages: (0, vD.i)(aD.state, sD),
        manage: aD,
        leaderboard: ED,
        focusRequest: SD,
        onFocused: TD.j,
        landing: uD
      })
    }
  },
  43079: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      h: () => nD
    });
    var cD = aD(2040),
      mD = aD(2797),
      kD = aD(2772);
    const TD = 1e4;
    let vD = 0;

    function nD(DD) {
      const ED = ++vD;
      return new Promise((aD => {
        const vD = ED => {
            nD(), clearTimeout(sD), !1 === (null === ED || void 0 === ED ? void 0 : ED.ok) && (0, cD.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: DD.type
            }), aD(ED)
          },
          nD = mD.e.subscribe("lobbyManage", (DD => {
            const aD = function(DD, ED) {
              var aD;
              return null !== (aD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === ED))) && void 0 !== aD ? aD : null
            }(DD, ED);
            null !== aD && vD(aD)
          })),
          sD = setTimeout((() => {
            vD(null)
          }), TD);
        kD.gameBridge.send("lobbyManage", {
          ...DD,
          requestId: ED
        })
      }))
    }
    const sD = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class ID {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD;
        this.onChange = DD, this.sendAction = ED, this.pending = new Map, this.statuses = new Map
      }
      send(DD, ED, aD) {
        var cD;
        return this.statuses.delete(ED), this.pending.set(ED, (null !== (cD = this.pending.get(ED)) && void 0 !== cD ? cD : 0) + 1), this.sendAction(DD).then((DD => {
          var cD;
          const mD = null !== DD && void 0 !== DD ? DD : {
              requestId: -1,
              ok: !1,
              message: sD
            },
            kD = (null !== (cD = this.pending.get(ED)) && void 0 !== cD ? cD : 1) - 1;
          kD > 0 ? this.pending.set(ED, kD) : this.pending.delete(ED);
          const TD = !mD.ok || mD.message.length > 0 ? mD.message : null === aD ? null : [aD];
          return null !== TD && this.statuses.set(ED, {
            ok: mD.ok,
            text: TD,
            until: Date.now() + 4e3
          }), this.onChange(), mD
        }))
      }
      show(DD, ED) {
        this.statuses.set(DD, {
          ...ED,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(DD) {
        for (const [ED, aD] of this.statuses) aD.until <= DD && this.statuses.delete(ED)
      }
      nextDeadline() {
        let DD = null;
        for (const aD of this.statuses.values()) {
          var ED;
          DD = Math.min(null !== (ED = DD) && void 0 !== ED ? ED : 1 / 0, aD.until)
        }
        return DD
      }
      statusOf(DD, ED) {
        const aD = this.statuses.get(DD);
        return !aD || aD.until <= ED ? null : {
          ok: aD.ok,
          text: aD.text
        }
      }
      isPending(DD) {
        return this.pending.has(DD)
      }
    }
  },
  43468: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => TD
    });
    var cD = aD(148),
      mD = aD(1522);

    function kD(DD, ED, aD) {
      return ED.map((ED => {
        if ("string" === typeof ED) return ED;
        const cD = "str" in ED ? ED.str : ED;
        return "string" === typeof cD ? cD : "entityName" in cD ? cD.entityName : "translationKey" in cD ? DD(cD.translationKey, (0, mD.r)(cD.params, aD)) : ""
      })).join("")
    }

    function TD(DD, ED, aD, kD, TD) {
      return TD - kD < 6e4 ? DD(`${aD}JustNow`) : DD(aD, {
        time: (0, cD.U)((0, mD.p)(ED, aD), kD, TD)
      })
    }
  },
  43087: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => uD,
      j: () => ID,
      l: () => sD,
      m: () => TD,
      p: () => cD,
      r: () => kD
    });
    const cD = 2;

    function mD(DD, ED, aD) {
      const cD = DD.filter((DD => DD.name !== ED)),
        mD = cD.filter((DD => "none" === DD.role)).sort(((DD, ED) => ED.at - DD.at)),
        kD = cD.filter((DD => "none" !== DD.role)).sort(((DD, ED) => aD.indexOf(DD.role) - aD.indexOf(ED.role) || ED.at - DD.at));
      return [...DD.some((DD => DD.name === ED)) && null !== ED ? [ED] : [], ...[...mD, ...kD].map((DD => DD.name))]
    }

    function kD(DD, ED) {
      const aD = DD.banned.map((DD => DD.name)),
        cD = new Set(aD);
      return {
        here: mD(DD.here, ED, DD.roles.map((DD => DD.role))),
        away: DD.away.filter((DD => !cD.has(DD.name))).map((DD => DD.name)),
        banned: aD
      }
    }

    function TD(DD, ED, aD) {
      const cD = new Set([...DD.here, ...DD.away, ...DD.banned]),
        mD = kD(ED, aD),
        TD = ED => {
          const aD = mD[ED].filter((DD => !cD.has(DD)));
          for (const DD of aD) cD.add(DD);
          return [...DD[ED], ...aD]
        };
      return {
        here: TD("here"),
        away: TD("away"),
        banned: TD("banned")
      }
    }

    function vD(DD, ED) {
      const aD = DD.here.find((DD => DD.name === ED));
      if (aD) return {
        section: "here",
        player: aD
      };
      const cD = DD.banned.find((DD => DD.name === ED));
      if (cD) return {
        section: "banned",
        bannedAt: cD.at
      };
      const mD = DD.away.find((DD => DD.name === ED));
      return mD ? {
        section: "away",
        player: mD
      } : {
        section: "gone"
      }
    }
    const nD = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function sD(DD) {
      const ED = DD.can.roles.filter((ED => "none" !== ED || "none" !== DD.role));
      return ED.some((ED => ED !== DD.role)) ? ED : []
    }

    function ID(DD, ED) {
      if ("banned" === DD.section) return {
        ...nD,
        unban: !0
      };
      if ("gone" === DD.section) return nD;
      const {
        player: aD
      } = DD, cD = "here" === DD.section, mD = sD(aD), kD = cD && ED && null !== aD.gamemode && aD.can.gamemode;
      return {
        gamemode: kD,
        roles: mD,
        fixedRole: 0 !== mD.length || "none" === aD.role && !kD ? null : aD.role,
        kick: cD && aD.can.kick,
        ban: aD.can.ban,
        unban: !1
      }
    }

    function uD(DD, ED) {
      return DD.here.filter((DD => DD.name !== ED && "none" === DD.role && DD.can.kick)).length
    }
  },
  43316: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(4967),
      kD = aD(43079);

    function TD() {
      const DD = (0, mD.l)("lobbyManage"),
        [ED, aD] = (0, cD.useReducer)((DD => DD + 1), 0),
        [TD] = (0, cD.useState)((() => new kD.d(aD)));
      return (0, cD.useEffect)((() => {
        const DD = TD.nextDeadline();
        if (null === DD) return;
        const ED = setTimeout((() => {
          TD.expire(Date.now()), aD()
        }), Math.max(0, DD - Date.now()));
        return () => {
          clearTimeout(ED)
        }
      })), (0, cD.useMemo)((() => null === DD ? null : {
        state: DD,
        send: (DD, ED, cD) => {
          const mD = TD.send(DD, ED, null !== cD && void 0 !== cD ? cD : null);
          return aD(), mD
        },
        statusOf: DD => TD.statusOf(DD, Date.now()),
        showStatus: (DD, ED) => {
          TD.show(DD, ED)
        },
        isPending: DD => TD.isPending(DD)
      }), [DD, ED, TD])
    }

    function vD() {
      const [DD, ED] = (0, cD.useState)(new Map);
      return {
        get: ED => DD.get(ED),
        hold: (0, cD.useCallback)(((DD, aD, cD) => {
          ED((ED => new Map(ED).set(DD, aD))), cD.then((() => {
            ED((ED => {
              const aD = new Map(ED);
              return aD.delete(DD), aD
            }))
          }))
        }), [])
      }
    }
  },
  45356: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(70);

    function mD(DD) {
      let {
        pages: ED,
        bodyRef: aD,
        innerRef: mD,
        tabsRef: kD,
        mountedCount: TD,
        lastMounted: vD,
        placeFocused: nD
      } = DD;
      const sD = (0, cD.useRef)(new Map),
        [ID, uD] = (0, cD.useState)(null),
        yD = (0, cD.useRef)(ID),
        SD = (0, cD.useRef)(0),
        [CD, FD] = (0, cD.useState)(ED[0]),
        jD = null !== ID && void 0 !== ID ? ID : ED.includes(CD) ? CD : ED[0],
        VD = (0, cD.useRef)(nD);
      VD.current = nD;
      const eD = DD => {
          yD.current = DD, uD(DD)
        },
        bD = DD => {
          var ED;
          const cD = aD.current,
            mD = sD.current.get(DD);
          void 0 !== mD && (!0 !== (null === (ED = VD.current) || void 0 === ED ? void 0 : ED.call(VD, mD)) && (null === mD.previousElementSibling ? cD.scrollTop = 0 : mD.scrollIntoView({
            block: "start"
          })), SD.current = cD.scrollTop)
        },
        WD = () => {
          null !== yD.current && bD(yD.current)
        },
        wD = () => {
          const DD = aD.current,
            cD = DD.getBoundingClientRect().top,
            mD = ED.map((DD => {
              var ED, aD;
              return (null !== (ED = null === (aD = sD.current.get(DD)) || void 0 === aD ? void 0 : aD.getBoundingClientRect().top) && void 0 !== ED ? ED : 1 / 0) - cD
            })),
            kD = null === vD && DD.scrollTop + DD.clientHeight >= DD.scrollHeight - 1;
          FD(ED[function(DD, ED) {
            if (ED) return DD.length - 1;
            const aD = DD.findLastIndex((DD => DD <= 1));
            return Math.max(0, aD)
          }(mD, kD)])
        },
        MD = () => {
          null !== yD.current && (eD(null), wD())
        };
      (0, cD.useLayoutEffect)((() => {
        null === yD.current || ED.includes(yD.current) || MD()
      })), (0, cD.useLayoutEffect)((() => {
        const DD = yD.current;
        null !== DD && (null === vD || ED.indexOf(vD) < ED.indexOf(DD)) && bD(DD)
      }), [TD]), (0, cD.useEffect)((() => {
        const DD = new ResizeObserver(WD);
        return DD.observe(aD.current), DD.observe(mD.current), () => {
          DD.disconnect()
        }
      }), []);
      const AD = (0, cD.useRef)(new Map);
      return {
        lit: jD,
        held: ID,
        jumpTo: DD => {
          eD(DD), bD(DD)
        },
        placeHeld: WD,
        sectionRef: DD => {
          let ED = AD.current.get(DD);
          return void 0 === ED && (ED = ED => {
            ED ? sD.current.set(DD, ED) : sD.current.delete(DD)
          }, AD.current.set(DD, ED)), ED
        },
        scrollerProps: {
          onScroll: () => {
            null === yD.current ? wD() : Math.abs(aD.current.scrollTop - SD.current) > 1 && MD()
          },
          onClick: DD => {
            var ED;
            null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
          },
          onFocus: DD => {
            var ED;
            const aD = null === yD.current ? null : sD.current.get(yD.current);
            !aD || aD.contains(DD.target) || null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
          }
        }
      }
    }
  },
  43208: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2361),
      vD = aD(2012),
      nD = aD(2025),
      sD = aD(1911),
      ID = aD(1435);

    function uD(DD) {
      let {
        label: ED,
        icon: aD,
        placeholder: mD,
        onSubmit: uD
      } = DD;
      const yD = (0, cD.useRef)(null),
        [SD, CD] = (0, cD.useState)(""),
        [FD, jD] = (0, cD.useState)("Enter"),
        [VD, eD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        if ("Success" !== FD && "Error" !== FD) return;
        const DD = setTimeout((() => {
          "Success" === FD && yD.current && (yD.current.value = "", CD("")), jD("Enter")
        }), "Success" === FD ? 1e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [FD]);
      const bD = () => {
        const DD = SD.trim();
        "" !== DD && "Enter" === FD && (jD("Loading"), uD(DD).then((DD => {
          yD.current && ("error" in DD ? null === DD.error ? jD("Enter") : (eD(DD.error), jD("Error")) : jD("Success"))
        })))
      };
      return (0, ID.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: DD => {
          DD.target === yD.current && "Escape" !== DD.key && DD.stopPropagation()
        },
        children: [(0, ID.jsxs)("div", {
          className: kD()("AddFriendBodyOverlay", `AddFriendBodyOverlay${FD}`),
          children: ["Loading" === FD && (0, ID.jsx)(nD.c, {}), "Success" === FD && (0, ID.jsx)(sD.e, {
            name: "check"
          }), "Error" === FD && VD]
        }), (0, ID.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, ID.jsx)(TD.c, {
            className: "PlayerSearchInput",
            domRef: yD,
            maxLength: 32,
            placeholderText: mD,
            ariaLabel: mD,
            stopPropagation: !1,
            onValueChange: DD => {
              CD(DD)
            },
            onEnter: bD
          }), (0, ID.jsxs)(vD.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== FD || "" === SD.trim(),
            onClick: bD,
            children: [(0, ID.jsx)(sD.e, {
              name: aD
            }), " ", ED]
          })]
        })]
      })
    }
  },
  43193: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(1435);
    const sD = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      ID = ["unlisted", "public", "whitelist", "private"];

    function uD(DD) {
      let {
        visibility: ED,
        onPick: aD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)(), uD = (0, cD.useRef)([]);
      return (0, nD.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": mD("worldSocial:whoCanJoin"),
        children: ID.map(((DD, cD) => {
          const TD = DD === ED;
          return (0, nD.jsxs)("button", {
            ref: DD => {
              uD.current[cD] = DD
            },
            type: "button",
            className: kD()("WorldSocialTile", {
              WorldSocialTileSelected: TD
            }),
            "aria-pressed": TD,
            tabIndex: TD ? 0 : -1,
            onKeyDown: DD => {
              ((DD, ED) => {
                const aD = "ArrowRight" === DD.key || "ArrowDown" === DD.key ? 1 : "ArrowLeft" === DD.key || "ArrowUp" === DD.key ? -1 : 0;
                var cD;
                0 !== aD && (DD.preventDefault(), null === (cD = uD.current[(ED + aD + ID.length) % ID.length]) || void 0 === cD || cD.focus())
              })(DD, cD)
            },
            onClick: () => {
              aD(DD)
            },
            children: [(0, nD.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, nD.jsx)(vD.e, {
                name: sD[DD]
              })
            }), (0, nD.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, nD.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: mD(`worldSocial:${DD}`)
              }), (0, nD.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: mD(`worldSocial:${DD}Description`)
              })]
            })]
          }, DD)
        }))
      })
    }
  },
  43201: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(1522),
      mD = aD(4014),
      kD = aD(7544),
      TD = aD(1435);

    function vD(DD) {
      let {
        My: ED,
        children: aD,
        ...vD
      } = DD;
      const {
        t: nD
      } = (0, cD.H)();
      return (0, TD.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          ED.onChange(!ED.on)
        },
        children: (0, TD.jsx)(mD.g, {
          ...vD,
          opensProfileCard: !1,
          children: (0, TD.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: DD => {
              DD.stopPropagation()
            },
            children: [aD, (0, TD.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, TD.jsx)(kD.d, {
                checked: ED.on,
                disabled: !1,
                ariaLabel: nD("worldSocial:letJoin", {
                  playerName: vD.playerSocialPreview.name
                }),
                onChange: DD => {
                  ED.onChange(DD.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43191: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD
    });
    var cD = aD(1522),
      mD = aD(5006),
      kD = aD(7457),
      TD = aD(39923),
      vD = aD(39928),
      nD = aD(2012),
      sD = aD(1911),
      ID = aD(1435);

    function uD(DD) {
      let {
        worldCode: ED,
        message: aD,
        discordInvite: uD,
        pending: yD
      } = DD;
      const {
        t: SD
      } = (0, cD.H)(), CD = (0, mD.e)(), FD = (0, TD.f)(CD && null === aD);
      return null !== aD ? (0, ID.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, ID.jsx)(sD.e, {
          name: "lock"
        }), (0, ID.jsx)("span", {
          children: aD
        })]
      }) : (0, ID.jsx)(vD.b, {
        kind: CD ? "link" : "code",
        text: CD ? FD : ED,
        label: SD(CD ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: yD,
        extraButton: uD && (0, ID.jsxs)(nD.h, {
          className: "InviteLinkRowCopy",
          disabled: yD,
          onClick: kD.openDiscordInvite,
          children: [(0, ID.jsx)(sD.e, {
            name: "user-plus"
          }), " ", SD("general:invite")]
        })
      })
    }
  },
  43196: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => SD,
      h: () => yD,
      k: () => uD
    });
    var cD = aD(409),
      mD = aD(1522),
      kD = aD(2246),
      TD = aD(4014),
      vD = aD(3401),
      nD = aD(2012),
      sD = aD(43201),
      ID = aD(1435);

    function uD(DD, ED) {
      var aD;
      return {
        isError: !1,
        name: DD,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ED && void 0 !== ED ? ED : {},
        nameColour: null !== (aD = null === ED || void 0 === ED ? void 0 : ED.nameColour) && void 0 !== aD ? aD : cD.d,
        location: {
          status: "offline"
        }
      }
    }

    function yD(DD) {
      let {
        player: ED,
        isFriend: aD = !1,
        status: cD,
        showLocation: nD = void 0 === cD,
        My: uD,
        onSendFriendRequest: yD,
        actions: SD,
        zIndex: CD
      } = DD;
      const {
        t: FD
      } = (0, mD.H)();
      let jD = cD;
      null !== uD && void 0 !== uD && uD.on && (jD = (0, ID.jsxs)(ID.Fragment, {
        children: [null !== cD && void 0 !== cD ? cD : (0, ID.jsx)(vD.b, {
          socialPreview: ED
        }), (0, ID.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", FD("worldSocial:canJoin")]
        })]
      }));
      const VD = {
        playerSocialPreview: ED,
        isFriend: aD,
        hideFriendBadge: !0,
        onFriendRemoved: aD ? DD => {
          kD.b.removeFriendFromState(DD)
        } : void 0,
        status: jD,
        showLocation: nD,
        onSendFriendRequest: yD,
        zIndex: CD
      };
      return uD ? (0, ID.jsx)(sD.d, {
        ...VD,
        My: uD,
        children: SD
      }) : (0, ID.jsx)(TD.g, {
        ...VD,
        opensProfileCard: !1,
        children: SD || void 0
      })
    }

    function SD(DD) {
      let {
        row: ED,
        My: aD,
        canInvite: cD,
        pending: kD,
        invited: TD,
        onInvite: vD,
        zIndex: sD
      } = DD;
      const {
        t: uD
      } = (0, mD.H)(), SD = "online" === ED.place ? nD.h : nD.i;
      return (0, ID.jsx)(yD, {
        player: ED.friend,
        isFriend: !0,
        status: "here" === ED.place ? uD("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        My: aD,
        zIndex: sD,
        actions: cD && (0, ID.jsx)(SD, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: kD || TD,
          onClick: vD,
          ariaLabel: `${uD("worldSocial:invite")} ${ED.friend.name}`,
          children: uD(TD ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43177: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      i: () => nD,
      j: () => SD
    });
    var cD = aD(70),
      mD = aD(3259),
      kD = aD(2797),
      TD = aD(1456),
      vD = aD(2255);

    function nD(DD) {
      const ED = {
        lobbyName: DD,
        answer: null,
        response: mD.b.getSocialSettings(DD)
      };
      return ED.response.then((DD => {
        ED.answer = DD
      })), ED
    }
    const sD = new Map;

    function ID(DD) {
      sD.set(DD.lobbyName, DD)
    }
    const uD = new Map;

    function yD() {
      var DD, ED;
      return null !== (DD = null === (ED = TD.userContextManager.peekCurrentUserContextOwner()) || void 0 === ED ? void 0 : ED.whamm) && void 0 !== DD ? DD : null
    }

    function SD(DD) {
      const [ED] = (0, cD.useState)((() => function(DD) {
        var ED;
        const aD = null !== (ED = sD.get(DD)) && void 0 !== ED ? ED : null;
        return null !== aD && void 0 !== aD && aD.answer && "error" in aD.answer ? null : aD
      }(DD))), [aD] = (0, cD.useState)((() => function(DD, ED) {
        if (null !== ED && void 0 !== ED && ED.answer && "settings" in ED.answer) return {
          settings: ED.answer.settings,
          cached: !1
        };
        const aD = function(DD) {
          var ED;
          if (!DD) return null;
          const aD = "owner" === DD.you.role || "coOwner" === DD.you.role;
          return {
            visibility: DD.visibility,
            canManage: aD,
            whitelist: aD ? [...null !== (ED = DD.whitelist) && void 0 !== ED ? ED : []] : []
          }
        }(kD.e.get("lobbyManage"));
        if (aD) return {
          settings: aD,
          cached: !1
        };
        const cD = uD.get(DD),
          mD = yD(),
          TD = cD && null !== mD && cD.account === mD && !cD.settings.canManage ? cD.settings : null;
        return {
          settings: TD,
          cached: null !== TD
        }
      }(DD, ED))), [TD, nD] = (0, cD.useState)(aD.settings), [ID, SD] = (0, cD.useState)(null === aD.settings || aD.cached), [CD, FD] = (0, cD.useState)(!0), jD = (0, cD.useRef)(TD);
      jD.current = TD;
      const VD = (0, cD.useRef)(aD.cached),
        eD = (0, cD.useRef)(0),
        bD = (0, cD.useRef)(0),
        WD = (0, cD.useRef)(!1),
        wD = (0, cD.useRef)(!0),
        MD = (0, cD.useCallback)(((ED, aD) => {
          VD.current = !1, null !== aD && aD === yD() && uD.set(DD, {
            account: aD,
            settings: ED
          })
        }), [DD]),
        AD = (0, cD.useCallback)((async ED => {
          const aD = ++eD.current,
            cD = yD(),
            kD = await (null !== ED && void 0 !== ED ? ED : mD.b.getSocialSettings(DD));
          wD.current && aD === eD.current && (FD(!1), SD(!1), "error" in kD ? VD.current && (VD.current = !1, uD.delete(DD), jD.current = null, nD(null)) : (MD(kD.settings, cD), nD(kD.settings)))
        }), [DD, MD]),
        PD = (0, cD.useCallback)((() => {
          FD(!0), AD()
        }), [AD]),
        ND = (0, cD.useCallback)((() => {
          bD.current > 0 ? WD.current = !0 : AD()
        }), [AD]);
      (0, cD.useEffect)((() => (wD.current = !0, sD.delete(DD), FD(!0), AD(null === ED || void 0 === ED ? void 0 : ED.response), () => {
        wD.current = !1
      })), [AD, DD, ED]);
      const GD = DD => {
        eD.current++, VD.current = !1, FD(!1), SD(!1), jD.current = DD, nD(DD)
      };
      return {
        settings: TD,
        unconfirmed: ID,
        loading: CD,
        retry: PD,
        refresh: ND,
        change: async function(ED, aD) {
          let {
            quiet: cD = !1,
            onAnswer: kD
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const TD = jD.current;
          if (null === TD) return !1;
          const nD = yD();
          GD(aD(TD)), bD.current > 0 && (WD.current = !0), bD.current++;
          const sD = await mD.b.setSocialSettings(DD, ED);
          bD.current--;
          const ID = !("error" in sD);
          if (!wD.current) return ID;
          if (null === kD || void 0 === kD || kD(sD), cD);
          else if ("error" in sD) vD.h.showMessage({
            translationKey: sD.error
          });
          else
            for (const DD of sD.notFound) vD.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: DD
              }
            });
          if (bD.current > 0) return ID;
          const uD = WD.current;
          return WD.current = !1, !uD && "settings" in sD ? (MD(sD.settings, nD), GD(sD.settings)) : (uD || GD(TD), AD()), ID
        }
      }
    }
  },
  43183: (DD, ED, aD) => {
    function cD(DD, ED) {
      const aD = ED.toLowerCase();
      for (const cD of DD)
        if (cD.toLowerCase() === aD) return !0;
      return !1
    }

    function mD(DD, ED, aD) {
      const mD = [],
        kD = [],
        TD = [];
      for (const vD of DD) !vD.isError && vD.name && ("inGame" === vD.location.status && vD.location.inLobbyName === ED || cD(aD, vD.name) ? kD.push({
        friend: vD,
        place: "here"
      }) : "offline" === vD.location.status ? TD.push({
        friend: vD,
        place: "offline"
      }) : mD.push({
        friend: vD,
        place: "online"
      }));
      return [...mD, ...kD, ...TD]
    }

    function kD(DD, ED, aD) {
      const mD = [],
        kD = DD.flatMap((DD => "here" === DD.place ? [DD.friend.name] : []));
      for (const TD of [...kD, ...ED]) cD(mD, TD) || cD(aD, TD) || mD.push(TD);
      return mD
    }

    function TD(DD, ED) {
      return null === DD || void 0 === DD || !DD.canManage || cD(DD.whitelist, ED) ? "none" : "whitelist" === DD.visibility ? "required" : "quiet"
    }

    function vD(DD) {
      if (null === DD) return !0;
      const {
        visibility: ED
      } = DD;
      return "public" === ED || "unlisted" === ED || "whitelist" === ED && DD.canManage
    }

    function nD(DD, ED, aD) {
      if (aD) {
        const aD = ED.filter((ED => !cD(DD.whitelist, ED)));
        return {
          ...DD,
          whitelist: [...DD.whitelist, ...aD]
        }
      }
      return {
        ...DD,
        whitelist: DD.whitelist.filter((DD => !cD(ED, DD)))
      }
    }

    function sD(DD, ED) {
      const aD = [];
      for (let cD = 0; cD < DD.length; cD += ED) aD.push(DD.slice(cD, cD + ED));
      return aD
    }
    aD.d(ED, {
      d: () => vD,
      f: () => kD,
      i: () => mD,
      m: () => cD,
      n: () => sD,
      p: () => TD,
      s: () => nD
    })
  },
  43475: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD
    });
    var cD = aD(70),
      mD = aD(4967);

    function kD() {
      const DD = (0, mD.l)("lobbyLeaderboardInfo");
      return (0, cD.useMemo)((() => function(DD) {
        if (null === DD) return null;
        const ED = Object.entries(DD),
          aD = ED.filter((DD => {
            let [, ED] = DD;
            return void 0 !== ED
          }));
        if (aD.length === ED.length) return DD;
        const cD = Object.fromEntries(aD),
          mD = Object.keys(DD).filter((DD => !Object.hasOwn(cD, DD)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${mD.join(", ")}`), cD
      }(DD)), [DD])
    }
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);