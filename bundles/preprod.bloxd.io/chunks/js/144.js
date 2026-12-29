export const id = 144;
export const ids = [144];
export const modules = {
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39781: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh
    });
    var xh = Bh(1546),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1950),
      vh = Bh(1943),
      Zh = Bh(2828),
      Rh = Bh(2601),
      nh = Bh(1364);

    function oh(hh) {
      return Array.isArray(hh) ? hh.map((hh => "object" === typeof hh && "style" in hh && hh.style ? {
        ...hh,
        style: {
          ...hh.style,
          colour: void 0,
          color: void 0
        }
      } : hh)) : hh
    }

    function Wh(hh) {
      var bh, Bh;
      let {
        title: Vh,
        buttonText: Wh,
        onClick: Th,
        analyticsClick: Hh,
        touchPressOn: th,
        compact: fh = !1
      } = hh;
      return (0, nh.jsxs)(xh.c, {
        level: 2,
        className: kh()("ShopHyperOffer", {
          Compact: fh
        }),
        "data-pad-focusable": !0,
        ...(0, Oh.getAnalyticsClickAttributes)(Hh),
        ...th ? (0, vh.f)(Th, th) : {
          onClick: Th
        },
        children: [(0, nh.jsx)(Zh.e, {
          className: "ShopHyperOfferLogo"
        }), (0, nh.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, nh.jsx)(Rh.c, {
            text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
          })
        }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, nh.jsx)(Rh.c, {
            text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
          })
        })]
      })
    }
  },
  8489: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        columns: bh,
        rows: Bh,
        getRowKey: Vh,
        renderRow: vh,
        className: Zh,
        style: Rh
      } = hh;
      return (0, Oh.jsxs)("table", {
        className: kh()("Table", Zh),
        style: Rh,
        children: [(0, Oh.jsx)("thead", {
          children: (0, Oh.jsx)("tr", {
            children: bh.map((hh => (0, Oh.jsx)("th", {
              children: hh.header
            }, hh.key)))
          })
        }), (0, Oh.jsx)("tbody", {
          children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
            children: vh(hh, bh)
          }, Vh(hh))))
        })]
      })
    }
  },
  42768: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      f: () => Hh,
      h: () => kh,
      k: () => fh,
      n: () => vh,
      q: () => Wh,
      s: () => Zh,
      u: () => Xh,
      v: () => Rh,
      z: () => Th
    });
    var xh = Bh(23),
      Vh = Bh(1748);
    const kh = "clientGameKillfeedChanged";
    let Oh = null;

    function vh() {
      return (0, Vh.e)() ? null : Oh
    }

    function Zh() {
      xh.i.OW(kh)
    }

    function Rh(hh) {
      return Oh = hh, Zh(), () => {
        Oh === hh && (Oh = null, Zh())
      }
    }
    const nh = "clientGameBesideCornerChanged";
    let oh = !1;

    function Wh() {
      return !(0, Vh.e)() && oh
    }

    function Th() {
      return oh = !0, xh.i.OW(nh), () => {
        oh = !1, xh.i.OW(nh)
      }
    }
    const Hh = "clientGameHeldItemLabelChanged";
    let th = null;

    function fh() {
      return (0, Vh.e)() ? null : th
    }

    function Xh(hh) {
      return th = hh, xh.i.OW(Hh), () => {
        th === hh && (th = null, xh.i.OW(Hh))
      }
    }
  },
  66085: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh
    });
    var xh = Bh(23),
      Vh = Bh(1857);
    class kh {
      constructor(hh, bh) {
        this.sliceEvent = hh, this.slices = bh, this.seq = 0
      }
      get(hh) {
        return this.slices[hh]
      }
      set(hh, bh) {
        this.slices[hh] = bh, xh.i.OW(this.sliceEvent(hh), bh, !0)
      }
      entry(hh) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: hh
        }
      }
    }

    function Oh(hh, bh) {
      return (0, Vh.c)(hh.sliceEvent(bh), (() => hh.get(bh)))
    }
  },
  66132: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(42840),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        place: bh,
        hidden: Bh = !1,
        children: xh
      } = hh;
      return "OverHotbar" !== bh ? (0, Oh.jsx)("div", {
        className: Vh()("ClientGameCentreSlot", bh, {
          Hidden: Bh
        }),
        children: xh
      }) : (0, Oh.jsx)(kh.g, {
        children: (0, Oh.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Oh.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: xh
          })
        })
      })
    }
  },
  66072: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      f: () => Zh
    });
    var xh = Bh(66076),
      Vh = Bh(45790),
      kh = Bh(23);
    const Oh = "clientGame:mapVote";
    class vh {
      constructor(hh, bh) {
        this.OW = hh, this.api = bh, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = hh => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: hh
          }), this.flush()
        }, this.addMap = (hh, bh) => {
          this.api.sendMessageToServer(xh.c, {
            lobbyMapKey: hh,
            shownPrice: bh
          })
        }, this.showAddMap = hh => {
          this.api.sendMessageToServer(xh.f, {
            shown: hh
          })
        }, this.setHidden = hh => {
          this.set({
            ...this.view,
            hidden: hh
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(hh) {
        const bh = hh.map((hh => hh[0])).join("\n");
        if (bh !== this.cardsKey) return this.cardsKey = bh, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Bh = this.view.pending;
        if (null === Bh) return;
        const xh = hh.find((hh => hh[0] === Bh));
        (!xh || xh[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const hh = this.view.pending;
        this.unsent && null !== hh && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(xh.i, {
          lobbyMapKey: hh
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== hh || this.set({
            ...this.view,
            pending: null
          })
        }), Vh.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(hh) {
        this.view = hh, this.OW(hh)
      }
    }

    function Zh(hh) {
      return new vh((hh => {
        kh.i.OW(Oh, hh, !0)
      }), hh)
    }
  },
  66119: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xb
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(66076),
      vh = Bh(42840),
      Zh = Bh(1835),
      Rh = Bh(39781),
      nh = Bh(2742),
      oh = Bh(2731),
      Wh = Bh(8484),
      Th = Bh(1546),
      Hh = Bh(3636),
      th = Bh(2607),
      fh = Bh(7492),
      Xh = Bh(5972),
      Kh = Bh(1910),
      mh = Bh(1578),
      wh = Bh(1594),
      lh = Bh(19),
      Ch = Bh(1334),
      ih = Bh(2706),
      Yh = Bh(1467),
      Qh = Bh(1943),
      Lh = Bh(66072),
      ph = Bh(1736),
      dh = Bh(119);
    const Ih = {
      [Oh.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ph.R
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Jh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ih;
      return null !== (bh = (0, dh.c)(Bh, hh)) && void 0 !== bh ? bh : null
    }
    var Sh = Bh(45790),
      ah = Bh(2218),
      Nh = Bh(5366);
    var gh = Bh(4803),
      Fh = Bh(2639),
      sh = Bh(1710),
      qh = Bh(1526),
      zh = Bh(5300),
      ch = Bh(1364);
    const Dh = 1e4,
      jh = 6e4;
    let eh = null;

    function Gh() {
      var hh, bh;
      return null !== (hh = null === (bh = Jh(Oh.b)) || void 0 === bh ? void 0 : bh.price) && void 0 !== hh ? hh : null
    }

    function yh(hh, bh, Bh, Vh) {
      const {
        t: kh
      } = (0, Yh.D)(), [vh, Zh] = (0, xh.useState)(!1), [Rh, nh] = (0, xh.useState)(!1), oh = Vh && "open" === (null === hh || void 0 === hh ? void 0 : hh[0]) ? hh[1] : null, Wh = Vh && "pending" === (null === hh || void 0 === hh ? void 0 : hh[0]);
      (0, xh.useEffect)((() => {
        if (!Vh) return;
        bh.showAddMap(!0);
        const hh = setInterval((() => {
          bh.showAddMap(!0)
        }), Dh);
        return () => {
          clearInterval(hh), bh.showAddMap(!1)
        }
      }), [Vh, bh]), (0, xh.useEffect)((() => {
        if (!Rh) return;
        const hh = setTimeout((() => {
          nh(!1)
        }), Sh.d);
        return () => {
          clearTimeout(hh)
        }
      }), [Rh, hh]);
      const Th = Wh || void 0 !== hh && null !== hh && "open" !== hh[0];
      (0, xh.useEffect)((() => {
        Th && Rh && nh(!1)
      }), [Th, Rh]), (0, xh.useEffect)((() => {
        null === oh && Zh(!1)
      }), [oh]);
      return {
        maps: oh,
        adding: Wh || Rh,
        pickerOpen: vh && null !== oh,
        pressAdd: () => {
          (0, ah.h)({
            id: "map_vote.add_map"
          }), Zh(!0)
        },
        pressBack: () => {
          (0, ah.h)({
            id: "map_vote.add_map_back"
          }), Zh(!1)
        },
        buy: hh => {
          const [xh, Vh, vh] = hh;
          (0, ah.h)({
            id: "map_vote.add_map_pick",
            value: xh
          });
          const Rh = function() {
            var hh, bh;
            const Bh = null !== (hh = null === (bh = zh.premiumCurrencyWalletStore.getState().data) || void 0 === bh ? void 0 : bh.balance) && void 0 !== hh ? hh : null,
              xh = Gh();
            if (null === Bh || null === xh) return null;
            return Bh < xh ? "short" : "decline"
          }();
          (async function(hh, bh, Bh) {
            const xh = Jh(hh);
            return null === xh ? null : await (0, Nh.k)(bh, Bh, xh.price, `inGameItem:${hh}`) ? xh.price : null
          })(Oh.b, kh("mapPick:confirmTitle", {
            map: Vh
          }), (0, ch.jsx)(Ph, {
            name: Vh,
            src: `/textures/games/${Bh}/${vh}`
          })).then((hh => {
            (0, ah.h)({
              id: "map_vote.add_map_confirm",
              value: null !== hh ? "buy" : null !== Rh && void 0 !== Rh ? Rh : "unknown"
            }), null !== hh && (Zh(!1), nh(!0), bh.addMap(xh, hh))
          }))
        }
      }
    }

    function Ph(hh) {
      let {
        name: bh,
        src: Bh
      } = hh;
      const {
        t: xh
      } = (0, Yh.D)();
      return (0, ch.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, ch.jsx)("img", {
          alt: "",
          src: Bh
        }), (0, ch.jsx)("div", {
          className: "MapAddConfirmName",
          children: bh
        }), (0, ch.jsx)("div", {
          className: "MapAddConfirmText",
          children: xh("mapPick:confirmText")
        })]
      })
    }

    function rh(hh) {
      let {
        price: bh
      } = hh;
      return (0, ch.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, ch.jsx)(gh.n, {}), bh]
      })
    }

    function Uh(hh) {
      let {
        adding: bh,
        price: Bh,
        onOpen: xh
      } = hh;
      const {
        t: Vh
      } = (0, Yh.D)();
      return (0, ch.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: bh,
        ...(0, Qh.f)(xh, "pointerup"),
        children: [(0, ch.jsx)(Zh.b, {
          name: "plus"
        }), Vh(bh ? "mapPick:adding" : "mapPick:addMapShort"), !bh && (0, ch.jsx)(rh, {
          price: Bh
        })]
      })
    }

    function Ah(hh) {
      let {
        maps: bh,
        imageDir: Bh,
        onPick: xh,
        onBack: Vh
      } = hh;
      const {
        t: kh
      } = (0, Yh.D)();
      return (0, ch.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, ch.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, ch.jsx)("span", {
            className: "MapVoteTitle",
            children: kh("mapPick:pickTitle")
          }), (0, ch.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Qh.f)(Vh, "pointerup"),
            children: [(0, ch.jsx)(Zh.b, {
              name: "arrow-left"
            }), kh("mapPick:back")]
          })]
        }), (0, ch.jsx)("div", {
          className: "MapAddPickerMaps",
          children: bh.map((hh => {
            const [bh, Vh, kh] = hh;
            return (0, ch.jsx)(Mh, {
              name: Vh,
              src: `/textures/games/${Bh}/${kh}`,
              onPick: () => {
                xh(hh)
              }
            }, bh)
          }))
        })]
      })
    }

    function Mh(hh) {
      let {
        name: bh,
        src: Bh,
        onPick: Vh
      } = hh;
      const [kh, Oh] = (0, xh.useState)(!1);
      return (0, ch.jsxs)(Th.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Qh.f)(Vh, "pointerup"),
        children: [(0, ch.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !kh && (0, ch.jsx)("img", {
            alt: "",
            src: Bh,
            onError: () => {
              Oh(!0)
            }
          })
        }), (0, ch.jsx)("span", {
          className: "MapAddPickerMapName",
          children: bh
        })]
      })
    }

    function Eh(hh) {
      var bh;
      let {
        addedBy: Bh
      } = hh;
      const {
        t: xh
      } = (0, Yh.D)(), Vh = null === (bh = (0, ih.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.name, kh = Vh ? xh("mapPick:addedBy", {
        player: (0, qh.f)(Vh, Fh.gameBridge.latest("hiddenPlayerNames"))
      }) : xh("mapPick:addedTag");
      return (0, ch.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, ch.jsx)(Zh.b, {
          name: "plus"
        }), (0, ch.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: kh
        })]
      })
    }
    var uh = Bh(66115);
    const hb = "mapVoteStrip",
      bb = 8;

    function Bb() {
      const hh = (0, mh.u)();
      return 1 === hh.length && hh[0] === hb && ((0, mh.y)(hb), !0)
    }

    function xb(hh) {
      var bh, Bh, Vh, Wh, Hh;
      let {
        maps: mh,
        myVoteWeight: ih,
        votes: dh,
        imageDir: Ih,
        mutationLabel: Jh,
        className: Sh,
        mapAdd: Nh
      } = hh;
      const {
        t: gh
      } = (0, Yh.D)(), Fh = ih > 1, qh = (0, nh.f)(), zh = !Fh && qh, [Dh, Ph] = (0, xh.useState)(null), rh = (0, Kh.i)(Lh.e, dh.getView()), {
        isTouchScreen: Mh,
        loadingOverlayVisible: Eh
      } = (0, lh.m)(["isTouchScreen", "loadingOverlayVisible"]), bb = (0, Ch.n)().length > 0, xb = (0, uh.c)(Dh, Mh), kb = function() {
        const hh = !1,
          [bh, Bh] = (0, xh.useState)(!0 === eh);
        return (0, xh.useEffect)((() => {
          let hh = !0;
          return (0, sh.p)(ph.R, {
            maxAgeMs: jh
          }).catch((() => null)).then((bh => {
            eh = null !== bh && void 0 !== bh ? bh : eh, hh && Bh(!0 === eh)
          })), () => {
            hh = !1
          }
        }), [hh]), bh
      }(), Ob = yh(Nh, dh, Ih, kb), vb = Gh(), Zb = kb && null !== vb && (null !== Ob.maps || Ob.adding);
      ! function(hh) {
        const bh = (0, xh.useRef)(!1);
        (0, xh.useEffect)((() => {
          hh && !bh.current && (bh.current = !0, (0, ah.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [hh])
      }(Zb && !Ob.adding && !rh.hidden && !Eh && !bb);
      const Rb = (0, Xh.c)(),
        nb = !Mh && !rh.hidden && !bb && !Rb;
      (0, fh.b)(!0, nb, hb, !0);
      const ob = nb && !Eh;
      (0, xh.useEffect)((() => {
        if (!ob) return;
        const hh = hh => {
          var bh;
          hh.isTrusted && "mouse" === hh.pointerType && hh.target === (null === (bh = (0, wh.Jb)().gameRender()) || void 0 === bh ? void 0 : bh.canvas) && Bb() && dh.setHidden(!0)
        };
        return window.addEventListener("pointerdown", hh, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", hh, {
            capture: !0
          })
        }
      }), [ob, dh]);
      const Wb = zh && !Eh;
      (0, xh.useEffect)((() => {
        Wb && (0, oh.e)()
      }), [Wb]);
      const Tb = null !== (bh = null !== (Bh = rh.pending) && void 0 !== Bh ? Bh : null === (Vh = mh.find((hh => hh[6]))) || void 0 === Vh ? void 0 : Vh[0]) && void 0 !== bh ? bh : null,
        Hb = null !== (Wh = null === (Hh = mh.find((hh => hh[0] === Tb))) || void 0 === Hh ? void 0 : Hh[1]) && void 0 !== Wh ? Wh : null;
      return Eh ? null : rh.hidden ? (0, ch.jsx)(vh.g, {
        children: (0, ch.jsxs)(Th.c, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Qh.f)((() => {
            dh.setHidden(!1)
          }), "pointerup"),
          children: [(0, ch.jsx)("span", {
            className: "MapVoteChipLabel",
            children: gh("clientGameLobby:mapVote")
          }), (0, ch.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Hb && void 0 !== Hb ? Hb : gh("clientGameLobby:notVoted")
          }), !Mh && (0, ch.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [gh("clientGameLobby:voteInShop"), (0, ch.jsx)(th.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ch.jsx)(Zh.b, {
            name: "angle-up"
          })]
        })
      }) : (0, ch.jsx)("div", {
        className: kh()("MapVoteOverlay", {
          Touch: Mh
        }),
        style: null === xb ? void 0 : {
          top: xb.top,
          height: xb.bottom - xb.top
        },
        children: (0, ch.jsxs)(Th.c, {
          level: 3,
          surface: "hud",
          ref: Ph,
          className: kh()("MapVoteStrip", Sh, {
            Touch: Mh
          }),
          children: [(0, ch.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ch.jsx)("span", {
              className: "MapVoteTitle",
              children: gh("clientGameLobby:voteTitle")
            }), (0, ch.jsx)("span", {
              className: "MapVoteHint",
              children: gh("clientGameLobby:voteHint")
            }), zh && (0, ch.jsx)(Rh.b, {
              title: gh("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, oh.c)("voteStrip")
              }
            }), Zb && (0, ch.jsx)(Uh, {
              adding: Ob.adding,
              price: vb,
              onOpen: () => {
                Ob.adding || Ob.pressAdd()
              }
            }), (0, ch.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Qh.f)((() => {
                dh.setHidden(!0)
              }), "pointerup"),
              children: [gh("clientGameLobby:hide"), (0, ch.jsx)(Zh.b, {
                name: "angle-down"
              })]
            })]
          }), Fh && (0, ch.jsx)("div", {
            className: "MapVoteHyperLine",
            children: gh("hyperMapVote:yourVoteCounts")
          }), Ob.pickerOpen && null !== Ob.maps && (0, ch.jsx)(Ah, {
            maps: Ob.maps,
            imageDir: Ih,
            onPick: Ob.buy,
            onBack: Ob.pressBack
          }), (0, ch.jsx)("div", {
            className: "MapVoteCards",
            hidden: Ob.pickerOpen,
            style: {
              "--map-cards": mh.length
            },
            children: mh.map(((hh, bh) => (0, ch.jsx)(Vb, {
              map: hh,
              chance: (0, Oh.k)(mh, bh),
              mine: Tb === hh[0],
              onVote: hh => {
                dh.vote(hh), Bb()
              },
              showHeads: !Mh,
              imageDir: Ih,
              mutationLabel: Jh(hh[3]),
              addShown: kb
            }, hh[0])))
          })]
        })
      })
    }

    function Vb(hh) {
      let {
        map: bh,
        chance: Bh,
        mine: Vh,
        onVote: Oh,
        showHeads: vh,
        imageDir: Rh,
        mutationLabel: nh,
        addShown: oh
      } = hh;
      const {
        t: Hh
      } = (0, Yh.D)(), [th, fh, Xh, , Kh, , , mh, wh, lh] = bh, [Ch, ih] = (0, xh.useState)(!1);
      return (0, ch.jsxs)(Th.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: kh()("MapVoteCard", {
          Mine: Vh
        }),
        "aria-pressed": Vh,
        ...(0, Qh.f)((() => {
          Vh || Oh(th)
        }), "pointerup"),
        children: [(0, ch.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== wh && (0, ch.jsx)(Wh.c, {
            game: {
              schematicId: wh
            }
          }), null === wh && !Ch && (0, ch.jsx)("img", {
            alt: "",
            src: `/textures/games/${Rh}/${Xh}`,
            onError: () => {
              ih(!0)
            }
          }), Kh && (0, ch.jsx)("span", {
            className: "MapVoteCardNew",
            children: Hh("clientGameLobby:new")
          }), lh && oh && (0, ch.jsx)(Eh, {
            addedBy: lh
          }), null !== nh && (0, ch.jsx)("span", {
            className: "MapVoteCardMutation",
            children: nh
          }), !Vh && (0, ch.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Hh("clientGameLobby:vote")
          }), Vh && (0, ch.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ch.jsx)(Zh.b, {
              name: "check"
            })
          })]
        }), (0, ch.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ch.jsx)("span", {
            className: "MapVoteCardName",
            children: fh
          }), (0, ch.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [mh.length, (0, ch.jsx)(Zh.b, {
              name: "user"
            })]
          })]
        }), (0, ch.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ch.jsx)("i", {
            style: {
              width: `${Bh}%`
            }
          })
        }), (0, ch.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [vh && (0, ch.jsx)(kb, {
            voters: mh
          }), (0, ch.jsx)("span", {
            className: "MapVoteCardChance",
            children: Hh("clientGameLobby:chance", {
              percent: Bh
            })
          })]
        })]
      })
    }

    function kb(hh) {
      let {
        voters: bh
      } = hh;
      const Bh = (0, ih.m)("players");
      return (0, ch.jsx)("span", {
        className: "MapVoteCardHeads",
        children: bh.slice(0, bb).map((hh => {
          var bh;
          const xh = null === (bh = Bh.byId[hh]) || void 0 === bh ? void 0 : bh.cosmetics;
          return xh && (0, ch.jsx)(Hh.e, {
            cosmetics: xh
          }, hh)
        }))
      })
    }
  },
  66078: (hh, bh, Bh) => {
    Bh.d(bh, {
      g: () => Th,
      c: () => th,
      d: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1546),
      vh = Bh(1924),
      Zh = Bh(7498),
      Rh = Bh(8489),
      nh = Bh(4905),
      oh = Bh(66080),
      Wh = Bh(1364);

    function Th(hh) {
      let {
        titleId: bh,
        title: Bh,
        meta: xh,
        leading: Rh,
        className: oh,
        children: Th,
        footer: Hh
      } = hh;
      return (0, Wh.jsx)(Zh.c, {
        close: nh.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Wh.jsxs)(Oh.c, {
          as: "section",
          level: 3,
          surface: "page",
          className: Vh()("MatchBoard", oh),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": bh,
          children: [(0, Wh.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Rh, (0, Wh.jsxs)("h2", {
              id: bh,
              className: "SmallTextBold",
              children: [(0, Wh.jsx)(kh.b, {
                name: "list"
              }), Bh]
            }), (0, Wh.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: xh
            }), (0, Wh.jsx)(vh.j, {
              className: "MatchBoardClose",
              onClick: nh.p
            })]
          }), (0, Wh.jsx)("div", {
            className: "MatchBoardColumns",
            children: Th
          }), Hh && (0, Wh.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Hh
          })]
        })
      })
    }

    function Hh(hh) {
      let {
        columns: bh,
        teamStyle: Bh,
        rows: xh,
        getRowKey: kh,
        renderRow: vh,
        className: Zh,
        card: nh = !1
      } = hh;
      const oh = (0, Wh.jsx)(Rh.b, {
        className: Vh()("MatchBoardTable", {
          Team: void 0 !== Bh
        }),
        columns: bh,
        rows: xh,
        getRowKey: kh,
        renderRow: vh
      });
      return nh ? (0, Wh.jsx)(Oh.c, {
        level: 2,
        surface: "content",
        className: Vh()("MatchBoardColumn", Zh),
        style: Bh,
        children: oh
      }) : (0, Wh.jsx)("div", {
        className: Vh()("MatchBoardColumn", Zh),
        style: Bh,
        children: oh
      })
    }

    function th(hh) {
      let {
        playerId: bh,
        name: Bh,
        mine: xh,
        dead: kh,
        values: Oh,
        lead: vh,
        note: Zh,
        style: Rh
      } = hh;
      return (0, Wh.jsxs)("tr", {
        className: Vh()({
          Mine: xh,
          Dead: kh
        }),
        style: Rh,
        children: [(0, Wh.jsx)("td", {
          children: (0, Wh.jsxs)("span", {
            className: "MatchBoardName",
            children: [vh, (0, Wh.jsx)(oh.e, {
              playerId: bh
            }), (0, Wh.jsx)("span", {
              className: "MatchBoardNameText",
              children: Bh
            }), Zh && (0, Wh.jsx)("small", {
              className: "MatchBoardNote",
              children: Zh
            })]
          })
        }), Oh.map(((hh, bh) => (0, Wh.jsx)("td", {
          children: hh
        }, bh)))]
      })
    }
  },
  66153: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1364);
    const vh = 19,
      Zh = 2 * Math.PI * vh;

    function Rh(hh) {
      let {
        secondsLeft: bh,
        totalSeconds: Bh,
        done: xh,
        className: Rh
      } = hh;
      const nh = Bh > 0 ? Math.min(1, bh / Bh) : 0;
      return (0, Oh.jsxs)("div", {
        className: Vh()("MatchCountdownRing", Rh),
        children: [(0, Oh.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Oh.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: vh
          }), (0, Oh.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: vh,
            strokeDasharray: Zh,
            strokeDashoffset: Zh * (1 - (xh ? 0 : nh))
          })]
        }), (0, Oh.jsxs)("b", {
          className: "FullyFancyText",
          children: [xh && (0, Oh.jsx)(kh.b, {
            name: "check"
          }), !xh && bh]
        })]
      })
    }
  },
  66150: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh
    });
    var xh = Bh(1835),
      Vh = Bh(1546),
      kh = Bh(66153),
      Oh = Bh(66080),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        killerId: bh,
        eyebrow: Bh,
        title: Zh,
        detail: Rh,
        state: nh
      } = hh;
      return (0, vh.jsxs)(Vh.c, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== bh && (0, vh.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, vh.jsx)(Oh.e, {
            playerId: bh
          })
        }), null === bh && (0, vh.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, vh.jsx)(xh.b, {
            name: "skull"
          })
        }), (0, vh.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Bh && (0, vh.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Bh
          }), (0, vh.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Zh
          }), Rh && (0, vh.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Rh
          })]
        }), (0, vh.jsx)(kh.b, {
          secondsLeft: nh.secondsLeft,
          totalSeconds: nh.totalSeconds,
          done: nh.alive || nh.secondsLeft <= 0
        })]
      })
    }
  },
  66147: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(4905);

    function kh(hh) {
      (0, xh.useEffect)((() => {
        if (!hh) return;
        const bh = (0, Vh.M)(Vh.H);
        return () => {
          bh(), (0, Vh.l)()
        }
      }), [hh])
    }
  },
  66141: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      e: () => Oh
    });
    var xh = Bh(52);
    const Vh = 3e3;

    function kh(hh, bh) {
      return hh >= bh - Vh
    }

    function Oh(hh, bh) {
      var Bh;
      const Vh = (0, xh.useRef)(performance.now()),
        Oh = (0, xh.useRef)(bh);
      !bh && Oh.current && (Vh.current = performance.now()), Oh.current = bh;
      const vh = (0, xh.useRef)(null);
      return hh && kh(hh.at, Vh.current) && (vh.current = {
        diedAt: Vh.current,
        wire: hh.wire
      }), (null === (Bh = vh.current) || void 0 === Bh ? void 0 : Bh.diedAt) === Vh.current ? vh.current.wire : null
    }
  },
  66128: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh
    });
    var xh = Bh(66107);
    const Vh = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function kh(hh, bh) {
      (0, xh.e)(null === bh ? null : hh, bh, Vh)
    }
  },
  66137: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh) {
      const [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
      (0, xh.useEffect)((() => {
        const bh = hh - performance.now();
        if (0 === hh || bh <= 0) return;
        const xh = window.setTimeout(Bh, Math.ceil(bh));
        return () => {
          window.clearTimeout(xh)
        }
      }), [hh, bh])
    }
  },
  66076: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => kh,
      f: () => Oh,
      i: () => xh,
      k: () => Vh
    });
    const xh = "lobbyMapVote";

    function Vh(hh, bh) {
      const Bh = hh.reduce(((hh, bh) => hh + bh[5]), 0);
      return 0 === Bh ? 0 === hh.length ? 0 : Math.round(100 / hh.length) : Math.round(hh[bh][5] / Bh * 100)
    }
    const kh = "lobbyMapAdd",
      Oh = "lobbyMapAddShown",
      vh = "addMapToVote"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);