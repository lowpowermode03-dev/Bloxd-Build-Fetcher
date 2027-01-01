export const id = 145;
export const ids = [145];
export const modules = {
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40061: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1644),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2028),
      yC = zC(2020),
      kC = zC(2955),
      GC = zC(2715),
      vC = zC(1449);

    function pC(CC) {
      return Array.isArray(CC) ? CC.map((CC => "object" === typeof CC && "style" in CC && CC.style ? {
        ...CC,
        style: {
          ...CC.style,
          colour: void 0,
          color: void 0
        }
      } : CC)) : CC
    }

    function nC(CC) {
      var FC, zC;
      let {
        title: wC,
        buttonText: nC,
        onClick: MC,
        analyticsClick: NC,
        touchPressOn: iC,
        compact: tC = !1
      } = CC;
      return (0, vC.jsxs)(IC.d, {
        level: 2,
        className: cC()("ShopHyperOffer", {
          Compact: tC
        }),
        "data-pad-focusable": !0,
        ...(0, gC.getAnalyticsClickAttributes)(NC),
        ...iC ? (0, yC.d)(MC, iC) : {
          onClick: MC
        },
        children: [(0, vC.jsx)(kC.c, {
          className: "ShopHyperOfferLogo"
        }), (0, vC.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, vC.jsx)(GC.d, {
            text: null !== (FC = pC(wC)) && void 0 !== FC ? FC : ""
          })
        }), !tC && void 0 !== nC && (0, vC.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, vC.jsx)(GC.d, {
            text: null !== (zC = pC(nC)) && void 0 !== zC ? zC : ""
          })
        })]
      })
    }
  },
  8818: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1449);

    function yC(CC) {
      let {
        columns: FC,
        rows: zC,
        getRowKey: wC,
        renderRow: yC,
        className: kC,
        style: GC
      } = CC;
      return (0, gC.jsxs)("table", {
        className: cC()("Table", kC),
        style: GC,
        children: [(0, gC.jsx)("thead", {
          children: (0, gC.jsx)("tr", {
            children: FC.map((CC => (0, gC.jsx)("th", {
              children: CC.header
            }, CC.key)))
          })
        }), (0, gC.jsx)("tbody", {
          children: zC.map(((CC, FC) => (0, gC.jsx)(IC.Fragment, {
            children: yC(CC, FC)
          }, wC(CC))))
        })]
      })
    }
  },
  43036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      g: () => NC,
      i: () => cC,
      j: () => tC,
      l: () => yC,
      o: () => nC,
      q: () => kC,
      u: () => JC,
      x: () => GC,
      y: () => MC
    });
    var IC = zC(37),
      wC = zC(1817);
    const cC = "clientGameKillfeedChanged";
    let gC = null;

    function yC() {
      return (0, wC.e)() ? null : gC
    }

    function kC() {
      IC.k.sp(cC)
    }

    function GC(CC) {
      return gC = CC, kC(), () => {
        gC === CC && (gC = null, kC())
      }
    }
    const vC = "clientGameBesideCornerChanged";
    let pC = !1;

    function nC() {
      return !(0, wC.e)() && pC
    }

    function MC() {
      return pC = !0, IC.k.sp(vC), () => {
        pC = !1, IC.k.sp(vC)
      }
    }
    const NC = "clientGameHeldItemLabelChanged";
    let iC = null;

    function tC() {
      return (0, wC.e)() ? null : iC
    }

    function JC(CC) {
      return iC = CC, IC.k.sp(NC), () => {
        iC === CC && (iC = null, IC.k.sp(NC))
      }
    }
  },
  66019: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => gC
    });
    var IC = zC(37),
      wC = zC(1933);
    class cC {
      constructor(CC, FC) {
        this.sliceEvent = CC, this.slices = FC, this.seq = 0
      }
      get(CC) {
        return this.slices[CC]
      }
      set(CC, FC) {
        this.slices[CC] = FC, IC.k.sp(this.sliceEvent(CC), FC, !0)
      }
      entry(CC) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: CC
        }
      }
    }

    function gC(CC, FC) {
      return (0, wC.c)(CC.sliceEvent(FC), (() => CC.get(FC)))
    }
  },
  66071: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(43102),
      gC = zC(1449);

    function yC(CC) {
      let {
        place: FC,
        hidden: zC = !1,
        children: IC
      } = CC;
      return "OverHotbar" !== FC ? (0, gC.jsx)("div", {
        className: wC()("ClientGameCentreSlot", FC, {
          Hidden: zC
        }),
        children: IC
      }) : (0, gC.jsx)(cC.e, {
        children: (0, gC.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, gC.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: IC
          })
        })
      })
    }
  },
  65994: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => kC
    });
    var IC = zC(66002),
      wC = zC(46025),
      cC = zC(37);
    const gC = "clientGame:mapVote";
    class yC {
      constructor(CC, FC) {
        this.sp = CC, this.api = FC, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = CC => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: CC
          }), this.flush()
        }, this.addMap = (CC, FC) => {
          this.api.sendMessageToServer(IC.c, {
            lobbyMapKey: CC,
            shownPrice: FC
          })
        }, this.showAddMap = CC => {
          this.api.sendMessageToServer(IC.g, {
            shown: CC
          })
        }, this.setHidden = CC => {
          this.set({
            ...this.view,
            hidden: CC
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(CC) {
        const FC = CC.map((CC => CC[0])).join("\n");
        if (FC !== this.cardsKey) return this.cardsKey = FC, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const zC = this.view.pending;
        if (null === zC) return;
        const IC = CC.find((CC => CC[0] === zC));
        (!IC || IC[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const CC = this.view.pending;
        this.unsent && null !== CC && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(IC.h, {
          lobbyMapKey: CC
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== CC || this.set({
            ...this.view,
            pending: null
          })
        }), wC.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(CC) {
        this.view = CC, this.sp(CC)
      }
    }

    function kC(CC) {
      return new yC((CC => {
        cC.k.sp(gC, CC, !0)
      }), CC)
    }
  },
  66059: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yF
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(66002),
      yC = zC(43102),
      kC = zC(1918),
      GC = zC(40061),
      vC = zC(2844),
      pC = zC(2834),
      nC = zC(8811),
      MC = zC(1644),
      NC = zC(3819),
      iC = zC(2719),
      tC = zC(7833),
      JC = zC(6279),
      fC = zC(1981),
      UC = zC(1694),
      SC = zC(1701),
      PC = zC(29),
      WC = zC(1426),
      VC = zC(2808),
      aC = zC(1598),
      HC = zC(2020),
      RC = zC(65994),
      OC = zC(1684),
      bC = zC(156);
    const xC = {
      [gC.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: OC.db
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function ZC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xC;
      return null !== (FC = (0, bC.b)(zC, CC)) && void 0 !== FC ? FC : null
    }
    var EC = zC(46025),
      QC = zC(2318),
      DC = zC(5633);
    async function uC(CC, FC, zC) {
      const IC = ZC(CC);
      return null === IC ? null : await (0, DC.k)(FC, zC, IC.price, `inGameItem:${CC}`) ? IC.price : null
    }
    var qC = zC(5043),
      dC = zC(2744),
      hC = zC(1546),
      TC = zC(1628),
      BC = zC(5539),
      XC = zC(1449);
    const mC = 1e4,
      LC = 6e4;
    let lC = null;

    function eC() {
      const CC = !1,
        [FC, zC] = (0, IC.useState)(!0 === lC);
      return (0, IC.useEffect)((() => {
        let CC = !0;
        return (0, hC.p)(OC.db, {
          maxAgeMs: LC
        }).catch((() => null)).then((FC => {
          lC = null !== FC && void 0 !== FC ? FC : lC, CC && zC(!0 === lC)
        })), () => {
          CC = !1
        }
      }), [CC]), FC
    }

    function sC() {
      var CC, FC;
      return null !== (CC = null === (FC = ZC(gC.b)) || void 0 === FC ? void 0 : FC.price) && void 0 !== CC ? CC : null
    }

    function jC(CC, FC, zC, wC) {
      const {
        t: cC
      } = (0, aC.D)(), [yC, kC] = (0, IC.useState)(!1), [GC, vC] = (0, IC.useState)(!1), pC = wC && "open" === (null === CC || void 0 === CC ? void 0 : CC[0]) ? CC[1] : null, nC = wC && "pending" === (null === CC || void 0 === CC ? void 0 : CC[0]);
      (0, IC.useEffect)((() => {
        if (!wC) return;
        FC.showAddMap(!0);
        const CC = setInterval((() => {
          FC.showAddMap(!0)
        }), mC);
        return () => {
          clearInterval(CC), FC.showAddMap(!1)
        }
      }), [wC, FC]), (0, IC.useEffect)((() => {
        if (!GC) return;
        const CC = setTimeout((() => {
          vC(!1)
        }), EC.d);
        return () => {
          clearTimeout(CC)
        }
      }), [GC, CC]);
      const MC = nC || void 0 !== CC && null !== CC && "open" !== CC[0];
      (0, IC.useEffect)((() => {
        MC && GC && vC(!1)
      }), [MC, GC]), (0, IC.useEffect)((() => {
        null === pC && kC(!1)
      }), [pC]);
      return {
        maps: pC,
        adding: nC || GC,
        pickerOpen: yC && null !== pC,
        pressAdd: () => {
          (0, QC.f)({
            id: "map_vote.add_map"
          }), kC(!0)
        },
        pressBack: () => {
          (0, QC.f)({
            id: "map_vote.add_map_back"
          }), kC(!1)
        },
        buy: CC => {
          const [IC, wC, yC] = CC;
          (0, QC.f)({
            id: "map_vote.add_map_pick",
            value: IC
          });
          const GC = KC();
          uC(gC.b, cC("mapPick:confirmTitle", {
            map: wC
          }), (0, XC.jsx)(rC, {
            name: wC,
            src: `/textures/games/${zC}/${yC}`
          })).then((CC => {
            (0, QC.f)({
              id: "map_vote.add_map_confirm",
              value: null !== CC ? "buy" : null !== GC && void 0 !== GC ? GC : "unknown"
            }), null !== CC && (kC(!1), vC(!0), FC.addMap(IC, CC))
          }))
        }
      }
    }

    function KC() {
      var CC, FC;
      const zC = null !== (CC = null === (FC = BC.premiumCurrencyWalletStore.getState().data) || void 0 === FC ? void 0 : FC.balance) && void 0 !== CC ? CC : null,
        IC = sC();
      return null === zC || null === IC ? null : zC < IC ? "short" : "decline"
    }

    function YC(CC) {
      const FC = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        CC && !FC.current && (FC.current = !0, (0, QC.f)({
          id: "map_vote.add_map_shown"
        }))
      }), [CC])
    }

    function rC(CC) {
      let {
        name: FC,
        src: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)();
      return (0, XC.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, XC.jsx)("img", {
          alt: "",
          src: zC
        }), (0, XC.jsx)("div", {
          className: "MapAddConfirmName",
          children: FC
        }), (0, XC.jsx)("div", {
          className: "MapAddConfirmText",
          children: IC("mapPick:confirmText")
        })]
      })
    }

    function AC(CC) {
      let {
        price: FC
      } = CC;
      return (0, XC.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, XC.jsx)(qC.h, {}), FC]
      })
    }

    function oC(CC) {
      let {
        adding: FC,
        price: zC,
        onOpen: IC
      } = CC;
      const {
        t: wC
      } = (0, aC.D)();
      return (0, XC.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: FC,
        ...(0, HC.d)(IC, "pointerup"),
        children: [(0, XC.jsx)(kC.d, {
          name: "plus"
        }), wC(FC ? "mapPick:adding" : "mapPick:addMapShort"), !FC && (0, XC.jsx)(AC, {
          price: zC
        })]
      })
    }

    function CF(CC) {
      let {
        maps: FC,
        imageDir: zC,
        onPick: IC,
        onBack: wC
      } = CC;
      const {
        t: cC
      } = (0, aC.D)();
      return (0, XC.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, XC.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, XC.jsx)("span", {
            className: "MapVoteTitle",
            children: cC("mapPick:pickTitle")
          }), (0, XC.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, HC.d)(wC, "pointerup"),
            children: [(0, XC.jsx)(kC.d, {
              name: "arrow-left"
            }), cC("mapPick:back")]
          })]
        }), (0, XC.jsx)("div", {
          className: "MapAddPickerMaps",
          children: FC.map((CC => {
            const [FC, wC, cC] = CC;
            return (0, XC.jsx)(FF, {
              name: wC,
              src: `/textures/games/${zC}/${cC}`,
              onPick: () => {
                IC(CC)
              }
            }, FC)
          }))
        })]
      })
    }

    function FF(CC) {
      let {
        name: FC,
        src: zC,
        onPick: wC
      } = CC;
      const [cC, gC] = (0, IC.useState)(!1);
      return (0, XC.jsxs)(MC.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, HC.d)(wC, "pointerup"),
        children: [(0, XC.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !cC && (0, XC.jsx)("img", {
            alt: "",
            src: zC,
            onError: () => {
              gC(!0)
            }
          })
        }), (0, XC.jsx)("span", {
          className: "MapAddPickerMapName",
          children: FC
        })]
      })
    }

    function zF(CC) {
      var FC;
      let {
        addedBy: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), wC = null === (FC = (0, VC.k)("players").byId[zC]) || void 0 === FC ? void 0 : FC.name, cC = wC ? IC("mapPick:addedBy", {
        player: (0, TC.f)(wC, dC.gameBridge.latest("hiddenPlayerNames"))
      }) : IC("mapPick:addedTag");
      return (0, XC.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, XC.jsx)(kC.d, {
          name: "plus"
        }), (0, XC.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: cC
        })]
      })
    }
    var IF = zC(66051);
    const wF = "mapVoteStrip",
      cF = 8;

    function gF() {
      const CC = (0, UC.s)();
      return 1 === CC.length && CC[0] === wF && ((0, UC.t)(wF), !0)
    }

    function yF(CC) {
      var FC, zC, wC, nC, NC;
      let {
        maps: UC,
        myVoteWeight: VC,
        votes: OC,
        imageDir: bC,
        mutationLabel: xC,
        className: ZC,
        mapAdd: EC
      } = CC;
      const {
        t: QC
      } = (0, aC.D)(), DC = VC > 1, uC = (0, vC.c)(), qC = !DC && uC, [dC, hC] = (0, IC.useState)(null), TC = (0, fC.g)(RC.e, OC.getView()), {
        isTouchScreen: BC,
        loadingOverlayVisible: mC
      } = (0, PC.q)(["isTouchScreen", "loadingOverlayVisible"]), LC = (0, WC.l)().length > 0, lC = (0, IF.f)(dC, BC), KC = eC(), rC = jC(EC, OC, bC, KC), AC = sC(), FF = KC && null !== AC && (null !== rC.maps || rC.adding);
      YC(FF && !rC.adding && !TC.hidden && !mC && !LC);
      const zF = (0, JC.d)(),
        cF = !BC && !TC.hidden && !LC && !zF;
      (0, tC.b)(!0, cF, wF, !0);
      const yF = cF && !mC;
      (0, IC.useEffect)((() => {
        if (!yF) return;
        const CC = CC => {
          var FC;
          CC.isTrusted && "mouse" === CC.pointerType && CC.target === (null === (FC = (0, SC.xb)().gameRender()) || void 0 === FC ? void 0 : FC.canvas) && gF() && OC.setHidden(!0)
        };
        return window.addEventListener("pointerdown", CC, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", CC, {
            capture: !0
          })
        }
      }), [yF, OC]);
      const GF = qC && !mC;
      (0, IC.useEffect)((() => {
        GF && (0, pC.h)()
      }), [GF]);
      const vF = null !== (FC = null !== (zC = TC.pending) && void 0 !== zC ? zC : null === (wC = UC.find((CC => CC[6]))) || void 0 === wC ? void 0 : wC[0]) && void 0 !== FC ? FC : null,
        pF = null !== (nC = null === (NC = UC.find((CC => CC[0] === vF))) || void 0 === NC ? void 0 : NC[1]) && void 0 !== nC ? nC : null;
      return mC ? null : TC.hidden ? (0, XC.jsx)(yC.e, {
        children: (0, XC.jsxs)(MC.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, HC.d)((() => {
            OC.setHidden(!1)
          }), "pointerup"),
          children: [(0, XC.jsx)("span", {
            className: "MapVoteChipLabel",
            children: QC("clientGameLobby:mapVote")
          }), (0, XC.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== pF && void 0 !== pF ? pF : QC("clientGameLobby:notVoted")
          }), !BC && (0, XC.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [QC("clientGameLobby:voteInShop"), (0, XC.jsx)(iC.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, XC.jsx)(kC.d, {
            name: "angle-up"
          })]
        })
      }) : (0, XC.jsx)("div", {
        className: cC()("MapVoteOverlay", {
          Touch: BC
        }),
        style: null === lC ? void 0 : {
          top: lC.top,
          height: lC.bottom - lC.top
        },
        children: (0, XC.jsxs)(MC.d, {
          level: 3,
          surface: "hud",
          ref: hC,
          className: cC()("MapVoteStrip", ZC, {
            Touch: BC
          }),
          children: [(0, XC.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, XC.jsx)("span", {
              className: "MapVoteTitle",
              children: QC("clientGameLobby:voteTitle")
            }), (0, XC.jsx)("span", {
              className: "MapVoteHint",
              children: QC("clientGameLobby:voteHint")
            }), qC && (0, XC.jsx)(GC.c, {
              title: QC("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, pC.d)("voteStrip")
              }
            }), FF && (0, XC.jsx)(oC, {
              adding: rC.adding,
              price: AC,
              onOpen: () => {
                rC.adding || rC.pressAdd()
              }
            }), (0, XC.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, HC.d)((() => {
                OC.setHidden(!0)
              }), "pointerup"),
              children: [QC("clientGameLobby:hide"), (0, XC.jsx)(kC.d, {
                name: "angle-down"
              })]
            })]
          }), DC && (0, XC.jsx)("div", {
            className: "MapVoteHyperLine",
            children: QC("hyperMapVote:yourVoteCounts")
          }), rC.pickerOpen && null !== rC.maps && (0, XC.jsx)(CF, {
            maps: rC.maps,
            imageDir: bC,
            onPick: rC.buy,
            onBack: rC.pressBack
          }), (0, XC.jsx)("div", {
            className: "MapVoteCards",
            hidden: rC.pickerOpen,
            style: {
              "--map-cards": UC.length
            },
            children: UC.map(((CC, FC) => (0, XC.jsx)(kF, {
              map: CC,
              chance: (0, gC.k)(UC, FC),
              mine: vF === CC[0],
              onVote: CC => {
                OC.vote(CC), gF()
              },
              showHeads: !BC,
              imageDir: bC,
              mutationLabel: xC(CC[3]),
              addShown: KC
            }, CC[0])))
          })]
        })
      })
    }

    function kF(CC) {
      let {
        map: FC,
        chance: zC,
        mine: wC,
        onVote: gC,
        showHeads: yC,
        imageDir: GC,
        mutationLabel: vC,
        addShown: pC
      } = CC;
      const {
        t: NC
      } = (0, aC.D)(), [iC, tC, JC, , fC, , , UC, SC, PC] = FC, [WC, VC] = (0, IC.useState)(!1);
      return (0, XC.jsxs)(MC.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: cC()("MapVoteCard", {
          Mine: wC
        }),
        "aria-pressed": wC,
        ...(0, HC.d)((() => {
          wC || gC(iC)
        }), "pointerup"),
        children: [(0, XC.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== SC && (0, XC.jsx)(nC.c, {
            game: {
              schematicId: SC
            }
          }), null === SC && !WC && (0, XC.jsx)("img", {
            alt: "",
            src: `/textures/games/${GC}/${JC}`,
            onError: () => {
              VC(!0)
            }
          }), fC && (0, XC.jsx)("span", {
            className: "MapVoteCardNew",
            children: NC("clientGameLobby:new")
          }), PC && pC && (0, XC.jsx)(zF, {
            addedBy: PC
          }), null !== vC && (0, XC.jsx)("span", {
            className: "MapVoteCardMutation",
            children: vC
          }), !wC && (0, XC.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: NC("clientGameLobby:vote")
          }), wC && (0, XC.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, XC.jsx)(kC.d, {
              name: "check"
            })
          })]
        }), (0, XC.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, XC.jsx)("span", {
            className: "MapVoteCardName",
            children: tC
          }), (0, XC.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [UC.length, (0, XC.jsx)(kC.d, {
              name: "user"
            })]
          })]
        }), (0, XC.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, XC.jsx)("i", {
            style: {
              width: `${zC}%`
            }
          })
        }), (0, XC.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [yC && (0, XC.jsx)(GF, {
            voters: UC
          }), (0, XC.jsx)("span", {
            className: "MapVoteCardChance",
            children: NC("clientGameLobby:chance", {
              percent: zC
            })
          })]
        })]
      })
    }

    function GF(CC) {
      let {
        voters: FC
      } = CC;
      const zC = (0, VC.k)("players");
      return (0, XC.jsx)("span", {
        className: "MapVoteCardHeads",
        children: FC.slice(0, cF).map((CC => {
          var FC;
          const IC = null === (FC = zC.byId[CC]) || void 0 === FC ? void 0 : FC.cosmetics;
          return IC && (0, XC.jsx)(NC.c, {
            cosmetics: IC
          }, CC)
        }))
      })
    }
  },
  66009: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      b: () => iC,
      d: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(1644),
      yC = zC(1992),
      kC = zC(7836),
      GC = zC(8818),
      vC = zC(5129),
      pC = zC(66014),
      nC = zC(1449);

    function MC(CC) {
      let {
        titleId: FC,
        title: zC,
        meta: IC,
        leading: GC,
        className: pC,
        children: MC,
        footer: NC
      } = CC;
      return (0, nC.jsx)(kC.e, {
        close: vC.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, nC.jsxs)(gC.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: wC()("MatchBoard", pC),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": FC,
          children: [(0, nC.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [GC, (0, nC.jsxs)("h2", {
              id: FC,
              className: "SmallTextBold",
              children: [(0, nC.jsx)(cC.d, {
                name: "list"
              }), zC]
            }), (0, nC.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: IC
            }), (0, nC.jsx)(yC.m, {
              className: "MatchBoardClose",
              onClick: vC.o
            })]
          }), (0, nC.jsx)("div", {
            className: "MatchBoardColumns",
            children: MC
          }), NC && (0, nC.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: NC
          })]
        })
      })
    }

    function NC(CC) {
      let {
        columns: FC,
        teamStyle: zC,
        rows: IC,
        getRowKey: cC,
        renderRow: yC,
        className: kC,
        card: vC = !1
      } = CC;
      const pC = (0, nC.jsx)(GC.d, {
        className: wC()("MatchBoardTable", {
          Team: void 0 !== zC
        }),
        columns: FC,
        rows: IC,
        getRowKey: cC,
        renderRow: yC
      });
      return vC ? (0, nC.jsx)(gC.d, {
        level: 2,
        surface: "content",
        className: wC()("MatchBoardColumn", kC),
        style: zC,
        children: pC
      }) : (0, nC.jsx)("div", {
        className: wC()("MatchBoardColumn", kC),
        style: zC,
        children: pC
      })
    }

    function iC(CC) {
      let {
        playerId: FC,
        name: zC,
        mine: IC,
        dead: cC,
        values: gC,
        lead: yC,
        note: kC,
        style: GC
      } = CC;
      return (0, nC.jsxs)("tr", {
        className: wC()({
          Mine: IC,
          Dead: cC
        }),
        style: GC,
        children: [(0, nC.jsx)("td", {
          children: (0, nC.jsxs)("span", {
            className: "MatchBoardName",
            children: [yC, (0, nC.jsx)(pC.d, {
              playerId: FC
            }), (0, nC.jsx)("span", {
              className: "MatchBoardNameText",
              children: zC
            }), kC && (0, nC.jsx)("small", {
              className: "MatchBoardNote",
              children: kC
            })]
          })
        }), gC.map(((CC, FC) => (0, nC.jsx)("td", {
          children: CC
        }, FC)))]
      })
    }
  },
  66108: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(1449);
    const yC = 19,
      kC = 2 * Math.PI * yC;

    function GC(CC) {
      let {
        secondsLeft: FC,
        totalSeconds: zC,
        done: IC,
        className: GC
      } = CC;
      const vC = zC > 0 ? Math.min(1, FC / zC) : 0;
      return (0, gC.jsxs)("div", {
        className: wC()("MatchCountdownRing", GC),
        children: [(0, gC.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, gC.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: yC
          }), (0, gC.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: yC,
            strokeDasharray: kC,
            strokeDashoffset: kC * (1 - (IC ? 0 : vC))
          })]
        }), (0, gC.jsxs)("b", {
          className: "FullyFancyText",
          children: [IC && (0, gC.jsx)(cC.d, {
            name: "check"
          }), !IC && FC]
        })]
      })
    }
  },
  66099: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(1918),
      wC = zC(1644),
      cC = zC(66108),
      gC = zC(66014),
      yC = zC(1449);

    function kC(CC) {
      let {
        killerId: FC,
        eyebrow: zC,
        title: kC,
        detail: GC,
        state: vC
      } = CC;
      return (0, yC.jsxs)(wC.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== FC && (0, yC.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, yC.jsx)(gC.d, {
            playerId: FC
          })
        }), null === FC && (0, yC.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, yC.jsx)(IC.d, {
            name: "skull"
          })
        }), (0, yC.jsxs)("div", {
          className: "MatchDeathWho",
          children: [zC && (0, yC.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: zC
          }), (0, yC.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: kC
          }), GC && (0, yC.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: GC
          })]
        }), (0, yC.jsx)(cC.e, {
          secondsLeft: vC.secondsLeft,
          totalSeconds: vC.totalSeconds,
          done: vC.alive || vC.secondsLeft <= 0
        })]
      })
    }
  },
  66091: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC
    });
    var IC = zC(81),
      wC = zC(5129);

    function cC(CC) {
      (0, IC.useEffect)((() => {
        if (!CC) return;
        const FC = (0, wC.K)(wC.F);
        return () => {
          FC(), (0, wC.l)()
        }
      }), [CC])
    }
  },
  66083: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      f: () => gC
    });
    var IC = zC(81);
    const wC = 3e3;

    function cC(CC, FC) {
      return CC >= FC - wC
    }

    function gC(CC, FC) {
      var zC;
      const wC = (0, IC.useRef)(performance.now()),
        gC = (0, IC.useRef)(FC);
      !FC && gC.current && (wC.current = performance.now()), gC.current = FC;
      const yC = (0, IC.useRef)(null);
      return CC && cC(CC.at, wC.current) && (yC.current = {
        diedAt: wC.current,
        wire: CC.wire
      }), (null === (zC = yC.current) || void 0 === zC ? void 0 : zC.diedAt) === wC.current ? yC.current.wire : null
    }
  },
  66066: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(66043);
    const wC = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function cC(CC, FC) {
      (0, IC.c)(null === FC ? null : CC, FC, wC)
    }
  },
  66078: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      const [FC, zC] = (0, IC.useReducer)((CC => CC + 1), 0);
      (0, IC.useEffect)((() => {
        const FC = CC - performance.now();
        if (0 === CC || FC <= 0) return;
        const IC = window.setTimeout(zC, Math.ceil(FC));
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC, FC])
    }
  },
  66002: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      c: () => cC,
      g: () => gC,
      h: () => IC,
      k: () => wC
    });
    const IC = "lobbyMapVote";

    function wC(CC, FC) {
      const zC = CC.reduce(((CC, FC) => CC + FC[5]), 0);
      return 0 === zC ? 0 === CC.length ? 0 : Math.round(100 / CC.length) : Math.round(CC[FC][5] / zC * 100)
    }
    const cC = "lobbyMapAdd",
      gC = "lobbyMapAddShown",
      yC = "addMapToVote"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);