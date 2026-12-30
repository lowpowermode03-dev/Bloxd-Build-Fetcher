export const id = 144;
export const ids = [144];
export const modules = {
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39814: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK
    });
    var pK = iK(1574),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2004),
      VK = iK(1998),
      rK = iK(2938),
      QK = iK(2713),
      WK = iK(1368);

    function UK(KK) {
      return Array.isArray(KK) ? KK.map((KK => "object" === typeof KK && "style" in KK && KK.style ? {
        ...KK,
        style: {
          ...KK.style,
          colour: void 0,
          color: void 0
        }
      } : KK)) : KK
    }

    function vK(KK) {
      var wK, iK;
      let {
        title: aK,
        buttonText: vK,
        onClick: sK,
        analyticsClick: jK,
        touchPressOn: tK,
        compact: RK = !1
      } = KK;
      return (0, WK.jsxs)(pK.d, {
        level: 2,
        className: AK()("ShopHyperOffer", {
          Compact: RK
        }),
        "data-pad-focusable": !0,
        ...(0, XK.getAnalyticsClickAttributes)(jK),
        ...tK ? (0, VK.g)(sK, tK) : {
          onClick: sK
        },
        children: [(0, WK.jsx)(rK.c, {
          className: "ShopHyperOfferLogo"
        }), (0, WK.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, WK.jsx)(QK.b, {
            text: null !== (wK = UK(aK)) && void 0 !== wK ? wK : ""
          })
        }), !RK && void 0 !== vK && (0, WK.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, WK.jsx)(QK.b, {
            text: null !== (iK = UK(vK)) && void 0 !== iK ? iK : ""
          })
        })]
      })
    }
  },
  8734: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1368);

    function VK(KK) {
      let {
        columns: wK,
        rows: iK,
        getRowKey: aK,
        renderRow: VK,
        className: rK,
        style: QK
      } = KK;
      return (0, XK.jsxs)("table", {
        className: AK()("Table", rK),
        style: QK,
        children: [(0, XK.jsx)("thead", {
          children: (0, XK.jsx)("tr", {
            children: wK.map((KK => (0, XK.jsx)("th", {
              children: KK.header
            }, KK.key)))
          })
        }), (0, XK.jsx)("tbody", {
          children: iK.map(((KK, wK) => (0, XK.jsx)(pK.Fragment, {
            children: VK(KK, wK)
          }, aK(KK))))
        })]
      })
    }
  },
  42746: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => QK,
      E: () => sK,
      d: () => WK,
      g: () => jK,
      k: () => AK,
      n: () => RK,
      o: () => VK,
      r: () => vK,
      t: () => rK,
      x: () => cK
    });
    var pK = iK(29),
      aK = iK(1787);
    const AK = "clientGameKillfeedChanged";
    let XK = null;

    function VK() {
      return (0, aK.f)() ? null : XK
    }

    function rK() {
      pK.m.OU(AK)
    }

    function QK(KK) {
      return XK = KK, rK(), () => {
        XK === KK && (XK = null, rK())
      }
    }
    const WK = "clientGameBesideCornerChanged";
    let UK = !1;

    function vK() {
      return !(0, aK.f)() && UK
    }

    function sK() {
      return UK = !0, pK.m.OU(WK), () => {
        UK = !1, pK.m.OU(WK)
      }
    }
    const jK = "clientGameHeldItemLabelChanged";
    let tK = null;

    function RK() {
      return (0, aK.f)() ? null : tK
    }

    function cK(KK) {
      return tK = KK, pK.m.OU(jK), () => {
        tK === KK && (tK = null, pK.m.OU(jK))
      }
    }
  },
  66105: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => XK
    });
    var pK = iK(29),
      aK = iK(1910);
    class AK {
      constructor(KK, wK) {
        this.sliceEvent = KK, this.slices = wK, this.seq = 0
      }
      get(KK) {
        return this.slices[KK]
      }
      set(KK, wK) {
        this.slices[KK] = wK, pK.m.OU(this.sliceEvent(KK), wK, !0)
      }
      entry(KK) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: KK
        }
      }
    }

    function XK(KK, wK) {
      return (0, aK.d)(KK.sliceEvent(wK), (() => KK.get(wK)))
    }
  },
  66165: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(42830),
      XK = iK(1368);

    function VK(KK) {
      let {
        place: wK,
        hidden: iK = !1,
        children: pK
      } = KK;
      return "OverHotbar" !== wK ? (0, XK.jsx)("div", {
        className: aK()("ClientGameCentreSlot", wK, {
          Hidden: iK
        }),
        children: pK
      }) : (0, XK.jsx)(AK.g, {
        children: (0, XK.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, XK.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: pK
          })
        })
      })
    }
  },
  66082: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => rK
    });
    var pK = iK(66091),
      aK = iK(45804),
      AK = iK(29);
    const XK = "clientGame:mapVote";
    class VK {
      constructor(KK, wK) {
        this.OU = KK, this.api = wK, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = KK => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: KK
          }), this.flush()
        }, this.addMap = (KK, wK) => {
          this.api.sendMessageToServer(pK.g, {
            lobbyMapKey: KK,
            shownPrice: wK
          })
        }, this.showAddMap = KK => {
          this.api.sendMessageToServer(pK.j, {
            shown: KK
          })
        }, this.setHidden = KK => {
          this.set({
            ...this.view,
            hidden: KK
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(KK) {
        const wK = KK.map((KK => KK[0])).join("\n");
        if (wK !== this.cardsKey) return this.cardsKey = wK, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const iK = this.view.pending;
        if (null === iK) return;
        const pK = KK.find((KK => KK[0] === iK));
        (!pK || pK[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const KK = this.view.pending;
        this.unsent && null !== KK && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(pK.l, {
          lobbyMapKey: KK
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== KK || this.set({
            ...this.view,
            pending: null
          })
        }), aK.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(KK) {
        this.view = KK, this.OU(KK)
      }
    }

    function rK(KK) {
      return new VK((KK => {
        AK.m.OU(XK, KK, !0)
      }), KK)
    }
  },
  66153: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pw
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(66091),
      VK = iK(42830),
      rK = iK(1884),
      QK = iK(39814),
      WK = iK(2833),
      UK = iK(2820),
      vK = iK(8732),
      sK = iK(1574),
      jK = iK(3745),
      tK = iK(2720),
      RK = iK(7692),
      cK = iK(6118),
      PK = iK(1966),
      uK = iK(1610),
      YK = iK(1616),
      qK = iK(26),
      gK = iK(1342),
      IK = iK(2796),
      LK = iK(1496),
      HK = iK(1998),
      hK = iK(66082),
      NK = iK(1774),
      bK = iK(137);
    const CK = {
      [XK.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: NK.S
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function DK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CK;
      return null !== (wK = (0, bK.b)(iK, KK)) && void 0 !== wK ? wK : null
    }
    var JK = iK(45804),
      MK = iK(2305),
      OK = iK(5535);
    var dK = iK(4942),
      fK = iK(2742),
      eK = iK(1736),
      oK = iK(1552),
      FK = iK(5454),
      ZK = iK(1368);
    const xK = 1e4,
      yK = 6e4;
    let zK = null;

    function SK() {
      var KK, wK;
      return null !== (KK = null === (wK = DK(XK.c)) || void 0 === wK ? void 0 : wK.price) && void 0 !== KK ? KK : null
    }

    function mK(KK, wK, iK, aK) {
      const {
        t: AK
      } = (0, LK.C)(), [VK, rK] = (0, pK.useState)(!1), [QK, WK] = (0, pK.useState)(!1), UK = aK && "open" === (null === KK || void 0 === KK ? void 0 : KK[0]) ? KK[1] : null, vK = aK && "pending" === (null === KK || void 0 === KK ? void 0 : KK[0]);
      (0, pK.useEffect)((() => {
        if (!aK) return;
        wK.showAddMap(!0);
        const KK = setInterval((() => {
          wK.showAddMap(!0)
        }), xK);
        return () => {
          clearInterval(KK), wK.showAddMap(!1)
        }
      }), [aK, wK]), (0, pK.useEffect)((() => {
        if (!QK) return;
        const KK = setTimeout((() => {
          WK(!1)
        }), JK.c);
        return () => {
          clearTimeout(KK)
        }
      }), [QK, KK]);
      const sK = vK || void 0 !== KK && null !== KK && "open" !== KK[0];
      (0, pK.useEffect)((() => {
        sK && QK && WK(!1)
      }), [sK, QK]), (0, pK.useEffect)((() => {
        null === UK && rK(!1)
      }), [UK]);
      return {
        maps: UK,
        adding: vK || QK,
        pickerOpen: VK && null !== UK,
        pressAdd: () => {
          (0, MK.d)({
            id: "map_vote.add_map"
          }), rK(!0)
        },
        pressBack: () => {
          (0, MK.d)({
            id: "map_vote.add_map_back"
          }), rK(!1)
        },
        buy: KK => {
          const [pK, aK, VK] = KK;
          (0, MK.d)({
            id: "map_vote.add_map_pick",
            value: pK
          });
          const QK = function() {
            var KK, wK;
            const iK = null !== (KK = null === (wK = FK.premiumCurrencyWalletStore.getState().data) || void 0 === wK ? void 0 : wK.balance) && void 0 !== KK ? KK : null,
              pK = SK();
            if (null === iK || null === pK) return null;
            return iK < pK ? "short" : "decline"
          }();
          (async function(KK, wK, iK) {
            const pK = DK(KK);
            return null === pK ? null : await (0, OK.j)(wK, iK, pK.price, `inGameItem:${KK}`) ? pK.price : null
          })(XK.c, AK("mapPick:confirmTitle", {
            map: aK
          }), (0, ZK.jsx)(TK, {
            name: aK,
            src: `/textures/games/${iK}/${VK}`
          })).then((KK => {
            (0, MK.d)({
              id: "map_vote.add_map_confirm",
              value: null !== KK ? "buy" : null !== QK && void 0 !== QK ? QK : "unknown"
            }), null !== KK && (rK(!1), WK(!0), wK.addMap(pK, KK))
          }))
        }
      }
    }

    function TK(KK) {
      let {
        name: wK,
        src: iK
      } = KK;
      const {
        t: pK
      } = (0, LK.C)();
      return (0, ZK.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, ZK.jsx)("img", {
          alt: "",
          src: iK
        }), (0, ZK.jsx)("div", {
          className: "MapAddConfirmName",
          children: wK
        }), (0, ZK.jsx)("div", {
          className: "MapAddConfirmText",
          children: pK("mapPick:confirmText")
        })]
      })
    }

    function GK(KK) {
      let {
        price: wK
      } = KK;
      return (0, ZK.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, ZK.jsx)(dK.n, {}), wK]
      })
    }

    function EK(KK) {
      let {
        adding: wK,
        price: iK,
        onOpen: pK
      } = KK;
      const {
        t: aK
      } = (0, LK.C)();
      return (0, ZK.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: wK,
        ...(0, HK.g)(pK, "pointerup"),
        children: [(0, ZK.jsx)(rK.b, {
          name: "plus"
        }), aK(wK ? "mapPick:adding" : "mapPick:addMapShort"), !wK && (0, ZK.jsx)(GK, {
          price: iK
        })]
      })
    }

    function kK(KK) {
      let {
        maps: wK,
        imageDir: iK,
        onPick: pK,
        onBack: aK
      } = KK;
      const {
        t: AK
      } = (0, LK.C)();
      return (0, ZK.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, ZK.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, ZK.jsx)("span", {
            className: "MapVoteTitle",
            children: AK("mapPick:pickTitle")
          }), (0, ZK.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, HK.g)(aK, "pointerup"),
            children: [(0, ZK.jsx)(rK.b, {
              name: "arrow-left"
            }), AK("mapPick:back")]
          })]
        }), (0, ZK.jsx)("div", {
          className: "MapAddPickerMaps",
          children: wK.map((KK => {
            const [wK, aK, AK] = KK;
            return (0, ZK.jsx)(lK, {
              name: aK,
              src: `/textures/games/${iK}/${AK}`,
              onPick: () => {
                pK(KK)
              }
            }, wK)
          }))
        })]
      })
    }

    function lK(KK) {
      let {
        name: wK,
        src: iK,
        onPick: aK
      } = KK;
      const [AK, XK] = (0, pK.useState)(!1);
      return (0, ZK.jsxs)(sK.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, HK.g)(aK, "pointerup"),
        children: [(0, ZK.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !AK && (0, ZK.jsx)("img", {
            alt: "",
            src: iK,
            onError: () => {
              XK(!0)
            }
          })
        }), (0, ZK.jsx)("span", {
          className: "MapAddPickerMapName",
          children: wK
        })]
      })
    }

    function nK(KK) {
      var wK;
      let {
        addedBy: iK
      } = KK;
      const {
        t: pK
      } = (0, LK.C)(), aK = null === (wK = (0, IK.k)("players").byId[iK]) || void 0 === wK ? void 0 : wK.name, AK = aK ? pK("mapPick:addedBy", {
        player: (0, oK.g)(aK, fK.gameBridge.latest("hiddenPlayerNames"))
      }) : pK("mapPick:addedTag");
      return (0, ZK.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, ZK.jsx)(rK.b, {
          name: "plus"
        }), (0, ZK.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: AK
        })]
      })
    }
    var BK = iK(66151);
    const Kw = "mapVoteStrip",
      ww = 8;

    function iw() {
      const KK = (0, uK.q)();
      return 1 === KK.length && KK[0] === Kw && ((0, uK.s)(Kw), !0)
    }

    function pw(KK) {
      var wK, iK, aK, vK, jK;
      let {
        maps: uK,
        myVoteWeight: IK,
        votes: bK,
        imageDir: CK,
        mutationLabel: DK,
        className: JK,
        mapAdd: OK
      } = KK;
      const {
        t: dK
      } = (0, LK.C)(), fK = IK > 1, oK = (0, WK.f)(), FK = !fK && oK, [xK, TK] = (0, pK.useState)(null), GK = (0, PK.i)(hK.b, bK.getView()), {
        isTouchScreen: lK,
        loadingOverlayVisible: nK
      } = (0, qK.t)(["isTouchScreen", "loadingOverlayVisible"]), ww = (0, gK.o)().length > 0, pw = (0, BK.g)(xK, lK), Aw = function() {
        const KK = !1,
          [wK, iK] = (0, pK.useState)(!0 === zK);
        return (0, pK.useEffect)((() => {
          let KK = !0;
          return (0, eK.p)(NK.S, {
            maxAgeMs: yK
          }).catch((() => null)).then((wK => {
            zK = null !== wK && void 0 !== wK ? wK : zK, KK && iK(!0 === zK)
          })), () => {
            KK = !1
          }
        }), [KK]), wK
      }(), Xw = mK(OK, bK, CK, Aw), Vw = SK(), rw = Aw && null !== Vw && (null !== Xw.maps || Xw.adding);
      ! function(KK) {
        const wK = (0, pK.useRef)(!1);
        (0, pK.useEffect)((() => {
          KK && !wK.current && (wK.current = !0, (0, MK.d)({
            id: "map_vote.add_map_shown"
          }))
        }), [KK])
      }(rw && !Xw.adding && !GK.hidden && !nK && !ww);
      const Qw = (0, cK.c)(),
        Ww = !lK && !GK.hidden && !ww && !Qw;
      (0, RK.b)(!0, Ww, Kw, !0);
      const Uw = Ww && !nK;
      (0, pK.useEffect)((() => {
        if (!Uw) return;
        const KK = KK => {
          var wK;
          KK.isTrusted && "mouse" === KK.pointerType && KK.target === (null === (wK = (0, YK.sb)().gameRender()) || void 0 === wK ? void 0 : wK.canvas) && iw() && bK.setHidden(!0)
        };
        return window.addEventListener("pointerdown", KK, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", KK, {
            capture: !0
          })
        }
      }), [Uw, bK]);
      const vw = FK && !nK;
      (0, pK.useEffect)((() => {
        vw && (0, UK.i)()
      }), [vw]);
      const sw = null !== (wK = null !== (iK = GK.pending) && void 0 !== iK ? iK : null === (aK = uK.find((KK => KK[6]))) || void 0 === aK ? void 0 : aK[0]) && void 0 !== wK ? wK : null,
        jw = null !== (vK = null === (jK = uK.find((KK => KK[0] === sw))) || void 0 === jK ? void 0 : jK[1]) && void 0 !== vK ? vK : null;
      return nK ? null : GK.hidden ? (0, ZK.jsx)(VK.g, {
        children: (0, ZK.jsxs)(sK.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, HK.g)((() => {
            bK.setHidden(!1)
          }), "pointerup"),
          children: [(0, ZK.jsx)("span", {
            className: "MapVoteChipLabel",
            children: dK("clientGameLobby:mapVote")
          }), (0, ZK.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== jw && void 0 !== jw ? jw : dK("clientGameLobby:notVoted")
          }), !lK && (0, ZK.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [dK("clientGameLobby:voteInShop"), (0, ZK.jsx)(tK.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ZK.jsx)(rK.b, {
            name: "angle-up"
          })]
        })
      }) : (0, ZK.jsx)("div", {
        className: AK()("MapVoteOverlay", {
          Touch: lK
        }),
        style: null === pw ? void 0 : {
          top: pw.top,
          height: pw.bottom - pw.top
        },
        children: (0, ZK.jsxs)(sK.d, {
          level: 3,
          surface: "hud",
          ref: TK,
          className: AK()("MapVoteStrip", JK, {
            Touch: lK
          }),
          children: [(0, ZK.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ZK.jsx)("span", {
              className: "MapVoteTitle",
              children: dK("clientGameLobby:voteTitle")
            }), (0, ZK.jsx)("span", {
              className: "MapVoteHint",
              children: dK("clientGameLobby:voteHint")
            }), FK && (0, ZK.jsx)(QK.b, {
              title: dK("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, UK.e)("voteStrip")
              }
            }), rw && (0, ZK.jsx)(EK, {
              adding: Xw.adding,
              price: Vw,
              onOpen: () => {
                Xw.adding || Xw.pressAdd()
              }
            }), (0, ZK.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, HK.g)((() => {
                bK.setHidden(!0)
              }), "pointerup"),
              children: [dK("clientGameLobby:hide"), (0, ZK.jsx)(rK.b, {
                name: "angle-down"
              })]
            })]
          }), fK && (0, ZK.jsx)("div", {
            className: "MapVoteHyperLine",
            children: dK("hyperMapVote:yourVoteCounts")
          }), Xw.pickerOpen && null !== Xw.maps && (0, ZK.jsx)(kK, {
            maps: Xw.maps,
            imageDir: CK,
            onPick: Xw.buy,
            onBack: Xw.pressBack
          }), (0, ZK.jsx)("div", {
            className: "MapVoteCards",
            hidden: Xw.pickerOpen,
            style: {
              "--map-cards": uK.length
            },
            children: uK.map(((KK, wK) => (0, ZK.jsx)(aw, {
              map: KK,
              chance: (0, XK.n)(uK, wK),
              mine: sw === KK[0],
              onVote: KK => {
                bK.vote(KK), iw()
              },
              showHeads: !lK,
              imageDir: CK,
              mutationLabel: DK(KK[3]),
              addShown: Aw
            }, KK[0])))
          })]
        })
      })
    }

    function aw(KK) {
      let {
        map: wK,
        chance: iK,
        mine: aK,
        onVote: XK,
        showHeads: VK,
        imageDir: QK,
        mutationLabel: WK,
        addShown: UK
      } = KK;
      const {
        t: jK
      } = (0, LK.C)(), [tK, RK, cK, , PK, , , uK, YK, qK] = wK, [gK, IK] = (0, pK.useState)(!1);
      return (0, ZK.jsxs)(sK.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: AK()("MapVoteCard", {
          Mine: aK
        }),
        "aria-pressed": aK,
        ...(0, HK.g)((() => {
          aK || XK(tK)
        }), "pointerup"),
        children: [(0, ZK.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== YK && (0, ZK.jsx)(vK.d, {
            game: {
              schematicId: YK
            }
          }), null === YK && !gK && (0, ZK.jsx)("img", {
            alt: "",
            src: `/textures/games/${QK}/${cK}`,
            onError: () => {
              IK(!0)
            }
          }), PK && (0, ZK.jsx)("span", {
            className: "MapVoteCardNew",
            children: jK("clientGameLobby:new")
          }), qK && UK && (0, ZK.jsx)(nK, {
            addedBy: qK
          }), null !== WK && (0, ZK.jsx)("span", {
            className: "MapVoteCardMutation",
            children: WK
          }), !aK && (0, ZK.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: jK("clientGameLobby:vote")
          }), aK && (0, ZK.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ZK.jsx)(rK.b, {
              name: "check"
            })
          })]
        }), (0, ZK.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ZK.jsx)("span", {
            className: "MapVoteCardName",
            children: RK
          }), (0, ZK.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [uK.length, (0, ZK.jsx)(rK.b, {
              name: "user"
            })]
          })]
        }), (0, ZK.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ZK.jsx)("i", {
            style: {
              width: `${iK}%`
            }
          })
        }), (0, ZK.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [VK && (0, ZK.jsx)(Aw, {
            voters: uK
          }), (0, ZK.jsx)("span", {
            className: "MapVoteCardChance",
            children: jK("clientGameLobby:chance", {
              percent: iK
            })
          })]
        })]
      })
    }

    function Aw(KK) {
      let {
        voters: wK
      } = KK;
      const iK = (0, IK.k)("players");
      return (0, ZK.jsx)("span", {
        className: "MapVoteCardHeads",
        children: wK.slice(0, ww).map((KK => {
          var wK;
          const pK = null === (wK = iK.byId[KK]) || void 0 === wK ? void 0 : wK.cosmetics;
          return pK && (0, ZK.jsx)(jK.b, {
            cosmetics: pK
          }, KK)
        }))
      })
    }
  },
  66097: (KK, wK, iK) => {
    iK.d(wK, {
      f: () => sK,
      c: () => tK,
      d: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1574),
      VK = iK(1974),
      rK = iK(7700),
      QK = iK(8734),
      WK = iK(5036),
      UK = iK(66101),
      vK = iK(1368);

    function sK(KK) {
      let {
        titleId: wK,
        title: iK,
        meta: pK,
        leading: QK,
        className: UK,
        children: sK,
        footer: jK
      } = KK;
      return (0, vK.jsx)(rK.b, {
        close: WK.l,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, vK.jsxs)(XK.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: aK()("MatchBoard", UK),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": wK,
          children: [(0, vK.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [QK, (0, vK.jsxs)("h2", {
              id: wK,
              className: "SmallTextBold",
              children: [(0, vK.jsx)(AK.b, {
                name: "list"
              }), iK]
            }), (0, vK.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: pK
            }), (0, vK.jsx)(VK.j, {
              className: "MatchBoardClose",
              onClick: WK.l
            })]
          }), (0, vK.jsx)("div", {
            className: "MatchBoardColumns",
            children: sK
          }), jK && (0, vK.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: jK
          })]
        })
      })
    }

    function jK(KK) {
      let {
        columns: wK,
        teamStyle: iK,
        rows: pK,
        getRowKey: AK,
        renderRow: VK,
        className: rK,
        card: WK = !1
      } = KK;
      const UK = (0, vK.jsx)(QK.c, {
        className: aK()("MatchBoardTable", {
          Team: void 0 !== iK
        }),
        columns: wK,
        rows: pK,
        getRowKey: AK,
        renderRow: VK
      });
      return WK ? (0, vK.jsx)(XK.d, {
        level: 2,
        surface: "content",
        className: aK()("MatchBoardColumn", rK),
        style: iK,
        children: UK
      }) : (0, vK.jsx)("div", {
        className: aK()("MatchBoardColumn", rK),
        style: iK,
        children: UK
      })
    }

    function tK(KK) {
      let {
        playerId: wK,
        name: iK,
        mine: pK,
        dead: AK,
        values: XK,
        lead: VK,
        note: rK,
        style: QK
      } = KK;
      return (0, vK.jsxs)("tr", {
        className: aK()({
          Mine: pK,
          Dead: AK
        }),
        style: QK,
        children: [(0, vK.jsx)("td", {
          children: (0, vK.jsxs)("span", {
            className: "MatchBoardName",
            children: [VK, (0, vK.jsx)(UK.d, {
              playerId: wK
            }), (0, vK.jsx)("span", {
              className: "MatchBoardNameText",
              children: iK
            }), rK && (0, vK.jsx)("small", {
              className: "MatchBoardNote",
              children: rK
            })]
          })
        }), XK.map(((KK, wK) => (0, vK.jsx)("td", {
          children: KK
        }, wK)))]
      })
    }
  },
  66193: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1368);
    const VK = 19,
      rK = 2 * Math.PI * VK;

    function QK(KK) {
      let {
        secondsLeft: wK,
        totalSeconds: iK,
        done: pK,
        className: QK
      } = KK;
      const WK = iK > 0 ? Math.min(1, wK / iK) : 0;
      return (0, XK.jsxs)("div", {
        className: aK()("MatchCountdownRing", QK),
        children: [(0, XK.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, XK.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: VK
          }), (0, XK.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: VK,
            strokeDasharray: rK,
            strokeDashoffset: rK * (1 - (pK ? 0 : WK))
          })]
        }), (0, XK.jsxs)("b", {
          className: "FullyFancyText",
          children: [pK && (0, XK.jsx)(AK.b, {
            name: "check"
          }), !pK && wK]
        })]
      })
    }
  },
  66188: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK
    });
    var pK = iK(1884),
      aK = iK(1574),
      AK = iK(66193),
      XK = iK(66101),
      VK = iK(1368);

    function rK(KK) {
      let {
        killerId: wK,
        eyebrow: iK,
        title: rK,
        detail: QK,
        state: WK
      } = KK;
      return (0, VK.jsxs)(aK.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== wK && (0, VK.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, VK.jsx)(XK.d, {
            playerId: wK
          })
        }), null === wK && (0, VK.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, VK.jsx)(pK.b, {
            name: "skull"
          })
        }), (0, VK.jsxs)("div", {
          className: "MatchDeathWho",
          children: [iK && (0, VK.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: iK
          }), (0, VK.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: rK
          }), QK && (0, VK.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: QK
          })]
        }), (0, VK.jsx)(AK.d, {
          secondsLeft: WK.secondsLeft,
          totalSeconds: WK.totalSeconds,
          done: WK.alive || WK.secondsLeft <= 0
        })]
      })
    }
  },
  66185: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK
    });
    var pK = iK(59),
      aK = iK(5036);

    function AK(KK) {
      (0, pK.useEffect)((() => {
        if (!KK) return;
        const wK = (0, aK.J)(aK.B);
        return () => {
          wK(), (0, aK.k)()
        }
      }), [KK])
    }
  },
  66179: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      h: () => XK
    });
    var pK = iK(59);
    const aK = 3e3;

    function AK(KK, wK) {
      return KK >= wK - aK
    }

    function XK(KK, wK) {
      var iK;
      const aK = (0, pK.useRef)(performance.now()),
        XK = (0, pK.useRef)(wK);
      !wK && XK.current && (aK.current = performance.now()), XK.current = wK;
      const VK = (0, pK.useRef)(null);
      return KK && AK(KK.at, aK.current) && (VK.current = {
        diedAt: aK.current,
        wire: KK.wire
      }), (null === (iK = VK.current) || void 0 === iK ? void 0 : iK.diedAt) === aK.current ? VK.current.wire : null
    }
  },
  66162: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(66142);
    const aK = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function AK(KK, wK) {
      (0, pK.c)(null === wK ? null : KK, wK, aK)
    }
  },
  66173: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK) {
      const [wK, iK] = (0, pK.useReducer)((KK => KK + 1), 0);
      (0, pK.useEffect)((() => {
        const wK = KK - performance.now();
        if (0 === KK || wK <= 0) return;
        const pK = window.setTimeout(iK, Math.ceil(wK));
        return () => {
          window.clearTimeout(pK)
        }
      }), [KK, wK])
    }
  },
  66091: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      g: () => AK,
      j: () => XK,
      l: () => pK,
      n: () => aK
    });
    const pK = "lobbyMapVote";

    function aK(KK, wK) {
      const iK = KK.reduce(((KK, wK) => KK + wK[5]), 0);
      return 0 === iK ? 0 === KK.length ? 0 : Math.round(100 / KK.length) : Math.round(KK[wK][5] / iK * 100)
    }
    const AK = "lobbyMapAdd",
      XK = "lobbyMapAddShown",
      VK = "addMapToVote"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);