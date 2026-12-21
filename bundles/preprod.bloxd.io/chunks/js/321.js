export const id = 321;
export const ids = [321];
export const modules = {
  42044: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(2306),
      UE = XE(1991),
      DE = XE(2001),
      qE = XE(1897),
      CE = XE(1412);

    function IE(EE) {
      let {
        label: mE,
        icon: XE,
        placeholder: OE,
        onSubmit: IE
      } = EE;
      const cE = (0, uE.useRef)(null),
        [LE, ME] = (0, uE.useState)(""),
        [eE, AE] = (0, uE.useState)("Enter"),
        [PE, oE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        if ("Success" !== eE && "Error" !== eE) return;
        const EE = setTimeout((() => {
          "Success" === eE && cE.current && (cE.current.value = "", ME("")), AE("Enter")
        }), "Success" === eE ? 1e3 : 4e3);
        return () => {
          clearTimeout(EE)
        }
      }), [eE]);
      const JE = () => {
        const EE = LE.trim();
        "" !== EE && "Enter" === eE && (AE("Loading"), IE(EE).then((EE => {
          cE.current && ("error" in EE ? null === EE.error ? AE("Enter") : (oE(EE.error), AE("Error")) : AE("Success"))
        })))
      };
      return (0, CE.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: EE => {
          EE.target === cE.current && "Escape" !== EE.key && EE.stopPropagation()
        },
        children: [(0, CE.jsxs)("div", {
          className: pE()("AddFriendBodyOverlay", `AddFriendBodyOverlay${eE}`),
          children: ["Loading" === eE && (0, CE.jsx)(DE.b, {}), "Success" === eE && (0, CE.jsx)(qE.d, {
            name: "check"
          }), "Error" === eE && PE]
        }), (0, CE.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, CE.jsx)(lE.e, {
            className: "PlayerSearchInput",
            domRef: cE,
            maxLength: 32,
            placeholderText: OE,
            ariaLabel: OE,
            stopPropagation: !1,
            onValueChange: EE => {
              ME(EE)
            },
            onEnter: JE
          }), (0, CE.jsxs)(UE.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== eE || "" === LE.trim(),
            onClick: JE,
            children: [(0, CE.jsx)(qE.d, {
              name: XE
            }), " ", mE]
          })]
        })]
      })
    }
  },
  42027: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1897),
      DE = XE(1412);
    const qE = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      CE = ["unlisted", "public", "whitelist", "private"];

    function IE(EE) {
      let {
        visibility: mE,
        onPick: XE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), IE = (0, uE.useRef)([]);
      return (0, DE.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": OE("worldSocial:whoCanJoin"),
        children: CE.map(((EE, uE) => {
          const lE = EE === mE;
          return (0, DE.jsxs)("button", {
            ref: EE => {
              IE.current[uE] = EE
            },
            type: "button",
            className: pE()("WorldSocialTile", {
              WorldSocialTileSelected: lE
            }),
            "aria-pressed": lE,
            tabIndex: lE ? 0 : -1,
            onKeyDown: EE => {
              ((EE, mE) => {
                const XE = "ArrowRight" === EE.key || "ArrowDown" === EE.key ? 1 : "ArrowLeft" === EE.key || "ArrowUp" === EE.key ? -1 : 0;
                var uE;
                0 !== XE && (EE.preventDefault(), null === (uE = IE.current[(mE + XE + CE.length) % CE.length]) || void 0 === uE || uE.focus())
              })(EE, uE)
            },
            onClick: () => {
              XE(EE)
            },
            children: [(0, DE.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, DE.jsx)(UE.d, {
                name: qE[EE]
              })
            }), (0, DE.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, DE.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: OE(`worldSocial:${EE}`)
              }), (0, DE.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: OE(`worldSocial:${EE}Description`)
              })]
            })]
          }, EE)
        }))
      })
    }
  },
  42038: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(1530),
      OE = XE(5374),
      pE = XE(6828),
      lE = XE(1412);

    function UE(EE) {
      let {
        KI: mE,
        children: XE,
        ...UE
      } = EE;
      const {
        t: DE
      } = (0, uE.F)();
      return (0, lE.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          mE.onChange(!mE.on)
        },
        children: (0, lE.jsx)(OE.g, {
          ...UE,
          opensProfileCard: !1,
          children: (0, lE.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: EE => {
              EE.stopPropagation()
            },
            children: [XE, (0, lE.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, lE.jsx)(pE.c, {
                checked: mE.on,
                disabled: !1,
                ariaLabel: DE("worldSocial:letJoin", {
                  playerName: UE.playerSocialPreview.name
                }),
                onChange: EE => {
                  mE.onChange(EE.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42019: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => AE
    });
    var uE = XE(86),
      OE = XE(1530),
      pE = XE(2219),
      lE = XE(129),
      UE = XE(25),
      DE = XE(2018),
      qE = XE(5421),
      CE = XE(6734),
      IE = XE(38673),
      cE = XE(1991),
      LE = XE(1897),
      ME = XE(1607),
      eE = XE(1412);

    function AE(EE) {
      let {
        worldCode: mE,
        message: XE,
        discordInvite: AE,
        pending: PE
      } = EE;
      const {
        t: oE
      } = (0, OE.F)(), {
        isTouchScreen: JE
      } = (0, UE.m)(["isTouchScreen"]), TE = lE.featureFlags.canUseInviteLinks || (0, qE.d)(), yE = (0, IE.f)(TE && null === XE), [bE, HE] = (0, qE.k)(), hE = (0, uE.useRef)(null);
      if (null !== XE) return (0, eE.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, eE.jsx)(LE.d, {
          name: "lock"
        }), (0, eE.jsx)("span", {
          children: XE
        })]
      });
      const jE = TE ? yE : mE,
        zE = JE && TE && (0, qE.e)();
      return (0, eE.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!TE && (0, eE.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: oE("worldSocial:worldCode")
        }), (0, eE.jsx)(ME.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: hE,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== jE && void 0 !== jE ? jE : "",
          "aria-label": oE(TE ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: EE => {
            EE.currentTarget.select()
          }
        }), (0, eE.jsxs)(cE.f, {
          className: "WorldSocialCopy",
          disabled: PE || null === jE,
          onClick: () => {
            null !== jE && (0, qE.g)(jE, {
              useShareSheet: zE,
              onOutcome: EE => {
                if ((0, DE.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== EE || TE ? EE : "code"
                  }), "copied" === EE) HE();
                else if ("failed" === EE) {
                  var mE;
                  null === (mE = hE.current) || void 0 === mE || mE.focus(), pE.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, eE.jsx)(LE.d, {
            name: bE ? "check" : zE ? "up-from-bracket" : "copy"
          }), " ", oE(bE ? "general:copied" : zE ? "worldSocial:share" : "general:copy")]
        }), AE && (0, eE.jsxs)(cE.f, {
          className: "WorldSocialCopy",
          disabled: PE,
          onClick: CE.openDiscordInvite,
          children: [(0, eE.jsx)(LE.d, {
            name: "user-plus"
          }), " ", oE("general:invite")]
        })]
      })
    }
  },
  42031: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => LE,
      d: () => cE,
      g: () => IE
    });
    var uE = XE(735),
      OE = XE(1530),
      pE = XE(2210),
      lE = XE(5374),
      UE = XE(4915),
      DE = XE(1991),
      qE = XE(42038),
      CE = XE(1412);

    function IE(EE, mE) {
      var XE;
      return {
        isError: !1,
        name: EE,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== mE && void 0 !== mE ? mE : {},
        nameColour: null !== (XE = null === mE || void 0 === mE ? void 0 : mE.nameColour) && void 0 !== XE ? XE : uE.e,
        location: {
          status: "offline"
        }
      }
    }

    function cE(EE) {
      let {
        player: mE,
        isFriend: XE = !1,
        status: uE,
        showLocation: DE = void 0 === uE,
        KI: IE,
        onSendFriendRequest: cE,
        actions: LE,
        zIndex: ME
      } = EE;
      const {
        t: eE
      } = (0, OE.F)();
      let AE = uE;
      null !== IE && void 0 !== IE && IE.on && (AE = (0, CE.jsxs)(CE.Fragment, {
        children: [null !== uE && void 0 !== uE ? uE : (0, CE.jsx)(UE.d, {
          socialPreview: mE
        }), (0, CE.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", eE("worldSocial:canJoin")]
        })]
      }));
      const PE = {
        playerSocialPreview: mE,
        isFriend: XE,
        hideFriendBadge: !0,
        onFriendRemoved: XE ? EE => {
          pE.e.removeFriendFromState(EE)
        } : void 0,
        status: AE,
        showLocation: DE,
        onSendFriendRequest: cE,
        zIndex: ME
      };
      return IE ? (0, CE.jsx)(qE.e, {
        ...PE,
        KI: IE,
        children: LE
      }) : (0, CE.jsx)(lE.g, {
        ...PE,
        opensProfileCard: !1,
        children: LE || void 0
      })
    }

    function LE(EE) {
      let {
        row: mE,
        KI: XE,
        canInvite: uE,
        pending: pE,
        invited: lE,
        onInvite: UE,
        zIndex: qE
      } = EE;
      const {
        t: IE
      } = (0, OE.F)(), LE = "online" === mE.place ? DE.f : DE.j;
      return (0, CE.jsx)(cE, {
        player: mE.friend,
        isFriend: !0,
        status: "here" === mE.place ? IE("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        KI: XE,
        zIndex: qE,
        actions: uE && (0, CE.jsx)(LE, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: pE || lE,
          onClick: UE,
          ariaLabel: `${IE("worldSocial:invite")} ${mE.friend.name}`,
          children: IE(lE ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42010: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      e: () => DE,
      h: () => LE
    });
    var uE = XE(86),
      OE = XE(3071),
      pE = XE(2656),
      lE = XE(1448),
      UE = XE(2219);

    function DE(EE) {
      const mE = {
        lobbyName: EE,
        answer: null,
        response: OE.e.getSocialSettings(EE)
      };
      return mE.response.then((EE => {
        mE.answer = EE
      })), mE
    }
    const qE = new Map;

    function CE(EE) {
      qE.set(EE.lobbyName, EE)
    }
    const IE = new Map;

    function cE() {
      var EE, mE;
      return null !== (EE = null === (mE = lE.userContextManager.peekCurrentUserContextOwner()) || void 0 === mE ? void 0 : mE.whamm) && void 0 !== EE ? EE : null
    }

    function LE(EE) {
      const [mE] = (0, uE.useState)((() => function(EE) {
        var mE;
        const XE = null !== (mE = qE.get(EE)) && void 0 !== mE ? mE : null;
        return null !== XE && void 0 !== XE && XE.answer && "error" in XE.answer ? null : XE
      }(EE))), [XE] = (0, uE.useState)((() => function(EE, mE) {
        if (null !== mE && void 0 !== mE && mE.answer && "settings" in mE.answer) return {
          settings: mE.answer.settings,
          cached: !1
        };
        const XE = function(EE) {
          var mE;
          if (!EE) return null;
          const XE = "owner" === EE.you.role || "coOwner" === EE.you.role;
          return {
            visibility: EE.visibility,
            canManage: XE,
            whitelist: XE ? [...null !== (mE = EE.whitelist) && void 0 !== mE ? mE : []] : []
          }
        }(pE.d.get("lobbyManage"));
        if (XE) return {
          settings: XE,
          cached: !1
        };
        const uE = IE.get(EE),
          OE = cE(),
          lE = uE && null !== OE && uE.account === OE && !uE.settings.canManage ? uE.settings : null;
        return {
          settings: lE,
          cached: null !== lE
        }
      }(EE, mE))), [lE, DE] = (0, uE.useState)(XE.settings), [CE, LE] = (0, uE.useState)(null === XE.settings || XE.cached), [ME, eE] = (0, uE.useState)(!0), AE = (0, uE.useRef)(lE);
      AE.current = lE;
      const PE = (0, uE.useRef)(XE.cached),
        oE = (0, uE.useRef)(0),
        JE = (0, uE.useRef)(0),
        TE = (0, uE.useRef)(!1),
        yE = (0, uE.useRef)(!0),
        bE = (0, uE.useCallback)(((mE, XE) => {
          PE.current = !1, null !== XE && XE === cE() && IE.set(EE, {
            account: XE,
            settings: mE
          })
        }), [EE]),
        HE = (0, uE.useCallback)((async mE => {
          const XE = ++oE.current,
            uE = cE(),
            pE = await (null !== mE && void 0 !== mE ? mE : OE.e.getSocialSettings(EE));
          yE.current && XE === oE.current && (eE(!1), LE(!1), "error" in pE ? PE.current && (PE.current = !1, IE.delete(EE), AE.current = null, DE(null)) : (bE(pE.settings, uE), DE(pE.settings)))
        }), [EE, bE]),
        hE = (0, uE.useCallback)((() => {
          eE(!0), HE()
        }), [HE]),
        jE = (0, uE.useCallback)((() => {
          JE.current > 0 ? TE.current = !0 : HE()
        }), [HE]);
      (0, uE.useEffect)((() => (yE.current = !0, qE.delete(EE), eE(!0), HE(null === mE || void 0 === mE ? void 0 : mE.response), () => {
        yE.current = !1
      })), [HE, EE, mE]);
      const zE = EE => {
        oE.current++, PE.current = !1, eE(!1), LE(!1), AE.current = EE, DE(EE)
      };
      return {
        settings: lE,
        unconfirmed: CE,
        loading: ME,
        retry: hE,
        refresh: jE,
        change: async function(mE, XE) {
          let {
            quiet: uE = !1,
            onAnswer: pE
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const lE = AE.current;
          if (null === lE) return !1;
          const DE = cE();
          zE(XE(lE)), JE.current > 0 && (TE.current = !0), JE.current++;
          const qE = await OE.e.setSocialSettings(EE, mE);
          JE.current--;
          const CE = !("error" in qE);
          if (!yE.current) return CE;
          if (null === pE || void 0 === pE || pE(qE), uE);
          else if ("error" in qE) UE.g.showMessage({
            translationKey: qE.error
          });
          else
            for (const EE of qE.notFound) UE.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: EE
              }
            });
          if (JE.current > 0) return CE;
          const IE = TE.current;
          return TE.current = !1, !IE && "settings" in qE ? (bE(qE.settings, DE), zE(qE.settings)) : (IE || zE(lE), HE()), CE
        }
      }
    }
  },
  42012: (EE, mE, XE) => {
    function uE(EE, mE) {
      const XE = mE.toLowerCase();
      for (const uE of EE)
        if (uE.toLowerCase() === XE) return !0;
      return !1
    }

    function OE(EE, mE, XE) {
      const OE = [],
        pE = [],
        lE = [];
      for (const UE of EE) !UE.isError && UE.name && ("inGame" === UE.location.status && UE.location.inLobbyName === mE || uE(XE, UE.name) ? pE.push({
        friend: UE,
        place: "here"
      }) : "offline" === UE.location.status ? lE.push({
        friend: UE,
        place: "offline"
      }) : OE.push({
        friend: UE,
        place: "online"
      }));
      return [...OE, ...pE, ...lE]
    }

    function pE(EE, mE, XE) {
      const OE = [],
        pE = EE.flatMap((EE => "here" === EE.place ? [EE.friend.name] : []));
      for (const lE of [...pE, ...mE]) uE(OE, lE) || uE(XE, lE) || OE.push(lE);
      return OE
    }

    function lE(EE, mE) {
      return null === EE || void 0 === EE || !EE.canManage || uE(EE.whitelist, mE) ? "none" : "whitelist" === EE.visibility ? "required" : "quiet"
    }

    function UE(EE) {
      if (null === EE) return !0;
      const {
        visibility: mE
      } = EE;
      return "public" === mE || "unlisted" === mE || "whitelist" === mE && EE.canManage
    }

    function DE(EE, mE, XE) {
      if (XE) {
        const XE = mE.filter((mE => !uE(EE.whitelist, mE)));
        return {
          ...EE,
          whitelist: [...EE.whitelist, ...XE]
        }
      }
      return {
        ...EE,
        whitelist: EE.whitelist.filter((EE => !uE(mE, EE)))
      }
    }

    function qE(EE, mE) {
      const XE = [];
      for (let uE = 0; uE < EE.length; uE += mE) XE.push(EE.slice(uE, uE + mE));
      return XE
    }
    XE.d(mE, {
      d: () => UE,
      h: () => pE,
      i: () => OE,
      k: () => uE,
      n: () => qE,
      r: () => lE,
      s: () => DE
    })
  },
  42306: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(86),
      OE = XE(4247);

    function pE() {
      const EE = (0, OE.l)("lobbyLeaderboardInfo");
      return (0, uE.useMemo)((() => function(EE) {
        if (null === EE) return null;
        const mE = Object.entries(EE),
          XE = mE.filter((EE => {
            let [, mE] = EE;
            return void 0 !== mE
          }));
        if (XE.length === mE.length) return EE;
        const uE = Object.fromEntries(XE),
          OE = Object.keys(EE).filter((EE => !Object.hasOwn(uE, EE)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${OE.join(", ")}`), uE
      }(EE)), [EE])
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);