export const id = 287;
export const ids = [287];
export const modules = {
  39134: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk
    });
    var Qk = Gk(1500),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1935),
      Hk = Gk(1931),
      Jk = Gk(2786),
      dk = Gk(2548),
      Zk = Gk(1322);

    function jk(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function Mk(kk) {
      var mk, Gk;
      let {
        title: hk,
        buttonText: Mk,
        onClick: nk,
        analyticsClick: ek,
        touchPressOn: Xk,
        compact: Uk = !1
      } = kk;
      return (0, Zk.jsxs)(Qk.c, {
        level: 2,
        className: ck()("ShopHyperOffer", {
          Compact: Uk
        }),
        "data-pad-focusable": !0,
        ...(0, xk.getAnalyticsClickAttributes)(ek),
        ...Xk ? (0, Hk.f)(nk, Xk) : {
          onClick: nk
        },
        children: [(0, Zk.jsx)(Jk.d, {
          className: "ShopHyperOfferLogo"
        }), (0, Zk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Zk.jsx)(dk.d, {
            text: null !== (mk = jk(hk)) && void 0 !== mk ? mk : ""
          })
        }), !Uk && void 0 !== Mk && (0, Zk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Zk.jsx)(dk.d, {
            text: null !== (Gk = jk(Mk)) && void 0 !== Gk ? Gk : ""
          })
        })]
      })
    }
  },
  65416: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    const Qk = 1e3;

    function hk(kk, mk) {
      const Gk = performance.now() + kk;
      return 0 !== mk && Math.abs(Gk - mk) < Qk ? mk : Gk
    }
  },
  65408: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      e: () => xk
    });
    var Qk = Gk(27),
      hk = Gk(1835);
    class ck {
      constructor(kk, mk) {
        this.sliceEvent = kk, this.slices = mk, this.seq = 0
      }
      get(kk) {
        return this.slices[kk]
      }
      set(kk, mk) {
        this.slices[kk] = mk, Qk.l.Ij(this.sliceEvent(kk), mk, !0)
      }
      entry(kk) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: kk
        }
      }
    }

    function xk(kk, mk) {
      return (0, hk.b)(kk.sliceEvent(mk), (() => kk.get(mk)))
    }
  },
  65459: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(42350),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        place: mk,
        hidden: Gk = !1,
        children: Qk
      } = kk;
      return "OverHotbar" !== mk ? (0, xk.jsx)("div", {
        className: hk()("ClientGameCentreSlot", mk, {
          Hidden: Gk
        }),
        children: Qk
      }) : (0, xk.jsx)(ck.g, {
        children: (0, xk.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, xk.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Qk
          })
        })
      })
    }
  },
  65419: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(2629),
      hk = Gk(65400),
      ck = Gk(1322);

    function xk(kk) {
      let {
        status: mk,
        cards: Gk
      } = kk;
      const xk = (0, Qk.l)("localPlayerAlive");
      return (0, hk.m)() ? null : (0, ck.jsxs)(ck.Fragment, {
        children: [mk, xk && Gk]
      })
    }
  },
  65425: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Ck,
      e: () => Pk,
      f: () => pk,
      i: () => Rk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1807),
      Hk = Gk(1500),
      Jk = Gk(13034),
      dk = Gk(1347),
      Zk = Gk(42359),
      jk = Gk(1111),
      Mk = Gk(19),
      nk = Gk(1424),
      ek = Gk(27),
      Xk = Gk(65431),
      Uk = Gk(65441),
      gk = Gk(1322);
    const lk = 10;

    function pk(kk) {
      let {
        waiting: mk,
        waitingFor: Gk,
        startsAt: hk,
        lead: ck,
        children: xk
      } = kk;
      const [Zk, nk] = (0, Qk.useState)(null), [lk, pk] = (0, Qk.useState)(null), {
        isTouchScreen: Ck
      } = (0, Mk.o)(["isTouchScreen"]), Rk = (0, jk.i)(dk.s) && Ck, {
        top: Pk,
        belowToasts: Lk
      } = (0, Jk.O)(Zk, lk, !1, Rk);
      (0, Xk.b)(Rk ? null : Zk, Pk);
      const ik = null === Lk ? Pk : Math.max(null !== Pk && void 0 !== Pk ? Pk : 0, Lk);
      return (0, Qk.useLayoutEffect)((() => {
        ek.l.Ij(Uk.b)
      }), [ik]), (0, gk.jsx)("div", {
        ref: pk,
        className: "LobbyStatusContainer",
        style: null === ik ? void 0 : {
          top: ik
        },
        children: (0, gk.jsxs)("div", {
          ref: nk,
          className: "LobbyStatus",
          children: [(0, gk.jsx)(qk, {
            waiting: mk,
            waitingFor: Gk,
            startsAt: hk,
            lead: ck
          }), void 0 !== xk && (0, gk.jsx)(Hk.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xk
          })]
        })
      })
    }

    function qk(kk) {
      let {
        waiting: mk,
        waitingFor: Gk,
        startsAt: Qk,
        lead: hk
      } = kk;
      const {
        t: xk
      } = (0, nk.F)(), Jk = (0, Zk.g)(mk ? 0 : Qk);
      return (0, gk.jsxs)(Hk.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== hk && (0, gk.jsx)("span", {
          className: "LobbyCountdownLead",
          children: hk
        }), mk && (0, gk.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Gk ? xk("clientGameLobby:waiting") : xk(1 === Gk ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Gk
          })
        }), !mk && (0, gk.jsxs)(gk.Fragment, {
          children: [(0, gk.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xk("clientGameLobby:startingIn")
          }), (0, gk.jsx)("span", {
            className: ck()("LobbyCountdownTime", {
              Soon: Jk < lk
            }),
            children: (0, Zk.c)(Jk)
          })]
        })]
      })
    }

    function Ck(kk) {
      let {
        count: mk,
        cap: Gk,
        mine: Qk,
        style: hk,
        label: xk,
        className: Hk,
        title: Jk
      } = kk;
      const {
        t: dk
      } = (0, nk.F)();
      return (0, gk.jsxs)("span", {
        className: ck()("LobbyPad", Hk, {
          Mine: Qk,
          Full: mk >= Gk
        }),
        style: hk,
        title: Jk,
        children: [xk, (0, gk.jsx)("span", {
          className: "LobbyPadCount",
          children: dk("clientGameLobby:teamCount", {
            count: mk,
            cap: Gk
          })
        })]
      })
    }

    function Rk(kk) {
      let {
        onPad: mk
      } = kk;
      const {
        t: Gk
      } = (0, nk.F)(), {
        isTouchScreen: Qk
      } = (0, Mk.o)(["isTouchScreen"]);
      return (0, gk.jsx)("span", {
        className: "LobbyTeamHint",
        children: Gk(Qk ? "clientGameLobby:teamHintTouch" : mk ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Pk(kk) {
      let {
        count: mk,
        max: Gk
      } = kk;
      const {
        t: Qk
      } = (0, nk.F)();
      return (0, gk.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, gk.jsx)(xk.c, {
          name: "user-group"
        }), Qk("clientGameLobby:players", {
          count: mk,
          max: Gk
        })]
      })
    }
  },
  65380: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => Jk
    });
    var Qk = Gk(65389),
      hk = Gk(45253),
      ck = Gk(27);
    const xk = "clientGame:mapVote";
    class Hk {
      constructor(kk, mk) {
        this.Ij = kk, this.api = mk, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = kk => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: kk
          }), this.flush()
        }, this.addMap = (kk, mk) => {
          this.api.sendMessageToServer(Qk.h, {
            lobbyMapKey: kk,
            shownPrice: mk
          })
        }, this.showAddMap = kk => {
          this.api.sendMessageToServer(Qk.j, {
            shown: kk
          })
        }, this.setHidden = kk => {
          this.set({
            ...this.view,
            hidden: kk
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(kk) {
        const mk = kk.map((kk => kk[0])).join("\n");
        if (mk !== this.cardsKey) return this.cardsKey = mk, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Gk = this.view.pending;
        if (null === Gk) return;
        const Qk = kk.find((kk => kk[0] === Gk));
        (!Qk || Qk[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const kk = this.view.pending;
        this.unsent && null !== kk && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Qk.n, {
          lobbyMapKey: kk
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== kk || this.set({
            ...this.view,
            pending: null
          })
        }), hk.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(kk) {
        this.view = kk, this.Ij(kk)
      }
    }

    function Jk(kk) {
      return new Hk((kk => {
        ck.l.Ij(xk, kk, !0)
      }), kk)
    }
  },
  65449: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hm
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(65389),
      Hk = Gk(42350),
      Jk = Gk(1807),
      dk = Gk(39134),
      Zk = Gk(2664),
      jk = Gk(2653),
      Mk = Gk(7909),
      nk = Gk(1500),
      ek = Gk(4191),
      Xk = Gk(2556),
      Uk = Gk(6946),
      gk = Gk(5408),
      lk = Gk(1905),
      pk = Gk(1542),
      qk = Gk(1553),
      Ck = Gk(19),
      Rk = Gk(1298),
      Pk = Gk(2629),
      Lk = Gk(1424),
      ik = Gk(1931),
      Ik = Gk(65380),
      Tk = Gk(1698),
      vk = Gk(151);
    const Sk = {
      [xk.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Tk.K
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function uk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk;
      return null !== (mk = (0, vk.e)(Gk, kk)) && void 0 !== mk ? mk : null
    }
    var Dk = Gk(45253),
      ak = Gk(2194),
      wk = Gk(4726);
    var Ek = Gk(4204),
      Yk = Gk(2579),
      Ok = Gk(1655),
      Kk = Gk(1486),
      bk = Gk(4650),
      tk = Gk(1322);
    const Bk = 1e4,
      Nk = 6e4;
    let Wk = null;

    function Vk() {
      var kk, mk;
      return null !== (kk = null === (mk = uk(xk.e)) || void 0 === mk ? void 0 : mk.price) && void 0 !== kk ? kk : null
    }

    function zk(kk, mk, Gk, hk) {
      const {
        t: ck
      } = (0, Lk.F)(), [Hk, Jk] = (0, Qk.useState)(!1), [dk, Zk] = (0, Qk.useState)(!1), jk = hk && "open" === (null === kk || void 0 === kk ? void 0 : kk[0]) ? kk[1] : null, Mk = hk && "pending" === (null === kk || void 0 === kk ? void 0 : kk[0]);
      (0, Qk.useEffect)((() => {
        if (!hk) return;
        mk.showAddMap(!0);
        const kk = setInterval((() => {
          mk.showAddMap(!0)
        }), Bk);
        return () => {
          clearInterval(kk), mk.showAddMap(!1)
        }
      }), [hk, mk]), (0, Qk.useEffect)((() => {
        if (!dk) return;
        const kk = setTimeout((() => {
          Zk(!1)
        }), Dk.c);
        return () => {
          clearTimeout(kk)
        }
      }), [dk, kk]);
      const nk = Mk || void 0 !== kk && null !== kk && "open" !== kk[0];
      (0, Qk.useEffect)((() => {
        nk && dk && Zk(!1)
      }), [nk, dk]), (0, Qk.useEffect)((() => {
        null === jk && Jk(!1)
      }), [jk]);
      return {
        maps: jk,
        adding: Mk || dk,
        pickerOpen: Hk && null !== jk,
        pressAdd: () => {
          (0, ak.h)({
            id: "map_vote.add_map"
          }), Jk(!0)
        },
        pressBack: () => {
          (0, ak.h)({
            id: "map_vote.add_map_back"
          }), Jk(!1)
        },
        buy: kk => {
          const [Qk, hk, Hk] = kk;
          (0, ak.h)({
            id: "map_vote.add_map_pick",
            value: Qk
          });
          const dk = function() {
            var kk, mk;
            const Gk = null !== (kk = null === (mk = bk.premiumCurrencyWalletStore.getState().data) || void 0 === mk ? void 0 : mk.balance) && void 0 !== kk ? kk : null,
              Qk = Vk();
            if (null === Gk || null === Qk) return null;
            return Gk < Qk ? "short" : "decline"
          }();
          (async function(kk, mk, Gk) {
            const Qk = uk(kk);
            return null === Qk ? null : await (0, wk.g)(mk, Gk, Qk.price, `inGameItem:${kk}`) ? Qk.price : null
          })(xk.e, ck("mapPick:confirmTitle", {
            map: hk
          }), (0, tk.jsx)(Ak, {
            name: hk,
            src: `/textures/games/${Gk}/${Hk}`
          })).then((kk => {
            (0, ak.h)({
              id: "map_vote.add_map_confirm",
              value: null !== kk ? "buy" : null !== dk && void 0 !== dk ? dk : "unknown"
            }), null !== kk && (Jk(!1), Zk(!0), mk.addMap(Qk, kk))
          }))
        }
      }
    }

    function Ak(kk) {
      let {
        name: mk,
        src: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Lk.F)();
      return (0, tk.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, tk.jsx)("img", {
          alt: "",
          src: Gk
        }), (0, tk.jsx)("div", {
          className: "MapAddConfirmName",
          children: mk
        }), (0, tk.jsx)("div", {
          className: "MapAddConfirmText",
          children: Qk("mapPick:confirmText")
        })]
      })
    }

    function yk(kk) {
      let {
        price: mk
      } = kk;
      return (0, tk.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, tk.jsx)(Ek.g, {}), mk]
      })
    }

    function Fk(kk) {
      let {
        adding: mk,
        price: Gk,
        onOpen: Qk
      } = kk;
      const {
        t: hk
      } = (0, Lk.F)();
      return (0, tk.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: mk,
        ...(0, ik.f)(Qk, "pointerup"),
        children: [(0, tk.jsx)(Jk.c, {
          name: "plus"
        }), hk(mk ? "mapPick:adding" : "mapPick:addMapShort"), !mk && (0, tk.jsx)(yk, {
          price: Gk
        })]
      })
    }

    function fk(kk) {
      let {
        maps: mk,
        imageDir: Gk,
        onPick: Qk,
        onBack: hk
      } = kk;
      const {
        t: ck
      } = (0, Lk.F)();
      return (0, tk.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, tk.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, tk.jsx)("span", {
            className: "MapVoteTitle",
            children: ck("mapPick:pickTitle")
          }), (0, tk.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, ik.f)(hk, "pointerup"),
            children: [(0, tk.jsx)(Jk.c, {
              name: "arrow-left"
            }), ck("mapPick:back")]
          })]
        }), (0, tk.jsx)("div", {
          className: "MapAddPickerMaps",
          children: mk.map((kk => {
            const [mk, hk, ck] = kk;
            return (0, tk.jsx)(rk, {
              name: hk,
              src: `/textures/games/${Gk}/${ck}`,
              onPick: () => {
                Qk(kk)
              }
            }, mk)
          }))
        })]
      })
    }

    function rk(kk) {
      let {
        name: mk,
        src: Gk,
        onPick: hk
      } = kk;
      const [ck, xk] = (0, Qk.useState)(!1);
      return (0, tk.jsxs)(nk.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, ik.f)(hk, "pointerup"),
        children: [(0, tk.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !ck && (0, tk.jsx)("img", {
            alt: "",
            src: Gk,
            onError: () => {
              xk(!0)
            }
          })
        }), (0, tk.jsx)("span", {
          className: "MapAddPickerMapName",
          children: mk
        })]
      })
    }

    function sk(kk) {
      var mk;
      let {
        addedBy: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Lk.F)(), hk = null === (mk = (0, Pk.l)("players").byId[Gk]) || void 0 === mk ? void 0 : mk.name, ck = hk ? Qk("mapPick:addedBy", {
        player: (0, Kk.f)(hk, Yk.gameBridge.latest("hiddenPlayerNames"))
      }) : Qk("mapPick:addedTag");
      return (0, tk.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, tk.jsx)(Jk.c, {
          name: "plus"
        }), (0, tk.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: ck
        })]
      })
    }
    var km = Gk(65441);
    const mm = "mapVoteStrip",
      Gm = 8;

    function Qm() {
      const kk = (0, pk.v)();
      return 1 === kk.length && kk[0] === mm && ((0, pk.y)(mm), !0)
    }

    function hm(kk) {
      var mk, Gk, hk, Mk, ek;
      let {
        maps: pk,
        myVoteWeight: Pk,
        votes: vk,
        imageDir: Sk,
        mutationLabel: uk,
        className: Dk,
        mapAdd: wk
      } = kk;
      const {
        t: Ek
      } = (0, Lk.F)(), Yk = Pk > 1, Kk = (0, Zk.e)(), bk = !Yk && Kk, [Bk, Ak] = (0, Qk.useState)(null), yk = (0, lk.k)(Ik.c, vk.getView()), {
        isTouchScreen: rk,
        loadingOverlayVisible: sk
      } = (0, Ck.o)(["isTouchScreen", "loadingOverlayVisible"]), Gm = (0, Rk.j)().length > 0, hm = (0, km.e)(Bk, rk), xm = function() {
        const kk = !1,
          [mk, Gk] = (0, Qk.useState)(!0 === Wk);
        return (0, Qk.useEffect)((() => {
          let kk = !0;
          return (0, Ok.o)(Tk.K, {
            maxAgeMs: Nk
          }).catch((() => null)).then((mk => {
            Wk = null !== mk && void 0 !== mk ? mk : Wk, kk && Gk(!0 === Wk)
          })), () => {
            kk = !1
          }
        }), [kk]), mk
      }(), Hm = zk(wk, vk, Sk, xm), Jm = Vk(), dm = xm && null !== Jm && (null !== Hm.maps || Hm.adding);
      ! function(kk) {
        const mk = (0, Qk.useRef)(!1);
        (0, Qk.useEffect)((() => {
          kk && !mk.current && (mk.current = !0, (0, ak.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [kk])
      }(dm && !Hm.adding && !yk.hidden && !sk && !Gm);
      const Zm = (0, gk.e)(),
        jm = !rk && !yk.hidden && !Gm && !Zm;
      (0, Uk.e)(!0, jm, mm, !0);
      const Mm = jm && !sk;
      (0, Qk.useEffect)((() => {
        if (!Mm) return;
        const kk = kk => {
          var mk;
          kk.isTrusted && "mouse" === kk.pointerType && kk.target === (null === (mk = (0, qk.Z)().gameRender()) || void 0 === mk ? void 0 : mk.canvas) && Qm() && vk.setHidden(!0)
        };
        return window.addEventListener("pointerdown", kk, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [Mm, vk]);
      const nm = bk && !sk;
      (0, Qk.useEffect)((() => {
        nm && (0, jk.d)()
      }), [nm]);
      const em = null !== (mk = null !== (Gk = yk.pending) && void 0 !== Gk ? Gk : null === (hk = pk.find((kk => kk[6]))) || void 0 === hk ? void 0 : hk[0]) && void 0 !== mk ? mk : null,
        Xm = null !== (Mk = null === (ek = pk.find((kk => kk[0] === em))) || void 0 === ek ? void 0 : ek[1]) && void 0 !== Mk ? Mk : null;
      return sk ? null : yk.hidden ? (0, tk.jsx)(Hk.g, {
        children: (0, tk.jsxs)(nk.c, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, ik.f)((() => {
            vk.setHidden(!1)
          }), "pointerup"),
          children: [(0, tk.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ek("clientGameLobby:mapVote")
          }), (0, tk.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Xm && void 0 !== Xm ? Xm : Ek("clientGameLobby:notVoted")
          }), !rk && (0, tk.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ek("clientGameLobby:voteInShop"), (0, tk.jsx)(Xk.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, tk.jsx)(Jk.c, {
            name: "angle-up"
          })]
        })
      }) : (0, tk.jsx)("div", {
        className: ck()("MapVoteOverlay", {
          Touch: rk
        }),
        style: null === hm ? void 0 : {
          top: hm.top,
          height: hm.bottom - hm.top
        },
        children: (0, tk.jsxs)(nk.c, {
          level: 3,
          surface: "hud",
          ref: Ak,
          className: ck()("MapVoteStrip", Dk, {
            Touch: rk
          }),
          children: [(0, tk.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, tk.jsx)("span", {
              className: "MapVoteTitle",
              children: Ek("clientGameLobby:voteTitle")
            }), (0, tk.jsx)("span", {
              className: "MapVoteHint",
              children: Ek("clientGameLobby:voteHint")
            }), bk && (0, tk.jsx)(dk.c, {
              title: Ek("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, jk.b)("voteStrip")
              }
            }), dm && (0, tk.jsx)(Fk, {
              adding: Hm.adding,
              price: Jm,
              onOpen: () => {
                Hm.adding || Hm.pressAdd()
              }
            }), (0, tk.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, ik.f)((() => {
                vk.setHidden(!0)
              }), "pointerup"),
              children: [Ek("clientGameLobby:hide"), (0, tk.jsx)(Jk.c, {
                name: "angle-down"
              })]
            })]
          }), Yk && (0, tk.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ek("hyperMapVote:yourVoteCounts")
          }), Hm.pickerOpen && null !== Hm.maps && (0, tk.jsx)(fk, {
            maps: Hm.maps,
            imageDir: Sk,
            onPick: Hm.buy,
            onBack: Hm.pressBack
          }), (0, tk.jsx)("div", {
            className: "MapVoteCards",
            hidden: Hm.pickerOpen,
            style: {
              "--map-cards": pk.length
            },
            children: pk.map(((kk, mk) => (0, tk.jsx)(cm, {
              map: kk,
              chance: (0, xk.q)(pk, mk),
              mine: em === kk[0],
              onVote: kk => {
                vk.vote(kk), Qm()
              },
              showHeads: !rk,
              imageDir: Sk,
              mutationLabel: uk(kk[3]),
              addShown: xm
            }, kk[0])))
          })]
        })
      })
    }

    function cm(kk) {
      let {
        map: mk,
        chance: Gk,
        mine: hk,
        onVote: xk,
        showHeads: Hk,
        imageDir: dk,
        mutationLabel: Zk,
        addShown: jk
      } = kk;
      const {
        t: ek
      } = (0, Lk.F)(), [Xk, Uk, gk, , lk, , , pk, qk, Ck] = mk, [Rk, Pk] = (0, Qk.useState)(!1);
      return (0, tk.jsxs)(nk.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: ck()("MapVoteCard", {
          Mine: hk
        }),
        "aria-pressed": hk,
        ...(0, ik.f)((() => {
          hk || xk(Xk)
        }), "pointerup"),
        children: [(0, tk.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== qk && (0, tk.jsx)(Mk.d, {
            game: {
              schematicId: qk
            }
          }), null === qk && !Rk && (0, tk.jsx)("img", {
            alt: "",
            src: `/textures/games/${dk}/${gk}`,
            onError: () => {
              Pk(!0)
            }
          }), lk && (0, tk.jsx)("span", {
            className: "MapVoteCardNew",
            children: ek("clientGameLobby:new")
          }), Ck && jk && (0, tk.jsx)(sk, {
            addedBy: Ck
          }), null !== Zk && (0, tk.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Zk
          }), !hk && (0, tk.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: ek("clientGameLobby:vote")
          }), hk && (0, tk.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, tk.jsx)(Jk.c, {
              name: "check"
            })
          })]
        }), (0, tk.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, tk.jsx)("span", {
            className: "MapVoteCardName",
            children: Uk
          }), (0, tk.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [pk.length, (0, tk.jsx)(Jk.c, {
              name: "user"
            })]
          })]
        }), (0, tk.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, tk.jsx)("i", {
            style: {
              width: `${Gk}%`
            }
          })
        }), (0, tk.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Hk && (0, tk.jsx)(xm, {
            voters: pk
          }), (0, tk.jsx)("span", {
            className: "MapVoteCardChance",
            children: ek("clientGameLobby:chance", {
              percent: Gk
            })
          })]
        })]
      })
    }

    function xm(kk) {
      let {
        voters: mk
      } = kk;
      const Gk = (0, Pk.l)("players");
      return (0, tk.jsx)("span", {
        className: "MapVoteCardHeads",
        children: mk.slice(0, Gm).map((kk => {
          var mk;
          const Qk = null === (mk = Gk.byId[kk]) || void 0 === mk ? void 0 : mk.cosmetics;
          return Qk && (0, tk.jsx)(ek.c, {
            cosmetics: Qk
          }, kk)
        }))
      })
    }
  },
  65441: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => gk
    });
    var Qk = Gk(68),
      hk = Gk(4408),
      ck = Gk(2770),
      xk = Gk(6400),
      Hk = Gk(1347),
      Jk = Gk(27);
    const dk = "lobbyStatusMoved",
      Zk = 4,
      jk = 1e3,
      Mk = [".LobbyStatus"],
      nk = [...Mk, ".ChatIconWrapper", ".ChatInputWrapper"],
      ek = [...nk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xk = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Uk = [...Xk, ".HotBarContainer.Touch .TouchInventoryKey"];

    function gk(kk, mk) {
      const [Gk, gk] = (0, Qk.useState)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const Gk = () => {
          const Gk = kk.getBoundingClientRect(),
            Qk = kk => [...document.querySelectorAll(kk.join(","))].flatMap((kk => {
              const mk = kk.getBoundingClientRect(),
                Qk = (mk.left + mk.right) / 2,
                hk = (0, ck.c)(kk) && !kk.closest(".HudPreviewStage");
              return mk.width > 0 && mk.height > 0 && Qk > Gk.left && Qk < Gk.right && hk ? [mk] : []
            })),
            hk = mk && matchMedia("(orientation: portrait)").matches,
            xk = mk && ((0, Hk.s)(window.innerWidth, window.innerHeight) || matchMedia(Hk.b).matches);
          let Jk = hk ? nk : Mk;
          xk && (Jk = ek);
          let dk = 0;
          for (const kk of Qk(Jk)) dk = Math.max(dk, kk.bottom);
          let jk = hk && !xk ? window.innerHeight / 2 : window.innerHeight;
          for (const kk of Qk(xk ? Xk : Uk)) jk = Math.min(jk, kk.top);
          const lk = {
            top: dk + Zk,
            bottom: Math.max(dk + Zk, jk - Zk)
          };
          gk((kk => (null === kk || void 0 === kk ? void 0 : kk.top) === lk.top && kk.bottom === lk.bottom ? kk : lk))
        };
        let Qk = 0;
        const lk = () => {
          cancelAnimationFrame(Qk), Qk = requestAnimationFrame(Gk)
        };
        Gk();
        const pk = setInterval(Gk, jk);
        window.addEventListener("resize", lk);
        const qk = [(0, Jk.n)(hk.d, lk), (0, Jk.n)(xk.e, lk), (0, Jk.n)(dk, lk)];
        return () => {
          clearInterval(pk), cancelAnimationFrame(Qk), window.removeEventListener("resize", lk);
          for (const kk of qk) kk()
        }
      }), [kk, mk]), Gk
    }
  },
  65396: (kk, mk, Gk) => {
    Gk.d(mk, {
      g: () => nk,
      b: () => Xk,
      e: () => ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1500),
      Hk = Gk(1913),
      Jk = Gk(6948),
      dk = Gk(7918),
      Zk = Gk(4287),
      jk = Gk(65400),
      Mk = Gk(1322);

    function nk(kk) {
      let {
        titleId: mk,
        title: Gk,
        meta: Qk,
        leading: dk,
        className: jk,
        children: nk,
        footer: ek
      } = kk;
      return (0, Mk.jsx)(Jk.b, {
        close: Zk.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Mk.jsxs)(xk.c, {
          as: "section",
          level: 3,
          surface: "page",
          className: hk()("MatchBoard", jk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": mk,
          children: [(0, Mk.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [dk, (0, Mk.jsxs)("h2", {
              id: mk,
              className: "SmallTextBold",
              children: [(0, Mk.jsx)(ck.c, {
                name: "list"
              }), Gk]
            }), (0, Mk.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Qk
            }), (0, Mk.jsx)(Hk.g, {
              className: "MatchBoardClose",
              onClick: Zk.r
            })]
          }), (0, Mk.jsx)("div", {
            className: "MatchBoardColumns",
            children: nk
          }), ek && (0, Mk.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ek
          })]
        })
      })
    }

    function ek(kk) {
      let {
        columns: mk,
        teamStyle: Gk,
        rows: Qk,
        getRowKey: ck,
        renderRow: Hk,
        className: Jk,
        card: Zk = !1
      } = kk;
      const jk = (0, Mk.jsx)(dk.c, {
        className: hk()("MatchBoardTable", {
          Team: void 0 !== Gk
        }),
        columns: mk,
        rows: Qk,
        getRowKey: ck,
        renderRow: Hk
      });
      return Zk ? (0, Mk.jsx)(xk.c, {
        level: 2,
        surface: "content",
        className: hk()("MatchBoardColumn", Jk),
        style: Gk,
        children: jk
      }) : (0, Mk.jsx)("div", {
        className: hk()("MatchBoardColumn", Jk),
        style: Gk,
        children: jk
      })
    }

    function Xk(kk) {
      let {
        playerId: mk,
        name: Gk,
        mine: Qk,
        dead: ck,
        values: xk,
        lead: Hk,
        note: Jk,
        style: dk
      } = kk;
      return (0, Mk.jsxs)("tr", {
        className: hk()({
          Mine: Qk,
          Dead: ck
        }),
        style: dk,
        children: [(0, Mk.jsx)("td", {
          children: (0, Mk.jsxs)("span", {
            className: "MatchBoardName",
            children: [Hk, (0, Mk.jsx)(jk.e, {
              playerId: mk
            }), (0, Mk.jsx)("span", {
              className: "MatchBoardNameText",
              children: Gk
            }), Jk && (0, Mk.jsx)("small", {
              className: "MatchBoardNote",
              children: Jk
            })]
          })
        }), xk.map(((kk, mk) => (0, Mk.jsx)("td", {
          children: kk
        }, mk)))]
      })
    }
  },
  65486: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1322);
    const Hk = 19,
      Jk = 2 * Math.PI * Hk;

    function dk(kk) {
      let {
        secondsLeft: mk,
        totalSeconds: Gk,
        done: Qk,
        className: dk
      } = kk;
      const Zk = Gk > 0 ? Math.min(1, mk / Gk) : 0;
      return (0, xk.jsxs)("div", {
        className: hk()("MatchCountdownRing", dk),
        children: [(0, xk.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, xk.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Hk
          }), (0, xk.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Hk,
            strokeDasharray: Jk,
            strokeDashoffset: Jk * (1 - (Qk ? 0 : Zk))
          })]
        }), (0, xk.jsxs)("b", {
          className: "FullyFancyText",
          children: [Qk && (0, xk.jsx)(ck.c, {
            name: "check"
          }), !Qk && mk]
        })]
      })
    }
  },
  65482: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk
    });
    var Qk = Gk(1807),
      hk = Gk(1500),
      ck = Gk(65486),
      xk = Gk(65400),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        killerId: mk,
        eyebrow: Gk,
        title: Jk,
        detail: dk,
        state: Zk
      } = kk;
      return (0, Hk.jsxs)(hk.c, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== mk && (0, Hk.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Hk.jsx)(xk.e, {
            playerId: mk
          })
        }), null === mk && (0, Hk.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Hk.jsx)(Qk.c, {
            name: "skull"
          })
        }), (0, Hk.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Gk && (0, Hk.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Gk
          }), (0, Hk.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Jk
          }), dk && (0, Hk.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: dk
          })]
        }), (0, Hk.jsx)(ck.c, {
          secondsLeft: Zk.secondsLeft,
          totalSeconds: Zk.totalSeconds,
          done: Zk.alive || Zk.secondsLeft <= 0
        })]
      })
    }
  },
  65400: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      f: () => Uk,
      h: () => Xk,
      l: () => nk,
      m: () => ek,
      o: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(2629),
      Hk = Gk(4191),
      Jk = Gk(1500),
      dk = Gk(1486),
      Zk = Gk(1322);

    function jk() {
      const kk = (0, xk.l)("hiddenPlayerNames");
      return (0, Qk.useCallback)((mk => "" === mk ? "" : (0, dk.f)(mk, kk)), [kk])
    }

    function Mk(kk) {
      var mk;
      let {
        playerId: Gk
      } = kk;
      const Qk = null === (mk = (0, xk.l)("players").byId[Gk]) || void 0 === mk ? void 0 : mk.cosmetics;
      return (0, Zk.jsx)(Hk.c, {
        cosmetics: null !== Qk && void 0 !== Qk ? Qk : {}
      })
    }

    function nk() {
      return (0, xk.j)("players", (kk => kk.localId))
    }

    function ek() {
      return (0, xk.j)("connectedGame", (kk => kk.replay))
    }

    function Xk(kk) {
      let {
        icon: mk,
        value: Gk,
        label: Qk,
        gold: hk = !1,
        surface: xk
      } = kk;
      return (0, Zk.jsxs)(Jk.c, {
        level: 2,
        surface: xk,
        className: "MatchStat",
        children: [(0, Zk.jsxs)("b", {
          className: ck()("FullyFancyText", {
            Gold: hk
          }),
          children: [mk, Gk]
        }), (0, Zk.jsx)("span", {
          className: "SmallTextBold",
          children: Qk
        })]
      })
    }

    function Uk(kk) {
      let {
        children: mk
      } = kk;
      return (0, Zk.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: mk
      })
    }
  },
  65478: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(4287);

    function ck(kk) {
      (0, Qk.useEffect)((() => {
        if (!kk) return;
        const mk = (0, hk.K)(hk.E);
        return () => {
          mk(), (0, hk.p)()
        }
      }), [kk])
    }
  },
  65473: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => xk
    });
    var Qk = Gk(68);
    const hk = 3e3;

    function ck(kk, mk) {
      return kk >= mk - hk
    }

    function xk(kk, mk) {
      var Gk;
      const hk = (0, Qk.useRef)(performance.now()),
        xk = (0, Qk.useRef)(mk);
      !mk && xk.current && (hk.current = performance.now()), xk.current = mk;
      const Hk = (0, Qk.useRef)(null);
      return kk && ck(kk.at, hk.current) && (Hk.current = {
        diedAt: hk.current,
        wire: kk.wire
      }), (null === (Gk = Hk.current) || void 0 === Gk ? void 0 : Gk.diedAt) === hk.current ? Hk.current.wire : null
    }
  },
  65455: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(65433);
    const hk = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function ck(kk, mk) {
      (0, Qk.b)(null === mk ? null : kk, mk, hk)
    }
  },
  65433: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(13034),
      ck = Gk(27),
      xk = Gk(2300);

    function Hk(kk, mk, Gk, Hk) {
      const Jk = (0, Qk.useRef)(Hk);
      Jk.current = Hk, (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const {
          offsetVar: mk,
          gapRem: Qk,
          find: Hk,
          watch: dk
        } = Gk, Zk = kk => {
          const Gk = null === kk ? "" : `${kk}px`;
          document.body.style.getPropertyValue(mk) !== Gk && (document.body.style.setProperty(mk, Gk), ck.l.Ij(hk.f))
        }, jk = new ResizeObserver((() => {
          nk()
        }));
        jk.observe(kk);
        let Mk = [];
        const nk = () => {
          var mk;
          (() => {
            const kk = [hk.l, ...void 0 === dk ? [] : [dk]].map((kk => document.querySelector(kk))).filter((kk => null !== kk));
            Mk = (0, hk.E)(jk, Mk, kk)
          })();
          const Gk = kk.getBoundingClientRect(),
            ck = Hk(Gk);
          if (null === (mk = Jk.current) || void 0 === mk || mk.call(Jk, ck ? {
              part: ck,
              rect: Gk
            } : null), !ck) return void Zk(null);
          const nk = Qk * (0, xk.getRemInPx)(),
            ek = ck.getBoundingClientRect().top - parseFloat(getComputedStyle(ck).marginTop);
          Zk(Math.max(Math.ceil(nk), Math.ceil(Gk.bottom + hk.t - ek)))
        };
        nk(), window.addEventListener("resize", nk);
        const ek = setInterval(nk, hk.e);
        return () => {
          var kk;
          clearInterval(ek), jk.disconnect(), window.removeEventListener("resize", nk), Zk(null), null === (kk = Jk.current) || void 0 === kk || kk.call(Jk, null)
        }
      }), [kk, mk, Gk])
    }
  },
  65466: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(68);

    function hk(kk) {
      const [mk, Gk] = (0, Qk.useReducer)((kk => kk + 1), 0);
      (0, Qk.useEffect)((() => {
        const mk = kk - performance.now();
        if (0 === kk || mk <= 0) return;
        const Qk = window.setTimeout(Gk, Math.ceil(mk));
        return () => {
          window.clearTimeout(Qk)
        }
      }), [kk, mk])
    }
  },
  65431: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(13034),
      hk = Gk(65433);
    const ck = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: kk => {
        const mk = document.querySelector(Qk.o);
        return mk && (0, Qk.I)(mk, kk) ? mk : null
      },
      watch: Qk.o
    };

    function xk(kk, mk, Gk) {
      (0, hk.b)(kk, mk, ck, Gk && (kk => {
        Gk(null !== kk && (0, Qk.K)(kk.part, kk.rect))
      }))
    }
  },
  65389: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => ck,
      j: () => xk,
      n: () => Qk,
      q: () => hk
    });
    const Qk = "lobbyMapVote";

    function hk(kk, mk) {
      const Gk = kk.reduce(((kk, mk) => kk + mk[5]), 0);
      return 0 === Gk ? 0 === kk.length ? 0 : Math.round(100 / kk.length) : Math.round(kk[mk][5] / Gk * 100)
    }
    const ck = "lobbyMapAdd",
      xk = "lobbyMapAddShown",
      Hk = "addMapToVote"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);