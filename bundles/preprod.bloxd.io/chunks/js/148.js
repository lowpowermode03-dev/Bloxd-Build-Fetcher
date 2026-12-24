export const id = 148;
export const ids = [148];
export const modules = {
  8251: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1956),
      li = Ui(5526),
      Gi = Ui(829),
      Ii = Ui(5444),
      vi = Ui(6831),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        game: ui
      } = ii;
      const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ei = (0, Ii.c)(ui, Ui),
        Pi = (0, li.f)(ei),
        Di = void 0 !== Pi.blurhash;
      return (0, Si.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
          loaderType: "Secondary"
        }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
          className: Ri()("SchematicImage", vi.j, {
            SchematicImageFadeIn: Pi.fadeIn && !Di
          }),
          style: (0, vi.g)(Pi),
          children: (0, Si.jsx)(vi.d, {
            image: Pi
          })
        }), Pi.failed && (0, Si.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Si.jsx)(Wi.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39317: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi
    });
    var ei = Ui(1557),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1970),
      li = Ui(1965),
      Gi = Ui(2801),
      Ii = Ui(2579),
      vi = Ui(1366);

    function Si(ii) {
      return Array.isArray(ii) ? ii.map((ii => "object" === typeof ii && "style" in ii && ii.style ? {
        ...ii,
        style: {
          ...ii.style,
          colour: void 0,
          color: void 0
        }
      } : ii)) : ii
    }

    function Pi(ii) {
      var ui, Ui;
      let {
        title: Ri,
        buttonText: Pi,
        onClick: Di,
        analyticsClick: Zi,
        touchPressOn: Xi,
        compact: Qi = !1
      } = ii;
      return (0, vi.jsxs)(ei.e, {
        level: 2,
        className: Wi()("ShopHyperOffer", {
          Compact: Qi
        }),
        "data-pad-focusable": !0,
        ...(0, mi.getAnalyticsClickAttributes)(Zi),
        ...Xi ? (0, li.h)(Di, Xi) : {
          onClick: Di
        },
        children: [(0, vi.jsx)(Gi.b, {
          className: "ShopHyperOfferLogo"
        }), (0, vi.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, vi.jsx)(Ii.b, {
            text: null !== (ui = Si(Ri)) && void 0 !== ui ? ui : ""
          })
        }), !Qi && void 0 !== Pi && (0, vi.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, vi.jsx)(Ii.b, {
            text: null !== (Ui = Si(Pi)) && void 0 !== Ui ? Ui : ""
          })
        })]
      })
    }
  },
  8257: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1366);

    function li(ii) {
      let {
        columns: ui,
        rows: Ui,
        getRowKey: Ri,
        renderRow: li,
        className: Gi,
        style: Ii
      } = ii;
      return (0, mi.jsxs)("table", {
        className: Wi()("Table", Gi),
        style: Ii,
        children: [(0, mi.jsx)("thead", {
          children: (0, mi.jsx)("tr", {
            children: ui.map((ii => (0, mi.jsx)("th", {
              children: ii.header
            }, ii.key)))
          })
        }), (0, mi.jsx)("tbody", {
          children: Ui.map(((ii, ui) => (0, mi.jsx)(ei.Fragment, {
            children: li(ii, ui)
          }, Ri(ii))))
        })]
      })
    }
  },
  42275: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      c: () => Wi,
      e: () => Pi,
      i: () => li,
      m: () => Gi,
      p: () => Di,
      q: () => Ii
    });
    var ei = Ui(31),
      Ri = Ui(1771);
    const Wi = "clientGameKillfeedChanged";
    let mi = null;

    function li() {
      return (0, Ri.d)() ? null : mi
    }

    function Gi() {
      ei.h.dS(Wi)
    }

    function Ii(ii) {
      return mi = ii, Gi(), () => {
        mi === ii && (mi = null, Gi())
      }
    }
    const vi = "clientGameHeldItemLabelChanged";
    let Si = null;

    function Pi() {
      return (0, Ri.d)() ? null : Si
    }

    function Di(ii) {
      return Si = ii, ei.h.dS(vi), () => {
        Si === ii && (Si = null, ei.h.dS(vi))
      }
    }
  },
  65361: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      h: () => mi
    });
    var ei = Ui(31),
      Ri = Ui(1867);
    class Wi {
      constructor(ii, ui) {
        this.sliceEvent = ii, this.slices = ui, this.seq = 0
      }
      get(ii) {
        return this.slices[ii]
      }
      set(ii, ui) {
        this.slices[ii] = ui, ei.h.dS(this.sliceEvent(ii), ui, !0)
      }
      entry(ii) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ii
        }
      }
    }

    function mi(ii, ui) {
      return (0, Ri.c)(ii.sliceEvent(ui), (() => ii.get(ui)))
    }
  },
  65418: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(42352),
      mi = Ui(1366);

    function li(ii) {
      let {
        place: ui,
        hidden: Ui = !1,
        children: ei
      } = ii;
      return "OverHotbar" !== ui ? (0, mi.jsx)("div", {
        className: Ri()("ClientGameCentreSlot", ui, {
          Hidden: Ui
        }),
        children: ei
      }) : (0, mi.jsx)(Wi.g, {
        children: (0, mi.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, mi.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: ei
          })
        })
      })
    }
  },
  65337: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      e: () => Gi
    });
    var ei = Ui(65339),
      Ri = Ui(45332),
      Wi = Ui(31);
    const mi = "clientGame:mapVote";
    class li {
      constructor(ii, ui) {
        this.dS = ii, this.api = ui, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ii => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ii
          }), this.flush()
        }, this.addMap = (ii, ui) => {
          this.api.sendMessageToServer(ei.f, {
            lobbyMapKey: ii,
            shownPrice: ui
          })
        }, this.showAddMap = ii => {
          this.api.sendMessageToServer(ei.h, {
            shown: ii
          })
        }, this.setHidden = ii => {
          this.set({
            ...this.view,
            hidden: ii
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ii) {
        const ui = ii.map((ii => ii[0])).join("\n");
        if (ui !== this.cardsKey) return this.cardsKey = ui, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Ui = this.view.pending;
        if (null === Ui) return;
        const ei = ii.find((ii => ii[0] === Ui));
        (!ei || ei[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ii = this.view.pending;
        this.unsent && null !== ii && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(ei.l, {
          lobbyMapKey: ii
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ii || this.set({
            ...this.view,
            pending: null
          })
        }), Ri.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ii) {
        this.view = ii, this.dS(ii)
      }
    }

    function Gi(ii) {
      return new li((ii => {
        Wi.h.dS(mi, ii, !0)
      }), ii)
    }
  },
  65407: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wu
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(65339),
      li = Ui(42352),
      Gi = Ui(1845),
      Ii = Ui(39317),
      vi = Ui(2691),
      Si = Ui(2679),
      Pi = Ui(8251),
      Di = Ui(1557),
      Zi = Ui(4460),
      Xi = Ui(2586),
      Qi = Ui(7288),
      zi = Ui(5671),
      Yi = Ui(1928),
      di = Ui(1598),
      si = Ui(1609),
      Oi = Ui(22),
      ti = Ui(1329),
      Ti = Ui(2659),
      qi = Ui(1470),
      gi = Ui(1965),
      ri = Ui(65337),
      ki = Ui(1746),
      ji = Ui(159);
    const ni = {
      [mi.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ki.N
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Vi(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ni;
      return null !== (ui = (0, ji.e)(Ui, ii)) && void 0 !== ui ? ui : null
    }
    var Hi = Ui(45332),
      Ei = Ui(2277),
      fi = Ui(4993);
    var Ni = Ui(4469),
      yi = Ui(2616),
      Ki = Ui(1708),
      ci = Ui(1537),
      oi = Ui(4941),
      Fi = Ui(1366);
    const xi = 1e4,
      ai = 6e4;
    let Ai = null;

    function Mi() {
      var ii, ui;
      return null !== (ii = null === (ui = Vi(mi.c)) || void 0 === ui ? void 0 : ui.price) && void 0 !== ii ? ii : null
    }

    function bi(ii, ui, Ui, Ri) {
      const {
        t: Wi
      } = (0, qi.H)(), [li, Gi] = (0, ei.useState)(!1), [Ii, vi] = (0, ei.useState)(!1), Si = Ri && "open" === (null === ii || void 0 === ii ? void 0 : ii[0]) ? ii[1] : null, Pi = Ri && "pending" === (null === ii || void 0 === ii ? void 0 : ii[0]);
      (0, ei.useEffect)((() => {
        if (!Ri) return;
        ui.showAddMap(!0);
        const ii = setInterval((() => {
          ui.showAddMap(!0)
        }), xi);
        return () => {
          clearInterval(ii), ui.showAddMap(!1)
        }
      }), [Ri, ui]), (0, ei.useEffect)((() => {
        if (!Ii) return;
        const ii = setTimeout((() => {
          vi(!1)
        }), Hi.d);
        return () => {
          clearTimeout(ii)
        }
      }), [Ii, ii]);
      const Di = Pi || void 0 !== ii && null !== ii && "open" !== ii[0];
      (0, ei.useEffect)((() => {
        Di && Ii && vi(!1)
      }), [Di, Ii]), (0, ei.useEffect)((() => {
        null === Si && Gi(!1)
      }), [Si]);
      return {
        maps: Si,
        adding: Pi || Ii,
        pickerOpen: li && null !== Si,
        pressAdd: () => {
          (0, Ei.g)({
            id: "map_vote.add_map"
          }), Gi(!0)
        },
        pressBack: () => {
          (0, Ei.g)({
            id: "map_vote.add_map_back"
          }), Gi(!1)
        },
        buy: ii => {
          const [ei, Ri, li] = ii;
          (0, Ei.g)({
            id: "map_vote.add_map_pick",
            value: ei
          });
          const Ii = function() {
            var ii, ui;
            const Ui = null !== (ii = null === (ui = oi.premiumCurrencyWalletStore.getState().data) || void 0 === ui ? void 0 : ui.balance) && void 0 !== ii ? ii : null,
              ei = Mi();
            if (null === Ui || null === ei) return null;
            return Ui < ei ? "short" : "decline"
          }();
          (async function(ii, ui, Ui) {
            const ei = Vi(ii);
            return null === ei ? null : await (0, fi.k)(ui, Ui, ei.price, `inGameItem:${ii}`) ? ei.price : null
          })(mi.c, Wi("mapPick:confirmTitle", {
            map: Ri
          }), (0, Fi.jsx)(Ji, {
            name: Ri,
            src: `/textures/games/${Ui}/${li}`
          })).then((ii => {
            (0, Ei.g)({
              id: "map_vote.add_map_confirm",
              value: null !== ii ? "buy" : null !== Ii && void 0 !== Ii ? Ii : "unknown"
            }), null !== ii && (Gi(!1), vi(!0), ui.addMap(ei, ii))
          }))
        }
      }
    }

    function Ji(ii) {
      let {
        name: ui,
        src: Ui
      } = ii;
      const {
        t: ei
      } = (0, qi.H)();
      return (0, Fi.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Fi.jsx)("img", {
          alt: "",
          src: Ui
        }), (0, Fi.jsx)("div", {
          className: "MapAddConfirmName",
          children: ui
        }), (0, Fi.jsx)("div", {
          className: "MapAddConfirmText",
          children: ei("mapPick:confirmText")
        })]
      })
    }

    function wi(ii) {
      let {
        price: ui
      } = ii;
      return (0, Fi.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Fi.jsx)(Ni.k, {}), ui]
      })
    }

    function Bi(ii) {
      let {
        adding: ui,
        price: Ui,
        onOpen: ei
      } = ii;
      const {
        t: Ri
      } = (0, qi.H)();
      return (0, Fi.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: ui,
        ...(0, gi.h)(ei, "pointerup"),
        children: [(0, Fi.jsx)(Gi.e, {
          name: "plus"
        }), Ri(ui ? "mapPick:adding" : "mapPick:addMapShort"), !ui && (0, Fi.jsx)(wi, {
          price: Ui
        })]
      })
    }

    function Li(ii) {
      let {
        maps: ui,
        imageDir: Ui,
        onPick: ei,
        onBack: Ri
      } = ii;
      const {
        t: Wi
      } = (0, qi.H)();
      return (0, Fi.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Fi.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Fi.jsx)("span", {
            className: "MapVoteTitle",
            children: Wi("mapPick:pickTitle")
          }), (0, Fi.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, gi.h)(Ri, "pointerup"),
            children: [(0, Fi.jsx)(Gi.e, {
              name: "arrow-left"
            }), Wi("mapPick:back")]
          })]
        }), (0, Fi.jsx)("div", {
          className: "MapAddPickerMaps",
          children: ui.map((ii => {
            const [ui, Ri, Wi] = ii;
            return (0, Fi.jsx)(Ci, {
              name: Ri,
              src: `/textures/games/${Ui}/${Wi}`,
              onPick: () => {
                ei(ii)
              }
            }, ui)
          }))
        })]
      })
    }

    function Ci(ii) {
      let {
        name: ui,
        src: Ui,
        onPick: Ri
      } = ii;
      const [Wi, mi] = (0, ei.useState)(!1);
      return (0, Fi.jsxs)(Di.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, gi.h)(Ri, "pointerup"),
        children: [(0, Fi.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Wi && (0, Fi.jsx)("img", {
            alt: "",
            src: Ui,
            onError: () => {
              mi(!0)
            }
          })
        }), (0, Fi.jsx)("span", {
          className: "MapAddPickerMapName",
          children: ui
        })]
      })
    }

    function iu(ii) {
      var ui;
      let {
        addedBy: Ui
      } = ii;
      const {
        t: ei
      } = (0, qi.H)(), Ri = null === (ui = (0, Ti.j)("players").byId[Ui]) || void 0 === ui ? void 0 : ui.name, Wi = Ri ? ei("mapPick:addedBy", {
        player: (0, ci.i)(Ri, yi.gameBridge.latest("hiddenPlayerNames"))
      }) : ei("mapPick:addedTag");
      return (0, Fi.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Fi.jsx)(Gi.e, {
          name: "plus"
        }), (0, Fi.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Wi
        })]
      })
    }
    var uu = Ui(65399);
    const Uu = "mapVoteStrip",
      eu = 8;

    function Ru() {
      const ii = (0, di.u)();
      return 1 === ii.length && ii[0] === Uu && ((0, di.y)(Uu), !0)
    }

    function Wu(ii) {
      var ui, Ui, Ri, Pi, Zi;
      let {
        maps: di,
        myVoteWeight: Ti,
        votes: ji,
        imageDir: ni,
        mutationLabel: Vi,
        className: Hi,
        mapAdd: fi
      } = ii;
      const {
        t: Ni
      } = (0, qi.H)(), yi = Ti > 1, ci = (0, vi.d)(), oi = !yi && ci, [xi, Ji] = (0, ei.useState)(null), wi = (0, Yi.i)(ri.d, ji.getView()), {
        isTouchScreen: Ci,
        loadingOverlayVisible: iu
      } = (0, Oi.j)(["isTouchScreen", "loadingOverlayVisible"]), eu = (0, ti.l)().length > 0, Wu = (0, uu.e)(xi, Ci), lu = function() {
        const ii = !1,
          [ui, Ui] = (0, ei.useState)(!0 === Ai);
        return (0, ei.useEffect)((() => {
          let ii = !0;
          return (0, Ki.l)(ki.N, {
            maxAgeMs: ai
          }).catch((() => null)).then((ui => {
            Ai = null !== ui && void 0 !== ui ? ui : Ai, ii && Ui(!0 === Ai)
          })), () => {
            ii = !1
          }
        }), [ii]), ui
      }(), Gu = bi(fi, ji, ni, lu), Iu = Mi(), vu = lu && null !== Iu && (null !== Gu.maps || Gu.adding);
      ! function(ii) {
        const ui = (0, ei.useRef)(!1);
        (0, ei.useEffect)((() => {
          ii && !ui.current && (ui.current = !0, (0, Ei.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [ii])
      }(vu && !Gu.adding && !wi.hidden && !iu && !eu);
      const Su = (0, zi.c)(),
        Pu = !Ci && !wi.hidden && !eu && !Su;
      (0, Qi.b)(!0, Pu, Uu, !0);
      const Du = Pu && !iu;
      (0, ei.useEffect)((() => {
        if (!Du) return;
        const ii = ii => {
          var ui;
          ii.isTrusted && "mouse" === ii.pointerType && ii.target === (null === (ui = (0, si.jb)().gameRender()) || void 0 === ui ? void 0 : ui.canvas) && Ru() && ji.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ii, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ii, {
            capture: !0
          })
        }
      }), [Du, ji]);
      const Zu = oi && !iu;
      (0, ei.useEffect)((() => {
        Zu && (0, Si.d)()
      }), [Zu]);
      const Xu = null !== (ui = null !== (Ui = wi.pending) && void 0 !== Ui ? Ui : null === (Ri = di.find((ii => ii[6]))) || void 0 === Ri ? void 0 : Ri[0]) && void 0 !== ui ? ui : null,
        Qu = null !== (Pi = null === (Zi = di.find((ii => ii[0] === Xu))) || void 0 === Zi ? void 0 : Zi[1]) && void 0 !== Pi ? Pi : null;
      return iu ? null : wi.hidden ? (0, Fi.jsx)(li.g, {
        children: (0, Fi.jsxs)(Di.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, gi.h)((() => {
            ji.setHidden(!1)
          }), "pointerup"),
          children: [(0, Fi.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ni("clientGameLobby:mapVote")
          }), (0, Fi.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Qu && void 0 !== Qu ? Qu : Ni("clientGameLobby:notVoted")
          }), !Ci && (0, Fi.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ni("clientGameLobby:voteInShop"), (0, Fi.jsx)(Xi.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Fi.jsx)(Gi.e, {
            name: "angle-up"
          })]
        })
      }) : (0, Fi.jsx)("div", {
        className: Wi()("MapVoteOverlay", {
          Touch: Ci
        }),
        style: null === Wu ? void 0 : {
          top: Wu.top,
          height: Wu.bottom - Wu.top
        },
        children: (0, Fi.jsxs)(Di.e, {
          level: 3,
          surface: "hud",
          ref: Ji,
          className: Wi()("MapVoteStrip", Hi, {
            Touch: Ci
          }),
          children: [(0, Fi.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Fi.jsx)("span", {
              className: "MapVoteTitle",
              children: Ni("clientGameLobby:voteTitle")
            }), (0, Fi.jsx)("span", {
              className: "MapVoteHint",
              children: Ni("clientGameLobby:voteHint")
            }), oi && (0, Fi.jsx)(Ii.c, {
              title: Ni("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Si.b)("voteStrip")
              }
            }), vu && (0, Fi.jsx)(Bi, {
              adding: Gu.adding,
              price: Iu,
              onOpen: () => {
                Gu.adding || Gu.pressAdd()
              }
            }), (0, Fi.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, gi.h)((() => {
                ji.setHidden(!0)
              }), "pointerup"),
              children: [Ni("clientGameLobby:hide"), (0, Fi.jsx)(Gi.e, {
                name: "angle-down"
              })]
            })]
          }), yi && (0, Fi.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ni("hyperMapVote:yourVoteCounts")
          }), Gu.pickerOpen && null !== Gu.maps && (0, Fi.jsx)(Li, {
            maps: Gu.maps,
            imageDir: ni,
            onPick: Gu.buy,
            onBack: Gu.pressBack
          }), (0, Fi.jsx)("div", {
            className: "MapVoteCards",
            hidden: Gu.pickerOpen,
            style: {
              "--map-cards": di.length
            },
            children: di.map(((ii, ui) => (0, Fi.jsx)(mu, {
              map: ii,
              chance: (0, mi.o)(di, ui),
              mine: Xu === ii[0],
              onVote: ii => {
                ji.vote(ii), Ru()
              },
              showHeads: !Ci,
              imageDir: ni,
              mutationLabel: Vi(ii[3]),
              addShown: lu
            }, ii[0])))
          })]
        })
      })
    }

    function mu(ii) {
      let {
        map: ui,
        chance: Ui,
        mine: Ri,
        onVote: mi,
        showHeads: li,
        imageDir: Ii,
        mutationLabel: vi,
        addShown: Si
      } = ii;
      const {
        t: Zi
      } = (0, qi.H)(), [Xi, Qi, zi, , Yi, , , di, si, Oi] = ui, [ti, Ti] = (0, ei.useState)(!1);
      return (0, Fi.jsxs)(Di.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Wi()("MapVoteCard", {
          Mine: Ri
        }),
        "aria-pressed": Ri,
        ...(0, gi.h)((() => {
          Ri || mi(Xi)
        }), "pointerup"),
        children: [(0, Fi.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== si && (0, Fi.jsx)(Pi.b, {
            game: {
              schematicId: si
            }
          }), null === si && !ti && (0, Fi.jsx)("img", {
            alt: "",
            src: `/textures/games/${Ii}/${zi}`,
            onError: () => {
              Ti(!0)
            }
          }), Yi && (0, Fi.jsx)("span", {
            className: "MapVoteCardNew",
            children: Zi("clientGameLobby:new")
          }), Oi && Si && (0, Fi.jsx)(iu, {
            addedBy: Oi
          }), null !== vi && (0, Fi.jsx)("span", {
            className: "MapVoteCardMutation",
            children: vi
          }), !Ri && (0, Fi.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Zi("clientGameLobby:vote")
          }), Ri && (0, Fi.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Fi.jsx)(Gi.e, {
              name: "check"
            })
          })]
        }), (0, Fi.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Fi.jsx)("span", {
            className: "MapVoteCardName",
            children: Qi
          }), (0, Fi.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [di.length, (0, Fi.jsx)(Gi.e, {
              name: "user"
            })]
          })]
        }), (0, Fi.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Fi.jsx)("i", {
            style: {
              width: `${Ui}%`
            }
          })
        }), (0, Fi.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [li && (0, Fi.jsx)(lu, {
            voters: di
          }), (0, Fi.jsx)("span", {
            className: "MapVoteCardChance",
            children: Zi("clientGameLobby:chance", {
              percent: Ui
            })
          })]
        })]
      })
    }

    function lu(ii) {
      let {
        voters: ui
      } = ii;
      const Ui = (0, Ti.j)("players");
      return (0, Fi.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ui.slice(0, eu).map((ii => {
          var ui;
          const ei = null === (ui = Ui.byId[ii]) || void 0 === ui ? void 0 : ui.cosmetics;
          return ei && (0, Fi.jsx)(Zi.b, {
            cosmetics: ei
          }, ii)
        }))
      })
    }
  },
  65347: (ii, ui, Ui) => {
    Ui.d(ui, {
      l: () => Di,
      e: () => Xi,
      i: () => Zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1557),
      li = Ui(1939),
      Gi = Ui(7291),
      Ii = Ui(8257),
      vi = Ui(4573),
      Si = Ui(65353),
      Pi = Ui(1366);

    function Di(ii) {
      let {
        titleId: ui,
        title: Ui,
        meta: ei,
        leading: Ii,
        className: Si,
        children: Di,
        footer: Zi
      } = ii;
      return (0, Pi.jsx)(Gi.d, {
        close: vi.m,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Pi.jsxs)(mi.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: Ri()("MatchBoard", Si),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ui,
          children: [(0, Pi.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Ii, (0, Pi.jsxs)("h2", {
              id: ui,
              className: "SmallTextBold",
              children: [(0, Pi.jsx)(Wi.e, {
                name: "list"
              }), Ui]
            }), (0, Pi.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: ei
            }), (0, Pi.jsx)(li.h, {
              className: "MatchBoardClose",
              onClick: vi.m
            })]
          }), (0, Pi.jsx)("div", {
            className: "MatchBoardColumns",
            children: Di
          }), Zi && (0, Pi.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Zi
          })]
        })
      })
    }

    function Zi(ii) {
      let {
        columns: ui,
        teamStyle: Ui,
        rows: ei,
        getRowKey: Wi,
        renderRow: li,
        className: Gi,
        card: vi = !1
      } = ii;
      const Si = (0, Pi.jsx)(Ii.e, {
        className: Ri()("MatchBoardTable", {
          Team: void 0 !== Ui
        }),
        columns: ui,
        rows: ei,
        getRowKey: Wi,
        renderRow: li
      });
      return vi ? (0, Pi.jsx)(mi.e, {
        level: 2,
        surface: "content",
        className: Ri()("MatchBoardColumn", Gi),
        style: Ui,
        children: Si
      }) : (0, Pi.jsx)("div", {
        className: Ri()("MatchBoardColumn", Gi),
        style: Ui,
        children: Si
      })
    }

    function Xi(ii) {
      let {
        playerId: ui,
        name: Ui,
        mine: ei,
        dead: Wi,
        values: mi,
        lead: li,
        note: Gi,
        style: Ii
      } = ii;
      return (0, Pi.jsxs)("tr", {
        className: Ri()({
          Mine: ei,
          Dead: Wi
        }),
        style: Ii,
        children: [(0, Pi.jsx)("td", {
          children: (0, Pi.jsxs)("span", {
            className: "MatchBoardName",
            children: [li, (0, Pi.jsx)(Si.e, {
              playerId: ui
            }), (0, Pi.jsx)("span", {
              className: "MatchBoardNameText",
              children: Ui
            }), Gi && (0, Pi.jsx)("small", {
              className: "MatchBoardNote",
              children: Gi
            })]
          })
        }), mi.map(((ii, ui) => (0, Pi.jsx)("td", {
          children: ii
        }, ui)))]
      })
    }
  },
  65441: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1366);
    const li = 19,
      Gi = 2 * Math.PI * li;

    function Ii(ii) {
      let {
        secondsLeft: ui,
        totalSeconds: Ui,
        done: ei,
        className: Ii
      } = ii;
      const vi = Ui > 0 ? Math.min(1, ui / Ui) : 0;
      return (0, mi.jsxs)("div", {
        className: Ri()("MatchCountdownRing", Ii),
        children: [(0, mi.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, mi.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: li
          }), (0, mi.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: li,
            strokeDasharray: Gi,
            strokeDashoffset: Gi * (1 - (ei ? 0 : vi))
          })]
        }), (0, mi.jsxs)("b", {
          className: "FullyFancyText",
          children: [ei && (0, mi.jsx)(Wi.e, {
            name: "check"
          }), !ei && ui]
        })]
      })
    }
  },
  65435: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi
    });
    var ei = Ui(1845),
      Ri = Ui(1557),
      Wi = Ui(65441),
      mi = Ui(65353),
      li = Ui(1366);

    function Gi(ii) {
      let {
        killerId: ui,
        eyebrow: Ui,
        title: Gi,
        detail: Ii,
        state: vi
      } = ii;
      return (0, li.jsxs)(Ri.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== ui && (0, li.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, li.jsx)(mi.e, {
            playerId: ui
          })
        }), null === ui && (0, li.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, li.jsx)(ei.e, {
            name: "skull"
          })
        }), (0, li.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Ui && (0, li.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Ui
          }), (0, li.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Gi
          }), Ii && (0, li.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Ii
          })]
        }), (0, li.jsx)(Wi.b, {
          secondsLeft: vi.secondsLeft,
          totalSeconds: vi.totalSeconds,
          done: vi.alive || vi.secondsLeft <= 0
        })]
      })
    }
  },
  65430: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(4573);

    function Wi(ii) {
      (0, ei.useEffect)((() => {
        if (!ii) return;
        const ui = (0, Ri.B)(Ri.w);
        return () => {
          ui(), (0, Ri.i)()
        }
      }), [ii])
    }
  },
  65423: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      f: () => mi
    });
    var ei = Ui(80);
    const Ri = 3e3;

    function Wi(ii, ui) {
      return ii >= ui - Ri
    }

    function mi(ii, ui) {
      var Ui;
      const Ri = (0, ei.useRef)(performance.now()),
        mi = (0, ei.useRef)(ui);
      !ui && mi.current && (Ri.current = performance.now()), mi.current = ui;
      const li = (0, ei.useRef)(null);
      return ii && Wi(ii.at, Ri.current) && (li.current = {
        diedAt: Ri.current,
        wire: ii.wire
      }), (null === (Ui = li.current) || void 0 === Ui ? void 0 : Ui.diedAt) === Ri.current ? li.current.wire : null
    }
  },
  65415: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(65394);
    const Ri = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Wi(ii, ui) {
      (0, ei.b)(null === ui ? null : ii, ui, Ri)
    }
  },
  65420: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii) {
      const [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0);
      (0, ei.useEffect)((() => {
        const ui = ii - performance.now();
        if (0 === ii || ui <= 0) return;
        const ei = window.setTimeout(Ui, Math.ceil(ui));
        return () => {
          window.clearTimeout(ei)
        }
      }), [ii, ui])
    }
  },
  65339: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Wi,
      h: () => mi,
      l: () => ei,
      o: () => Ri
    });
    const ei = "lobbyMapVote";

    function Ri(ii, ui) {
      const Ui = ii.reduce(((ii, ui) => ii + ui[5]), 0);
      return 0 === Ui ? 0 === ii.length ? 0 : Math.round(100 / ii.length) : Math.round(ii[ui][5] / Ui * 100)
    }
    const Wi = "lobbyMapAdd",
      mi = "lobbyMapAddShown",
      li = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);