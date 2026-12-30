export const id = 145;
export const ids = [145];
export const modules = {
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40088: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1583),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2040),
      vD = aD(2036),
      nD = aD(2935),
      sD = aD(2729),
      ID = aD(1435);

    function uD(DD) {
      return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
        ...DD,
        style: {
          ...DD.style,
          colour: void 0,
          color: void 0
        }
      } : DD)) : DD
    }

    function yD(DD) {
      var ED, aD;
      let {
        title: mD,
        buttonText: yD,
        onClick: SD,
        analyticsClick: CD,
        touchPressOn: FD,
        compact: jD = !1
      } = DD;
      return (0, ID.jsxs)(cD.c, {
        level: 2,
        className: kD()("ShopHyperOffer", {
          Compact: jD
        }),
        "data-pad-focusable": !0,
        ...(0, TD.getAnalyticsClickAttributes)(CD),
        ...FD ? (0, vD.g)(SD, FD) : {
          onClick: SD
        },
        children: [(0, ID.jsx)(nD.e, {
          className: "ShopHyperOfferLogo"
        }), (0, ID.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, ID.jsx)(sD.c, {
            text: null !== (ED = uD(mD)) && void 0 !== ED ? ED : ""
          })
        }), !jD && void 0 !== yD && (0, ID.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, ID.jsx)(sD.c, {
            text: null !== (aD = uD(yD)) && void 0 !== aD ? aD : ""
          })
        })]
      })
    }
  },
  8689: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1435);

    function vD(DD) {
      let {
        columns: ED,
        rows: aD,
        getRowKey: mD,
        renderRow: vD,
        className: nD,
        style: sD
      } = DD;
      return (0, TD.jsxs)("table", {
        className: kD()("Table", nD),
        style: sD,
        children: [(0, TD.jsx)("thead", {
          children: (0, TD.jsx)("tr", {
            children: ED.map((DD => (0, TD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, TD.jsx)("tbody", {
          children: aD.map(((DD, ED) => (0, TD.jsx)(cD.Fragment, {
            children: vD(DD, ED)
          }, mD(DD))))
        })]
      })
    }
  },
  43049: (DD, ED, aD) => {
    aD.d(ED, {
      D: () => SD,
      c: () => ID,
      f: () => CD,
      j: () => kD,
      k: () => jD,
      m: () => vD,
      q: () => yD,
      u: () => nD,
      w: () => VD,
      z: () => sD
    });
    var cD = aD(28),
      mD = aD(1815);
    const kD = "clientGameKillfeedChanged";
    let TD = null;

    function vD() {
      return (0, mD.f)() ? null : TD
    }

    function nD() {
      cD.l.Ou(kD)
    }

    function sD(DD) {
      return TD = DD, nD(), () => {
        TD === DD && (TD = null, nD())
      }
    }
    const ID = "clientGameBesideCornerChanged";
    let uD = !1;

    function yD() {
      return !(0, mD.f)() && uD
    }

    function SD() {
      return uD = !0, cD.l.Ou(ID), () => {
        uD = !1, cD.l.Ou(ID)
      }
    }
    const CD = "clientGameHeldItemLabelChanged";
    let FD = null;

    function jD() {
      return (0, mD.f)() ? null : FD
    }

    function VD(DD) {
      return FD = DD, cD.l.Ou(CD), () => {
        FD === DD && (FD = null, cD.l.Ou(CD))
      }
    }
  },
  66297: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => TD
    });
    var cD = aD(28),
      mD = aD(1940);
    class kD {
      constructor(DD, ED) {
        this.sliceEvent = DD, this.slices = ED, this.seq = 0
      }
      get(DD) {
        return this.slices[DD]
      }
      set(DD, ED) {
        this.slices[DD] = ED, cD.l.Ou(this.sliceEvent(DD), ED, !0)
      }
      entry(DD) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: DD
        }
      }
    }

    function TD(DD, ED) {
      return (0, mD.b)(DD.sliceEvent(ED), (() => DD.get(ED)))
    }
  },
  66336: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(43128),
      TD = aD(1435);

    function vD(DD) {
      let {
        place: ED,
        hidden: aD = !1,
        children: cD
      } = DD;
      return "OverHotbar" !== ED ? (0, TD.jsx)("div", {
        className: mD()("ClientGameCentreSlot", ED, {
          Hidden: aD
        }),
        children: cD
      }) : (0, TD.jsx)(kD.e, {
        children: (0, TD.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, TD.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: cD
          })
        })
      })
    }
  },
  66284: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      e: () => nD
    });
    var cD = aD(66287),
      mD = aD(46164),
      kD = aD(28);
    const TD = "clientGame:mapVote";
    class vD {
      constructor(DD, ED) {
        this.Ou = DD, this.api = ED, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = DD => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: DD
          }), this.flush()
        }, this.addMap = (DD, ED) => {
          this.api.sendMessageToServer(cD.e, {
            lobbyMapKey: DD,
            shownPrice: ED
          })
        }, this.showAddMap = DD => {
          this.api.sendMessageToServer(cD.g, {
            shown: DD
          })
        }, this.setHidden = DD => {
          this.set({
            ...this.view,
            hidden: DD
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(DD) {
        const ED = DD.map((DD => DD[0])).join("\n");
        if (ED !== this.cardsKey) return this.cardsKey = ED, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const aD = this.view.pending;
        if (null === aD) return;
        const cD = DD.find((DD => DD[0] === aD));
        (!cD || cD[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const DD = this.view.pending;
        this.unsent && null !== DD && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(cD.k, {
          lobbyMapKey: DD
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== DD || this.set({
            ...this.view,
            pending: null
          })
        }), mD.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(DD) {
        this.view = DD, this.Ou(DD)
      }
    }

    function nD(DD) {
      return new vD((DD => {
        kD.l.Ou(TD, DD, !0)
      }), DD)
    }
  },
  66331: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cE
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(66287),
      vD = aD(43128),
      nD = aD(1911),
      sD = aD(40088),
      ID = aD(2849),
      uD = aD(2844),
      yD = aD(8683),
      SD = aD(1583),
      CD = aD(3769),
      FD = aD(2734),
      jD = aD(7689),
      VD = aD(6175),
      eD = aD(2e3),
      bD = aD(1645),
      WD = aD(1656),
      wD = aD(25),
      MD = aD(1407),
      AD = aD(2820),
      PD = aD(1522),
      ND = aD(2036),
      GD = aD(66284),
      tD = aD(1632),
      KD = aD(140);
    const HD = {
      [TD.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: tD.R
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function QD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HD;
      return null !== (ED = (0, KD.b)(aD, DD)) && void 0 !== ED ? ED : null
    }
    var rD = aD(46164),
      qD = aD(2338),
      BD = aD(5518);
    var JD = aD(4904),
      RD = aD(2772),
      XD = aD(1762),
      oD = aD(1572),
      LD = aD(5435),
      xD = aD(1435);
    const iD = 1e4,
      zD = 6e4;
    let fD = null;

    function lD() {
      var DD, ED;
      return null !== (DD = null === (ED = QD(TD.d)) || void 0 === ED ? void 0 : ED.price) && void 0 !== DD ? DD : null
    }

    function hD(DD, ED, aD, mD) {
      const {
        t: kD
      } = (0, PD.H)(), [vD, nD] = (0, cD.useState)(!1), [sD, ID] = (0, cD.useState)(!1), uD = mD && "open" === (null === DD || void 0 === DD ? void 0 : DD[0]) ? DD[1] : null, yD = mD && "pending" === (null === DD || void 0 === DD ? void 0 : DD[0]);
      (0, cD.useEffect)((() => {
        if (!mD) return;
        ED.showAddMap(!0);
        const DD = setInterval((() => {
          ED.showAddMap(!0)
        }), iD);
        return () => {
          clearInterval(DD), ED.showAddMap(!1)
        }
      }), [mD, ED]), (0, cD.useEffect)((() => {
        if (!sD) return;
        const DD = setTimeout((() => {
          ID(!1)
        }), rD.b);
        return () => {
          clearTimeout(DD)
        }
      }), [sD, DD]);
      const SD = yD || void 0 !== DD && null !== DD && "open" !== DD[0];
      (0, cD.useEffect)((() => {
        SD && sD && ID(!1)
      }), [SD, sD]), (0, cD.useEffect)((() => {
        null === uD && nD(!1)
      }), [uD]);
      return {
        maps: uD,
        adding: yD || sD,
        pickerOpen: vD && null !== uD,
        pressAdd: () => {
          (0, qD.f)({
            id: "map_vote.add_map"
          }), nD(!0)
        },
        pressBack: () => {
          (0, qD.f)({
            id: "map_vote.add_map_back"
          }), nD(!1)
        },
        buy: DD => {
          const [cD, mD, vD] = DD;
          (0, qD.f)({
            id: "map_vote.add_map_pick",
            value: cD
          });
          const sD = function() {
            var DD, ED;
            const aD = null !== (DD = null === (ED = LD.premiumCurrencyWalletStore.getState().data) || void 0 === ED ? void 0 : ED.balance) && void 0 !== DD ? DD : null,
              cD = lD();
            if (null === aD || null === cD) return null;
            return aD < cD ? "short" : "decline"
          }();
          (async function(DD, ED, aD) {
            const cD = QD(DD);
            return null === cD ? null : await (0, BD.j)(ED, aD, cD.price, `inGameItem:${DD}`) ? cD.price : null
          })(TD.d, kD("mapPick:confirmTitle", {
            map: mD
          }), (0, xD.jsx)(YD, {
            name: mD,
            src: `/textures/games/${aD}/${vD}`
          })).then((DD => {
            (0, qD.f)({
              id: "map_vote.add_map_confirm",
              value: null !== DD ? "buy" : null !== sD && void 0 !== sD ? sD : "unknown"
            }), null !== DD && (nD(!1), ID(!0), ED.addMap(cD, DD))
          }))
        }
      }
    }

    function YD(DD) {
      let {
        name: ED,
        src: aD
      } = DD;
      const {
        t: cD
      } = (0, PD.H)();
      return (0, xD.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, xD.jsx)("img", {
          alt: "",
          src: aD
        }), (0, xD.jsx)("div", {
          className: "MapAddConfirmName",
          children: ED
        }), (0, xD.jsx)("div", {
          className: "MapAddConfirmText",
          children: cD("mapPick:confirmText")
        })]
      })
    }

    function UD(DD) {
      let {
        price: ED
      } = DD;
      return (0, xD.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, xD.jsx)(JD.g, {}), ED]
      })
    }

    function pD(DD) {
      let {
        adding: ED,
        price: aD,
        onOpen: cD
      } = DD;
      const {
        t: mD
      } = (0, PD.H)();
      return (0, xD.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: ED,
        ...(0, ND.g)(cD, "pointerup"),
        children: [(0, xD.jsx)(nD.e, {
          name: "plus"
        }), mD(ED ? "mapPick:adding" : "mapPick:addMapShort"), !ED && (0, xD.jsx)(UD, {
          price: aD
        })]
      })
    }

    function gD(DD) {
      let {
        maps: ED,
        imageDir: aD,
        onPick: cD,
        onBack: mD
      } = DD;
      const {
        t: kD
      } = (0, PD.H)();
      return (0, xD.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, xD.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, xD.jsx)("span", {
            className: "MapVoteTitle",
            children: kD("mapPick:pickTitle")
          }), (0, xD.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, ND.g)(mD, "pointerup"),
            children: [(0, xD.jsx)(nD.e, {
              name: "arrow-left"
            }), kD("mapPick:back")]
          })]
        }), (0, xD.jsx)("div", {
          className: "MapAddPickerMaps",
          children: ED.map((DD => {
            const [ED, mD, kD] = DD;
            return (0, xD.jsx)(ZD, {
              name: mD,
              src: `/textures/games/${aD}/${kD}`,
              onPick: () => {
                cD(DD)
              }
            }, ED)
          }))
        })]
      })
    }

    function ZD(DD) {
      let {
        name: ED,
        src: aD,
        onPick: mD
      } = DD;
      const [kD, TD] = (0, cD.useState)(!1);
      return (0, xD.jsxs)(SD.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, ND.g)(mD, "pointerup"),
        children: [(0, xD.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !kD && (0, xD.jsx)("img", {
            alt: "",
            src: aD,
            onError: () => {
              TD(!0)
            }
          })
        }), (0, xD.jsx)("span", {
          className: "MapAddPickerMapName",
          children: ED
        })]
      })
    }

    function OD(DD) {
      var ED;
      let {
        addedBy: aD
      } = DD;
      const {
        t: cD
      } = (0, PD.H)(), mD = null === (ED = (0, AD.j)("players").byId[aD]) || void 0 === ED ? void 0 : ED.name, kD = mD ? cD("mapPick:addedBy", {
        player: (0, oD.f)(mD, RD.gameBridge.latest("hiddenPlayerNames"))
      }) : cD("mapPick:addedTag");
      return (0, xD.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, xD.jsx)(nD.e, {
          name: "plus"
        }), (0, xD.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: kD
        })]
      })
    }
    var dD = aD(66324);
    const DE = "mapVoteStrip",
      EE = 8;

    function aE() {
      const DD = (0, bD.q)();
      return 1 === DD.length && DD[0] === DE && ((0, bD.s)(DE), !0)
    }

    function cE(DD) {
      var ED, aD, mD, yD, CD;
      let {
        maps: bD,
        myVoteWeight: AD,
        votes: KD,
        imageDir: HD,
        mutationLabel: QD,
        className: rD,
        mapAdd: BD
      } = DD;
      const {
        t: JD
      } = (0, PD.H)(), RD = AD > 1, oD = (0, ID.i)(), LD = !RD && oD, [iD, YD] = (0, cD.useState)(null), UD = (0, eD.i)(GD.d, KD.getView()), {
        isTouchScreen: ZD,
        loadingOverlayVisible: OD
      } = (0, wD.n)(["isTouchScreen", "loadingOverlayVisible"]), EE = (0, MD.p)().length > 0, cE = (0, dD.e)(iD, ZD), kE = function() {
        const DD = !1,
          [ED, aD] = (0, cD.useState)(!0 === fD);
        return (0, cD.useEffect)((() => {
          let DD = !0;
          return (0, XD.r)(tD.R, {
            maxAgeMs: zD
          }).catch((() => null)).then((ED => {
            fD = null !== ED && void 0 !== ED ? ED : fD, DD && aD(!0 === fD)
          })), () => {
            DD = !1
          }
        }), [DD]), ED
      }(), TE = hD(BD, KD, HD, kE), vE = lD(), nE = kE && null !== vE && (null !== TE.maps || TE.adding);
      ! function(DD) {
        const ED = (0, cD.useRef)(!1);
        (0, cD.useEffect)((() => {
          DD && !ED.current && (ED.current = !0, (0, qD.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [DD])
      }(nE && !TE.adding && !UD.hidden && !OD && !EE);
      const sE = (0, VD.b)(),
        IE = !ZD && !UD.hidden && !EE && !sE;
      (0, jD.c)(!0, IE, DE, !0);
      const uE = IE && !OD;
      (0, cD.useEffect)((() => {
        if (!uE) return;
        const DD = DD => {
          var ED;
          DD.isTrusted && "mouse" === DD.pointerType && DD.target === (null === (ED = (0, WD.zb)().gameRender()) || void 0 === ED ? void 0 : ED.canvas) && aE() && KD.setHidden(!0)
        };
        return window.addEventListener("pointerdown", DD, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", DD, {
            capture: !0
          })
        }
      }), [uE, KD]);
      const yE = LD && !OD;
      (0, cD.useEffect)((() => {
        yE && (0, uD.c)()
      }), [yE]);
      const SE = null !== (ED = null !== (aD = UD.pending) && void 0 !== aD ? aD : null === (mD = bD.find((DD => DD[6]))) || void 0 === mD ? void 0 : mD[0]) && void 0 !== ED ? ED : null,
        CE = null !== (yD = null === (CD = bD.find((DD => DD[0] === SE))) || void 0 === CD ? void 0 : CD[1]) && void 0 !== yD ? yD : null;
      return OD ? null : UD.hidden ? (0, xD.jsx)(vD.e, {
        children: (0, xD.jsxs)(SD.c, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, ND.g)((() => {
            KD.setHidden(!1)
          }), "pointerup"),
          children: [(0, xD.jsx)("span", {
            className: "MapVoteChipLabel",
            children: JD("clientGameLobby:mapVote")
          }), (0, xD.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== CE && void 0 !== CE ? CE : JD("clientGameLobby:notVoted")
          }), !ZD && (0, xD.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [JD("clientGameLobby:voteInShop"), (0, xD.jsx)(FD.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, xD.jsx)(nD.e, {
            name: "angle-up"
          })]
        })
      }) : (0, xD.jsx)("div", {
        className: kD()("MapVoteOverlay", {
          Touch: ZD
        }),
        style: null === cE ? void 0 : {
          top: cE.top,
          height: cE.bottom - cE.top
        },
        children: (0, xD.jsxs)(SD.c, {
          level: 3,
          surface: "hud",
          ref: YD,
          className: kD()("MapVoteStrip", rD, {
            Touch: ZD
          }),
          children: [(0, xD.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, xD.jsx)("span", {
              className: "MapVoteTitle",
              children: JD("clientGameLobby:voteTitle")
            }), (0, xD.jsx)("span", {
              className: "MapVoteHint",
              children: JD("clientGameLobby:voteHint")
            }), LD && (0, xD.jsx)(sD.d, {
              title: JD("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, uD.b)("voteStrip")
              }
            }), nE && (0, xD.jsx)(pD, {
              adding: TE.adding,
              price: vE,
              onOpen: () => {
                TE.adding || TE.pressAdd()
              }
            }), (0, xD.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, ND.g)((() => {
                KD.setHidden(!0)
              }), "pointerup"),
              children: [JD("clientGameLobby:hide"), (0, xD.jsx)(nD.e, {
                name: "angle-down"
              })]
            })]
          }), RD && (0, xD.jsx)("div", {
            className: "MapVoteHyperLine",
            children: JD("hyperMapVote:yourVoteCounts")
          }), TE.pickerOpen && null !== TE.maps && (0, xD.jsx)(gD, {
            maps: TE.maps,
            imageDir: HD,
            onPick: TE.buy,
            onBack: TE.pressBack
          }), (0, xD.jsx)("div", {
            className: "MapVoteCards",
            hidden: TE.pickerOpen,
            style: {
              "--map-cards": bD.length
            },
            children: bD.map(((DD, ED) => (0, xD.jsx)(mE, {
              map: DD,
              chance: (0, TD.l)(bD, ED),
              mine: SE === DD[0],
              onVote: DD => {
                KD.vote(DD), aE()
              },
              showHeads: !ZD,
              imageDir: HD,
              mutationLabel: QD(DD[3]),
              addShown: kE
            }, DD[0])))
          })]
        })
      })
    }

    function mE(DD) {
      let {
        map: ED,
        chance: aD,
        mine: mD,
        onVote: TD,
        showHeads: vD,
        imageDir: sD,
        mutationLabel: ID,
        addShown: uD
      } = DD;
      const {
        t: CD
      } = (0, PD.H)(), [FD, jD, VD, , eD, , , bD, WD, wD] = ED, [MD, AD] = (0, cD.useState)(!1);
      return (0, xD.jsxs)(SD.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: kD()("MapVoteCard", {
          Mine: mD
        }),
        "aria-pressed": mD,
        ...(0, ND.g)((() => {
          mD || TD(FD)
        }), "pointerup"),
        children: [(0, xD.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== WD && (0, xD.jsx)(yD.d, {
            game: {
              schematicId: WD
            }
          }), null === WD && !MD && (0, xD.jsx)("img", {
            alt: "",
            src: `/textures/games/${sD}/${VD}`,
            onError: () => {
              AD(!0)
            }
          }), eD && (0, xD.jsx)("span", {
            className: "MapVoteCardNew",
            children: CD("clientGameLobby:new")
          }), wD && uD && (0, xD.jsx)(OD, {
            addedBy: wD
          }), null !== ID && (0, xD.jsx)("span", {
            className: "MapVoteCardMutation",
            children: ID
          }), !mD && (0, xD.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: CD("clientGameLobby:vote")
          }), mD && (0, xD.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, xD.jsx)(nD.e, {
              name: "check"
            })
          })]
        }), (0, xD.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, xD.jsx)("span", {
            className: "MapVoteCardName",
            children: jD
          }), (0, xD.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [bD.length, (0, xD.jsx)(nD.e, {
              name: "user"
            })]
          })]
        }), (0, xD.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, xD.jsx)("i", {
            style: {
              width: `${aD}%`
            }
          })
        }), (0, xD.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [vD && (0, xD.jsx)(kE, {
            voters: bD
          }), (0, xD.jsx)("span", {
            className: "MapVoteCardChance",
            children: CD("clientGameLobby:chance", {
              percent: aD
            })
          })]
        })]
      })
    }

    function kE(DD) {
      let {
        voters: ED
      } = DD;
      const aD = (0, AD.j)("players");
      return (0, xD.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ED.slice(0, EE).map((DD => {
          var ED;
          const cD = null === (ED = aD.byId[DD]) || void 0 === ED ? void 0 : ED.cosmetics;
          return cD && (0, xD.jsx)(CD.e, {
            cosmetics: cD
          }, DD)
        }))
      })
    }
  },
  66290: (DD, ED, aD) => {
    aD.d(ED, {
      g: () => SD,
      d: () => FD,
      f: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(1583),
      vD = aD(2012),
      nD = aD(7696),
      sD = aD(8689),
      ID = aD(4997),
      uD = aD(66295),
      yD = aD(1435);

    function SD(DD) {
      let {
        titleId: ED,
        title: aD,
        meta: cD,
        leading: sD,
        className: uD,
        children: SD,
        footer: CD
      } = DD;
      return (0, yD.jsx)(nD.c, {
        close: ID.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, yD.jsxs)(TD.c, {
          as: "section",
          level: 3,
          surface: "page",
          className: mD()("MatchBoard", uD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ED,
          children: [(0, yD.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [sD, (0, yD.jsxs)("h2", {
              id: ED,
              className: "SmallTextBold",
              children: [(0, yD.jsx)(kD.e, {
                name: "list"
              }), aD]
            }), (0, yD.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: cD
            }), (0, yD.jsx)(vD.l, {
              className: "MatchBoardClose",
              onClick: ID.r
            })]
          }), (0, yD.jsx)("div", {
            className: "MatchBoardColumns",
            children: SD
          }), CD && (0, yD.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: CD
          })]
        })
      })
    }

    function CD(DD) {
      let {
        columns: ED,
        teamStyle: aD,
        rows: cD,
        getRowKey: kD,
        renderRow: vD,
        className: nD,
        card: ID = !1
      } = DD;
      const uD = (0, yD.jsx)(sD.e, {
        className: mD()("MatchBoardTable", {
          Team: void 0 !== aD
        }),
        columns: ED,
        rows: cD,
        getRowKey: kD,
        renderRow: vD
      });
      return ID ? (0, yD.jsx)(TD.c, {
        level: 2,
        surface: "content",
        className: mD()("MatchBoardColumn", nD),
        style: aD,
        children: uD
      }) : (0, yD.jsx)("div", {
        className: mD()("MatchBoardColumn", nD),
        style: aD,
        children: uD
      })
    }

    function FD(DD) {
      let {
        playerId: ED,
        name: aD,
        mine: cD,
        dead: kD,
        values: TD,
        lead: vD,
        note: nD,
        style: sD
      } = DD;
      return (0, yD.jsxs)("tr", {
        className: mD()({
          Mine: cD,
          Dead: kD
        }),
        style: sD,
        children: [(0, yD.jsx)("td", {
          children: (0, yD.jsxs)("span", {
            className: "MatchBoardName",
            children: [vD, (0, yD.jsx)(uD.e, {
              playerId: ED
            }), (0, yD.jsx)("span", {
              className: "MatchBoardNameText",
              children: aD
            }), nD && (0, yD.jsx)("small", {
              className: "MatchBoardNote",
              children: nD
            })]
          })
        }), TD.map(((DD, ED) => (0, yD.jsx)("td", {
          children: DD
        }, ED)))]
      })
    }
  },
  66365: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(1435);
    const vD = 19,
      nD = 2 * Math.PI * vD;

    function sD(DD) {
      let {
        secondsLeft: ED,
        totalSeconds: aD,
        done: cD,
        className: sD
      } = DD;
      const ID = aD > 0 ? Math.min(1, ED / aD) : 0;
      return (0, TD.jsxs)("div", {
        className: mD()("MatchCountdownRing", sD),
        children: [(0, TD.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, TD.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: vD
          }), (0, TD.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: vD,
            strokeDasharray: nD,
            strokeDashoffset: nD * (1 - (cD ? 0 : ID))
          })]
        }), (0, TD.jsxs)("b", {
          className: "FullyFancyText",
          children: [cD && (0, TD.jsx)(kD.e, {
            name: "check"
          }), !cD && ED]
        })]
      })
    }
  },
  66362: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(1911),
      mD = aD(1583),
      kD = aD(66365),
      TD = aD(66295),
      vD = aD(1435);

    function nD(DD) {
      let {
        killerId: ED,
        eyebrow: aD,
        title: nD,
        detail: sD,
        state: ID
      } = DD;
      return (0, vD.jsxs)(mD.c, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== ED && (0, vD.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, vD.jsx)(TD.e, {
            playerId: ED
          })
        }), null === ED && (0, vD.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, vD.jsx)(cD.e, {
            name: "skull"
          })
        }), (0, vD.jsxs)("div", {
          className: "MatchDeathWho",
          children: [aD && (0, vD.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: aD
          }), (0, vD.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: nD
          }), sD && (0, vD.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: sD
          })]
        }), (0, vD.jsx)(kD.e, {
          secondsLeft: ID.secondsLeft,
          totalSeconds: ID.totalSeconds,
          done: ID.alive || ID.secondsLeft <= 0
        })]
      })
    }
  },
  66356: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD
    });
    var cD = aD(70),
      mD = aD(4997);

    function kD(DD) {
      (0, cD.useEffect)((() => {
        if (!DD) return;
        const ED = (0, mD.J)(mD.F);
        return () => {
          ED(), (0, mD.n)()
        }
      }), [DD])
    }
  },
  66349: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      d: () => TD
    });
    var cD = aD(70);
    const mD = 3e3;

    function kD(DD, ED) {
      return DD >= ED - mD
    }

    function TD(DD, ED) {
      var aD;
      const mD = (0, cD.useRef)(performance.now()),
        TD = (0, cD.useRef)(ED);
      !ED && TD.current && (mD.current = performance.now()), TD.current = ED;
      const vD = (0, cD.useRef)(null);
      return DD && kD(DD.at, mD.current) && (vD.current = {
        diedAt: mD.current,
        wire: DD.wire
      }), (null === (aD = vD.current) || void 0 === aD ? void 0 : aD.diedAt) === mD.current ? vD.current.wire : null
    }
  },
  66333: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(66320);
    const mD = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function kD(DD, ED) {
      (0, cD.b)(null === ED ? null : DD, ED, mD)
    }
  },
  66343: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    var cD = aD(70);

    function mD(DD) {
      const [ED, aD] = (0, cD.useReducer)((DD => DD + 1), 0);
      (0, cD.useEffect)((() => {
        const ED = DD - performance.now();
        if (0 === DD || ED <= 0) return;
        const cD = window.setTimeout(aD, Math.ceil(ED));
        return () => {
          window.clearTimeout(cD)
        }
      }), [DD, ED])
    }
  },
  66287: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      e: () => kD,
      g: () => TD,
      k: () => cD,
      l: () => mD
    });
    const cD = "lobbyMapVote";

    function mD(DD, ED) {
      const aD = DD.reduce(((DD, ED) => DD + ED[5]), 0);
      return 0 === aD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[ED][5] / aD * 100)
    }
    const kD = "lobbyMapAdd",
      TD = "lobbyMapAddShown",
      vD = "addMapToVote"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);