export const id = 144;
export const ids = [144];
export const modules = {
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39262: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV
    });
    var kV = FV(1649),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1996),
      KV = FV(1992),
      yV = FV(2841),
      IV = FV(2605),
      dV = FV(1444);

    function XV(VV) {
      return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
        ...VV,
        style: {
          ...VV.style,
          colour: void 0,
          color: void 0
        }
      } : VV)) : VV
    }

    function MV(VV) {
      var GV, FV;
      let {
        title: iV,
        buttonText: MV,
        onClick: LV,
        analyticsClick: jV,
        touchPressOn: RV,
        compact: eV = !1
      } = VV;
      return (0, dV.jsxs)(kV.e, {
        level: 2,
        className: lV()("ShopHyperOffer", {
          Compact: eV
        }),
        "data-pad-focusable": !0,
        ...(0, fV.getAnalyticsClickAttributes)(jV),
        ...RV ? (0, KV.i)(LV, RV) : {
          onClick: LV
        },
        children: [(0, dV.jsx)(yV.c, {
          className: "ShopHyperOfferLogo"
        }), (0, dV.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, dV.jsx)(IV.c, {
            text: null !== (GV = XV(iV)) && void 0 !== GV ? GV : ""
          })
        }), !eV && void 0 !== MV && (0, dV.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, dV.jsx)(IV.c, {
            text: null !== (FV = XV(MV)) && void 0 !== FV ? FV : ""
          })
        })]
      })
    }
  },
  7990: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1444);

    function KV(VV) {
      let {
        columns: GV,
        rows: FV,
        getRowKey: iV,
        renderRow: KV,
        className: yV,
        style: IV
      } = VV;
      return (0, fV.jsxs)("table", {
        className: lV()("Table", yV),
        style: IV,
        children: [(0, fV.jsx)("thead", {
          children: (0, fV.jsx)("tr", {
            children: GV.map((VV => (0, fV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, fV.jsx)("tbody", {
          children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
            children: KV(VV, GV)
          }, iV(VV))))
        })]
      })
    }
  },
  42173: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      i: () => lV,
      j: () => MV,
      k: () => KV,
      m: () => yV,
      q: () => LV,
      t: () => IV
    });
    var kV = FV(27),
      iV = FV(1837);
    const lV = "clientGameKillfeedChanged";
    let fV = null;

    function KV() {
      return (0, iV.d)() ? null : fV
    }

    function yV() {
      kV.i.wX(lV)
    }

    function IV(VV) {
      return fV = VV, yV(), () => {
        fV === VV && (fV = null, yV())
      }
    }
    const dV = "clientGameHeldItemLabelChanged";
    let XV = null;

    function MV() {
      return (0, iV.d)() ? null : XV
    }

    function LV(VV) {
      return XV = VV, kV.i.wX(dV), () => {
        XV === VV && (XV = null, kV.i.wX(dV))
      }
    }
  },
  65276: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      h: () => fV
    });
    var kV = FV(27),
      iV = FV(1911);
    class lV {
      constructor(VV, GV) {
        this.sliceEvent = VV, this.slices = GV, this.seq = 0
      }
      get(VV) {
        return this.slices[VV]
      }
      set(VV, GV) {
        this.slices[VV] = GV, kV.i.wX(this.sliceEvent(VV), GV, !0)
      }
      entry(VV) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: VV
        }
      }
    }

    function fV(VV, GV) {
      return (0, iV.d)(VV.sliceEvent(GV), (() => VV.get(GV)))
    }
  },
  65318: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(42367),
      fV = FV(1444);

    function KV(VV) {
      let {
        place: GV,
        hidden: FV = !1,
        children: kV
      } = VV;
      return "OverHotbar" !== GV ? (0, fV.jsx)("div", {
        className: iV()("ClientGameCentreSlot", GV, {
          Hidden: FV
        }),
        children: kV
      }) : (0, fV.jsx)(lV.f, {
        children: (0, fV.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, fV.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: kV
          })
        })
      })
    }
  },
  65261: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      i: () => yV
    });
    var kV = FV(65264),
      iV = FV(45286),
      lV = FV(27);
    const fV = "clientGame:mapVote";
    class KV {
      constructor(VV, GV) {
        this.wX = VV, this.api = GV, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: VV
          }), this.flush()
        }, this.addMap = (VV, GV) => {
          this.api.sendMessageToServer(kV.e, {
            lobbyMapKey: VV,
            shownPrice: GV
          })
        }, this.showAddMap = VV => {
          this.api.sendMessageToServer(kV.i, {
            shown: VV
          })
        }, this.setHidden = VV => {
          this.set({
            ...this.view,
            hidden: VV
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(VV) {
        const GV = VV.map((VV => VV[0])).join("\n");
        if (GV !== this.cardsKey) return this.cardsKey = GV, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const FV = this.view.pending;
        if (null === FV) return;
        const kV = VV.find((VV => VV[0] === FV));
        (!kV || kV[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const VV = this.view.pending;
        this.unsent && null !== VV && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(kV.j, {
          lobbyMapKey: VV
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== VV || this.set({
            ...this.view,
            pending: null
          })
        }), iV.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(VV) {
        this.view = VV, this.wX(VV)
      }
    }

    function yV(VV) {
      return new KV((VV => {
        lV.i.wX(fV, VV, !0)
      }), VV)
    }
  },
  65313: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kG
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(65264),
      KV = FV(42367),
      yV = FV(1897),
      IV = FV(39262),
      dV = FV(2718),
      XV = FV(2705),
      MV = FV(7988),
      LV = FV(1649),
      jV = FV(4254),
      RV = FV(2612),
      eV = FV(7008),
      gV = FV(5400),
      YV = FV(1966),
      wV = FV(1690),
      oV = FV(1695),
      OV = FV(21),
      tV = FV(1422),
      qV = FV(2696),
      AV = FV(1565),
      TV = FV(1992),
      cV = FV(65261),
      pV = FV(1828),
      aV = FV(162);
    const BV = {
      [fV.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: pV.O
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function mV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV;
      return null !== (GV = (0, aV.d)(FV, VV)) && void 0 !== GV ? GV : null
    }
    var DV = FV(45286),
      CV = FV(2316),
      UV = FV(4784);
    var JV = FV(4260),
      EV = FV(2645),
      uV = FV(1795),
      rV = FV(1628),
      ZV = FV(4713),
      WV = FV(1444);
    const vV = 1e4,
      SV = 6e4;
    let PV = null;

    function HV() {
      var VV, GV;
      return null !== (VV = null === (GV = mV(fV.b)) || void 0 === GV ? void 0 : GV.price) && void 0 !== VV ? VV : null
    }

    function nV(VV, GV, FV, iV) {
      const {
        t: lV
      } = (0, AV.D)(), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(!1), XV = iV && "open" === (null === VV || void 0 === VV ? void 0 : VV[0]) ? VV[1] : null, MV = iV && "pending" === (null === VV || void 0 === VV ? void 0 : VV[0]);
      (0, kV.useEffect)((() => {
        if (!iV) return;
        GV.showAddMap(!0);
        const VV = setInterval((() => {
          GV.showAddMap(!0)
        }), vV);
        return () => {
          clearInterval(VV), GV.showAddMap(!1)
        }
      }), [iV, GV]), (0, kV.useEffect)((() => {
        if (!IV) return;
        const VV = setTimeout((() => {
          dV(!1)
        }), DV.b);
        return () => {
          clearTimeout(VV)
        }
      }), [IV, VV]);
      const LV = MV || void 0 !== VV && null !== VV && "open" !== VV[0];
      (0, kV.useEffect)((() => {
        LV && IV && dV(!1)
      }), [LV, IV]), (0, kV.useEffect)((() => {
        null === XV && yV(!1)
      }), [XV]);
      return {
        maps: XV,
        adding: MV || IV,
        pickerOpen: KV && null !== XV,
        pressAdd: () => {
          (0, CV.f)({
            id: "map_vote.add_map"
          }), yV(!0)
        },
        pressBack: () => {
          (0, CV.f)({
            id: "map_vote.add_map_back"
          }), yV(!1)
        },
        buy: VV => {
          const [kV, iV, KV] = VV;
          (0, CV.f)({
            id: "map_vote.add_map_pick",
            value: kV
          });
          const IV = function() {
            var VV, GV;
            const FV = null !== (VV = null === (GV = ZV.premiumCurrencyWalletStore.getState().data) || void 0 === GV ? void 0 : GV.balance) && void 0 !== VV ? VV : null,
              kV = HV();
            if (null === FV || null === kV) return null;
            return FV < kV ? "short" : "decline"
          }();
          (async function(VV, GV, FV) {
            const kV = mV(VV);
            return null === kV ? null : await (0, UV.h)(GV, FV, kV.price, `inGameItem:${VV}`) ? kV.price : null
          })(fV.b, lV("mapPick:confirmTitle", {
            map: iV
          }), (0, WV.jsx)(xV, {
            name: iV,
            src: `/textures/games/${FV}/${KV}`
          })).then((VV => {
            (0, CV.f)({
              id: "map_vote.add_map_confirm",
              value: null !== VV ? "buy" : null !== IV && void 0 !== IV ? IV : "unknown"
            }), null !== VV && (yV(!1), dV(!0), GV.addMap(kV, VV))
          }))
        }
      }
    }

    function xV(VV) {
      let {
        name: GV,
        src: FV
      } = VV;
      const {
        t: kV
      } = (0, AV.D)();
      return (0, WV.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, WV.jsx)("img", {
          alt: "",
          src: FV
        }), (0, WV.jsx)("div", {
          className: "MapAddConfirmName",
          children: GV
        }), (0, WV.jsx)("div", {
          className: "MapAddConfirmText",
          children: kV("mapPick:confirmText")
        })]
      })
    }

    function sV(VV) {
      let {
        price: GV
      } = VV;
      return (0, WV.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, WV.jsx)(JV.l, {}), GV]
      })
    }

    function NV(VV) {
      let {
        adding: GV,
        price: FV,
        onOpen: kV
      } = VV;
      const {
        t: iV
      } = (0, AV.D)();
      return (0, WV.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: GV,
        ...(0, TV.i)(kV, "pointerup"),
        children: [(0, WV.jsx)(yV.e, {
          name: "plus"
        }), iV(GV ? "mapPick:adding" : "mapPick:addMapShort"), !GV && (0, WV.jsx)(sV, {
          price: FV
        })]
      })
    }

    function zV(VV) {
      let {
        maps: GV,
        imageDir: FV,
        onPick: kV,
        onBack: iV
      } = VV;
      const {
        t: lV
      } = (0, AV.D)();
      return (0, WV.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, WV.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, WV.jsx)("span", {
            className: "MapVoteTitle",
            children: lV("mapPick:pickTitle")
          }), (0, WV.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, TV.i)(iV, "pointerup"),
            children: [(0, WV.jsx)(yV.e, {
              name: "arrow-left"
            }), lV("mapPick:back")]
          })]
        }), (0, WV.jsx)("div", {
          className: "MapAddPickerMaps",
          children: GV.map((VV => {
            const [GV, iV, lV] = VV;
            return (0, WV.jsx)(bV, {
              name: iV,
              src: `/textures/games/${FV}/${lV}`,
              onPick: () => {
                kV(VV)
              }
            }, GV)
          }))
        })]
      })
    }

    function bV(VV) {
      let {
        name: GV,
        src: FV,
        onPick: iV
      } = VV;
      const [lV, fV] = (0, kV.useState)(!1);
      return (0, WV.jsxs)(LV.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, TV.i)(iV, "pointerup"),
        children: [(0, WV.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !lV && (0, WV.jsx)("img", {
            alt: "",
            src: FV,
            onError: () => {
              fV(!0)
            }
          })
        }), (0, WV.jsx)("span", {
          className: "MapAddPickerMapName",
          children: GV
        })]
      })
    }

    function hV(VV) {
      var GV;
      let {
        addedBy: FV
      } = VV;
      const {
        t: kV
      } = (0, AV.D)(), iV = null === (GV = (0, qV.i)("players").byId[FV]) || void 0 === GV ? void 0 : GV.name, lV = iV ? kV("mapPick:addedBy", {
        player: (0, rV.g)(iV, EV.gameBridge.latest("hiddenPlayerNames"))
      }) : kV("mapPick:addedTag");
      return (0, WV.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, WV.jsx)(yV.e, {
          name: "plus"
        }), (0, WV.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: lV
        })]
      })
    }
    var QV = FV(65309);
    const VG = "mapVoteStrip",
      GG = 8;

    function FG() {
      const VV = (0, wV.q)();
      return 1 === VV.length && VV[0] === VG && ((0, wV.u)(VG), !0)
    }

    function kG(VV) {
      var GV, FV, iV, MV, jV;
      let {
        maps: wV,
        myVoteWeight: qV,
        votes: aV,
        imageDir: BV,
        mutationLabel: mV,
        className: DV,
        mapAdd: UV
      } = VV;
      const {
        t: JV
      } = (0, AV.D)(), EV = qV > 1, rV = (0, dV.f)(), ZV = !EV && rV, [vV, xV] = (0, kV.useState)(null), sV = (0, YV.f)(cV.e, aV.getView()), {
        isTouchScreen: bV,
        loadingOverlayVisible: hV
      } = (0, OV.l)(["isTouchScreen", "loadingOverlayVisible"]), GG = (0, tV.k)().length > 0, kG = (0, QV.e)(vV, bV), lG = function() {
        const VV = !1,
          [GV, FV] = (0, kV.useState)(!0 === PV);
        return (0, kV.useEffect)((() => {
          let VV = !0;
          return (0, uV.o)(pV.O, {
            maxAgeMs: SV
          }).catch((() => null)).then((GV => {
            PV = null !== GV && void 0 !== GV ? GV : PV, VV && FV(!0 === PV)
          })), () => {
            VV = !1
          }
        }), [VV]), GV
      }(), fG = nV(UV, aV, BV, lG), KG = HV(), yG = lG && null !== KG && (null !== fG.maps || fG.adding);
      ! function(VV) {
        const GV = (0, kV.useRef)(!1);
        (0, kV.useEffect)((() => {
          VV && !GV.current && (GV.current = !0, (0, CV.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [VV])
      }(yG && !fG.adding && !sV.hidden && !hV && !GG);
      const IG = (0, gV.d)(),
        dG = !bV && !sV.hidden && !GG && !IG;
      (0, eV.e)(!0, dG, VG, !0);
      const XG = dG && !hV;
      (0, kV.useEffect)((() => {
        if (!XG) return;
        const VV = VV => {
          var GV;
          VV.isTrusted && "mouse" === VV.pointerType && VV.target === (null === (GV = (0, oV.jb)().gameRender()) || void 0 === GV ? void 0 : GV.canvas) && FG() && aV.setHidden(!0)
        };
        return window.addEventListener("pointerdown", VV, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", VV, {
            capture: !0
          })
        }
      }), [XG, aV]);
      const MG = ZV && !hV;
      (0, kV.useEffect)((() => {
        MG && (0, XV.d)()
      }), [MG]);
      const LG = null !== (GV = null !== (FV = sV.pending) && void 0 !== FV ? FV : null === (iV = wV.find((VV => VV[6]))) || void 0 === iV ? void 0 : iV[0]) && void 0 !== GV ? GV : null,
        jG = null !== (MV = null === (jV = wV.find((VV => VV[0] === LG))) || void 0 === jV ? void 0 : jV[1]) && void 0 !== MV ? MV : null;
      return hV ? null : sV.hidden ? (0, WV.jsx)(KV.f, {
        children: (0, WV.jsxs)(LV.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, TV.i)((() => {
            aV.setHidden(!1)
          }), "pointerup"),
          children: [(0, WV.jsx)("span", {
            className: "MapVoteChipLabel",
            children: JV("clientGameLobby:mapVote")
          }), (0, WV.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== jG && void 0 !== jG ? jG : JV("clientGameLobby:notVoted")
          }), !bV && (0, WV.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [JV("clientGameLobby:voteInShop"), (0, WV.jsx)(RV.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, WV.jsx)(yV.e, {
            name: "angle-up"
          })]
        })
      }) : (0, WV.jsx)("div", {
        className: lV()("MapVoteOverlay", {
          Touch: bV
        }),
        style: null === kG ? void 0 : {
          top: kG.top,
          height: kG.bottom - kG.top
        },
        children: (0, WV.jsxs)(LV.e, {
          level: 3,
          surface: "hud",
          ref: xV,
          className: lV()("MapVoteStrip", DV, {
            Touch: bV
          }),
          children: [(0, WV.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, WV.jsx)("span", {
              className: "MapVoteTitle",
              children: JV("clientGameLobby:voteTitle")
            }), (0, WV.jsx)("span", {
              className: "MapVoteHint",
              children: JV("clientGameLobby:voteHint")
            }), ZV && (0, WV.jsx)(IV.b, {
              title: JV("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, XV.c)("voteStrip")
              }
            }), yG && (0, WV.jsx)(NV, {
              adding: fG.adding,
              price: KG,
              onOpen: () => {
                fG.adding || fG.pressAdd()
              }
            }), (0, WV.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, TV.i)((() => {
                aV.setHidden(!0)
              }), "pointerup"),
              children: [JV("clientGameLobby:hide"), (0, WV.jsx)(yV.e, {
                name: "angle-down"
              })]
            })]
          }), EV && (0, WV.jsx)("div", {
            className: "MapVoteHyperLine",
            children: JV("hyperMapVote:yourVoteCounts")
          }), fG.pickerOpen && null !== fG.maps && (0, WV.jsx)(zV, {
            maps: fG.maps,
            imageDir: BV,
            onPick: fG.buy,
            onBack: fG.pressBack
          }), (0, WV.jsx)("div", {
            className: "MapVoteCards",
            hidden: fG.pickerOpen,
            style: {
              "--map-cards": wV.length
            },
            children: wV.map(((VV, GV) => (0, WV.jsx)(iG, {
              map: VV,
              chance: (0, fV.k)(wV, GV),
              mine: LG === VV[0],
              onVote: VV => {
                aV.vote(VV), FG()
              },
              showHeads: !bV,
              imageDir: BV,
              mutationLabel: mV(VV[3]),
              addShown: lG
            }, VV[0])))
          })]
        })
      })
    }

    function iG(VV) {
      let {
        map: GV,
        chance: FV,
        mine: iV,
        onVote: fV,
        showHeads: KV,
        imageDir: IV,
        mutationLabel: dV,
        addShown: XV
      } = VV;
      const {
        t: jV
      } = (0, AV.D)(), [RV, eV, gV, , YV, , , wV, oV, OV] = GV, [tV, qV] = (0, kV.useState)(!1);
      return (0, WV.jsxs)(LV.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: lV()("MapVoteCard", {
          Mine: iV
        }),
        "aria-pressed": iV,
        ...(0, TV.i)((() => {
          iV || fV(RV)
        }), "pointerup"),
        children: [(0, WV.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== oV && (0, WV.jsx)(MV.d, {
            game: {
              schematicId: oV
            }
          }), null === oV && !tV && (0, WV.jsx)("img", {
            alt: "",
            src: `/textures/games/${IV}/${gV}`,
            onError: () => {
              qV(!0)
            }
          }), YV && (0, WV.jsx)("span", {
            className: "MapVoteCardNew",
            children: jV("clientGameLobby:new")
          }), OV && XV && (0, WV.jsx)(hV, {
            addedBy: OV
          }), null !== dV && (0, WV.jsx)("span", {
            className: "MapVoteCardMutation",
            children: dV
          }), !iV && (0, WV.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: jV("clientGameLobby:vote")
          }), iV && (0, WV.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, WV.jsx)(yV.e, {
              name: "check"
            })
          })]
        }), (0, WV.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, WV.jsx)("span", {
            className: "MapVoteCardName",
            children: eV
          }), (0, WV.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [wV.length, (0, WV.jsx)(yV.e, {
              name: "user"
            })]
          })]
        }), (0, WV.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, WV.jsx)("i", {
            style: {
              width: `${FV}%`
            }
          })
        }), (0, WV.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [KV && (0, WV.jsx)(lG, {
            voters: wV
          }), (0, WV.jsx)("span", {
            className: "MapVoteCardChance",
            children: jV("clientGameLobby:chance", {
              percent: FV
            })
          })]
        })]
      })
    }

    function lG(VV) {
      let {
        voters: GV
      } = VV;
      const FV = (0, qV.i)("players");
      return (0, WV.jsx)("span", {
        className: "MapVoteCardHeads",
        children: GV.slice(0, GG).map((VV => {
          var GV;
          const kV = null === (GV = FV.byId[VV]) || void 0 === GV ? void 0 : GV.cosmetics;
          return kV && (0, WV.jsx)(jV.d, {
            cosmetics: kV
          }, VV)
        }))
      })
    }
  },
  65269: (VV, GV, FV) => {
    FV.d(GV, {
      i: () => LV,
      b: () => RV,
      e: () => jV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1649),
      KV = FV(1979),
      yV = FV(7017),
      IV = FV(7990),
      dV = FV(4327),
      XV = FV(65271),
      MV = FV(1444);

    function LV(VV) {
      let {
        titleId: GV,
        title: FV,
        meta: kV,
        leading: IV,
        className: XV,
        children: LV,
        footer: jV
      } = VV;
      return (0, MV.jsx)(yV.d, {
        close: dV.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, MV.jsxs)(fV.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: iV()("MatchBoard", XV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": GV,
          children: [(0, MV.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [IV, (0, MV.jsxs)("h2", {
              id: GV,
              className: "SmallTextBold",
              children: [(0, MV.jsx)(lV.e, {
                name: "list"
              }), FV]
            }), (0, MV.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: kV
            }), (0, MV.jsx)(KV.g, {
              className: "MatchBoardClose",
              onClick: dV.o
            })]
          }), (0, MV.jsx)("div", {
            className: "MatchBoardColumns",
            children: LV
          }), jV && (0, MV.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: jV
          })]
        })
      })
    }

    function jV(VV) {
      let {
        columns: GV,
        teamStyle: FV,
        rows: kV,
        getRowKey: lV,
        renderRow: KV,
        className: yV,
        card: dV = !1
      } = VV;
      const XV = (0, MV.jsx)(IV.b, {
        className: iV()("MatchBoardTable", {
          Team: void 0 !== FV
        }),
        columns: GV,
        rows: kV,
        getRowKey: lV,
        renderRow: KV
      });
      return dV ? (0, MV.jsx)(fV.e, {
        level: 2,
        surface: "content",
        className: iV()("MatchBoardColumn", yV),
        style: FV,
        children: XV
      }) : (0, MV.jsx)("div", {
        className: iV()("MatchBoardColumn", yV),
        style: FV,
        children: XV
      })
    }

    function RV(VV) {
      let {
        playerId: GV,
        name: FV,
        mine: kV,
        dead: lV,
        values: fV,
        lead: KV,
        note: yV,
        style: IV
      } = VV;
      return (0, MV.jsxs)("tr", {
        className: iV()({
          Mine: kV,
          Dead: lV
        }),
        style: IV,
        children: [(0, MV.jsx)("td", {
          children: (0, MV.jsxs)("span", {
            className: "MatchBoardName",
            children: [KV, (0, MV.jsx)(XV.b, {
              playerId: GV
            }), (0, MV.jsx)("span", {
              className: "MatchBoardNameText",
              children: FV
            }), yV && (0, MV.jsx)("small", {
              className: "MatchBoardNote",
              children: yV
            })]
          })
        }), fV.map(((VV, GV) => (0, MV.jsx)("td", {
          children: VV
        }, GV)))]
      })
    }
  },
  65348: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1444);
    const KV = 19,
      yV = 2 * Math.PI * KV;

    function IV(VV) {
      let {
        secondsLeft: GV,
        totalSeconds: FV,
        done: kV,
        className: IV
      } = VV;
      const dV = FV > 0 ? Math.min(1, GV / FV) : 0;
      return (0, fV.jsxs)("div", {
        className: iV()("MatchCountdownRing", IV),
        children: [(0, fV.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, fV.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: KV
          }), (0, fV.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: KV,
            strokeDasharray: yV,
            strokeDashoffset: yV * (1 - (kV ? 0 : dV))
          })]
        }), (0, fV.jsxs)("b", {
          className: "FullyFancyText",
          children: [kV && (0, fV.jsx)(lV.e, {
            name: "check"
          }), !kV && GV]
        })]
      })
    }
  },
  65339: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(1897),
      iV = FV(1649),
      lV = FV(65348),
      fV = FV(65271),
      KV = FV(1444);

    function yV(VV) {
      let {
        killerId: GV,
        eyebrow: FV,
        title: yV,
        detail: IV,
        state: dV
      } = VV;
      return (0, KV.jsxs)(iV.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== GV && (0, KV.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, KV.jsx)(fV.b, {
            playerId: GV
          })
        }), null === GV && (0, KV.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, KV.jsx)(kV.e, {
            name: "skull"
          })
        }), (0, KV.jsxs)("div", {
          className: "MatchDeathWho",
          children: [FV && (0, KV.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: FV
          }), (0, KV.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: yV
          }), IV && (0, KV.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: IV
          })]
        }), (0, KV.jsx)(lV.d, {
          secondsLeft: dV.secondsLeft,
          totalSeconds: dV.totalSeconds,
          done: dV.alive || dV.secondsLeft <= 0
        })]
      })
    }
  },
  65331: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = FV(76),
      iV = FV(4327);

    function lV(VV) {
      (0, kV.useEffect)((() => {
        if (!VV) return;
        const GV = (0, iV.I)(iV.C);
        return () => {
          GV(), (0, iV.m)()
        }
      }), [VV])
    }
  },
  65323: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      i: () => fV
    });
    var kV = FV(76);
    const iV = 3e3;

    function lV(VV, GV) {
      return VV >= GV - iV
    }

    function fV(VV, GV) {
      var FV;
      const iV = (0, kV.useRef)(performance.now()),
        fV = (0, kV.useRef)(GV);
      !GV && fV.current && (iV.current = performance.now()), fV.current = GV;
      const KV = (0, kV.useRef)(null);
      return VV && lV(VV.at, iV.current) && (KV.current = {
        diedAt: iV.current,
        wire: VV.wire
      }), (null === (FV = KV.current) || void 0 === FV ? void 0 : FV.diedAt) === iV.current ? KV.current.wire : null
    }
  },
  65315: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV
    });
    var kV = FV(65304);
    const iV = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function lV(VV, GV) {
      (0, kV.d)(null === GV ? null : VV, GV, iV)
    }
  },
  65321: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(76);

    function iV(VV) {
      const [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
      (0, kV.useEffect)((() => {
        const GV = VV - performance.now();
        if (0 === VV || GV <= 0) return;
        const kV = window.setTimeout(FV, Math.ceil(GV));
        return () => {
          window.clearTimeout(kV)
        }
      }), [VV, GV])
    }
  },
  65264: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      e: () => lV,
      i: () => fV,
      j: () => kV,
      k: () => iV
    });
    const kV = "lobbyMapVote";

    function iV(VV, GV) {
      const FV = VV.reduce(((VV, GV) => VV + GV[5]), 0);
      return 0 === FV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[GV][5] / FV * 100)
    }
    const lV = "lobbyMapAdd",
      fV = "lobbyMapAddShown",
      KV = "addMapToVote"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);