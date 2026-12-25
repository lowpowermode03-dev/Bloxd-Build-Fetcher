export const id = 148;
export const ids = [148];
export const modules = {
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39364: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt
    });
    var kt = Bt(1540),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1938),
      Lt = Bt(1929),
      Yt = Bt(2779),
      Dt = Bt(2532),
      dt = Bt(1338);

    function xt(tt) {
      return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
        ...tt,
        style: {
          ...tt.style,
          colour: void 0,
          color: void 0
        }
      } : tt)) : tt
    }

    function nt(tt) {
      var rt, Bt;
      let {
        title: St,
        buttonText: nt,
        onClick: Ut,
        analyticsClick: Mt,
        touchPressOn: it,
        compact: Wt = !1
      } = tt;
      return (0, dt.jsxs)(kt.d, {
        level: 2,
        className: Nt()("ShopHyperOffer", {
          Compact: Wt
        }),
        "data-pad-focusable": !0,
        ...(0, gt.getAnalyticsClickAttributes)(Mt),
        ...it ? (0, Lt.e)(Ut, it) : {
          onClick: Ut
        },
        children: [(0, dt.jsx)(Yt.e, {
          className: "ShopHyperOfferLogo"
        }), (0, dt.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, dt.jsx)(Dt.c, {
            text: null !== (rt = xt(St)) && void 0 !== rt ? rt : ""
          })
        }), !Wt && void 0 !== nt && (0, dt.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, dt.jsx)(Dt.c, {
            text: null !== (Bt = xt(nt)) && void 0 !== Bt ? Bt : ""
          })
        })]
      })
    }
  },
  8204: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        columns: rt,
        rows: Bt,
        getRowKey: St,
        renderRow: Lt,
        className: Yt,
        style: Dt
      } = tt;
      return (0, gt.jsxs)("table", {
        className: Nt()("Table", Yt),
        style: Dt,
        children: [(0, gt.jsx)("thead", {
          children: (0, gt.jsx)("tr", {
            children: rt.map((tt => (0, gt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, gt.jsx)("tbody", {
          children: Bt.map(((tt, rt) => (0, gt.jsx)(kt.Fragment, {
            children: Lt(tt, rt)
          }, St(tt))))
        })]
      })
    }
  },
  42356: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Nt,
      i: () => nt,
      l: () => Lt,
      p: () => Yt,
      r: () => Ut,
      v: () => Dt
    });
    var kt = Bt(19),
      St = Bt(1759);
    const Nt = "clientGameKillfeedChanged";
    let gt = null;

    function Lt() {
      return (0, St.e)() ? null : gt
    }

    function Yt() {
      kt.g.Fx(Nt)
    }

    function Dt(tt) {
      return gt = tt, Yt(), () => {
        gt === tt && (gt = null, Yt())
      }
    }
    const dt = "clientGameHeldItemLabelChanged";
    let xt = null;

    function nt() {
      return (0, St.e)() ? null : xt
    }

    function Ut(tt) {
      return xt = tt, kt.g.Fx(dt), () => {
        xt === tt && (xt = null, kt.g.Fx(dt))
      }
    }
  },
  65254: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      f: () => gt
    });
    var kt = Bt(19),
      St = Bt(1830);
    class Nt {
      constructor(tt, rt) {
        this.sliceEvent = tt, this.slices = rt, this.seq = 0
      }
      get(tt) {
        return this.slices[tt]
      }
      set(tt, rt) {
        this.slices[tt] = rt, kt.g.Fx(this.sliceEvent(tt), rt, !0)
      }
      entry(tt) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: tt
        }
      }
    }

    function gt(tt, rt) {
      return (0, St.c)(tt.sliceEvent(rt), (() => tt.get(rt)))
    }
  },
  65307: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(42447),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        place: rt,
        hidden: Bt = !1,
        children: kt
      } = tt;
      return "OverHotbar" !== rt ? (0, gt.jsx)("div", {
        className: St()("ClientGameCentreSlot", rt, {
          Hidden: Bt
        }),
        children: kt
      }) : (0, gt.jsx)(Nt.i, {
        children: (0, gt.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, gt.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: kt
          })
        })
      })
    }
  },
  65224: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      c: () => Yt
    });
    var kt = Bt(65233),
      St = Bt(45343),
      Nt = Bt(19);
    const gt = "clientGame:mapVote";
    class Lt {
      constructor(tt, rt) {
        this.Fx = tt, this.api = rt, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = tt => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: tt
          }), this.flush()
        }, this.addMap = (tt, rt) => {
          this.api.sendMessageToServer(kt.g, {
            lobbyMapKey: tt,
            shownPrice: rt
          })
        }, this.showAddMap = tt => {
          this.api.sendMessageToServer(kt.j, {
            shown: tt
          })
        }, this.setHidden = tt => {
          this.set({
            ...this.view,
            hidden: tt
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(tt) {
        const rt = tt.map((tt => tt[0])).join("\n");
        if (rt !== this.cardsKey) return this.cardsKey = rt, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Bt = this.view.pending;
        if (null === Bt) return;
        const kt = tt.find((tt => tt[0] === Bt));
        (!kt || kt[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const tt = this.view.pending;
        this.unsent && null !== tt && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(kt.n, {
          lobbyMapKey: tt
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== tt || this.set({
            ...this.view,
            pending: null
          })
        }), St.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(tt) {
        this.view = tt, this.Fx(tt)
      }
    }

    function Yt(tt) {
      return new Lt((tt => {
        Nt.g.Fx(gt, tt, !0)
      }), tt)
    }
  },
  65297: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Sr
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(65233),
      Lt = Bt(42447),
      Yt = Bt(1815),
      Dt = Bt(39364),
      dt = Bt(2654),
      xt = Bt(2642),
      nt = Bt(8199),
      Ut = Bt(1540),
      Mt = Bt(4343),
      it = Bt(2534),
      Wt = Bt(7127),
      ft = Bt(5548),
      Kt = Bt(1895),
      Zt = Bt(1582),
      Xt = Bt(1590),
      Qt = Bt(13),
      wt = Bt(1316),
      ht = Bt(2625),
      Ot = Bt(1452),
      jt = Bt(1929),
      Pt = Bt(65224),
      ct = Bt(1739),
      bt = Bt(147);
    const mt = {
      [gt.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ct.H
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function yt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mt;
      return null !== (rt = (0, bt.c)(Bt, tt)) && void 0 !== rt ? rt : null
    }
    var Ft = Bt(45343),
      pt = Bt(2227),
      st = Bt(4893);
    var Ct = Bt(4354),
      Vt = Bt(2571),
      Tt = Bt(1704),
      ut = Bt(1518),
      Jt = Bt(4825),
      At = Bt(1338);
    const qt = 1e4,
      zt = 6e4;
    let lt = null;

    function ot() {
      var tt, rt;
      return null !== (tt = null === (rt = yt(gt.e)) || void 0 === rt ? void 0 : rt.price) && void 0 !== tt ? tt : null
    }

    function et(tt, rt, Bt, St) {
      const {
        t: Nt
      } = (0, Ot.B)(), [Lt, Yt] = (0, kt.useState)(!1), [Dt, dt] = (0, kt.useState)(!1), xt = St && "open" === (null === tt || void 0 === tt ? void 0 : tt[0]) ? tt[1] : null, nt = St && "pending" === (null === tt || void 0 === tt ? void 0 : tt[0]);
      (0, kt.useEffect)((() => {
        if (!St) return;
        rt.showAddMap(!0);
        const tt = setInterval((() => {
          rt.showAddMap(!0)
        }), qt);
        return () => {
          clearInterval(tt), rt.showAddMap(!1)
        }
      }), [St, rt]), (0, kt.useEffect)((() => {
        if (!Dt) return;
        const tt = setTimeout((() => {
          dt(!1)
        }), Ft.e);
        return () => {
          clearTimeout(tt)
        }
      }), [Dt, tt]);
      const Ut = nt || void 0 !== tt && null !== tt && "open" !== tt[0];
      (0, kt.useEffect)((() => {
        Ut && Dt && dt(!1)
      }), [Ut, Dt]), (0, kt.useEffect)((() => {
        null === xt && Yt(!1)
      }), [xt]);
      return {
        maps: xt,
        adding: nt || Dt,
        pickerOpen: Lt && null !== xt,
        pressAdd: () => {
          (0, pt.g)({
            id: "map_vote.add_map"
          }), Yt(!0)
        },
        pressBack: () => {
          (0, pt.g)({
            id: "map_vote.add_map_back"
          }), Yt(!1)
        },
        buy: tt => {
          const [kt, St, Lt] = tt;
          (0, pt.g)({
            id: "map_vote.add_map_pick",
            value: kt
          });
          const Dt = function() {
            var tt, rt;
            const Bt = null !== (tt = null === (rt = Jt.premiumCurrencyWalletStore.getState().data) || void 0 === rt ? void 0 : rt.balance) && void 0 !== tt ? tt : null,
              kt = ot();
            if (null === Bt || null === kt) return null;
            return Bt < kt ? "short" : "decline"
          }();
          (async function(tt, rt, Bt) {
            const kt = yt(tt);
            return null === kt ? null : await (0, st.n)(rt, Bt, kt.price, `inGameItem:${tt}`) ? kt.price : null
          })(gt.e, Nt("mapPick:confirmTitle", {
            map: St
          }), (0, At.jsx)(Ht, {
            name: St,
            src: `/textures/games/${Bt}/${Lt}`
          })).then((tt => {
            (0, pt.g)({
              id: "map_vote.add_map_confirm",
              value: null !== tt ? "buy" : null !== Dt && void 0 !== Dt ? Dt : "unknown"
            }), null !== tt && (Yt(!1), dt(!0), rt.addMap(kt, tt))
          }))
        }
      }
    }

    function Ht(tt) {
      let {
        name: rt,
        src: Bt
      } = tt;
      const {
        t: kt
      } = (0, Ot.B)();
      return (0, At.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, At.jsx)("img", {
          alt: "",
          src: Bt
        }), (0, At.jsx)("div", {
          className: "MapAddConfirmName",
          children: rt
        }), (0, At.jsx)("div", {
          className: "MapAddConfirmText",
          children: kt("mapPick:confirmText")
        })]
      })
    }

    function vt(tt) {
      let {
        price: rt
      } = tt;
      return (0, At.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, At.jsx)(Ct.i, {}), rt]
      })
    }

    function It(tt) {
      let {
        adding: rt,
        price: Bt,
        onOpen: kt
      } = tt;
      const {
        t: St
      } = (0, Ot.B)();
      return (0, At.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: rt,
        ...(0, jt.e)(kt, "pointerup"),
        children: [(0, At.jsx)(Yt.b, {
          name: "plus"
        }), St(rt ? "mapPick:adding" : "mapPick:addMapShort"), !rt && (0, At.jsx)(vt, {
          price: Bt
        })]
      })
    }

    function Gt(tt) {
      let {
        maps: rt,
        imageDir: Bt,
        onPick: kt,
        onBack: St
      } = tt;
      const {
        t: Nt
      } = (0, Ot.B)();
      return (0, At.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, At.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, At.jsx)("span", {
            className: "MapVoteTitle",
            children: Nt("mapPick:pickTitle")
          }), (0, At.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, jt.e)(St, "pointerup"),
            children: [(0, At.jsx)(Yt.b, {
              name: "arrow-left"
            }), Nt("mapPick:back")]
          })]
        }), (0, At.jsx)("div", {
          className: "MapAddPickerMaps",
          children: rt.map((tt => {
            const [rt, St, Nt] = tt;
            return (0, At.jsx)(Rt, {
              name: St,
              src: `/textures/games/${Bt}/${Nt}`,
              onPick: () => {
                kt(tt)
              }
            }, rt)
          }))
        })]
      })
    }

    function Rt(tt) {
      let {
        name: rt,
        src: Bt,
        onPick: St
      } = tt;
      const [Nt, gt] = (0, kt.useState)(!1);
      return (0, At.jsxs)(Ut.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, jt.e)(St, "pointerup"),
        children: [(0, At.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Nt && (0, At.jsx)("img", {
            alt: "",
            src: Bt,
            onError: () => {
              gt(!0)
            }
          })
        }), (0, At.jsx)("span", {
          className: "MapAddPickerMapName",
          children: rt
        })]
      })
    }

    function Et(tt) {
      var rt;
      let {
        addedBy: Bt
      } = tt;
      const {
        t: kt
      } = (0, Ot.B)(), St = null === (rt = (0, ht.h)("players").byId[Bt]) || void 0 === rt ? void 0 : rt.name, Nt = St ? kt("mapPick:addedBy", {
        player: (0, ut.e)(St, Vt.gameBridge.latest("hiddenPlayerNames"))
      }) : kt("mapPick:addedTag");
      return (0, At.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, At.jsx)(Yt.b, {
          name: "plus"
        }), (0, At.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Nt
        })]
      })
    }
    var tr = Bt(65293);
    const rr = "mapVoteStrip",
      Br = 8;

    function kr() {
      const tt = (0, Zt.v)();
      return 1 === tt.length && tt[0] === rr && ((0, Zt.z)(rr), !0)
    }

    function Sr(tt) {
      var rt, Bt, St, nt, Mt;
      let {
        maps: Zt,
        myVoteWeight: ht,
        votes: bt,
        imageDir: mt,
        mutationLabel: yt,
        className: Ft,
        mapAdd: st
      } = tt;
      const {
        t: Ct
      } = (0, Ot.B)(), Vt = ht > 1, ut = (0, dt.e)(), Jt = !Vt && ut, [qt, Ht] = (0, kt.useState)(null), vt = (0, Kt.g)(Pt.b, bt.getView()), {
        isTouchScreen: Rt,
        loadingOverlayVisible: Et
      } = (0, Qt.j)(["isTouchScreen", "loadingOverlayVisible"]), Br = (0, wt.m)().length > 0, Sr = (0, tr.g)(qt, Rt), gr = function() {
        const tt = !1,
          [rt, Bt] = (0, kt.useState)(!0 === lt);
        return (0, kt.useEffect)((() => {
          let tt = !0;
          return (0, Tt.o)(ct.H, {
            maxAgeMs: zt
          }).catch((() => null)).then((rt => {
            lt = null !== rt && void 0 !== rt ? rt : lt, tt && Bt(!0 === lt)
          })), () => {
            tt = !1
          }
        }), [tt]), rt
      }(), Lr = et(st, bt, mt, gr), Yr = ot(), Dr = gr && null !== Yr && (null !== Lr.maps || Lr.adding);
      ! function(tt) {
        const rt = (0, kt.useRef)(!1);
        (0, kt.useEffect)((() => {
          tt && !rt.current && (rt.current = !0, (0, pt.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [tt])
      }(Dr && !Lr.adding && !vt.hidden && !Et && !Br);
      const dr = (0, ft.e)(),
        xr = !Rt && !vt.hidden && !Br && !dr;
      (0, Wt.d)(!0, xr, rr, !0);
      const nr = xr && !Et;
      (0, kt.useEffect)((() => {
        if (!nr) return;
        const tt = tt => {
          var rt;
          tt.isTrusted && "mouse" === tt.pointerType && tt.target === (null === (rt = (0, Xt.rb)().gameRender()) || void 0 === rt ? void 0 : rt.canvas) && kr() && bt.setHidden(!0)
        };
        return window.addEventListener("pointerdown", tt, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", tt, {
            capture: !0
          })
        }
      }), [nr, bt]);
      const Ur = Jt && !Et;
      (0, kt.useEffect)((() => {
        Ur && (0, xt.e)()
      }), [Ur]);
      const Mr = null !== (rt = null !== (Bt = vt.pending) && void 0 !== Bt ? Bt : null === (St = Zt.find((tt => tt[6]))) || void 0 === St ? void 0 : St[0]) && void 0 !== rt ? rt : null,
        ir = null !== (nt = null === (Mt = Zt.find((tt => tt[0] === Mr))) || void 0 === Mt ? void 0 : Mt[1]) && void 0 !== nt ? nt : null;
      return Et ? null : vt.hidden ? (0, At.jsx)(Lt.i, {
        children: (0, At.jsxs)(Ut.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, jt.e)((() => {
            bt.setHidden(!1)
          }), "pointerup"),
          children: [(0, At.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ct("clientGameLobby:mapVote")
          }), (0, At.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== ir && void 0 !== ir ? ir : Ct("clientGameLobby:notVoted")
          }), !Rt && (0, At.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ct("clientGameLobby:voteInShop"), (0, At.jsx)(it.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, At.jsx)(Yt.b, {
            name: "angle-up"
          })]
        })
      }) : (0, At.jsx)("div", {
        className: Nt()("MapVoteOverlay", {
          Touch: Rt
        }),
        style: null === Sr ? void 0 : {
          top: Sr.top,
          height: Sr.bottom - Sr.top
        },
        children: (0, At.jsxs)(Ut.d, {
          level: 3,
          surface: "hud",
          ref: Ht,
          className: Nt()("MapVoteStrip", Ft, {
            Touch: Rt
          }),
          children: [(0, At.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, At.jsx)("span", {
              className: "MapVoteTitle",
              children: Ct("clientGameLobby:voteTitle")
            }), (0, At.jsx)("span", {
              className: "MapVoteHint",
              children: Ct("clientGameLobby:voteHint")
            }), Jt && (0, At.jsx)(Dt.c, {
              title: Ct("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, xt.d)("voteStrip")
              }
            }), Dr && (0, At.jsx)(It, {
              adding: Lr.adding,
              price: Yr,
              onOpen: () => {
                Lr.adding || Lr.pressAdd()
              }
            }), (0, At.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, jt.e)((() => {
                bt.setHidden(!0)
              }), "pointerup"),
              children: [Ct("clientGameLobby:hide"), (0, At.jsx)(Yt.b, {
                name: "angle-down"
              })]
            })]
          }), Vt && (0, At.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ct("hyperMapVote:yourVoteCounts")
          }), Lr.pickerOpen && null !== Lr.maps && (0, At.jsx)(Gt, {
            maps: Lr.maps,
            imageDir: mt,
            onPick: Lr.buy,
            onBack: Lr.pressBack
          }), (0, At.jsx)("div", {
            className: "MapVoteCards",
            hidden: Lr.pickerOpen,
            style: {
              "--map-cards": Zt.length
            },
            children: Zt.map(((tt, rt) => (0, At.jsx)(Nr, {
              map: tt,
              chance: (0, gt.q)(Zt, rt),
              mine: Mr === tt[0],
              onVote: tt => {
                bt.vote(tt), kr()
              },
              showHeads: !Rt,
              imageDir: mt,
              mutationLabel: yt(tt[3]),
              addShown: gr
            }, tt[0])))
          })]
        })
      })
    }

    function Nr(tt) {
      let {
        map: rt,
        chance: Bt,
        mine: St,
        onVote: gt,
        showHeads: Lt,
        imageDir: Dt,
        mutationLabel: dt,
        addShown: xt
      } = tt;
      const {
        t: Mt
      } = (0, Ot.B)(), [it, Wt, ft, , Kt, , , Zt, Xt, Qt] = rt, [wt, ht] = (0, kt.useState)(!1);
      return (0, At.jsxs)(Ut.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Nt()("MapVoteCard", {
          Mine: St
        }),
        "aria-pressed": St,
        ...(0, jt.e)((() => {
          St || gt(it)
        }), "pointerup"),
        children: [(0, At.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Xt && (0, At.jsx)(nt.d, {
            game: {
              schematicId: Xt
            }
          }), null === Xt && !wt && (0, At.jsx)("img", {
            alt: "",
            src: `/textures/games/${Dt}/${ft}`,
            onError: () => {
              ht(!0)
            }
          }), Kt && (0, At.jsx)("span", {
            className: "MapVoteCardNew",
            children: Mt("clientGameLobby:new")
          }), Qt && xt && (0, At.jsx)(Et, {
            addedBy: Qt
          }), null !== dt && (0, At.jsx)("span", {
            className: "MapVoteCardMutation",
            children: dt
          }), !St && (0, At.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Mt("clientGameLobby:vote")
          }), St && (0, At.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, At.jsx)(Yt.b, {
              name: "check"
            })
          })]
        }), (0, At.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, At.jsx)("span", {
            className: "MapVoteCardName",
            children: Wt
          }), (0, At.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Zt.length, (0, At.jsx)(Yt.b, {
              name: "user"
            })]
          })]
        }), (0, At.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, At.jsx)("i", {
            style: {
              width: `${Bt}%`
            }
          })
        }), (0, At.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Lt && (0, At.jsx)(gr, {
            voters: Zt
          }), (0, At.jsx)("span", {
            className: "MapVoteCardChance",
            children: Mt("clientGameLobby:chance", {
              percent: Bt
            })
          })]
        })]
      })
    }

    function gr(tt) {
      let {
        voters: rt
      } = tt;
      const Bt = (0, ht.h)("players");
      return (0, At.jsx)("span", {
        className: "MapVoteCardHeads",
        children: rt.slice(0, Br).map((tt => {
          var rt;
          const kt = null === (rt = Bt.byId[tt]) || void 0 === rt ? void 0 : rt.cosmetics;
          return kt && (0, At.jsx)(Mt.c, {
            cosmetics: kt
          }, tt)
        }))
      })
    }
  },
  65239: (tt, rt, Bt) => {
    Bt.d(rt, {
      f: () => Ut,
      d: () => it,
      e: () => Mt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1540),
      Lt = Bt(1902),
      Yt = Bt(7135),
      Dt = Bt(8204),
      dt = Bt(4453),
      xt = Bt(65246),
      nt = Bt(1338);

    function Ut(tt) {
      let {
        titleId: rt,
        title: Bt,
        meta: kt,
        leading: Dt,
        className: xt,
        children: Ut,
        footer: Mt
      } = tt;
      return (0, nt.jsx)(Yt.d, {
        close: dt.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, nt.jsxs)(gt.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: St()("MatchBoard", xt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": rt,
          children: [(0, nt.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Dt, (0, nt.jsxs)("h2", {
              id: rt,
              className: "SmallTextBold",
              children: [(0, nt.jsx)(Nt.b, {
                name: "list"
              }), Bt]
            }), (0, nt.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: kt
            }), (0, nt.jsx)(Lt.k, {
              className: "MatchBoardClose",
              onClick: dt.r
            })]
          }), (0, nt.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ut
          }), Mt && (0, nt.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Mt
          })]
        })
      })
    }

    function Mt(tt) {
      let {
        columns: rt,
        teamStyle: Bt,
        rows: kt,
        getRowKey: Nt,
        renderRow: Lt,
        className: Yt,
        card: dt = !1
      } = tt;
      const xt = (0, nt.jsx)(Dt.c, {
        className: St()("MatchBoardTable", {
          Team: void 0 !== Bt
        }),
        columns: rt,
        rows: kt,
        getRowKey: Nt,
        renderRow: Lt
      });
      return dt ? (0, nt.jsx)(gt.d, {
        level: 2,
        surface: "content",
        className: St()("MatchBoardColumn", Yt),
        style: Bt,
        children: xt
      }) : (0, nt.jsx)("div", {
        className: St()("MatchBoardColumn", Yt),
        style: Bt,
        children: xt
      })
    }

    function it(tt) {
      let {
        playerId: rt,
        name: Bt,
        mine: kt,
        dead: Nt,
        values: gt,
        lead: Lt,
        note: Yt,
        style: Dt
      } = tt;
      return (0, nt.jsxs)("tr", {
        className: St()({
          Mine: kt,
          Dead: Nt
        }),
        style: Dt,
        children: [(0, nt.jsx)("td", {
          children: (0, nt.jsxs)("span", {
            className: "MatchBoardName",
            children: [Lt, (0, nt.jsx)(xt.d, {
              playerId: rt
            }), (0, nt.jsx)("span", {
              className: "MatchBoardNameText",
              children: Bt
            }), Yt && (0, nt.jsx)("small", {
              className: "MatchBoardNote",
              children: Yt
            })]
          })
        }), gt.map(((tt, rt) => (0, nt.jsx)("td", {
          children: tt
        }, rt)))]
      })
    }
  },
  65334: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1338);
    const Lt = 19,
      Yt = 2 * Math.PI * Lt;

    function Dt(tt) {
      let {
        secondsLeft: rt,
        totalSeconds: Bt,
        done: kt,
        className: Dt
      } = tt;
      const dt = Bt > 0 ? Math.min(1, rt / Bt) : 0;
      return (0, gt.jsxs)("div", {
        className: St()("MatchCountdownRing", Dt),
        children: [(0, gt.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, gt.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Lt
          }), (0, gt.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Lt,
            strokeDasharray: Yt,
            strokeDashoffset: Yt * (1 - (kt ? 0 : dt))
          })]
        }), (0, gt.jsxs)("b", {
          className: "FullyFancyText",
          children: [kt && (0, gt.jsx)(Nt.b, {
            name: "check"
          }), !kt && rt]
        })]
      })
    }
  },
  65327: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(1815),
      St = Bt(1540),
      Nt = Bt(65334),
      gt = Bt(65246),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        killerId: rt,
        eyebrow: Bt,
        title: Yt,
        detail: Dt,
        state: dt
      } = tt;
      return (0, Lt.jsxs)(St.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== rt && (0, Lt.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Lt.jsx)(gt.d, {
            playerId: rt
          })
        }), null === rt && (0, Lt.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Lt.jsx)(kt.b, {
            name: "skull"
          })
        }), (0, Lt.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Bt && (0, Lt.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Bt
          }), (0, Lt.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Yt
          }), Dt && (0, Lt.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Dt
          })]
        }), (0, Lt.jsx)(Nt.e, {
          secondsLeft: dt.secondsLeft,
          totalSeconds: dt.totalSeconds,
          done: dt.alive || dt.secondsLeft <= 0
        })]
      })
    }
  },
  65321: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(4453);

    function Nt(tt) {
      (0, kt.useEffect)((() => {
        if (!tt) return;
        const rt = (0, St.J)(St.F);
        return () => {
          rt(), (0, St.p)()
        }
      }), [tt])
    }
  },
  65315: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => gt
    });
    var kt = Bt(69);
    const St = 3e3;

    function Nt(tt, rt) {
      return tt >= rt - St
    }

    function gt(tt, rt) {
      var Bt;
      const St = (0, kt.useRef)(performance.now()),
        gt = (0, kt.useRef)(rt);
      !rt && gt.current && (St.current = performance.now()), gt.current = rt;
      const Lt = (0, kt.useRef)(null);
      return tt && Nt(tt.at, St.current) && (Lt.current = {
        diedAt: St.current,
        wire: tt.wire
      }), (null === (Bt = Lt.current) || void 0 === Bt ? void 0 : Bt.diedAt) === St.current ? Lt.current.wire : null
    }
  },
  65301: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt
    });
    var kt = Bt(65286);
    const St = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Nt(tt, rt) {
      (0, kt.d)(null === rt ? null : tt, rt, St)
    }
  },
  65309: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(69);

    function St(tt) {
      const [rt, Bt] = (0, kt.useReducer)((tt => tt + 1), 0);
      (0, kt.useEffect)((() => {
        const rt = tt - performance.now();
        if (0 === tt || rt <= 0) return;
        const kt = window.setTimeout(Bt, Math.ceil(rt));
        return () => {
          window.clearTimeout(kt)
        }
      }), [tt, rt])
    }
  },
  65233: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      g: () => Nt,
      j: () => gt,
      n: () => kt,
      q: () => St
    });
    const kt = "lobbyMapVote";

    function St(tt, rt) {
      const Bt = tt.reduce(((tt, rt) => tt + rt[5]), 0);
      return 0 === Bt ? 0 === tt.length ? 0 : Math.round(100 / tt.length) : Math.round(tt[rt][5] / Bt * 100)
    }
    const Nt = "lobbyMapAdd",
      gt = "lobbyMapAddShown",
      Lt = "addMapToVote"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);