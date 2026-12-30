export const id = 145;
export const ids = [145];
export const modules = {
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39758: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em
    });
    var am = Qm(1523),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1969),
      gm = Qm(1963),
      Ym = Qm(2895),
      cm = Qm(2653),
      Km = Qm(1375);

    function ym(mm) {
      return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
        ...mm,
        style: {
          ...mm.style,
          colour: void 0,
          color: void 0
        }
      } : mm)) : mm
    }

    function em(mm) {
      var xm, Qm;
      let {
        title: Xm,
        buttonText: em,
        onClick: Fm,
        analyticsClick: bm,
        touchPressOn: Vm,
        compact: Dm = !1
      } = mm;
      return (0, Km.jsxs)(am.e, {
        level: 2,
        className: Om()("ShopHyperOffer", {
          Compact: Dm
        }),
        "data-pad-focusable": !0,
        ...(0, nm.getAnalyticsClickAttributes)(bm),
        ...Vm ? (0, gm.e)(Fm, Vm) : {
          onClick: Fm
        },
        children: [(0, Km.jsx)(Ym.c, {
          className: "ShopHyperOfferLogo"
        }), (0, Km.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Km.jsx)(cm.b, {
            text: null !== (xm = ym(Xm)) && void 0 !== xm ? xm : ""
          })
        }), !Dm && void 0 !== em && (0, Km.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Km.jsx)(cm.b, {
            text: null !== (Qm = ym(em)) && void 0 !== Qm ? Qm : ""
          })
        })]
      })
    }
  },
  8636: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1375);

    function gm(mm) {
      let {
        columns: xm,
        rows: Qm,
        getRowKey: Xm,
        renderRow: gm,
        className: Ym,
        style: cm
      } = mm;
      return (0, nm.jsxs)("table", {
        className: Om()("Table", Ym),
        style: cm,
        children: [(0, nm.jsx)("thead", {
          children: (0, nm.jsx)("tr", {
            children: xm.map((mm => (0, nm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, nm.jsx)("tbody", {
          children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
            children: gm(mm, xm)
          }, Xm(mm))))
        })]
      })
    }
  },
  42688: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Fm,
      d: () => Km,
      e: () => bm,
      i: () => Om,
      m: () => Dm,
      p: () => gm,
      q: () => em,
      s: () => Ym,
      v: () => um,
      y: () => cm
    });
    var am = Qm(23),
      Xm = Qm(1747);
    const Om = "clientGameKillfeedChanged";
    let nm = null;

    function gm() {
      return (0, Xm.g)() ? null : nm
    }

    function Ym() {
      am.k.LK(Om)
    }

    function cm(mm) {
      return nm = mm, Ym(), () => {
        nm === mm && (nm = null, Ym())
      }
    }
    const Km = "clientGameBesideCornerChanged";
    let ym = !1;

    function em() {
      return !(0, Xm.g)() && ym
    }

    function Fm() {
      return ym = !0, am.k.LK(Km), () => {
        ym = !1, am.k.LK(Km)
      }
    }
    const bm = "clientGameHeldItemLabelChanged";
    let Vm = null;

    function Dm() {
      return (0, Xm.g)() ? null : Vm
    }

    function um(mm) {
      return Vm = mm, am.k.LK(bm), () => {
        Vm === mm && (Vm = null, am.k.LK(bm))
      }
    }
  },
  65858: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      f: () => nm
    });
    var am = Qm(23),
      Xm = Qm(1858);
    class Om {
      constructor(mm, xm) {
        this.sliceEvent = mm, this.slices = xm, this.seq = 0
      }
      get(mm) {
        return this.slices[mm]
      }
      set(mm, xm) {
        this.slices[mm] = xm, am.k.LK(this.sliceEvent(mm), xm, !0)
      }
      entry(mm) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: mm
        }
      }
    }

    function nm(mm, xm) {
      return (0, Xm.d)(mm.sliceEvent(xm), (() => mm.get(xm)))
    }
  },
  65902: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(42764),
      nm = Qm(1375);

    function gm(mm) {
      let {
        place: xm,
        hidden: Qm = !1,
        children: am
      } = mm;
      return "OverHotbar" !== xm ? (0, nm.jsx)("div", {
        className: Xm()("ClientGameCentreSlot", xm, {
          Hidden: Qm
        }),
        children: am
      }) : (0, nm.jsx)(Om.c, {
        children: (0, nm.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, nm.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: am
          })
        })
      })
    }
  },
  65836: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Ym
    });
    var am = Qm(65843),
      Xm = Qm(45703),
      Om = Qm(23);
    const nm = "clientGame:mapVote";
    class gm {
      constructor(mm, xm) {
        this.LK = mm, this.api = xm, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = mm => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: mm
          }), this.flush()
        }, this.addMap = (mm, xm) => {
          this.api.sendMessageToServer(am.i, {
            lobbyMapKey: mm,
            shownPrice: xm
          })
        }, this.showAddMap = mm => {
          this.api.sendMessageToServer(am.k, {
            shown: mm
          })
        }, this.setHidden = mm => {
          this.set({
            ...this.view,
            hidden: mm
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(mm) {
        const xm = mm.map((mm => mm[0])).join("\n");
        if (xm !== this.cardsKey) return this.cardsKey = xm, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Qm = this.view.pending;
        if (null === Qm) return;
        const am = mm.find((mm => mm[0] === Qm));
        (!am || am[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const mm = this.view.pending;
        this.unsent && null !== mm && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(am.m, {
          lobbyMapKey: mm
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== mm || this.set({
            ...this.view,
            pending: null
          })
        }), Xm.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(mm) {
        this.view = mm, this.LK(mm)
      }
    }

    function Ym(mm) {
      return new gm((mm => {
        Om.k.LK(nm, mm, !0)
      }), mm)
    }
  },
  65892: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xx
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(65843),
      gm = Qm(42764),
      Ym = Qm(1835),
      cm = Qm(39758),
      Km = Qm(2791),
      ym = Qm(2781),
      em = Qm(8632),
      Fm = Qm(1523),
      bm = Qm(3758),
      Vm = Qm(2659),
      Dm = Qm(7656),
      um = Qm(6199),
      Pm = Qm(1920),
      tm = Qm(1582),
      Jm = Qm(1588),
      Am = Qm(16),
      Zm = Qm(1351),
      km = Qm(2762),
      om = Qm(1469),
      Sm = Qm(1963),
      Tm = Qm(65836),
      rm = Qm(1567),
      dm = Qm(123);
    const sm = {
      [nm.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: rm._
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Gm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sm;
      return null !== (xm = (0, dm.b)(Qm, mm)) && void 0 !== xm ? xm : null
    }
    var fm = Qm(45703),
      hm = Qm(2278),
      Um = Qm(5597);
    var Nm = Qm(4998),
      wm = Qm(2695),
      Im = Qm(1700),
      Em = Qm(1513),
      Bm = Qm(5522),
      pm = Qm(1375);
    const lm = 1e4,
      Mm = 6e4;
    let im = null;

    function Wm() {
      var mm, xm;
      return null !== (mm = null === (xm = Gm(nm.e)) || void 0 === xm ? void 0 : xm.price) && void 0 !== mm ? mm : null
    }

    function jm(mm, xm, Qm, Xm) {
      const {
        t: Om
      } = (0, om.A)(), [gm, Ym] = (0, am.useState)(!1), [cm, Km] = (0, am.useState)(!1), ym = Xm && "open" === (null === mm || void 0 === mm ? void 0 : mm[0]) ? mm[1] : null, em = Xm && "pending" === (null === mm || void 0 === mm ? void 0 : mm[0]);
      (0, am.useEffect)((() => {
        if (!Xm) return;
        xm.showAddMap(!0);
        const mm = setInterval((() => {
          xm.showAddMap(!0)
        }), lm);
        return () => {
          clearInterval(mm), xm.showAddMap(!1)
        }
      }), [Xm, xm]), (0, am.useEffect)((() => {
        if (!cm) return;
        const mm = setTimeout((() => {
          Km(!1)
        }), fm.e);
        return () => {
          clearTimeout(mm)
        }
      }), [cm, mm]);
      const Fm = em || void 0 !== mm && null !== mm && "open" !== mm[0];
      (0, am.useEffect)((() => {
        Fm && cm && Km(!1)
      }), [Fm, cm]), (0, am.useEffect)((() => {
        null === ym && Ym(!1)
      }), [ym]);
      return {
        maps: ym,
        adding: em || cm,
        pickerOpen: gm && null !== ym,
        pressAdd: () => {
          (0, hm.d)({
            id: "map_vote.add_map"
          }), Ym(!0)
        },
        pressBack: () => {
          (0, hm.d)({
            id: "map_vote.add_map_back"
          }), Ym(!1)
        },
        buy: mm => {
          const [am, Xm, gm] = mm;
          (0, hm.d)({
            id: "map_vote.add_map_pick",
            value: am
          });
          const cm = function() {
            var mm, xm;
            const Qm = null !== (mm = null === (xm = Bm.premiumCurrencyWalletStore.getState().data) || void 0 === xm ? void 0 : xm.balance) && void 0 !== mm ? mm : null,
              am = Wm();
            if (null === Qm || null === am) return null;
            return Qm < am ? "short" : "decline"
          }();
          (async function(mm, xm, Qm) {
            const am = Gm(mm);
            return null === am ? null : await (0, Um.m)(xm, Qm, am.price, `inGameItem:${mm}`) ? am.price : null
          })(nm.e, Om("mapPick:confirmTitle", {
            map: Xm
          }), (0, pm.jsx)(qm, {
            name: Xm,
            src: `/textures/games/${Qm}/${gm}`
          })).then((mm => {
            (0, hm.d)({
              id: "map_vote.add_map_confirm",
              value: null !== mm ? "buy" : null !== cm && void 0 !== cm ? cm : "unknown"
            }), null !== mm && (Ym(!1), Km(!0), xm.addMap(am, mm))
          }))
        }
      }
    }

    function qm(mm) {
      let {
        name: xm,
        src: Qm
      } = mm;
      const {
        t: am
      } = (0, om.A)();
      return (0, pm.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, pm.jsx)("img", {
          alt: "",
          src: Qm
        }), (0, pm.jsx)("div", {
          className: "MapAddConfirmName",
          children: xm
        }), (0, pm.jsx)("div", {
          className: "MapAddConfirmText",
          children: am("mapPick:confirmText")
        })]
      })
    }

    function zm(mm) {
      let {
        price: xm
      } = mm;
      return (0, pm.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, pm.jsx)(Nm.l, {}), xm]
      })
    }

    function Lm(mm) {
      let {
        adding: xm,
        price: Qm,
        onOpen: am
      } = mm;
      const {
        t: Xm
      } = (0, om.A)();
      return (0, pm.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: xm,
        ...(0, Sm.e)(am, "pointerup"),
        children: [(0, pm.jsx)(Ym.d, {
          name: "plus"
        }), Xm(xm ? "mapPick:adding" : "mapPick:addMapShort"), !xm && (0, pm.jsx)(zm, {
          price: Qm
        })]
      })
    }

    function Cm(mm) {
      let {
        maps: xm,
        imageDir: Qm,
        onPick: am,
        onBack: Xm
      } = mm;
      const {
        t: Om
      } = (0, om.A)();
      return (0, pm.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, pm.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, pm.jsx)("span", {
            className: "MapVoteTitle",
            children: Om("mapPick:pickTitle")
          }), (0, pm.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Sm.e)(Xm, "pointerup"),
            children: [(0, pm.jsx)(Ym.d, {
              name: "arrow-left"
            }), Om("mapPick:back")]
          })]
        }), (0, pm.jsx)("div", {
          className: "MapAddPickerMaps",
          children: xm.map((mm => {
            const [xm, Xm, Om] = mm;
            return (0, pm.jsx)(Rm, {
              name: Xm,
              src: `/textures/games/${Qm}/${Om}`,
              onPick: () => {
                am(mm)
              }
            }, xm)
          }))
        })]
      })
    }

    function Rm(mm) {
      let {
        name: xm,
        src: Qm,
        onPick: Xm
      } = mm;
      const [Om, nm] = (0, am.useState)(!1);
      return (0, pm.jsxs)(Fm.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Sm.e)(Xm, "pointerup"),
        children: [(0, pm.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Om && (0, pm.jsx)("img", {
            alt: "",
            src: Qm,
            onError: () => {
              nm(!0)
            }
          })
        }), (0, pm.jsx)("span", {
          className: "MapAddPickerMapName",
          children: xm
        })]
      })
    }

    function Hm(mm) {
      var xm;
      let {
        addedBy: Qm
      } = mm;
      const {
        t: am
      } = (0, om.A)(), Xm = null === (xm = (0, km.k)("players").byId[Qm]) || void 0 === xm ? void 0 : xm.name, Om = Xm ? am("mapPick:addedBy", {
        player: (0, Em.h)(Xm, wm.gameBridge.latest("hiddenPlayerNames"))
      }) : am("mapPick:addedTag");
      return (0, pm.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, pm.jsx)(Ym.d, {
          name: "plus"
        }), (0, pm.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Om
        })]
      })
    }
    var mx = Qm(65885);
    const xx = "mapVoteStrip",
      Qx = 8;

    function ax() {
      const mm = (0, tm.x)();
      return 1 === mm.length && mm[0] === xx && ((0, tm.B)(xx), !0)
    }

    function Xx(mm) {
      var xm, Qm, Xm, em, bm;
      let {
        maps: tm,
        myVoteWeight: km,
        votes: dm,
        imageDir: sm,
        mutationLabel: Gm,
        className: fm,
        mapAdd: Um
      } = mm;
      const {
        t: Nm
      } = (0, om.A)(), wm = km > 1, Em = (0, Km.f)(), Bm = !wm && Em, [lm, qm] = (0, am.useState)(null), zm = (0, Pm.h)(Tm.d, dm.getView()), {
        isTouchScreen: Rm,
        loadingOverlayVisible: Hm
      } = (0, Am.s)(["isTouchScreen", "loadingOverlayVisible"]), Qx = (0, Zm.m)().length > 0, Xx = (0, mx.d)(lm, Rm), nx = function() {
        const mm = !1,
          [xm, Qm] = (0, am.useState)(!0 === im);
        return (0, am.useEffect)((() => {
          let mm = !0;
          return (0, Im.o)(rm._, {
            maxAgeMs: Mm
          }).catch((() => null)).then((xm => {
            im = null !== xm && void 0 !== xm ? xm : im, mm && Qm(!0 === im)
          })), () => {
            mm = !1
          }
        }), [mm]), xm
      }(), gx = jm(Um, dm, sm, nx), Yx = Wm(), vx = nx && null !== Yx && (null !== gx.maps || gx.adding);
      ! function(mm) {
        const xm = (0, am.useRef)(!1);
        (0, am.useEffect)((() => {
          mm && !xm.current && (xm.current = !0, (0, hm.d)({
            id: "map_vote.add_map_shown"
          }))
        }), [mm])
      }(vx && !gx.adding && !zm.hidden && !Hm && !Qx);
      const cx = (0, um.b)(),
        Kx = !Rm && !zm.hidden && !Qx && !cx;
      (0, Dm.e)(!0, Kx, xx, !0);
      const yx = Kx && !Hm;
      (0, am.useEffect)((() => {
        if (!yx) return;
        const mm = mm => {
          var xm;
          mm.isTrusted && "mouse" === mm.pointerType && mm.target === (null === (xm = (0, Jm.vb)().gameRender()) || void 0 === xm ? void 0 : xm.canvas) && ax() && dm.setHidden(!0)
        };
        return window.addEventListener("pointerdown", mm, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", mm, {
            capture: !0
          })
        }
      }), [yx, dm]);
      const ex = Bm && !Hm;
      (0, am.useEffect)((() => {
        ex && (0, ym.e)()
      }), [ex]);
      const Fx = null !== (xm = null !== (Qm = zm.pending) && void 0 !== Qm ? Qm : null === (Xm = tm.find((mm => mm[6]))) || void 0 === Xm ? void 0 : Xm[0]) && void 0 !== xm ? xm : null,
        bx = null !== (em = null === (bm = tm.find((mm => mm[0] === Fx))) || void 0 === bm ? void 0 : bm[1]) && void 0 !== em ? em : null;
      return Hm ? null : zm.hidden ? (0, pm.jsx)(gm.c, {
        children: (0, pm.jsxs)(Fm.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Sm.e)((() => {
            dm.setHidden(!1)
          }), "pointerup"),
          children: [(0, pm.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Nm("clientGameLobby:mapVote")
          }), (0, pm.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== bx && void 0 !== bx ? bx : Nm("clientGameLobby:notVoted")
          }), !Rm && (0, pm.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Nm("clientGameLobby:voteInShop"), (0, pm.jsx)(Vm.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, pm.jsx)(Ym.d, {
            name: "angle-up"
          })]
        })
      }) : (0, pm.jsx)("div", {
        className: Om()("MapVoteOverlay", {
          Touch: Rm
        }),
        style: null === Xx ? void 0 : {
          top: Xx.top,
          height: Xx.bottom - Xx.top
        },
        children: (0, pm.jsxs)(Fm.e, {
          level: 3,
          surface: "hud",
          ref: qm,
          className: Om()("MapVoteStrip", fm, {
            Touch: Rm
          }),
          children: [(0, pm.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, pm.jsx)("span", {
              className: "MapVoteTitle",
              children: Nm("clientGameLobby:voteTitle")
            }), (0, pm.jsx)("span", {
              className: "MapVoteHint",
              children: Nm("clientGameLobby:voteHint")
            }), Bm && (0, pm.jsx)(cm.b, {
              title: Nm("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, ym.c)("voteStrip")
              }
            }), vx && (0, pm.jsx)(Lm, {
              adding: gx.adding,
              price: Yx,
              onOpen: () => {
                gx.adding || gx.pressAdd()
              }
            }), (0, pm.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Sm.e)((() => {
                dm.setHidden(!0)
              }), "pointerup"),
              children: [Nm("clientGameLobby:hide"), (0, pm.jsx)(Ym.d, {
                name: "angle-down"
              })]
            })]
          }), wm && (0, pm.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Nm("hyperMapVote:yourVoteCounts")
          }), gx.pickerOpen && null !== gx.maps && (0, pm.jsx)(Cm, {
            maps: gx.maps,
            imageDir: sm,
            onPick: gx.buy,
            onBack: gx.pressBack
          }), (0, pm.jsx)("div", {
            className: "MapVoteCards",
            hidden: gx.pickerOpen,
            style: {
              "--map-cards": tm.length
            },
            children: tm.map(((mm, xm) => (0, pm.jsx)(Ox, {
              map: mm,
              chance: (0, nm.n)(tm, xm),
              mine: Fx === mm[0],
              onVote: mm => {
                dm.vote(mm), ax()
              },
              showHeads: !Rm,
              imageDir: sm,
              mutationLabel: Gm(mm[3]),
              addShown: nx
            }, mm[0])))
          })]
        })
      })
    }

    function Ox(mm) {
      let {
        map: xm,
        chance: Qm,
        mine: Xm,
        onVote: nm,
        showHeads: gm,
        imageDir: cm,
        mutationLabel: Km,
        addShown: ym
      } = mm;
      const {
        t: bm
      } = (0, om.A)(), [Vm, Dm, um, , Pm, , , tm, Jm, Am] = xm, [Zm, km] = (0, am.useState)(!1);
      return (0, pm.jsxs)(Fm.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Om()("MapVoteCard", {
          Mine: Xm
        }),
        "aria-pressed": Xm,
        ...(0, Sm.e)((() => {
          Xm || nm(Vm)
        }), "pointerup"),
        children: [(0, pm.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Jm && (0, pm.jsx)(em.c, {
            game: {
              schematicId: Jm
            }
          }), null === Jm && !Zm && (0, pm.jsx)("img", {
            alt: "",
            src: `/textures/games/${cm}/${um}`,
            onError: () => {
              km(!0)
            }
          }), Pm && (0, pm.jsx)("span", {
            className: "MapVoteCardNew",
            children: bm("clientGameLobby:new")
          }), Am && ym && (0, pm.jsx)(Hm, {
            addedBy: Am
          }), null !== Km && (0, pm.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Km
          }), !Xm && (0, pm.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: bm("clientGameLobby:vote")
          }), Xm && (0, pm.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, pm.jsx)(Ym.d, {
              name: "check"
            })
          })]
        }), (0, pm.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, pm.jsx)("span", {
            className: "MapVoteCardName",
            children: Dm
          }), (0, pm.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [tm.length, (0, pm.jsx)(Ym.d, {
              name: "user"
            })]
          })]
        }), (0, pm.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, pm.jsx)("i", {
            style: {
              width: `${Qm}%`
            }
          })
        }), (0, pm.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gm && (0, pm.jsx)(nx, {
            voters: tm
          }), (0, pm.jsx)("span", {
            className: "MapVoteCardChance",
            children: bm("clientGameLobby:chance", {
              percent: Qm
            })
          })]
        })]
      })
    }

    function nx(mm) {
      let {
        voters: xm
      } = mm;
      const Qm = (0, km.k)("players");
      return (0, pm.jsx)("span", {
        className: "MapVoteCardHeads",
        children: xm.slice(0, Qx).map((mm => {
          var xm;
          const am = null === (xm = Qm.byId[mm]) || void 0 === xm ? void 0 : xm.cosmetics;
          return am && (0, pm.jsx)(bm.d, {
            cosmetics: am
          }, mm)
        }))
      })
    }
  },
  65849: (mm, xm, Qm) => {
    Qm.d(xm, {
      h: () => Fm,
      c: () => Vm,
      g: () => bm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1523),
      gm = Qm(1934),
      Ym = Qm(7663),
      cm = Qm(8636),
      Km = Qm(5094),
      ym = Qm(65855),
      em = Qm(1375);

    function Fm(mm) {
      let {
        titleId: xm,
        title: Qm,
        meta: am,
        leading: cm,
        className: ym,
        children: Fm,
        footer: bm
      } = mm;
      return (0, em.jsx)(Ym.e, {
        close: Km.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, em.jsxs)(nm.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: Xm()("MatchBoard", ym),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": xm,
          children: [(0, em.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [cm, (0, em.jsxs)("h2", {
              id: xm,
              className: "SmallTextBold",
              children: [(0, em.jsx)(Om.d, {
                name: "list"
              }), Qm]
            }), (0, em.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: am
            }), (0, em.jsx)(gm.h, {
              className: "MatchBoardClose",
              onClick: Km.s
            })]
          }), (0, em.jsx)("div", {
            className: "MatchBoardColumns",
            children: Fm
          }), bm && (0, em.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: bm
          })]
        })
      })
    }

    function bm(mm) {
      let {
        columns: xm,
        teamStyle: Qm,
        rows: am,
        getRowKey: Om,
        renderRow: gm,
        className: Ym,
        card: Km = !1
      } = mm;
      const ym = (0, em.jsx)(cm.c, {
        className: Xm()("MatchBoardTable", {
          Team: void 0 !== Qm
        }),
        columns: xm,
        rows: am,
        getRowKey: Om,
        renderRow: gm
      });
      return Km ? (0, em.jsx)(nm.e, {
        level: 2,
        surface: "content",
        className: Xm()("MatchBoardColumn", Ym),
        style: Qm,
        children: ym
      }) : (0, em.jsx)("div", {
        className: Xm()("MatchBoardColumn", Ym),
        style: Qm,
        children: ym
      })
    }

    function Vm(mm) {
      let {
        playerId: xm,
        name: Qm,
        mine: am,
        dead: Om,
        values: nm,
        lead: gm,
        note: Ym,
        style: cm
      } = mm;
      return (0, em.jsxs)("tr", {
        className: Xm()({
          Mine: am,
          Dead: Om
        }),
        style: cm,
        children: [(0, em.jsx)("td", {
          children: (0, em.jsxs)("span", {
            className: "MatchBoardName",
            children: [gm, (0, em.jsx)(ym.b, {
              playerId: xm
            }), (0, em.jsx)("span", {
              className: "MatchBoardNameText",
              children: Qm
            }), Ym && (0, em.jsx)("small", {
              className: "MatchBoardNote",
              children: Ym
            })]
          })
        }), nm.map(((mm, xm) => (0, em.jsx)("td", {
          children: mm
        }, xm)))]
      })
    }
  },
  65933: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1375);
    const gm = 19,
      Ym = 2 * Math.PI * gm;

    function cm(mm) {
      let {
        secondsLeft: xm,
        totalSeconds: Qm,
        done: am,
        className: cm
      } = mm;
      const Km = Qm > 0 ? Math.min(1, xm / Qm) : 0;
      return (0, nm.jsxs)("div", {
        className: Xm()("MatchCountdownRing", cm),
        children: [(0, nm.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, nm.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gm
          }), (0, nm.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gm,
            strokeDasharray: Ym,
            strokeDashoffset: Ym * (1 - (am ? 0 : Km))
          })]
        }), (0, nm.jsxs)("b", {
          className: "FullyFancyText",
          children: [am && (0, nm.jsx)(Om.d, {
            name: "check"
          }), !am && xm]
        })]
      })
    }
  },
  65926: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(1835),
      Xm = Qm(1523),
      Om = Qm(65933),
      nm = Qm(65855),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        killerId: xm,
        eyebrow: Qm,
        title: Ym,
        detail: cm,
        state: Km
      } = mm;
      return (0, gm.jsxs)(Xm.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== xm && (0, gm.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, gm.jsx)(nm.b, {
            playerId: xm
          })
        }), null === xm && (0, gm.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, gm.jsx)(am.d, {
            name: "skull"
          })
        }), (0, gm.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Qm && (0, gm.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Qm
          }), (0, gm.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ym
          }), cm && (0, gm.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: cm
          })]
        }), (0, gm.jsx)(Om.e, {
          secondsLeft: Km.secondsLeft,
          totalSeconds: Km.totalSeconds,
          done: Km.alive || Km.secondsLeft <= 0
        })]
      })
    }
  },
  65924: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    var am = Qm(54),
      Xm = Qm(5094);

    function Om(mm) {
      (0, am.useEffect)((() => {
        if (!mm) return;
        const xm = (0, Xm.K)(Xm.G);
        return () => {
          xm(), (0, Xm.p)()
        }
      }), [mm])
    }
  },
  65916: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      h: () => nm
    });
    var am = Qm(54);
    const Xm = 3e3;

    function Om(mm, xm) {
      return mm >= xm - Xm
    }

    function nm(mm, xm) {
      var Qm;
      const Xm = (0, am.useRef)(performance.now()),
        nm = (0, am.useRef)(xm);
      !xm && nm.current && (Xm.current = performance.now()), nm.current = xm;
      const gm = (0, am.useRef)(null);
      return mm && Om(mm.at, Xm.current) && (gm.current = {
        diedAt: Xm.current,
        wire: mm.wire
      }), (null === (Qm = gm.current) || void 0 === Qm ? void 0 : Qm.diedAt) === Xm.current ? gm.current.wire : null
    }
  },
  65899: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(65879);
    const Xm = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Om(mm, xm) {
      (0, am.c)(null === xm ? null : mm, xm, Xm)
    }
  },
  65911: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(54);

    function Xm(mm) {
      const [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
      (0, am.useEffect)((() => {
        const xm = mm - performance.now();
        if (0 === mm || xm <= 0) return;
        const am = window.setTimeout(Qm, Math.ceil(xm));
        return () => {
          window.clearTimeout(am)
        }
      }), [mm, xm])
    }
  },
  65843: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      i: () => Om,
      k: () => nm,
      m: () => am,
      n: () => Xm
    });
    const am = "lobbyMapVote";

    function Xm(mm, xm) {
      const Qm = mm.reduce(((mm, xm) => mm + xm[5]), 0);
      return 0 === Qm ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[xm][5] / Qm * 100)
    }
    const Om = "lobbyMapAdd",
      nm = "lobbyMapAddShown",
      gm = "addMapToVote"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);