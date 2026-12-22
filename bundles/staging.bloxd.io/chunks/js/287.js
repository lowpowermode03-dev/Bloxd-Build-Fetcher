export const id = 287;
export const ids = [287];
export const modules = {
  39296: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF
    });
    var EF = yF(1546),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1965),
      pF = yF(1958),
      uF = yF(2811),
      HF = yF(2597),
      NF = yF(1343);

    function rF(FF) {
      return Array.isArray(FF) ? FF.map((FF => "object" === typeof FF && "style" in FF && FF.style ? {
        ...FF,
        style: {
          ...FF.style,
          colour: void 0,
          color: void 0
        }
      } : FF)) : FF
    }

    function AF(FF) {
      var LF, yF;
      let {
        title: VF,
        buttonText: AF,
        onClick: CF,
        analyticsClick: JF,
        touchPressOn: GF,
        compact: eF = !1
      } = FF;
      return (0, NF.jsxs)(EF.d, {
        level: 2,
        className: UF()("ShopHyperOffer", {
          Compact: eF
        }),
        "data-pad-focusable": !0,
        ...(0, ZF.getAnalyticsClickAttributes)(JF),
        ...GF ? (0, pF.f)(CF, GF) : {
          onClick: CF
        },
        children: [(0, NF.jsx)(uF.e, {
          className: "ShopHyperOfferLogo"
        }), (0, NF.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, NF.jsx)(HF.b, {
            text: null !== (LF = rF(VF)) && void 0 !== LF ? LF : ""
          })
        }), !eF && void 0 !== AF && (0, NF.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, NF.jsx)(HF.b, {
            text: null !== (yF = rF(AF)) && void 0 !== yF ? yF : ""
          })
        })]
      })
    }
  },
  65373: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = 1e3;

    function VF(FF, LF) {
      const yF = performance.now() + FF;
      return 0 !== LF && Math.abs(yF - LF) < EF ? LF : yF
    }
  },
  65364: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      g: () => ZF
    });
    var EF = yF(22),
      VF = yF(1851);
    class UF {
      constructor(FF, LF) {
        this.sliceEvent = FF, this.slices = LF, this.seq = 0
      }
      get(FF) {
        return this.slices[FF]
      }
      set(FF, LF) {
        this.slices[FF] = LF, EF.j.Hr(this.sliceEvent(FF), LF, !0)
      }
      entry(FF) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: FF
        }
      }
    }

    function ZF(FF, LF) {
      return (0, VF.d)(FF.sliceEvent(LF), (() => FF.get(LF)))
    }
  },
  65412: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(42453),
      ZF = yF(1343);

    function pF(FF) {
      let {
        place: LF,
        hidden: yF = !1,
        children: EF
      } = FF;
      return "OverHotbar" !== LF ? (0, ZF.jsx)("div", {
        className: VF()("ClientGameCentreSlot", LF, {
          Hidden: yF
        }),
        children: EF
      }) : (0, ZF.jsx)(UF.f, {
        children: (0, ZF.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, ZF.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: EF
          })
        })
      })
    }
  },
  65381: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(2687),
      VF = yF(65356),
      UF = yF(1343);

    function ZF(FF) {
      let {
        status: LF,
        cards: yF
      } = FF;
      const ZF = (0, EF.i)("localPlayerAlive");
      return (0, VF.p)() ? null : (0, UF.jsxs)(UF.Fragment, {
        children: [LF, ZF && yF]
      })
    }
  },
  65383: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => wF,
      f: () => RF,
      h: () => QF,
      i: () => aF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1824),
      pF = yF(1546),
      uF = yF(13025),
      HF = yF(1368),
      NF = yF(42466),
      rF = yF(1078),
      AF = yF(15),
      CF = yF(1469),
      JF = yF(22),
      GF = yF(65388),
      eF = yF(65399),
      bF = yF(1343);
    const vF = 10;

    function QF(FF) {
      let {
        waiting: LF,
        waitingFor: yF,
        startsAt: VF,
        lead: UF,
        children: ZF
      } = FF;
      const [NF, CF] = (0, EF.useState)(null), [vF, QF] = (0, EF.useState)(null), {
        isTouchScreen: wF
      } = (0, AF.k)(["isTouchScreen"]), aF = (0, rF.l)(HF.u) && wF, {
        top: RF,
        belowToasts: qF
      } = (0, uF.O)(NF, vF, !1, aF);
      (0, GF.d)(aF ? null : NF, RF);
      const gF = null === qF ? RF : Math.max(null !== RF && void 0 !== RF ? RF : 0, qF);
      return (0, EF.useLayoutEffect)((() => {
        JF.j.Hr(eF.b)
      }), [gF]), (0, bF.jsx)("div", {
        ref: QF,
        className: "LobbyStatusContainer",
        style: null === gF ? void 0 : {
          top: gF
        },
        children: (0, bF.jsxs)("div", {
          ref: CF,
          className: "LobbyStatus",
          children: [(0, bF.jsx)(MF, {
            waiting: LF,
            waitingFor: yF,
            startsAt: VF,
            lead: UF
          }), void 0 !== ZF && (0, bF.jsx)(pF.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: ZF
          })]
        })
      })
    }

    function MF(FF) {
      let {
        waiting: LF,
        waitingFor: yF,
        startsAt: EF,
        lead: VF
      } = FF;
      const {
        t: ZF
      } = (0, CF.H)(), uF = (0, NF.e)(LF ? 0 : EF);
      return (0, bF.jsxs)(pF.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== VF && (0, bF.jsx)("span", {
          className: "LobbyCountdownLead",
          children: VF
        }), LF && (0, bF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === yF ? ZF("clientGameLobby:waiting") : ZF(1 === yF ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: yF
          })
        }), !LF && (0, bF.jsxs)(bF.Fragment, {
          children: [(0, bF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: ZF("clientGameLobby:startingIn")
          }), (0, bF.jsx)("span", {
            className: UF()("LobbyCountdownTime", {
              Soon: uF < vF
            }),
            children: (0, NF.b)(uF)
          })]
        })]
      })
    }

    function wF(FF) {
      let {
        count: LF,
        cap: yF,
        mine: EF,
        style: VF,
        label: ZF,
        className: pF,
        title: uF
      } = FF;
      const {
        t: HF
      } = (0, CF.H)();
      return (0, bF.jsxs)("span", {
        className: UF()("LobbyPad", pF, {
          Mine: EF,
          Full: LF >= yF
        }),
        style: VF,
        title: uF,
        children: [ZF, (0, bF.jsx)("span", {
          className: "LobbyPadCount",
          children: HF("clientGameLobby:teamCount", {
            count: LF,
            cap: yF
          })
        })]
      })
    }

    function aF(FF) {
      let {
        onPad: LF
      } = FF;
      const {
        t: yF
      } = (0, CF.H)(), {
        isTouchScreen: EF
      } = (0, AF.k)(["isTouchScreen"]);
      return (0, bF.jsx)("span", {
        className: "LobbyTeamHint",
        children: yF(EF ? "clientGameLobby:teamHintTouch" : LF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function RF(FF) {
      let {
        count: LF,
        max: yF
      } = FF;
      const {
        t: EF
      } = (0, CF.H)();
      return (0, bF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bF.jsx)(ZF.b, {
          name: "user-group"
        }), EF("clientGameLobby:players", {
          count: LF,
          max: yF
        })]
      })
    }
  },
  65336: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      f: () => uF
    });
    var EF = yF(65345),
      VF = yF(45394),
      UF = yF(22);
    const ZF = "clientGame:mapVote";
    class pF {
      constructor(FF, LF) {
        this.Hr = FF, this.api = LF, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = FF => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: FF
          }), this.flush()
        }, this.addMap = (FF, LF) => {
          this.api.sendMessageToServer(EF.h, {
            lobbyMapKey: FF,
            shownPrice: LF
          })
        }, this.showAddMap = FF => {
          this.api.sendMessageToServer(EF.l, {
            shown: FF
          })
        }, this.setHidden = FF => {
          this.set({
            ...this.view,
            hidden: FF
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(FF) {
        const LF = FF.map((FF => FF[0])).join("\n");
        if (LF !== this.cardsKey) return this.cardsKey = LF, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const yF = this.view.pending;
        if (null === yF) return;
        const EF = FF.find((FF => FF[0] === yF));
        (!EF || EF[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const FF = this.view.pending;
        this.unsent && null !== FF && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(EF.n, {
          lobbyMapKey: FF
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== FF || this.set({
            ...this.view,
            pending: null
          })
        }), VF.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(FF) {
        this.view = FF, this.Hr(FF)
      }
    }

    function uF(FF) {
      return new pF((FF => {
        UF.j.Hr(ZF, FF, !0)
      }), FF)
    }
  },
  65402: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EL
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(65345),
      pF = yF(42453),
      uF = yF(1824),
      HF = yF(39296),
      NF = yF(2713),
      rF = yF(2702),
      AF = yF(7892),
      CF = yF(1546),
      JF = yF(4166),
      GF = yF(2605),
      eF = yF(6981),
      bF = yF(5369),
      vF = yF(1920),
      QF = yF(1591),
      MF = yF(1609),
      wF = yF(15),
      aF = yF(1309),
      RF = yF(2687),
      qF = yF(1469),
      gF = yF(1958),
      fF = yF(65336),
      tF = yF(1745),
      XF = yF(144);
    const kF = {
      [ZF.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: tF.V
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function PF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kF;
      return null !== (LF = (0, XF.b)(yF, FF)) && void 0 !== LF ? LF : null
    }
    var nF = yF(45394),
      IF = yF(2266),
      DF = yF(4706);
    var WF = yF(4183),
      KF = yF(2639),
      cF = yF(1715),
      mF = yF(1527),
      hF = yF(4648),
      zF = yF(1343);
    const BF = 1e4,
      oF = 6e4;
    let sF = null;

    function SF() {
      var FF, LF;
      return null !== (FF = null === (LF = PF(ZF.e)) || void 0 === LF ? void 0 : LF.price) && void 0 !== FF ? FF : null
    }

    function lF(FF, LF, yF, VF) {
      const {
        t: UF
      } = (0, qF.H)(), [pF, uF] = (0, EF.useState)(!1), [HF, NF] = (0, EF.useState)(!1), rF = VF && "open" === (null === FF || void 0 === FF ? void 0 : FF[0]) ? FF[1] : null, AF = VF && "pending" === (null === FF || void 0 === FF ? void 0 : FF[0]);
      (0, EF.useEffect)((() => {
        if (!VF) return;
        LF.showAddMap(!0);
        const FF = setInterval((() => {
          LF.showAddMap(!0)
        }), BF);
        return () => {
          clearInterval(FF), LF.showAddMap(!1)
        }
      }), [VF, LF]), (0, EF.useEffect)((() => {
        if (!HF) return;
        const FF = setTimeout((() => {
          NF(!1)
        }), nF.c);
        return () => {
          clearTimeout(FF)
        }
      }), [HF, FF]);
      const CF = AF || void 0 !== FF && null !== FF && "open" !== FF[0];
      (0, EF.useEffect)((() => {
        CF && HF && NF(!1)
      }), [CF, HF]), (0, EF.useEffect)((() => {
        null === rF && uF(!1)
      }), [rF]);
      return {
        maps: rF,
        adding: AF || HF,
        pickerOpen: pF && null !== rF,
        pressAdd: () => {
          (0, IF.d)({
            id: "map_vote.add_map"
          }), uF(!0)
        },
        pressBack: () => {
          (0, IF.d)({
            id: "map_vote.add_map_back"
          }), uF(!1)
        },
        buy: FF => {
          const [EF, VF, pF] = FF;
          (0, IF.d)({
            id: "map_vote.add_map_pick",
            value: EF
          });
          const HF = function() {
            var FF, LF;
            const yF = null !== (FF = null === (LF = hF.premiumCurrencyWalletStore.getState().data) || void 0 === LF ? void 0 : LF.balance) && void 0 !== FF ? FF : null,
              EF = SF();
            if (null === yF || null === EF) return null;
            return yF < EF ? "short" : "decline"
          }();
          (async function(FF, LF, yF) {
            const EF = PF(FF);
            return null === EF ? null : await (0, DF.l)(LF, yF, EF.price, `inGameItem:${FF}`) ? EF.price : null
          })(ZF.e, UF("mapPick:confirmTitle", {
            map: VF
          }), (0, zF.jsx)(OF, {
            name: VF,
            src: `/textures/games/${yF}/${pF}`
          })).then((FF => {
            (0, IF.d)({
              id: "map_vote.add_map_confirm",
              value: null !== FF ? "buy" : null !== HF && void 0 !== HF ? HF : "unknown"
            }), null !== FF && (uF(!1), NF(!0), LF.addMap(EF, FF))
          }))
        }
      }
    }

    function OF(FF) {
      let {
        name: LF,
        src: yF
      } = FF;
      const {
        t: EF
      } = (0, qF.H)();
      return (0, zF.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, zF.jsx)("img", {
          alt: "",
          src: yF
        }), (0, zF.jsx)("div", {
          className: "MapAddConfirmName",
          children: LF
        }), (0, zF.jsx)("div", {
          className: "MapAddConfirmText",
          children: EF("mapPick:confirmText")
        })]
      })
    }

    function jF(FF) {
      let {
        price: LF
      } = FF;
      return (0, zF.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, zF.jsx)(WF.n, {}), LF]
      })
    }

    function YF(FF) {
      let {
        adding: LF,
        price: yF,
        onOpen: EF
      } = FF;
      const {
        t: VF
      } = (0, qF.H)();
      return (0, zF.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: LF,
        ...(0, gF.f)(EF, "pointerup"),
        children: [(0, zF.jsx)(uF.b, {
          name: "plus"
        }), VF(LF ? "mapPick:adding" : "mapPick:addMapShort"), !LF && (0, zF.jsx)(jF, {
          price: yF
        })]
      })
    }

    function xF(FF) {
      let {
        maps: LF,
        imageDir: yF,
        onPick: EF,
        onBack: VF
      } = FF;
      const {
        t: UF
      } = (0, qF.H)();
      return (0, zF.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, zF.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, zF.jsx)("span", {
            className: "MapVoteTitle",
            children: UF("mapPick:pickTitle")
          }), (0, zF.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, gF.f)(VF, "pointerup"),
            children: [(0, zF.jsx)(uF.b, {
              name: "arrow-left"
            }), UF("mapPick:back")]
          })]
        }), (0, zF.jsx)("div", {
          className: "MapAddPickerMaps",
          children: LF.map((FF => {
            const [LF, VF, UF] = FF;
            return (0, zF.jsx)(TF, {
              name: VF,
              src: `/textures/games/${yF}/${UF}`,
              onPick: () => {
                EF(FF)
              }
            }, LF)
          }))
        })]
      })
    }

    function TF(FF) {
      let {
        name: LF,
        src: yF,
        onPick: VF
      } = FF;
      const [UF, ZF] = (0, EF.useState)(!1);
      return (0, zF.jsxs)(CF.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, gF.f)(VF, "pointerup"),
        children: [(0, zF.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !UF && (0, zF.jsx)("img", {
            alt: "",
            src: yF,
            onError: () => {
              ZF(!0)
            }
          })
        }), (0, zF.jsx)("span", {
          className: "MapAddPickerMapName",
          children: LF
        })]
      })
    }

    function iF(FF) {
      var LF;
      let {
        addedBy: yF
      } = FF;
      const {
        t: EF
      } = (0, qF.H)(), VF = null === (LF = (0, RF.i)("players").byId[yF]) || void 0 === LF ? void 0 : LF.name, UF = VF ? EF("mapPick:addedBy", {
        player: (0, mF.g)(VF, KF.gameBridge.latest("hiddenPlayerNames"))
      }) : EF("mapPick:addedTag");
      return (0, zF.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, zF.jsx)(uF.b, {
          name: "plus"
        }), (0, zF.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: UF
        })]
      })
    }
    var dF = yF(65399);
    const FL = "mapVoteStrip",
      LL = 8;

    function yL() {
      const FF = (0, QF.r)();
      return 1 === FF.length && FF[0] === FL && ((0, QF.v)(FL), !0)
    }

    function EL(FF) {
      var LF, yF, VF, AF, JF;
      let {
        maps: QF,
        myVoteWeight: RF,
        votes: XF,
        imageDir: kF,
        mutationLabel: PF,
        className: nF,
        mapAdd: DF
      } = FF;
      const {
        t: WF
      } = (0, qF.H)(), KF = RF > 1, mF = (0, NF.h)(), hF = !KF && mF, [BF, OF] = (0, EF.useState)(null), jF = (0, vF.g)(fF.e, XF.getView()), {
        isTouchScreen: TF,
        loadingOverlayVisible: iF
      } = (0, wF.k)(["isTouchScreen", "loadingOverlayVisible"]), LL = (0, aF.l)().length > 0, EL = (0, dF.d)(BF, TF), UL = function() {
        const FF = !1,
          [LF, yF] = (0, EF.useState)(!0 === sF);
        return (0, EF.useEffect)((() => {
          let FF = !0;
          return (0, cF.n)(tF.V, {
            maxAgeMs: oF
          }).catch((() => null)).then((LF => {
            sF = null !== LF && void 0 !== LF ? LF : sF, FF && yF(!0 === sF)
          })), () => {
            FF = !1
          }
        }), [FF]), LF
      }(), ZL = lF(DF, XF, kF, UL), pL = SF(), uL = UL && null !== pL && (null !== ZL.maps || ZL.adding);
      ! function(FF) {
        const LF = (0, EF.useRef)(!1);
        (0, EF.useEffect)((() => {
          FF && !LF.current && (LF.current = !0, (0, IF.d)({
            id: "map_vote.add_map_shown"
          }))
        }), [FF])
      }(uL && !ZL.adding && !jF.hidden && !iF && !LL);
      const HL = (0, bF.c)(),
        NL = !TF && !jF.hidden && !LL && !HL;
      (0, eF.c)(!0, NL, FL, !0);
      const rL = NL && !iF;
      (0, EF.useEffect)((() => {
        if (!rL) return;
        const FF = FF => {
          var LF;
          FF.isTrusted && "mouse" === FF.pointerType && FF.target === (null === (LF = (0, MF.kb)().gameRender()) || void 0 === LF ? void 0 : LF.canvas) && yL() && XF.setHidden(!0)
        };
        return window.addEventListener("pointerdown", FF, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", FF, {
            capture: !0
          })
        }
      }), [rL, XF]);
      const AL = hF && !iF;
      (0, EF.useEffect)((() => {
        AL && (0, rF.g)()
      }), [AL]);
      const CL = null !== (LF = null !== (yF = jF.pending) && void 0 !== yF ? yF : null === (VF = QF.find((FF => FF[6]))) || void 0 === VF ? void 0 : VF[0]) && void 0 !== LF ? LF : null,
        JL = null !== (AF = null === (JF = QF.find((FF => FF[0] === CL))) || void 0 === JF ? void 0 : JF[1]) && void 0 !== AF ? AF : null;
      return iF ? null : jF.hidden ? (0, zF.jsx)(pF.f, {
        children: (0, zF.jsxs)(CF.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, gF.f)((() => {
            XF.setHidden(!1)
          }), "pointerup"),
          children: [(0, zF.jsx)("span", {
            className: "MapVoteChipLabel",
            children: WF("clientGameLobby:mapVote")
          }), (0, zF.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== JL && void 0 !== JL ? JL : WF("clientGameLobby:notVoted")
          }), !TF && (0, zF.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [WF("clientGameLobby:voteInShop"), (0, zF.jsx)(GF.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, zF.jsx)(uF.b, {
            name: "angle-up"
          })]
        })
      }) : (0, zF.jsx)("div", {
        className: UF()("MapVoteOverlay", {
          Touch: TF
        }),
        style: null === EL ? void 0 : {
          top: EL.top,
          height: EL.bottom - EL.top
        },
        children: (0, zF.jsxs)(CF.d, {
          level: 3,
          surface: "hud",
          ref: OF,
          className: UF()("MapVoteStrip", nF, {
            Touch: TF
          }),
          children: [(0, zF.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, zF.jsx)("span", {
              className: "MapVoteTitle",
              children: WF("clientGameLobby:voteTitle")
            }), (0, zF.jsx)("span", {
              className: "MapVoteHint",
              children: WF("clientGameLobby:voteHint")
            }), hF && (0, zF.jsx)(HF.b, {
              title: WF("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, rF.e)("voteStrip")
              }
            }), uL && (0, zF.jsx)(YF, {
              adding: ZL.adding,
              price: pL,
              onOpen: () => {
                ZL.adding || ZL.pressAdd()
              }
            }), (0, zF.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, gF.f)((() => {
                XF.setHidden(!0)
              }), "pointerup"),
              children: [WF("clientGameLobby:hide"), (0, zF.jsx)(uF.b, {
                name: "angle-down"
              })]
            })]
          }), KF && (0, zF.jsx)("div", {
            className: "MapVoteHyperLine",
            children: WF("hyperMapVote:yourVoteCounts")
          }), ZL.pickerOpen && null !== ZL.maps && (0, zF.jsx)(xF, {
            maps: ZL.maps,
            imageDir: kF,
            onPick: ZL.buy,
            onBack: ZL.pressBack
          }), (0, zF.jsx)("div", {
            className: "MapVoteCards",
            hidden: ZL.pickerOpen,
            style: {
              "--map-cards": QF.length
            },
            children: QF.map(((FF, LF) => (0, zF.jsx)(VL, {
              map: FF,
              chance: (0, ZF.r)(QF, LF),
              mine: CL === FF[0],
              onVote: FF => {
                XF.vote(FF), yL()
              },
              showHeads: !TF,
              imageDir: kF,
              mutationLabel: PF(FF[3]),
              addShown: UL
            }, FF[0])))
          })]
        })
      })
    }

    function VL(FF) {
      let {
        map: LF,
        chance: yF,
        mine: VF,
        onVote: ZF,
        showHeads: pF,
        imageDir: HF,
        mutationLabel: NF,
        addShown: rF
      } = FF;
      const {
        t: JF
      } = (0, qF.H)(), [GF, eF, bF, , vF, , , QF, MF, wF] = LF, [aF, RF] = (0, EF.useState)(!1);
      return (0, zF.jsxs)(CF.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: UF()("MapVoteCard", {
          Mine: VF
        }),
        "aria-pressed": VF,
        ...(0, gF.f)((() => {
          VF || ZF(GF)
        }), "pointerup"),
        children: [(0, zF.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== MF && (0, zF.jsx)(AF.c, {
            game: {
              schematicId: MF
            }
          }), null === MF && !aF && (0, zF.jsx)("img", {
            alt: "",
            src: `/textures/games/${HF}/${bF}`,
            onError: () => {
              RF(!0)
            }
          }), vF && (0, zF.jsx)("span", {
            className: "MapVoteCardNew",
            children: JF("clientGameLobby:new")
          }), wF && rF && (0, zF.jsx)(iF, {
            addedBy: wF
          }), null !== NF && (0, zF.jsx)("span", {
            className: "MapVoteCardMutation",
            children: NF
          }), !VF && (0, zF.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: JF("clientGameLobby:vote")
          }), VF && (0, zF.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, zF.jsx)(uF.b, {
              name: "check"
            })
          })]
        }), (0, zF.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, zF.jsx)("span", {
            className: "MapVoteCardName",
            children: eF
          }), (0, zF.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [QF.length, (0, zF.jsx)(uF.b, {
              name: "user"
            })]
          })]
        }), (0, zF.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, zF.jsx)("i", {
            style: {
              width: `${yF}%`
            }
          })
        }), (0, zF.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [pF && (0, zF.jsx)(UL, {
            voters: QF
          }), (0, zF.jsx)("span", {
            className: "MapVoteCardChance",
            children: JF("clientGameLobby:chance", {
              percent: yF
            })
          })]
        })]
      })
    }

    function UL(FF) {
      let {
        voters: LF
      } = FF;
      const yF = (0, RF.i)("players");
      return (0, zF.jsx)("span", {
        className: "MapVoteCardHeads",
        children: LF.slice(0, LL).map((FF => {
          var LF;
          const EF = null === (LF = yF.byId[FF]) || void 0 === LF ? void 0 : LF.cosmetics;
          return EF && (0, zF.jsx)(JF.b, {
            cosmetics: EF
          }, FF)
        }))
      })
    }
  },
  65399: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      d: () => bF
    });
    var EF = yF(70),
      VF = yF(4380),
      UF = yF(2801),
      ZF = yF(6391),
      pF = yF(1368),
      uF = yF(22);
    const HF = "lobbyStatusMoved",
      NF = 4,
      rF = 1e3,
      AF = [".LobbyStatus"],
      CF = [...AF, ".ChatIconWrapper", ".ChatInputWrapper"],
      JF = [...CF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      GF = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      eF = [...GF, ".HotBarContainer.Touch .TouchInventoryKey"];

    function bF(FF, LF) {
      const [yF, bF] = (0, EF.useState)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const yF = () => {
          const yF = FF.getBoundingClientRect(),
            EF = FF => [...document.querySelectorAll(FF.join(","))].flatMap((FF => {
              const LF = FF.getBoundingClientRect(),
                EF = (LF.left + LF.right) / 2,
                VF = (0, UF.d)(FF) && !FF.closest(".HudPreviewStage");
              return LF.width > 0 && LF.height > 0 && EF > yF.left && EF < yF.right && VF ? [LF] : []
            })),
            VF = LF && matchMedia("(orientation: portrait)").matches,
            ZF = LF && ((0, pF.u)(window.innerWidth, window.innerHeight) || matchMedia(pF.e).matches);
          let uF = VF ? CF : AF;
          ZF && (uF = JF);
          let HF = 0;
          for (const FF of EF(uF)) HF = Math.max(HF, FF.bottom);
          let rF = VF && !ZF ? window.innerHeight / 2 : window.innerHeight;
          for (const FF of EF(ZF ? GF : eF)) rF = Math.min(rF, FF.top);
          const vF = {
            top: HF + NF,
            bottom: Math.max(HF + NF, rF - NF)
          };
          bF((FF => (null === FF || void 0 === FF ? void 0 : FF.top) === vF.top && FF.bottom === vF.bottom ? FF : vF))
        };
        let EF = 0;
        const vF = () => {
          cancelAnimationFrame(EF), EF = requestAnimationFrame(yF)
        };
        yF();
        const QF = setInterval(yF, rF);
        window.addEventListener("resize", vF);
        const MF = [(0, uF.l)(VF.f, vF), (0, uF.l)(ZF.c, vF), (0, uF.l)(HF, vF)];
        return () => {
          clearInterval(QF), cancelAnimationFrame(EF), window.removeEventListener("resize", vF);
          for (const FF of MF) FF()
        }
      }), [FF, LF]), yF
    }
  },
  65350: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      c: () => GF,
      d: () => JF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1546),
      pF = yF(1936),
      uF = yF(6983),
      HF = yF(7897),
      NF = yF(4263),
      rF = yF(65356),
      AF = yF(1343);

    function CF(FF) {
      let {
        titleId: LF,
        title: yF,
        meta: EF,
        leading: HF,
        className: rF,
        children: CF,
        footer: JF
      } = FF;
      return (0, AF.jsx)(uF.c, {
        close: NF.m,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, AF.jsxs)(ZF.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: VF()("MatchBoard", rF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": LF,
          children: [(0, AF.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [HF, (0, AF.jsxs)("h2", {
              id: LF,
              className: "SmallTextBold",
              children: [(0, AF.jsx)(UF.b, {
                name: "list"
              }), yF]
            }), (0, AF.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: EF
            }), (0, AF.jsx)(pF.h, {
              className: "MatchBoardClose",
              onClick: NF.m
            })]
          }), (0, AF.jsx)("div", {
            className: "MatchBoardColumns",
            children: CF
          }), JF && (0, AF.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: JF
          })]
        })
      })
    }

    function JF(FF) {
      let {
        columns: LF,
        teamStyle: yF,
        rows: EF,
        getRowKey: UF,
        renderRow: pF,
        className: uF,
        card: NF = !1
      } = FF;
      const rF = (0, AF.jsx)(HF.d, {
        className: VF()("MatchBoardTable", {
          Team: void 0 !== yF
        }),
        columns: LF,
        rows: EF,
        getRowKey: UF,
        renderRow: pF
      });
      return NF ? (0, AF.jsx)(ZF.d, {
        level: 2,
        surface: "content",
        className: VF()("MatchBoardColumn", uF),
        style: yF,
        children: rF
      }) : (0, AF.jsx)("div", {
        className: VF()("MatchBoardColumn", uF),
        style: yF,
        children: rF
      })
    }

    function GF(FF) {
      let {
        playerId: LF,
        name: yF,
        mine: EF,
        dead: UF,
        values: ZF,
        lead: pF,
        note: uF,
        style: HF
      } = FF;
      return (0, AF.jsxs)("tr", {
        className: VF()({
          Mine: EF,
          Dead: UF
        }),
        style: HF,
        children: [(0, AF.jsx)("td", {
          children: (0, AF.jsxs)("span", {
            className: "MatchBoardName",
            children: [pF, (0, AF.jsx)(rF.c, {
              playerId: LF
            }), (0, AF.jsx)("span", {
              className: "MatchBoardNameText",
              children: yF
            }), uF && (0, AF.jsx)("small", {
              className: "MatchBoardNote",
              children: uF
            })]
          })
        }), ZF.map(((FF, LF) => (0, AF.jsx)("td", {
          children: FF
        }, LF)))]
      })
    }
  },
  65434: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1343);
    const pF = 19,
      uF = 2 * Math.PI * pF;

    function HF(FF) {
      let {
        secondsLeft: LF,
        totalSeconds: yF,
        done: EF,
        className: HF
      } = FF;
      const NF = yF > 0 ? Math.min(1, LF / yF) : 0;
      return (0, ZF.jsxs)("div", {
        className: VF()("MatchCountdownRing", HF),
        children: [(0, ZF.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, ZF.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: pF
          }), (0, ZF.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: pF,
            strokeDasharray: uF,
            strokeDashoffset: uF * (1 - (EF ? 0 : NF))
          })]
        }), (0, ZF.jsxs)("b", {
          className: "FullyFancyText",
          children: [EF && (0, ZF.jsx)(UF.b, {
            name: "check"
          }), !EF && LF]
        })]
      })
    }
  },
  65428: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF
    });
    var EF = yF(1824),
      VF = yF(1546),
      UF = yF(65434),
      ZF = yF(65356),
      pF = yF(1343);

    function uF(FF) {
      let {
        killerId: LF,
        eyebrow: yF,
        title: uF,
        detail: HF,
        state: NF
      } = FF;
      return (0, pF.jsxs)(VF.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== LF && (0, pF.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, pF.jsx)(ZF.c, {
            playerId: LF
          })
        }), null === LF && (0, pF.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, pF.jsx)(EF.b, {
            name: "skull"
          })
        }), (0, pF.jsxs)("div", {
          className: "MatchDeathWho",
          children: [yF && (0, pF.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: yF
          }), (0, pF.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: uF
          }), HF && (0, pF.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: HF
          })]
        }), (0, pF.jsx)(UF.b, {
          secondsLeft: NF.secondsLeft,
          totalSeconds: NF.totalSeconds,
          done: NF.alive || NF.secondsLeft <= 0
        })]
      })
    }
  },
  65356: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      g: () => eF,
      i: () => GF,
      l: () => CF,
      p: () => JF,
      q: () => rF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(2687),
      pF = yF(4166),
      uF = yF(1546),
      HF = yF(1527),
      NF = yF(1343);

    function rF() {
      const FF = (0, ZF.i)("hiddenPlayerNames");
      return (0, EF.useCallback)((LF => "" === LF ? "" : (0, HF.g)(LF, FF)), [FF])
    }

    function AF(FF) {
      var LF;
      let {
        playerId: yF
      } = FF;
      const EF = null === (LF = (0, ZF.i)("players").byId[yF]) || void 0 === LF ? void 0 : LF.cosmetics;
      return (0, NF.jsx)(pF.b, {
        cosmetics: null !== EF && void 0 !== EF ? EF : {}
      })
    }

    function CF() {
      return (0, ZF.f)("players", (FF => FF.localId))
    }

    function JF() {
      return (0, ZF.f)("connectedGame", (FF => FF.replay))
    }

    function GF(FF) {
      let {
        icon: LF,
        value: yF,
        label: EF,
        gold: VF = !1,
        surface: ZF
      } = FF;
      return (0, NF.jsxs)(uF.d, {
        level: 2,
        surface: ZF,
        className: "MatchStat",
        children: [(0, NF.jsxs)("b", {
          className: UF()("FullyFancyText", {
            Gold: VF
          }),
          children: [LF, yF]
        }), (0, NF.jsx)("span", {
          className: "SmallTextBold",
          children: EF
        })]
      })
    }

    function eF(FF) {
      let {
        children: LF
      } = FF;
      return (0, NF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: LF
      })
    }
  },
  65426: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF
    });
    var EF = yF(70),
      VF = yF(4263);

    function UF(FF) {
      (0, EF.useEffect)((() => {
        if (!FF) return;
        const LF = (0, VF.F)(VF.C);
        return () => {
          LF(), (0, VF.k)()
        }
      }), [FF])
    }
  },
  65423: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      f: () => ZF
    });
    var EF = yF(70);
    const VF = 3e3;

    function UF(FF, LF) {
      return FF >= LF - VF
    }

    function ZF(FF, LF) {
      var yF;
      const VF = (0, EF.useRef)(performance.now()),
        ZF = (0, EF.useRef)(LF);
      !LF && ZF.current && (VF.current = performance.now()), ZF.current = LF;
      const pF = (0, EF.useRef)(null);
      return FF && UF(FF.at, VF.current) && (pF.current = {
        diedAt: VF.current,
        wire: FF.wire
      }), (null === (yF = pF.current) || void 0 === yF ? void 0 : yF.diedAt) === VF.current ? pF.current.wire : null
    }
  },
  65404: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF
    });
    var EF = yF(65390);
    const VF = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function UF(FF, LF) {
      (0, EF.d)(null === LF ? null : FF, LF, VF)
    }
  },
  65390: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(13025),
      UF = yF(22),
      ZF = yF(2378);

    function pF(FF, LF, yF, pF) {
      const uF = (0, EF.useRef)(pF);
      uF.current = pF, (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const {
          offsetVar: LF,
          gapRem: EF,
          find: pF,
          watch: HF
        } = yF, NF = FF => {
          const yF = null === FF ? "" : `${FF}px`;
          document.body.style.getPropertyValue(LF) !== yF && (document.body.style.setProperty(LF, yF), UF.j.Hr(VF.g))
        }, rF = new ResizeObserver((() => {
          CF()
        }));
        rF.observe(FF);
        let AF = [];
        const CF = () => {
          var LF;
          (() => {
            const FF = [VF.j, ...void 0 === HF ? [] : [HF]].map((FF => document.querySelector(FF))).filter((FF => null !== FF));
            AF = (0, VF.G)(rF, AF, FF)
          })();
          const yF = FF.getBoundingClientRect(),
            UF = pF(yF);
          if (null === (LF = uF.current) || void 0 === LF || LF.call(uF, UF ? {
              part: UF,
              rect: yF
            } : null), !UF) return void NF(null);
          const CF = EF * (0, ZF.getRemInPx)(),
            JF = UF.getBoundingClientRect().top - parseFloat(getComputedStyle(UF).marginTop);
          NF(Math.max(Math.ceil(CF), Math.ceil(yF.bottom + VF.s - JF)))
        };
        CF(), window.addEventListener("resize", CF);
        const JF = setInterval(CF, VF.d);
        return () => {
          var FF;
          clearInterval(JF), rF.disconnect(), window.removeEventListener("resize", CF), NF(null), null === (FF = uF.current) || void 0 === FF || FF.call(uF, null)
        }
      }), [FF, LF, yF])
    }
  },
  65417: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF) {
      const [LF, yF] = (0, EF.useReducer)((FF => FF + 1), 0);
      (0, EF.useEffect)((() => {
        const LF = FF - performance.now();
        if (0 === FF || LF <= 0) return;
        const EF = window.setTimeout(yF, Math.ceil(LF));
        return () => {
          window.clearTimeout(EF)
        }
      }), [FF, LF])
    }
  },
  65388: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(13025),
      VF = yF(65390);
    const UF = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: FF => {
        const LF = document.querySelector(EF.k);
        return LF && (0, EF.J)(LF, FF) ? LF : null
      },
      watch: EF.k
    };

    function ZF(FF, LF, yF) {
      (0, VF.d)(FF, LF, UF, yF && (FF => {
        yF(null !== FF && (0, EF.K)(FF.part, FF.rect))
      }))
    }
  },
  65345: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      h: () => UF,
      l: () => ZF,
      n: () => EF,
      r: () => VF
    });
    const EF = "lobbyMapVote";

    function VF(FF, LF) {
      const yF = FF.reduce(((FF, LF) => FF + LF[5]), 0);
      return 0 === yF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[LF][5] / yF * 100)
    }
    const UF = "lobbyMapAdd",
      ZF = "lobbyMapAddShown",
      pF = "addMapToVote"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);