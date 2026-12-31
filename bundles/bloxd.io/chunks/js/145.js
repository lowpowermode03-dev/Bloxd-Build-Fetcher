export const id = 145;
export const ids = [145];
export const modules = {
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40359: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU
    });
    var EU = aU(1651),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2038),
      HU = aU(2034),
      sU = aU(2955),
      hU = aU(2716),
      DU = aU(1455);

    function vU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function AU(UU) {
      var pU, aU;
      let {
        title: cU,
        buttonText: AU,
        onClick: nU,
        analyticsClick: MU,
        touchPressOn: KU,
        compact: VU = !1
      } = UU;
      return (0, DU.jsxs)(EU.e, {
        level: 2,
        className: XU()("ShopHyperOffer", {
          Compact: VU
        }),
        "data-pad-focusable": !0,
        ...(0, dU.getAnalyticsClickAttributes)(MU),
        ...KU ? (0, HU.f)(nU, KU) : {
          onClick: nU
        },
        children: [(0, DU.jsx)(sU.e, {
          className: "ShopHyperOfferLogo"
        }), (0, DU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, DU.jsx)(hU.c, {
            text: null !== (pU = vU(cU)) && void 0 !== pU ? pU : ""
          })
        }), !VU && void 0 !== AU && (0, DU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, DU.jsx)(hU.c, {
            text: null !== (aU = vU(AU)) && void 0 !== aU ? aU : ""
          })
        })]
      })
    }
  },
  8772: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1455);

    function HU(UU) {
      let {
        columns: pU,
        rows: aU,
        getRowKey: cU,
        renderRow: HU,
        className: sU,
        style: hU
      } = UU;
      return (0, dU.jsxs)("table", {
        className: XU()("Table", sU),
        style: hU,
        children: [(0, dU.jsx)("thead", {
          children: (0, dU.jsx)("tr", {
            children: pU.map((UU => (0, dU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, dU.jsx)("tbody", {
          children: aU.map(((UU, pU) => (0, dU.jsx)(EU.Fragment, {
            children: HU(UU, pU)
          }, cU(UU))))
        })]
      })
    }
  },
  43300: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      d: () => MU,
      g: () => XU,
      h: () => VU,
      j: () => HU,
      l: () => AU,
      o: () => sU,
      r: () => bU,
      s: () => hU,
      v: () => nU
    });
    var EU = aU(31),
      cU = aU(1846);
    const XU = "clientGameKillfeedChanged";
    let dU = null;

    function HU() {
      return (0, cU.f)() ? null : dU
    }

    function sU() {
      EU.n.Ov(XU)
    }

    function hU(UU) {
      return dU = UU, sU(), () => {
        dU === UU && (dU = null, sU())
      }
    }
    const DU = "clientGameBesideCornerChanged";
    let vU = !1;

    function AU() {
      return !(0, cU.f)() && vU
    }

    function nU() {
      return vU = !0, EU.n.Ov(DU), () => {
        vU = !1, EU.n.Ov(DU)
      }
    }
    const MU = "clientGameHeldItemLabelChanged";
    let KU = null;

    function VU() {
      return (0, cU.f)() ? null : KU
    }

    function bU(UU) {
      return KU = UU, EU.n.Ov(MU), () => {
        KU === UU && (KU = null, EU.n.Ov(MU))
      }
    }
  },
  66698: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => dU
    });
    var EU = aU(31),
      cU = aU(1950);
    class XU {
      constructor(UU, pU) {
        this.sliceEvent = UU, this.slices = pU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, pU) {
        this.slices[UU] = pU, EU.n.Ov(this.sliceEvent(UU), pU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function dU(UU, pU) {
      return (0, cU.e)(UU.sliceEvent(pU), (() => UU.get(pU)))
    }
  },
  66749: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(43370),
      dU = aU(1455);

    function HU(UU) {
      let {
        place: pU,
        hidden: aU = !1,
        children: EU
      } = UU;
      return "OverHotbar" !== pU ? (0, dU.jsx)("div", {
        className: cU()("ClientGameCentreSlot", pU, {
          Hidden: aU
        }),
        children: EU
      }) : (0, dU.jsx)(XU.d, {
        children: (0, dU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, dU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: EU
          })
        })
      })
    }
  },
  66675: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      e: () => sU
    });
    var EU = aU(66682),
      cU = aU(46357),
      XU = aU(31);
    const dU = "clientGame:mapVote";
    class HU {
      constructor(UU, pU) {
        this.Ov = UU, this.api = pU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: UU
          }), this.flush()
        }, this.addMap = (UU, pU) => {
          this.api.sendMessageToServer(EU.e, {
            lobbyMapKey: UU,
            shownPrice: pU
          })
        }, this.showAddMap = UU => {
          this.api.sendMessageToServer(EU.i, {
            shown: UU
          })
        }, this.setHidden = UU => {
          this.set({
            ...this.view,
            hidden: UU
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(UU) {
        const pU = UU.map((UU => UU[0])).join("\n");
        if (pU !== this.cardsKey) return this.cardsKey = pU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const aU = this.view.pending;
        if (null === aU) return;
        const EU = UU.find((UU => UU[0] === aU));
        (!EU || EU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(EU.m, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), cU.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.Ov(UU)
      }
    }

    function sU(UU) {
      return new HU((UU => {
        XU.n.Ov(dU, UU, !0)
      }), UU)
    }
  },
  66736: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => Hp
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(66682),
      HU = aU(43370),
      sU = aU(1932),
      hU = aU(40359),
      DU = aU(2857),
      vU = aU(2845),
      AU = aU(8768),
      nU = aU(1651),
      MU = aU(3787),
      KU = aU(2724),
      VU = aU(7807),
      bU = aU(6291),
      CU = aU(2010),
      rU = aU(1705),
      TU = aU(1715),
      fU = aU(28),
      WU = aU(1428),
      qU = aU(2820),
      lU = aU(1609),
      RU = aU(2034),
      FU = aU(66675),
      PU = aU(1690),
      IU = aU(139);
    const ZU = {
      [dU.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: PU.$
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function xU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZU;
      return null !== (pU = (0, IU.c)(aU, UU)) && void 0 !== pU ? pU : null
    }
    var zU = aU(46357),
      BU = aU(2349),
      uU = aU(5647);
    async function YU(UU, pU, aU) {
      const EU = xU(UU);
      return null === EU ? null : await (0, uU.j)(pU, aU, EU.price, `inGameItem:${UU}`) ? EU.price : null
    }
    var NU = aU(5038),
      LU = aU(2760),
      GU = aU(1566),
      SU = aU(1639),
      iU = aU(5559),
      jU = aU(1455);
    const eU = 1e4,
      QU = 6e4;
    let tU = null;

    function JU() {
      const UU = !1,
        [pU, aU] = (0, EU.useState)(!0 === tU);
      return (0, EU.useEffect)((() => {
        let UU = !0;
        return (0, GU.v)(PU.$, {
          maxAgeMs: QU
        }).catch((() => null)).then((pU => {
          tU = null !== pU && void 0 !== pU ? pU : tU, UU && aU(!0 === tU)
        })), () => {
          UU = !1
        }
      }), [UU]), pU
    }

    function yU() {
      var UU, pU;
      return null !== (UU = null === (pU = xU(dU.d)) || void 0 === pU ? void 0 : pU.price) && void 0 !== UU ? UU : null
    }

    function kU(UU, pU, aU, cU) {
      const {
        t: XU
      } = (0, lU.J)(), [HU, sU] = (0, EU.useState)(!1), [hU, DU] = (0, EU.useState)(!1), vU = cU && "open" === (null === UU || void 0 === UU ? void 0 : UU[0]) ? UU[1] : null, AU = cU && "pending" === (null === UU || void 0 === UU ? void 0 : UU[0]);
      (0, EU.useEffect)((() => {
        if (!cU) return;
        pU.showAddMap(!0);
        const UU = setInterval((() => {
          pU.showAddMap(!0)
        }), eU);
        return () => {
          clearInterval(UU), pU.showAddMap(!1)
        }
      }), [cU, pU]), (0, EU.useEffect)((() => {
        if (!hU) return;
        const UU = setTimeout((() => {
          DU(!1)
        }), zU.c);
        return () => {
          clearTimeout(UU)
        }
      }), [hU, UU]);
      const nU = AU || void 0 !== UU && null !== UU && "open" !== UU[0];
      (0, EU.useEffect)((() => {
        nU && hU && DU(!1)
      }), [nU, hU]), (0, EU.useEffect)((() => {
        null === vU && sU(!1)
      }), [vU]);
      return {
        maps: vU,
        adding: AU || hU,
        pickerOpen: HU && null !== vU,
        pressAdd: () => {
          (0, BU.d)({
            id: "map_vote.add_map"
          }), sU(!0)
        },
        pressBack: () => {
          (0, BU.d)({
            id: "map_vote.add_map_back"
          }), sU(!1)
        },
        buy: UU => {
          const [EU, cU, HU] = UU;
          (0, BU.d)({
            id: "map_vote.add_map_pick",
            value: EU
          });
          const hU = oU();
          YU(dU.d, XU("mapPick:confirmTitle", {
            map: cU
          }), (0, jU.jsx)(mU, {
            name: cU,
            src: `/textures/games/${aU}/${HU}`
          })).then((UU => {
            (0, BU.d)({
              id: "map_vote.add_map_confirm",
              value: null !== UU ? "buy" : null !== hU && void 0 !== hU ? hU : "unknown"
            }), null !== UU && (sU(!1), DU(!0), pU.addMap(EU, UU))
          }))
        }
      }
    }

    function oU() {
      var UU, pU;
      const aU = null !== (UU = null === (pU = iU.premiumCurrencyWalletStore.getState().data) || void 0 === pU ? void 0 : pU.balance) && void 0 !== UU ? UU : null,
        EU = yU();
      return null === aU || null === EU ? null : aU < EU ? "short" : "decline"
    }

    function gU(UU) {
      const pU = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        UU && !pU.current && (pU.current = !0, (0, BU.d)({
          id: "map_vote.add_map_shown"
        }))
      }), [UU])
    }

    function mU(UU) {
      let {
        name: pU,
        src: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)();
      return (0, jU.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, jU.jsx)("img", {
          alt: "",
          src: aU
        }), (0, jU.jsx)("div", {
          className: "MapAddConfirmName",
          children: pU
        }), (0, jU.jsx)("div", {
          className: "MapAddConfirmText",
          children: EU("mapPick:confirmText")
        })]
      })
    }

    function wU(UU) {
      let {
        price: pU
      } = UU;
      return (0, jU.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, jU.jsx)(NU.n, {}), pU]
      })
    }

    function OU(UU) {
      let {
        adding: pU,
        price: aU,
        onOpen: EU
      } = UU;
      const {
        t: cU
      } = (0, lU.J)();
      return (0, jU.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: pU,
        ...(0, RU.f)(EU, "pointerup"),
        children: [(0, jU.jsx)(sU.d, {
          name: "plus"
        }), cU(pU ? "mapPick:adding" : "mapPick:addMapShort"), !pU && (0, jU.jsx)(wU, {
          price: aU
        })]
      })
    }

    function Up(UU) {
      let {
        maps: pU,
        imageDir: aU,
        onPick: EU,
        onBack: cU
      } = UU;
      const {
        t: XU
      } = (0, lU.J)();
      return (0, jU.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, jU.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, jU.jsx)("span", {
            className: "MapVoteTitle",
            children: XU("mapPick:pickTitle")
          }), (0, jU.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, RU.f)(cU, "pointerup"),
            children: [(0, jU.jsx)(sU.d, {
              name: "arrow-left"
            }), XU("mapPick:back")]
          })]
        }), (0, jU.jsx)("div", {
          className: "MapAddPickerMaps",
          children: pU.map((UU => {
            const [pU, cU, XU] = UU;
            return (0, jU.jsx)(pp, {
              name: cU,
              src: `/textures/games/${aU}/${XU}`,
              onPick: () => {
                EU(UU)
              }
            }, pU)
          }))
        })]
      })
    }

    function pp(UU) {
      let {
        name: pU,
        src: aU,
        onPick: cU
      } = UU;
      const [XU, dU] = (0, EU.useState)(!1);
      return (0, jU.jsxs)(nU.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, RU.f)(cU, "pointerup"),
        children: [(0, jU.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !XU && (0, jU.jsx)("img", {
            alt: "",
            src: aU,
            onError: () => {
              dU(!0)
            }
          })
        }), (0, jU.jsx)("span", {
          className: "MapAddPickerMapName",
          children: pU
        })]
      })
    }

    function ap(UU) {
      var pU;
      let {
        addedBy: aU
      } = UU;
      const {
        t: EU
      } = (0, lU.J)(), cU = null === (pU = (0, qU.l)("players").byId[aU]) || void 0 === pU ? void 0 : pU.name, XU = cU ? EU("mapPick:addedBy", {
        player: (0, SU.d)(cU, LU.gameBridge.latest("hiddenPlayerNames"))
      }) : EU("mapPick:addedTag");
      return (0, jU.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, jU.jsx)(sU.d, {
          name: "plus"
        }), (0, jU.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: XU
        })]
      })
    }
    var Ep = aU(66732);
    const cp = "mapVoteStrip",
      Xp = 8;

    function dp() {
      const UU = (0, rU.t)();
      return 1 === UU.length && UU[0] === cp && ((0, rU.w)(cp), !0)
    }

    function Hp(UU) {
      var pU, aU, cU, AU, MU;
      let {
        maps: rU,
        myVoteWeight: qU,
        votes: PU,
        imageDir: IU,
        mutationLabel: ZU,
        className: xU,
        mapAdd: zU
      } = UU;
      const {
        t: BU
      } = (0, lU.J)(), uU = qU > 1, YU = (0, DU.f)(), NU = !uU && YU, [LU, GU] = (0, EU.useState)(null), SU = (0, CU.e)(FU.c, PU.getView()), {
        isTouchScreen: iU,
        loadingOverlayVisible: eU
      } = (0, fU.o)(["isTouchScreen", "loadingOverlayVisible"]), QU = (0, WU.n)().length > 0, tU = (0, Ep.h)(LU, iU), oU = JU(), mU = kU(zU, PU, IU, oU), wU = yU(), pp = oU && null !== wU && (null !== mU.maps || mU.adding);
      gU(pp && !mU.adding && !SU.hidden && !eU && !QU);
      const ap = (0, bU.b)(),
        Xp = !iU && !SU.hidden && !QU && !ap;
      (0, VU.e)(!0, Xp, cp, !0);
      const Hp = Xp && !eU;
      (0, EU.useEffect)((() => {
        if (!Hp) return;
        const UU = UU => {
          var pU;
          UU.isTrusted && "mouse" === UU.pointerType && UU.target === (null === (pU = (0, TU.Bb)().gameRender()) || void 0 === pU ? void 0 : pU.canvas) && dp() && PU.setHidden(!0)
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [Hp, PU]);
      const hp = NU && !eU;
      (0, EU.useEffect)((() => {
        hp && (0, vU.f)()
      }), [hp]);
      const Dp = null !== (pU = null !== (aU = SU.pending) && void 0 !== aU ? aU : null === (cU = rU.find((UU => UU[6]))) || void 0 === cU ? void 0 : cU[0]) && void 0 !== pU ? pU : null,
        vp = null !== (AU = null === (MU = rU.find((UU => UU[0] === Dp))) || void 0 === MU ? void 0 : MU[1]) && void 0 !== AU ? AU : null;
      return eU ? null : SU.hidden ? (0, jU.jsx)(HU.d, {
        children: (0, jU.jsxs)(nU.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, RU.f)((() => {
            PU.setHidden(!1)
          }), "pointerup"),
          children: [(0, jU.jsx)("span", {
            className: "MapVoteChipLabel",
            children: BU("clientGameLobby:mapVote")
          }), (0, jU.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== vp && void 0 !== vp ? vp : BU("clientGameLobby:notVoted")
          }), !iU && (0, jU.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [BU("clientGameLobby:voteInShop"), (0, jU.jsx)(KU.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, jU.jsx)(sU.d, {
            name: "angle-up"
          })]
        })
      }) : (0, jU.jsx)("div", {
        className: XU()("MapVoteOverlay", {
          Touch: iU
        }),
        style: null === tU ? void 0 : {
          top: tU.top,
          height: tU.bottom - tU.top
        },
        children: (0, jU.jsxs)(nU.e, {
          level: 3,
          surface: "hud",
          ref: GU,
          className: XU()("MapVoteStrip", xU, {
            Touch: iU
          }),
          children: [(0, jU.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, jU.jsx)("span", {
              className: "MapVoteTitle",
              children: BU("clientGameLobby:voteTitle")
            }), (0, jU.jsx)("span", {
              className: "MapVoteHint",
              children: BU("clientGameLobby:voteHint")
            }), NU && (0, jU.jsx)(hU.d, {
              title: BU("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, vU.b)("voteStrip")
              }
            }), pp && (0, jU.jsx)(OU, {
              adding: mU.adding,
              price: wU,
              onOpen: () => {
                mU.adding || mU.pressAdd()
              }
            }), (0, jU.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, RU.f)((() => {
                PU.setHidden(!0)
              }), "pointerup"),
              children: [BU("clientGameLobby:hide"), (0, jU.jsx)(sU.d, {
                name: "angle-down"
              })]
            })]
          }), uU && (0, jU.jsx)("div", {
            className: "MapVoteHyperLine",
            children: BU("hyperMapVote:yourVoteCounts")
          }), mU.pickerOpen && null !== mU.maps && (0, jU.jsx)(Up, {
            maps: mU.maps,
            imageDir: IU,
            onPick: mU.buy,
            onBack: mU.pressBack
          }), (0, jU.jsx)("div", {
            className: "MapVoteCards",
            hidden: mU.pickerOpen,
            style: {
              "--map-cards": rU.length
            },
            children: rU.map(((UU, pU) => (0, jU.jsx)(sp, {
              map: UU,
              chance: (0, dU.n)(rU, pU),
              mine: Dp === UU[0],
              onVote: UU => {
                PU.vote(UU), dp()
              },
              showHeads: !iU,
              imageDir: IU,
              mutationLabel: ZU(UU[3]),
              addShown: oU
            }, UU[0])))
          })]
        })
      })
    }

    function sp(UU) {
      let {
        map: pU,
        chance: aU,
        mine: cU,
        onVote: dU,
        showHeads: HU,
        imageDir: hU,
        mutationLabel: DU,
        addShown: vU
      } = UU;
      const {
        t: MU
      } = (0, lU.J)(), [KU, VU, bU, , CU, , , rU, TU, fU] = pU, [WU, qU] = (0, EU.useState)(!1);
      return (0, jU.jsxs)(nU.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: XU()("MapVoteCard", {
          Mine: cU
        }),
        "aria-pressed": cU,
        ...(0, RU.f)((() => {
          cU || dU(KU)
        }), "pointerup"),
        children: [(0, jU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== TU && (0, jU.jsx)(AU.c, {
            game: {
              schematicId: TU
            }
          }), null === TU && !WU && (0, jU.jsx)("img", {
            alt: "",
            src: `/textures/games/${hU}/${bU}`,
            onError: () => {
              qU(!0)
            }
          }), CU && (0, jU.jsx)("span", {
            className: "MapVoteCardNew",
            children: MU("clientGameLobby:new")
          }), fU && vU && (0, jU.jsx)(ap, {
            addedBy: fU
          }), null !== DU && (0, jU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: DU
          }), !cU && (0, jU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: MU("clientGameLobby:vote")
          }), cU && (0, jU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, jU.jsx)(sU.d, {
              name: "check"
            })
          })]
        }), (0, jU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, jU.jsx)("span", {
            className: "MapVoteCardName",
            children: VU
          }), (0, jU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [rU.length, (0, jU.jsx)(sU.d, {
              name: "user"
            })]
          })]
        }), (0, jU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, jU.jsx)("i", {
            style: {
              width: `${aU}%`
            }
          })
        }), (0, jU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [HU && (0, jU.jsx)(hp, {
            voters: rU
          }), (0, jU.jsx)("span", {
            className: "MapVoteCardChance",
            children: MU("clientGameLobby:chance", {
              percent: aU
            })
          })]
        })]
      })
    }

    function hp(UU) {
      let {
        voters: pU
      } = UU;
      const aU = (0, qU.l)("players");
      return (0, jU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: pU.slice(0, Xp).map((UU => {
          var pU;
          const EU = null === (pU = aU.byId[UU]) || void 0 === pU ? void 0 : pU.cosmetics;
          return EU && (0, jU.jsx)(MU.e, {
            cosmetics: EU
          }, UU)
        }))
      })
    }
  },
  66690: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => nU,
      c: () => KU,
      d: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(1651),
      HU = aU(2018),
      sU = aU(7812),
      hU = aU(8772),
      DU = aU(5128),
      vU = aU(66694),
      AU = aU(1455);

    function nU(UU) {
      let {
        titleId: pU,
        title: aU,
        meta: EU,
        leading: hU,
        className: vU,
        children: nU,
        footer: MU
      } = UU;
      return (0, AU.jsx)(sU.e, {
        close: DU.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, AU.jsxs)(dU.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: cU()("MatchBoard", vU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": pU,
          children: [(0, AU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [hU, (0, AU.jsxs)("h2", {
              id: pU,
              className: "SmallTextBold",
              children: [(0, AU.jsx)(XU.d, {
                name: "list"
              }), aU]
            }), (0, AU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: EU
            }), (0, AU.jsx)(HU.f, {
              className: "MatchBoardClose",
              onClick: DU.p
            })]
          }), (0, AU.jsx)("div", {
            className: "MatchBoardColumns",
            children: nU
          }), MU && (0, AU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: MU
          })]
        })
      })
    }

    function MU(UU) {
      let {
        columns: pU,
        teamStyle: aU,
        rows: EU,
        getRowKey: XU,
        renderRow: HU,
        className: sU,
        card: DU = !1
      } = UU;
      const vU = (0, AU.jsx)(hU.c, {
        className: cU()("MatchBoardTable", {
          Team: void 0 !== aU
        }),
        columns: pU,
        rows: EU,
        getRowKey: XU,
        renderRow: HU
      });
      return DU ? (0, AU.jsx)(dU.e, {
        level: 2,
        surface: "content",
        className: cU()("MatchBoardColumn", sU),
        style: aU,
        children: vU
      }) : (0, AU.jsx)("div", {
        className: cU()("MatchBoardColumn", sU),
        style: aU,
        children: vU
      })
    }

    function KU(UU) {
      let {
        playerId: pU,
        name: aU,
        mine: EU,
        dead: XU,
        values: dU,
        lead: HU,
        note: sU,
        style: hU
      } = UU;
      return (0, AU.jsxs)("tr", {
        className: cU()({
          Mine: EU,
          Dead: XU
        }),
        style: hU,
        children: [(0, AU.jsx)("td", {
          children: (0, AU.jsxs)("span", {
            className: "MatchBoardName",
            children: [HU, (0, AU.jsx)(vU.e, {
              playerId: pU
            }), (0, AU.jsx)("span", {
              className: "MatchBoardNameText",
              children: aU
            }), sU && (0, AU.jsx)("small", {
              className: "MatchBoardNote",
              children: sU
            })]
          })
        }), dU.map(((UU, pU) => (0, AU.jsx)("td", {
          children: UU
        }, pU)))]
      })
    }
  },
  66779: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(1455);
    const HU = 19,
      sU = 2 * Math.PI * HU;

    function hU(UU) {
      let {
        secondsLeft: pU,
        totalSeconds: aU,
        done: EU,
        className: hU
      } = UU;
      const DU = aU > 0 ? Math.min(1, pU / aU) : 0;
      return (0, dU.jsxs)("div", {
        className: cU()("MatchCountdownRing", hU),
        children: [(0, dU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, dU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: HU
          }), (0, dU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: HU,
            strokeDasharray: sU,
            strokeDashoffset: sU * (1 - (EU ? 0 : DU))
          })]
        }), (0, dU.jsxs)("b", {
          className: "FullyFancyText",
          children: [EU && (0, dU.jsx)(XU.d, {
            name: "check"
          }), !EU && pU]
        })]
      })
    }
  },
  66774: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(1932),
      cU = aU(1651),
      XU = aU(66779),
      dU = aU(66694),
      HU = aU(1455);

    function sU(UU) {
      let {
        killerId: pU,
        eyebrow: aU,
        title: sU,
        detail: hU,
        state: DU
      } = UU;
      return (0, HU.jsxs)(cU.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== pU && (0, HU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, HU.jsx)(dU.e, {
            playerId: pU
          })
        }), null === pU && (0, HU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, HU.jsx)(EU.d, {
            name: "skull"
          })
        }), (0, HU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [aU && (0, HU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: aU
          }), (0, HU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: sU
          }), hU && (0, HU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: hU
          })]
        }), (0, HU.jsx)(XU.b, {
          secondsLeft: DU.secondsLeft,
          totalSeconds: DU.totalSeconds,
          done: DU.alive || DU.secondsLeft <= 0
        })]
      })
    }
  },
  66765: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(76),
      cU = aU(5128);

    function XU(UU) {
      (0, EU.useEffect)((() => {
        if (!UU) return;
        const pU = (0, cU.J)(cU.D);
        return () => {
          pU(), (0, cU.n)()
        }
      }), [UU])
    }
  },
  66761: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => dU
    });
    var EU = aU(76);
    const cU = 3e3;

    function XU(UU, pU) {
      return UU >= pU - cU
    }

    function dU(UU, pU) {
      var aU;
      const cU = (0, EU.useRef)(performance.now()),
        dU = (0, EU.useRef)(pU);
      !pU && dU.current && (cU.current = performance.now()), dU.current = pU;
      const HU = (0, EU.useRef)(null);
      return UU && XU(UU.at, cU.current) && (HU.current = {
        diedAt: cU.current,
        wire: UU.wire
      }), (null === (aU = HU.current) || void 0 === aU ? void 0 : aU.diedAt) === cU.current ? HU.current.wire : null
    }
  },
  66745: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(66725);
    const cU = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function XU(UU, pU) {
      (0, EU.d)(null === pU ? null : UU, pU, cU)
    }
  },
  66753: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      const [pU, aU] = (0, EU.useReducer)((UU => UU + 1), 0);
      (0, EU.useEffect)((() => {
        const pU = UU - performance.now();
        if (0 === UU || pU <= 0) return;
        const EU = window.setTimeout(aU, Math.ceil(pU));
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU, pU])
    }
  },
  66682: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      e: () => XU,
      i: () => dU,
      m: () => EU,
      n: () => cU
    });
    const EU = "lobbyMapVote";

    function cU(UU, pU) {
      const aU = UU.reduce(((UU, pU) => UU + pU[5]), 0);
      return 0 === aU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[pU][5] / aU * 100)
    }
    const XU = "lobbyMapAdd",
      dU = "lobbyMapAddShown",
      HU = "addMapToVote"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);