export const id = 30;
export const ids = [30];
export const modules = {
  42128: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => vk,
      i: () => ik,
      m: () => Ik,
      n: () => Pk,
      q: () => Lk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(5009),
      Hk = Gk(439),
      Jk = Gk(4249),
      dk = Gk(6438),
      Zk = Gk(27),
      jk = Gk(2600),
      Mk = Gk(39),
      nk = Gk(2629),
      ek = Gk(19),
      Xk = Gk(2556),
      Uk = Gk(1830),
      gk = Gk(12936),
      lk = Gk(2571),
      pk = Gk(1424),
      qk = Gk(42135),
      Ck = Gk(1322);
    const Rk = 7e3;

    function Pk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: mk
      } = (0, ek.o)(["loadingOverlayVisible", "menuStack"]), Gk = (0, dk.f)();
      return kk || mk.length > 0 || Gk
    }

    function Lk(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk;
      const ck = (0, Qk.useRef)({
        card: kk,
        ms: 0
      });
      (0, Qk.useEffect)((() => {
        if (mk || null === kk) return;
        ck.current.card !== kk && (ck.current = {
          card: kk,
          ms: 0
        });
        const Gk = ck.current,
          Qk = performance.now(),
          xk = setTimeout((() => {
            hk.current()
          }), Rk - Gk.ms);
        return () => {
          clearTimeout(xk), Gk.ms += performance.now() - Qk
        }
      }), [mk, kk])
    }
    const ik = (0, Qk.memo)((function() {
      const {
        isTouchScreen: kk
      } = (0, ek.o)(["isTouchScreen"]), mk = (0, Uk.s)();
      (0, xk.d)();
      const Gk = (0, Jk.n)("showBasicMovementControls"),
        [hk, dk] = (0, Qk.useState)("movement"),
        jk = "movement" === hk,
        nk = mk && !1 !== Gk;
      (0, Qk.useEffect)((() => {
        "padActions" !== hk || nk || dk("done")
      }), [hk, nk]);
      const Xk = Pk();
      Lk("done" === hk ? null : hk, Xk, (() => {
        dk("movement" === hk && (0, Uk.j)() ? "padActions" : "done")
      }));
      const gk = Mk.j.getItem(Hk.fc) > 2,
        lk = (!kk || mk) && jk && !1 !== Gk,
        pk = "padActions" === hk && nk,
        Rk = (0, Qk.useRef)(null);
      (0, qk.g)(!gk && !Xk && lk, Rk), (0, qk.g)(!gk && !Xk && pk);
      const ik = !gk && lk;
      return (0, Qk.useEffect)((() => {
        ik && !Xk && Zk.l.Ij("controlsTutorialShown", "movement")
      }), [ik, Xk]), gk ? (0, Ck.jsx)(Sk, {
        showingMovementControls: !1
      }) : (0, Ck.jsxs)(Ck.Fragment, {
        children: [lk ? (0, Ck.jsxs)("div", {
          ref: Rk,
          className: ck()("ControlsTutorialDiv", {
            Covered: Xk
          }),
          children: [(0, Ck.jsx)(Ik, {}), (0, Ck.jsx)(vk, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Ck.jsx)(vk, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pk && (0, Ck.jsx)(Tk, {
          covered: Xk
        }), (0, Ck.jsx)(Sk, {
          showingMovementControls: "done" !== hk
        })]
      })
    }));

    function Ik() {
      const kk = (0, Uk.s)();
      return (0, Ck.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ck.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), kk && (0, Ck.jsx)(Xk.c, {
          noaAction: "forward"
        }), !kk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Ck.jsx)(Xk.c, {
              noaAction: "forward"
            })
          }), (0, Ck.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Ck.jsx)(Xk.c, {
              noaAction: "left"
            }), (0, Ck.jsx)(Xk.c, {
              noaAction: "backward"
            }), (0, Ck.jsx)(Xk.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Tk(kk) {
      let {
        covered: mk
      } = kk;
      const {
        t: Gk
      } = (0, pk.F)(), Qk = (0, Jk.n)("useInventory");
      return (0, Ck.jsxs)("div", {
        className: ck()("ControlsTutorialDiv", {
          Covered: mk
        }),
        children: [(0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Qk && (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function vk(kk) {
      let {
        header: mk,
        noaAction: Gk
      } = kk;
      return (0, Ck.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ck.jsx)("div", {
          className: "KeyHeader",
          children: mk
        }), (0, Ck.jsx)(Xk.c, {
          noaAction: Gk
        })]
      })
    }

    function Sk(kk) {
      let {
        showingMovementControls: mk
      } = kk;
      const {
        isTouchScreen: Gk
      } = (0, ek.o)(["isTouchScreen"]), hk = (0, Uk.s)(), ck = (0, lk.d)("OpenShop"), [xk, Hk] = (0, Qk.useState)(!1), dk = `SeenShopControls|${(0,nk.j)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Xk = () => (!(0, Uk.j)() || null !== (0, gk.d)("OpenShop")) && !Mk.j.getItem(dk) && jk.c.get("shopInfo") && !mk, pk = () => (Hk(!0), Mk.j.setItem(dk, !0), (0, Uk.j)() || Zk.l.Ij("showShopTouchTutorial"), setTimeout((() => {
        Hk(!1)
      }), 7e3));
      (0, Qk.useEffect)((() => {
        let kk;
        const mk = Zk.l.subscribe("showShopTutorial", (() => {
          Xk() && (kk = pk())
        }));
        return () => {
          clearTimeout(kk), Zk.l.unsubscribe(mk)
        }
      }), [mk]);
      const qk = (0, Qk.useRef)();
      return (0, Jk.k)("currencyAmounts", (kk => {
        if (Xk()) {
          let Gk = !1;
          const Qk = jk.c.get("shopInfo");
          for (const hk in Qk) {
            for (const ck in Qk[hk].items) {
              var mk;
              const xk = Qk[hk].items[ck];
              if (void 0 !== xk.currency && kk[xk.currency] && xk.cost <= kk[xk.currency].amount && (null === (mk = xk.hidden) || void 0 === mk || !mk)) {
                Gk = !0;
                break
              }
            }
            if (Gk) break
          }
          Gk && (qk.current = pk())
        }
      })), (0, Qk.useEffect)((() => () => {
        clearTimeout(qk.current)
      }), [mk]), !xk || hk && !ck ? null : (0, Ck.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Gk && !hk ? null : (0, Ck.jsx)(vk, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42340: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Xk,
      f: () => ek,
      h: () => pk,
      l: () => gk,
      p: () => lk,
      q: () => Uk,
      t: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(42333),
      Hk = Gk(27),
      Jk = Gk(4216),
      dk = Gk(1508),
      Zk = Gk(6400),
      jk = Gk(42343),
      Mk = Gk(1322);

    function nk(kk, mk) {
      const Gk = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => (xk.m.set(kk, Gk.current, mk), () => {
        xk.m.set(kk, null)
      })), [kk, mk]), Gk
    }
    const ek = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      Xk = (0, Qk.forwardRef)((function(kk, mk) {
        let {
          slot: Gk,
          canvasZone: hk = !1,
          lit: xk = !1,
          label: Jk,
          className: dk,
          children: jk,
          ...nk
        } = kk;
        return (0, Qk.useEffect)((() => (Hk.l.Ij(Zk.e), Zk.p)), []), (0, Mk.jsx)("div", {
          ref: mk,
          className: ck()("TouchKeyHit", `TouchSlot${Gk}`, dk, {
            CanvasZone: hk
          }),
          ...nk,
          children: (0, Mk.jsxs)("div", {
            className: ck()("TouchKey", {
              Lit: xk,
              Labelled: void 0 !== Jk
            }),
            children: [jk, void 0 !== Jk && (0, Mk.jsx)("span", {
              className: "TouchKeyLabel",
              children: Jk
            })]
          })
        })
      }));

    function Uk(kk, mk) {
      (0, Qk.useEffect)((() => () => {
        mk.current && (mk.current = !1, (0, Jk.m)(kk, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function gk(kk) {
      const mk = mk => Gk => {
        (0, dk.i)(Gk.currentTarget, mk), kk(mk, Gk.nativeEvent)
      };
      return {
        onPointerDown: mk(!0),
        onPointerUp: mk(!1),
        onPointerCancel: mk(!1)
      }
    }

    function lk(kk, mk) {
      const Gk = (0, Qk.useRef)(!1);
      Uk(kk, Gk);
      const hk = (0, Qk.useRef)(null),
        ck = (mk, Qk) => {
          mk && Gk.current && (0, Jk.m)(kk, !1, Qk), Gk.current = mk, (0, Jk.m)(kk, mk, Qk)
        },
        xk = () => {
          Gk.current && (hk.current && (0, dk.i)(hk.current, !1), ck(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Qk.useEffect)((() => {
        mk || xk()
      }), [mk]);
      const Hk = (0, jk.d)(xk, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: hk,
        handlers: {
          ...Hk,
          ...gk(ck)
        }
      }
    }

    function pk(kk, mk) {
      return kk.filter((kk => null !== kk)).slice(0, mk.length).map(((kk, Gk) => {
        const hk = mk[Gk];
        return (0, Mk.jsx)(Qk.Fragment, {
          children: kk.render(hk)
        }, `${kk.id}:${hk}`)
      }))
    }
  },
  42135: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => Hk,
      k: () => dk
    });
    var Qk = Gk(68);
    const hk = new Set,
      ck = new Set;

    function xk() {
      for (const kk of ck) kk()
    }

    function Hk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Qk.useEffect)((() => kk ? function() {
        const kk = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return hk.add(kk), xk(), () => {
          hk.delete(kk) && xk()
        }
      }(mk) : void 0), [kk, mk]), (0, Qk.useEffect)((() => {
        kk && xk()
      }), [kk, Gk])
    }

    function Jk() {
      const kk = [];
      for (const {
          element: Gk
        }
        of hk) {
        var mk;
        if (null === Gk) return {
          anywhere: !0,
          boxes: []
        };
        const Qk = null === (mk = Gk.current) || void 0 === mk ? void 0 : mk.getBoundingClientRect();
        Qk && Qk.width > 0 && kk.push(Qk)
      }
      return {
        anywhere: !1,
        boxes: kk
      }
    }

    function dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  42343: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(68);
    const hk = new Set;

    function ck(kk) {
      const mk = new Set(Array.from(kk.touches, (kk => kk.identifier)));
      for (const Gk of hk) {
        for (const kk of Gk.ids) mk.has(kk) || Gk.ids.delete(kk);
        if (0 === Gk.ids.size) {
          hk.delete(Gk);
          Gk.pressesOnPointerDown && "touchstart" === kk.type && Array.from(kk.changedTouches).some((kk => kk.target instanceof Node && Gk.element.contains(kk.target))) || Gk.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Hk of ["touchstart", "touchmove"]) window.addEventListener(Hk, ck, {
        capture: !0,
        passive: !0
      });

    function xk(kk) {
      let {
        pressesOnPointerDown: mk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = (0, Qk.useRef)(kk);
      Gk.current = kk;
      const ck = (0, Qk.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: mk,
        release: () => {
          Gk.current()
        }
      });
      (0, Qk.useEffect)((() => {
        const kk = ck.current;
        return () => {
          hk.delete(kk), kk.ids.clear()
        }
      }), []);
      const xk = kk => {
        const mk = ck.current;
        for (const Gk of Array.from(kk.changedTouches)) mk.ids.delete(Gk.identifier);
        0 === mk.ids.size && hk.delete(mk)
      };
      return {
        onTouchStart: kk => {
          const mk = ck.current;
          mk.element = kk.currentTarget;
          for (const Gk of Array.from(kk.changedTouches)) Gk.target instanceof Node && kk.currentTarget.contains(Gk.target) && mk.ids.add(Gk.identifier);
          mk.ids.size > 0 && hk.add(mk)
        },
        onTouchEnd: xk,
        onTouchCancel: xk
      }
    }
  },
  12936: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Jk,
      k: () => Hk
    });
    Gk(27);
    var Qk = Gk(2573),
      hk = Gk(1849),
      ck = Gk(1830);
    const xk = kk => {
        var mk, Gk;
        return (0, ck.j)() && null !== (mk = null === (Gk = (0, hk.f)()) || void 0 === Gk ? void 0 : Gk.getGlyphForNoaAction(kk)) && void 0 !== mk ? mk : null
      },
      Hk = "controllerGlyph:",
      Jk = kk => kk.startsWith(Hk);
    ck.b, Qk.i, Qk.e
  },
  65970: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => rG
    });
    const Qk = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var hk = Gk(68),
      ck = Gk(4287),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(19),
      dk = Gk(1830),
      Zk = Gk(39),
      jk = Gk(1424),
      Mk = Gk(42128),
      nk = Gk(1905),
      ek = Gk(27);
    var Xk = Gk(65974),
      Uk = Gk(65982);
    const gk = 2 * Math.PI * 17;

    function lk(kk, mk, Gk) {
      const {
        santaMarketMinX: Qk,
        santaMarketMinZ: hk,
        santaMarketSize: ck
      } = kk;
      return (0, Uk.d)(mk, Gk, {
        mapMinX: Qk,
        mapMaxX: Qk + ck,
        mapMinZ: hk,
        mapMaxZ: hk + ck
      })
    }

    function pk(kk) {
      const mk = 100 / 3;
      return [kk % 3 * mk, Math.floor(kk / 3) * mk]
    }

    function qk(kk, mk, Gk) {
      return function(kk, mk, Gk, Qk, hk) {
        const ck = Gk / 3,
          xk = kk => Math.min(2, Math.max(0, Math.floor(kk / ck)));
        return 3 * xk(hk - mk) + 2 - xk(Qk - kk)
      }(kk.santaMarketMinX, kk.santaMarketMinZ, kk.santaMarketSize, mk, Gk)
    }
    const Ck = "secretSantaDistrictEntered",
      Rk = "data-here";
    class Pk {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(kk, mk, Gk, Qk, hk) {
        const ck = performance.now(),
          xk = 100 / kk.santaMarketSize,
          Hk = 4 + .008 * Math.min(1e3, ck - this.lastAt),
          Jk = Math.hypot(mk - this.lastLeft, Gk - this.lastTop) > Hk * xk;
        this.lastLeft = mk, this.lastTop = Gk, this.lastAt = ck;
        const dk = Jk ? -1 : this.here,
          Zk = function(kk, mk, Gk, Qk, hk) {
            if (kk >= 0) {
              const mk = 100 / 3,
                [ck, xk] = pk(kk);
              if (Gk >= ck - hk && Gk <= ck + mk + hk && Qk >= xk - hk && Qk <= xk + mk + hk) return kk
            }
            return mk
          }(dk, Qk, mk, Gk, 1.5 * xk);
        if (Zk !== this.here) {
          var jk, Mk, nk;
          this.here = Zk;
          const mk = kk.santaMarketDistricts[Zk];
          dk >= 0 && ck - (null !== (jk = this.bannerAt[Zk]) && void 0 !== jk ? jk : -1 / 0) >= 8e3 ? (this.bannerAt[Zk] = ck, this.bannerSeq++, this.setBanner({
            key: mk,
            seq: this.bannerSeq,
            at: ck
          })) : (null !== (Mk = null === (nk = this.getBanner()) || void 0 === nk ? void 0 : nk.key) && void 0 !== Mk ? Mk : mk) !== mk && this.setBanner(null)
        }
        var ek, Xk;
        this.here !== this.drawnHere && (null === (ek = this.drawnCell) || void 0 === ek || ek.removeAttribute(Rk), this.drawnCell = hk.querySelector(`[data-district="${this.here}"]`), null === (Xk = this.drawnCell) || void 0 === Xk || Xk.setAttribute(Rk, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(kk) {
        null === kk && null === this.banner || (this.banner = kk, ek.l.Ij(Ck, kk))
      }
    }

    function Lk(kk, mk) {
      if (!kk || "none" === kk.santaHintState || null === kk.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === kk.santaHintState) return {
        kind: "lost"
      };
      var Gk;
      if (null !== kk.santaHintScarf) return {
        kind: "look",
        scarf: kk.santaHintScarf,
        hat: null !== (Gk = kk.santaHintHat) && void 0 !== Gk ? Gk : null
      };
      const Qk = null === mk || void 0 === mk ? void 0 : mk.santaMarketDistricts[kk.santaHintDistrict];
      return Qk ? {
        kind: "district",
        district: Qk
      } : {
        kind: "hunting"
      }
    }
    const ik = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      Ik = ["blend", "clues", "bells", "tree", "coal"],
      Tk = "secretSantaGiftedTipNext";
    const vk = "secretSantaTipChanged";
    class Sk {
      constructor() {
        this.shown = null, this.count = 0, this.fh = null, this.hideTimer = null
      }
      fj(kk) {
        this.clearTimers(), this.fh = setTimeout((() => {
          var mk;
          this.fh = null;
          const {
            tip: Gk,
            next: Qk
          } = function(kk, mk) {
            if ("caught" === kk || "coaled" === kk) return {
              tip: kk,
              next: mk
            };
            const Gk = mk % Ik.length;
            return {
              tip: Ik[Gk],
              next: Gk + 1
            }
          }(kk, null !== (mk = Zk.j.getItem(Tk)) && void 0 !== mk ? mk : 0);
          "gifted" === kk && Zk.j.setItem(Tk, Qk), this.showNow({
            tip: Gk,
            id: ++this.count
          })
        }), 700)
      }
      show(kk) {
        this.clearTimers(), this.showNow({
          tip: kk,
          id: ++this.count
        })
      }
      showNaughty(kk, mk) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Lk(kk, mk)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(kk) {
        this.set(kk), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(kk) {
        kk !== this.shown && (this.shown = kk, ek.l.Ij(vk, kk))
      }
      clearTimers() {
        this.fh && (clearTimeout(this.fh), this.fh = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class uk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = kk, this.minSpanMs = mk, this.element = null, this.animation = null
      }
      bind(kk, mk, Gk) {
        this.element = kk, this.run(mk, Gk)
      }
      run(kk) {
        var mk;
        let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (mk = this.animation) || void 0 === mk || mk.cancel(), this.animation = null, !this.element || null === kk) return;
        const Qk = Math.max(1, Gk, this.minSpanMs),
          hk = Qk - Gk,
          ck = kk => Math.max(0, Math.min(1, kk / Qk));
        this.animation = this.element.animate([this.at(ck(Math.max(0, kk) + hk)), this.at(ck(hk))], {
          duration: Math.max(1, kk),
          fill: "forwards"
        })
      }
    }

    function Dk() {
      return new uk((kk => ({
        opacity: .5 + .5 * kk
      })), 5e3)
    }
    class ak {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(kk, mk, Gk) {
        var Qk, hk;
        this.forgetOldRoundTrips(kk);
        const ck = kk - this.lastPressAt;
        if (this.lastPressAt = kk, ck < this.quietMs() || this.awaitingTimedOut(kk) || "idle" !== this.state || Gk || kk < this.cooldownUntil || null === mk) return 0;
        const xk = Math.max(0, mk.awaySpeed) * ((null !== (Qk = this.averageRoundTrip) && void 0 !== Qk ? Qk : 300) / 1e3);
        return mk.distance + xk > 5 ? 0 : (this.state = "predicted", this.predictedAt = kk, 500 + (null !== (hk = this.averageRoundTrip) && void 0 !== hk ? hk : 0))
      }
      fj(kk, mk, Gk) {
        const Qk = mk > 0 || !Gk,
          hk = "predicted" === this.state;
        return Gk && (this.cooldownUntil = kk + 1e3), Qk && hk ? this.learnRoundTrip(kk, kk - this.predictedAt) : Qk && this.awaitingTimedOut(kk) && (this.timedOutPressAt = null), mk > 0 ? (this.state = "confirmed", hk ? null : {
          kind: "start",
          ms: mk
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Gk
        })
      }
      expired(kk) {
        var mk;
        return !("predicted" !== this.state || kk - this.predictedAt < 1200 + (null !== (mk = this.averageRoundTrip) && void 0 !== mk ? mk : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(kk, kk - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var kk;
        const mk = this.recentRoundTrips.reduce(((kk, mk) => {
          let {
            ms: Gk
          } = mk;
          return Math.max(kk, Gk)
        }), null !== (kk = this.averageRoundTrip) && void 0 !== kk ? kk : 0);
        return Math.max(300, mk > 0 ? 1.5 * mk + 300 : 1e3)
      }
      awaitingTimedOut(kk) {
        return null !== this.timedOutPressAt && kk - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(kk) {
        for (; this.recentRoundTrips.length > 0 && kk - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(kk, mk) {
        const Gk = Math.min(2e3, Math.max(0, mk));
        this.averageRoundTrip = null === this.averageRoundTrip ? Gk : this.averageRoundTrip + .3 * (Gk - this.averageRoundTrip), this.recentRoundTrips.push({
          at: kk,
          ms: Gk
        })
      }
    }
    const wk = "secretSantaHudChanged",
      Ek = "SecretSantaHudShown",
      Yk = "SecretSantaMatchOrFinish",
      Ok = "SecretSantaNaughtyLock",
      Kk = ["Wrapping", "Naughty", "Cancelled"],
      bk = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class tk {
      constructor(kk) {
        this.onWrapStart = kk, this.view = bk, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new uk((kk => ({
          strokeDashoffset: 1 - kk
        }))), this.targetGlow = Dk(), this.circleFade = Dk(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new ak, this.district = new Pk, this.tips = new Sk, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = kk => {
          this.map = kk, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = kk => {
          this.arrow = kk, this.drawnArrow = ""
        }, this.bindCountdown = kk => {
          this.countdown.bind(kk, this.hintMsLeft())
        }, this.bindTargetGlow = kk => {
          this.targetGlow.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = kk => {
          this.circleFade.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = kk => {
          var mk;
          this.stopRing(), this.ring = kk, this.ringFill = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SecretSantaRingFill")) && void 0 !== mk ? mk : null;
          const Gk = this.view.naughtyEndsAt - performance.now();
          kk && Gk > 0 && this.runRing("Naughty", Gk)
        }, this.bindFlash = kk => {
          var mk;
          null === (mk = this.flashAnimation) || void 0 === mk || mk.cancel(), this.flashAnimation = null, this.flash = kk
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(kk) {
        this.district.reset(), this.tips.clear(), this.Ij({
          ...this.view,
          market: kk,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(kk) {
        kk !== this.view.bells && this.Ij({
          ...this.view,
          bells: kk
        })
      }
      receiveHint(kk) {
        const mk = this.view.hint,
          Gk = Bk(this.view.nextHintAt, performance.now() + kk.santaHintNextInMs, 1e3),
          Qk = Gk > this.view.nextHintAt,
          hk = !mk || mk.santaHintContract !== kk.santaHintContract || mk.santaHintDistrict !== kk.santaHintDistrict || mk.santaHintCircleX !== kk.santaHintCircleX || mk.santaHintCircleZ !== kk.santaHintCircleZ,
          ck = "hunting" === kk.santaHintState && (Qk || hk) ? this.view.pulse + 1 : this.view.pulse;
        ck !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ij({
          ...this.view,
          hint: kk,
          nextHintAt: Gk,
          pulse: ck
        }), this.restartCountdown()
      }
      receiveStatus(kk) {
        var mk, Gk;
        const Qk = performance.now(),
          hk = Bk(this.view.endsAt, Qk + kk.santaStatusMsLeft),
          ck = kk.santaStatusNaughtyMs > 0 ? Bk(this.view.naughtyEndsAt, Qk + kk.santaStatusNaughtyMs) : 0,
          xk = 0 !== ck && 0 === this.view.naughtyEndsAt,
          Hk = null !== (mk = kk.santaStatusTreeLitInMs) && void 0 !== mk ? mk : null,
          Jk = null === Hk ? 0 : Bk(this.view.treeLitAt, Qk + Hk),
          dk = !0 === kk.santaStatusRush,
          Zk = dk && 0 === this.view.rushBannerAt ? Qk : this.view.rushBannerAt;
        this.Ij({
          ...this.view,
          status: kk,
          endsAt: hk,
          naughtyEndsAt: ck,
          treeLitAt: Jk,
          rush: dk,
          rushBannerAt: Zk,
          shown: kk.santaStatusMsLeft > 0
        }), this.scheduleEnd(hk - Qk), xk ? (this.runRing("Naughty", kk.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === ck && null !== (Gk = this.ring) && void 0 !== Gk && Gk.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(kk, mk) {
        if (!this.view.shown) return;
        const Gk = this.wrap.press(kk, mk, this.view.naughtyEndsAt > kk);
        Gk > 0 && this.startWrapRing(Math.max(1, Gk - (performance.now() - kk)))
      }
      receiveWrap(kk, mk) {
        const Gk = this.wrap.fj(performance.now(), kk, mk);
        "start" === (null === Gk || void 0 === Gk ? void 0 : Gk.kind) ? this.startWrapRing(Gk.ms): "end" === (null === Gk || void 0 === Gk ? void 0 : Gk.kind) && this.endWrapRing(Gk.done)
      }
      snowBlink() {
        var kk, mk, Gk;
        null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel();
        this.flashAnimation = null !== (mk = null === (Gk = this.flash) || void 0 === Gk ? void 0 : Gk.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== mk ? mk : null
      }
      frame(kk, mk) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Gk,
          hint: Qk
        } = this.view;
        if (!this.view.shown || !Gk || !mk || !this.arrow || !this.map) return;
        const [hk, ck] = lk(Gk, mk[0], mk[2]), xk = Math.min(100, Math.max(0, hk)), Hk = Math.min(100, Math.max(0, ck)), Jk = Math.min(95, Math.max(5, xk)), dk = Math.min(95, Math.max(5, Hk)), Zk = Math.round(180 * function(kk) {
          return kk - Xk.g
        }(kk) / Math.PI), jk = `${Jk.toFixed(1)}% ${dk.toFixed(1)}% ${Zk}`;
        jk !== this.drawnArrow && (this.drawnArrow = jk, this.arrow.style.left = `${Jk.toFixed(1)}%`, this.arrow.style.top = `${dk.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Zk}deg)`), this.district.update(Gk, xk, Hk, qk(Gk, mk[0], mk[2]), this.map);
        const Mk = "hunting" === (null === Qk || void 0 === Qk ? void 0 : Qk.santaHintState) ? Qk : null,
          nk = null !== Mk && function(kk, mk) {
            let [Gk, , Qk] = mk;
            const {
              santaHintCircleX: hk,
              santaHintCircleZ: ck,
              santaHintCircleR: xk
            } = kk;
            return null !== hk && null !== ck && xk > 0 && Math.hypot(Gk - hk, Qk - ck) <= xk
          }(Mk, mk);
        nk !== this.drawnInCircle && (this.drawnInCircle = nk, this.map.toggleAttribute("data-in-circle", nk))
      }
      dispose() {
        var kk;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Yk), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Ek, Ok), this.view = bk
      }
      Ij(kk) {
        this.view = kk, document.body.classList.toggle(Ek, kk.shown), document.body.classList.toggle(Ok, kk.shown && 0 !== kk.naughtyEndsAt), kk.shown && (this.clearFinishEnd(), document.body.classList.add(Yk)), ek.l.Ij(wk, kk, !0)
      }
      scheduleEnd(kk) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Ij({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Yk)
          }), 13e3)
        }), kk)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var kk;
        return "hunting" === (null === (kk = this.view.hint) || void 0 === kk ? void 0 : kk.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const kk = this.hintMsLeft();
        this.countdown.run(kk), this.targetGlow.run(kk, this.targetFadeMs()), this.circleFade.run(kk, this.targetFadeMs())
      }
      runRing(kk, mk) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(kk);
        const [Gk, Qk] = "Wrapping" === kk ? [gk, 0] : [0, gk], hk = [{
          strokeDashoffset: Gk
        }, {
          strokeDashoffset: Qk
        }], ck = this.ringFill.animate(hk, {
          duration: mk,
          fill: "forwards"
        });
        this.ringAnimation = ck, "Naughty" === kk && (ck.onfinish = () => {
          this.ringAnimation === ck && this.stopRing()
        })
      }
      startWrapRing(kk) {
        this.runRing("Wrapping", kk), this.onWrapStart()
      }
      endWrapRing(kk) {
        const mk = this.ring;
        if (null === mk || void 0 === mk || !mk.classList.contains("Wrapping")) return;
        var Gk, Qk;
        kk ? null === (Gk = this.ringAnimation) || void 0 === Gk || Gk.finish() : null === (Qk = this.ringAnimation) || void 0 === Qk || Qk.pause();
        mk.classList.toggle("Cancelled", !kk);
        const hk = mk.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: kk ? 1.6 : .8
        }], {
          duration: kk ? 350 : 300,
          easing: kk ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = hk, hk.onfinish = () => {
          this.ringEndAnimation === hk && this.stopRing()
        }
      }
      stopRing() {
        var kk, mk, Gk;
        null === (kk = this.ringAnimation) || void 0 === kk || kk.cancel(), null === (mk = this.ringEndAnimation) || void 0 === mk || mk.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Gk = this.ring) || void 0 === Gk || Gk.classList.remove(...Kk)
      }
    }

    function Bk(kk, mk) {
      return 0 === kk || mk - kk > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? mk : Math.min(kk, mk)
    }
    var Nk = Gk(1322);
    const Wk = "secretSantaControlsShown",
      Vk = (0, hk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const {
          isTouchScreen: Gk
        } = (0, Jk.o)(["isTouchScreen"]), Qk = (0, dk.s)(), {
          t: ck
        } = (0, jk.F)(), xk = (0, nk.k)(wk, mk.getView()).shown, ek = (0, Mk.n)(), [Xk] = (0, hk.useState)((() => {
          var kk;
          return null !== (kk = Zk.j.getItem(Wk)) && void 0 !== kk ? kk : 0
        })), [Uk, gk] = (0, hk.useState)(Xk >= 2), [lk, pk] = (0, hk.useState)(!1), qk = (0, hk.useRef)(!1), Ck = Gk && !Qk, Rk = !Uk && lk && xk && !Ck;
        return (0, hk.useEffect)((() => {
          if (!xk || lk || Uk) return;
          const kk = setTimeout((() => {
            pk(!0)
          }), 16500);
          return () => {
            clearTimeout(kk)
          }
        }), [xk, lk, Uk]), (0, hk.useEffect)((() => {
          !Rk || ek || qk.current || (qk.current = !0, Zk.j.setItem(Wk, Xk + 1))
        }), [Rk, ek, Xk]), (0, hk.useEffect)((() => {
          !Uk && lk && xk && Ck && (mk.tips.show("give"), Zk.j.setItem(Wk, Xk + 1), gk(!0))
        }), [Uk, lk, xk, Ck, mk, Xk]), (0, Mk.q)(Rk ? "secretSanta" : null, ek, (() => {
          gk(!0)
        })), Rk ? (0, Nk.jsxs)("div", {
          className: Hk()("ControlsTutorialDiv", {
            Covered: ek
          }),
          children: [(0, Nk.jsx)(Mk.m, {}), (0, Nk.jsx)(Mk.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Nk.jsx)(Mk.e, {
            header: ck("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Qk && (0, Nk.jsx)(Mk.e, {
            header: ck("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var zk = Gk(87),
      Ak = Gk(1807),
      yk = Gk(42340),
      Fk = Gk(6400);

    function fk() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const rk = (0, hk.memo)((function(kk) {
      let {
        controller: mk,
        aim: Gk
      } = kk;
      const Qk = (0, nk.k)(wk, mk.getView()).shown,
        {
          clientEscMenuOptions: ck
        } = (0, Jk.o)(["clientEscMenuOptions"]),
        xk = ck.touchActionButtons ? yk.f.Context : yk.f.Primary,
        [Hk, dk] = (0, hk.useState)(fk);
      return (0, nk.h)(Fk.e, (() => {
        dk(fk())
      })), Qk && null !== Hk && void 0 !== Hk && Hk.isConnected ? (0, zk.createPortal)((0, Nk.jsx)(sk, {
        aim: Gk,
        slot: xk
      }, xk), Hk) : null
    }));

    function sk(kk) {
      let {
        aim: mk,
        slot: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Nk.jsx)(yk.c, {
        ref: mk.bindKey,
        slot: Gk,
        className: "SecretSantaGiveKey",
        label: Qk("secretSantaHud:giveKey"),
        ...(0, yk.l)((kk => {
          kk && mk.press()
        })),
        children: (0, Nk.jsx)(Ak.c, {
          name: "gift"
        })
      })
    }
    var km = Gk(906);

    function mm(kk, mk, Gk) {
      const Qk = Gk[0] - kk[0],
        hk = Gk[2] - kk[2],
        ck = Math.hypot(mk[0], mk[2]);
      let xk = kk[1];
      const Hk = ck > 0 ? (Qk * mk[0] + hk * mk[2]) / ck : 0;
      Hk > 0 && (xk += mk[1] / ck * Hk), xk = Math.max(Gk[1], Math.min(Gk[1] + 1.8, xk));
      const Jk = [Qk, xk - kk[1], hk],
        dk = Math.hypot(Jk[0], Jk[1], Jk[2]),
        Zk = Math.hypot(mk[0], mk[1], mk[2]);
      if (0 === dk || 0 === Zk) return 0;
      const jk = (Jk[0] * mk[0] + Jk[1] * mk[1] + Jk[2] * mk[2]) / (dk * Zk);
      return 180 * Math.acos(Math.max(-1, Math.min(1, jk))) / Math.PI
    }
    const Gm = [1, .82, .3],
      Qm = km.f.Ze * km.f.playerEyeToHeightRatio;
    class hm {
      constructor(kk, mk) {
        this.api = kk, this.give = mk, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = kk => {
          this.key = kk, this.shownCheckedAt = -1 / 0, kk || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(kk, mk, Gk) {
        this.refreshShown();
        const Qk = this.shown && mk && !Gk ? this.Ue(kk, mk) : null;
        this.setPicked(Qk), null !== Qk && this.drawRing(Qk)
      }
      press() {
        const kk = performance.now();
        null === this.picked || kk - this.lastSentAt < 300 || (this.lastSentAt = kk, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const kk = performance.now();
        if (kk - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = kk;
          const mk = this.key;
          this.setShown(null !== mk && null !== mk.offsetParent && "visible" === getComputedStyle(mk).visibility)
        }
      }
      setShown(kk) {
        kk !== this.shown && (this.shown = kk, document.body.classList.toggle("SecretSantaGiveKeyOn", kk))
      }
      Ue(kk, mk) {
        const {
          api: Gk,
          drawn: Qk,
          eye: hk
        } = this;
        return hk[0] = mk[0], hk[1] = mk[1] + Qm, hk[2] = mk[2], this.candidates.length = 0, Gk.forEachEntity((ck => {
            if (Gk.isLocalPlayer(ck) || !Gk.isEntityInteractable(ck) || !Gk.isEntityDrawn(ck) || !Gk.readDrawnPosition(ck, Qk)) return;
            const xk = Math.hypot(Qk[0] - mk[0], Qk[1] - mk[1], Qk[2] - mk[2]);
            if (xk > 5 || mm(hk, kk.cameraDirection, Qk) > 90) return;
            const Hk = this.feet[this.candidates.length] ??= [0, 0, 0];
            Hk[0] = Qk[0], Hk[1] = Qk[1], Hk[2] = Qk[2], this.candidates.push({
              id: ck,
              feet: Hk,
              distance: xk
            })
          })),
          function(kk, mk, Gk, Qk) {
            var hk, ck;
            let xk = null,
              Hk = 1 / 0;
            for (const Jk of Gk) {
              const Gk = mm(kk, mk, Jk.feet);
              Gk > 20 || (Gk < Hk || Gk === Hk && null !== xk && Jk.distance < xk.distance) && Qk(Jk) && (xk = Jk, Hk = Gk)
            }
            return null !== (hk = null === (ck = xk) || void 0 === ck ? void 0 : ck.id) && void 0 !== hk ? hk : null
          }(kk.cameraPosition, kk.cameraDirection, this.candidates, (kk => this.canSee(hk, kk.feet)))
      }
      canSee(kk, mk) {
        const {
          api: Gk
        } = this, Qk = mk[0] - kk[0], hk = mk[1] + 1.2 - kk[1], ck = mk[2] - kk[2], xk = Math.ceil(Math.hypot(Qk, hk, ck) / .25);
        for (let Hk = 1; Hk < xk; Hk++) {
          const mk = Hk / xk;
          if (Gk.isSolidToPlayerBlockId(Gk.getBlockId(Math.floor(kk[0] + Qk * mk), Math.floor(kk[1] + hk * mk), Math.floor(kk[2] + ck * mk)))) return !1
        }
        return !0
      }
      setPicked(kk) {
        var mk, Gk;
        kk !== this.picked && (this.picked = kk, null === (mk = this.key) || void 0 === mk || null === (Gk = mk.firstElementChild) || void 0 === Gk || Gk.classList.toggle("Lit", null !== kk), null === kk && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(kk) {
        const {
          anchor: mk
        } = this;
        if (!this.api.readDrawnPosition(kk, mk)) return;
        mk[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const kk = [],
            mk = [];
          for (let Gk = 0; Gk < 40; Gk++) {
            const Qk = Gk / 40 * Math.PI * 2,
              [hk, ck] = [Math.cos(Qk), Math.sin(Qk)];
            kk.push(.48 * hk, 0, .48 * ck, .66 * hk, 0, .66 * ck);
            const [xk, Hk] = [2 * Gk, 2 * Gk + 1], [Jk, dk] = [(Gk + 1) % 40 * 2, (Gk + 1) % 40 * 2 + 1];
            mk.push(xk, Hk, dk, xk, dk, Jk, xk, dk, Hk, xk, Jk, dk)
          }
          return {
            positions: kk,
            indices: mk
          }
        }(), {
          rgb: Gm,
          alpha: .9
        }, mk));
        const Gk = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Gk, this.ringScale[2] = Gk, this.api.setGameMesh(this.ring, {
          anchor: mk,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var cm = Gk(42350),
      xm = Gk(13034),
      Hm = Gk(1347),
      Jm = Gk(1500),
      dm = Gk(42359);
    const Zm = (0, hk.memo)((function(kk) {
      let {
        controller: mk,
        naughtyEndsAt: Gk
      } = kk;
      return (0, Nk.jsxs)("div", {
        ref: mk.bindRing,
        className: "SecretSantaRing",
        children: [(0, Nk.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Nk.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Nk.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: gk,
              strokeDashoffset: gk
            }
          })]
        }), Gk > 0 && (0, Nk.jsx)(jm, {
          endsAt: Gk
        })]
      })
    }));

    function jm(kk) {
      let {
        endsAt: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)(), Qk = (0, dm.g)(mk);
      return Qk <= 0 ? null : (0, Nk.jsxs)(Jm.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Nk.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Nk.jsx)(Ak.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Gk("secretSantaHud:naughty")]
        }), (0, Nk.jsx)("span", {
          children: Gk("secretSantaHud:naughtyWait", {
            seconds: Qk
          })
        })]
      })
    }
    const Mm = "user-magnifying-glass",
      nm = "eyes",
      em = "tree-christmas",
      Xm = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function Um(kk) {
      return kk && Xm[kk] || "snowflake"
    }
    const gm = "SecretSantaDistrictBanner",
      lm = {
        animationDuration: "2200ms"
      },
      pm = (0, hk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const {
          t: Gk
        } = (0, jk.F)(), Qk = (0, nk.k)(Ck, mk.district.getBanner()), [ck, xk] = (0, hk.useState)(null), Jk = function(kk) {
          const [mk, Gk] = (0, hk.useState)(-1);
          return (0, hk.useEffect)((() => {
            if (!kk) return;
            const {
              seq: mk,
              element: Qk
            } = kk, hk = () => {
              const kk = null === Qk.nextElementSibling;
              return kk && Gk(mk), kk
            };
            if (hk() || !Qk.parentElement) return;
            const ck = new MutationObserver((() => {
              hk() && ck.disconnect()
            }));
            return ck.observe(Qk.parentElement, {
              childList: !0
            }), () => {
              ck.disconnect()
            }
          }), [kk]), mk
        }(ck);
        return Qk && Qk.seq !== Jk ? (0, Nk.jsxs)(Jm.c, {
          level: 3,
          surface: "hud",
          className: Hk()(gm, `District-${Qk.key}`),
          style: lm,
          onAnimationEnd: kk => {
            kk.target === kk.currentTarget && xk({
              seq: Qk.seq,
              element: kk.currentTarget
            })
          },
          children: [(0, Nk.jsx)(Jm.c, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Nk.jsx)(Ak.c, {
              name: Um(Qk.key)
            })
          }), Gk(`secretSantaHud:district_${Qk.key}`)]
        }, Qk.seq) : null
      }));
    var qm = Gk(2629),
      Cm = Gk(1486);
    const om = "\x01",
      Rm = "\x02";

    function Pm(kk) {
      let {
        scarf: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaScarf", `Scarf-${mk}`, Gk),
        children: [(0, Nk.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Qk(`secretSantaHud:scarfName_${mk}`)]
      })
    }
    const Lm = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function im(kk) {
      let {
        hat: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaHat", `Hat-${mk}`, Gk),
        children: [(0, Nk.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Lm[mk],
          alt: "",
          draggable: !1
        }), Qk(`secretSantaHud:hatName_${mk}`)]
      })
    }

    function Im(kk) {
      let {
        district: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaDistrictName", void 0 !== mk && `District-${mk}`, Gk),
        children: [(0, Nk.jsx)(Ak.c, {
          name: Um(mk)
        }), " ", void 0 !== mk ? Qk(`secretSantaHud:district_${mk}`) : "?"]
      })
    }

    function Tm(kk) {
      let {
        scarf: mk,
        hat: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Nk.jsx)(Nk.Fragment, {
        children: Sm(Qk("secretSantaHud:lookName", {
          scarf: om,
          hat: Rm
        }), (0, Nk.jsx)(Pm, {
          scarf: mk
        }), (0, Nk.jsx)(im, {
          hat: Gk
        }))
      })
    }

    function Sm(kk) {
      for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
      const ck = [];
      return kk.split(om).forEach(((kk, mk) => {
        mk > 0 && ck.push(Gk[0]), kk.split(Rm).forEach(((kk, mk) => {
          mk > 0 && ck.push(Gk[1]), ck.push(kk)
        }))
      })), ck.map(((kk, mk) => (0, Nk.jsx)(hk.Fragment, {
        children: kk
      }, mk)))
    }
    const um = {
        circle: {
          icon: Mm,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Mm,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: em,
          text: "secretSantaHud:targetLit"
        }
      },
      Dm = (0, hk.memo)((function(kk) {
        var mk, Gk, Qk;
        let {
          controller: ck,
          market: xk,
          hint: Jk,
          nextHintAt: dk,
          pulse: Zk,
          rush: Mk
        } = kk;
        const {
          t: nk
        } = (0, jk.F)(), ek = (0, qm.l)("hiddenPlayerNames"), Xk = null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintState) && void 0 !== mk ? mk : "none", Uk = null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintTargetName) && void 0 !== Gk ? Gk : null, gk = null !== Uk && (0, Nk.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Cm.f)(Uk, ek)
        }), lk = "hunting" === Xk && null !== Jk, pk = lk && !0 === Jk.santaHintTreeLit, qk = function(kk, mk) {
          const [Gk, Qk] = (0, hk.useState)(null);
          mk && (null === Gk || void 0 === Gk ? void 0 : Gk.contract) !== kk && Qk({
            contract: kk,
            until: performance.now() + 1e4
          });
          const ck = (null === Gk || void 0 === Gk ? void 0 : Gk.contract) === kk ? Gk.until : 0,
            xk = (0, dm.g)(ck);
          0 !== ck && 0 === xk && Qk({
            contract: kk,
            until: 0
          });
          return mk && xk > 0
        }(null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintContract) && void 0 !== Qk ? Qk : 0, lk && Jk.santaHintCircleR > 0 && !pk && !Mk), Ck = lk && !0 === Jk.santaHintCatchUp, Rk = Lk(Jk, xk);
        let Pk, ik = `${Xk}-${null!==Uk&&void 0!==Uk?Uk:""}`;
        if ("noGiftee" === Rk.kind) Pk = nk("secretSantaHud:finding");
        else if ("lost" === Rk.kind) Pk = (0, Nk.jsxs)(Nk.Fragment, {
          children: [(0, Nk.jsx)(Ak.c, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Sm(nk("secretSantaHud:lostLine", {
            name: om
          }), gk)]
        });
        else if ("look" === Rk.kind) {
          var Ik;
          ik += `-scarf-${Rk.scarf}-${null!==(Ik=Rk.hat)&&void 0!==Ik?Ik:""}`, Pk = Sm(nk("secretSantaHud:lookingFor", {
            name: om,
            clue: Rm
          }), gk, (0, Nk.jsx)(wm, {
            scarf: Rk.scarf,
            hat: Rk.hat
          }))
        } else {
          const kk = "district" === Rk.kind ? Rk.district : void 0;
          ik += `-district-${null!==kk&&void 0!==kk?kk:"?"}`, Pk = Sm(nk("secretSantaHud:findIn", {
            name: om,
            district: Rm
          }), gk, (0, Nk.jsx)(Im, {
            district: kk,
            className: "SecretSantaClueChip"
          }))
        }
        const [Tk, vk] = (0, hk.useState)({
          key: ik,
          pulse: Zk
        });
        Tk.key !== ik && vk({
          key: ik,
          pulse: Zk
        });
        const Sk = Tk.key === ik && Zk !== Tk.pulse;
        return (0, Nk.jsxs)(Jm.c, {
          level: 3,
          surface: "hud",
          className: Hk()("SecretSantaTarget", `State-${Xk}`),
          children: [Pk, "hunting" === Xk && (0, Nk.jsxs)(Nk.Fragment, {
            children: [(0, Nk.jsx)(am, {
              controller: ck,
              nextHintAt: dk,
              note: pk ? "lit" : qk ? Ck ? "catchUp" : "circle" : null
            }), Sk && (0, Nk.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Zk)]
          })]
        }, ik)
      }));

    function am(kk) {
      let {
        controller: mk,
        nextHintAt: Gk,
        note: Qk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = (0, dm.g)(Gk), [Hk, Jk] = (0, hk.useState)(null), [dk, Zk] = (0, hk.useState)(null);
      (0, hk.useLayoutEffect)((() => {
        if (!Hk) return;
        const kk = () => {
          const kk = Hk.offsetWidth,
            mk = Hk.offsetHeight;
          Zk((Gk => Gk && Gk.width === kk && Gk.height === mk ? Gk : {
            width: kk,
            height: mk
          }))
        };
        kk();
        const mk = new ResizeObserver(kk);
        return mk.observe(Hk), () => {
          mk.disconnect()
        }
      }), [Hk]);
      return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsx)("div", {
          ref: Jk,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: dk && dk.width > 8 && dk.height > 8 && (0, Nk.jsx)("svg", {
            viewBox: `0 0 ${dk.width} ${dk.height}`,
            children: (0, Nk.jsx)("path", {
              ref: mk.bindCountdown,
              d: `M${dk.width/2} 2H${dk.width-2}V${dk.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Qk ? (0, Nk.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Nk.jsx)(Ak.c, {
            name: "arrows-rotate"
          }), " ", ck("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, xk)
          })]
        }) : (0, Nk.jsx)(Em, {
          kind: Qk
        }, Qk)]
      })
    }

    function wm(kk) {
      let {
        scarf: mk,
        hat: Gk
      } = kk;
      return (0, Nk.jsxs)(Nk.Fragment, {
        children: [(0, Nk.jsx)(Pm, {
          scarf: mk,
          className: "SecretSantaClueChip"
        }), null !== Gk && (0, Nk.jsxs)(Nk.Fragment, {
          children: [(0, Nk.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Nk.jsx)(im, {
            hat: Gk,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Em(kk) {
      let {
        kind: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)(), {
        icon: Qk,
        text: hk
      } = um[mk];
      return (0, Nk.jsxs)("div", {
        className: Hk()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${mk}`),
        children: [(0, Nk.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Nk.jsx)(Ak.c, {
            name: Qk
          })
        }), " ", Gk(hk)]
      })
    }
    const Ym = "SecretSantaTip",
      Om = (0, hk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const {
          t: Gk
        } = (0, jk.F)(), Qk = (0, nk.k)(vk, mk.tips.getShown());
        return Qk ? (0, Nk.jsxs)(Jm.c, {
          level: 3,
          surface: "panel",
          className: Hk()(Ym, {
            Naughty: "naughty" === Qk.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Nk.jsx)(Jm.c, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Nk.jsx)(Ak.c, {
              name: ik[Qk.tip]
            })
          }), (0, Nk.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Qk.tip ? (0, Nk.jsxs)(Nk.Fragment, {
              children: [(0, Nk.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Gk("secretSantaHud:naughty")
              }), (0, Nk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Nk.jsx)(Km, {
                  clue: Qk.clue
                })
              }), (0, Nk.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Gk("secretSantaHud:naughtyRule")
              })]
            }) : (0, Nk.jsxs)(Nk.Fragment, {
              children: [(0, Nk.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Nk.jsx)(Ak.c, {
                  name: "lightbulb"
                }), " ", Gk("secretSantaHud:tipTitle")]
              }), (0, Nk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Gk(`secretSantaHud:tip_${Qk.tip}`)
              })]
            })
          })]
        }, Qk.id) : null
      }));

    function Km(kk) {
      let {
        clue: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)();
      switch (mk.kind) {
        case "look":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Sm(Gk("secretSantaHud:naughtyLook", {
              clue: om
            }), null === mk.hat ? (0, Nk.jsx)(Pm, {
              scarf: mk.scarf
            }) : (0, Nk.jsx)(Tm, {
              scarf: mk.scarf,
              hat: mk.hat
            }))
          });
        case "district":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Sm(Gk("secretSantaHud:naughtyDistrict", {
              district: om
            }), (0, Nk.jsx)(Im, {
              district: mk.district
            }))
          });
        case "hunting":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return mk
      }
    }
    var bm = Gk(2556);
    const tm = "SecretSantaNextStep",
      Bm = (0, hk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const {
          status: Gk,
          hint: Qk,
          market: hk,
          bells: ck
        } = (0, nk.k)(wk, mk.getView()), xk = function(kk, mk, Gk, Qk) {
          if (!0 !== (null === kk || void 0 === kk ? void 0 : kk.santaStatusFirstMatch)) return null;
          if (0 !== Qk) return {
            kind: "santaClose"
          };
          if ("lost" === (null === mk || void 0 === mk ? void 0 : mk.santaHintState)) return {
            kind: "lost"
          };
          if (!mk || "hunting" !== mk.santaHintState || null === mk.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== mk.santaHintScarf) return {
            kind: "look",
            scarf: mk.santaHintScarf
          };
          const hk = null === Gk || void 0 === Gk ? void 0 : Gk.santaMarketDistricts[mk.santaHintDistrict];
          return hk ? {
            kind: "district",
            district: hk
          } : {
            kind: "blend"
          }
        }(Gk, Qk, hk, ck);
        return xk ? (0, Nk.jsxs)(Jm.c, {
          level: 3,
          surface: "hud",
          className: Hk()(tm, {
            Danger: "santaClose" === xk.kind
          }),
          children: [(0, Nk.jsx)(Ak.c, {
            name: "santaClose" === xk.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Nk.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Nk.jsx)(Nm, {
              step: xk
            })
          })]
        }) : null
      }));

    function Nm(kk) {
      let {
        step: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)(), {
        isTouchScreen: Qk
      } = (0, Jk.o)(["isTouchScreen"]), hk = (0, dk.s)();
      switch (mk.kind) {
        case "santaClose":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Sm(Gk("secretSantaHud:stepDistrict", {
              district: om
            }), (0, Nk.jsxs)("span", {
              className: Hk()("SecretSantaDistrictName", `District-${mk.district}`),
              children: [(0, Nk.jsx)(Ak.c, {
                name: Um(mk.district)
              }), " ", Gk(`secretSantaHud:district_${mk.district}`)]
            }))
          });
        case "look":
          return Qk && !hk ? (0, Nk.jsx)(Nk.Fragment, {
            children: Sm(Gk("secretSantaHud:stepLookTouch", {
              clue: om,
              give: Gk("secretSantaHud:giveKey")
            }), (0, Nk.jsx)(Pm, {
              scarf: mk.scarf
            }))
          }) : (0, Nk.jsx)(Nk.Fragment, {
            children: Sm(Gk("secretSantaHud:stepLookKey", {
              clue: om,
              key: Rm
            }), (0, Nk.jsx)(Pm, {
              scarf: mk.scarf
            }), (0, Nk.jsx)(bm.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Nk.jsx)(Nk.Fragment, {
            children: Gk("secretSantaHud:stepBlend")
          });
        default:
          return mk
      }
    }
    const Wm = "SecretSantaRushBanner",
      Vm = {
        animationDuration: "4500ms"
      },
      zm = (0, hk.memo)((function(kk) {
        let {
          shownAt: mk
        } = kk;
        const {
          t: Gk
        } = (0, jk.F)(), Qk = (0, dm.g)(0 === mk ? 0 : mk + 4500);
        return 0 === mk || 0 === Qk ? null : (0, Nk.jsxs)(Jm.c, {
          level: 3,
          className: Wm,
          style: Vm,
          children: [(0, Nk.jsx)(Jm.c, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Nk.jsx)(Ak.c, {
              name: "bells"
            })
          }), (0, Nk.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Nk.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Gk("secretSantaHud:rushTitle")
            }), (0, Nk.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Gk("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Am(kk) {
      let {
        litAt: mk,
        hunters: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), hk = (0, dm.g)(mk);
      return (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: hk <= 0
        }),
        children: [(0, Nk.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Nk.jsx)(Ak.c, {
            name: em
          })
        }), " ", hk > 0 ? Qk("secretSantaHud:treeLightsOn", {
          seconds: hk
        }) : Qk(Gk > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function ym(kk) {
      let {
        on: mk
      } = kk;
      return (0, Nk.jsx)("span", {
        className: Hk()("SecretSantaTreeLightString", {
          On: mk
        }),
        "aria-hidden": "true"
      })
    }
    const Fm = (0, hk.memo)((function(kk) {
      var mk, Gk;
      let {
        controller: hk,
        market: ck,
        hint: xk,
        pulse: Jk,
        treeLightsOn: dk,
        santaDistricts: Zk
      } = kk;
      const {
        t: Mk
      } = (0, jk.F)(), nk = null !== (mk = null === xk || void 0 === xk ? void 0 : xk.santaHintState) && void 0 !== mk ? mk : "none", ek = "hunting" === nk && xk ? xk.santaHintDistrict : -1, Xk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.santaMarketDistricts) && void 0 !== Gk ? Gk : Qk, Uk = "hunting" === nk && ck && xk ? function(kk, mk) {
        const {
          santaHintCircleX: Gk,
          santaHintCircleZ: Qk,
          santaHintCircleR: hk,
          santaHintContract: ck
        } = mk;
        if (null === Gk || null === Qk || hk <= 0) return null;
        const [xk, Hk] = lk(kk, Gk, Qk), Jk = 200 * hk / kk.santaMarketSize, dk = rm(xk), Zk = Math.sqrt(Math.max(0, (Jk / 2) ** 2 - (dk - xk) ** 2)), jk = rm(Hk - Zk >= 9 ? Hk - Zk : Hk + Zk);
        return {
          left: xk,
          top: Hk,
          size: Jk,
          contract: ck,
          badgeLeft: dk,
          badgeTop: jk
        }
      }(ck, xk) : null;
      return (0, Nk.jsxs)(Jm.c, {
        level: 3,
        ref: hk.bindMap,
        className: Hk()("SecretSantaMinimap", `State-${nk}`, {
          WithCircle: null !== Uk
        }),
        children: [(0, Nk.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Nk.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Xk.map(((kk, mk) => (0, Nk.jsxs)("div", {
            className: Hk()("SecretSantaDistrict", `District-${kk}`, {
              Target: mk === ek
            }),
            "data-district": mk,
            children: [(0, Nk.jsx)(Jm.c, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Nk.jsx)(Ak.c, {
                name: Um(kk)
              })
            }), (0, Nk.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Mk(`secretSantaHud:district_${kk}`)
            }), "greatTree" === kk && (0, Nk.jsx)(ym, {
              on: dk
            })]
          }, kk)))
        }), ek >= 0 && (0, Nk.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: fm(ek),
          children: [(0, Nk.jsx)("div", {
            ref: hk.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Nk.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Jk)]
        }), Zk.map((kk => (0, Nk.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: fm(kk),
          "aria-label": Mk("secretSantaHud:santaArea"),
          children: (0, Nk.jsx)(Jm.c, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Nk.jsx)(Ak.c, {
              name: nm
            })
          })
        }, kk))), Uk && (0, Nk.jsxs)("div", {
          ref: hk.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Nk.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Uk.left}%`,
              top: `${Uk.top}%`,
              width: `${Uk.size}%`,
              height: `${Uk.size}%`
            }
          }, Uk.contract), (0, Nk.jsx)(Jm.c, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Uk.badgeLeft}%`,
              top: `${Uk.badgeTop}%`
            },
            children: (0, Nk.jsx)(Ak.c, {
              name: Mm
            })
          }, `badge-${Uk.contract}`)]
        }), (0, Nk.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Nk.jsx)("div", {
            ref: hk.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Nk.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Nk.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Nk.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Nk.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === nk && (0, Nk.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Nk.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Nk.jsx)(Ak.c, {
              name: "snowflake"
            })
          }), (0, Nk.jsx)("span", {
            className: "SmallTextBold",
            children: Mk("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function fm(kk) {
      const [mk, Gk] = pk(kk);
      return {
        left: `${mk}%`,
        top: `${Gk}%`
      }
    }

    function rm(kk) {
      return Math.min(91, Math.max(9, kk))
    }

    function sm(kk) {
      let {
        bells: mk
      } = kk;
      return (0, Nk.jsx)("div", {
        className: Hk()("SecretSantaFrost", `Bells-${mk}`),
        "aria-hidden": "true",
        children: (0, Nk.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function kG(kk) {
      let {
        bells: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)();
      return (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${mk}`),
        children: [(0, Nk.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Nk.jsx)(Ak.c, {
            name: "bell"
          })
        }), " ", Gk(2 === mk ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const mG = [],
      GG = [gm, Wm, Ym, tm];

    function QG(kk) {
      var mk, Gk;
      let {
        controller: Qk
      } = kk;
      const hk = (0, nk.k)(wk, Qk.getView());
      return (0, Nk.jsxs)(Nk.Fragment, {
        children: [hk.shown && (0, Nk.jsx)(sm, {
          bells: hk.bells
        }), (0, Nk.jsx)("div", {
          ref: Qk.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Nk.jsx)(Zm, {
          controller: Qk,
          naughtyEndsAt: hk.naughtyEndsAt
        }), hk.shown && (0, Nk.jsxs)(Nk.Fragment, {
          children: [(0, Nk.jsx)(dG, {
            controller: Qk,
            status: hk.status,
            endsAt: hk.endsAt,
            bells: hk.bells,
            treeLitAt: hk.treeLitAt,
            rush: hk.rush,
            rushBannerAt: hk.rushBannerAt
          }), (0, Nk.jsx)(hG, {
            controller: Qk,
            market: hk.market,
            hint: hk.hint,
            pulse: hk.pulse,
            treeLightsOn: 0 !== hk.treeLitAt,
            rush: hk.rush,
            santaDistricts: null !== (mk = null === (Gk = hk.status) || void 0 === Gk ? void 0 : Gk.santaStatusSantaDistricts) && void 0 !== mk ? mk : mG
          }), (0, Nk.jsx)(cm.g, {
            children: (0, Nk.jsx)(Dm, {
              controller: Qk,
              market: hk.market,
              hint: hk.hint,
              nextHintAt: hk.nextHintAt,
              pulse: hk.pulse,
              rush: hk.rush
            })
          })]
        })]
      })
    }

    function hG(kk) {
      let {
        controller: mk,
        market: Gk,
        hint: Qk,
        pulse: ck,
        treeLightsOn: xk,
        rush: Jk,
        santaDistricts: dk
      } = kk;
      const {
        t: Zk
      } = (0, jk.F)(), [Mk, nk] = (0, hk.useState)(null);
      (0, Fk.s)(Mk, cG);
      const ek = Jk ? dk : mG;
      return (0, Nk.jsx)("div", {
        ref: nk,
        className: Hk()("SecretSantaMapPanel", {
          WithLegendRoom: Jk
        }),
        children: (0, Nk.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Nk.jsx)(Fm, {
            controller: mk,
            market: Gk,
            hint: Qk,
            pulse: ck,
            treeLightsOn: xk,
            santaDistricts: ek
          }), Jk && (0, Nk.jsxs)(Jm.c, {
            level: 3,
            surface: "hud",
            className: Hk()("SecretSantaMapLegend", {
              Empty: 0 === ek.length
            }),
            children: [(0, Nk.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Nk.jsx)(Ak.c, {
                name: nm
              })
            }), (0, Nk.jsx)("span", {
              children: Zk("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function cG(kk) {
      const mk = () => {
        const mk = kk.getBoundingClientRect();
        let Gk = 0;
        for (const kk of JG()) kk.left < mk.right && kk.right > mk.left && (Gk = Math.max(Gk, kk.bottom));
        const Qk = (0, Fk.n)(mk.left, mk.right, Gk);
        xG(kk, "--ss-map-top", Gk + 6), xG(kk, "--ss-map-bottom", null === Qk ? null : (0, Fk.j)(kk) - Qk + 6)
      };
      mk();
      const Gk = HG(mk);
      return {
        layout: mk,
        clear: () => {
          Gk(), kk.style.removeProperty("--ss-map-top"), kk.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function xG(kk, mk, Gk) {
      const Qk = null === Gk ? "" : `${Math.ceil(Gk)}px`;
      kk.style.getPropertyValue(mk) !== Qk && kk.style.setProperty(mk, Qk)
    }

    function HG(kk) {
      const mk = document.querySelector(`.${xm.A}`),
        Gk = new ResizeObserver(kk);
      for (const ck of [document.querySelector(xm.y), mk]) ck && Gk.observe(ck);
      const Qk = new MutationObserver(kk),
        hk = null === mk || void 0 === mk ? void 0 : mk.querySelector(".TopRightElementsRight");
      return hk && Qk.observe(hk, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Gk.disconnect(), Qk.disconnect()
      }
    }

    function JG() {
      const kk = `.${xm.A}`,
        mk = document.querySelectorAll(`${xm.y}, ${kk} .TopRightIcon, ${kk} .CondensedSocialBarInner`);
      return Array.from(mk, (kk => kk.getBoundingClientRect())).filter((kk => kk.width > 0 && kk.height > 0))
    }
    const dG = (0, hk.memo)((function(kk) {
      let {
        controller: mk,
        status: Gk,
        endsAt: Qk,
        bells: ck,
        treeLitAt: xk,
        rush: Hk,
        rushBannerAt: Jk
      } = kk;
      const {
        t: dk
      } = (0, jk.F)(), [Zk, Mk] = (0, hk.useState)(null);
      return function(kk) {
        (0, hk.useLayoutEffect)((() => {
          if (!kk) return;
          const mk = document.documentElement;
          let Gk = 0,
            Qk = window.innerWidth;
          const hk = () => {
              kk.style.removeProperty("top");
              const Qk = JG(),
                hk = Array.from(kk.children).filter((kk => kk instanceof HTMLElement && !GG.some((mk => kk.classList.contains(mk))))),
                ck = kk.getBoundingClientRect(),
                xk = kk => {
                  const mk = ck.left + kk.offsetLeft,
                    Gk = ck.top + kk.offsetTop;
                  return {
                    left: mk,
                    right: mk + kk.offsetWidth,
                    top: Gk,
                    bottom: Gk + kk.offsetHeight
                  }
                },
                Hk = hk.map(xk);
              let Jk = 0;
              for (let kk = 0; kk < Qk.length; kk++) {
                let kk = Jk;
                for (const mk of Hk)
                  for (const Gk of Qk) {
                    mk.left < Gk.right + xm.t && mk.right > Gk.left - xm.t && mk.top + Jk < Gk.bottom + 4 && mk.bottom + Jk > Gk.top && (kk = Math.max(kk, Math.ceil(Gk.bottom + 4 - mk.top)))
                  }
                if (kk === Jk) break;
                Jk = kk
              }
              Jk > 0 && (kk.style.top = `${kk.getBoundingClientRect().top+Jk}px`);
              const dk = kk.querySelector(`:scope > .${tm}`),
                Zk = Math.max(0, ...[...Hk, ...dk ? [xk(dk)] : []].map((kk => kk.bottom - ck.top)));
              (0, Hm.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Gk = Math.max(Gk, Math.ceil(kk.getBoundingClientRect().top + Zk)), mk.style.setProperty("--ss-top-bar-bottom", `${Gk}px`))
            },
            ck = () => {
              window.innerWidth !== Qk && (Qk = window.innerWidth, Gk = 0), hk()
            };
          hk();
          const xk = new ResizeObserver(hk);
          xk.observe(kk);
          const Hk = HG(hk),
            Jk = new MutationObserver((kk => {
              kk.some((kk => {
                const mk = kk.target instanceof Element ? kk.target : kk.target.parentElement;
                return !(null !== mk && void 0 !== mk && mk.closest(".SecretSantaClock"))
              })) && hk()
            }));
          Jk.observe(kk, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const dk = new MutationObserver((kk => {
              kk.some((kk => kk.target instanceof Element && kk.target.classList.contains("Chat"))) && hk()
            })),
            Zk = document.querySelector(".TopLeftElements");
          return Zk && dk.observe(Zk, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", ck), () => {
            xk.disconnect(), Hk(), Jk.disconnect(), dk.disconnect(), window.removeEventListener("resize", ck), mk.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [kk])
      }(Zk), (0, Nk.jsxs)("div", {
        ref: Mk,
        className: "SecretSantaTop",
        children: [(0, Nk.jsxs)(Jm.c, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Nk.jsx)(ZG, {
            endsAt: Qk,
            rush: Hk
          }), Gk && (0, Nk.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Nk.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Nk.jsx)(Ak.c, {
                name: "star"
              }), " ", Gk.santaStatusPoints]
            }, Gk.santaStatusPoints), (0, Nk.jsx)("span", {
              className: "SecretSantaRank",
              children: dk("secretSantaHud:rank", {
                rank: Gk.santaStatusRank,
                players: Gk.santaStatusPlayers
              })
            })]
          })]
        }), Gk && (0, Nk.jsx)(jG, {
          status: Gk,
          bells: ck,
          treeLitAt: xk
        }), (0, Nk.jsx)(Bm, {
          controller: mk
        }), (0, Nk.jsx)(pm, {
          controller: mk
        }), (0, Nk.jsx)(zm, {
          shownAt: Jk
        }), (0, Nk.jsx)(Om, {
          controller: mk
        })]
      })
    }));

    function ZG(kk) {
      let {
        endsAt: mk,
        rush: Gk
      } = kk;
      const Qk = (0, dm.g)(mk);
      return 0 === mk ? (0, Nk.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Nk.jsxs)("span", {
        className: Hk()("SecretSantaClock", {
          Rush: Gk,
          Urgent: Qk <= 30
        }),
        children: [(0, Nk.jsx)(Ak.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Nk.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, dm.c)(Qk)
        }, Gk ? Qk : void 0)]
      })
    }
    const jG = (0, hk.memo)((function(kk) {
      let {
        status: mk,
        bells: Gk,
        treeLitAt: Qk
      } = kk;
      const {
        t: hk
      } = (0, jk.F)(), ck = Math.min(2, Math.max(0, mk.santaStatusHunters)), xk = mk.santaStatusScarf, Hk = (0, Nk.jsx)(Tm, {
        scarf: xk,
        hat: mk.santaStatusHat
      });
      let Jk = (0, Nk.jsx)("span", {
        children: Sm(hk("secretSantaHud:youWearLook", {
          look: om
        }), Hk)
      });
      if (mk.santaStatusKnown) {
        const kk = mk.santaStatusHatKnown ? Sm(hk("secretSantaHud:spottedLook", {
          look: om
        }), Hk) : Sm(hk("secretSantaHud:spottedScarf", {
          scarf: om
        }), (0, Nk.jsx)(Pm, {
          scarf: xk
        }));
        Jk = (0, Nk.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Nk.jsx)(Ak.c, {
            name: "eye"
          }), " ", kk]
        })
      }
      let dk = null;
      return 0 !== Qk ? dk = (0, Nk.jsx)(Am, {
        litAt: Qk,
        hunters: ck
      }) : 0 !== Gk ? dk = (0, Nk.jsx)(kG, {
        bells: Gk
      }) : ck > 0 && (dk = (0, Nk.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Nk.jsx)(Ak.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", hk(1 === ck ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Nk.jsxs)(Jm.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [dk, Jk]
      }, ck)
    }));
    var MG = Gk(3922);
    const nG = [226, 36, 52],
      eG = [246, 250, 255],
      XG = [168, 214, 255],
      UG = [24, 24, 28],
      gG = [44, 44, 50],
      lG = [112, 112, 122],
      pG = [255, 112, 36];

    function qG(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [kk[0], kk[1], kk[2], Gk],
        maxColor: [mk[0], mk[1], mk[2], Gk]
      }, {
        timeFraction: 1,
        minColor: [kk[0], kk[1], kk[2], 0],
        maxColor: [mk[0], mk[1], mk[2], 0]
      }]
    }

    function CG(kk, mk, Gk) {
      let [Qk, hk, ck] = kk;
      return {
        pos1: [Qk - mk, hk, ck - mk],
        pos2: [Qk + mk, hk + Gk, ck + mk]
      }
    }

    function oG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gk = .45 * mk;
      return [{
        texture: "square_particle",
        ...CG(kk, Gk, 1.4 * mk),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * mk,
        maxSize: .34 * mk,
        manualEmitCount: Math.round(26 * mk),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: qG(gG, lG, .95),
        hideDist: 48,
        blendMode: MG.e.Standard
      }, {
        texture: "square_particle",
        ...CG(kk, .6 * Gk, 1.2 * mk),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * mk),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [UG[0], UG[1], UG[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [UG[0], UG[1], UG[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: MG.e.Standard
      }, {
        texture: "glint",
        ...CG(kk, .7 * Gk, 1.2 * mk),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * mk),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qG(pG, nG),
        hideDist: 48,
        blendMode: MG.e.Add
      }]
    }

    function RG(kk, mk) {
      return {
        texture: "glint",
        ...CG(kk, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: mk,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qG(eG, XG),
        hideDist: 16,
        blendMode: MG.e.Add
      }
    }
    var PG = Gk(110);
    const LG = "harp_pling",
      iG = "cloth1",
      IG = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      TG = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      vG = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      SG = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      uG = "keysJingle",
      DG = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      aG = [.6, 1.35],
      wG = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function EG(kk, mk) {
      return 1 === mk ? kk : {
        ...kk,
        manualEmitCount: Math.max(1, Math.round(kk.manualEmitCount * mk))
      }
    }
    class YG {
      constructor(kk, mk) {
        this.api = kk, this.localPlayerId = mk, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, PG.isMobile)() ? .6 : 1, kk.preloadSounds([LG, uG, iG])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(kk) {
        const mk = this.hint;
        this.hint = kk, "none" !== kk.santaHintState && (mk && mk.santaHintContract === kk.santaHintContract ? null === mk.santaHintScarf && null !== kk.santaHintScarf ? this.play(TG) : null === mk.santaHintHat && null !== kk.santaHintHat && this.play(vG) : this.play(IG))
      }
      receiveStatus(kk) {
        (kk.santaStatusKnown && !this.spotted || kk.santaStatusHatKnown && !this.hatSpotted) && this.play(SG), this.spotted = kk.santaStatusKnown, this.hatSpotted = kk.santaStatusHatKnown;
        const mk = !0 === kk.santaStatusRush;
        if (mk !== this.rush) {
          if (this.rush = mk, mk) {
            const [kk, mk] = aG;
            this.api.playSound(this.localPlayerId, uG, kk, mk), this.play(wG)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, iG, .5, 1.2)
      }
      setBells(kk) {
        this.bells = kk;
        const mk = DG[kk],
          [Gk, Qk] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((kk, hk) => {
          var ck;
          const [xk, Hk] = null !== (ck = mk[hk]) && void 0 !== ck ? ck : [0, 1], Jk = Math.min(1, xk * Gk), dk = Hk * Qk;
          var Zk;
          (0 === Jk && kk.target > 0 && kk.sound && this.stopLater(kk), kk.target = Jk, Jk > 0 && dk !== kk.rate) && (kk.rate = dk, null === (Zk = kk.sound) || void 0 === Zk || Zk.rate(dk))
        }))
      }
      receiveFx(kk) {
        let {
          santaFxKind: mk,
          santaFxAt: Gk
        } = kk;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === mk) Gk && this.burst(oG(Gk));
          else if ("toTunnel" === mk) this.later(300, (() => {
          const [kk, mk, Gk] = this.ahead();
          this.burst([RG([kk, mk - 1, Gk], 36)])
        }));
        else {
          const [kk, mk, Gk] = this.ahead();
          this.burst(oG([kk, mk - .6, Gk], .8))
        }
      }
      frame(kk) {
        const {
          cameraPosition: mk,
          cameraDirection: Gk
        } = kk;
        this.camera[0] = mk[0], this.camera[1] = mk[1], this.camera[2] = mk[2], this.look[0] = Gk[0], this.look[1] = Gk[1], this.look[2] = Gk[2];
        const Qk = performance.now(),
          hk = Math.min(.1, (Qk - (this.lastFrameAt || Qk)) / 1e3);
        this.lastFrameAt = Qk;
        for (const xk of this.layers) {
          if (0 === xk.volume && 0 === xk.target && !xk.sound) continue;
          xk.target > 0 && !xk.sound && (xk.sound = this.api.playSound(this.localPlayerId, uG, 0, xk.rate, void 0, !0));
          const kk = (xk.target > xk.volume ? 3 : 1.2) * hk;
          var ck;
          if (xk.volume = xk.target > xk.volume ? Math.min(xk.target, xk.volume + kk) : Math.max(xk.target, xk.volume - kk), xk.volume <= 0 && 0 === xk.target) this.silence(xk);
          else null === (ck = xk.sound) || void 0 === ck || ck.setRelativeVolume(xk.volume)
        }
      }
      dispose() {
        for (const kk of this.timers) window.clearTimeout(kk);
        this.timers.clear();
        for (const kk of this.layers) kk.target = 0, this.silence(kk)
      }
      silence(kk) {
        var mk;
        null === (mk = kk.sound) || void 0 === mk || mk.stop(), kk.sound = null, kk.volume = 0
      }
      stopLater(kk) {
        const mk = kk.sound,
          Gk = window.setTimeout((() => {
            this.timers.delete(Gk), kk.sound === mk && 0 === kk.target && this.silence(kk)
          }), kk.volume / 1.2 * 1e3 + 150);
        this.timers.add(Gk)
      }
      ahead() {
        const [kk, mk, Gk] = this.camera, [Qk, hk, ck] = this.look;
        return [kk + 1.8 * Qk, mk + 1.8 * hk - .35, Gk + 1.8 * ck]
      }
      later(kk, mk) {
        const Gk = window.setTimeout((() => {
          this.timers.delete(Gk), mk()
        }), kk);
        this.timers.add(Gk)
      }
      play(kk) {
        for (const [mk, Gk, Qk] of kk) 0 === mk ? this.api.playSound(this.localPlayerId, LG, Gk, Qk) : this.later(mk, (() => {
          this.api.playSound(this.localPlayerId, LG, Gk, Qk)
        }))
      }
      burst(kk) {
        for (const mk of kk) this.api.playParticleEffect(EG(mk, this.particleShare))
      }
    }
    class OG {
      constructor(kk) {
        this.api = kk, this.wait = null
      }
      fj(kk) {
        const mk = performance.now();
        this.wait = {
          min: kk.santaFlyoverMin,
          max: kk.santaFlyoverMax,
          start: kk.santaFlyoverStart,
          until: mk + kk.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: mk
        }
      }
      frame(kk) {
        const mk = this.wait;
        if (!mk) return;
        const Gk = performance.now(),
          Qk = Gk - mk.lastFrameAt;
        mk.lastFrameAt = Gk, Gk > mk.until ? this.wait = null : null !== mk.loadedAt ? (mk.settledFrames = Qk <= 60 ? mk.settledFrames + 1 : 0, mk.settledFrames >= 6 && Gk - mk.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : kk && this.isLoaded(mk, kk) && (mk.loadedAt = Gk)
      }
      isLoaded(kk, mk) {
        let {
          min: Gk,
          max: Qk,
          start: hk
        } = kk;
        if (mk[0] < Gk[0] || mk[0] > Qk[0] || mk[2] < Gk[2] || mk[2] > Qk[2]) return !1;
        const ck = km.f.Nj,
          xk = kk => kk.map((kk => Math.floor(kk / ck))),
          Hk = [xk(mk), xk(hk)],
          [Jk, dk] = [xk(Gk), xk(Qk)];
        for (let Zk = Jk[0]; Zk <= dk[0]; Zk++)
          for (let kk = Jk[1]; kk <= dk[1]; kk++)
            for (let mk = Jk[2]; mk <= dk[2]; mk++) {
              if (Hk.some((Gk => {
                  let [Qk, hk, ck] = Gk;
                  return (Zk - Qk) ** 2 + (kk - hk) ** 2 + (mk - ck) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Zk * ck, kk * ck, mk * ck)) return !1
            }
        return !0
      }
    }
    var KG = Gk(1553);
    class bG {
      constructor(kk) {
        this.api = kk, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Ej()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Ej()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Ej()
      }
      resend() {
        this.sent = null, this.Ej()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Ej() {
        var kk, mk, Gk;
        const Qk = (0, KG.Z)().gameRender(),
          hk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.backing) && void 0 !== kk ? kk : null === Qk || void 0 === Qk ? void 0 : Qk.canvas,
          ck = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.width) && void 0 !== mk ? mk : 0,
          xk = null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.height) && void 0 !== Gk ? Gk : 0;
        if (ck <= 0 || xk <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Hk = window.innerWidth / window.innerHeight,
          Jk = function(kk, mk) {
            const Gk = Math.max(kk, mk);
            return Gk < 1400 ? Math.pow(1400 / Gk, .45) : 1
          }(ck, xk),
          dk = this.sent;
        if (dk && Math.abs(Hk / dk.aspect - 1) < .02 && Math.abs(Jk / dk.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Hk,
          tagScale: Jk
        };
        const Zk = {
          santaViewAspect: Hk,
          santaTagScale: Jk
        };
        this.api.sendMessageToServer("secretSantaView", Zk)
      }
    }
    var tG = Gk(65842),
      BG = Gk(65848),
      NG = Gk(42195);
    const WG = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      VG = (0, hk.memo)((function() {
        const {
          t: kk
        } = (0, jk.F)();
        return (0, Nk.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [WG.map((mk => {
            let {
              icon: Gk,
              title: Qk,
              line: hk,
              points: ck
            } = mk;
            return (0, Nk.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Nk.jsx)(Jm.c, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Nk.jsx)(Ak.c, {
                  name: Gk
                })
              }), (0, Nk.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Nk.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: kk(Qk)
                }), (0, Nk.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: kk(hk, {
                    points: ck
                  })
                })]
              })]
            }, Qk)
          })), (0, Nk.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Nk.jsx)(Ak.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, Nk.jsx)("span", {
              children: kk("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      zG = "secretSantaIntroShown";
    class AG {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = kk => {
          this.element = kk, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(kk) {
        this.armedUntil = performance.now() + kk + 3e3
      }
      close() {
        const kk = performance.now();
        this.closable(kk) && this.fadeOut(kk, 1)
      }
      frame(kk) {
        const mk = performance.now(),
          Gk = this.snowAlpha(mk);
        if ("off" === this.stage) {
          if (!(Gk >= 1 && (!kk || mk < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", mk)
        }
        const Qk = Math.min(1, (mk - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Gk >= 1) return void this.draw(Qk);
          if (!(mk < this.armedUntil)) return Gk > 0 ? void this.draw(Qk * Gk) : (this.setStage("off", mk), void this.draw(0));
          this.armedUntil = 0, this.startIntro(mk, Qk)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(mk)), this.snowCleared ||= Gk <= 0, !(mk >= this.introUntil || this.snowCleared && Gk > 0)) return void this.draw(Qk);
          this.fadeOut(mk, this.drawn)
        }
        const hk = this.outFrom * (1 - (mk - this.stageAt) / 200);
        hk <= 0 && this.setStage("off", mk), this.draw(Math.max(0, hk))
      }
      closable(kk) {
        return "intro" === this.stage && kk - this.stageAt >= 1e3
      }
      setStage(kk, mk) {
        this.stage = kk, this.stageAt = mk, this.drawClosable(!1)
      }
      startIntro(kk, mk) {
        const Gk = this.introCount();
        Zk.j.setItem(zG, Gk + 1), this.introUntil = kk + (Gk < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", kk), this.stageAt = kk - 300 * mk
      }
      fadeOut(kk, mk) {
        this.outFrom = Math.max(0, mk), this.setStage("out", kk)
      }
      introCount() {
        var kk;
        return null !== (kk = Zk.j.getItem(zG)) && void 0 !== kk ? kk : 0
      }
      snowAlpha(kk) {
        var mk, Gk, Qk, hk;
        (null === (mk = this.fade) || void 0 === mk || !mk.isConnected) && kk - this.fadeLookedAt >= 250 && (this.fadeLookedAt = kk, this.fade = document.querySelector(`[${NG.d}]`));
        const ck = null === (Gk = this.fade) || void 0 === Gk ? void 0 : Gk.style;
        if (!ck || "none" === ck.display) return 0;
        const xk = null !== (Qk = null === (hk = ck.backgroundColor.match(/\d+/g)) || void 0 === hk ? void 0 : hk.slice(0, 3).map(Number)) && void 0 !== Qk ? Qk : [];
        return 3 === xk.length && xk.every((kk => kk >= 200)) && Number(ck.opacity) || 0
      }
      draw(kk) {
        const mk = Math.round(100 * kk) / 100;
        this.element && mk !== this.drawn && (this.drawn = mk, this.element.style.opacity = String(mk), this.element.style.display = mk > 0 ? "flex" : "none")
      }
      drawClosable(kk) {
        this.element && kk !== this.drawnClosable && (this.drawnClosable = kk, this.element.classList.toggle("Closable", kk))
      }
    }
    const yG = (0, hk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const {
          t: Gk
        } = (0, jk.F)(), {
          isTouchScreen: Qk
        } = (0, Jk.o)(["isTouchScreen"]), ck = (0, dk.s)();
        return (0, hk.useEffect)((() => {
          const kk = () => {
            mk.close()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [mk]), (0, Nk.jsx)("div", {
          ref: mk.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Nk.jsxs)(Jm.c, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Nk.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Nk.jsx)(Ak.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Gk("secretSantaHud:titleName")]
            }), (0, Nk.jsx)(VG, {}), !ck && (0, Nk.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Nk.jsx)(Ak.c, {
                name: Qk ? "hand-back-point-up" : "computer-mouse"
              }), Gk(Qk ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      FG = "SecretSantaMode";

    function fG(kk) {
      document.body.classList.toggle("SecretSantaPodium", kk)
    }
    const rG = function(kk, mk, Gk, Qk) {
      let {
        localPlayerId: xk
      } = Qk;
      const Hk = new tk((() => {
          var kk;
          null === (kk = Mk) || void 0 === kk || kk.wrapStarted()
        })),
        Jk = new AG,
        dk = [0, 0, 0];
      let Zk = null,
        jk = null,
        Mk = null,
        nk = null,
        ek = null,
        Xk = null,
        Uk = null,
        gk = null;
      const lk = kk => {
          Zk && null !== kk && kk !== xk && !gk && (gk = {
            target: kk,
            at: performance.now(),
            first: null
          })
        },
        pk = (kk, mk) => {
          gk = null, Hk.pressGift(kk.at, mk)
        },
        qk = (kk, mk, Gk) => {
          const Qk = [0, 0, 0];
          Gk && kk.readDrawnPosition(mk.target, Qk) ? mk.first ? pk(mk, function(kk, mk, Gk, Qk) {
            const hk = Gk[0] - kk[0],
              ck = Gk[1] - kk[1],
              xk = Gk[2] - kk[2],
              Hk = Math.hypot(hk, ck, xk);
            return 0 === Hk || Qk <= 0 ? {
              distance: Hk,
              awaySpeed: 0
            } : {
              distance: Hk,
              awaySpeed: (hk * (Gk[0] - mk[0]) + ck * (Gk[1] - mk[1]) + xk * (Gk[2] - mk[2])) / Hk / Qk
            }
          }(Gk, mk.first.pos, Qk, (performance.now() - mk.first.at) / 1e3)) : mk.first = {
            pos: Qk,
            at: performance.now()
          } : pk(mk, null)
        };
      return {
        onCreate: kk => {
          Zk = kk, document.body.classList.add(FG), Mk = new YG(kk, xk), nk = new tG.b(kk, BG.h), ek = new OG(kk), Xk = new bG(kk);
          const mk = new hm(kk, (mk => {
            const Gk = {
              santaGiveTarget: mk
            };
            kk.sendMessageToServer("secretSantaGive", Gk), lk(mk)
          }));
          Uk = mk, jk = (0, ck.S)((0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(QG, {
            controller: Hk
          }), (0, hk.createElement)(rk, {
            controller: Hk,
            aim: mk
          }), (0, hk.createElement)(Vk, {
            controller: Hk
          }), (0, hk.createElement)(yG, {
            controller: Jk
          })))
        },
        onClose: () => {
          var kk, mk, Gk, Qk, hk;
          document.body.classList.remove(FG), fG(!1), null === (kk = jk) || void 0 === kk || kk(), jk = null, Hk.dispose(), null === (mk = Mk) || void 0 === mk || mk.dispose(), Mk = null, null === (Gk = nk) || void 0 === Gk || Gk.dispose(), nk = null, ek = null, null === (Qk = Xk) || void 0 === Qk || Qk.dispose(), Xk = null, null === (hk = Uk) || void 0 === hk || hk.dispose(), Uk = null, Zk = null
        },
        onPlayerAltAction: (kk, mk, Gk, Qk, hk, ck) => {
          lk(ck)
        },
        onPlayerAttackEntity: (kk, mk) => {
          lk(mk)
        },
        onAfterRender: (kk, mk) => {
          var Gk, Qk, hk, ck, jk;
          const Xk = null !== (Gk = Zk) && void 0 !== Gk && Gk.readDrawnPosition(xk, dk) ? dk : null;
          gk && Zk && qk(Zk, gk, Xk), null === (Qk = Uk) || void 0 === Qk || Qk.frame(mk, Xk, Hk.getView().naughtyEndsAt > performance.now()), Hk.frame(mk.cameraHeading, Xk), null === (hk = Mk) || void 0 === hk || hk.frame(mk), null === (ck = nk) || void 0 === ck || ck.onAfterRender(mk.cameraPosition), null === (jk = ek) || void 0 === jk || jk.frame(Xk), Jk.frame(Hk.getView().shown)
        },
        onReceivedMessageFromServer: (kk, mk) => {
          var Gk;
          if ("secretSantaHint" === kk) Hk.receiveHint(mk), null === (Gk = Mk) || void 0 === Gk || Gk.receiveHint(mk);
          else if ("secretSantaStatus" === kk) {
            var Qk;
            Hk.receiveStatus(mk), null === (Qk = Mk) || void 0 === Qk || Qk.receiveStatus(mk)
          } else if ("secretSantaWrap" === kk) {
            gk && pk(gk, null);
            const {
              santaWrapMs: kk,
              santaWrapDone: Gk
            } = mk;
            Hk.receiveWrap(kk, Gk)
          } else if ("secretSantaMarket" === kk) {
            var hk;
            null === (hk = Mk) || void 0 === hk || hk.reset(), Hk.receiveMarket(mk)
          } else if ("secretSantaBells" === kk) {
            var ck;
            const {
              santaBellsLevel: kk
            } = mk;
            Hk.receiveBells(kk), null === (ck = Mk) || void 0 === ck || ck.setBells(kk)
          } else if ("secretSantaFx" === kk) {
            var xk;
            const kk = mk;
            "toTunnel" === kk.santaFxKind && Hk.snowBlink(), null === (xk = Mk) || void 0 === xk || xk.receiveFx(kk)
          } else if ("secretSantaTip" === kk) Hk.tips.fj(mk.santaTipMoment);
          else if ("secretSantaFlyover" === kk) {
            var dk, jk;
            if (null === (dk = ek) || void 0 === dk || dk.fj(mk), Jk.receiveFlyover(mk.santaFlyoverWaitMs), Jk.isFirstMatches()) null === (jk = Zk) || void 0 === jk || jk.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === kk) {
            const {
              santaPodiumShown: kk
            } = mk;
            var nk;
            if (fG(kk), !kk) null === (nk = Xk) || void 0 === nk || nk.resend()
          }
        }
      }
    }
  },
  65974: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => hk
    });
    var Qk = Gk(450);
    const hk = (0, Qk.pb)([0, 0, -1]),
      ck = [{
        name: "S",
        bearing: (0, Qk.pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Qk.pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: hk
      }, {
        name: "W",
        bearing: (0, Qk.pb)([1, 0, 0])
      }]
  },
  65982: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => ck
    });
    var Qk = Gk(65974);

    function hk(kk, mk, Gk) {
      return [100 * (Gk.mapMaxX - kk) / (Gk.mapMaxX - Gk.mapMinX), 100 * (mk - Gk.mapMinZ) / (Gk.mapMaxZ - Gk.mapMinZ)]
    }

    function ck(kk, mk, Gk, ck) {
      const [xk, Hk] = hk(kk, mk, ck), Jk = Qk.g - Gk;
      return {
        rotation: Jk,
        transform: `rotate(${Jk}rad) translate(-${xk}%, -${Hk}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);