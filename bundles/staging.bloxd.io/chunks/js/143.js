export const id = 143;
export const ids = [143];
export const modules = {
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39825: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ
    });
    var aZ = QZ(1581),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1937),
      yZ = QZ(1935),
      rZ = QZ(2838),
      NZ = QZ(2593),
      gZ = QZ(1395);

    function IZ(ZZ) {
      return Array.isArray(ZZ) ? ZZ.map((ZZ => "object" === typeof ZZ && "style" in ZZ && ZZ.style ? {
        ...ZZ,
        style: {
          ...ZZ.style,
          colour: void 0,
          color: void 0
        }
      } : ZZ)) : ZZ
    }

    function CZ(ZZ) {
      var fZ, QZ;
      let {
        title: sZ,
        buttonText: CZ,
        onClick: KZ,
        analyticsClick: vZ,
        touchPressOn: uZ,
        compact: qZ = !1
      } = ZZ;
      return (0, gZ.jsxs)(aZ.d, {
        level: 2,
        className: GZ()("ShopHyperOffer", {
          Compact: qZ
        }),
        "data-pad-focusable": !0,
        ...(0, pZ.getAnalyticsClickAttributes)(vZ),
        ...uZ ? (0, yZ.f)(KZ, uZ) : {
          onClick: KZ
        },
        children: [(0, gZ.jsx)(rZ.e, {
          className: "ShopHyperOfferLogo"
        }), (0, gZ.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gZ.jsx)(NZ.c, {
            text: null !== (fZ = IZ(sZ)) && void 0 !== fZ ? fZ : ""
          })
        }), !qZ && void 0 !== CZ && (0, gZ.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gZ.jsx)(NZ.c, {
            text: null !== (QZ = IZ(CZ)) && void 0 !== QZ ? QZ : ""
          })
        })]
      })
    }
  },
  8482: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        columns: fZ,
        rows: QZ,
        getRowKey: sZ,
        renderRow: yZ,
        className: rZ,
        style: NZ
      } = ZZ;
      return (0, pZ.jsxs)("table", {
        className: GZ()("Table", rZ),
        style: NZ,
        children: [(0, pZ.jsx)("thead", {
          children: (0, pZ.jsx)("tr", {
            children: fZ.map((ZZ => (0, pZ.jsx)("th", {
              children: ZZ.header
            }, ZZ.key)))
          })
        }), (0, pZ.jsx)("tbody", {
          children: QZ.map(((ZZ, fZ) => (0, pZ.jsx)(aZ.Fragment, {
            children: yZ(ZZ, fZ)
          }, sZ(ZZ))))
        })]
      })
    }
  },
  42808: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => GZ,
      g: () => CZ,
      i: () => yZ,
      m: () => rZ,
      n: () => KZ,
      o: () => NZ
    });
    var aZ = QZ(23),
      sZ = QZ(1756);
    const GZ = "clientGameKillfeedChanged";
    let pZ = null;

    function yZ() {
      return (0, sZ.f)() ? null : pZ
    }

    function rZ() {
      aZ.l.jI(GZ)
    }

    function NZ(ZZ) {
      return pZ = ZZ, rZ(), () => {
        pZ === ZZ && (pZ = null, rZ())
      }
    }
    const gZ = "clientGameHeldItemLabelChanged";
    let IZ = null;

    function CZ() {
      return (0, sZ.f)() ? null : IZ
    }

    function KZ(ZZ) {
      return IZ = ZZ, aZ.l.jI(gZ), () => {
        IZ === ZZ && (IZ = null, aZ.l.jI(gZ))
      }
    }
  },
  66080: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => pZ
    });
    var aZ = QZ(23),
      sZ = QZ(1850);
    class GZ {
      constructor(ZZ, fZ) {
        this.sliceEvent = ZZ, this.slices = fZ, this.seq = 0
      }
      get(ZZ) {
        return this.slices[ZZ]
      }
      set(ZZ, fZ) {
        this.slices[ZZ] = fZ, aZ.l.jI(this.sliceEvent(ZZ), fZ, !0)
      }
      entry(ZZ) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ZZ
        }
      }
    }

    function pZ(ZZ, fZ) {
      return (0, sZ.e)(ZZ.sliceEvent(fZ), (() => ZZ.get(fZ)))
    }
  },
  66132: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(42900),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        place: fZ,
        hidden: QZ = !1,
        children: aZ
      } = ZZ;
      return "OverHotbar" !== fZ ? (0, pZ.jsx)("div", {
        className: sZ()("ClientGameCentreSlot", fZ, {
          Hidden: QZ
        }),
        children: aZ
      }) : (0, pZ.jsx)(GZ.e, {
        children: (0, pZ.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, pZ.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: aZ
          })
        })
      })
    }
  },
  66052: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => rZ
    });
    var aZ = QZ(66061),
      sZ = QZ(45866),
      GZ = QZ(23);
    const pZ = "clientGame:mapVote";
    class yZ {
      constructor(ZZ, fZ) {
        this.jI = ZZ, this.api = fZ, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ZZ => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ZZ
          }), this.flush()
        }, this.addMap = (ZZ, fZ) => {
          this.api.sendMessageToServer(aZ.g, {
            lobbyMapKey: ZZ,
            shownPrice: fZ
          })
        }, this.showAddMap = ZZ => {
          this.api.sendMessageToServer(aZ.h, {
            shown: ZZ
          })
        }, this.setHidden = ZZ => {
          this.set({
            ...this.view,
            hidden: ZZ
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ZZ) {
        const fZ = ZZ.map((ZZ => ZZ[0])).join("\n");
        if (fZ !== this.cardsKey) return this.cardsKey = fZ, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const QZ = this.view.pending;
        if (null === QZ) return;
        const aZ = ZZ.find((ZZ => ZZ[0] === QZ));
        (!aZ || aZ[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ZZ = this.view.pending;
        this.unsent && null !== ZZ && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(aZ.k, {
          lobbyMapKey: ZZ
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ZZ || this.set({
            ...this.view,
            pending: null
          })
        }), sZ.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ZZ) {
        this.view = ZZ, this.jI(ZZ)
      }
    }

    function rZ(ZZ) {
      return new yZ((ZZ => {
        GZ.l.jI(pZ, ZZ, !0)
      }), ZZ)
    }
  },
  66120: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => af
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(66061),
      yZ = QZ(42900),
      rZ = QZ(1829),
      NZ = QZ(39825),
      gZ = QZ(2731),
      IZ = QZ(2717),
      CZ = QZ(8475),
      KZ = QZ(1581),
      vZ = QZ(4500),
      uZ = QZ(2602),
      qZ = QZ(7450),
      zZ = QZ(5803),
      hZ = QZ(1900),
      oZ = QZ(1608),
      nZ = QZ(1614),
      JZ = QZ(20),
      cZ = QZ(1364),
      bZ = QZ(2696),
      AZ = QZ(1509),
      WZ = QZ(1935),
      SZ = QZ(66052),
      LZ = QZ(1736),
      eZ = QZ(155);
    const MZ = {
      [pZ.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: LZ.R
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function XZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MZ;
      return null !== (fZ = (0, eZ.e)(QZ, ZZ)) && void 0 !== fZ ? fZ : null
    }
    var dZ = QZ(45866),
      EZ = QZ(2232),
      tZ = QZ(5125);
    var iZ = QZ(4513),
      HZ = QZ(2637),
      PZ = QZ(1698),
      UZ = QZ(1571),
      kZ = QZ(4988),
      VZ = QZ(1395);
    const DZ = 1e4,
      YZ = 6e4;
    let OZ = null;

    function FZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = XZ(pZ.d)) || void 0 === fZ ? void 0 : fZ.price) && void 0 !== ZZ ? ZZ : null
    }

    function TZ(ZZ, fZ, QZ, sZ) {
      const {
        t: GZ
      } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), [NZ, gZ] = (0, aZ.useState)(!1), IZ = sZ && "open" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]) ? ZZ[1] : null, CZ = sZ && "pending" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]);
      (0, aZ.useEffect)((() => {
        if (!sZ) return;
        fZ.showAddMap(!0);
        const ZZ = setInterval((() => {
          fZ.showAddMap(!0)
        }), DZ);
        return () => {
          clearInterval(ZZ), fZ.showAddMap(!1)
        }
      }), [sZ, fZ]), (0, aZ.useEffect)((() => {
        if (!NZ) return;
        const ZZ = setTimeout((() => {
          gZ(!1)
        }), dZ.d);
        return () => {
          clearTimeout(ZZ)
        }
      }), [NZ, ZZ]);
      const KZ = CZ || void 0 !== ZZ && null !== ZZ && "open" !== ZZ[0];
      (0, aZ.useEffect)((() => {
        KZ && NZ && gZ(!1)
      }), [KZ, NZ]), (0, aZ.useEffect)((() => {
        null === IZ && rZ(!1)
      }), [IZ]);
      return {
        maps: IZ,
        adding: CZ || NZ,
        pickerOpen: yZ && null !== IZ,
        pressAdd: () => {
          (0, EZ.g)({
            id: "map_vote.add_map"
          }), rZ(!0)
        },
        pressBack: () => {
          (0, EZ.g)({
            id: "map_vote.add_map_back"
          }), rZ(!1)
        },
        buy: ZZ => {
          const [aZ, sZ, yZ] = ZZ;
          (0, EZ.g)({
            id: "map_vote.add_map_pick",
            value: aZ
          });
          const NZ = function() {
            var ZZ, fZ;
            const QZ = null !== (ZZ = null === (fZ = kZ.premiumCurrencyWalletStore.getState().data) || void 0 === fZ ? void 0 : fZ.balance) && void 0 !== ZZ ? ZZ : null,
              aZ = FZ();
            if (null === QZ || null === aZ) return null;
            return QZ < aZ ? "short" : "decline"
          }();
          (async function(ZZ, fZ, QZ) {
            const aZ = XZ(ZZ);
            return null === aZ ? null : await (0, tZ.j)(fZ, QZ, aZ.price, `inGameItem:${ZZ}`) ? aZ.price : null
          })(pZ.d, GZ("mapPick:confirmTitle", {
            map: sZ
          }), (0, VZ.jsx)(RZ, {
            name: sZ,
            src: `/textures/games/${QZ}/${yZ}`
          })).then((ZZ => {
            (0, EZ.g)({
              id: "map_vote.add_map_confirm",
              value: null !== ZZ ? "buy" : null !== NZ && void 0 !== NZ ? NZ : "unknown"
            }), null !== ZZ && (rZ(!1), gZ(!0), fZ.addMap(aZ, ZZ))
          }))
        }
      }
    }

    function RZ(ZZ) {
      let {
        name: fZ,
        src: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, AZ.J)();
      return (0, VZ.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, VZ.jsx)("img", {
          alt: "",
          src: QZ
        }), (0, VZ.jsx)("div", {
          className: "MapAddConfirmName",
          children: fZ
        }), (0, VZ.jsx)("div", {
          className: "MapAddConfirmText",
          children: aZ("mapPick:confirmText")
        })]
      })
    }

    function mZ(ZZ) {
      let {
        price: fZ
      } = ZZ;
      return (0, VZ.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, VZ.jsx)(iZ.g, {}), fZ]
      })
    }

    function lZ(ZZ) {
      let {
        adding: fZ,
        price: QZ,
        onOpen: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, AZ.J)();
      return (0, VZ.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: fZ,
        ...(0, WZ.f)(aZ, "pointerup"),
        children: [(0, VZ.jsx)(rZ.d, {
          name: "plus"
        }), sZ(fZ ? "mapPick:adding" : "mapPick:addMapShort"), !fZ && (0, VZ.jsx)(mZ, {
          price: QZ
        })]
      })
    }

    function xZ(ZZ) {
      let {
        maps: fZ,
        imageDir: QZ,
        onPick: aZ,
        onBack: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, AZ.J)();
      return (0, VZ.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, VZ.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, VZ.jsx)("span", {
            className: "MapVoteTitle",
            children: GZ("mapPick:pickTitle")
          }), (0, VZ.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, WZ.f)(sZ, "pointerup"),
            children: [(0, VZ.jsx)(rZ.d, {
              name: "arrow-left"
            }), GZ("mapPick:back")]
          })]
        }), (0, VZ.jsx)("div", {
          className: "MapAddPickerMaps",
          children: fZ.map((ZZ => {
            const [fZ, sZ, GZ] = ZZ;
            return (0, VZ.jsx)(wZ, {
              name: sZ,
              src: `/textures/games/${QZ}/${GZ}`,
              onPick: () => {
                aZ(ZZ)
              }
            }, fZ)
          }))
        })]
      })
    }

    function wZ(ZZ) {
      let {
        name: fZ,
        src: QZ,
        onPick: sZ
      } = ZZ;
      const [GZ, pZ] = (0, aZ.useState)(!1);
      return (0, VZ.jsxs)(KZ.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, WZ.f)(sZ, "pointerup"),
        children: [(0, VZ.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !GZ && (0, VZ.jsx)("img", {
            alt: "",
            src: QZ,
            onError: () => {
              pZ(!0)
            }
          })
        }), (0, VZ.jsx)("span", {
          className: "MapAddPickerMapName",
          children: fZ
        })]
      })
    }

    function jZ(ZZ) {
      var fZ;
      let {
        addedBy: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, AZ.J)(), sZ = null === (fZ = (0, bZ.i)("players").byId[QZ]) || void 0 === fZ ? void 0 : fZ.name, GZ = sZ ? aZ("mapPick:addedBy", {
        player: (0, UZ.h)(sZ, HZ.gameBridge.latest("hiddenPlayerNames"))
      }) : aZ("mapPick:addedTag");
      return (0, VZ.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, VZ.jsx)(rZ.d, {
          name: "plus"
        }), (0, VZ.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: GZ
        })]
      })
    }
    var BZ = QZ(66116);
    const Zf = "mapVoteStrip",
      ff = 8;

    function Qf() {
      const ZZ = (0, oZ.p)();
      return 1 === ZZ.length && ZZ[0] === Zf && ((0, oZ.r)(Zf), !0)
    }

    function af(ZZ) {
      var fZ, QZ, sZ, CZ, vZ;
      let {
        maps: oZ,
        myVoteWeight: bZ,
        votes: eZ,
        imageDir: MZ,
        mutationLabel: XZ,
        className: dZ,
        mapAdd: tZ
      } = ZZ;
      const {
        t: iZ
      } = (0, AZ.J)(), HZ = bZ > 1, UZ = (0, gZ.d)(), kZ = !HZ && UZ, [DZ, RZ] = (0, aZ.useState)(null), mZ = (0, hZ.k)(SZ.b, eZ.getView()), {
        isTouchScreen: wZ,
        loadingOverlayVisible: jZ
      } = (0, JZ.p)(["isTouchScreen", "loadingOverlayVisible"]), ff = (0, cZ.p)().length > 0, af = (0, BZ.d)(DZ, wZ), Gf = function() {
        const ZZ = !1,
          [fZ, QZ] = (0, aZ.useState)(!0 === OZ);
        return (0, aZ.useEffect)((() => {
          let ZZ = !0;
          return (0, PZ.q)(LZ.R, {
            maxAgeMs: YZ
          }).catch((() => null)).then((fZ => {
            OZ = null !== fZ && void 0 !== fZ ? fZ : OZ, ZZ && QZ(!0 === OZ)
          })), () => {
            ZZ = !1
          }
        }), [ZZ]), fZ
      }(), pf = TZ(tZ, eZ, MZ, Gf), yf = FZ(), rf = Gf && null !== yf && (null !== pf.maps || pf.adding);
      ! function(ZZ) {
        const fZ = (0, aZ.useRef)(!1);
        (0, aZ.useEffect)((() => {
          ZZ && !fZ.current && (fZ.current = !0, (0, EZ.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [ZZ])
      }(rf && !pf.adding && !mZ.hidden && !jZ && !ff);
      const Nf = (0, zZ.d)(),
        gf = !wZ && !mZ.hidden && !ff && !Nf;
      (0, qZ.b)(!0, gf, Zf, !0);
      const If = gf && !jZ;
      (0, aZ.useEffect)((() => {
        if (!If) return;
        const ZZ = ZZ => {
          var fZ;
          ZZ.isTrusted && "mouse" === ZZ.pointerType && ZZ.target === (null === (fZ = (0, nZ.ub)().gameRender()) || void 0 === fZ ? void 0 : fZ.canvas) && Qf() && eZ.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ZZ, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ZZ, {
            capture: !0
          })
        }
      }), [If, eZ]);
      const Cf = kZ && !jZ;
      (0, aZ.useEffect)((() => {
        Cf && (0, IZ.c)()
      }), [Cf]);
      const Kf = null !== (fZ = null !== (QZ = mZ.pending) && void 0 !== QZ ? QZ : null === (sZ = oZ.find((ZZ => ZZ[6]))) || void 0 === sZ ? void 0 : sZ[0]) && void 0 !== fZ ? fZ : null,
        vf = null !== (CZ = null === (vZ = oZ.find((ZZ => ZZ[0] === Kf))) || void 0 === vZ ? void 0 : vZ[1]) && void 0 !== CZ ? CZ : null;
      return jZ ? null : mZ.hidden ? (0, VZ.jsx)(yZ.e, {
        children: (0, VZ.jsxs)(KZ.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, WZ.f)((() => {
            eZ.setHidden(!1)
          }), "pointerup"),
          children: [(0, VZ.jsx)("span", {
            className: "MapVoteChipLabel",
            children: iZ("clientGameLobby:mapVote")
          }), (0, VZ.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== vf && void 0 !== vf ? vf : iZ("clientGameLobby:notVoted")
          }), !wZ && (0, VZ.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [iZ("clientGameLobby:voteInShop"), (0, VZ.jsx)(uZ.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, VZ.jsx)(rZ.d, {
            name: "angle-up"
          })]
        })
      }) : (0, VZ.jsx)("div", {
        className: GZ()("MapVoteOverlay", {
          Touch: wZ
        }),
        style: null === af ? void 0 : {
          top: af.top,
          height: af.bottom - af.top
        },
        children: (0, VZ.jsxs)(KZ.d, {
          level: 3,
          surface: "hud",
          ref: RZ,
          className: GZ()("MapVoteStrip", dZ, {
            Touch: wZ
          }),
          children: [(0, VZ.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, VZ.jsx)("span", {
              className: "MapVoteTitle",
              children: iZ("clientGameLobby:voteTitle")
            }), (0, VZ.jsx)("span", {
              className: "MapVoteHint",
              children: iZ("clientGameLobby:voteHint")
            }), kZ && (0, VZ.jsx)(NZ.c, {
              title: iZ("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, IZ.b)("voteStrip")
              }
            }), rf && (0, VZ.jsx)(lZ, {
              adding: pf.adding,
              price: yf,
              onOpen: () => {
                pf.adding || pf.pressAdd()
              }
            }), (0, VZ.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, WZ.f)((() => {
                eZ.setHidden(!0)
              }), "pointerup"),
              children: [iZ("clientGameLobby:hide"), (0, VZ.jsx)(rZ.d, {
                name: "angle-down"
              })]
            })]
          }), HZ && (0, VZ.jsx)("div", {
            className: "MapVoteHyperLine",
            children: iZ("hyperMapVote:yourVoteCounts")
          }), pf.pickerOpen && null !== pf.maps && (0, VZ.jsx)(xZ, {
            maps: pf.maps,
            imageDir: MZ,
            onPick: pf.buy,
            onBack: pf.pressBack
          }), (0, VZ.jsx)("div", {
            className: "MapVoteCards",
            hidden: pf.pickerOpen,
            style: {
              "--map-cards": oZ.length
            },
            children: oZ.map(((ZZ, fZ) => (0, VZ.jsx)(sf, {
              map: ZZ,
              chance: (0, pZ.m)(oZ, fZ),
              mine: Kf === ZZ[0],
              onVote: ZZ => {
                eZ.vote(ZZ), Qf()
              },
              showHeads: !wZ,
              imageDir: MZ,
              mutationLabel: XZ(ZZ[3]),
              addShown: Gf
            }, ZZ[0])))
          })]
        })
      })
    }

    function sf(ZZ) {
      let {
        map: fZ,
        chance: QZ,
        mine: sZ,
        onVote: pZ,
        showHeads: yZ,
        imageDir: NZ,
        mutationLabel: gZ,
        addShown: IZ
      } = ZZ;
      const {
        t: vZ
      } = (0, AZ.J)(), [uZ, qZ, zZ, , hZ, , , oZ, nZ, JZ] = fZ, [cZ, bZ] = (0, aZ.useState)(!1);
      return (0, VZ.jsxs)(KZ.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: GZ()("MapVoteCard", {
          Mine: sZ
        }),
        "aria-pressed": sZ,
        ...(0, WZ.f)((() => {
          sZ || pZ(uZ)
        }), "pointerup"),
        children: [(0, VZ.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== nZ && (0, VZ.jsx)(CZ.e, {
            game: {
              schematicId: nZ
            }
          }), null === nZ && !cZ && (0, VZ.jsx)("img", {
            alt: "",
            src: `/textures/games/${NZ}/${zZ}`,
            onError: () => {
              bZ(!0)
            }
          }), hZ && (0, VZ.jsx)("span", {
            className: "MapVoteCardNew",
            children: vZ("clientGameLobby:new")
          }), JZ && IZ && (0, VZ.jsx)(jZ, {
            addedBy: JZ
          }), null !== gZ && (0, VZ.jsx)("span", {
            className: "MapVoteCardMutation",
            children: gZ
          }), !sZ && (0, VZ.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: vZ("clientGameLobby:vote")
          }), sZ && (0, VZ.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, VZ.jsx)(rZ.d, {
              name: "check"
            })
          })]
        }), (0, VZ.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, VZ.jsx)("span", {
            className: "MapVoteCardName",
            children: qZ
          }), (0, VZ.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [oZ.length, (0, VZ.jsx)(rZ.d, {
              name: "user"
            })]
          })]
        }), (0, VZ.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, VZ.jsx)("i", {
            style: {
              width: `${QZ}%`
            }
          })
        }), (0, VZ.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [yZ && (0, VZ.jsx)(Gf, {
            voters: oZ
          }), (0, VZ.jsx)("span", {
            className: "MapVoteCardChance",
            children: vZ("clientGameLobby:chance", {
              percent: QZ
            })
          })]
        })]
      })
    }

    function Gf(ZZ) {
      let {
        voters: fZ
      } = ZZ;
      const QZ = (0, bZ.i)("players");
      return (0, VZ.jsx)("span", {
        className: "MapVoteCardHeads",
        children: fZ.slice(0, ff).map((ZZ => {
          var fZ;
          const aZ = null === (fZ = QZ.byId[ZZ]) || void 0 === fZ ? void 0 : fZ.cosmetics;
          return aZ && (0, VZ.jsx)(vZ.d, {
            cosmetics: aZ
          }, ZZ)
        }))
      })
    }
  },
  66063: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      f: () => KZ,
      b: () => uZ,
      e: () => vZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1581),
      yZ = QZ(1909),
      rZ = QZ(7453),
      NZ = QZ(8482),
      gZ = QZ(4607),
      IZ = QZ(66072),
      CZ = QZ(1395);

    function KZ(ZZ) {
      let {
        titleId: fZ,
        title: QZ,
        meta: aZ,
        leading: NZ,
        className: IZ,
        children: KZ,
        footer: vZ
      } = ZZ;
      return (0, CZ.jsx)(rZ.e, {
        close: gZ.k,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, CZ.jsxs)(pZ.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: sZ()("MatchBoard", IZ),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": fZ,
          children: [(0, CZ.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [NZ, (0, CZ.jsxs)("h2", {
              id: fZ,
              className: "SmallTextBold",
              children: [(0, CZ.jsx)(GZ.d, {
                name: "list"
              }), QZ]
            }), (0, CZ.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: aZ
            }), (0, CZ.jsx)(yZ.h, {
              className: "MatchBoardClose",
              onClick: gZ.k
            })]
          }), (0, CZ.jsx)("div", {
            className: "MatchBoardColumns",
            children: KZ
          }), vZ && (0, CZ.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: vZ
          })]
        })
      })
    }

    function vZ(ZZ) {
      let {
        columns: fZ,
        teamStyle: QZ,
        rows: aZ,
        getRowKey: GZ,
        renderRow: yZ,
        className: rZ,
        card: gZ = !1
      } = ZZ;
      const IZ = (0, CZ.jsx)(NZ.b, {
        className: sZ()("MatchBoardTable", {
          Team: void 0 !== QZ
        }),
        columns: fZ,
        rows: aZ,
        getRowKey: GZ,
        renderRow: yZ
      });
      return gZ ? (0, CZ.jsx)(pZ.d, {
        level: 2,
        surface: "content",
        className: sZ()("MatchBoardColumn", rZ),
        style: QZ,
        children: IZ
      }) : (0, CZ.jsx)("div", {
        className: sZ()("MatchBoardColumn", rZ),
        style: QZ,
        children: IZ
      })
    }

    function uZ(ZZ) {
      let {
        playerId: fZ,
        name: QZ,
        mine: aZ,
        dead: GZ,
        values: pZ,
        lead: yZ,
        note: rZ,
        style: NZ
      } = ZZ;
      return (0, CZ.jsxs)("tr", {
        className: sZ()({
          Mine: aZ,
          Dead: GZ
        }),
        style: NZ,
        children: [(0, CZ.jsx)("td", {
          children: (0, CZ.jsxs)("span", {
            className: "MatchBoardName",
            children: [yZ, (0, CZ.jsx)(IZ.c, {
              playerId: fZ
            }), (0, CZ.jsx)("span", {
              className: "MatchBoardNameText",
              children: QZ
            }), rZ && (0, CZ.jsx)("small", {
              className: "MatchBoardNote",
              children: rZ
            })]
          })
        }), pZ.map(((ZZ, fZ) => (0, CZ.jsx)("td", {
          children: ZZ
        }, fZ)))]
      })
    }
  },
  66165: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1395);
    const yZ = 19,
      rZ = 2 * Math.PI * yZ;

    function NZ(ZZ) {
      let {
        secondsLeft: fZ,
        totalSeconds: QZ,
        done: aZ,
        className: NZ
      } = ZZ;
      const gZ = QZ > 0 ? Math.min(1, fZ / QZ) : 0;
      return (0, pZ.jsxs)("div", {
        className: sZ()("MatchCountdownRing", NZ),
        children: [(0, pZ.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, pZ.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: yZ
          }), (0, pZ.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: yZ,
            strokeDasharray: rZ,
            strokeDashoffset: rZ * (1 - (aZ ? 0 : gZ))
          })]
        }), (0, pZ.jsxs)("b", {
          className: "FullyFancyText",
          children: [aZ && (0, pZ.jsx)(GZ.d, {
            name: "check"
          }), !aZ && fZ]
        })]
      })
    }
  },
  66156: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ
    });
    var aZ = QZ(1829),
      sZ = QZ(1581),
      GZ = QZ(66165),
      pZ = QZ(66072),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        killerId: fZ,
        eyebrow: QZ,
        title: rZ,
        detail: NZ,
        state: gZ
      } = ZZ;
      return (0, yZ.jsxs)(sZ.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== fZ && (0, yZ.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, yZ.jsx)(pZ.c, {
            playerId: fZ
          })
        }), null === fZ && (0, yZ.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, yZ.jsx)(aZ.d, {
            name: "skull"
          })
        }), (0, yZ.jsxs)("div", {
          className: "MatchDeathWho",
          children: [QZ && (0, yZ.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: QZ
          }), (0, yZ.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: rZ
          }), NZ && (0, yZ.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: NZ
          })]
        }), (0, yZ.jsx)(GZ.e, {
          secondsLeft: gZ.secondsLeft,
          totalSeconds: gZ.totalSeconds,
          done: gZ.alive || gZ.secondsLeft <= 0
        })]
      })
    }
  },
  66151: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(4607);

    function GZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (!ZZ) return;
        const fZ = (0, sZ.A)(sZ.v);
        return () => {
          fZ(), (0, sZ.i)()
        }
      }), [ZZ])
    }
  },
  66143: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => pZ
    });
    var aZ = QZ(74);
    const sZ = 3e3;

    function GZ(ZZ, fZ) {
      return ZZ >= fZ - sZ
    }

    function pZ(ZZ, fZ) {
      var QZ;
      const sZ = (0, aZ.useRef)(performance.now()),
        pZ = (0, aZ.useRef)(fZ);
      !fZ && pZ.current && (sZ.current = performance.now()), pZ.current = fZ;
      const yZ = (0, aZ.useRef)(null);
      return ZZ && GZ(ZZ.at, sZ.current) && (yZ.current = {
        diedAt: sZ.current,
        wire: ZZ.wire
      }), (null === (QZ = yZ.current) || void 0 === QZ ? void 0 : QZ.diedAt) === sZ.current ? yZ.current.wire : null
    }
  },
  66124: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(66107);
    const sZ = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function GZ(ZZ, fZ) {
      (0, aZ.c)(null === fZ ? null : ZZ, fZ, sZ)
    }
  },
  66141: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
      (0, aZ.useEffect)((() => {
        const fZ = ZZ - performance.now();
        if (0 === ZZ || fZ <= 0) return;
        const aZ = window.setTimeout(QZ, Math.ceil(fZ));
        return () => {
          window.clearTimeout(aZ)
        }
      }), [ZZ, fZ])
    }
  },
  66061: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => GZ,
      h: () => pZ,
      k: () => aZ,
      m: () => sZ
    });
    const aZ = "lobbyMapVote";

    function sZ(ZZ, fZ) {
      const QZ = ZZ.reduce(((ZZ, fZ) => ZZ + fZ[5]), 0);
      return 0 === QZ ? 0 === ZZ.length ? 0 : Math.round(100 / ZZ.length) : Math.round(ZZ[fZ][5] / QZ * 100)
    }
    const GZ = "lobbyMapAdd",
      pZ = "lobbyMapAddShown",
      yZ = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);