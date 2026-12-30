export const id = 144;
export const ids = [144];
export const modules = {
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39892: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw
    });
    var sw = xw(1649),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2073),
      Ow = xw(2071),
      Ww = xw(3016),
      Sw = xw(2797),
      Cw = xw(1446);

    function Hw(ww) {
      return Array.isArray(ww) ? ww.map((ww => "object" === typeof ww && "style" in ww && ww.style ? {
        ...ww,
        style: {
          ...ww.style,
          colour: void 0,
          color: void 0
        }
      } : ww)) : ww
    }

    function bw(ww) {
      var dw, xw;
      let {
        title: Kw,
        buttonText: bw,
        onClick: mw,
        analyticsClick: Dw,
        touchPressOn: Yw,
        compact: tw = !1
      } = ww;
      return (0, Cw.jsxs)(sw.e, {
        level: 2,
        className: ow()("ShopHyperOffer", {
          Compact: tw
        }),
        "data-pad-focusable": !0,
        ...(0, vw.getAnalyticsClickAttributes)(Dw),
        ...Yw ? (0, Ow.f)(mw, Yw) : {
          onClick: mw
        },
        children: [(0, Cw.jsx)(Ww.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Cw.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Cw.jsx)(Sw.c, {
            text: null !== (dw = Hw(Kw)) && void 0 !== dw ? dw : ""
          })
        }), !tw && void 0 !== bw && (0, Cw.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Cw.jsx)(Sw.c, {
            text: null !== (xw = Hw(bw)) && void 0 !== xw ? xw : ""
          })
        })]
      })
    }
  },
  8630: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1446);

    function Ow(ww) {
      let {
        columns: dw,
        rows: xw,
        getRowKey: Kw,
        renderRow: Ow,
        className: Ww,
        style: Sw
      } = ww;
      return (0, vw.jsxs)("table", {
        className: ow()("Table", Ww),
        style: Sw,
        children: [(0, vw.jsx)("thead", {
          children: (0, vw.jsx)("tr", {
            children: dw.map((ww => (0, vw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, vw.jsx)("tbody", {
          children: xw.map(((ww, dw) => (0, vw.jsx)(sw.Fragment, {
            children: Ow(ww, dw)
          }, Kw(ww))))
        })]
      })
    }
  },
  42810: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => mw,
      e: () => Cw,
      g: () => Dw,
      i: () => ow,
      l: () => tw,
      n: () => Ow,
      r: () => bw,
      s: () => Ww,
      w: () => Mw,
      z: () => Sw
    });
    var sw = xw(17),
      Kw = xw(1847);
    const ow = "clientGameKillfeedChanged";
    let vw = null;

    function Ow() {
      return (0, Kw.f)() ? null : vw
    }

    function Ww() {
      sw.m.Mb(ow)
    }

    function Sw(ww) {
      return vw = ww, Ww(), () => {
        vw === ww && (vw = null, Ww())
      }
    }
    const Cw = "clientGameBesideCornerChanged";
    let Hw = !1;

    function bw() {
      return !(0, Kw.f)() && Hw
    }

    function mw() {
      return Hw = !0, sw.m.Mb(Cw), () => {
        Hw = !1, sw.m.Mb(Cw)
      }
    }
    const Dw = "clientGameHeldItemLabelChanged";
    let Yw = null;

    function tw() {
      return (0, Kw.f)() ? null : Yw
    }

    function Mw(ww) {
      return Yw = ww, sw.m.Mb(Dw), () => {
        Yw === ww && (Yw = null, sw.m.Mb(Dw))
      }
    }
  },
  65707: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      i: () => vw
    });
    var sw = xw(17),
      Kw = xw(1971);
    class ow {
      constructor(ww, dw) {
        this.sliceEvent = ww, this.slices = dw, this.seq = 0
      }
      get(ww) {
        return this.slices[ww]
      }
      set(ww, dw) {
        this.slices[ww] = dw, sw.m.Mb(this.sliceEvent(ww), dw, !0)
      }
      entry(ww) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ww
        }
      }
    }

    function vw(ww, dw) {
      return (0, Kw.e)(ww.sliceEvent(dw), (() => ww.get(dw)))
    }
  },
  65733: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(42888),
      vw = xw(1446);

    function Ow(ww) {
      let {
        place: dw,
        hidden: xw = !1,
        children: sw
      } = ww;
      return "OverHotbar" !== dw ? (0, vw.jsx)("div", {
        className: Kw()("ClientGameCentreSlot", dw, {
          Hidden: xw
        }),
        children: sw
      }) : (0, vw.jsx)(ow.h, {
        children: (0, vw.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, vw.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: sw
          })
        })
      })
    }
  },
  65677: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => Ww
    });
    var sw = xw(65686),
      Kw = xw(45842),
      ow = xw(17);
    const vw = "clientGame:mapVote";
    class Ow {
      constructor(ww, dw) {
        this.Mb = ww, this.api = dw, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ww => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ww
          }), this.flush()
        }, this.addMap = (ww, dw) => {
          this.api.sendMessageToServer(sw.i, {
            lobbyMapKey: ww,
            shownPrice: dw
          })
        }, this.showAddMap = ww => {
          this.api.sendMessageToServer(sw.l, {
            shown: ww
          })
        }, this.setHidden = ww => {
          this.set({
            ...this.view,
            hidden: ww
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ww) {
        const dw = ww.map((ww => ww[0])).join("\n");
        if (dw !== this.cardsKey) return this.cardsKey = dw, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const xw = this.view.pending;
        if (null === xw) return;
        const sw = ww.find((ww => ww[0] === xw));
        (!sw || sw[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ww = this.view.pending;
        this.unsent && null !== ww && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(sw.n, {
          lobbyMapKey: ww
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ww || this.set({
            ...this.view,
            pending: null
          })
        }), Kw.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ww) {
        this.view = ww, this.Mb(ww)
      }
    }

    function Ww(ww) {
      return new Ow((ww => {
        ow.m.Mb(vw, ww, !0)
      }), ww)
    }
  },
  65728: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kd
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(65686),
      Ow = xw(42888),
      Ww = xw(1943),
      Sw = xw(39892),
      Cw = xw(2905),
      Hw = xw(2895),
      bw = xw(8621),
      mw = xw(1649),
      Dw = xw(3765),
      Yw = xw(2802),
      tw = xw(7617),
      Mw = xw(6077),
      nw = xw(2038),
      Vw = xw(1688),
      Iw = xw(1693),
      Nw = xw(14),
      Pw = xw(1417),
      yw = xw(2877),
      Ew = xw(1567),
      fw = xw(2071),
      Jw = xw(65677),
      pw = xw(1829),
      Tw = xw(149);
    const Uw = {
      [vw.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: pw.U
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function iw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uw;
      return null !== (dw = (0, Tw.e)(xw, ww)) && void 0 !== dw ? dw : null
    }
    var aw = xw(45842),
      Aw = xw(2424),
      jw = xw(5468);
    var hw = xw(4943),
      qw = xw(2826),
      uw = xw(1793),
      rw = xw(1631),
      lw = xw(5410),
      kw = xw(1446);
    const Qw = 1e4,
      Rw = 6e4;
    let zw = null;

    function ew() {
      var ww, dw;
      return null !== (ww = null === (dw = iw(vw.e)) || void 0 === dw ? void 0 : dw.price) && void 0 !== ww ? ww : null
    }

    function Gw(ww, dw, xw, Kw) {
      const {
        t: ow
      } = (0, Ew.I)(), [Ow, Ww] = (0, sw.useState)(!1), [Sw, Cw] = (0, sw.useState)(!1), Hw = Kw && "open" === (null === ww || void 0 === ww ? void 0 : ww[0]) ? ww[1] : null, bw = Kw && "pending" === (null === ww || void 0 === ww ? void 0 : ww[0]);
      (0, sw.useEffect)((() => {
        if (!Kw) return;
        dw.showAddMap(!0);
        const ww = setInterval((() => {
          dw.showAddMap(!0)
        }), Qw);
        return () => {
          clearInterval(ww), dw.showAddMap(!1)
        }
      }), [Kw, dw]), (0, sw.useEffect)((() => {
        if (!Sw) return;
        const ww = setTimeout((() => {
          Cw(!1)
        }), aw.b);
        return () => {
          clearTimeout(ww)
        }
      }), [Sw, ww]);
      const mw = bw || void 0 !== ww && null !== ww && "open" !== ww[0];
      (0, sw.useEffect)((() => {
        mw && Sw && Cw(!1)
      }), [mw, Sw]), (0, sw.useEffect)((() => {
        null === Hw && Ww(!1)
      }), [Hw]);
      return {
        maps: Hw,
        adding: bw || Sw,
        pickerOpen: Ow && null !== Hw,
        pressAdd: () => {
          (0, Aw.h)({
            id: "map_vote.add_map"
          }), Ww(!0)
        },
        pressBack: () => {
          (0, Aw.h)({
            id: "map_vote.add_map_back"
          }), Ww(!1)
        },
        buy: ww => {
          const [sw, Kw, Ow] = ww;
          (0, Aw.h)({
            id: "map_vote.add_map_pick",
            value: sw
          });
          const Sw = function() {
            var ww, dw;
            const xw = null !== (ww = null === (dw = lw.premiumCurrencyWalletStore.getState().data) || void 0 === dw ? void 0 : dw.balance) && void 0 !== ww ? ww : null,
              sw = ew();
            if (null === xw || null === sw) return null;
            return xw < sw ? "short" : "decline"
          }();
          (async function(ww, dw, xw) {
            const sw = iw(ww);
            return null === sw ? null : await (0, jw.k)(dw, xw, sw.price, `inGameItem:${ww}`) ? sw.price : null
          })(vw.e, ow("mapPick:confirmTitle", {
            map: Kw
          }), (0, kw.jsx)(Fw, {
            name: Kw,
            src: `/textures/games/${xw}/${Ow}`
          })).then((ww => {
            (0, Aw.h)({
              id: "map_vote.add_map_confirm",
              value: null !== ww ? "buy" : null !== Sw && void 0 !== Sw ? Sw : "unknown"
            }), null !== ww && (Ww(!1), Cw(!0), dw.addMap(sw, ww))
          }))
        }
      }
    }

    function Fw(ww) {
      let {
        name: dw,
        src: xw
      } = ww;
      const {
        t: sw
      } = (0, Ew.I)();
      return (0, kw.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, kw.jsx)("img", {
          alt: "",
          src: xw
        }), (0, kw.jsx)("div", {
          className: "MapAddConfirmName",
          children: dw
        }), (0, kw.jsx)("div", {
          className: "MapAddConfirmText",
          children: sw("mapPick:confirmText")
        })]
      })
    }

    function Zw(ww) {
      let {
        price: dw
      } = ww;
      return (0, kw.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, kw.jsx)(hw.m, {}), dw]
      })
    }

    function Xw(ww) {
      let {
        adding: dw,
        price: xw,
        onOpen: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ew.I)();
      return (0, kw.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: dw,
        ...(0, fw.f)(sw, "pointerup"),
        children: [(0, kw.jsx)(Ww.b, {
          name: "plus"
        }), Kw(dw ? "mapPick:adding" : "mapPick:addMapShort"), !dw && (0, kw.jsx)(Zw, {
          price: xw
        })]
      })
    }

    function Bw(ww) {
      let {
        maps: dw,
        imageDir: xw,
        onPick: sw,
        onBack: Kw
      } = ww;
      const {
        t: ow
      } = (0, Ew.I)();
      return (0, kw.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, kw.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, kw.jsx)("span", {
            className: "MapVoteTitle",
            children: ow("mapPick:pickTitle")
          }), (0, kw.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, fw.f)(Kw, "pointerup"),
            children: [(0, kw.jsx)(Ww.b, {
              name: "arrow-left"
            }), ow("mapPick:back")]
          })]
        }), (0, kw.jsx)("div", {
          className: "MapAddPickerMaps",
          children: dw.map((ww => {
            const [dw, Kw, ow] = ww;
            return (0, kw.jsx)(Lw, {
              name: Kw,
              src: `/textures/games/${xw}/${ow}`,
              onPick: () => {
                sw(ww)
              }
            }, dw)
          }))
        })]
      })
    }

    function Lw(ww) {
      let {
        name: dw,
        src: xw,
        onPick: Kw
      } = ww;
      const [ow, vw] = (0, sw.useState)(!1);
      return (0, kw.jsxs)(mw.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, fw.f)(Kw, "pointerup"),
        children: [(0, kw.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !ow && (0, kw.jsx)("img", {
            alt: "",
            src: xw,
            onError: () => {
              vw(!0)
            }
          })
        }), (0, kw.jsx)("span", {
          className: "MapAddPickerMapName",
          children: dw
        })]
      })
    }

    function gw(ww) {
      var dw;
      let {
        addedBy: xw
      } = ww;
      const {
        t: sw
      } = (0, Ew.I)(), Kw = null === (dw = (0, yw.k)("players").byId[xw]) || void 0 === dw ? void 0 : dw.name, ow = Kw ? sw("mapPick:addedBy", {
        player: (0, rw.g)(Kw, qw.gameBridge.latest("hiddenPlayerNames"))
      }) : sw("mapPick:addedTag");
      return (0, kw.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, kw.jsx)(Ww.b, {
          name: "plus"
        }), (0, kw.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: ow
        })]
      })
    }
    var wd = xw(65725);
    const dd = "mapVoteStrip",
      xd = 8;

    function sd() {
      const ww = (0, Vw.y)();
      return 1 === ww.length && ww[0] === dd && ((0, Vw.z)(dd), !0)
    }

    function Kd(ww) {
      var dw, xw, Kw, bw, Dw;
      let {
        maps: Vw,
        myVoteWeight: yw,
        votes: Tw,
        imageDir: Uw,
        mutationLabel: iw,
        className: aw,
        mapAdd: jw
      } = ww;
      const {
        t: hw
      } = (0, Ew.I)(), qw = yw > 1, rw = (0, Cw.h)(), lw = !qw && rw, [Qw, Fw] = (0, sw.useState)(null), Zw = (0, nw.j)(Jw.d, Tw.getView()), {
        isTouchScreen: Lw,
        loadingOverlayVisible: gw
      } = (0, Nw.o)(["isTouchScreen", "loadingOverlayVisible"]), xd = (0, Pw.o)().length > 0, Kd = (0, wd.f)(Qw, Lw), vd = function() {
        const ww = !1,
          [dw, xw] = (0, sw.useState)(!0 === zw);
        return (0, sw.useEffect)((() => {
          let ww = !0;
          return (0, uw.s)(pw.U, {
            maxAgeMs: Rw
          }).catch((() => null)).then((dw => {
            zw = null !== dw && void 0 !== dw ? dw : zw, ww && xw(!0 === zw)
          })), () => {
            ww = !1
          }
        }), [ww]), dw
      }(), Od = Gw(jw, Tw, Uw, vd), Wd = ew(), Sd = vd && null !== Wd && (null !== Od.maps || Od.adding);
      ! function(ww) {
        const dw = (0, sw.useRef)(!1);
        (0, sw.useEffect)((() => {
          ww && !dw.current && (dw.current = !0, (0, Aw.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [ww])
      }(Sd && !Od.adding && !Zw.hidden && !gw && !xd);
      const Cd = (0, Mw.b)(),
        Hd = !Lw && !Zw.hidden && !xd && !Cd;
      (0, tw.c)(!0, Hd, dd, !0);
      const bd = Hd && !gw;
      (0, sw.useEffect)((() => {
        if (!bd) return;
        const ww = ww => {
          var dw;
          ww.isTrusted && "mouse" === ww.pointerType && ww.target === (null === (dw = (0, Iw.Bb)().gameRender()) || void 0 === dw ? void 0 : dw.canvas) && sd() && Tw.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ww, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ww, {
            capture: !0
          })
        }
      }), [bd, Tw]);
      const md = lw && !gw;
      (0, sw.useEffect)((() => {
        md && (0, Hw.e)()
      }), [md]);
      const Dd = null !== (dw = null !== (xw = Zw.pending) && void 0 !== xw ? xw : null === (Kw = Vw.find((ww => ww[6]))) || void 0 === Kw ? void 0 : Kw[0]) && void 0 !== dw ? dw : null,
        Yd = null !== (bw = null === (Dw = Vw.find((ww => ww[0] === Dd))) || void 0 === Dw ? void 0 : Dw[1]) && void 0 !== bw ? bw : null;
      return gw ? null : Zw.hidden ? (0, kw.jsx)(Ow.h, {
        children: (0, kw.jsxs)(mw.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, fw.f)((() => {
            Tw.setHidden(!1)
          }), "pointerup"),
          children: [(0, kw.jsx)("span", {
            className: "MapVoteChipLabel",
            children: hw("clientGameLobby:mapVote")
          }), (0, kw.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Yd && void 0 !== Yd ? Yd : hw("clientGameLobby:notVoted")
          }), !Lw && (0, kw.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [hw("clientGameLobby:voteInShop"), (0, kw.jsx)(Yw.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, kw.jsx)(Ww.b, {
            name: "angle-up"
          })]
        })
      }) : (0, kw.jsx)("div", {
        className: ow()("MapVoteOverlay", {
          Touch: Lw
        }),
        style: null === Kd ? void 0 : {
          top: Kd.top,
          height: Kd.bottom - Kd.top
        },
        children: (0, kw.jsxs)(mw.e, {
          level: 3,
          surface: "hud",
          ref: Fw,
          className: ow()("MapVoteStrip", aw, {
            Touch: Lw
          }),
          children: [(0, kw.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, kw.jsx)("span", {
              className: "MapVoteTitle",
              children: hw("clientGameLobby:voteTitle")
            }), (0, kw.jsx)("span", {
              className: "MapVoteHint",
              children: hw("clientGameLobby:voteHint")
            }), lw && (0, kw.jsx)(Sw.d, {
              title: hw("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Hw.b)("voteStrip")
              }
            }), Sd && (0, kw.jsx)(Xw, {
              adding: Od.adding,
              price: Wd,
              onOpen: () => {
                Od.adding || Od.pressAdd()
              }
            }), (0, kw.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, fw.f)((() => {
                Tw.setHidden(!0)
              }), "pointerup"),
              children: [hw("clientGameLobby:hide"), (0, kw.jsx)(Ww.b, {
                name: "angle-down"
              })]
            })]
          }), qw && (0, kw.jsx)("div", {
            className: "MapVoteHyperLine",
            children: hw("hyperMapVote:yourVoteCounts")
          }), Od.pickerOpen && null !== Od.maps && (0, kw.jsx)(Bw, {
            maps: Od.maps,
            imageDir: Uw,
            onPick: Od.buy,
            onBack: Od.pressBack
          }), (0, kw.jsx)("div", {
            className: "MapVoteCards",
            hidden: Od.pickerOpen,
            style: {
              "--map-cards": Vw.length
            },
            children: Vw.map(((ww, dw) => (0, kw.jsx)(od, {
              map: ww,
              chance: (0, vw.r)(Vw, dw),
              mine: Dd === ww[0],
              onVote: ww => {
                Tw.vote(ww), sd()
              },
              showHeads: !Lw,
              imageDir: Uw,
              mutationLabel: iw(ww[3]),
              addShown: vd
            }, ww[0])))
          })]
        })
      })
    }

    function od(ww) {
      let {
        map: dw,
        chance: xw,
        mine: Kw,
        onVote: vw,
        showHeads: Ow,
        imageDir: Sw,
        mutationLabel: Cw,
        addShown: Hw
      } = ww;
      const {
        t: Dw
      } = (0, Ew.I)(), [Yw, tw, Mw, , nw, , , Vw, Iw, Nw] = dw, [Pw, yw] = (0, sw.useState)(!1);
      return (0, kw.jsxs)(mw.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: ow()("MapVoteCard", {
          Mine: Kw
        }),
        "aria-pressed": Kw,
        ...(0, fw.f)((() => {
          Kw || vw(Yw)
        }), "pointerup"),
        children: [(0, kw.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Iw && (0, kw.jsx)(bw.c, {
            game: {
              schematicId: Iw
            }
          }), null === Iw && !Pw && (0, kw.jsx)("img", {
            alt: "",
            src: `/textures/games/${Sw}/${Mw}`,
            onError: () => {
              yw(!0)
            }
          }), nw && (0, kw.jsx)("span", {
            className: "MapVoteCardNew",
            children: Dw("clientGameLobby:new")
          }), Nw && Hw && (0, kw.jsx)(gw, {
            addedBy: Nw
          }), null !== Cw && (0, kw.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Cw
          }), !Kw && (0, kw.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Dw("clientGameLobby:vote")
          }), Kw && (0, kw.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, kw.jsx)(Ww.b, {
              name: "check"
            })
          })]
        }), (0, kw.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, kw.jsx)("span", {
            className: "MapVoteCardName",
            children: tw
          }), (0, kw.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Vw.length, (0, kw.jsx)(Ww.b, {
              name: "user"
            })]
          })]
        }), (0, kw.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, kw.jsx)("i", {
            style: {
              width: `${xw}%`
            }
          })
        }), (0, kw.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ow && (0, kw.jsx)(vd, {
            voters: Vw
          }), (0, kw.jsx)("span", {
            className: "MapVoteCardChance",
            children: Dw("clientGameLobby:chance", {
              percent: xw
            })
          })]
        })]
      })
    }

    function vd(ww) {
      let {
        voters: dw
      } = ww;
      const xw = (0, yw.k)("players");
      return (0, kw.jsx)("span", {
        className: "MapVoteCardHeads",
        children: dw.slice(0, xd).map((ww => {
          var dw;
          const sw = null === (dw = xw.byId[ww]) || void 0 === dw ? void 0 : dw.cosmetics;
          return sw && (0, kw.jsx)(Dw.e, {
            cosmetics: sw
          }, ww)
        }))
      })
    }
  },
  65695: (ww, dw, xw) => {
    xw.d(dw, {
      g: () => mw,
      b: () => Yw,
      c: () => Dw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(1649),
      Ow = xw(2053),
      Ww = xw(7621),
      Sw = xw(8630),
      Cw = xw(5027),
      Hw = xw(65698),
      bw = xw(1446);

    function mw(ww) {
      let {
        titleId: dw,
        title: xw,
        meta: sw,
        leading: Sw,
        className: Hw,
        children: mw,
        footer: Dw
      } = ww;
      return (0, bw.jsx)(Ww.d, {
        close: Cw.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, bw.jsxs)(vw.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: Kw()("MatchBoard", Hw),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": dw,
          children: [(0, bw.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Sw, (0, bw.jsxs)("h2", {
              id: dw,
              className: "SmallTextBold",
              children: [(0, bw.jsx)(ow.b, {
                name: "list"
              }), xw]
            }), (0, bw.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: sw
            }), (0, bw.jsx)(Ow.i, {
              className: "MatchBoardClose",
              onClick: Cw.n
            })]
          }), (0, bw.jsx)("div", {
            className: "MatchBoardColumns",
            children: mw
          }), Dw && (0, bw.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Dw
          })]
        })
      })
    }

    function Dw(ww) {
      let {
        columns: dw,
        teamStyle: xw,
        rows: sw,
        getRowKey: ow,
        renderRow: Ow,
        className: Ww,
        card: Cw = !1
      } = ww;
      const Hw = (0, bw.jsx)(Sw.e, {
        className: Kw()("MatchBoardTable", {
          Team: void 0 !== xw
        }),
        columns: dw,
        rows: sw,
        getRowKey: ow,
        renderRow: Ow
      });
      return Cw ? (0, bw.jsx)(vw.e, {
        level: 2,
        surface: "content",
        className: Kw()("MatchBoardColumn", Ww),
        style: xw,
        children: Hw
      }) : (0, bw.jsx)("div", {
        className: Kw()("MatchBoardColumn", Ww),
        style: xw,
        children: Hw
      })
    }

    function Yw(ww) {
      let {
        playerId: dw,
        name: xw,
        mine: sw,
        dead: ow,
        values: vw,
        lead: Ow,
        note: Ww,
        style: Sw
      } = ww;
      return (0, bw.jsxs)("tr", {
        className: Kw()({
          Mine: sw,
          Dead: ow
        }),
        style: Sw,
        children: [(0, bw.jsx)("td", {
          children: (0, bw.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ow, (0, bw.jsx)(Hw.e, {
              playerId: dw
            }), (0, bw.jsx)("span", {
              className: "MatchBoardNameText",
              children: xw
            }), Ww && (0, bw.jsx)("small", {
              className: "MatchBoardNote",
              children: Ww
            })]
          })
        }), vw.map(((ww, dw) => (0, bw.jsx)("td", {
          children: ww
        }, dw)))]
      })
    }
  },
  65760: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(1446);
    const Ow = 19,
      Ww = 2 * Math.PI * Ow;

    function Sw(ww) {
      let {
        secondsLeft: dw,
        totalSeconds: xw,
        done: sw,
        className: Sw
      } = ww;
      const Cw = xw > 0 ? Math.min(1, dw / xw) : 0;
      return (0, vw.jsxs)("div", {
        className: Kw()("MatchCountdownRing", Sw),
        children: [(0, vw.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, vw.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ow
          }), (0, vw.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ow,
            strokeDasharray: Ww,
            strokeDashoffset: Ww * (1 - (sw ? 0 : Cw))
          })]
        }), (0, vw.jsxs)("b", {
          className: "FullyFancyText",
          children: [sw && (0, vw.jsx)(ow.b, {
            name: "check"
          }), !sw && dw]
        })]
      })
    }
  },
  65755: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww
    });
    var sw = xw(1943),
      Kw = xw(1649),
      ow = xw(65760),
      vw = xw(65698),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        killerId: dw,
        eyebrow: xw,
        title: Ww,
        detail: Sw,
        state: Cw
      } = ww;
      return (0, Ow.jsxs)(Kw.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== dw && (0, Ow.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ow.jsx)(vw.e, {
            playerId: dw
          })
        }), null === dw && (0, Ow.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ow.jsx)(sw.b, {
            name: "skull"
          })
        }), (0, Ow.jsxs)("div", {
          className: "MatchDeathWho",
          children: [xw && (0, Ow.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: xw
          }), (0, Ow.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ww
          }), Sw && (0, Ow.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Sw
          })]
        }), (0, Ow.jsx)(ow.c, {
          secondsLeft: Cw.secondsLeft,
          totalSeconds: Cw.totalSeconds,
          done: Cw.alive || Cw.secondsLeft <= 0
        })]
      })
    }
  },
  65751: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw = xw(66),
      Kw = xw(5027);

    function ow(ww) {
      (0, sw.useEffect)((() => {
        if (!ww) return;
        const dw = (0, Kw.E)(Kw.B);
        return () => {
          dw(), (0, Kw.m)()
        }
      }), [ww])
    }
  },
  65748: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => vw
    });
    var sw = xw(66);
    const Kw = 3e3;

    function ow(ww, dw) {
      return ww >= dw - Kw
    }

    function vw(ww, dw) {
      var xw;
      const Kw = (0, sw.useRef)(performance.now()),
        vw = (0, sw.useRef)(dw);
      !dw && vw.current && (Kw.current = performance.now()), vw.current = dw;
      const Ow = (0, sw.useRef)(null);
      return ww && ow(ww.at, Kw.current) && (Ow.current = {
        diedAt: Kw.current,
        wire: ww.wire
      }), (null === (xw = Ow.current) || void 0 === xw ? void 0 : xw.diedAt) === Kw.current ? Ow.current.wire : null
    }
  },
  65730: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw = xw(65721);
    const Kw = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function ow(ww, dw) {
      (0, sw.c)(null === dw ? null : ww, dw, Kw)
    }
  },
  65740: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(66);

    function Kw(ww) {
      const [dw, xw] = (0, sw.useReducer)((ww => ww + 1), 0);
      (0, sw.useEffect)((() => {
        const dw = ww - performance.now();
        if (0 === ww || dw <= 0) return;
        const sw = window.setTimeout(xw, Math.ceil(dw));
        return () => {
          window.clearTimeout(sw)
        }
      }), [ww, dw])
    }
  },
  65686: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      i: () => ow,
      l: () => vw,
      n: () => sw,
      r: () => Kw
    });
    const sw = "lobbyMapVote";

    function Kw(ww, dw) {
      const xw = ww.reduce(((ww, dw) => ww + dw[5]), 0);
      return 0 === xw ? 0 === ww.length ? 0 : Math.round(100 / ww.length) : Math.round(ww[dw][5] / xw * 100)
    }
    const ow = "lobbyMapAdd",
      vw = "lobbyMapAddShown",
      Ow = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);