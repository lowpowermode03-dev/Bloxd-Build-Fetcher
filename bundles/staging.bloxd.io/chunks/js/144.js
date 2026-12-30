export const id = 144;
export const ids = [144];
export const modules = {
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40041: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm
    });
    var dm = Um(1544),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1972),
      Bm = Um(1968),
      Pm = Um(2923),
      Lm = Um(2660),
      Fm = Um(1361);

    function hm(mm) {
      return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
        ...mm,
        style: {
          ...mm.style,
          colour: void 0,
          color: void 0
        }
      } : mm)) : mm
    }

    function bm(mm) {
      var Hm, Um;
      let {
        title: xm,
        buttonText: bm,
        onClick: am,
        analyticsClick: km,
        touchPressOn: Rm,
        compact: lm = !1
      } = mm;
      return (0, Fm.jsxs)(dm.d, {
        level: 2,
        className: Am()("ShopHyperOffer", {
          Compact: lm
        }),
        "data-pad-focusable": !0,
        ...(0, Dm.getAnalyticsClickAttributes)(km),
        ...Rm ? (0, Bm.e)(am, Rm) : {
          onClick: am
        },
        children: [(0, Fm.jsx)(Pm.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Fm.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Fm.jsx)(Lm.d, {
            text: null !== (Hm = hm(xm)) && void 0 !== Hm ? Hm : ""
          })
        }), !lm && void 0 !== bm && (0, Fm.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Fm.jsx)(Lm.d, {
            text: null !== (Um = hm(bm)) && void 0 !== Um ? Um : ""
          })
        })]
      })
    }
  },
  8679: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        columns: Hm,
        rows: Um,
        getRowKey: xm,
        renderRow: Bm,
        className: Pm,
        style: Lm
      } = mm;
      return (0, Dm.jsxs)("table", {
        className: Am()("Table", Pm),
        style: Lm,
        children: [(0, Dm.jsx)("thead", {
          children: (0, Dm.jsx)("tr", {
            children: Hm.map((mm => (0, Dm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, Dm.jsx)("tbody", {
          children: Um.map(((mm, Hm) => (0, Dm.jsx)(dm.Fragment, {
            children: Bm(mm, Hm)
          }, xm(mm))))
        })]
      })
    }
  },
  43087: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      e: () => km,
      f: () => Am,
      j: () => lm,
      k: () => Bm,
      m: () => bm,
      q: () => Pm,
      u: () => Im,
      x: () => Lm,
      z: () => am
    });
    var dm = Um(17),
      xm = Um(1762);
    const Am = "clientGameKillfeedChanged";
    let Dm = null;

    function Bm() {
      return (0, xm.d)() ? null : Dm
    }

    function Pm() {
      dm.l.Oh(Am)
    }

    function Lm(mm) {
      return Dm = mm, Pm(), () => {
        Dm === mm && (Dm = null, Pm())
      }
    }
    const Fm = "clientGameBesideCornerChanged";
    let hm = !1;

    function bm() {
      return !(0, xm.d)() && hm
    }

    function am() {
      return hm = !0, dm.l.Oh(Fm), () => {
        hm = !1, dm.l.Oh(Fm)
      }
    }
    const km = "clientGameHeldItemLabelChanged";
    let Rm = null;

    function lm() {
      return (0, xm.d)() ? null : Rm
    }

    function Im(mm) {
      return Rm = mm, dm.l.Oh(km), () => {
        Rm === mm && (Rm = null, dm.l.Oh(km))
      }
    }
  },
  66138: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      g: () => Dm
    });
    var dm = Um(17),
      xm = Um(1871);
    class Am {
      constructor(mm, Hm) {
        this.sliceEvent = mm, this.slices = Hm, this.seq = 0
      }
      get(mm) {
        return this.slices[mm]
      }
      set(mm, Hm) {
        this.slices[mm] = Hm, dm.l.Oh(this.sliceEvent(mm), Hm, !0)
      }
      entry(mm) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: mm
        }
      }
    }

    function Dm(mm, Hm) {
      return (0, xm.e)(mm.sliceEvent(Hm), (() => mm.get(Hm)))
    }
  },
  66183: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(43162),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        place: Hm,
        hidden: Um = !1,
        children: dm
      } = mm;
      return "OverHotbar" !== Hm ? (0, Dm.jsx)("div", {
        className: xm()("ClientGameCentreSlot", Hm, {
          Hidden: Um
        }),
        children: dm
      }) : (0, Dm.jsx)(Am.c, {
        children: (0, Dm.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Dm.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: dm
          })
        })
      })
    }
  },
  66116: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Pm
    });
    var dm = Um(66119),
      xm = Um(46133),
      Am = Um(17);
    const Dm = "clientGame:mapVote";
    class Bm {
      constructor(mm, Hm) {
        this.Oh = mm, this.api = Hm, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = mm => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: mm
          }), this.flush()
        }, this.addMap = (mm, Hm) => {
          this.api.sendMessageToServer(dm.c, {
            lobbyMapKey: mm,
            shownPrice: Hm
          })
        }, this.showAddMap = mm => {
          this.api.sendMessageToServer(dm.e, {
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
        const Hm = mm.map((mm => mm[0])).join("\n");
        if (Hm !== this.cardsKey) return this.cardsKey = Hm, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Um = this.view.pending;
        if (null === Um) return;
        const dm = mm.find((mm => mm[0] === Um));
        (!dm || dm[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const mm = this.view.pending;
        this.unsent && null !== mm && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(dm.g, {
          lobbyMapKey: mm
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== mm || this.set({
            ...this.view,
            pending: null
          })
        }), xm.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(mm) {
        this.view = mm, this.Oh(mm)
      }
    }

    function Pm(mm) {
      return new Bm((mm => {
        Am.l.Oh(Dm, mm, !0)
      }), mm)
    }
  },
  66176: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xH
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(66119),
      Bm = Um(43162),
      Pm = Um(1844),
      Lm = Um(40041),
      Fm = Um(2794),
      hm = Um(2779),
      bm = Um(8672),
      am = Um(1544),
      km = Um(3734),
      Rm = Um(2663),
      lm = Um(7636),
      Im = Um(6075),
      Nm = Um(1934),
      sm = Um(1592),
      pm = Um(1603),
      Mm = Um(14),
      Km = Um(1321),
      Qm = Um(2755),
      qm = Um(1471),
      cm = Um(1968),
      Xm = Um(66116),
      tm = Um(1739),
      jm = Um(135);
    const Zm = {
      [Dm.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: tm.M
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Cm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm;
      return null !== (Hm = (0, jm.c)(Um, mm)) && void 0 !== Hm ? Hm : null
    }
    var nm = Um(46133),
      om = Um(2291),
      zm = Um(5423);
    var Jm = Um(4911),
      um = Um(2704),
      Tm = Um(1712),
      em = Um(1526),
      Sm = Um(5352),
      rm = Um(1361);
    const gm = 1e4,
      ym = 6e4;
    let Em = null;

    function Vm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Cm(Dm.b)) || void 0 === Hm ? void 0 : Hm.price) && void 0 !== mm ? mm : null
    }

    function Wm(mm, Hm, Um, xm) {
      const {
        t: Am
      } = (0, qm.I)(), [Bm, Pm] = (0, dm.useState)(!1), [Lm, Fm] = (0, dm.useState)(!1), hm = xm && "open" === (null === mm || void 0 === mm ? void 0 : mm[0]) ? mm[1] : null, bm = xm && "pending" === (null === mm || void 0 === mm ? void 0 : mm[0]);
      (0, dm.useEffect)((() => {
        if (!xm) return;
        Hm.showAddMap(!0);
        const mm = setInterval((() => {
          Hm.showAddMap(!0)
        }), gm);
        return () => {
          clearInterval(mm), Hm.showAddMap(!1)
        }
      }), [xm, Hm]), (0, dm.useEffect)((() => {
        if (!Lm) return;
        const mm = setTimeout((() => {
          Fm(!1)
        }), nm.e);
        return () => {
          clearTimeout(mm)
        }
      }), [Lm, mm]);
      const am = bm || void 0 !== mm && null !== mm && "open" !== mm[0];
      (0, dm.useEffect)((() => {
        am && Lm && Fm(!1)
      }), [am, Lm]), (0, dm.useEffect)((() => {
        null === hm && Pm(!1)
      }), [hm]);
      return {
        maps: hm,
        adding: bm || Lm,
        pickerOpen: Bm && null !== hm,
        pressAdd: () => {
          (0, om.e)({
            id: "map_vote.add_map"
          }), Pm(!0)
        },
        pressBack: () => {
          (0, om.e)({
            id: "map_vote.add_map_back"
          }), Pm(!1)
        },
        buy: mm => {
          const [dm, xm, Bm] = mm;
          (0, om.e)({
            id: "map_vote.add_map_pick",
            value: dm
          });
          const Lm = function() {
            var mm, Hm;
            const Um = null !== (mm = null === (Hm = Sm.premiumCurrencyWalletStore.getState().data) || void 0 === Hm ? void 0 : Hm.balance) && void 0 !== mm ? mm : null,
              dm = Vm();
            if (null === Um || null === dm) return null;
            return Um < dm ? "short" : "decline"
          }();
          (async function(mm, Hm, Um) {
            const dm = Cm(mm);
            return null === dm ? null : await (0, zm.j)(Hm, Um, dm.price, `inGameItem:${mm}`) ? dm.price : null
          })(Dm.b, Am("mapPick:confirmTitle", {
            map: xm
          }), (0, rm.jsx)(Om, {
            name: xm,
            src: `/textures/games/${Um}/${Bm}`
          })).then((mm => {
            (0, om.e)({
              id: "map_vote.add_map_confirm",
              value: null !== mm ? "buy" : null !== Lm && void 0 !== Lm ? Lm : "unknown"
            }), null !== mm && (Pm(!1), Fm(!0), Hm.addMap(dm, mm))
          }))
        }
      }
    }

    function Om(mm) {
      let {
        name: Hm,
        src: Um
      } = mm;
      const {
        t: dm
      } = (0, qm.I)();
      return (0, rm.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, rm.jsx)("img", {
          alt: "",
          src: Um
        }), (0, rm.jsx)("div", {
          className: "MapAddConfirmName",
          children: Hm
        }), (0, rm.jsx)("div", {
          className: "MapAddConfirmText",
          children: dm("mapPick:confirmText")
        })]
      })
    }

    function fm(mm) {
      let {
        price: Hm
      } = mm;
      return (0, rm.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, rm.jsx)(Jm.g, {}), Hm]
      })
    }

    function Gm(mm) {
      let {
        adding: Hm,
        price: Um,
        onOpen: dm
      } = mm;
      const {
        t: xm
      } = (0, qm.I)();
      return (0, rm.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Hm,
        ...(0, cm.e)(dm, "pointerup"),
        children: [(0, rm.jsx)(Pm.d, {
          name: "plus"
        }), xm(Hm ? "mapPick:adding" : "mapPick:addMapShort"), !Hm && (0, rm.jsx)(fm, {
          price: Um
        })]
      })
    }

    function wm(mm) {
      let {
        maps: Hm,
        imageDir: Um,
        onPick: dm,
        onBack: xm
      } = mm;
      const {
        t: Am
      } = (0, qm.I)();
      return (0, rm.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, rm.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, rm.jsx)("span", {
            className: "MapVoteTitle",
            children: Am("mapPick:pickTitle")
          }), (0, rm.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, cm.e)(xm, "pointerup"),
            children: [(0, rm.jsx)(Pm.d, {
              name: "arrow-left"
            }), Am("mapPick:back")]
          })]
        }), (0, rm.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Hm.map((mm => {
            const [Hm, xm, Am] = mm;
            return (0, rm.jsx)(Ym, {
              name: xm,
              src: `/textures/games/${Um}/${Am}`,
              onPick: () => {
                dm(mm)
              }
            }, Hm)
          }))
        })]
      })
    }

    function Ym(mm) {
      let {
        name: Hm,
        src: Um,
        onPick: xm
      } = mm;
      const [Am, Dm] = (0, dm.useState)(!1);
      return (0, rm.jsxs)(am.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, cm.e)(xm, "pointerup"),
        children: [(0, rm.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Am && (0, rm.jsx)("img", {
            alt: "",
            src: Um,
            onError: () => {
              Dm(!0)
            }
          })
        }), (0, rm.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Hm
        })]
      })
    }

    function im(mm) {
      var Hm;
      let {
        addedBy: Um
      } = mm;
      const {
        t: dm
      } = (0, qm.I)(), xm = null === (Hm = (0, Qm.h)("players").byId[Um]) || void 0 === Hm ? void 0 : Hm.name, Am = xm ? dm("mapPick:addedBy", {
        player: (0, em.f)(xm, um.gameBridge.latest("hiddenPlayerNames"))
      }) : dm("mapPick:addedTag");
      return (0, rm.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, rm.jsx)(Pm.d, {
          name: "plus"
        }), (0, rm.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Am
        })]
      })
    }
    var mH = Um(66173);
    const HH = "mapVoteStrip",
      UH = 8;

    function dH() {
      const mm = (0, sm.t)();
      return 1 === mm.length && mm[0] === HH && ((0, sm.u)(HH), !0)
    }

    function xH(mm) {
      var Hm, Um, xm, bm, km;
      let {
        maps: sm,
        myVoteWeight: Qm,
        votes: jm,
        imageDir: Zm,
        mutationLabel: Cm,
        className: nm,
        mapAdd: zm
      } = mm;
      const {
        t: Jm
      } = (0, qm.I)(), um = Qm > 1, em = (0, Fm.f)(), Sm = !um && em, [gm, Om] = (0, dm.useState)(null), fm = (0, Nm.h)(Xm.d, jm.getView()), {
        isTouchScreen: Ym,
        loadingOverlayVisible: im
      } = (0, Mm.l)(["isTouchScreen", "loadingOverlayVisible"]), UH = (0, Km.n)().length > 0, xH = (0, mH.h)(gm, Ym), DH = function() {
        const mm = !1,
          [Hm, Um] = (0, dm.useState)(!0 === Em);
        return (0, dm.useEffect)((() => {
          let mm = !0;
          return (0, Tm.w)(tm.M, {
            maxAgeMs: ym
          }).catch((() => null)).then((Hm => {
            Em = null !== Hm && void 0 !== Hm ? Hm : Em, mm && Um(!0 === Em)
          })), () => {
            mm = !1
          }
        }), [mm]), Hm
      }(), BH = Wm(zm, jm, Zm, DH), PH = Vm(), LH = DH && null !== PH && (null !== BH.maps || BH.adding);
      ! function(mm) {
        const Hm = (0, dm.useRef)(!1);
        (0, dm.useEffect)((() => {
          mm && !Hm.current && (Hm.current = !0, (0, om.e)({
            id: "map_vote.add_map_shown"
          }))
        }), [mm])
      }(LH && !BH.adding && !fm.hidden && !im && !UH);
      const FH = (0, Im.e)(),
        hH = !Ym && !fm.hidden && !UH && !FH;
      (0, lm.c)(!0, hH, HH, !0);
      const bH = hH && !im;
      (0, dm.useEffect)((() => {
        if (!bH) return;
        const mm = mm => {
          var Hm;
          mm.isTrusted && "mouse" === mm.pointerType && mm.target === (null === (Hm = (0, pm.vb)().gameRender()) || void 0 === Hm ? void 0 : Hm.canvas) && dH() && jm.setHidden(!0)
        };
        return window.addEventListener("pointerdown", mm, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", mm, {
            capture: !0
          })
        }
      }), [bH, jm]);
      const aH = Sm && !im;
      (0, dm.useEffect)((() => {
        aH && (0, hm.h)()
      }), [aH]);
      const kH = null !== (Hm = null !== (Um = fm.pending) && void 0 !== Um ? Um : null === (xm = sm.find((mm => mm[6]))) || void 0 === xm ? void 0 : xm[0]) && void 0 !== Hm ? Hm : null,
        RH = null !== (bm = null === (km = sm.find((mm => mm[0] === kH))) || void 0 === km ? void 0 : km[1]) && void 0 !== bm ? bm : null;
      return im ? null : fm.hidden ? (0, rm.jsx)(Bm.c, {
        children: (0, rm.jsxs)(am.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, cm.e)((() => {
            jm.setHidden(!1)
          }), "pointerup"),
          children: [(0, rm.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Jm("clientGameLobby:mapVote")
          }), (0, rm.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== RH && void 0 !== RH ? RH : Jm("clientGameLobby:notVoted")
          }), !Ym && (0, rm.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Jm("clientGameLobby:voteInShop"), (0, rm.jsx)(Rm.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, rm.jsx)(Pm.d, {
            name: "angle-up"
          })]
        })
      }) : (0, rm.jsx)("div", {
        className: Am()("MapVoteOverlay", {
          Touch: Ym
        }),
        style: null === xH ? void 0 : {
          top: xH.top,
          height: xH.bottom - xH.top
        },
        children: (0, rm.jsxs)(am.d, {
          level: 3,
          surface: "hud",
          ref: Om,
          className: Am()("MapVoteStrip", nm, {
            Touch: Ym
          }),
          children: [(0, rm.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, rm.jsx)("span", {
              className: "MapVoteTitle",
              children: Jm("clientGameLobby:voteTitle")
            }), (0, rm.jsx)("span", {
              className: "MapVoteHint",
              children: Jm("clientGameLobby:voteHint")
            }), Sm && (0, rm.jsx)(Lm.b, {
              title: Jm("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, hm.d)("voteStrip")
              }
            }), LH && (0, rm.jsx)(Gm, {
              adding: BH.adding,
              price: PH,
              onOpen: () => {
                BH.adding || BH.pressAdd()
              }
            }), (0, rm.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, cm.e)((() => {
                jm.setHidden(!0)
              }), "pointerup"),
              children: [Jm("clientGameLobby:hide"), (0, rm.jsx)(Pm.d, {
                name: "angle-down"
              })]
            })]
          }), um && (0, rm.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Jm("hyperMapVote:yourVoteCounts")
          }), BH.pickerOpen && null !== BH.maps && (0, rm.jsx)(wm, {
            maps: BH.maps,
            imageDir: Zm,
            onPick: BH.buy,
            onBack: BH.pressBack
          }), (0, rm.jsx)("div", {
            className: "MapVoteCards",
            hidden: BH.pickerOpen,
            style: {
              "--map-cards": sm.length
            },
            children: sm.map(((mm, Hm) => (0, rm.jsx)(AH, {
              map: mm,
              chance: (0, Dm.i)(sm, Hm),
              mine: kH === mm[0],
              onVote: mm => {
                jm.vote(mm), dH()
              },
              showHeads: !Ym,
              imageDir: Zm,
              mutationLabel: Cm(mm[3]),
              addShown: DH
            }, mm[0])))
          })]
        })
      })
    }

    function AH(mm) {
      let {
        map: Hm,
        chance: Um,
        mine: xm,
        onVote: Dm,
        showHeads: Bm,
        imageDir: Lm,
        mutationLabel: Fm,
        addShown: hm
      } = mm;
      const {
        t: km
      } = (0, qm.I)(), [Rm, lm, Im, , Nm, , , sm, pm, Mm] = Hm, [Km, Qm] = (0, dm.useState)(!1);
      return (0, rm.jsxs)(am.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Am()("MapVoteCard", {
          Mine: xm
        }),
        "aria-pressed": xm,
        ...(0, cm.e)((() => {
          xm || Dm(Rm)
        }), "pointerup"),
        children: [(0, rm.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== pm && (0, rm.jsx)(bm.c, {
            game: {
              schematicId: pm
            }
          }), null === pm && !Km && (0, rm.jsx)("img", {
            alt: "",
            src: `/textures/games/${Lm}/${Im}`,
            onError: () => {
              Qm(!0)
            }
          }), Nm && (0, rm.jsx)("span", {
            className: "MapVoteCardNew",
            children: km("clientGameLobby:new")
          }), Mm && hm && (0, rm.jsx)(im, {
            addedBy: Mm
          }), null !== Fm && (0, rm.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Fm
          }), !xm && (0, rm.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: km("clientGameLobby:vote")
          }), xm && (0, rm.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, rm.jsx)(Pm.d, {
              name: "check"
            })
          })]
        }), (0, rm.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, rm.jsx)("span", {
            className: "MapVoteCardName",
            children: lm
          }), (0, rm.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [sm.length, (0, rm.jsx)(Pm.d, {
              name: "user"
            })]
          })]
        }), (0, rm.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, rm.jsx)("i", {
            style: {
              width: `${Um}%`
            }
          })
        }), (0, rm.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Bm && (0, rm.jsx)(DH, {
            voters: sm
          }), (0, rm.jsx)("span", {
            className: "MapVoteCardChance",
            children: km("clientGameLobby:chance", {
              percent: Um
            })
          })]
        })]
      })
    }

    function DH(mm) {
      let {
        voters: Hm
      } = mm;
      const Um = (0, Qm.h)("players");
      return (0, rm.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Hm.slice(0, UH).map((mm => {
          var Hm;
          const dm = null === (Hm = Um.byId[mm]) || void 0 === Hm ? void 0 : Hm.cosmetics;
          return dm && (0, rm.jsx)(km.c, {
            cosmetics: dm
          }, mm)
        }))
      })
    }
  },
  66127: (mm, Hm, Um) => {
    Um.d(Hm, {
      k: () => am,
      d: () => Rm,
      g: () => km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1544),
      Bm = Um(1946),
      Pm = Um(7639),
      Lm = Um(8679),
      Fm = Um(5e3),
      hm = Um(66132),
      bm = Um(1361);

    function am(mm) {
      let {
        titleId: Hm,
        title: Um,
        meta: dm,
        leading: Lm,
        className: hm,
        children: am,
        footer: km
      } = mm;
      return (0, bm.jsx)(Pm.d, {
        close: Fm.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, bm.jsxs)(Dm.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: xm()("MatchBoard", hm),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Hm,
          children: [(0, bm.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Lm, (0, bm.jsxs)("h2", {
              id: Hm,
              className: "SmallTextBold",
              children: [(0, bm.jsx)(Am.d, {
                name: "list"
              }), Um]
            }), (0, bm.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: dm
            }), (0, bm.jsx)(Bm.f, {
              className: "MatchBoardClose",
              onClick: Fm.p
            })]
          }), (0, bm.jsx)("div", {
            className: "MatchBoardColumns",
            children: am
          }), km && (0, bm.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: km
          })]
        })
      })
    }

    function km(mm) {
      let {
        columns: Hm,
        teamStyle: Um,
        rows: dm,
        getRowKey: Am,
        renderRow: Bm,
        className: Pm,
        card: Fm = !1
      } = mm;
      const hm = (0, bm.jsx)(Lm.e, {
        className: xm()("MatchBoardTable", {
          Team: void 0 !== Um
        }),
        columns: Hm,
        rows: dm,
        getRowKey: Am,
        renderRow: Bm
      });
      return Fm ? (0, bm.jsx)(Dm.d, {
        level: 2,
        surface: "content",
        className: xm()("MatchBoardColumn", Pm),
        style: Um,
        children: hm
      }) : (0, bm.jsx)("div", {
        className: xm()("MatchBoardColumn", Pm),
        style: Um,
        children: hm
      })
    }

    function Rm(mm) {
      let {
        playerId: Hm,
        name: Um,
        mine: dm,
        dead: Am,
        values: Dm,
        lead: Bm,
        note: Pm,
        style: Lm
      } = mm;
      return (0, bm.jsxs)("tr", {
        className: xm()({
          Mine: dm,
          Dead: Am
        }),
        style: Lm,
        children: [(0, bm.jsx)("td", {
          children: (0, bm.jsxs)("span", {
            className: "MatchBoardName",
            children: [Bm, (0, bm.jsx)(hm.e, {
              playerId: Hm
            }), (0, bm.jsx)("span", {
              className: "MatchBoardNameText",
              children: Um
            }), Pm && (0, bm.jsx)("small", {
              className: "MatchBoardNote",
              children: Pm
            })]
          })
        }), Dm.map(((mm, Hm) => (0, bm.jsx)("td", {
          children: mm
        }, Hm)))]
      })
    }
  },
  66209: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1361);
    const Bm = 19,
      Pm = 2 * Math.PI * Bm;

    function Lm(mm) {
      let {
        secondsLeft: Hm,
        totalSeconds: Um,
        done: dm,
        className: Lm
      } = mm;
      const Fm = Um > 0 ? Math.min(1, Hm / Um) : 0;
      return (0, Dm.jsxs)("div", {
        className: xm()("MatchCountdownRing", Lm),
        children: [(0, Dm.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Dm.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Bm
          }), (0, Dm.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Bm,
            strokeDasharray: Pm,
            strokeDashoffset: Pm * (1 - (dm ? 0 : Fm))
          })]
        }), (0, Dm.jsxs)("b", {
          className: "FullyFancyText",
          children: [dm && (0, Dm.jsx)(Am.d, {
            name: "check"
          }), !dm && Hm]
        })]
      })
    }
  },
  66206: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(1844),
      xm = Um(1544),
      Am = Um(66209),
      Dm = Um(66132),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        killerId: Hm,
        eyebrow: Um,
        title: Pm,
        detail: Lm,
        state: Fm
      } = mm;
      return (0, Bm.jsxs)(xm.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== Hm && (0, Bm.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Bm.jsx)(Dm.e, {
            playerId: Hm
          })
        }), null === Hm && (0, Bm.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Bm.jsx)(dm.d, {
            name: "skull"
          })
        }), (0, Bm.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Um && (0, Bm.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Um
          }), (0, Bm.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Pm
          }), Lm && (0, Bm.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Lm
          })]
        }), (0, Bm.jsx)(Am.e, {
          secondsLeft: Fm.secondsLeft,
          totalSeconds: Fm.totalSeconds,
          done: Fm.alive || Fm.secondsLeft <= 0
        })]
      })
    }
  },
  66201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(50),
      xm = Um(5e3);

    function Am(mm) {
      (0, dm.useEffect)((() => {
        if (!mm) return;
        const Hm = (0, xm.M)(xm.F);
        return () => {
          Hm(), (0, xm.n)()
        }
      }), [mm])
    }
  },
  66193: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      f: () => Dm
    });
    var dm = Um(50);
    const xm = 3e3;

    function Am(mm, Hm) {
      return mm >= Hm - xm
    }

    function Dm(mm, Hm) {
      var Um;
      const xm = (0, dm.useRef)(performance.now()),
        Dm = (0, dm.useRef)(Hm);
      !Hm && Dm.current && (xm.current = performance.now()), Dm.current = Hm;
      const Bm = (0, dm.useRef)(null);
      return mm && Am(mm.at, xm.current) && (Bm.current = {
        diedAt: xm.current,
        wire: mm.wire
      }), (null === (Um = Bm.current) || void 0 === Um ? void 0 : Um.diedAt) === xm.current ? Bm.current.wire : null
    }
  },
  66178: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(66165);
    const xm = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Am(mm, Hm) {
      (0, dm.d)(null === Hm ? null : mm, Hm, xm)
    }
  },
  66190: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    var dm = Um(50);

    function xm(mm) {
      const [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0);
      (0, dm.useEffect)((() => {
        const Hm = mm - performance.now();
        if (0 === mm || Hm <= 0) return;
        const dm = window.setTimeout(Um, Math.ceil(Hm));
        return () => {
          window.clearTimeout(dm)
        }
      }), [mm, Hm])
    }
  },
  66119: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      c: () => Am,
      e: () => Dm,
      g: () => dm,
      i: () => xm
    });
    const dm = "lobbyMapVote";

    function xm(mm, Hm) {
      const Um = mm.reduce(((mm, Hm) => mm + Hm[5]), 0);
      return 0 === Um ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[Hm][5] / Um * 100)
    }
    const Am = "lobbyMapAdd",
      Dm = "lobbyMapAddShown",
      Bm = "addMapToVote"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);