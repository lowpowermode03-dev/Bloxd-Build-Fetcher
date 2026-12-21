export const id = 146;
export const ids = [146];
export const modules = {
  38840: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE
    });
    var uE = XE(1607),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(2018),
      UE = XE(2015),
      DE = XE(2804),
      qE = XE(2599),
      CE = XE(1412);

    function IE(EE) {
      return Array.isArray(EE) ? EE.map((EE => "object" === typeof EE && "style" in EE && EE.style ? {
        ...EE,
        style: {
          ...EE.style,
          colour: void 0,
          color: void 0
        }
      } : EE)) : EE
    }

    function cE(EE) {
      var mE, XE;
      let {
        title: OE,
        buttonText: cE,
        onClick: LE,
        analyticsClick: ME,
        touchPressOn: eE,
        compact: AE = !1
      } = EE;
      return (0, CE.jsxs)(uE.e, {
        level: 2,
        className: pE()("ShopHyperOffer", {
          Compact: AE
        }),
        "data-pad-focusable": !0,
        ...(0, lE.getAnalyticsClickAttributes)(ME),
        ...eE ? (0, UE.c)(LE, eE) : {
          onClick: LE
        },
        children: [(0, CE.jsx)(DE.e, {
          className: "ShopHyperOfferLogo"
        }), (0, CE.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, CE.jsx)(qE.c, {
            text: null !== (mE = IE(OE)) && void 0 !== mE ? mE : ""
          })
        }), !AE && void 0 !== cE && (0, CE.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, CE.jsx)(qE.c, {
            text: null !== (XE = IE(cE)) && void 0 !== XE ? XE : ""
          })
        })]
      })
    }
  },
  7970: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1412);

    function UE(EE) {
      let {
        columns: mE,
        rows: XE,
        getRowKey: OE,
        renderRow: UE,
        className: DE
      } = EE;
      return (0, lE.jsxs)("table", {
        className: pE()("Table", DE),
        children: [(0, lE.jsx)("thead", {
          children: (0, lE.jsx)("tr", {
            children: mE.map((EE => (0, lE.jsx)("th", {
              children: EE.header
            }, EE.key)))
          })
        }), (0, lE.jsx)("tbody", {
          children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
            children: UE(EE, mE)
          }, OE(EE))))
        })]
      })
    }
  },
  41747: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      d: () => pE,
      h: () => cE,
      l: () => UE,
      n: () => DE,
      r: () => LE,
      v: () => qE
    });
    var uE = XE(33),
      OE = XE(1817);
    const pE = "clientGameKillfeedChanged";
    let lE = null;

    function UE() {
      return (0, OE.e)() ? null : lE
    }

    function DE() {
      uE.n.DI(pE)
    }

    function qE(EE) {
      return lE = EE, DE(), () => {
        lE === EE && (lE = null, DE())
      }
    }
    const CE = "clientGameHeldItemLabelChanged";
    let IE = null;

    function cE() {
      return (0, OE.e)() ? null : IE
    }

    function LE(EE) {
      return IE = EE, uE.n.DI(CE), () => {
        IE === EE && (IE = null, uE.n.DI(CE))
      }
    }
  },
  64497: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => lE
    });
    var uE = XE(33),
      OE = XE(1914);
    class pE {
      constructor(EE, mE) {
        this.sliceEvent = EE, this.slices = mE, this.seq = 0
      }
      get(EE) {
        return this.slices[EE]
      }
      set(EE, mE) {
        this.slices[EE] = mE, uE.n.DI(this.sliceEvent(EE), mE, !0)
      }
      entry(EE) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: EE
        }
      }
    }

    function lE(EE, mE) {
      return (0, OE.b)(EE.sliceEvent(mE), (() => EE.get(mE)))
    }
  },
  64539: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(41932),
      lE = XE(1412);

    function UE(EE) {
      let {
        place: mE,
        hidden: XE = !1,
        children: uE
      } = EE;
      return "OverHotbar" !== mE ? (0, lE.jsx)("div", {
        className: OE()("ClientGameCentreSlot", mE, {
          Hidden: XE
        }),
        children: uE
      }) : (0, lE.jsx)(pE.g, {
        children: (0, lE.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, lE.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: uE
          })
        })
      })
    }
  },
  64473: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => DE
    });
    var uE = XE(64475),
      OE = XE(44831),
      pE = XE(33);
    const lE = "clientGame:mapVote";
    class UE {
      constructor(EE, mE) {
        this.DI = EE, this.api = mE, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = EE => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: EE
          }), this.flush()
        }, this.addMap = (EE, mE) => {
          this.api.sendMessageToServer(uE.f, {
            lobbyMapKey: EE,
            shownPrice: mE
          })
        }, this.showAddMap = EE => {
          this.api.sendMessageToServer(uE.j, {
            shown: EE
          })
        }, this.setHidden = EE => {
          this.set({
            ...this.view,
            hidden: EE
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(EE) {
        const mE = EE.map((EE => EE[0])).join("\n");
        if (mE !== this.cardsKey) return this.cardsKey = mE, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const XE = this.view.pending;
        if (null === XE) return;
        const uE = EE.find((EE => EE[0] === XE));
        (!uE || uE[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const EE = this.view.pending;
        this.unsent && null !== EE && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(uE.n, {
          lobbyMapKey: EE
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== EE || this.set({
            ...this.view,
            pending: null
          })
        }), OE.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(EE) {
        this.view = EE, this.DI(EE)
      }
    }

    function DE(EE) {
      return new UE((EE => {
        pE.n.DI(lE, EE, !0)
      }), EE)
    }
  },
  64527: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => um
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(64475),
      UE = XE(41932),
      DE = XE(1897),
      qE = XE(38840),
      CE = XE(2709),
      IE = XE(2694),
      cE = XE(7961),
      LE = XE(1607),
      ME = XE(4206),
      eE = XE(2603),
      AE = XE(7001),
      PE = XE(5356),
      oE = XE(1979),
      JE = XE(1649),
      TE = XE(1661),
      yE = XE(25),
      bE = XE(1394),
      HE = XE(2682),
      hE = XE(1530),
      jE = XE(2015),
      zE = XE(64473),
      QE = XE(1021),
      SE = XE(170);
    const iE = {
      [lE.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: QE.A
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function sE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iE;
      return null !== (mE = (0, SE.e)(XE, EE)) && void 0 !== mE ? mE : null
    }
    var RE = XE(44831),
      BE = XE(2280),
      fE = XE(4714);
    var KE = XE(4216),
      gE = XE(2630),
      WE = XE(1778),
      xE = XE(1593),
      NE = XE(4636),
      FE = XE(1412);
    const wE = 1e4,
      GE = 6e4;
    let vE = null;

    function nE() {
      var EE, mE;
      return null !== (EE = null === (mE = sE(lE.b)) || void 0 === mE ? void 0 : mE.price) && void 0 !== EE ? EE : null
    }

    function VE(EE, mE, XE, OE) {
      const {
        t: pE
      } = (0, hE.F)(), [UE, DE] = (0, uE.useState)(!1), [qE, CE] = (0, uE.useState)(!1), IE = OE && "open" === (null === EE || void 0 === EE ? void 0 : EE[0]) ? EE[1] : null, cE = OE && "pending" === (null === EE || void 0 === EE ? void 0 : EE[0]);
      (0, uE.useEffect)((() => {
        if (!OE) return;
        mE.showAddMap(!0);
        const EE = setInterval((() => {
          mE.showAddMap(!0)
        }), wE);
        return () => {
          clearInterval(EE), mE.showAddMap(!1)
        }
      }), [OE, mE]), (0, uE.useEffect)((() => {
        if (!qE) return;
        const EE = setTimeout((() => {
          CE(!1)
        }), RE.d);
        return () => {
          clearTimeout(EE)
        }
      }), [qE, EE]);
      const LE = cE || void 0 !== EE && null !== EE && "open" !== EE[0];
      (0, uE.useEffect)((() => {
        LE && qE && CE(!1)
      }), [LE, qE]), (0, uE.useEffect)((() => {
        null === IE && DE(!1)
      }), [IE]);
      return {
        maps: IE,
        adding: cE || qE,
        pickerOpen: UE && null !== IE,
        pressAdd: () => {
          (0, BE.g)({
            id: "map_vote.add_map"
          }), DE(!0)
        },
        pressBack: () => {
          (0, BE.g)({
            id: "map_vote.add_map_back"
          }), DE(!1)
        },
        buy: EE => {
          const [uE, OE, UE] = EE;
          (0, BE.g)({
            id: "map_vote.add_map_pick",
            value: uE
          });
          const qE = function() {
            var EE, mE;
            const XE = null !== (EE = null === (mE = NE.premiumCurrencyWalletStore.getState().data) || void 0 === mE ? void 0 : mE.balance) && void 0 !== EE ? EE : null,
              uE = nE();
            if (null === XE || null === uE) return null;
            return XE < uE ? "short" : "decline"
          }();
          (async function(EE, mE, XE) {
            const uE = sE(EE);
            return null === uE ? null : await (0, fE.k)(mE, XE, uE.price, `inGameItem:${EE}`) ? uE.price : null
          })(lE.b, pE("mapPick:confirmTitle", {
            map: OE
          }), (0, FE.jsx)(YE, {
            name: OE,
            src: `/textures/games/${XE}/${UE}`
          })).then((EE => {
            (0, BE.g)({
              id: "map_vote.add_map_confirm",
              value: null !== EE ? "buy" : null !== qE && void 0 !== qE ? qE : "unknown"
            }), null !== EE && (DE(!1), CE(!0), mE.addMap(uE, EE))
          }))
        }
      }
    }

    function YE(EE) {
      let {
        name: mE,
        src: XE
      } = EE;
      const {
        t: uE
      } = (0, hE.F)();
      return (0, FE.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, FE.jsx)("img", {
          alt: "",
          src: XE
        }), (0, FE.jsx)("div", {
          className: "MapAddConfirmName",
          children: mE
        }), (0, FE.jsx)("div", {
          className: "MapAddConfirmText",
          children: uE("mapPick:confirmText")
        })]
      })
    }

    function kE(EE) {
      let {
        price: mE
      } = EE;
      return (0, FE.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, FE.jsx)(KE.g, {}), mE]
      })
    }

    function rE(EE) {
      let {
        adding: mE,
        price: XE,
        onOpen: uE
      } = EE;
      const {
        t: OE
      } = (0, hE.F)();
      return (0, FE.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: mE,
        ...(0, jE.c)(uE, "pointerup"),
        children: [(0, FE.jsx)(DE.d, {
          name: "plus"
        }), OE(mE ? "mapPick:adding" : "mapPick:addMapShort"), !mE && (0, FE.jsx)(kE, {
          price: XE
        })]
      })
    }

    function ZE(EE) {
      let {
        maps: mE,
        imageDir: XE,
        onPick: uE,
        onBack: OE
      } = EE;
      const {
        t: pE
      } = (0, hE.F)();
      return (0, FE.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, FE.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, FE.jsx)("span", {
            className: "MapVoteTitle",
            children: pE("mapPick:pickTitle")
          }), (0, FE.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, jE.c)(OE, "pointerup"),
            children: [(0, FE.jsx)(DE.d, {
              name: "arrow-left"
            }), pE("mapPick:back")]
          })]
        }), (0, FE.jsx)("div", {
          className: "MapAddPickerMaps",
          children: mE.map((EE => {
            const [mE, OE, pE] = EE;
            return (0, FE.jsx)(dE, {
              name: OE,
              src: `/textures/games/${XE}/${pE}`,
              onPick: () => {
                uE(EE)
              }
            }, mE)
          }))
        })]
      })
    }

    function dE(EE) {
      let {
        name: mE,
        src: XE,
        onPick: OE
      } = EE;
      const [pE, lE] = (0, uE.useState)(!1);
      return (0, FE.jsxs)(LE.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, jE.c)(OE, "pointerup"),
        children: [(0, FE.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !pE && (0, FE.jsx)("img", {
            alt: "",
            src: XE,
            onError: () => {
              lE(!0)
            }
          })
        }), (0, FE.jsx)("span", {
          className: "MapAddPickerMapName",
          children: mE
        })]
      })
    }

    function aE(EE) {
      var mE;
      let {
        addedBy: XE
      } = EE;
      const {
        t: uE
      } = (0, hE.F)(), OE = null === (mE = (0, HE.k)("players").byId[XE]) || void 0 === mE ? void 0 : mE.name, pE = OE ? uE("mapPick:addedBy", {
        player: (0, xE.f)(OE, gE.gameBridge.latest("hiddenPlayerNames"))
      }) : uE("mapPick:addedTag");
      return (0, FE.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, FE.jsx)(DE.d, {
          name: "plus"
        }), (0, FE.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: pE
        })]
      })
    }
    var tE = XE(64522);
    const Em = "mapVoteStrip",
      mm = 8;

    function Xm() {
      const EE = (0, JE.o)();
      return 1 === EE.length && EE[0] === Em && ((0, JE.p)(Em), !0)
    }

    function um(EE) {
      var mE, XE, OE, cE, ME;
      let {
        maps: JE,
        myVoteWeight: HE,
        votes: SE,
        imageDir: iE,
        mutationLabel: sE,
        className: RE,
        mapAdd: fE
      } = EE;
      const {
        t: KE
      } = (0, hE.F)(), gE = HE > 1, xE = (0, CE.i)(), NE = !gE && xE, [wE, YE] = (0, uE.useState)(null), kE = (0, oE.f)(zE.c, SE.getView()), {
        isTouchScreen: dE,
        loadingOverlayVisible: aE
      } = (0, yE.m)(["isTouchScreen", "loadingOverlayVisible"]), mm = (0, bE.j)().length > 0, um = (0, tE.f)(wE, dE), pm = function() {
        const EE = !1,
          [mE, XE] = (0, uE.useState)(!0 === vE);
        return (0, uE.useEffect)((() => {
          let EE = !0;
          return (0, WE.m)(QE.A, {
            maxAgeMs: GE
          }).catch((() => null)).then((mE => {
            vE = null !== mE && void 0 !== mE ? mE : vE, EE && XE(!0 === vE)
          })), () => {
            EE = !1
          }
        }), [EE]), mE
      }(), lm = VE(fE, SE, iE, pm), Um = nE(), Dm = pm && null !== Um && (null !== lm.maps || lm.adding);
      ! function(EE) {
        const mE = (0, uE.useRef)(!1);
        (0, uE.useEffect)((() => {
          EE && !mE.current && (mE.current = !0, (0, BE.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [EE])
      }(Dm && !lm.adding && !kE.hidden && !aE && !mm);
      const qm = (0, PE.c)(),
        Cm = !dE && !kE.hidden && !mm && !qm;
      (0, AE.c)(!0, Cm, Em, !0);
      const Im = Cm && !aE;
      (0, uE.useEffect)((() => {
        if (!Im) return;
        const EE = EE => {
          var mE;
          EE.isTrusted && "mouse" === EE.pointerType && EE.target === (null === (mE = (0, TE.fb)().gameRender()) || void 0 === mE ? void 0 : mE.canvas) && Xm() && SE.setHidden(!0)
        };
        return window.addEventListener("pointerdown", EE, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", EE, {
            capture: !0
          })
        }
      }), [Im, SE]);
      const cm = NE && !aE;
      (0, uE.useEffect)((() => {
        cm && (0, IE.g)()
      }), [cm]);
      const Lm = null !== (mE = null !== (XE = kE.pending) && void 0 !== XE ? XE : null === (OE = JE.find((EE => EE[6]))) || void 0 === OE ? void 0 : OE[0]) && void 0 !== mE ? mE : null,
        Mm = null !== (cE = null === (ME = JE.find((EE => EE[0] === Lm))) || void 0 === ME ? void 0 : ME[1]) && void 0 !== cE ? cE : null;
      return aE ? null : kE.hidden ? (0, FE.jsx)(UE.g, {
        children: (0, FE.jsxs)(LE.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, jE.c)((() => {
            SE.setHidden(!1)
          }), "pointerup"),
          children: [(0, FE.jsx)("span", {
            className: "MapVoteChipLabel",
            children: KE("clientGameLobby:mapVote")
          }), (0, FE.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Mm && void 0 !== Mm ? Mm : KE("clientGameLobby:notVoted")
          }), !dE && (0, FE.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [KE("clientGameLobby:voteInShop"), (0, FE.jsx)(eE.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, FE.jsx)(DE.d, {
            name: "angle-up"
          })]
        })
      }) : (0, FE.jsx)("div", {
        className: pE()("MapVoteOverlay", {
          Touch: dE
        }),
        style: null === um ? void 0 : {
          top: um.top,
          height: um.bottom - um.top
        },
        children: (0, FE.jsxs)(LE.e, {
          level: 3,
          surface: "hud",
          ref: YE,
          className: pE()("MapVoteStrip", RE, {
            Touch: dE
          }),
          children: [(0, FE.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, FE.jsx)("span", {
              className: "MapVoteTitle",
              children: KE("clientGameLobby:voteTitle")
            }), (0, FE.jsx)("span", {
              className: "MapVoteHint",
              children: KE("clientGameLobby:voteHint")
            }), NE && (0, FE.jsx)(qE.e, {
              title: KE("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, IE.d)("voteStrip")
              }
            }), Dm && (0, FE.jsx)(rE, {
              adding: lm.adding,
              price: Um,
              onOpen: () => {
                lm.adding || lm.pressAdd()
              }
            }), (0, FE.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, jE.c)((() => {
                SE.setHidden(!0)
              }), "pointerup"),
              children: [KE("clientGameLobby:hide"), (0, FE.jsx)(DE.d, {
                name: "angle-down"
              })]
            })]
          }), gE && (0, FE.jsx)("div", {
            className: "MapVoteHyperLine",
            children: KE("hyperMapVote:yourVoteCounts")
          }), lm.pickerOpen && null !== lm.maps && (0, FE.jsx)(ZE, {
            maps: lm.maps,
            imageDir: iE,
            onPick: lm.buy,
            onBack: lm.pressBack
          }), (0, FE.jsx)("div", {
            className: "MapVoteCards",
            hidden: lm.pickerOpen,
            style: {
              "--map-cards": JE.length
            },
            children: JE.map(((EE, mE) => (0, FE.jsx)(Om, {
              map: EE,
              chance: (0, lE.o)(JE, mE),
              mine: Lm === EE[0],
              onVote: EE => {
                SE.vote(EE), Xm()
              },
              showHeads: !dE,
              imageDir: iE,
              mutationLabel: sE(EE[3]),
              addShown: pm
            }, EE[0])))
          })]
        })
      })
    }

    function Om(EE) {
      let {
        map: mE,
        chance: XE,
        mine: OE,
        onVote: lE,
        showHeads: UE,
        imageDir: qE,
        mutationLabel: CE,
        addShown: IE
      } = EE;
      const {
        t: ME
      } = (0, hE.F)(), [eE, AE, PE, , oE, , , JE, TE, yE] = mE, [bE, HE] = (0, uE.useState)(!1);
      return (0, FE.jsxs)(LE.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: pE()("MapVoteCard", {
          Mine: OE
        }),
        "aria-pressed": OE,
        ...(0, jE.c)((() => {
          OE || lE(eE)
        }), "pointerup"),
        children: [(0, FE.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== TE && (0, FE.jsx)(cE.c, {
            game: {
              schematicId: TE
            }
          }), null === TE && !bE && (0, FE.jsx)("img", {
            alt: "",
            src: `/textures/games/${qE}/${PE}`,
            onError: () => {
              HE(!0)
            }
          }), oE && (0, FE.jsx)("span", {
            className: "MapVoteCardNew",
            children: ME("clientGameLobby:new")
          }), yE && IE && (0, FE.jsx)(aE, {
            addedBy: yE
          }), null !== CE && (0, FE.jsx)("span", {
            className: "MapVoteCardMutation",
            children: CE
          }), !OE && (0, FE.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: ME("clientGameLobby:vote")
          }), OE && (0, FE.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, FE.jsx)(DE.d, {
              name: "check"
            })
          })]
        }), (0, FE.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, FE.jsx)("span", {
            className: "MapVoteCardName",
            children: AE
          }), (0, FE.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [JE.length, (0, FE.jsx)(DE.d, {
              name: "user"
            })]
          })]
        }), (0, FE.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, FE.jsx)("i", {
            style: {
              width: `${XE}%`
            }
          })
        }), (0, FE.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [UE && (0, FE.jsx)(pm, {
            voters: JE
          }), (0, FE.jsx)("span", {
            className: "MapVoteCardChance",
            children: ME("clientGameLobby:chance", {
              percent: XE
            })
          })]
        })]
      })
    }

    function pm(EE) {
      let {
        voters: mE
      } = EE;
      const XE = (0, HE.k)("players");
      return (0, FE.jsx)("span", {
        className: "MapVoteCardHeads",
        children: mE.slice(0, mm).map((EE => {
          var mE;
          const uE = null === (mE = XE.byId[EE]) || void 0 === mE ? void 0 : mE.cosmetics;
          return uE && (0, FE.jsx)(ME.e, {
            cosmetics: uE
          }, EE)
        }))
      })
    }
  },
  64479: (EE, mE, XE) => {
    XE.d(mE, {
      g: () => LE,
      c: () => eE,
      e: () => ME
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(1607),
      UE = XE(1991),
      DE = XE(7006),
      qE = XE(7970),
      CE = XE(4274),
      IE = XE(64488),
      cE = XE(1412);

    function LE(EE) {
      let {
        titleId: mE,
        title: XE,
        meta: uE,
        leading: qE,
        className: IE,
        children: LE,
        footer: ME
      } = EE;
      return (0, cE.jsx)(DE.b, {
        close: CE.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, cE.jsxs)(lE.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: OE()("MatchBoard", IE),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": mE,
          children: [(0, cE.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [qE, (0, cE.jsxs)("h2", {
              id: mE,
              className: "SmallTextBold",
              children: [(0, cE.jsx)(pE.d, {
                name: "list"
              }), XE]
            }), (0, cE.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: uE
            }), (0, cE.jsx)(UE.l, {
              className: "MatchBoardClose",
              onClick: CE.r
            })]
          }), (0, cE.jsx)("div", {
            className: "MatchBoardColumns",
            children: LE
          }), ME && (0, cE.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ME
          })]
        })
      })
    }

    function ME(EE) {
      let {
        columns: mE,
        teamStyle: XE,
        rows: uE,
        getRowKey: pE,
        renderRow: UE,
        className: DE,
        card: CE = !1
      } = EE;
      const IE = (0, cE.jsx)(qE.e, {
        className: OE()("MatchBoardTable", {
          Team: void 0 !== XE
        }),
        columns: mE,
        rows: uE,
        getRowKey: pE,
        renderRow: UE
      });
      return CE ? (0, cE.jsx)(lE.e, {
        level: 2,
        surface: "content",
        className: OE()("MatchBoardColumn", DE),
        style: XE,
        children: IE
      }) : (0, cE.jsx)("div", {
        className: OE()("MatchBoardColumn", DE),
        style: XE,
        children: IE
      })
    }

    function eE(EE) {
      let {
        playerId: mE,
        name: XE,
        mine: uE,
        dead: pE,
        values: lE,
        lead: UE,
        note: DE,
        style: qE
      } = EE;
      return (0, cE.jsxs)("tr", {
        className: OE()({
          Mine: uE,
          Dead: pE
        }),
        style: qE,
        children: [(0, cE.jsx)("td", {
          children: (0, cE.jsxs)("span", {
            className: "MatchBoardName",
            children: [UE, (0, cE.jsx)(IE.e, {
              playerId: mE
            }), (0, cE.jsx)("span", {
              className: "MatchBoardNameText",
              children: XE
            }), DE && (0, cE.jsx)("small", {
              className: "MatchBoardNote",
              children: DE
            })]
          })
        }), lE.map(((EE, mE) => (0, cE.jsx)("td", {
          children: EE
        }, mE)))]
      })
    }
  },
  64569: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(1412);
    const UE = 19,
      DE = 2 * Math.PI * UE;

    function qE(EE) {
      let {
        secondsLeft: mE,
        totalSeconds: XE,
        done: uE,
        className: qE
      } = EE;
      const CE = XE > 0 ? Math.min(1, mE / XE) : 0;
      return (0, lE.jsxs)("div", {
        className: OE()("MatchCountdownRing", qE),
        children: [(0, lE.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, lE.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: UE
          }), (0, lE.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: UE,
            strokeDasharray: DE,
            strokeDashoffset: DE * (1 - (uE ? 0 : CE))
          })]
        }), (0, lE.jsxs)("b", {
          className: "FullyFancyText",
          children: [uE && (0, lE.jsx)(pE.d, {
            name: "check"
          }), !uE && mE]
        })]
      })
    }
  },
  64561: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    var uE = XE(1897),
      OE = XE(1607),
      pE = XE(64569),
      lE = XE(64488),
      UE = XE(1412);

    function DE(EE) {
      let {
        killerId: mE,
        eyebrow: XE,
        title: DE,
        detail: qE,
        state: CE
      } = EE;
      return (0, UE.jsxs)(OE.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== mE && (0, UE.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, UE.jsx)(lE.e, {
            playerId: mE
          })
        }), null === mE && (0, UE.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, UE.jsx)(uE.d, {
            name: "skull"
          })
        }), (0, UE.jsxs)("div", {
          className: "MatchDeathWho",
          children: [XE && (0, UE.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: XE
          }), (0, UE.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: DE
          }), qE && (0, UE.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: qE
          })]
        }), (0, UE.jsx)(pE.d, {
          secondsLeft: CE.secondsLeft,
          totalSeconds: CE.totalSeconds,
          done: CE.alive || CE.secondsLeft <= 0
        })]
      })
    }
  },
  64552: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE
    });
    var uE = XE(86),
      OE = XE(4274);

    function pE(EE) {
      (0, uE.useEffect)((() => {
        if (!EE) return;
        const mE = (0, OE.J)(OE.E);
        return () => {
          mE(), (0, OE.q)()
        }
      }), [EE])
    }
  },
  64547: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => lE
    });
    var uE = XE(86);
    const OE = 3e3;

    function pE(EE, mE) {
      return EE >= mE - OE
    }

    function lE(EE, mE) {
      var XE;
      const OE = (0, uE.useRef)(performance.now()),
        lE = (0, uE.useRef)(mE);
      !mE && lE.current && (OE.current = performance.now()), lE.current = mE;
      const UE = (0, uE.useRef)(null);
      return EE && pE(EE.at, OE.current) && (UE.current = {
        diedAt: OE.current,
        wire: EE.wire
      }), (null === (XE = UE.current) || void 0 === XE ? void 0 : XE.diedAt) === OE.current ? UE.current.wire : null
    }
  },
  64530: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE
    });
    var uE = XE(64519);
    const OE = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function pE(EE, mE) {
      (0, uE.e)(null === mE ? null : EE, mE, OE)
    }
  },
  64545: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(86);

    function OE(EE) {
      const [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0);
      (0, uE.useEffect)((() => {
        const mE = EE - performance.now();
        if (0 === EE || mE <= 0) return;
        const uE = window.setTimeout(XE, Math.ceil(mE));
        return () => {
          window.clearTimeout(uE)
        }
      }), [EE, mE])
    }
  },
  64475: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => pE,
      j: () => lE,
      n: () => uE,
      o: () => OE
    });
    const uE = "lobbyMapVote";

    function OE(EE, mE) {
      const XE = EE.reduce(((EE, mE) => EE + mE[5]), 0);
      return 0 === XE ? 0 === EE.length ? 0 : Math.round(100 / EE.length) : Math.round(EE[mE][5] / XE * 100)
    }
    const pE = "lobbyMapAdd",
      lE = "lobbyMapAddShown",
      UE = "addMapToVote"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);