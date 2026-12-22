export const id = 287;
export const ids = [287];
export const modules = {
  39203: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1533),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1887),
      SI = eI(1880),
      fI = eI(2734),
      GI = eI(2492),
      uI = eI(1336);

    function yI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function TI(II) {
      var LI, eI;
      let {
        title: XI,
        buttonText: TI,
        onClick: HI,
        analyticsClick: vI,
        touchPressOn: cI,
        compact: JI = !1
      } = II;
      return (0, uI.jsxs)(AI.b, {
        level: 2,
        className: aI()("ShopHyperOffer", {
          Compact: JI
        }),
        "data-pad-focusable": !0,
        ...(0, KI.getAnalyticsClickAttributes)(vI),
        ...cI ? (0, SI.c)(HI, cI) : {
          onClick: HI
        },
        children: [(0, uI.jsx)(fI.b, {
          className: "ShopHyperOfferLogo"
        }), (0, uI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, uI.jsx)(GI.b, {
            text: null !== (LI = yI(XI)) && void 0 !== LI ? LI : ""
          })
        }), !JI && void 0 !== TI && (0, uI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, uI.jsx)(GI.b, {
            text: null !== (eI = yI(TI)) && void 0 !== eI ? eI : ""
          })
        })]
      })
    }
  },
  65460: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = 1e3;

    function XI(II, LI) {
      const eI = performance.now() + II;
      return 0 !== LI && Math.abs(eI - LI) < AI ? LI : eI
    }
  },
  65455: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      f: () => KI
    });
    var AI = eI(29),
      XI = eI(1786);
    class aI {
      constructor(II, LI) {
        this.sliceEvent = II, this.slices = LI, this.seq = 0
      }
      get(II) {
        return this.slices[II]
      }
      set(II, LI) {
        this.slices[II] = LI, AI.i.zy(this.sliceEvent(II), LI, !0)
      }
      entry(II) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: II
        }
      }
    }

    function KI(II, LI) {
      return (0, XI.d)(II.sliceEvent(LI), (() => II.get(LI)))
    }
  },
  65514: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(42380),
      KI = eI(1336);

    function SI(II) {
      let {
        place: LI,
        hidden: eI = !1,
        children: AI
      } = II;
      return "OverHotbar" !== LI ? (0, KI.jsx)("div", {
        className: XI()("ClientGameCentreSlot", LI, {
          Hidden: eI
        }),
        children: AI
      }) : (0, KI.jsx)(aI.h, {
        children: (0, KI.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, KI.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: AI
          })
        })
      })
    }
  },
  65467: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(2593),
      XI = eI(65453),
      aI = eI(1336);

    function KI(II) {
      let {
        status: LI,
        cards: eI
      } = II;
      const KI = (0, AI.m)("localPlayerAlive");
      return (0, XI.p)() ? null : (0, aI.jsxs)(aI.Fragment, {
        children: [LI, KI && eI]
      })
    }
  },
  65474: (II, LI, eI) => {
    eI.d(LI, {
      e: () => dI,
      f: () => wI,
      g: () => pI,
      h: () => CI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1771),
      SI = eI(1533),
      fI = eI(12858),
      GI = eI(1360),
      uI = eI(42394),
      yI = eI(1114),
      TI = eI(26),
      HI = eI(1438),
      vI = eI(29),
      cI = eI(65479),
      JI = eI(65491),
      BI = eI(1336);
    const hI = 10;

    function pI(II) {
      let {
        waiting: LI,
        waitingFor: eI,
        startsAt: XI,
        lead: aI,
        children: KI
      } = II;
      const [uI, HI] = (0, AI.useState)(null), [hI, pI] = (0, AI.useState)(null), {
        isTouchScreen: dI
      } = (0, TI.n)(["isTouchScreen"]), CI = (0, yI.m)(GI.q) && dI, {
        top: wI,
        belowToasts: mI
      } = (0, fI.G)(uI, hI, !1, CI);
      (0, cI.b)(CI ? null : uI, wI);
      const UI = null === mI ? wI : Math.max(null !== wI && void 0 !== wI ? wI : 0, mI);
      return (0, AI.useLayoutEffect)((() => {
        vI.i.zy(JI.b)
      }), [UI]), (0, BI.jsx)("div", {
        ref: pI,
        className: "LobbyStatusContainer",
        style: null === UI ? void 0 : {
          top: UI
        },
        children: (0, BI.jsxs)("div", {
          ref: HI,
          className: "LobbyStatus",
          children: [(0, BI.jsx)(zI, {
            waiting: LI,
            waitingFor: eI,
            startsAt: XI,
            lead: aI
          }), void 0 !== KI && (0, BI.jsx)(SI.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: KI
          })]
        })
      })
    }

    function zI(II) {
      let {
        waiting: LI,
        waitingFor: eI,
        startsAt: AI,
        lead: XI
      } = II;
      const {
        t: KI
      } = (0, HI.C)(), fI = (0, uI.i)(LI ? 0 : AI);
      return (0, BI.jsxs)(SI.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== XI && (0, BI.jsx)("span", {
          className: "LobbyCountdownLead",
          children: XI
        }), LI && (0, BI.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === eI ? KI("clientGameLobby:waiting") : KI(1 === eI ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: eI
          })
        }), !LI && (0, BI.jsxs)(BI.Fragment, {
          children: [(0, BI.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: KI("clientGameLobby:startingIn")
          }), (0, BI.jsx)("span", {
            className: aI()("LobbyCountdownTime", {
              Soon: fI < hI
            }),
            children: (0, uI.c)(fI)
          })]
        })]
      })
    }

    function dI(II) {
      let {
        count: LI,
        cap: eI,
        mine: AI,
        style: XI,
        label: KI,
        className: SI,
        title: fI
      } = II;
      const {
        t: GI
      } = (0, HI.C)();
      return (0, BI.jsxs)("span", {
        className: aI()("LobbyPad", SI, {
          Mine: AI,
          Full: LI >= eI
        }),
        style: XI,
        title: fI,
        children: [KI, (0, BI.jsx)("span", {
          className: "LobbyPadCount",
          children: GI("clientGameLobby:teamCount", {
            count: LI,
            cap: eI
          })
        })]
      })
    }

    function CI(II) {
      let {
        onPad: LI
      } = II;
      const {
        t: eI
      } = (0, HI.C)(), {
        isTouchScreen: AI
      } = (0, TI.n)(["isTouchScreen"]);
      return (0, BI.jsx)("span", {
        className: "LobbyTeamHint",
        children: eI(AI ? "clientGameLobby:teamHintTouch" : LI ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wI(II) {
      let {
        count: LI,
        max: eI
      } = II;
      const {
        t: AI
      } = (0, HI.C)();
      return (0, BI.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, BI.jsx)(KI.d, {
          name: "user-group"
        }), AI("clientGameLobby:players", {
          count: LI,
          max: eI
        })]
      })
    }
  },
  65430: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      f: () => fI
    });
    var AI = eI(65437),
      XI = eI(45216),
      aI = eI(29);
    const KI = "clientGame:mapVote";
    class SI {
      constructor(II, LI) {
        this.zy = II, this.api = LI, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: II
          }), this.flush()
        }, this.addMap = (II, LI) => {
          this.api.sendMessageToServer(AI.f, {
            lobbyMapKey: II,
            shownPrice: LI
          })
        }, this.showAddMap = II => {
          this.api.sendMessageToServer(AI.h, {
            shown: II
          })
        }, this.setHidden = II => {
          this.set({
            ...this.view,
            hidden: II
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(II) {
        const LI = II.map((II => II[0])).join("\n");
        if (LI !== this.cardsKey) return this.cardsKey = LI, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const eI = this.view.pending;
        if (null === eI) return;
        const AI = II.find((II => II[0] === eI));
        (!AI || AI[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const II = this.view.pending;
        this.unsent && null !== II && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(AI.k, {
          lobbyMapKey: II
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== II || this.set({
            ...this.view,
            pending: null
          })
        }), XI.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(II) {
        this.view = II, this.zy(II)
      }
    }

    function fI(II) {
      return new SI((II => {
        aI.i.zy(KI, II, !0)
      }), II)
    }
  },
  65500: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AL
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(65437),
      SI = eI(42380),
      fI = eI(1771),
      GI = eI(39203),
      uI = eI(2620),
      yI = eI(2606),
      TI = eI(7784),
      HI = eI(1533),
      vI = eI(4081),
      cI = eI(2494),
      JI = eI(6826),
      BI = eI(5250),
      hI = eI(1840),
      pI = eI(1565),
      zI = eI(1576),
      dI = eI(26),
      CI = eI(1315),
      wI = eI(2593),
      mI = eI(1438),
      UI = eI(1880),
      sI = eI(65430),
      WI = eI(1698),
      FI = eI(162);
    const lI = {
      [KI.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: WI.K
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function nI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lI;
      return null !== (LI = (0, FI.b)(eI, II)) && void 0 !== LI ? LI : null
    }
    var DI = eI(45216),
      OI = eI(2183),
      MI = eI(4622);
    var NI = eI(4089),
      ZI = eI(2532),
      jI = eI(1665),
      QI = eI(1509),
      iI = eI(4558),
      VI = eI(1336);
    const EI = 1e4,
      xI = 6e4;
    let YI = null;

    function rI() {
      var II, LI;
      return null !== (II = null === (LI = nI(KI.c)) || void 0 === LI ? void 0 : LI.price) && void 0 !== II ? II : null
    }

    function RI(II, LI, eI, XI) {
      const {
        t: aI
      } = (0, mI.C)(), [SI, fI] = (0, AI.useState)(!1), [GI, uI] = (0, AI.useState)(!1), yI = XI && "open" === (null === II || void 0 === II ? void 0 : II[0]) ? II[1] : null, TI = XI && "pending" === (null === II || void 0 === II ? void 0 : II[0]);
      (0, AI.useEffect)((() => {
        if (!XI) return;
        LI.showAddMap(!0);
        const II = setInterval((() => {
          LI.showAddMap(!0)
        }), EI);
        return () => {
          clearInterval(II), LI.showAddMap(!1)
        }
      }), [XI, LI]), (0, AI.useEffect)((() => {
        if (!GI) return;
        const II = setTimeout((() => {
          uI(!1)
        }), DI.b);
        return () => {
          clearTimeout(II)
        }
      }), [GI, II]);
      const HI = TI || void 0 !== II && null !== II && "open" !== II[0];
      (0, AI.useEffect)((() => {
        HI && GI && uI(!1)
      }), [HI, GI]), (0, AI.useEffect)((() => {
        null === yI && fI(!1)
      }), [yI]);
      return {
        maps: yI,
        adding: TI || GI,
        pickerOpen: SI && null !== yI,
        pressAdd: () => {
          (0, OI.f)({
            id: "map_vote.add_map"
          }), fI(!0)
        },
        pressBack: () => {
          (0, OI.f)({
            id: "map_vote.add_map_back"
          }), fI(!1)
        },
        buy: II => {
          const [AI, XI, SI] = II;
          (0, OI.f)({
            id: "map_vote.add_map_pick",
            value: AI
          });
          const GI = function() {
            var II, LI;
            const eI = null !== (II = null === (LI = iI.premiumCurrencyWalletStore.getState().data) || void 0 === LI ? void 0 : LI.balance) && void 0 !== II ? II : null,
              AI = rI();
            if (null === eI || null === AI) return null;
            return eI < AI ? "short" : "decline"
          }();
          (async function(II, LI, eI) {
            const AI = nI(II);
            return null === AI ? null : await (0, MI.i)(LI, eI, AI.price, `inGameItem:${II}`) ? AI.price : null
          })(KI.c, aI("mapPick:confirmTitle", {
            map: XI
          }), (0, VI.jsx)(qI, {
            name: XI,
            src: `/textures/games/${eI}/${SI}`
          })).then((II => {
            (0, OI.f)({
              id: "map_vote.add_map_confirm",
              value: null !== II ? "buy" : null !== GI && void 0 !== GI ? GI : "unknown"
            }), null !== II && (fI(!1), uI(!0), LI.addMap(AI, II))
          }))
        }
      }
    }

    function qI(II) {
      let {
        name: LI,
        src: eI
      } = II;
      const {
        t: AI
      } = (0, mI.C)();
      return (0, VI.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, VI.jsx)("img", {
          alt: "",
          src: eI
        }), (0, VI.jsx)("div", {
          className: "MapAddConfirmName",
          children: LI
        }), (0, VI.jsx)("div", {
          className: "MapAddConfirmText",
          children: AI("mapPick:confirmText")
        })]
      })
    }

    function tI(II) {
      let {
        price: LI
      } = II;
      return (0, VI.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, VI.jsx)(NI.l, {}), LI]
      })
    }

    function gI(II) {
      let {
        adding: LI,
        price: eI,
        onOpen: AI
      } = II;
      const {
        t: XI
      } = (0, mI.C)();
      return (0, VI.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: LI,
        ...(0, UI.c)(AI, "pointerup"),
        children: [(0, VI.jsx)(fI.d, {
          name: "plus"
        }), XI(LI ? "mapPick:adding" : "mapPick:addMapShort"), !LI && (0, VI.jsx)(tI, {
          price: eI
        })]
      })
    }

    function PI(II) {
      let {
        maps: LI,
        imageDir: eI,
        onPick: AI,
        onBack: XI
      } = II;
      const {
        t: aI
      } = (0, mI.C)();
      return (0, VI.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, VI.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, VI.jsx)("span", {
            className: "MapVoteTitle",
            children: aI("mapPick:pickTitle")
          }), (0, VI.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, UI.c)(XI, "pointerup"),
            children: [(0, VI.jsx)(fI.d, {
              name: "arrow-left"
            }), aI("mapPick:back")]
          })]
        }), (0, VI.jsx)("div", {
          className: "MapAddPickerMaps",
          children: LI.map((II => {
            const [LI, XI, aI] = II;
            return (0, VI.jsx)(bI, {
              name: XI,
              src: `/textures/games/${eI}/${aI}`,
              onPick: () => {
                AI(II)
              }
            }, LI)
          }))
        })]
      })
    }

    function bI(II) {
      let {
        name: LI,
        src: eI,
        onPick: XI
      } = II;
      const [aI, KI] = (0, AI.useState)(!1);
      return (0, VI.jsxs)(HI.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, UI.c)(XI, "pointerup"),
        children: [(0, VI.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !aI && (0, VI.jsx)("img", {
            alt: "",
            src: eI,
            onError: () => {
              KI(!0)
            }
          })
        }), (0, VI.jsx)("span", {
          className: "MapAddPickerMapName",
          children: LI
        })]
      })
    }

    function kI(II) {
      var LI;
      let {
        addedBy: eI
      } = II;
      const {
        t: AI
      } = (0, mI.C)(), XI = null === (LI = (0, wI.m)("players").byId[eI]) || void 0 === LI ? void 0 : LI.name, aI = XI ? AI("mapPick:addedBy", {
        player: (0, QI.e)(XI, ZI.gameBridge.latest("hiddenPlayerNames"))
      }) : AI("mapPick:addedTag");
      return (0, VI.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, VI.jsx)(fI.d, {
          name: "plus"
        }), (0, VI.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: aI
        })]
      })
    }
    var oI = eI(65491);
    const IL = "mapVoteStrip",
      LL = 8;

    function eL() {
      const II = (0, pI.s)();
      return 1 === II.length && II[0] === IL && ((0, pI.v)(IL), !0)
    }

    function AL(II) {
      var LI, eI, XI, TI, vI;
      let {
        maps: pI,
        myVoteWeight: wI,
        votes: FI,
        imageDir: lI,
        mutationLabel: nI,
        className: DI,
        mapAdd: MI
      } = II;
      const {
        t: NI
      } = (0, mI.C)(), ZI = wI > 1, QI = (0, uI.d)(), iI = !ZI && QI, [EI, qI] = (0, AI.useState)(null), tI = (0, hI.m)(sI.c, FI.getView()), {
        isTouchScreen: bI,
        loadingOverlayVisible: kI
      } = (0, dI.n)(["isTouchScreen", "loadingOverlayVisible"]), LL = (0, CI.l)().length > 0, AL = (0, oI.f)(EI, bI), aL = function() {
        const II = !1,
          [LI, eI] = (0, AI.useState)(!0 === YI);
        return (0, AI.useEffect)((() => {
          let II = !0;
          return (0, jI.l)(WI.K, {
            maxAgeMs: xI
          }).catch((() => null)).then((LI => {
            YI = null !== LI && void 0 !== LI ? LI : YI, II && eI(!0 === YI)
          })), () => {
            II = !1
          }
        }), [II]), LI
      }(), KL = RI(MI, FI, lI, aL), SL = rI(), fL = aL && null !== SL && (null !== KL.maps || KL.adding);
      ! function(II) {
        const LI = (0, AI.useRef)(!1);
        (0, AI.useEffect)((() => {
          II && !LI.current && (LI.current = !0, (0, OI.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [II])
      }(fL && !KL.adding && !tI.hidden && !kI && !LL);
      const GL = (0, BI.c)(),
        uL = !bI && !tI.hidden && !LL && !GL;
      (0, JI.d)(!0, uL, IL, !0);
      const yL = uL && !kI;
      (0, AI.useEffect)((() => {
        if (!yL) return;
        const II = II => {
          var LI;
          II.isTrusted && "mouse" === II.pointerType && II.target === (null === (LI = (0, zI.lb)().gameRender()) || void 0 === LI ? void 0 : LI.canvas) && eL() && FI.setHidden(!0)
        };
        return window.addEventListener("pointerdown", II, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [yL, FI]);
      const TL = iI && !kI;
      (0, AI.useEffect)((() => {
        TL && (0, yI.g)()
      }), [TL]);
      const HL = null !== (LI = null !== (eI = tI.pending) && void 0 !== eI ? eI : null === (XI = pI.find((II => II[6]))) || void 0 === XI ? void 0 : XI[0]) && void 0 !== LI ? LI : null,
        vL = null !== (TI = null === (vI = pI.find((II => II[0] === HL))) || void 0 === vI ? void 0 : vI[1]) && void 0 !== TI ? TI : null;
      return kI ? null : tI.hidden ? (0, VI.jsx)(SI.h, {
        children: (0, VI.jsxs)(HI.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, UI.c)((() => {
            FI.setHidden(!1)
          }), "pointerup"),
          children: [(0, VI.jsx)("span", {
            className: "MapVoteChipLabel",
            children: NI("clientGameLobby:mapVote")
          }), (0, VI.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== vL && void 0 !== vL ? vL : NI("clientGameLobby:notVoted")
          }), !bI && (0, VI.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [NI("clientGameLobby:voteInShop"), (0, VI.jsx)(cI.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, VI.jsx)(fI.d, {
            name: "angle-up"
          })]
        })
      }) : (0, VI.jsx)("div", {
        className: aI()("MapVoteOverlay", {
          Touch: bI
        }),
        style: null === AL ? void 0 : {
          top: AL.top,
          height: AL.bottom - AL.top
        },
        children: (0, VI.jsxs)(HI.b, {
          level: 3,
          surface: "hud",
          ref: qI,
          className: aI()("MapVoteStrip", DI, {
            Touch: bI
          }),
          children: [(0, VI.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, VI.jsx)("span", {
              className: "MapVoteTitle",
              children: NI("clientGameLobby:voteTitle")
            }), (0, VI.jsx)("span", {
              className: "MapVoteHint",
              children: NI("clientGameLobby:voteHint")
            }), iI && (0, VI.jsx)(GI.d, {
              title: NI("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, yI.e)("voteStrip")
              }
            }), fL && (0, VI.jsx)(gI, {
              adding: KL.adding,
              price: SL,
              onOpen: () => {
                KL.adding || KL.pressAdd()
              }
            }), (0, VI.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, UI.c)((() => {
                FI.setHidden(!0)
              }), "pointerup"),
              children: [NI("clientGameLobby:hide"), (0, VI.jsx)(fI.d, {
                name: "angle-down"
              })]
            })]
          }), ZI && (0, VI.jsx)("div", {
            className: "MapVoteHyperLine",
            children: NI("hyperMapVote:yourVoteCounts")
          }), KL.pickerOpen && null !== KL.maps && (0, VI.jsx)(PI, {
            maps: KL.maps,
            imageDir: lI,
            onPick: KL.buy,
            onBack: KL.pressBack
          }), (0, VI.jsx)("div", {
            className: "MapVoteCards",
            hidden: KL.pickerOpen,
            style: {
              "--map-cards": pI.length
            },
            children: pI.map(((II, LI) => (0, VI.jsx)(XL, {
              map: II,
              chance: (0, KI.l)(pI, LI),
              mine: HL === II[0],
              onVote: II => {
                FI.vote(II), eL()
              },
              showHeads: !bI,
              imageDir: lI,
              mutationLabel: nI(II[3]),
              addShown: aL
            }, II[0])))
          })]
        })
      })
    }

    function XL(II) {
      let {
        map: LI,
        chance: eI,
        mine: XI,
        onVote: KI,
        showHeads: SI,
        imageDir: GI,
        mutationLabel: uI,
        addShown: yI
      } = II;
      const {
        t: vI
      } = (0, mI.C)(), [cI, JI, BI, , hI, , , pI, zI, dI] = LI, [CI, wI] = (0, AI.useState)(!1);
      return (0, VI.jsxs)(HI.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: aI()("MapVoteCard", {
          Mine: XI
        }),
        "aria-pressed": XI,
        ...(0, UI.c)((() => {
          XI || KI(cI)
        }), "pointerup"),
        children: [(0, VI.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== zI && (0, VI.jsx)(TI.d, {
            game: {
              schematicId: zI
            }
          }), null === zI && !CI && (0, VI.jsx)("img", {
            alt: "",
            src: `/textures/games/${GI}/${BI}`,
            onError: () => {
              wI(!0)
            }
          }), hI && (0, VI.jsx)("span", {
            className: "MapVoteCardNew",
            children: vI("clientGameLobby:new")
          }), dI && yI && (0, VI.jsx)(kI, {
            addedBy: dI
          }), null !== uI && (0, VI.jsx)("span", {
            className: "MapVoteCardMutation",
            children: uI
          }), !XI && (0, VI.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: vI("clientGameLobby:vote")
          }), XI && (0, VI.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, VI.jsx)(fI.d, {
              name: "check"
            })
          })]
        }), (0, VI.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, VI.jsx)("span", {
            className: "MapVoteCardName",
            children: JI
          }), (0, VI.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [pI.length, (0, VI.jsx)(fI.d, {
              name: "user"
            })]
          })]
        }), (0, VI.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, VI.jsx)("i", {
            style: {
              width: `${eI}%`
            }
          })
        }), (0, VI.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [SI && (0, VI.jsx)(aL, {
            voters: pI
          }), (0, VI.jsx)("span", {
            className: "MapVoteCardChance",
            children: vI("clientGameLobby:chance", {
              percent: eI
            })
          })]
        })]
      })
    }

    function aL(II) {
      let {
        voters: LI
      } = II;
      const eI = (0, wI.m)("players");
      return (0, VI.jsx)("span", {
        className: "MapVoteCardHeads",
        children: LI.slice(0, LL).map((II => {
          var LI;
          const AI = null === (LI = eI.byId[II]) || void 0 === LI ? void 0 : LI.cosmetics;
          return AI && (0, VI.jsx)(vI.c, {
            cosmetics: AI
          }, II)
        }))
      })
    }
  },
  65491: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      f: () => BI
    });
    var AI = eI(73),
      XI = eI(4284),
      aI = eI(2726),
      KI = eI(6254),
      SI = eI(1360),
      fI = eI(29);
    const GI = "lobbyStatusMoved",
      uI = 4,
      yI = 1e3,
      TI = [".LobbyStatus"],
      HI = [...TI, ".ChatIconWrapper", ".ChatInputWrapper"],
      vI = [...HI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      cI = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      JI = [...cI, ".HotBarContainer.Touch .TouchInventoryKey"];

    function BI(II, LI) {
      const [eI, BI] = (0, AI.useState)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const eI = () => {
          const eI = II.getBoundingClientRect(),
            AI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
              const LI = II.getBoundingClientRect(),
                AI = (LI.left + LI.right) / 2,
                XI = (0, aI.c)(II) && !II.closest(".HudPreviewStage");
              return LI.width > 0 && LI.height > 0 && AI > eI.left && AI < eI.right && XI ? [LI] : []
            })),
            XI = LI && matchMedia("(orientation: portrait)").matches,
            KI = LI && ((0, SI.q)(window.innerWidth, window.innerHeight) || matchMedia(SI.d).matches);
          let fI = XI ? HI : TI;
          KI && (fI = vI);
          let GI = 0;
          for (const II of AI(fI)) GI = Math.max(GI, II.bottom);
          let yI = XI && !KI ? window.innerHeight / 2 : window.innerHeight;
          for (const II of AI(KI ? cI : JI)) yI = Math.min(yI, II.top);
          const hI = {
            top: GI + uI,
            bottom: Math.max(GI + uI, yI - uI)
          };
          BI((II => (null === II || void 0 === II ? void 0 : II.top) === hI.top && II.bottom === hI.bottom ? II : hI))
        };
        let AI = 0;
        const hI = () => {
          cancelAnimationFrame(AI), AI = requestAnimationFrame(eI)
        };
        eI();
        const pI = setInterval(eI, yI);
        window.addEventListener("resize", hI);
        const zI = [(0, fI.j)(XI.i, hI), (0, fI.j)(KI.b, hI), (0, fI.j)(GI, hI)];
        return () => {
          clearInterval(pI), cancelAnimationFrame(AI), window.removeEventListener("resize", hI);
          for (const II of zI) II()
        }
      }), [II, LI]), eI
    }
  },
  65446: (II, LI, eI) => {
    eI.d(LI, {
      f: () => HI,
      b: () => cI,
      d: () => vI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1533),
      SI = eI(1853),
      fI = eI(6828),
      GI = eI(7793),
      uI = eI(4155),
      yI = eI(65453),
      TI = eI(1336);

    function HI(II) {
      let {
        titleId: LI,
        title: eI,
        meta: AI,
        leading: GI,
        className: yI,
        children: HI,
        footer: vI
      } = II;
      return (0, TI.jsx)(fI.b, {
        close: uI.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, TI.jsxs)(KI.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: XI()("MatchBoard", yI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": LI,
          children: [(0, TI.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [GI, (0, TI.jsxs)("h2", {
              id: LI,
              className: "SmallTextBold",
              children: [(0, TI.jsx)(aI.d, {
                name: "list"
              }), eI]
            }), (0, TI.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: AI
            }), (0, TI.jsx)(SI.i, {
              className: "MatchBoardClose",
              onClick: uI.o
            })]
          }), (0, TI.jsx)("div", {
            className: "MatchBoardColumns",
            children: HI
          }), vI && (0, TI.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: vI
          })]
        })
      })
    }

    function vI(II) {
      let {
        columns: LI,
        teamStyle: eI,
        rows: AI,
        getRowKey: aI,
        renderRow: SI,
        className: fI,
        card: uI = !1
      } = II;
      const yI = (0, TI.jsx)(GI.b, {
        className: XI()("MatchBoardTable", {
          Team: void 0 !== eI
        }),
        columns: LI,
        rows: AI,
        getRowKey: aI,
        renderRow: SI
      });
      return uI ? (0, TI.jsx)(KI.b, {
        level: 2,
        surface: "content",
        className: XI()("MatchBoardColumn", fI),
        style: eI,
        children: yI
      }) : (0, TI.jsx)("div", {
        className: XI()("MatchBoardColumn", fI),
        style: eI,
        children: yI
      })
    }

    function cI(II) {
      let {
        playerId: LI,
        name: eI,
        mine: AI,
        dead: aI,
        values: KI,
        lead: SI,
        note: fI,
        style: GI
      } = II;
      return (0, TI.jsxs)("tr", {
        className: XI()({
          Mine: AI,
          Dead: aI
        }),
        style: GI,
        children: [(0, TI.jsx)("td", {
          children: (0, TI.jsxs)("span", {
            className: "MatchBoardName",
            children: [SI, (0, TI.jsx)(yI.b, {
              playerId: LI
            }), (0, TI.jsx)("span", {
              className: "MatchBoardNameText",
              children: eI
            }), fI && (0, TI.jsx)("small", {
              className: "MatchBoardNote",
              children: fI
            })]
          })
        }), KI.map(((II, LI) => (0, TI.jsx)("td", {
          children: II
        }, LI)))]
      })
    }
  },
  65543: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1336);
    const SI = 19,
      fI = 2 * Math.PI * SI;

    function GI(II) {
      let {
        secondsLeft: LI,
        totalSeconds: eI,
        done: AI,
        className: GI
      } = II;
      const uI = eI > 0 ? Math.min(1, LI / eI) : 0;
      return (0, KI.jsxs)("div", {
        className: XI()("MatchCountdownRing", GI),
        children: [(0, KI.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, KI.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: SI
          }), (0, KI.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: SI,
            strokeDasharray: fI,
            strokeDashoffset: fI * (1 - (AI ? 0 : uI))
          })]
        }), (0, KI.jsxs)("b", {
          className: "FullyFancyText",
          children: [AI && (0, KI.jsx)(aI.d, {
            name: "check"
          }), !AI && LI]
        })]
      })
    }
  },
  65538: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(1771),
      XI = eI(1533),
      aI = eI(65543),
      KI = eI(65453),
      SI = eI(1336);

    function fI(II) {
      let {
        killerId: LI,
        eyebrow: eI,
        title: fI,
        detail: GI,
        state: uI
      } = II;
      return (0, SI.jsxs)(XI.b, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== LI && (0, SI.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, SI.jsx)(KI.b, {
            playerId: LI
          })
        }), null === LI && (0, SI.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, SI.jsx)(AI.d, {
            name: "skull"
          })
        }), (0, SI.jsxs)("div", {
          className: "MatchDeathWho",
          children: [eI && (0, SI.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: eI
          }), (0, SI.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: fI
          }), GI && (0, SI.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: GI
          })]
        }), (0, SI.jsx)(aI.c, {
          secondsLeft: uI.secondsLeft,
          totalSeconds: uI.totalSeconds,
          done: uI.alive || uI.secondsLeft <= 0
        })]
      })
    }
  },
  65453: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      e: () => JI,
      i: () => cI,
      l: () => HI,
      p: () => vI,
      q: () => yI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(2593),
      SI = eI(4081),
      fI = eI(1533),
      GI = eI(1509),
      uI = eI(1336);

    function yI() {
      const II = (0, KI.m)("hiddenPlayerNames");
      return (0, AI.useCallback)((LI => "" === LI ? "" : (0, GI.e)(LI, II)), [II])
    }

    function TI(II) {
      var LI;
      let {
        playerId: eI
      } = II;
      const AI = null === (LI = (0, KI.m)("players").byId[eI]) || void 0 === LI ? void 0 : LI.cosmetics;
      return (0, uI.jsx)(SI.c, {
        cosmetics: null !== AI && void 0 !== AI ? AI : {}
      })
    }

    function HI() {
      return (0, KI.i)("players", (II => II.localId))
    }

    function vI() {
      return (0, KI.i)("connectedGame", (II => II.replay))
    }

    function cI(II) {
      let {
        icon: LI,
        value: eI,
        label: AI,
        gold: XI = !1,
        surface: KI
      } = II;
      return (0, uI.jsxs)(fI.b, {
        level: 2,
        surface: KI,
        className: "MatchStat",
        children: [(0, uI.jsxs)("b", {
          className: aI()("FullyFancyText", {
            Gold: XI
          }),
          children: [LI, eI]
        }), (0, uI.jsx)("span", {
          className: "SmallTextBold",
          children: AI
        })]
      })
    }

    function JI(II) {
      let {
        children: LI
      } = II;
      return (0, uI.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: LI
      })
    }
  },
  65530: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI
    });
    var AI = eI(73),
      XI = eI(4155);

    function aI(II) {
      (0, AI.useEffect)((() => {
        if (!II) return;
        const LI = (0, XI.C)(XI.x);
        return () => {
          LI(), (0, XI.m)()
        }
      }), [II])
    }
  },
  65523: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => KI
    });
    var AI = eI(73);
    const XI = 3e3;

    function aI(II, LI) {
      return II >= LI - XI
    }

    function KI(II, LI) {
      var eI;
      const XI = (0, AI.useRef)(performance.now()),
        KI = (0, AI.useRef)(LI);
      !LI && KI.current && (XI.current = performance.now()), KI.current = LI;
      const SI = (0, AI.useRef)(null);
      return II && aI(II.at, XI.current) && (SI.current = {
        diedAt: XI.current,
        wire: II.wire
      }), (null === (eI = SI.current) || void 0 === eI ? void 0 : eI.diedAt) === XI.current ? SI.current.wire : null
    }
  },
  65509: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    var AI = eI(65482);
    const XI = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function aI(II, LI) {
      (0, AI.b)(null === LI ? null : II, LI, XI)
    }
  },
  65482: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(73),
      XI = eI(12858),
      aI = eI(29),
      KI = eI(2294);

    function SI(II, LI, eI, SI) {
      const fI = (0, AI.useRef)(SI);
      fI.current = SI, (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const {
          offsetVar: LI,
          gapRem: AI,
          find: SI,
          watch: GI
        } = eI, uI = II => {
          const eI = null === II ? "" : `${II}px`;
          document.body.style.getPropertyValue(LI) !== eI && (document.body.style.setProperty(LI, eI), aI.i.zy(XI.c))
        }, yI = new ResizeObserver((() => {
          HI()
        }));
        yI.observe(II);
        let TI = [];
        const HI = () => {
          var LI;
          (() => {
            const II = [XI.f, ...void 0 === GI ? [] : [GI]].map((II => document.querySelector(II))).filter((II => null !== II));
            TI = (0, XI.y)(yI, TI, II)
          })();
          const eI = II.getBoundingClientRect(),
            aI = SI(eI);
          if (null === (LI = fI.current) || void 0 === LI || LI.call(fI, aI ? {
              part: aI,
              rect: eI
            } : null), !aI) return void uI(null);
          const HI = AI * (0, KI.getRemInPx)(),
            vI = aI.getBoundingClientRect().top - parseFloat(getComputedStyle(aI).marginTop);
          uI(Math.max(Math.ceil(HI), Math.ceil(eI.bottom + XI.j - vI)))
        };
        HI(), window.addEventListener("resize", HI);
        const vI = setInterval(HI, XI.b);
        return () => {
          var II;
          clearInterval(vI), yI.disconnect(), window.removeEventListener("resize", HI), uI(null), null === (II = fI.current) || void 0 === II || II.call(fI, null)
        }
      }), [II, LI, eI])
    }
  },
  65518: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(73);

    function XI(II) {
      const [LI, eI] = (0, AI.useReducer)((II => II + 1), 0);
      (0, AI.useEffect)((() => {
        const LI = II - performance.now();
        if (0 === II || LI <= 0) return;
        const AI = window.setTimeout(eI, Math.ceil(LI));
        return () => {
          window.clearTimeout(AI)
        }
      }), [II, LI])
    }
  },
  65479: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(12858),
      XI = eI(65482);
    const aI = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: II => {
        const LI = document.querySelector(AI.g);
        return LI && (0, AI.z)(LI, II) ? LI : null
      },
      watch: AI.g
    };

    function KI(II, LI, eI) {
      (0, XI.b)(II, LI, aI, eI && (II => {
        eI(null !== II && (0, AI.B)(II.part, II.rect))
      }))
    }
  },
  65437: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      f: () => aI,
      h: () => KI,
      k: () => AI,
      l: () => XI
    });
    const AI = "lobbyMapVote";

    function XI(II, LI) {
      const eI = II.reduce(((II, LI) => II + LI[5]), 0);
      return 0 === eI ? 0 === II.length ? 0 : Math.round(100 / II.length) : Math.round(II[LI][5] / eI * 100)
    }
    const aI = "lobbyMapAdd",
      KI = "lobbyMapAddShown",
      SI = "addMapToVote"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);