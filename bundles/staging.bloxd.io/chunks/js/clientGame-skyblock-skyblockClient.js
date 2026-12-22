export const id = 33;
export const ids = [33, 68];
export const modules = {
  65997: (kk, mk, Gk) => {
    var Qk = {
      "./combat_1.png": 66006,
      "./dungeon_crumbling_crypt.png": 66011,
      "./dungeon_frozen_hollow.png": 66013,
      "./dungeon_wildwood_grove.png": 66016,
      "./dungeons.png": 66020,
      "./farming_1.png": 66023,
      "./fishing_1.png": 66028,
      "./hub.png": 66035,
      "./island.png": 66040,
      "./mining_1.png": 66043,
      "./mining_1_bridge.png": 66052,
      "./mining_1_gallery.png": 66055,
      "./mining_1_hollow.png": 66060,
      "./mining_1_village.png": 66067
    };

    function hk(kk) {
      var mk = ck(kk);
      return Gk(mk)
    }

    function ck(kk) {
      if (!Gk.o(Qk, kk)) {
        var mk = new Error("Cannot find module '" + kk + "'");
        throw mk.code = "MODULE_NOT_FOUND", mk
      }
      return Qk[kk]
    }
    hk.keys = function() {
      return Object.keys(Qk)
    }, hk.resolve = ck, kk.exports = hk, hk.id = 65997
  },
  42350: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk,
      g: () => lk,
      i: () => nk,
      j: () => qk,
      l: () => Mk,
      o: () => pk,
      q: () => gk
    });
    var Qk = Gk(39111),
      hk = Gk(4287),
      ck = Gk(4290),
      xk = Gk(12767),
      Hk = Gk(1905),
      Jk = Gk(6615),
      dk = Gk(68),
      Zk = Gk(87),
      jk = Gk(1322);

    function Mk() {
      var kk;
      return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
        children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function nk(kk) {
      var mk;
      let {
        show: Gk
      } = kk;
      (0, Hk.k)(hk.f, (0, hk.D)());
      const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
      return (0, dk.useEffect)((() => {
        var kk;
        Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
      }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
        showing: Gk,
        globallyUniqueKey: "clientGameMenu",
        children: null === Jk || void 0 === Jk ? void 0 : Jk.content
      })
    }
    const ek = new Map;

    function Xk(kk) {
      let mk = ek.get(kk);
      return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
    }

    function Uk(kk) {
      let {
        placement: mk = "bottom"
      } = kk;
      const Gk = (0, dk.useRef)(null);
      return (0, dk.useLayoutEffect)((() => Xk(mk).claim(Gk.current)), [mk]), (0, jk.jsx)("div", {
        ref: Gk,
        id: `clientGameHud-${mk}`,
        style: {
          display: "contents"
        }
      })
    }

    function gk(kk) {
      return (0, Jk.i)(Xk(kk))
    }

    function lk(kk) {
      let {
        children: mk,
        placement: Gk = "bottom"
      } = kk;
      const Qk = gk(Gk);
      return Qk ? (0, Zk.createPortal)(mk, Qk) : null
    }
    const pk = new Jk.e;

    function qk() {
      const kk = (0, Jk.i)(pk);
      return (0, jk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, jk.jsx)(Uk, {
          placement: "topCentre"
        })
      })
    }
  },
  7829: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk,
      h: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(1424),
      Hk = Gk(7834),
      Jk = Gk(2548),
      dk = Gk(4249),
      Zk = Gk(7837),
      jk = Gk(1322);
    const Mk = new WeakMap;
    let nk = 0;

    function ek(kk) {
      let mk = Mk.get(kk);
      return void 0 === mk && (mk = nk++, Mk.set(kk, mk)), mk
    }

    function Xk(kk) {
      let {
        piece: mk
      } = kk;
      return "space" === mk.kind ? (0, jk.jsx)(jk.Fragment, {
        children: mk.text
      }) : (0, jk.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${mk.delayMs}ms`
        },
        children: (0, jk.jsx)(Hk.b, {
          text: "icon" === mk.kind ? `[[${mk.icon}]]` : mk.text
        })
      })
    }

    function Uk(kk) {
      let {
        display: mk
      } = kk;
      const {
        selectedLanguage: Gk
      } = (0, xk.F)(), Qk = (0, ck.useMemo)((() => (0, Zk.b)((0, Zk.c)(mk).plan.pieces)), [mk, Gk.code]);
      return (0, jk.jsxs)("div", {
        className: hk()("Dialogue", {
          DialogueAnimateIn: !1 !== mk.animateIn
        }),
        children: [mk.speakerName && (0, jk.jsx)(Jk.d, {
          text: mk.speakerName,
          className: "DialogueSpeaker"
        }), (0, jk.jsx)("p", {
          className: "DialogueLine",
          children: Qk.map(((kk, mk) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, jk.jsx)("span", {
            className: "DialogueGlue",
            children: kk.map(((kk, mk) => (0, jk.jsx)(Xk, {
              piece: kk
            }, mk)))
          }, mk)))
        })]
      })
    }
    const gk = (0, ck.memo)((function() {
      const kk = (0, dk.n)("dialogue");
      return (0, jk.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: kk && (0, jk.jsx)(Uk, {
          display: kk
        }, ek(kk))
      })
    }))
  },
  7834: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(2748),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        text: mk
      } = kk;
      const Gk = [];
      let Hk = "";
      return (0, hk.zc)(mk).forEach(((kk, mk) => {
        if ("string" === typeof kk || !(0, ck.d)(kk.icon)) return void(Hk += "string" === typeof kk ? kk : kk.icon);
        const hk = Math.max(0, Hk.trimEnd().search(/\S{1,12}$/));
        Gk.push((0, xk.jsxs)(Qk.Fragment, {
          children: [Hk.slice(0, hk), (0, xk.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Hk.slice(hk), (0, xk.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": kk.icon,
              children: (0, xk.jsx)(ck.b, {
                itemName: kk.icon,
                amount: 0
              })
            })]
          })]
        }, mk)), Hk = ""
      })), Gk.push(Hk), (0, xk.jsx)(xk.Fragment, {
        children: Gk
      })
    }
  },
  39111: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(6957),
      hk = Gk(6946);

    function ck(kk) {
      let {
        children: mk,
        showing: Gk,
        globallyUniqueKey: ck,
        alwaysMountChildren: xk = !1,
        doGameplayStartStopOnShow: Hk = !0,
        keepsMovement: Jk = !1
      } = kk;
      return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
    }
  },
  13034: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      C: () => Xk,
      E: () => Pk,
      I: () => Lk,
      K: () => ik,
      N: () => Uk,
      O: () => Sk,
      S: () => ek,
      e: () => Rk,
      f: () => Ck,
      j: () => nk,
      l: () => pk,
      o: () => qk,
      s: () => Zk,
      t: () => Jk,
      v: () => dk,
      y: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(5009),
      ck = Gk(4408),
      xk = Gk(27),
      Hk = Gk(6603);
    const Jk = 8,
      dk = "InGameHeaderContainer",
      Zk = "TopLeftStack",
      jk = `.${dk}, .${Zk}`,
      Mk = "TopRightElements",
      nk = "--InGameHeaderRowsHeight";

    function ek(kk, mk, Gk) {
      const Qk = new ResizeObserver((() => {
        const Qk = `${kk.offsetHeight}px`;
        mk.style.getPropertyValue(Gk) !== Qk && mk.style.setProperty(Gk, Qk)
      }));
      return Qk.observe(kk), () => {
        Qk.disconnect(), mk.style.removeProperty(Gk)
      }
    }
    const Xk = "TopRightAlerts";

    function Uk(kk) {
      const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const mk = document.querySelector(jk),
          Gk = document.querySelector(`.${Mk}`),
          Qk = () => {
            const Qk = kk.getBoundingClientRect(),
              hk = mk ? mk.getBoundingClientRect().right : 0,
              xk = Gk ? Gk.getBoundingClientRect().left : window.innerWidth,
              Hk = Qk.left < hk + Jk,
              dk = Qk.right > xk - Jk;
            ck(Hk || dk)
          };
        Qk();
        const hk = new ResizeObserver(Qk);
        return hk.observe(kk), mk && hk.observe(mk), Gk && hk.observe(Gk), () => {
          hk.disconnect()
        }
      }), [kk, mk]), Gk
    }
    const gk = `.InGameUi .${dk}, .InGameUi .${Zk}`,
      lk = [gk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pk = `.InGameUi .${Mk}`,
      qk = `${pk} .${Hk.b}`,
      Ck = "cornerPushed",
      Rk = 1e3;

    function Pk(kk, mk, Gk) {
      for (const Qk of Gk) mk.includes(Qk) || kk.observe(Qk);
      for (const Qk of mk) Gk.includes(Qk) || kk.unobserve(Qk);
      return Gk
    }

    function Lk(kk, mk) {
      return Ik(kk).some((kk => Tk(kk, mk)))
    }

    function ik(kk, mk) {
      return Ik(kk).some((kk => {
        var Gk;
        return kk.getBoundingClientRect().bottom > mk.top && 0 !== (null === (Gk = kk.closest(`.${Hk.i}-exit`)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().height) && Tk(kk, mk)
      }))
    }

    function Ik(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
    }

    function Tk(kk, mk) {
      const Gk = kk.getBoundingClientRect(),
        Qk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return Gk.width > 0 && mk.left < Gk.right - Qk + Jk && mk.right > Gk.left - Qk - Jk
    }
    const vk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Sk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Hk, dk] = (0, Qk.useState)(vk), Zk = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        if (!kk) return;
        const Qk = new ResizeObserver((() => {
          ek()
        }));
        Qk.observe(kk), mk && mk !== kk && Qk.observe(mk);
        let Hk = [],
          jk = null;

        function Mk(kk, mk, Gk) {
          dk((Qk => Qk.top === kk && Qk.bottom === mk && Qk.belowToasts === Gk ? Qk : {
            top: kk,
            bottom: mk,
            belowToasts: Gk
          }))
        }

        function nk(kk) {
          var Gk, Qk;
          const hk = null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : 0;
          return Math.ceil(kk + Jk / 2) - Math.round(hk)
        }

        function ek() {
          var mk;
          const ck = kk.getBoundingClientRect(),
            xk = Math.ceil(ck.bottom),
            dk = function() {
              var kk, mk;
              const Gk = lk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              jk = hk ? document.querySelector(qk) : null;
              const ck = null === (kk = jk) || void 0 === kk ? void 0 : kk.closest(pk),
                xk = null === (mk = jk) || void 0 === mk ? void 0 : mk.closest(`.${Xk}`);
              return Hk = Pk(Qk, Hk, jk && ck && xk ? [...Gk, jk, ck, xk] : Gk), Gk
            }(),
            Zk = function(kk) {
              if (!jk) return null;
              const mk = jk.getBoundingClientRect();
              return mk.height <= 0 ? null : Lk(jk, kk) ? nk(mk.bottom) : null
            }(ck),
            ek = dk.filter((kk => {
              const mk = kk.getBoundingClientRect();
              return mk.width > 0 && mk.height > 0 && ck.left < mk.right + Jk && ck.right > mk.left - Jk
            }));
          if (0 === ek.length && !Gk) return void Mk(null, xk, Zk);
          const Uk = dk.find((kk => kk.matches(gk)));
          Mk(nk(Math.max(null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.getBoundingClientRect().bottom) && void 0 !== mk ? mk : 0, ...ek.map((kk => kk.getBoundingClientRect().bottom)))), xk, Zk)
        }
        Zk.current = ek;
        const Uk = setInterval(ek, Rk);
        ek(), window.addEventListener("resize", ek);
        const Ck = (0, xk.n)(ck.d, ek);
        return () => {
          Zk.current = null, Qk.disconnect(), clearInterval(Uk), window.removeEventListener("resize", ek), Ck()
        }
      }), [kk, mk, Gk, hk]), (0, Qk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
      }), [Hk.top, Hk.belowToasts]), Hk
    }
  },
  12767: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => hk
    });
    let Qk = null;
    const hk = function(kk) {
        const mk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Qk = mk, () => {
          Qk === mk && (Qk = null)
        }
      },
      ck = () => {
        var kk;
        return null !== (kk = Qk) && void 0 !== kk && kk.canCycle() ? Qk.cycle : null
      }
  },
  65720: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    class Qk {
      constructor(kk, mk, Gk) {
        this.Ij = kk, this.beforeOpen = mk, this.afterClose = Gk, this.open = !1, this.Xe = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Xe && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(kk) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(kk)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Xe = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
      }
    }
  },
  65348: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      SkyblockEntityFacing: () => Hk,
      needsSkyblockEntityFacing: () => xk
    });
    var Qk = Gk(741),
      hk = Gk(3922),
      ck = Gk(54215);

    function xk(kk, mk) {
      if (kk.metaInfo === Qk.d || "Iron Guardian" === kk.type || "Gold Guardian" === kk.type) return !0;
      if ("Pig" === kk.type) return "sitting" === kk.pose;
      if ("Person" !== kk.meshKind || void 0 === kk.meshOpts) return !1;
      let Gk = null === mk || void 0 === mk ? void 0 : mk.get(kk.meshOpts);
      if (void 0 === Gk) {
        var ck, xk;
        const Qk = (0, hk.h)(kk);
        Gk = !1, "pig_napoleon" === (null === Qk || void 0 === Qk || null === (ck = Qk.opts.textures) || void 0 === ck ? void 0 : ck.head) ? Gk = !0 : "npc_pig_head" === (null === Qk || void 0 === Qk || null === (xk = Qk.opts.textures) || void 0 === xk ? void 0 : xk.head) && (Gk = "sitting" === Qk.opts.pose || "sitting"), mk && (mk.size >= 256 && mk.clear(), mk.set(kk.meshOpts, Gk))
      }
      return "sitting" === Gk ? "sitting" === kk.pose : Gk
    }(0, ck.g)("skyblock", ((kk, mk) => {
      mk.setFacingTolerance(xk(kk) ? 0 : null)
    }));
    class Hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = kk, this.alsoVisit = mk, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = kk => {
          var mk;
          const Gk = this.api.getEntityInfo(kk);
          Gk && (xk(Gk, this.meshFacingCache) && (this.api.setFacingTolerance(kk, 0), this.nextFacing.add(kk)), null === (mk = this.alsoVisit) || void 0 === mk || mk.call(this, kk, Gk))
        }
      }
      kM() {
        const {
          api: kk
        } = this, mk = this.nextFacing;
        kk.forEachEntity(this.visit);
        for (const Gk of this.facing) mk.has(Gk) || kk.setFacingTolerance(Gk, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = mk
      }
      dispose() {
        for (const kk of this.facing) this.api.setFacingTolerance(kk, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65995: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => EH
    });
    var Qk = Gk(45253);
    const hk = "island";
    var ck = Gk(65982);

    function xk(kk, mk, Gk) {
      const Qk = "local" === mk,
        xk = kk.background,
        Jk = mk => xk ? (0, ck.d)(mk[0] - kk.mapOrigin[0], mk[2] - kk.mapOrigin[2], xk.bounds) : [50, 50],
        dk = (kk.insideDungeon ? [] : kk.landmarks).map((kk => {
          var mk, Qk;
          return {
            id: kk.id,
            name: Gk(kk.visited && kk.nameKey ? null !== (mk = kk.mapLabelKey) && void 0 !== mk ? mk : kk.nameKey : "skyblockGame:mapUnknown"),
            icon: kk.visited && null !== (Qk = kk.icon) && void 0 !== Qk ? Qk : "unknown",
            visited: kk.visited,
            current: !1,
            position: Jk(kk.position),
            travelKind: "landmark",
            travelId: kk.id
          }
        })),
        Zk = kk.zones.map((mk => {
          var Qk;
          return {
            id: mk.id,
            name: Gk(mk.visited && mk.nameKey ? mk.nameKey : "skyblockGame:mapUnknown"),
            icon: mk.visited && null !== (Qk = mk.icon) && void 0 !== Qk ? Qk : "unknown",
            visited: mk.visited,
            current: mk.id === kk.zoneId,
            position: mk.position,
            thumbnail: mk.visited ? mk.id : void 0,
            travelKind: "zone",
            travelId: mk.id
          }
        })),
        jk = kk.insideDungeon || !xk ? [] : kk.portals.map((kk => {
          var mk;
          return {
            id: kk.id,
            name: Gk(null !== (mk = kk.nameKey) && void 0 !== mk ? mk : "skyblockGame:mapUnknown"),
            icon: kk.visited ? "dungeons" === kk.destination ? "portal_orange" : "portal" : "unknown",
            visited: kk.visited,
            current: !1,
            position: Jk(kk.position),
            colour: kk.colour,
            travelKind: "zone",
            travelId: kk.destination
          }
        })),
        Mk = Qk ? dk : Zk,
        nk = Mk.filter((kk => kk.visited)).length,
        ek = xk ? (xk.bounds.mapMaxX - xk.bounds.mapMinX) / (xk.bounds.mapMaxZ - xk.bounds.mapMinZ) : 2,
        Xk = xk ? JSON.stringify([xk.bounds, kk.mapOrigin]) : "";
      return {
        local: Qk,
        points: Mk,
        portals: Qk ? jk : [],
        progress: Mk.length ? Gk("skyblockGame:mapDiscovered", {
          current: String(nk),
          total: String(Mk.length)
        }) : null,
        percent: Mk.length ? 100 * nk / Mk.length : 0,
        canTravel: [...Mk, ...Qk ? jk : []].some((kk => kk.visited && !kk.current)),
        noLandmarks: Qk && !kk.insideDungeon && 0 === dk.length,
        background: xk ? {
          imageKey: xk.imageKey,
          fallbackImageKey: kk.zoneId,
          geometryKey: Xk,
          label: Gk(xk.labelKey),
          colour: xk.backgroundColour,
          ratio: ek
        } : null,
        connections: Hk(kk.zones),
        minimap: xk ? {
          imageKey: xk.imageKey,
          fallbackImageKey: kk.zoneId,
          geometryKey: Xk,
          label: Gk(xk.labelKey),
          colour: xk.backgroundColour,
          caption: Gk(kk.zoneId === hk ? "skyblockGame:zoneIsland" : xk.labelKey),
          width: (xk.bounds.mapMaxX - xk.bounds.mapMinX) / xk.minimapSpan * 100 + "%",
          height: (xk.bounds.mapMaxZ - xk.bounds.mapMinZ) / xk.minimapSpan * 100 + "%",
          markers: [...dk, ...jk]
        } : null
      }
    }

    function Hk(kk) {
      const mk = new Set;
      return kk.flatMap((Gk => Gk.connections.flatMap((Qk => {
        const hk = kk.find((kk => kk.id === Qk)),
          ck = [Gk.id, Qk].sort().join("|");
        return !hk || mk.has(ck) ? [] : (mk.add(ck), [{
          id: `${Gk.id}-${Qk}`,
          start: Gk.position,
          end: hk.position,
          explored: Gk.visited && hk.visited
        }])
      }))))
    }
    var Jk = Gk(65720);
    class dk extends Jk.e {}
    const Zk = "skyblockMapView";
    class jk extends dk {
      constructor(kk, mk, Gk) {
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(kk, hk, ck), this.requestTravel = mk, this.translate = Gk, this.now = xk, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = kk => {
          this.tab = kk, this.feedbackKey = "", this.emit()
        }, this.travel = (kk, mk) => {
          if (!this.map || this.pending || this.Xe) return;
          const Gk = ("zone" === kk ? this.map.zones : this.map.landmarks).find((kk => kk.id === mk));
          if (Gk) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Gk && !Gk.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Gk.visited)
              if ("zone" === kk && mk === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Gk = ++this.nextRequestId;
                this.pending = {
                  requestId: Gk,
                  expiresAt: this.now() + Qk.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: kk,
                  mapTravelTargetId: mk,
                  mapTravelRequestId: Gk
                })
              }
            else this.feedbackKey = "skyblockGame:mapVisitFirst";
            this.emit()
          }
        }
      }
      getEntities() {
        return this.entities
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      fj(kk) {
        var mk;
        if (!this.Xe)
          if ("entities" !== kk.kind)
            if ("open" !== kk.kind) {
              var Gk, Qk;
              if ("snapshot" === kk.kind)(null === (Gk = kk.snapshot) || void 0 === Gk ? void 0 : Gk.zoneId) !== (null === (Qk = this.map) || void 0 === Qk ? void 0 : Qk.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = kk.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === kk.kind) {
                var hk;
                kk.requestId === (null === (hk = this.pending) || void 0 === hk ? void 0 : hk.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (kk.requestId === (null === (mk = this.pending) || void 0 === mk ? void 0 : mk.requestId)) {
                var ck;
                this.pending = null, this.feedbackKey = null !== (ck = kk.errorKey) && void 0 !== ck ? ck : "", null === kk.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = kk.entities
      }
      kM() {
        this.pending && this.now() >= this.pending.expiresAt && (this.pending = null, this.feedbackKey = "skyblockGame:mapTravelTimeout", this.emit())
      }
      dispose() {
        this.map = null, this.pending = null, super.dispose()
      }
      isEnabled() {
        return null !== this.map
      }
      buildSnapshot() {
        return {
          presentation: this.map ? xk(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Mk = Gk(450);
    const nk = 67.5 * Math.PI / 180;

    function ek(kk, mk) {
      const Gk = Math.abs(kk);
      if (Gk > nk || mk.trackHalfWidth <= 0) return null;
      const Qk = mk.trackHalfWidth,
        hk = mk.screenHalfWidth / (mk.tanHalfFovX * Math.max(.5, Math.cos(mk.pitch))),
        ck = Math.min(Math.atan(.6 * Qk / hk), .75 * nk),
        xk = hk * Math.tan(ck);
      let Hk;
      if (Gk <= ck) Hk = hk * Math.tan(Gk);
      else {
        const kk = nk - ck,
          mk = Math.max(0, hk * kk / (Math.cos(ck) ** 2 * (Qk - xk)) - 1),
          Jk = (Gk - ck) / kk;
        Hk = xk + (Qk - xk) * (1 + mk) * Jk / (1 + mk * Jk)
      }
      return 50 + Math.sign(kk) * Hk * 50 / Qk
    }
    class Xk {
      constructor(kk, mk) {
        this.map = kk, this.visited = mk, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = mk ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const kk = this.map.getSnapshot().map;
        return !kk || kk.insideDungeon ? [] : kk.landmarks.filter((kk => kk.visited === this.visited)).map((kk => {
          var mk, Gk;
          return {
            id: `landmark:${kk.id}`,
            position: kk.position,
            icon: null !== (mk = kk.icon) && void 0 !== mk ? mk : "unknown",
            nameKey: null !== (Gk = kk.nameKey) && void 0 !== Gk ? Gk : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Uk {
      constructor(kk, mk, Gk, Qk) {
        this.map = kk, this.kind = mk, this.position = Gk, this.alive = Qk, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = mk, this.range = "enemy" === mk ? 48 : 64, this.limit = 12
      }
      zC(kk) {
        if ("enemy" !== this.kind || this.alive(kk.vc)) return this.position(kk.vc)
      }
      getPoints() {
        const kk = [];
        for (const Qk of this.map.getEntities()) {
          if (Qk.kind !== this.kind || "enemy" === this.kind && !this.alive(Qk.compassEntityId)) continue;
          const hk = this.position(Qk.compassEntityId);
          var mk, Gk;
          if (hk) kk.push({
            id: `${this.kind}:${Qk.compassEntityId}`,
            vc: Qk.compassEntityId,
            kind: this.kind,
            icon: null !== (mk = Qk.icon) && void 0 !== mk ? mk : Qk.npcSkin ? `npc_${Qk.npcSkin}` : this.kind,
            displayName: Qk.displayName,
            position: hk,
            nameKey: null !== (Gk = Qk.nameKey) && void 0 !== Gk ? Gk : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return kk
      }
    }
    class gk {
      constructor(kk) {
        this.map = kk, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const kk = this.map.getSnapshot().map;
        return !kk || kk.insideDungeon ? [] : kk.portals.map((kk => {
          var mk;
          return {
            id: "portal:" + kk.id,
            kind: "portal",
            position: kk.position,
            nameKey: null !== (mk = kk.nameKey) && void 0 !== mk ? mk : "skyblockGame:compassUnvisitedZone",
            icon: kk.visited ? "dungeons" === kk.destination ? "portal_orange" : "portal" : "unknown",
            colour: kk.colour
          }
        }))
      }
    }
    class lk {
      constructor(kk) {
        this.target = kk, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const kk = this.target();
        return kk ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: kk.position,
          nameKey: kk.nameKey
        }] : []
      }
    }

    function pk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.position;
      const hk = Qk[0] - mk[0],
        ck = Qk[2] - mk[2];
      return {
        ...kk,
        position: Qk,
        offset: Mk.d.computeShortestRotation(Gk, (0, Mk.pb)([hk, 0, ck])),
        distance: Math.hypot(hk, Qk[1] - mk[1], ck)
      }
    }
    let qk;

    function Ck(kk, mk) {
      var Gk;
      return (null === (Gk = qk) || void 0 === Gk ? void 0 : Gk.locale) !== mk && (qk = {
        locale: mk,
        near: new Intl.NumberFormat(mk, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(mk, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (kk < 10 ? qk.near : qk.far).format(kk)
    }
    class Rk {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(kk) {
        return this.providers.set(kk.id, kk), this.refreshAt = 0, () => {
          this.providers.get(kk.id) === kk && (this.providers.delete(kk.id), this.refreshAt = 0)
        }
      }
      frame(kk, mk, Gk) {
        if (Gk >= this.refreshAt) {
          this.refreshAt = Gk + 200, this.candidates = [];
          for (const mk of this.providers.values()) {
            if (!mk.enabled) continue;
            const Gk = mk.getPoints().map((mk => {
              const Gk = mk.position;
              return {
                point: mk,
                distance: Math.hypot(Gk[0] - kk[0], Gk[1] - kk[1], Gk[2] - kk[2])
              }
            })).filter((kk => kk.distance <= mk.range)).sort(((kk, mk) => kk.distance - mk.distance)).slice(0, mk.limit);
            for (const {
                point: kk
              }
              of Gk) this.candidates.push({
              provider: mk,
              point: kk
            })
          }
        }
        const Qk = [];
        for (const {
            point: hk,
            provider: ck
          }
          of this.candidates) {
          if (!ck.enabled) continue;
          const Gk = ck.zC ? ck.zC(hk) : hk.position;
          if (Gk) {
            const ck = pk(hk, kk, mk, Gk);
            Math.abs(ck.offset) <= nk && Qk.push(ck)
          }
        }
        return Qk
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Pk = Gk(4290),
      Lk = Gk(68);
    const ik = [{
        dailyRewardCoins: 1e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 3e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 4e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 5500,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 7e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 9e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 2
        }]
      }, {
        dailyRewardCoins: 25e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 3
        }, {
          dailyRewardItemName: "Diamond",
          dailyRewardItemAmount: 1
        }]
      }],
      Ik = ik.length;

    function Tk(kk) {
      return kk >= Ik ? 1 : kk + 1
    }
    const vk = "skyblockQuests",
      Sk = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      uk = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Dk(kk) {
      let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Gk = Math.max(0, Math.floor(kk)),
        Qk = Math.floor(Gk % 1e3 / 100),
        hk = Math.floor(Gk / 1e3),
        ck = hk % 60,
        xk = Math.floor(hk / 60),
        Hk = xk % 60,
        Jk = Math.floor(xk / 60),
        dk = kk => kk < 10 ? `0${kk}` : String(kk),
        Zk = mk ? `.${Qk}` : "";
      return Jk > 0 ? `${Jk}:${dk(Hk)}:${dk(ck)}${Zk}` : `${Hk}:${dk(ck)}${Zk}`
    }
    const ak = "skyblockDevQuests",
      wk = "none",
      Ek = {
        hub: {
          farming_1: {
            min: [4, 16, 90],
            max: [4, 18, 91],
            unlockedBlock: "Yellow Portal"
          },
          mining_1: {
            min: [95, 16, 2],
            max: [97, 18, 2],
            unlockedBlock: "Cyan Portal"
          },
          combat_1: {
            min: [207, 36, 49],
            max: [208, 38, 49],
            unlockedBlock: "Red Portal"
          },
          fishing_1: {
            min: [6, 20, 149],
            max: [6, 22, 150],
            unlockedBlock: "Blue Portal"
          }
        },
        combat_1: {
          tower_roof: {
            min: [202, 69, 151],
            max: [203, 71, 151],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          },
          tower_exit: {
            min: [202, 80, 133],
            max: [203, 82, 133],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          }
        }
      },
      Yk = "Compressed Messy Stone",
      Ok = {
        "Grass Block": "Useless Soil",
        "Pine Grass Block": "Useless Soil",
        "Jungle Grass Block": "Useless Soil",
        "Dry Grass Block": "Useless Soil",
        "Overgrown Grass Block": "Useless Soil",
        "Overgrown Pine Grass Block": "Useless Soil",
        "Overgrown Jungle Grass Block": "Useless Soil",
        "Overgrown Dry Grass Block": "Useless Soil",
        Dirt: "Messy Dirt",
        Sand: "Sandstone",
        Gravel: "Smooth Andesite"
      },
      Kk = ["Stone", "Diorite", "Andesite", "Granite"],
      bk = new Set(Kk),
      tk = (Object.keys(Ok), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Bk = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Nk(kk, mk) {
      const Gk = Math.floor(5 * kk / (2 * mk + 1));
      return Math.min(4, Math.max(0, Gk))
    }
    var Wk = Gk(767);
    var Vk = Gk(13324);
    var zk = Gk(65300),
      Ak = Gk(4287),
      yk = Gk(27),
      Fk = Gk(12999);
    const fk = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      rk = 1e3;

    function sk(kk) {
      return Math.max(0, kk)
    }

    function km(kk) {
      return 1 + .01 * sk(kk)
    }

    function mm(kk) {
      return 1 + .005 * sk(kk)
    }

    function Gm(kk) {
      return 1 + .005 * sk(kk)
    }

    function Qm(kk) {
      return .01 * sk(kk)
    }

    function hm(kk) {
      return 150 / (150 + sk(kk))
    }

    function cm(kk) {
      return 1 + .002 * sk(kk)
    }

    function xm(kk) {
      return Math.round(10 * kk) / 10
    }

    function Hm(kk, mk) {
      switch (kk) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: xm(100 * (mm(mk) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: xm(100 * (km(mk) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: xm(100 * (Gm(mk) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: xm(100 * Qm(mk))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: xm(100 * (1 - hm(mk)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: xm(100 * (cm(mk) - 1))
          }
      }
    }

    function Jm(kk) {
      return "farming" === kk ? 200 : 100
    }

    function dm(kk, mk) {
      if (!Number.isSafeInteger(kk) || kk < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Gk = Jm(mk),
        Qk = kk => function(kk, mk) {
          return Jm(kk) * mk * (mk + 1) / 2
        }(mk, kk);
      let hk = Math.min(rk, Math.floor((Math.sqrt(8 * kk / Gk + 1) - 1) / 2));
      return hk < rk && Qk(hk + 1) <= kk ? hk++ : Qk(hk) > kk && hk--, {
        totalXp: kk,
        level: hk,
        xpIntoLevel: kk - Qk(hk),
        xpForNextLevel: hk === rk ? null : Gk * (hk + 1)
      }
    }
    const Zm = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function jm(kk) {
      return Zm.has(kk)
    }
    const Mm = new Set(Mk.ib);

    function nm(kk) {
      return Mm.has(kk)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const em = {
        "Maple Log": 10,
        "Pine Log": 10,
        "Plum Log": 10,
        "Cedar Log": 10,
        "Aspen Log": 10,
        "Jungle Log": 10,
        "Palm Log": 10,
        "Pear Log": 10,
        "Cherry Log": 10,
        "Spectral Log": 10,
        "Mango Log": 10
      },
      Xm = {
        Stone: 2,
        Diorite: 18,
        Granite: 18,
        Andesite: 18,
        "Coal Ore": 10,
        "Iron Ore": 15,
        "Gold Ore": 20,
        "Diamond Ore": 30,
        "Moonstone Ore": 40,
        "Block of Coal": 15,
        "Block of Gold": 30
      },
      Um = {
        ...Xm,
        ...Object.fromEntries(Object.entries(tk).map((kk => {
          let [mk, Gk] = kk;
          return [mk, 9 * Xm[Gk]]
        })))
      },
      gm = {
        Watermelon: 10,
        Melon: 10,
        "Wheat|FreshlyGrown": 10,
        "Rice|FreshlyGrown": 10,
        "Corn Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|Lava|FreshlyGrown": 10,
        "Tomato Plant|FreshlyGrown": 10,
        "Tomato Plant|Top|FreshlyGrown": 10,
        "Carrot Plant|FreshlyGrown": 10,
        "Potato Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|Top|FreshlyGrown": 10,
        "Coffee Plant|FreshlyGrown": 10,
        "Lettuce Plant|FreshlyGrown": 10,
        "Cauliflower Plant|FreshlyGrown": 10,
        "Parsnip Plant|FreshlyGrown": 10,
        "Red Cabbage Plant|FreshlyGrown": 10,
        "Beetroot Plant|FreshlyGrown": 10
      },
      lm = {
        Wheatfish: 25,
        Darter: 25,
        "Sunset Minnow": 25,
        "Root Flounder": 25,
        "Greenfin Loach": 25,
        "Red Strongfish": 30,
        "Green Strongfish": 30,
        "Boomerang Fish": 30,
        Seahorse: 30,
        "Spined Stickleback": 30,
        "Moon Strongfish": 40,
        "Boulder Bass": 40,
        "Grass Snapper": 40,
        "Crystalized Wheatfish": 55,
        "Moonstone Pupfish": 55,
        "Reedglass Minnow": 35,
        "Mangrove Herring": 35,
        "Mudline Perch": 35,
        "Coastal Mullet": 35,
        "Reef Sardine": 35,
        "Root Perch": 40,
        "Aether Minnow": 40,
        "Driftwood Catfish": 45,
        "Tri-Pointed Needlefish": 70,
        "Threadfin Bream": 40,
        "Mudbelly Tilapia": 40,
        "Rotslab Eel": 40,
        "Polarflash Electron": 45,
        Hatchetfish: 45,
        "Mireback Carp": 50,
        "Blackwater Bream": 50,
        "Stone Grouper": 55,
        "Shadeback Ray": 60,
        "Glacial Silverfish": 60,
        "Moonlit Boomerang Fish": 90,
        "Murkborne Ray": 90,
        "Bamboo Catfish": 50,
        "Mossback Arapaima": 60,
        "Murk Stingray": 65,
        "Channel Sawfish": 70,
        "Boned Sturgeon": 75,
        Oarfish: 90,
        Snakehead: 160,
        "Eldertide Leviathan": 250,
        Pithead: 50,
        "Electric Eel": 60,
        "Shadow Darter": 60,
        "Abyss Carp": 65,
        "Nomai Moray": 75,
        "Silver Dragonfish": 80,
        "Giant Moray": 100,
        Coelacanth: 250,
        "Frost Herring": 60,
        "Permafrost Halibut": 70,
        "Glacial Lanternfish": 80,
        "Frozen Grenadier": 85,
        "Blackfin Icefish": 100,
        Moonfish: 120,
        "Alpha Moon Strongfish": 140,
        "Deepwater Lanternfish": 300,
        "Pearlescent Moonfish": 300,
        "Game Dev Fish": 50
      };
    const pm = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      qm = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Cm(kk) {
      return `rgb(${qm[kk].join(", ")})`
    }

    function om(kk, mk, Gk) {
      if (!Gk) return kk(mk);
      const Qk = {};
      for (const [hk, ck] of Object.entries(Gk)) Qk[hk] = "string" === typeof ck ? ck : kk(ck.translationKey);
      return kk(mk, Qk)
    }
    class Rm {
      constructor(kk, mk) {
        this.now = kk, this.getJournal = mk, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(kk) {
        const mk = Pm(kk);
        if (mk) this.pending.push(kk);
        else {
          const mk = this.pending.findIndex(Pm);
          this.pending.splice(-1 === mk ? this.pending.length : mk, 0, kk)
        }
        return (null === this.current || null !== this.followUp && !mk) && (this.advance(), !0)
      }
      setHeld(kk) {
        return this.held = kk, !kk && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      kM() {
        const kk = this.getJournal(),
          mk = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === mk ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === mk || void 0 === mk ? void 0 : mk.kind) && kk && kk.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === mk || void 0 === mk ? void 0 : mk.kind)) {
          const kk = this.findFollowUp(this.current);
          if ("step" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || kk.questId !== mk.questId || kk.step.id !== mk.step.id) return this.showFollowUp(kk, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(kk, mk, Gk) {
        var Qk, hk, ck, xk;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, kk, Gk);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, kk);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, kk, mk);
        const {
          questCompletionKind: Hk,
          questCompletionNameKey: Jk
        } = this.current, dk = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Zk = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, jk = "step" === (null === (Qk = this.followUp) || void 0 === Qk ? void 0 : Qk.kind) ? this.followUp : null, Mk = "explore" === (null === (hk = this.followUp) || void 0 === hk ? void 0 : hk.kind);
        let nk;
        return nk = Mk ? kk("skyblockGame:questExploreTitle") : null !== jk ? "quest" === Hk ? kk("skyblockGame:questNextQuestTitle", {
          quest: kk(jk.questNameKey)
        }) : kk("skyblockGame:questNextStepTitle") : kk("started" === Hk ? "skyblockGame:questStartedTitle" : "quest" === Hk ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Hk : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: nk,
          name: Mk ? mk("skyblockGame:questExploreName") : null !== jk ? om(mk, jk.step.nameKey, jk.step.nameParams) : om(mk, Jk, dk),
          description: Mk ? mk("skyblockGame:questExploreDescription") : null === jk ? null : om(mk, jk.step.descriptionKey, jk.step.descriptionParams),
          reward: null === this.followUp && Zk > 0 ? mk("skyblockGame:questCoinRewardSuffix", {
            amount: Zk.toLocaleString(Gk)
          }) : null,
          iconItem: null !== (ck = null === jk || void 0 === jk ? void 0 : jk.step.questIconItem) && void 0 !== ck ? ck : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== jk && (null === (xk = this.getJournal()) || void 0 === xk ? void 0 : xk.trackedQuestId) === jk.questId ? jk.step.nameKey : null
        }
      }
      getSkillLevelView(kk, mk, Gk) {
        let {
          skill: Qk,
          beforeLevel: hk,
          level: ck
        } = kk;
        const xk = Hm(Qk, hk),
          Hk = Hm(Qk, ck);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: mk(`skyblockGame:${Qk}`),
          name: mk("skyblockGame:skillLevelUp", {
            to: ck.toLocaleString(Gk)
          }),
          description: xk.percent === Hk.percent ? null : mk(`${Hk.translationKey}Change`, {
            before: xk.percent.toLocaleString(Gk),
            after: Hk.percent.toLocaleString(Gk)
          }),
          reward: null,
          iconItem: pm[Qk],
          accent: Cm(Qk),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(kk, mk) {
        let {
          landmarkNameKey: Gk
        } = kk;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: mk("skyblockGame:landmarkDiscovered"),
          name: mk(Gk),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(kk, mk, Gk) {
        let {
          titleKey: Qk,
          textKey: hk,
          params: ck = {},
          nameKeys: xk = {},
          iconItem: Hk = null
        } = kk;
        const Jk = {
          ...ck
        };
        for (const [dk, Zk] of Object.entries(xk)) Jk[dk] = mk(Zk);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: mk(Qk),
          name: Gk(hk, Jk),
          description: null,
          reward: null,
          iconItem: Hk,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var kk;
        if (null !== this.followUp) return 5600;
        switch (null === (kk = this.current) || void 0 === kk ? void 0 : kk.questCompletionKind) {
          case "quest":
            return 4800;
          case "started":
            return 4e3;
          case "skillLevel":
            return 3e3;
          case "landmark":
            return 3500;
          case "npcNote":
            return 8e3;
          default:
            return 2400
        }
      }
      showFollowUp(kk, mk) {
        null === kk || this.held ? this.advance() : (this.followUp = kk, this.token++, this.shownAt = this.now(), this.expiresAt = null !== mk && void 0 !== mk ? mk : this.shownAt + this.durationMs())
      }
      findFollowUp(kk) {
        var mk;
        const Gk = this.getJournal();
        if (!Gk || this.hasPendingQuestPopup() || Pm(kk)) return null;
        const Qk = "started" === kk.questCompletionKind ? Gk.active.some((mk => mk.id === kk.questCompletionQuestId)) : "quest" === kk.questCompletionKind ? Gk.completed.some((mk => mk.id === kk.questCompletionQuestId)) : [...Gk.active, ...Gk.completed].some((mk => mk.id === kk.questCompletionQuestId && mk.subquests.some((mk => mk.id === kk.questCompletionStepId && "completed" === mk.status))));
        if (!Qk) return null;
        if ("quest" === kk.questCompletionKind && 0 === Gk.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const hk = Gk.active.find((kk => kk.id === Gk.trackedQuestId)),
          ck = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.subquests.find((kk => "ready" === kk.status))) && void 0 !== mk ? mk : null === hk || void 0 === hk ? void 0 : hk.subquests.find((kk => "active" === kk.status));
        return ck ? {
          kind: "step",
          questId: hk.id,
          questNameKey: hk.nameKey,
          step: ck
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((kk => !Pm(kk)))
      }
      advance() {
        var kk;
        this.current = this.held ? null : null !== (kk = this.pending.shift()) && void 0 !== kk ? kk : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Pm(kk) {
      return Lm(kk.questCompletionKind)
    }

    function Lm(kk) {
      return "skillLevel" === kk || "landmark" === kk || "npcNote" === kk
    }
    var im = Gk(65756),
      Im = Gk(65815),
      Tm = Gk(65537),
      Sm = Gk(3938);
    const um = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Dm(kk) {
      const mk = new Sm.f(kk);
      return {
        radius: 45,
        squareness: 3,
        wobbles: um.map((kk => {
          let {
            lobes: Gk,
            amount: Qk
          } = kk;
          return {
            lobes: Gk[Math.floor(mk.next() * Gk.length)],
            amount: Qk[0] + mk.next() * (Qk[1] - Qk[0]),
            phase: 2 * mk.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function am(kk) {
      let {
        radius: mk,
        squareness: Gk,
        wobbles: Qk,
        samples: hk
      } = kk;
      const ck = [];
      for (let xk = 0; xk < hk; xk++) {
        const kk = 2 * Math.PI * xk / hk,
          Hk = Math.cos(kk),
          Jk = Math.sin(kk),
          dk = mk * (Math.abs(Hk) ** Gk + Math.abs(Jk) ** Gk) ** (-1 / Gk) * Qk.reduce(((mk, Gk) => {
            let {
              lobes: Qk,
              amount: hk,
              phase: ck
            } = Gk;
            return mk + hk * Math.sin(Qk * kk + ck)
          }), 1);
        ck.push(`${(50+dk*Hk).toFixed(2)} ${(50+dk*Jk).toFixed(2)}`)
      }
      return `M${ck.join("L")}Z`
    }
    var wm = Gk(4513);
    const Em = `${Gk(13034).y}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class Ym {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.terrain = null, this.searchAreaPath = {
          seed: "",
          d: ""
        }, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markerIcon = null, this.waypointMarkerSize = {
          width: 0,
          height: 0
        }, this.waypointInset = {
          x: 8,
          top: 8,
          bottom: 8
        }, this.viewport = {
          width: 0,
          height: 0
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Xe = !1, this.mountCompass = kk => {
          var mk;
          if (null === (mk = this.stopLayout) || void 0 === mk || mk.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !kk || this.Xe) return;
          const Gk = kk.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: kk,
            track: Gk,
            label: kk.querySelector(".SkyblockCompassLabel")
          }, Gk.replaceChildren();
          for (let hk = 0; hk < 4; hk++) {
            const kk = document.createElement("span");
            kk.className = "SkyblockCompassCardinal", Gk.appendChild(kk), this.cardinals.push(kk)
          }
          const Qk = (0, Tm.c)(Em, [kk], this.layout);
          this.stopLayout = () => {
            Qk(), Gk.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = kk => {
          this.terrain = this.Xe ? null : kk, this.render(this.frame)
        }, this.mountMinimapSearchArea = kk => {
          this.mountSearchArea("minimap", kk)
        }, this.mountMapSearchArea = kk => {
          this.mountSearchArea("map", kk)
        }, this.mountPlayer = kk => {
          this.player = this.Xe ? null : kk, this.render(this.frame)
        }, this.mountWaypoint = kk => {
          var mk, Gk;
          if (null === (mk = this.stopWaypoint) || void 0 === mk || mk.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !kk || this.Xe) return;
          const Qk = kk.querySelector(".SkyblockQuestWaypointMarker");
          Qk.replaceChildren((0, Im.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: kk,
            marker: Qk,
            clip: kk.querySelector(".SkyblockQuestWaypointTextClip"),
            text: kk.querySelector(".SkyblockQuestWaypointText"),
            label: kk.querySelector(".SkyblockQuestWaypointLabel"),
            distance: kk.querySelector(".SkyblockQuestWaypointDistance"),
            hint: kk.querySelector(".SkyblockQuestWaypointHint")
          };
          const hk = () => {
              this.waypointMarkerSize = {
                width: Qk.offsetWidth,
                height: Qk.offsetHeight
              }, this.waypointInset = {
                x: Qk.offsetWidth / 2 + 8,
                top: Qk.offsetHeight + 8,
                bottom: 8
              }
            },
            ck = new ResizeObserver((() => {
              hk(), this.render(this.frame)
            }));
          ck.observe(Qk, {
            box: "border-box"
          });
          const xk = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", xk), null === (Gk = window.visualViewport) || void 0 === Gk || Gk.addEventListener("resize", xk), this.stopWaypoint = () => {
            var kk;
            ck.disconnect(), window.removeEventListener("resize", xk), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", xk)
          }, xk(), hk(), this.render(this.frame)
        }, this.mountWaypointOrigin = kk => {
          var mk;
          if (null === (mk = this.stopWaypointOrigin) || void 0 === mk || mk.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = kk && !this.Xe ? Number(kk.dataset.notificationToken) : null, kk && !this.Xe && !(0, wm.c)()) {
            const mk = {
              nameKey: kk.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = mk;
            const Gk = () => {
                const Gk = kk.getBoundingClientRect();
                mk.x = (Gk.left + Gk.width / 2) / window.innerWidth * 100, mk.y = (Gk.top + Gk.height / 2) / window.innerHeight * 100
              },
              Qk = new ResizeObserver(Gk);
            Qk.observe(kk.parentElement), Qk.observe(kk), window.addEventListener("resize", Gk), this.stopWaypointOrigin = () => {
              Qk.disconnect(), window.removeEventListener("resize", Gk)
            }, Gk()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const kk = this.compass.root,
            mk = getComputedStyle(kk),
            Gk = getComputedStyle(document.documentElement),
            Qk = parseFloat(Gk.fontSize),
            hk = parseFloat(mk.getPropertyValue("--compass-icon-size")) * Qk,
            ck = "1" === mk.getPropertyValue("--compass-fit-top").trim(),
            xk = ck ? 1 : 8,
            Hk = Array.from(document.querySelectorAll(Em), (kk => {
              var mk;
              return (null !== (mk = kk.querySelector(".MiddleTextTop")) && void 0 !== mk ? mk : kk).getBoundingClientRect()
            })).filter((kk => kk.width > 0 && kk.height > 0));
          let Jk = (parseFloat(Gk.getPropertyValue("--notchTop")) || 0) + xk,
            dk = "";
          if (ck) {
            const mk = window.innerWidth / 2,
              Gk = kk.getBoundingClientRect().height,
              ck = [Jk, ...Hk.map((kk => Math.max(Jk, kk.bottom + xk)))].sort(((kk, mk) => kk - mk));
            for (const kk of ck) {
              let ck = mk - 8;
              for (const Qk of Hk) Qk.bottom + xk <= kk || Qk.top >= kk + Gk + xk || (ck = Math.min(ck, Qk.right <= mk ? mk - Qk.right - 8 : Qk.left - mk - 8));
              const Zk = 2 * ck - hk;
              if (Zk >= 16 * Qk) {
                dk = `${Zk}px`, Jk = kk;
                break
              }
            }
          }
          kk.style.maxWidth !== dk && (kk.style.maxWidth = dk);
          const Zk = kk.getBoundingClientRect(),
            jk = this.compassSize.trackHalfWidth;
          if (Zk.width > 0) {
            const kk = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: kk.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * hk / kk.width
          }
          if (!dk)
            for (const Mk of Hk) Mk.right > Zk.left - 8 && Mk.left < Zk.right + 8 && (Jk = Math.max(Jk, Mk.bottom + xk));
          kk.style.top = `${Jk}px`, this.compassSize.trackHalfWidth !== jk && this.render(this.frame)
        }
      }
      mountSearchArea(kk, mk) {
        this.searchAreas[kk] = this.Xe ? null : mk, this.render(this.frame)
      }
      render(kk) {
        if (this.Xe) return;
        if (this.frame = kk, this.compass && (Om(this.compass.root, !kk), kk)) {
          const mk = this.compassSize.trackHalfWidth / 50;
          kk.compass.cardinals.forEach(((kk, Gk) => {
            const Qk = this.cardinals[Gk];
            Qk.textContent !== kk.name && (Qk.textContent = kk.name), Om(Qk, kk.hidden), Qk.style.translate = kk.left * mk + "px"
          }));
          const Gk = new Set;
          kk.compass.markers.forEach(((Qk, hk) => {
            var ck;
            Gk.add(Qk.id);
            let xk = this.markers.get(Qk.id);
            xk || (xk = document.createElement("span"), xk.className = "SkyblockCompassMarker", this.markers.set(Qk.id, xk), this.compass.track.appendChild(xk)), xk.dataset.icon !== Qk.icon && (xk.dataset.icon = Qk.icon, xk.replaceChildren((0, Im.b)(Qk.icon))), xk.style.color = null !== (ck = Qk.colour) && void 0 !== ck ? ck : "", xk.style.translate = Qk.left * mk + "px", xk.style.zIndex = String(kk.compass.markers.length - hk), xk.title !== Qk.name && (xk.title = Qk.name)
          }));
          for (const [kk, Qk] of this.markers) Gk.has(kk) || (Qk.remove(), this.markers.delete(kk));
          this.compass.label.textContent !== kk.compass.label && (this.compass.label.textContent = kk.compass.label)
        }
        this.terrain && (Om(this.terrain, !(null !== kk && void 0 !== kk && kk.minimap)), null !== kk && void 0 !== kk && kk.minimap && (this.terrain.style.transform = kk.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", kk.minimap.iconRotation)));
        const mk = null === kk || void 0 === kk ? void 0 : kk.searchArea;
        for (const Gk of [this.searchAreas.minimap, this.searchAreas.map])
          if (Gk && (Om(Gk, !mk), mk)) {
            if (this.searchAreaPath.seed !== mk.shapeSeed && (this.searchAreaPath = {
                seed: mk.shapeSeed,
                d: am(Dm(mk.shapeSeed))
              }), Gk.dataset.shapeSeed !== mk.shapeSeed) {
              Gk.dataset.shapeSeed = mk.shapeSeed;
              for (const kk of Gk.querySelectorAll("path")) kk.setAttribute("d", this.searchAreaPath.d)
            }
            Gk.style.left = `${mk.left}%`, Gk.style.top = `${mk.top}%`, Gk.style.width = `${mk.width}%`, Gk.style.height = `${mk.height}%`
          } if (this.player && (Om(this.player, !(null !== kk && void 0 !== kk && kk.player) || kk.player.hidden), null !== kk && void 0 !== kk && kk.player && (this.player.style.left = `${kk.player.left}%`, this.player.style.top = `${kk.player.top}%`, this.player.style.setProperty("--map-player-rotation", kk.player.rotation))), this.waypoint) {
          const {
            root: mk,
            marker: Gk,
            clip: Qk,
            text: hk,
            label: ck,
            distance: xk,
            hint: Hk
          } = this.waypoint, Jk = !(null !== kk && void 0 !== kk && kk.waypoint) || null !== kk.waypoint.popupToken && kk.waypoint.popupToken !== this.waypointOriginToken;
          Om(mk, Jk);
          let dk = 1;
          const Zk = this.waypointLaunch;
          if (!Jk && Zk && kk.waypoint.nameKey === Zk.nameKey) {
            const kk = performance.now();
            Zk.startedAt ??= kk, dk = Math.min(1, Math.max(0, (kk - Zk.startedAt - 450) / 1e3)), Gk.style.opacity = String(Math.min(1, (kk - Zk.startedAt) / 150)), 1 === dk && (this.waypointLaunch = null)
          } else Gk.style.opacity = "", Zk && null !== Zk.startedAt && (this.waypointLaunch = null);
          if (mk.classList.toggle("Launching", dk < 1), null !== kk && void 0 !== kk && kk.waypoint) {
            const mk = this.waypointInset,
              Jk = "quest_talk" === kk.waypoint.markerIcon ? function(kk, mk, Gk) {
                if (!kk.text || null === kk.blockHeight || 0 === kk.nearness) return kk;
                const Qk = kk.blockHeight / 100 * Gk.height,
                  hk = -kk.nearness * (Km * Qk + mk.width / 2),
                  ck = kk.nearness * (bm * Qk + mk.height / 2);
                return {
                  ...kk,
                  text: {
                    x: kk.text.x + hk / Gk.width * 100,
                    y: kk.text.y + ck / Gk.height * 100
                  }
                }
              }(kk.waypoint, this.waypointMarkerSize, this.viewport) : kk.waypoint,
              jk = (0, im.e)(Jk, mk, this.viewport),
              Mk = dk * dk * (3 - 2 * dk),
              nk = dk < 1 ? Zk.x + (jk.x - Zk.x) * Mk : jk.x,
              ek = dk < 1 ? Zk.y + (jk.y - Zk.y) * Mk : jk.y;
            Gk.style.translate = `${nk}vw ${ek}vh`, Qk.style.clipPath = `inset(${mk.top}px ${mk.x}px ${mk.bottom}px)`, Om(hk, dk < 1 || !kk.waypoint.text), hk.style.opacity = String(1 - kk.waypoint.nearness), kk.waypoint.text && (hk.style.translate = `${kk.waypoint.text.x}vw ${kk.waypoint.text.y}vh`), ck.textContent !== kk.waypoint.name && (ck.textContent = kk.waypoint.name), this.markerIcon !== kk.waypoint.markerIcon && (this.markerIcon = kk.waypoint.markerIcon, Gk.replaceChildren((0, Im.b)(this.markerIcon))), xk.textContent !== kk.waypoint.distance && (xk.textContent = kk.waypoint.distance), Om(Hk, null === kk.waypoint.hint), null !== kk.waypoint.hint && Hk.textContent !== kk.waypoint.hint && (Hk.textContent = kk.waypoint.hint)
          }
        }
      }
      dispose() {
        var kk, mk;
        this.mountWaypointOrigin(null), this.render(null), null === (kk = this.stopLayout) || void 0 === kk || kk.call(this), this.stopLayout = null, null === (mk = this.stopWaypoint) || void 0 === mk || mk.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Xe = !0
      }
    }

    function Om(kk, mk) {
      kk.hidden !== mk && (kk.hidden = mk)
    }
    const Km = .55,
      bm = .6;
    var tm = Gk(65974);
    const Bm = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Nm {
      constructor(kk, mk, Gk, Qk) {
        this.map = kk, this.quests = mk, this.compass = Gk, this.display = new Ym, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Xe = !1, this.snapshot = null, this.texts = new Map, this.translate = Qk
      }
      setTranslator(kk, mk) {
        this.translate = kk, this.locale = mk, this.metresFormat = new Intl.NumberFormat(mk), this.texts.clear()
      }
      translateCached(kk, mk) {
        const Gk = void 0 === mk ? kk : `${kk} ${mk}`;
        let Qk = this.texts.get(Gk);
        return void 0 === Qk && (this.texts.size >= 500 && this.texts.clear(), Qk = this.translate(kk, void 0 === mk ? void 0 : {
          distance: mk
        }), this.texts.set(Gk, Qk)), Qk
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(kk, mk, Gk) {
        if (this.Xe) return;
        if (!kk) return this.snapshot = null, void this.display.render(null);
        const Qk = this.map.getSnapshot().map,
          hk = Gk.cameraHeading,
          xk = {
            ...this.display.compassSize,
            tanHalfFovX: Gk.tanHalfFovX,
            pitch: Gk.cameraPitch
          },
          Hk = [];
        if (Qk)
          for (const ck of this.compass.frame(kk, hk, mk)) {
            const kk = ek(ck.offset, xk);
            null !== kk && Hk.push({
              ...ck,
              left: kk
            })
          }
        const Jk = function(kk, mk) {
            const Gk = [],
              Qk = kk => "quest" === kk.kind ? kk.distance - 1 : kk.distance,
              hk = [...kk].sort(((kk, mk) => Qk(kk) - Qk(mk) || kk.id.localeCompare(mk.id)));
            for (const ck of hk) {
              let kk = !1;
              if ("quest" !== ck.kind)
                for (const Qk of Gk)
                  if (Math.abs(Qk.left - ck.left) < mk) {
                    kk = !0;
                    break
                  } kk || Gk.push(ck)
            }
            return Gk
          }(Hk, this.display.compassSpacing),
          dk = function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Gk = null;
            for (const Qk of kk) Math.abs(Qk.offset) <= mk && (!Gk || Qk.distance < Gk.distance || Qk.distance === Gk.distance && Math.abs(Qk.offset) < Math.abs(Gk.offset)) && (Gk = Qk);
            return Gk
          }(Jk),
          Zk = kk => {
            var mk;
            return null !== (mk = kk.displayName) && void 0 !== mk ? mk : this.translateCached(kk.nameKey)
          },
          jk = {
            compass: {
              markers: Jk.map((kk => ({
                id: kk.id,
                icon: kk.icon,
                colour: kk.colour,
                name: Zk(kk),
                left: kk.left
              }))),
              cardinals: tm.e.map((kk => {
                let {
                  name: mk,
                  bearing: Gk
                } = kk;
                const Qk = ek(Mk.d.computeShortestRotation(hk, Gk), xk);
                return {
                  name: mk,
                  left: null !== Qk && void 0 !== Qk ? Qk : 0,
                  hidden: null === Qk
                }
              })),
              label: dk ? `${Zk(dk)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Ck(dk.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Qk && void 0 !== Qk && Qk.background) {
          const mk = kk[0] - Qk.mapOrigin[0],
            Gk = kk[2] - Qk.mapOrigin[2],
            {
              rotation: xk,
              transform: Hk
            } = (0, ck.h)(mk, Gk, hk, Qk.background.bounds);
          jk.minimap = {
            transform: Hk,
            iconRotation: -xk + "rad"
          };
          const [Jk, dk] = (0, ck.d)(mk, Gk, Qk.background.bounds);
          jk.player = {
            left: Jk,
            top: dk,
            hidden: Jk < 0 || dk < 0 || Jk > 100 || dk > 100,
            rotation: -xk + "rad"
          }
        }
        const {
          waypoint: nk
        } = this.quests.getSnapshot();
        if ("search" === (null === nk || void 0 === nk ? void 0 : nk.questMarkerIcon) && null !== Qk && void 0 !== Qk && Qk.background) {
          const {
            bounds: kk
          } = Qk.background, [mk, Gk] = (0, ck.d)(nk.position[0] - Qk.mapOrigin[0], nk.position[2] - Qk.mapOrigin[2], kk);
          jk.searchArea = {
            left: mk,
            top: Gk,
            width: 6400 / (kk.mapMaxX - kk.mapMinX),
            height: 6400 / (kk.mapMaxZ - kk.mapMinZ),
            shapeSeed: nk.nameKey
          }
        }
        const Xk = this.quests.getNotificationSnapshot(),
          Uk = "completion" === (null === Xk || void 0 === Xk ? void 0 : Xk.phase) && !Lm(Xk.kind);
        if (nk && !Uk) {
          const mk = Math.hypot(...nk.position.map(((mk, Gk) => mk - kk[Gk]))),
            Qk = Math.round(mk),
            hk = "talk" === nk.questMarkerIcon ? Math.min(1, Math.max(0, (10 - mk) / 5)) : 0,
            ck = Gk.projectWorldPosToViewport(nk.position),
            xk = ck && Gk.projectWorldPosToViewport([nk.position[0], nk.position[1] - 1, nk.position[2]]);
          jk.waypoint = {
            ...Gk.projectWorldPosToScreenPos(nk.position),
            text: ck,
            nearness: hk * hk * (3 - 2 * hk),
            blockHeight: ck && xk ? xk.y - ck.y : null,
            name: this.translateCached(nk.nameKey),
            nameKey: nk.nameKey,
            markerIcon: nk.questMarkerIcon ? Bm[nk.questMarkerIcon] : "quest",
            popupToken: (null === Xk || void 0 === Xk ? void 0 : Xk.waypointNameKey) === nk.nameKey ? Xk.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Qk)),
            hint: "search" === nk.questMarkerIcon && Math.hypot(nk.position[0] - kk[0], nk.position[2] - kk[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = jk, this.display.render(jk)
      }
      dispose() {
        this.Xe = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Wm = "skyblockSkillsView";
    class Vm extends dk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Gk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk,
          Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          hk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => kk;
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = mk, this.translate = Gk, this.locale = Qk, this.itemName = hk, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, mk !== this.locale && (this.numberFormat = new Intl.NumberFormat(mk)), this.locale = mk, this.itemName = Gk, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(kk) {
        let mk = this.skillText.get(kk);
        return mk || (mk = {
          label: this.translate(`skyblockGame:${kk}`),
          description: this.translate(`skyblockGame:${kk}Description`)
        }, this.skillText.set(kk, mk)), mk
      }
      sources(kk) {
        if ("mining" === kk || "fishing" === kk) return this.buildSources(kk);
        let mk = this.sourceText.get(kk);
        return mk || (mk = this.buildSources(kk), this.sourceText.set(kk, mk)), mk
      }
      buildSources(kk) {
        const mk = this.translate;
        return "exploration" === kk ? [mk("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), mk("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === kk ? [mk("skyblockGame:logSource", {
          xp: this.number(em["Maple Log"])
        })] : "combat" === kk ? [mk("skyblockGame:creatureKillSource"), mk("skyblockGame:noEnvironmentalXp")] : "farming" === kk ? [mk("skyblockGame:cropSource", {
          xp: this.number(gm["Wheat|FreshlyGrown"])
        }), mk("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), mk("skyblockGame:noYoungCropXp")] : Object.entries("mining" === kk ? Um : lm).map((kk => {
          let [Gk, Qk] = kk;
          return mk("skyblockGame:itemXpSource", {
            item: this.itemName(Gk),
            xp: this.number(Qk)
          })
        }))
      }
      number(kk) {
        return this.numberFormat.format(kk)
      }
      benefit(kk, mk) {
        const Gk = Hm(kk, mk);
        return this.translate(Gk.translationKey, {
          bonus: this.number(Gk.percent)
        })
      }
      fj(kk) {
        if (!this.Xe) {
          if ("snapshot" === kk.kind) this.progress = kk.progress, this.pending.clear(), this.recent = null;
          else if ("award" === kk.kind && this.progress) {
            const {
              award: mk
            } = kk;
            this.progress = {
              ...this.progress,
              [mk.skill]: mk.after
            };
            for (const [kk, Qk] of this.pending) Qk.skill === mk.skill && this.pending.delete(kk);
            const Gk = mk.after.level > mk.before.level;
            this.recordGain(mk.skill, mk.amount, Gk ? ++this.nextLevelUpToken : null), Gk && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: mk.skill,
              beforeLevel: mk.before.level,
              level: mk.after.level
            })
          } else {
            if ("rejectBlock" === kk.kind) return void this.rejectBlock(kk.position);
            if ("open" === kk.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(kk, mk, Gk) {
        if (!this.progress || this.Xe || Gk) return;
        const Qk = function(kk, mk) {
          const Gk = kk.split("|")[0];
          return "Air" === mk || mk === `Barkless ${kk}` ? Object.hasOwn(em, Gk) ? {
            skill: "foraging",
            amount: em[Gk]
          } : "Air" !== mk ? null : Object.hasOwn(Um, kk) ? {
            skill: "mining",
            amount: Um[kk]
          } : jm(kk) ? {
            skill: "farming",
            amount: 10
          } : nm(kk) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(gm, kk) ? {
            skill: "farming",
            amount: gm[kk]
          } : Object.hasOwn(Ok, kk) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(mk, "Air");
        if (!Qk) return;
        const hk = kk.join(",");
        if (this.pending.has(hk)) return;
        const ck = this.predictedProgress(Qk.skill).totalXp + Qk.amount;
        Number.isSafeInteger(ck) && (this.pending.set(hk, {
          ...Qk,
          expires: this.now() + 2e3
        }), this.recordGain(Qk.skill, 0), this.emit())
      }
      rejectBlock(kk) {
        this.pending.delete(kk.join(",")) && this.emit()
      }
      kM() {
        if (this.Xe) return;
        let kk = !1;
        for (const [mk, Gk] of this.pending) Gk.expires <= this.now() && (this.pending.delete(mk), kk = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, kk = !0), kk && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(kk, mk) {
        var Gk, Qk;
        let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ck = (null === (Gk = this.recent) || void 0 === Gk ? void 0 : Gk.skill) === kk && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          xk = (null === (Qk = this.recent) || void 0 === Qk ? void 0 : Qk.skill) === kk && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: kk,
          confirmed: ck + mk,
          expires: this.now() + 3e3,
          levelUpToken: null !== hk && void 0 !== hk ? hk : xk
        }
      }
      pendingXp(kk) {
        let mk = 0;
        for (const Gk of this.pending.values()) Gk.skill === kk && (mk += Gk.amount);
        return mk
      }
      predictedProgress(kk) {
        const mk = this.progress[kk],
          Gk = this.pendingXp(kk);
        return Gk ? dm(mk.totalXp + Gk, kk) : mk
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var kk, mk, Gk;
        const Qk = this.progress ? fk.map((kk => {
            const mk = this.predictedProgress(kk);
            return {
              ...this.text(kk),
              icon: pm[kk],
              benefit: this.benefit(kk, mk.level),
              sources: this.sources(kk),
              id: kk,
              selected: kk === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(mk.level)
              }),
              xp: null === mk.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(mk.xpIntoLevel),
                target: this.number(mk.xpForNextLevel)
              }),
              percent: null === mk.xpForNextLevel ? 100 : Math.min(100, mk.xpIntoLevel / mk.xpForNextLevel * 100)
            }
          })) : [],
          hk = Qk.find((kk => {
            var mk;
            return kk.id === (null === (mk = this.recent) || void 0 === mk ? void 0 : mk.skill)
          })),
          ck = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Qk,
          detail: null !== (kk = Qk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
          overallLevel: this.progress ? fk.reduce(((kk, mk) => kk + this.predictedProgress(mk).level), 0) : null,
          hud: hk && ck > 0 ? {
            skill: hk,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(ck)
            }),
            levelUpToken: null !== (mk = null === (Gk = this.recent) || void 0 === Gk ? void 0 : Gk.levelUpToken) && void 0 !== mk ? mk : null,
            colour: Cm(hk.id)
          } : null
        }
      }
    }
    const zm = Math.max(1600, 600, 950) + 400,
      Am = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      ym = "skyblockQuestsView",
      Fm = "skyblockQuestNotificationView";
    class fm extends dk {
      constructor(kk, mk, Gk) {
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(kk, hk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = mk, this.translate = Gk, this.now = ck, this.locale = xk, this.publishNotification = Hk, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
          enabled: !1,
          open: !1,
          active: [],
          completed: [],
          completedExpanded: !1,
          detail: null,
          tracked: null,
          trackedStepPulse: 0,
          waypoint: null,
          compassTarget: null
        }, this.getNotificationSnapshot = () => this.notificationSnapshot, this.showTracked = () => {
          var kk, mk;
          this.selected = null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.trackedQuestId) && void 0 !== kk ? kk : null, this.show()
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const kk = this.snapshot.detail;
          !this.Xe && null !== kk && void 0 !== kk && kk.canTrack && (this.trackReplyDeadline = this.now() + Qk.c, this.requestTracking(kk.id), this.emit())
        }, this.viewDialogue = () => {
          const kk = this.snapshot.detail;
          var mk;
          kk && (null === (mk = this.onViewDialogue) || void 0 === mk || mk.call(this, kk.id))
        }, this.notifications = new Rm(ck, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var kk, mk;
        return null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.trackedQuestId) && void 0 !== kk ? kk : null
      }
      notify(kk) {
        !this.Xe && this.notifications.enqueue(kk) && this.emitNotification()
      }
      setNotificationsHeld(kk) {
        (this.notifications.setHeld(kk) || kk) && this.emitNotification()
      }
      kM() {
        var kk, mk;
        if (this.Xe) return;
        this.notifications.kM() && this.emitNotification();
        let Gk = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Gk = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Gk = !0);
        const Qk = rm(this.authoritative);
        null !== Qk && void 0 !== Qk && null !== (kk = Qk.questClock) && void 0 !== kk && kk.running && this.clockText(Qk) !== (null === (mk = this.snapshot.tracked) || void 0 === mk ? void 0 : mk.clock) && (Gk = !0), Gk && this.emit()
      }
      setTranslator(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = kk, this.locale = mk, this.emitNotification(), this.emit()
      }
      fj(kk) {
        if (!this.Xe)
          if ("completion" === kk.kind) this.notify(kk.questCompletion);
          else if ("landmark" === kk.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: kk.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === kk.kind) {
          var mk, Gk, Qk;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: kk.npcNoteTitleKey,
            textKey: kk.npcNoteTextKey,
            params: null !== (mk = kk.npcNoteParams) && void 0 !== mk ? mk : {},
            nameKeys: null !== (Gk = kk.npcNoteNameKeys) && void 0 !== Gk ? Gk : {},
            iconItem: null !== (Qk = kk.npcNoteIconItem) && void 0 !== Qk ? Qk : null
          })
        } else if ("open" === kk.kind) this.show();
        else if ("guidance" === kk.kind) this.waypoint = kk.waypoint, this.compassTarget = kk.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === kk.kind) {
          this.authoritative = kk.snapshot, this.notifications.kM() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const mk = this.trackedStepPulse;
          this.updateTrackedStepPulse(kk.snapshot), this.emit(), this.trackedStepPulse > mk && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Xe || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var kk;
        return null !== (kk = this.translateWithIcons) && void 0 !== kk ? kk : this.translate
      }
      clockText(kk) {
        const mk = kk.questClock;
        if (!mk) return null;
        const Gk = mk.elapsedMs + (mk.running ? this.now() - this.receivedAt : 0);
        return void 0 === mk.countdownFromMs ? Dk(Gk, !1) : Dk(1e3 * Math.ceil(Math.max(0, mk.countdownFromMs - Gk) / 1e3), !1)
      }
      updateTrackedStepPulse(kk) {
        var mk, Gk, Qk;
        const hk = rm(kk);
        if (!hk) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const ck = kk => hk.subquests.filter((mk => kk(mk.status))).map((kk => kk.id)),
          xk = ck((kk => "completed" === kk || "skipped" === kk)),
          Hk = ck((kk => "locked" !== kk)),
          Jk = (null === (mk = this.trackedSteps) || void 0 === mk ? void 0 : mk.questId) === hk.id && hk.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Jk) {
          const kk = xk.filter((kk => !Jk.finished.has(kk))),
            mk = ck((kk => "active" === kk || "ready" === kk)).filter((kk => !Jk.unlocked.has(kk)));
          kk.length > 0 && this.trackedStepPulse++, (kk.length > 0 || mk.length > 0) && (this.trackedChange = {
            finished: new Set(kk),
            unlocked: new Set(mk),
            expiresAt: this.now() + zm
          })
        } else {
          var dk;
          this.trackedStepPulse = (null === (dk = this.trackedSteps) || void 0 === dk ? void 0 : dk.questId) === hk.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: hk.id,
          progress: hk.progress,
          finished: new Set([...null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.finished) && void 0 !== Gk ? Gk : [], ...xk]),
          unlocked: new Set([...null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.unlocked) && void 0 !== Qk ? Qk : [], ...Hk])
        }
      }
      entry(kk, mk) {
        var Gk, Qk;
        const hk = kk.id === (null === (Gk = this.authoritative) || void 0 === Gk ? void 0 : Gk.trackedQuestId),
          ck = null !== this.trackReplyDeadline,
          xk = this.questTextTranslator(),
          Hk = kk.subquests.map((mk => {
            var Gk, Qk, ck, Hk, Jk, dk;
            const Zk = null !== (Gk = mk.handInNpcName) && void 0 !== Gk ? Gk : kk.giverName,
              jk = this.translate("skyblockGame:progress", {
                current: mk.progress.toLocaleString(this.locale),
                target: mk.target.toLocaleString(this.locale)
              }),
              Mk = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Zk ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [mk.status],
              nk = "active" === mk.status || "ready" === mk.status;
            return {
              id: mk.id,
              name: om(xk, mk.nameKey, mk.nameParams),
              description: om(xk, mk.descriptionKey, mk.descriptionParams),
              progress: jk,
              status: mk.status,
              statusLabel: Mk ? this.translate(Mk, {
                npc: Zk
              }) : jk,
              iconItem: nk && null !== (Qk = mk.questIconItem) && void 0 !== Qk ? Qk : null,
              barPercent: "active" === mk.status && mk.showsProgressBar ? Math.min(100, 100 * mk.progress / mk.target) : null,
              justFinished: hk && null !== (ck = null === (Hk = this.trackedChange) || void 0 === Hk ? void 0 : Hk.finished.has(mk.id)) && void 0 !== ck && ck,
              justUnlocked: hk && null !== (Jk = null === (dk = this.trackedChange) || void 0 === dk ? void 0 : dk.unlocked.has(mk.id)) && void 0 !== Jk && Jk
            }
          }));
        return {
          id: kk.id,
          name: om(xk, kk.nameKey, kk.nameParams),
          description: om(xk, kk.descriptionKey, kk.descriptionParams),
          progress: mk ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: kk.progress.toLocaleString(this.locale),
            target: kk.target.toLocaleString(this.locale)
          }),
          completed: mk,
          tracked: hk,
          selected: kk.id === this.selected,
          canTrack: !mk && !hk && !ck,
          trackLabel: this.translate(hk ? "skyblockGame:trackingQuest" : ck ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== kk.id,
          subquests: Hk,
          focusStep: null !== (Qk = Hk.find((kk => null !== kk.barPercent))) && void 0 !== Qk ? Qk : null,
          clock: this.clockText(kk)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk;
        const Zk = [...null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.active) && void 0 !== kk ? kk : [], ...null !== (Gk = null === (Qk = this.authoritative) || void 0 === Qk ? void 0 : Qk.completed) && void 0 !== Gk ? Gk : []];
        var jk, Mk, nk, ek;
        Zk.some((kk => kk.id === this.selected)) || (this.selected = null !== (jk = null !== (Mk = null === (nk = this.authoritative) || void 0 === nk ? void 0 : nk.trackedQuestId) && void 0 !== Mk ? Mk : null === (ek = Zk[0]) || void 0 === ek ? void 0 : ek.id) && void 0 !== jk ? jk : null);
        const Xk = null !== (hk = null === (ck = this.authoritative) || void 0 === ck ? void 0 : ck.active.map((kk => this.entry(kk, !1)))) && void 0 !== hk ? hk : [];
        Xk.sort(((kk, mk) => Number(mk.tracked) - Number(kk.tracked)));
        const Uk = null !== (xk = null === (Hk = this.authoritative) || void 0 === Hk ? void 0 : Hk.completed.map((kk => this.entry(kk, !0)))) && void 0 !== xk ? xk : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Xk,
          completed: Uk,
          completedExpanded: this.completedExpanded,
          detail: null !== (Jk = [...Xk, ...Uk].find((kk => kk.selected))) && void 0 !== Jk ? Jk : null,
          tracked: null !== (dk = Xk.find((kk => kk.tracked))) && void 0 !== dk ? dk : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function rm(kk) {
      var mk;
      return null !== (mk = null === kk || void 0 === kk ? void 0 : kk.active.find((mk => mk.id === kk.trackedQuestId))) && void 0 !== mk ? mk : null
    }
    const sm = "skyblockDungeonsView";
    class kG extends dk {
      constructor(kk, mk) {
        let Gk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = mk, this.locale = Gk, this.requestEnter = Qk, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const kk = this.pickerEntry(),
            mk = null === kk || void 0 === kk ? void 0 : kk.difficulties[this.pageIndex];
          void 0 !== mk && null !== mk.unlockedBoss && (this.close(), this.requestEnter(kk.id, mk.difficulty))
        }
      }
      setTranslator(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = kk, this.locale = mk, this.emit()
      }
      fj(kk) {
        var mk, Gk;
        if (!this.Xe) return "open" === kk.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== kk.kind ? "snapshot" === kk.kind && (this.authoritative = kk.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (mk = null === (Gk = this.pickerEntry()) || void 0 === Gk ? void 0 : Gk.difficulties.length) && void 0 !== mk ? mk : 1) - 1)), null === kk.snapshot && this.open ? this.close() : this.emit()) : this.choose(kk.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(kk) {
        var mk;
        const Gk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.dungeons.find((mk => mk.id === kk));
        void 0 !== Gk ? this.open && this.pickerDungeonId === kk || (this.pickerDungeonId = kk, this.pageIndex = Math.max(0, Gk.difficulties.findLastIndex((kk => null !== kk.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${kk}`)
      }
      turnTo(kk) {
        var mk, Gk;
        const Qk = null !== (mk = null === (Gk = this.pickerEntry()) || void 0 === Gk ? void 0 : Gk.difficulties.length) && void 0 !== mk ? mk : 0;
        kk < 0 || kk >= Qk || kk === this.pageIndex || (this.pageIndex = kk, this.emit())
      }
      pickerEntry() {
        var kk, mk;
        return null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.dungeons.find((kk => kk.id === this.pickerDungeonId))) && void 0 !== kk ? kk : null
      }
      difficulty(kk) {
        const mk = kk.completions > 0,
          Gk = null === kk.bestMs ? null : Dk(kk.bestMs);
        return {
          difficulty: kk.difficulty,
          label: this.translate(Sk[kk.difficulty]),
          colour: uk[kk.difficulty],
          beaten: mk,
          bestTime: Gk,
          completions: kk.completions,
          summary: mk ? [null === Gk ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Gk
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: kk.completions.toLocaleString(this.locale)
          })].filter((kk => null !== kk)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(kk) {
        const mk = kk.difficulties.map((kk => this.difficulty(kk))),
          Gk = mk.filter((kk => kk.beaten)).length;
        return {
          id: kk.id,
          name: this.translate(kk.nameKey),
          selected: kk.id === this.selected,
          beatenSummary: `${Gk} / ${mk.length}`,
          difficulties: mk
        }
      }
      picker() {
        const kk = this.pickerEntry();
        if (null === kk || 0 === kk.difficulties.length) return null;
        const mk = kk.difficulties.map(((mk, Gk) => {
          var Qk, hk, ck, xk;
          const Hk = mk.unlockedBoss,
            Jk = null === Hk ? this.lockedHint(kk, Gk) : null;
          return {
            ...this.difficulty(mk),
            unlocked: null !== Hk,
            bossName: null === Hk ? null : this.translate(Hk.bossNameKey),
            bossMobType: null !== (Qk = null === Hk || void 0 === Hk ? void 0 : Hk.bossMobType) && void 0 !== Qk ? Qk : null,
            bossMobVariation: null !== (hk = null === Hk || void 0 === Hk ? void 0 : Hk.bossMobVariation) && void 0 !== hk ? hk : null,
            lockedHint: null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.text) && void 0 !== ck ? ck : null,
            lockedHintHighlight: null !== (xk = null === Jk || void 0 === Jk ? void 0 : Jk.highlight) && void 0 !== xk ? xk : null,
            current: Gk === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(kk.nameKey),
          pages: mk,
          page: mk[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < mk.length - 1
        }
      }
      lockedHint(kk, mk) {
        var Gk, Qk, hk;
        if (0 === mk && "number" === typeof kk.combatLevelLock) {
          const mk = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: kk.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: mk,
            colour: Cm("combat"),
            icon: pm.combat
          })
        }
        const ck = null !== (Gk = null === (Qk = this.authoritative) || void 0 === Qk ? void 0 : Qk.dungeons) && void 0 !== Gk ? Gk : [],
          xk = mk > 0 ? kk : null !== (hk = ck[ck.indexOf(kk) - 1]) && void 0 !== hk ? hk : null,
          Hk = mk > 0 ? kk.difficulties[mk - 1] : null === xk || void 0 === xk ? void 0 : xk.difficulties[0];
        if (null === xk || void 0 === Hk) return null;
        const Jk = this.translate(xk.nameKey);
        if (null === Hk.unlockedBoss) return xk === kk ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Hk.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Jk
        }, Hk.difficulty);
        const dk = this.translate(Hk.unlockedBoss.bossNameKey);
        return xk === kk ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: dk
        }, Hk.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: dk,
            dungeon: Jk
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(kk, mk, Gk) {
        return this.hintHighlighting(kk, mk, "difficulty", {
          name: this.translate(Sk[Gk]),
          colour: uk[Gk],
          icon: null
        })
      }
      hintHighlighting(kk, mk, Gk, Qk) {
        let {
          name: hk,
          colour: ck,
          icon: xk
        } = Qk;
        const Hk = this.translate(kk, {
          ...mk,
          [Gk]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(kk, {
            ...mk,
            [Gk]: hk
          }),
          highlight: 2 === Hk.length ? {
            before: Hk[0],
            name: hk,
            after: Hk[1],
            colour: ck,
            icon: xk
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var kk, mk, Gk;
        const Qk = null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.dungeons) && void 0 !== kk ? kk : [];
        var hk, ck;
        Qk.some((kk => kk.id === this.selected)) || (this.selected = null !== (hk = null === (ck = Qk[0]) || void 0 === ck ? void 0 : ck.id) && void 0 !== hk ? hk : null);
        const xk = Qk.map((kk => this.entry(kk)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: xk,
          detail: null !== (Gk = xk.find((kk => kk.selected))) && void 0 !== Gk ? Gk : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const mG = ["mining", "farming", "foraging", "fishing", "combat"],
      GG = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      QG = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function hG() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      return mk.map(((kk, mk) => ({
        amount: kk,
        coins: GG[mk],
        xp: QG[mk]
      })))
    }
    const cG = hG(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      xG = hG(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      HG = hG(50, 100, 250, 500, 1e3, 2500, 5e3),
      JG = hG(25, 50, 100, 250, 500, 1e3),
      dG = hG(10, 25, 50, 100, 250, 500, 1e3),
      ZG = hG(1, 5, 10, 25, 50);

    function jG(kk, mk) {
      return {
        id: kk,
        category: "fishing",
        item: mk,
        drops: [mk],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dG
      }
    }
    const MG = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: xG
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: HG
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: HG
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: JG
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: JG
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: xG
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: cG
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: cG
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: cG
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: HG
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: xG
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: xG
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: xG
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: HG
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: HG
      }, jG("wheatfish", "Wheatfish"), jG("darter", "Darter"), jG("sunset_minnow", "Sunset Minnow"), jG("root_flounder", "Root Flounder"), jG("greenfin_loach", "Greenfin Loach"), jG("red_strongfish", "Red Strongfish"), jG("green_strongfish", "Green Strongfish"), jG("boomerang_fish", "Boomerang Fish"), jG("seahorse", "Seahorse"), jG("spined_stickleback", "Spined Stickleback"), jG("moon_strongfish", "Moon Strongfish"), jG("boulder_bass", "Boulder Bass"), jG("grass_snapper", "Grass Snapper"), jG("crystal_wheatfish", "Crystalized Wheatfish", ZG), jG("moonstone_pupfish", "Moonstone Pupfish", ZG), jG("reedglass_minnow", "Reedglass Minnow"), jG("mangrove_herring", "Mangrove Herring"), jG("mudline_perch", "Mudline Perch"), jG("coastal_mullet", "Coastal Mullet"), jG("reef_sardine", "Reef Sardine"), jG("root_perch", "Root Perch"), jG("driftwood_catfish", "Driftwood Catfish"), jG("aether_minnow", "Aether Minnow"), jG("needlefish", "Tri-Pointed Needlefish"), jG("threadfin_bream", "Threadfin Bream"), jG("mudbelly_tilapia", "Mudbelly Tilapia"), jG("rotslab_eel", "Rotslab Eel"), jG("polarflash_electron", "Polarflash Electron"), jG("mireback_carp", "Mireback Carp"), jG("blackwater_bream", "Blackwater Bream"), jG("stone_grouper", "Stone Grouper"), jG("shadeback_ray", "Shadeback Ray"), jG("glacial_silverfish", "Glacial Silverfish"), jG("hatchetfish", "Hatchetfish"), jG("moonlit_boomerang", "Moonlit Boomerang Fish"), jG("murkborne_ray", "Murkborne Ray"), jG("bamboo_catfish", "Bamboo Catfish"), jG("mossback_arapaima", "Mossback Arapaima"), jG("murk_stingray", "Murk Stingray"), jG("channel_sawfish", "Channel Sawfish"), jG("boned_sturgeon", "Boned Sturgeon"), jG("oarfish", "Oarfish"), jG("snakehead", "Snakehead", ZG), jG("eldertide_leviathan", "Eldertide Leviathan", ZG), jG("pithead", "Pithead"), jG("electric_eel", "Electric Eel"), jG("shadow_darter", "Shadow Darter"), jG("abyss_carp", "Abyss Carp"), jG("nomai_moray", "Nomai Moray"), jG("silver_dragonfish", "Silver Dragonfish"), jG("giant_moray", "Giant Moray"), jG("coelacanth", "Coelacanth", ZG), jG("frost_herring", "Frost Herring"), jG("permafrost_halibut", "Permafrost Halibut"), jG("glacial_lanternfish", "Glacial Lanternfish"), jG("frozen_grenadier", "Frozen Grenadier"), jG("blackfin_icefish", "Blackfin Icefish"), jG("moonfish", "Moonfish"), jG("alpha_strongfish", "Alpha Moon Strongfish"), jG("deep_lanternfish", "Deepwater Lanternfish", ZG), jG("pearlescent_moonfish", "Pearlescent Moonfish", ZG), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: xG
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: JG
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: JG
      }],
      nG = (new Map(MG.map((kk => [kk.id, kk]))), new Map),
      eG = new Map;
    for (const YH of MG) {
      for (const [kk, mk] of Object.entries(null !== (XG = YH.blocks) && void 0 !== XG ? XG : {})) {
        var XG;
        nG.set(kk, {
          collection: YH,
          amount: mk
        })
      }
      for (const kk of null !== (UG = YH.drops) && void 0 !== UG ? UG : []) {
        var UG;
        eG.set(kk, YH)
      }
    }

    function gG(kk, mk) {
      let Gk = 0;
      for (; Gk < kk.tiers.length && mk >= kk.tiers[Gk].amount;) Gk++;
      return Gk
    }
    const lG = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function pG(kk) {
      return lG[kk - 1]
    }
    const qG = "skyblockCollectionsView";
    class CG extends dk {
      constructor(kk, mk) {
        let Gk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => kk;
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = mk, this.locale = Gk, this.itemName = Qk, this.counts = null, this.category = "mining", this.selected = MG[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = kk => {
          this.category = kk, this.selected = this.inCategory(kk)[0].id, this.emit()
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, this.locale = mk, this.itemName = Gk, this.emit()
      }
      fj(kk) {
        if (!this.Xe)
          if ("collOpen" !== kk.kind) {
            (kk.collFull || null === this.counts) && (this.counts = new Map);
            for (const [mk, Gk] of kk.collCounts) this.counts.set(mk, Gk);
            this.emit()
          } else this.show()
      }
      dispose() {
        this.counts = null, super.dispose()
      }
      isEnabled() {
        return null !== this.counts
      }
      buildSnapshot() {
        var kk;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const mk = this.inCategory(this.category).map((kk => this.collectionView(kk))),
          Gk = MG.reduce(((kk, mk) => kk + this.tierOf(mk)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: mG.map((kk => this.categoryView(kk))),
          collections: mk,
          detail: null !== (kk = mk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Gk)
          })
        }
      }
      categoryView(kk) {
        const mk = this.inCategory(kk),
          Gk = mk.reduce(((kk, mk) => kk + this.tierOf(mk)), 0),
          Qk = mk.reduce(((kk, mk) => kk + mk.tiers.length), 0);
        return {
          id: kk,
          label: this.translate(`skyblockGame:${kk}`),
          icon: pm[kk],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Gk),
            target: this.number(Qk)
          }),
          selected: kk === this.category
        }
      }
      collectionView(kk) {
        var mk, Gk;
        const Qk = null !== (mk = this.counts.get(kk.id)) && void 0 !== mk ? mk : 0,
          hk = gG(kk, Qk),
          ck = null !== (Gk = kk.tiers[hk]) && void 0 !== Gk ? Gk : null,
          xk = 0 === hk ? 0 : kk.tiers[hk - 1].amount;
        return {
          id: kk.id,
          name: this.itemName(kk.item),
          icon: kk.item,
          selected: kk.id === this.selected,
          locked: 0 === Qk,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Qk)
          }),
          tier: 0 === hk ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(hk),
          percent: null === ck ? 100 : Math.min(100, (Qk - xk) / (ck.amount - xk) * 100),
          progress: null === ck ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Qk),
            target: this.number(ck.amount)
          }),
          nextReward: null === ck ? null : this.reward(kk, ck.coins, ck.xp)
        }
      }
      reward(kk, mk, Gk) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(mk),
          xp: this.number(Gk),
          skill: this.translate(`skyblockGame:${kk.category}`)
        })
      }
      tierLabel(kk) {
        return this.translate("skyblockGame:collectionTier", {
          tier: pG(kk)
        })
      }
      tierOf(kk) {
        var mk;
        return gG(kk, null !== (mk = this.counts.get(kk.id)) && void 0 !== mk ? mk : 0)
      }
      inCategory(kk) {
        return MG.filter((mk => mk.category === kk))
      }
      number(kk) {
        return kk.toLocaleString(this.locale)
      }
    }
    const oG = "skyblockPortalTransitView",
      RG = "skyblockPortalArrival";
    class PG {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Ij = kk, this.storage = mk, this.now = Gk, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      fj(kk) {
        const mk = {
          zoneNameKey: kk.transitZoneNameKey,
          variation: kk.transitZoneVariation,
          colour: kk.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(RG, mk), this.show("departure", mk.zoneNameKey, mk.colour, kk.transitDurationMs, kk.transitDurationMs + 1500, (() => {
          this.storage.removeItem(RG)
        }))
      }
      resumeArrival(kk) {
        const mk = this.storage.getItem(RG);
        this.storage.removeItem(RG), null === mk || mk.variation !== kk || this.now() - mk.departedAt > 3e4 || this.show("arrival", mk.zoneNameKey, mk.colour, 3200, 2e4)
      }
      finishArrival(kk) {
        var mk;
        "arrival" === (null === (mk = this.view) || void 0 === mk ? void 0 : mk.phase) && this.view.token === kk && (this.clearTimer(), this.view = null, this.Ij(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(kk, mk, Gk, Qk, hk, ck) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: kk,
          zoneNameKey: mk,
          colour: Gk,
          durationMs: Qk
        }, this.Ij(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Ij(null), null === ck || void 0 === ck || ck()
        }), hk)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const LG = "skyblockDailyRewardView",
      iG = "skyblockDailyRewardCoin";
    class IG {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Jk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Ij = kk, this.isBusy = mk, this.holdQuestPopups = Gk, this.onHeldCoinsChanged = Qk, this.onCoinLanded = hk, this.onStarted = ck, this.onFinished = xk, this.onItemLanded = Hk, this.now = Jk, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var kk, mk;
        return null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null
      }
      getHeldCoins() {
        var kk, mk;
        let Gk = 0;
        for (const Qk of this.held) Gk += Qk.coins;
        return Gk - (null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.released) && void 0 !== kk ? kk : 0)
      }
      fj(kk) {
        "dailyRewardClaimed" !== kk.kind ? (this.queue.push(kk), this.kM()) : this.held.push({
          coins: kk.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      kM() {
        const kk = this.now();
        if (null === this.playing) return this.releaseUnshown(kk), void this.startNext(kk);
        const mk = this.playing,
          Gk = kk - mk.startedAt,
          Qk = mk.view.flyingCoins,
          hk = function(kk, mk) {
            let Gk = 0;
            for (; Gk < mk && vG(Gk, mk) <= kk;) Gk++;
            return Gk
          }(Gk, Qk);
        if (hk !== mk.landed) {
          for (let kk = hk - mk.landed > 2 ? hk - 1 : mk.landed; kk < hk; kk++) this.onCoinLanded(kk, Qk);
          mk.landed = hk, mk.released = Math.round(mk.view.coins * hk / Qk), this.onHeldCoinsChanged()
        }
        for (; mk.itemsLanded < mk.view.items.length && 2e3 + 160 * mk.itemsLanded + 630 <= Gk;) this.onItemLanded(mk.itemsLanded), mk.itemsLanded++;
        Gk >= mk.view.durationMs && (this.finish(), this.startNext(kk))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Ij(null)
      }
      startNext(kk) {
        if (0 === this.queue.length || this.isBusy()) return;
        const mk = this.queue.shift();
        this.token++;
        const Gk = {
          token: this.token,
          day: mk.dailyRewardDay,
          coins: mk.dailyRewardCoins,
          items: mk.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: mk.dailyRewardDay === Ik ? 24 : 14
        };
        this.playing = {
          view: Gk,
          startedAt: kk,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Ij(Gk), this.onStarted(Gk)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ij(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(kk) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const mk = this.held.length;
        this.held = this.held.filter((mk => kk - mk.receivedAt < 6e4)), this.held.length !== mk && this.onHeldCoinsChanged()
      }
    }

    function TG(kk, mk) {
      return 450 + 715 * kk / (mk - 1)
    }

    function vG(kk, mk) {
      return TG(kk, mk) + 650
    }
    const SG = "skyblockMailboxView";
    class uG {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Ij = kk, this.isBusy = mk, this.onStarted = Gk, this.now = Qk, this.waiting = [], this.playing = null, this.token = 0, this.itemName = kk => kk
      }
      getSnapshot() {
        var kk, mk;
        return null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null
      }
      setItemName(kk) {
        this.itemName = kk
      }
      fj(kk) {
        this.waiting.push(...kk.mailLetters), this.kM()
      }
      kM() {
        const kk = this.now();
        null !== this.playing && kk - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ij(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(kk)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Ij(null)
      }
      start(kk) {
        const mk = this.waiting.slice(0, 3);
        this.token++;
        const Gk = {
          token: this.token,
          letters: mk.map((kk => this.toView(kk))),
          more: this.waiting.length - mk.length,
          durationMs: 4500 + 700 * mk.length
        };
        this.waiting = [], this.playing = {
          view: Gk,
          startedAt: kk
        }, this.Ij(Gk), this.onStarted(Gk)
      }
      toView(kk) {
        return {
          coins: kk.mailCoins,
          items: kk.mailItems.map((kk => {
            var mk;
            return {
              itemName: kk.mailItemName,
              amount: kk.mailItemAmount,
              label: null !== (mk = kk.mailItemLabel) && void 0 !== mk ? mk : this.itemName(kk.mailItemName)
            }
          })),
          reasonKey: kk.mailReasonKey,
          reasonParams: kk.mailReasonParams
        }
      }
    }
    const DG = "skyblockQuestGraphView",
      aG = "skyblockDevQuestJump";

    function wG(kk) {
      if (0 === kk.length) return "";
      const mk = [`M ${kk[0].x} ${kk[0].y}`];
      for (let Qk = 1; Qk < kk.length - 1; Qk++) {
        const Gk = kk[Qk + 1];
        mk.push(`Q ${kk[Qk].x} ${kk[Qk].y} ${(kk[Qk].x+Gk.x)/2} ${(kk[Qk].y+Gk.y)/2}`)
      }
      const Gk = kk[kk.length - 1];
      return mk.push(`L ${Gk.x} ${Gk.y}`), mk.join(" ")
    }

    function EG(kk, mk) {
      return kk < mk ? `${kk}|${mk}` : `${mk}|${kk}`
    }
    class YG extends dk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(kk, Gk, Qk), this.translate = mk, this.requestJump = hk, this.requestArrive = ck, this.storage = xk, this.now = Hk, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = kk => {
          kk !== this.hoveredId && (this.hoveredId = kk, this.emit())
        }, this.jump = kk => {
          this.close(), this.requestJump(kk)
        }
      }
      fj(kk) {
        if (!this.Xe)
          if ("graph" !== kk.kind) {
            if ("jumping" === kk.kind) {
              const mk = {
                questId: kk.graphQuestId,
                variation: kk.graphVariation,
                completes: kk.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(aG, mk)
            }
          } else {
            const mk = ++this.graphCount;
            Gk.e(164).then((() => Gk(9510))).then((Gk => {
              let {
                default: Qk
              } = Gk;
              this.Xe || mk !== this.graphCount || (this.layout = function(kk, mk, Gk) {
                var Qk, hk;
                const ck = new kk.graphlib.Graph;
                ck.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), ck.setDefaultEdgeLabel((() => ({})));
                const xk = new Set;
                for (const Zk of mk) xk.add(Zk.graphQuestId), ck.setNode(Zk.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Hk = Gk.filter((kk => xk.has(kk.graphFromId) && xk.has(kk.graphToId) && kk.graphFromId !== kk.graphToId)),
                  Jk = new Map;
                for (const Zk of [...Hk].sort(((kk, mk) => Number("awaits" === kk.graphEdgeKind) - Number("awaits" === mk.graphEdgeKind)))) {
                  const kk = EG(Zk.graphFromId, Zk.graphToId);
                  Jk.has(kk) || (Jk.set(kk, Zk), ck.setEdge(Zk.graphFromId, Zk.graphToId))
                }
                kk.layout(ck);
                const dk = ck.graph();
                return {
                  width: Math.ceil(null !== (Qk = dk.width) && void 0 !== Qk ? Qk : 0),
                  height: Math.ceil(null !== (hk = dk.height) && void 0 !== hk ? hk : 0),
                  nodes: mk.map((kk => {
                    var mk, Gk;
                    const Qk = ck.node(kk.graphQuestId);
                    return {
                      node: kk,
                      left: (null !== (mk = Qk.x) && void 0 !== mk ? mk : 0) - 95,
                      top: (null !== (Gk = Qk.y) && void 0 !== Gk ? Gk : 0) - 26
                    }
                  })),
                  edges: Hk.map((kk => {
                    var mk;
                    const Gk = Jk.get(EG(kk.graphFromId, kk.graphToId)),
                      Qk = null !== (mk = ck.edge(Gk.graphFromId, Gk.graphToId).points) && void 0 !== mk ? mk : [];
                    return {
                      edge: kk,
                      key: `${kk.graphFromId}|${kk.graphToId}|${kk.graphEdgeKind}`,
                      path: wG(Gk.graphFromId === kk.graphFromId ? Qk : [...Qk].reverse())
                    }
                  })),
                  plans: new Map(mk.map((kk => [kk.graphQuestId, new Set([kk.graphQuestId, ...kk.graphPlanIds])])))
                }
              }(Qk, kk.graphNodes, kk.graphEdges), this.show())
            })).catch((kk => {
              console.error("The quest graph could not be laid out", kk)
            }))
          }
      }
      resumeJump(kk) {
        const mk = this.storage.getItem(aG);
        this.storage.removeItem(aG), null === mk || mk.variation !== kk || this.now() - mk.departedAt > 6e4 || this.requestArrive(mk.questId, mk.completes)
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      dispose() {
        this.layout = null, this.hoveredId = null, super.dispose()
      }
      onClosed() {
        this.hoveredId = null
      }
      isEnabled() {
        return null !== this.layout
      }
      getPlan() {
        var kk, mk;
        return null !== (kk = null === this.hoveredId || null === (mk = this.layout) || void 0 === mk ? void 0 : mk.plans.get(this.hoveredId)) && void 0 !== kk ? kk : new Set
      }
      buildSnapshot() {
        const kk = this.layout;
        if (null === kk) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const mk = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: kk.width,
          height: kk.height,
          nodes: kk.nodes.map((kk => {
            let {
              node: Gk,
              left: Qk,
              top: hk
            } = kk;
            return {
              id: Gk.graphQuestId,
              name: this.translate(Gk.graphNameKey),
              detail: null === Gk.graphGiverName ? Gk.graphZoneId : `${Gk.graphGiverName} \xb7 ${Gk.graphZoneId}`,
              state: Gk.graphState,
              left: Qk,
              top: hk,
              inPlan: mk.has(Gk.graphQuestId),
              hovered: Gk.graphQuestId === this.hoveredId
            }
          })),
          edges: kk.edges.map((kk => {
            let {
              edge: Gk,
              key: Qk,
              path: hk
            } = kk;
            return {
              key: Qk,
              kind: Gk.graphEdgeKind,
              path: hk,
              inPlan: mk.has(Gk.graphFromId) && mk.has(Gk.graphToId)
            }
          })),
          planning: mk.size > 0
        }
      }
    }
    var OG = Gk(9901);
    const KG = 250,
      bG = 2150,
      tG = -2.8,
      BG = 2.2,
      NG = -27,
      WG = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      VG = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      zG = Math.round(50 + 1e3 * (VG.delay + VG.period / 2)),
      AG = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      yG = Array.from({
        length: 26
      }, ((kk, mk) => {
        const Gk = 2.39996 * mk,
          Qk = .5 + .618034 * mk % 1 * .23,
          hk = mk % 3 !== 2;
        return {
          rune: hk ? AG[7 * mk % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Gk)*Qk).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Gk)*Qk).toFixed(3)})`,
            "--spin": 40 * (mk % 5 - 2) + "deg",
            "--size": (hk ? 1 + mk % 4 * .2 : .3 + mk % 2 * .15) + "rem",
            "--duration": `${(1.8+7*mk%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*mk%3).toFixed(2)}s`
          }
        }
      }));

    function FG(kk, mk) {
      return Array.from({
        length: 30 + 3 * kk + (mk ? 10 : 0)
      }, ((kk, mk) => {
        const Gk = mk < 4,
          Qk = Gk ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          hk = Gk ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          ck = Gk ? 2.2 : .6 + Math.random(),
          xk = Gk ? .3 : Math.random() < .5 ? .16 : .24,
          Hk = Gk ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Qk,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${hk.toFixed(2)}rem`,
          "--length": `${ck.toFixed(2)}rem`,
          "--width": `${xk}rem`,
          "--duration": `${Math.round(Hk)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function fG(kk) {
      let {
        zeta: mk,
        period: Gk
      } = kk;
      const Qk = 2 * Math.PI / Gk;
      return {
        w: Qk,
        decay: mk * Qk / Math.sqrt(1 - mk * mk)
      }
    }
    let rG = !1;

    function sG() {
      if (rG) return;
      rG = !0;
      const kk = document.createElement("style");
      kk.textContent = function() {
        const kk = fG(WG),
          mk = fG(VG),
          Gk = mk => Math.exp(-kk.decay * mk) * Math.sin(kk.w * mk),
          Qk = Gk(Math.atan(kk.w / kk.decay) / kk.w),
          hk = .25,
          ck = 2.15,
          xk = Math.round(215),
          Hk = [];
        for (let Jk = 0; Jk <= xk; Jk++) {
          const kk = Jk / xk * ck;
          let dk = Math.sin(Math.min(kk, hk) / hk * Math.PI / 2) ** 2,
            Zk = 0,
            jk = 1,
            Mk = 1 - .2 * dk,
            nk = 1;
          if (kk >= hk) {
            const xk = kk - hk,
              Hk = Math.max(0, xk - .05);
            dk = Math.exp(-Hk / .05), Zk = Gk(Hk + WG.lead * (1 - Math.exp(-Hk / WG.rush))) / Qk;
            const Jk = Hk - VG.delay,
              ek = Jk <= 0 ? 0 : 1 - Math.exp(-mk.decay * Jk) * (Math.cos(mk.w * Jk) + mk.decay / mk.w * Math.sin(mk.w * Jk)),
              Xk = Math.max(0, (kk - 1.77) / (ck - 1.77));
            jk = (1 + (VG.to - 1) * ek) * (1 + .08 * Xk), Mk = 1.1 + 1.5 * Math.exp(-xk / .07) + .3 * Math.exp(-(((1e3 * xk - zG) / 100) ** 2)) + .8 * Xk, nk = 1 - Xk ** 1.5
          }
          const ek = .15 * dk + tG * Zk,
            Xk = -.1 * dk + BG * Zk,
            Uk = 3 * dk + NG * Zk;
          Hk.push(`${(Jk/xk*100).toFixed(3)}% { opacity: ${nk.toFixed(3)}; transform: translate(${ek.toFixed(3)}rem, ${Xk.toFixed(3)}rem) rotate(${Uk.toFixed(2)}deg) scale(${jk.toFixed(3)}); filter: brightness(${Mk.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Hk.join(" ")} }`
      }(), document.head.append(kk)
    }
    const kQ = "skyblockForgeView",
      mQ = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class GQ extends dk {
      constructor(kk, mk, Gk, hk, ck) {
        super(kk, Gk, hk), this.translate = mk, this.requestForge = ck, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (kk, mk) => {
          var Gk, Qk;
          null !== this.forging || (null !== (Gk = this.owned[(0, OG.p)(mk, kk)]) && void 0 !== Gk ? Gk : 0) <= 0 || (this.selected[kk] = this.selected[kk] === mk ? null : mk, this.status = null, null === (Qk = this.onPartSelected) || void 0 === Qk || Qk.call(this), this.emit())
        }, this.forge = kk => {
          var mk, Gk;
          const hk = this.selectedParts();
          if (null === hk || this.awaitingReply || null !== this.forging || !this.open) return;
          const ck = (0, OG.o)(hk);
          if (null === ck || ck.coalCost > this.coal) return;
          const xk = this.preview(ck),
            Hk = null !== (mk = null === (Gk = this.onForgeStarted) || void 0 === Gk ? void 0 : Gk.call(this, xk.tier, xk.named, kk)) && void 0 !== mk ? mk : () => {};
          if (this.dropArrival(), kk) {
            const kk = {
              id: ++this.forgeId,
              preview: xk,
              timers: [],
              stopSounds: Hk,
              landed: !1,
              reply: null
            };
            kk.timers.push(setTimeout((() => {
              kk.landed = !0, null !== kk.reply && (this.apply(kk.reply), kk.reply = null, this.emit())
            }), KG), setTimeout((() => {
              this.finishForge(kk)
            }), bG)), this.forging = kk
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Qk.c), this.emit(), this.requestForge(hk)
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        var mk;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.forgeMessageKind) return this.dropForge(), this.apply(kk), this.status = null, this.show(), void(null === (mk = this.onOpened) || void 0 === mk || mk.call(this));
        const Gk = this.forging;
        if (null !== Gk && null !== kk.forgeRefusalKey) this.dropForge();
        else if (null !== Gk && !Gk.landed) return void(Gk.reply = kk);
        this.apply(kk), this.emit()
      }
      apply(kk) {
        if (this.owned = kk.forgeOwnedParts, this.coal = kk.forgeCoalOwned, this.keepSelectionOwned("open" === kk.forgeMessageKind), null !== kk.forgeForgedSwordId) {
          var mk;
          const Gk = (0, OG.o)(kk.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.displayName) && void 0 !== mk ? mk : ""
            }
          }
        } else null !== kk.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: kk.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(kk) {
        var mk;
        this.forging = null;
        const Gk = this.selectedParts(),
          Qk = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: kk.id,
          sameSword: null !== Gk && (null === (mk = (0, OG.o)(Gk)) || void 0 === mk ? void 0 : mk.displayName) === kk.preview.name,
          timer: Qk
        }, this.emit()
      }
      dropForge() {
        const kk = this.forging;
        if (null !== kk) {
          this.forging = null;
          for (const mk of kk.timers) clearTimeout(mk);
          kk.stopSounds(), null !== kk.reply && this.apply(kk.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var kk, mk, Gk;
        const Qk = this.selectedParts(),
          hk = null === Qk ? null : (0, OG.o)(Qk),
          ck = null !== (kk = null === (mk = this.forging) || void 0 === mk ? void 0 : mk.preview) && void 0 !== kk ? kk : null === hk ? null : this.preview(hk);
        return {
          enabled: this.received,
          open: this.open,
          slots: OG.m.map((kk => ({
            kind: kk,
            label: this.translate(mQ[kk]),
            parts: this.partsFor(kk)
          }))),
          coalOwned: this.coal,
          preview: ck,
          unformedSword: OG.i[null !== (Gk = this.selected.Blade) && void 0 !== Gk ? Gk : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((kk => kk > 0)),
          canForge: null !== ck && !ck.coalShort && !this.awaitingReply && null === this.forging,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          forging: null === this.forging ? null : {
            id: this.forging.id,
            preview: this.forging.preview
          },
          arriving: null === this.arriving ? null : {
            id: this.arriving.id,
            sameSword: this.arriving.sameSword
          }
        }
      }
      preview(kk) {
        return {
          name: kk.displayName,
          lore: kk.lore,
          baseSword: kk.baseSword,
          enchantmentTier: kk.enchantmentTier,
          tier: Number(kk.enchantmentTier.slice(-1)),
          named: kk.named,
          stats: this.stats(kk),
          effects: kk.effects,
          coalCost: kk.coalCost,
          coalShort: null === this.forging && kk.coalCost > this.coal
        }
      }
      partsFor(kk) {
        const mk = [];
        for (const Qk of OG.h) {
          var Gk;
          const hk = (0, OG.p)(Qk, kk),
            ck = null !== (Gk = this.owned[hk]) && void 0 !== Gk ? Gk : 0;
          ck > 0 && mk.push({
            material: Qk,
            itemName: hk,
            owned: ck,
            selected: this.selected[kk] === Qk,
            placeholder: !1
          })
        }
        if (0 === mk.length) {
          const Gk = OG.h[0];
          mk.push({
            material: Gk,
            itemName: (0, OG.p)(Gk, kk),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return mk
      }
      stats(kk) {
        const mk = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${kk.powerMultiplier.toFixed(2)}`,
          better: kk.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${kk.damageMultiplier.toFixed(2)}`,
          better: kk.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/kk.cooldownMultiplier).toFixed(2)}`,
          better: kk.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${kk.knockbackMultiplier.toFixed(2)}`,
          better: kk.knockbackMultiplier > 1
        }];
        return kk.reachBonus > 0 && mk.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${kk.reachBonus.toFixed(1)}`,
          better: !0
        }), kk.damageReduction > 0 && mk.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*kk.damageReduction)}%`,
          better: !0
        }), mk
      }
      selectedParts() {
        const {
          Blade: kk,
          Guard: mk,
          Handle: Gk
        } = this.selected;
        return null === kk || null === mk || null === Gk ? null : {
          blade: kk,
          guard: mk,
          handle: Gk
        }
      }
      keepSelectionOwned(kk) {
        for (const Gk of OG.m) {
          var mk;
          const Qk = this.selected[Gk];
          if (null !== Qk && (null !== (mk = this.owned[(0, OG.p)(Qk, Gk)]) && void 0 !== mk ? mk : 0) > 0) continue;
          if (!kk) {
            this.selected[Gk] = null;
            continue
          }
          const hk = [...OG.h].reverse().find((kk => {
            var mk;
            return (null !== (mk = this.owned[(0, OG.p)(kk, Gk)]) && void 0 !== mk ? mk : 0) > 0
          }));
          this.selected[Gk] = null !== hk && void 0 !== hk ? hk : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const QQ = "skyblockSmugglerView",
      hQ = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class cQ extends dk {
      constructor(kk, mk, Gk, hk, ck) {
        super(kk, Gk, hk), this.translate = mk, this.requestBuy = ck, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = kk => kk, this.onBought = null, this.buy = kk => {
          const mk = this.deals[kk];
          void 0 !== mk && !this.awaitingReply && this.open && !this.soldOut.has(kk) && this.canAfford(mk) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Qk.c), this.emit(), this.requestBuy(this.day, kk))
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        if (this.received = !0, this.day = kk.smugglerDay, this.deals = kk.smugglerDeals, this.rivets = kk.smugglerRivetsOwned, this.crests = kk.smugglerCrestsOwned, this.soldOut = new Set(kk.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + kk.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = kk.smugglerBoughtSlot, null !== kk.smugglerBoughtSlot) {
          var mk, Gk;
          const Qk = this.deals[kk.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Qk ? "" : this.dealName(Qk),
              amount: String(null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.smugglerDealAmount) && void 0 !== mk ? mk : 0)
            }
          }, this.boughtCount++, null === (Gk = this.onBought) || void 0 === Gk || Gk.call(this)
        } else null !== kk.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: kk.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, void 0 !== Gk && (this.itemName = Gk), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(kk) {
        if (null !== kk.smugglerDealUniqueName) return kk.smugglerDealUniqueName;
        const mk = hQ[kk.smugglerDealItem];
        return void 0 === mk ? this.itemName(kk.smugglerDealItem) : this.translate(mk)
      }
      canAfford(kk) {
        return kk.smugglerDealRivets <= this.rivets && kk.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((kk, mk) => ({
            slot: mk,
            itemName: kk.smugglerDealItem,
            displayName: this.dealName(kk),
            enchantmentTier: kk.smugglerDealEnchantmentTier,
            amount: kk.smugglerDealAmount,
            rivets: kk.smugglerDealRivets,
            crests: kk.smugglerDealCrests,
            soldOut: this.soldOut.has(mk),
            justBought: this.boughtSlot === mk
          }))),
          rivetsOwned: this.rivets,
          crestsOwned: this.crests,
          rotatesAtMs: this.rotatesAtMs,
          pending: this.awaitingReply,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          boughtCount: this.boughtCount
        }
      }
      dispose() {
        this.received = !1, this.clearReplyTimeout(), super.dispose()
      }
    }
    const xQ = "skyblockPassageView",
      HQ = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function JQ(kk, mk) {
      return kk(HQ[mk])
    }

    function dQ(kk, mk, Gk, Qk) {
      const hk = Math.ceil((Gk - Qk) / 864e5),
        ck = JQ(kk, mk);
      return hk > 1 ? kk("skyblockGame:passageNextDays", {
        phase: ck,
        days: String(hk)
      }) : kk("skyblockGame:passageNextSoon", {
        phase: ck
      })
    }
    class ZQ extends dk {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(kk, Gk, Qk), this.translate = mk, this.now = hk, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = kk => kk, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        this.message = kk, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, void 0 !== Gk && (this.itemName = Gk), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(kk) {
        return {
          itemName: kk.passageFish,
          displayName: this.itemName(kk.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(kk.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const kk = this.message;
        return null === kk ? {
          enabled: !1,
          open: !1,
          phase: "new",
          phaseName: "",
          visitors: [],
          resting: null,
          nextPhase: "waxing",
          next: ""
        } : {
          enabled: !0,
          open: this.open,
          phase: kk.passagePhase,
          phaseName: JQ(this.translate, kk.passagePhase),
          visitors: kk.passageVisitors.map((kk => this.describe(kk))),
          resting: this.describe(kk.passageResting),
          nextPhase: kk.passageNextPhase,
          next: dQ(this.translate, kk.passageNextPhase, kk.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const jQ = "skyblockKeepersChairView";
    class MQ extends dk {
      constructor(kk, mk, Gk, hk, ck) {
        let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(kk, Gk, hk), this.translate = mk, this.requestAim = ck, this.now = xk, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = kk => kk, this.aim = kk => {
          !this.awaitingReply && this.open && this.atChair && kk !== this.favoured && (null === kk || this.islands.some((mk => mk.keepersChairIslandId === kk && mk.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Qk.c), this.emit(), this.requestAim(kk))
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        var mk, Gk;
        this.received = !0;
        const Qk = this.favoured,
          hk = this.atChair;
        var ck;
        return this.islands = kk.keepersChairIslands, this.favoured = kk.keepersChairFavoured, this.passage = null !== (mk = kk.keepersChairPassage) && void 0 !== mk ? mk : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Gk = kk.keepersChairAtChair) || void 0 === Gk || Gk, "place" === kk.keepersChairMessageKind ? (!hk && this.atChair && "refused" === (null === (ck = this.status) || void 0 === ck ? void 0 : ck.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== kk.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: kk.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Qk && (this.status = null === this.favoured ? {
          tone: "aimed",
          key: "skyblockGame:keepersChairRestedStatus",
          island: null
        } : {
          tone: "aimed",
          key: "skyblockGame:keepersChairAimedStatus",
          island: this.favoured
        }, this.aimedCount++), this.emit()) : this.emit()))
      }
      isAtChair() {
        return this.atChair
      }
      receivePassage(kk) {
        this.received && (this.passage = kk, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, void 0 !== Gk && (this.itemName = Gk), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.aimedCount = 0
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      islandName(kk) {
        const mk = this.islands.find((mk => mk.keepersChairIslandId === kk));
        return void 0 === mk ? kk : this.translate(mk.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const kk = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          mk = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((kk => {
            const mk = kk.keepersChairFeaturedFish;
            return {
              id: kk.keepersChairIslandId,
              name: this.translate(kk.keepersChairIslandNameKey),
              relit: kk.keepersChairIslandRelit,
              featuredFish: null === mk ? null : {
                itemName: mk,
                displayName: this.itemName(mk)
              },
              favoured: kk.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === kk ? null : {
            tone: kk.tone,
            text: this.translate(kk.key, null === kk.island ? void 0 : {
              island: this.islandName(kk.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === mk ? null : {
            phase: mk.keepersChairPassagePhase,
            phaseName: JQ(this.translate, mk.keepersChairPassagePhase),
            nextPhase: mk.keepersChairPassageNextPhase,
            next: dQ(this.translate, mk.keepersChairPassageNextPhase, mk.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const nQ = "skyblockReachLogView",
      eQ = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      XQ = "Caught Fish",
      UQ = [1, 2, 4];

    function gQ(kk, mk) {
      return kk.map((kk => ({
        ...kk,
        reachLogPageFish: kk.reachLogPageFish.map((kk => ({
          ...kk,
          reachLogFishFresh: mk(kk)
        })))
      })))
    }
    class lQ extends dk {
      constructor(kk, mk, Gk, hk, ck) {
        super(kk, Gk, hk), this.translate = mk, this.requestOpen = ck, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = kk => kk, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Qk.c), this.emit(), this.requestOpen()))
        }, this.selectPage = kk => {
          this.pages.some((mk => mk.reachLogIslandId === kk)) && (this.selected = kk, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        if (this.received = !0, "status" === kk.reachLogMessageKind) return !0 === kk.reachLogNews && this.markNews(), this.serverFresh = kk.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const mk = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== kk.reachLogMessageKind)
          if (this.pageViews = null, this.pages = gQ(kk.reachLogPages, (kk => kk.reachLogFishFresh || this.heldFresh.has(kk.reachLogFishItem))), this.letGoShown = kk.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, mk) this.showPages();
          else {
            for (const kk of this.pages)
              for (const mk of kk.reachLogPageFish) mk.reachLogFishFresh && this.heldFresh.add(mk.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, this.pageViews = null, void 0 !== Gk && (this.itemName = Gk), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = gQ(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var kk, mk, Gk, Qk;
        const hk = this.pages.find((kk => kk.reachLogPageFish.some((kk => kk.reachLogFishFresh))));
        if (void 0 !== hk) return hk.reachLogIslandId;
        if (null !== this.selected && this.pages.some((kk => kk.reachLogIslandId === this.selected))) return this.selected;
        return null !== (kk = null !== (mk = null === (Gk = this.pages.filter((kk => kk.reachLogIslandAwake)).at(-1)) || void 0 === Gk ? void 0 : Gk.reachLogIslandId) && void 0 !== mk ? mk : null === (Qk = this.pages[0]) || void 0 === Qk ? void 0 : Qk.reachLogIslandId) && void 0 !== kk ? kk : null
      }
      markNews() {
        this.newsToken++, this.news = !0, this.clearNewsTimeout(), this.newsTimeout = setTimeout((() => {
          this.newsTimeout = null, this.news = !1, this.emit()
        }), 1200)
      }
      clearNewsTimeout() {
        null !== this.newsTimeout && (clearTimeout(this.newsTimeout), this.newsTimeout = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          pending: this.awaitingReply,
          freshCount: this.serverFresh + this.heldFresh.size,
          news: this.news,
          newsToken: this.newsToken,
          selected: this.selected,
          letGoShown: this.letGoShown,
          pages: this.pageViews ??= this.buildPages()
        }
      }
      buildPages() {
        return this.pages.map((kk => {
          var mk;
          return {
            id: kk.reachLogIslandId,
            name: this.translate(kk.reachLogIslandNameKey),
            awake: kk.reachLogIslandAwake,
            gold: kk.reachLogPageGold,
            caught: kk.reachLogPageFish.filter((kk => kk.reachLogFishCaught && !kk.reachLogFishVisitor)).length,
            total: kk.reachLogPageFish.filter((kk => !kk.reachLogFishVisitor)).length,
            fish: kk.reachLogPageFish.map((kk => {
              const mk = kk.reachLogFishBestKg;
              return {
                itemName: kk.reachLogFishItem,
                name: kk.reachLogFishCaught ? this.itemName(kk.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: kk.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / kk.reachLogFishChance))
                }),
                best: kk.reachLogFishCaught ? null === mk ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: mk.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: kk.reachLogFishMarks,
                ribbons: UQ.map((mk => 0 !== (kk.reachLogFishRibbons & mk))),
                glimmer: 0 !== (8 & kk.reachLogFishRibbons),
                halo: 0 !== (32 & kk.reachLogFishRibbons),
                fresh: kk.reachLogFishFresh,
                visitor: kk.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (mk = kk.reachLogPageReturner) && void 0 !== mk ? mk : null)
          }
        }))
      }
      buildReturner(kk) {
        return null === kk ? null : {
          itemName: kk.reachLogReturnerFishItem,
          line: this.translate(kk.reachLogReturnerLineKey, {
            name: this.translate(kk.reachLogReturnerNameKey),
            trinket: this.translate(kk.reachLogReturnerTrinketKey)
          }),
          back: kk.reachLogReturnerBack
        }
      }
      receivePassagePhase(kk) {
        null !== this.passagePhase && this.passagePhase !== kk && (this.pagesCurrent = !1), this.passagePhase = kk
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const pQ = "skyblockLampLightView";
    class qQ {
      constructor(kk, mk, Gk) {
        this.Ij = kk, this.translate = mk, this.requestCommand = Gk, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Xe = !1, this.getSnapshot = () => this.snapshot, this.setRelease = kk => {
          kk ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = kk => {
          this.send("buy", kk)
        }, this.socket = kk => {
          this.send("socket", null !== kk && void 0 !== kk ? kk : wk)
        }, this.wearTint = kk => {
          this.send("tint", null !== kk && void 0 !== kk ? kk : wk)
        }, this.setSituation = kk => {
          this.situation = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        if (this.message = kk, null !== kk.lampLightShop && (this.shop = kk.lampLightShop), "open" === kk.lampLightKind && (this.refusalKey = null), "reply" === kk.lampLightKind) {
          var mk, Gk;
          const ck = kk.lampLightReplyTag,
            xk = null !== ck && ck === (null === (mk = this.pendingOff) || void 0 === mk ? void 0 : mk.tag);
          var Qk, hk;
          if (xk ? this.settleOff() : null !== ck && ck === (null === (Gk = this.pending) || void 0 === Gk ? void 0 : Gk.tag) && this.settleReply(), this.refusalKey = kk.lampLightRefusalKey, null !== kk.lampLightBought && !xk) this.sparkle = {
            id: kk.lampLightBought,
            count: (null !== (Qk = null === (hk = this.sparkle) || void 0 === hk ? void 0 : hk.count) && void 0 !== Qk ? Qk : 0) + 1
          }
        }
        kk.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === kk.lampLightKind && (this.lastGained = kk.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(kk) {
        kk !== this.atChair && (this.atChair = kk, kk && (this.refusalKey = null), this.emit())
      }
      setTranslator(kk, mk) {
        this.translate = kk, this.locale = null !== mk && void 0 !== mk ? mk : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Xe = !0
      }
      send(kk, mk) {
        var Gk;
        null === this.pending && "ready" === (null === (Gk = this.message) || void 0 === Gk ? void 0 : Gk.lampLightStatus) && this.atChair && (this.pending = this.request(kk, mk, (() => {
          this.pending = null
        })), this.emit())
      }
      request(kk, mk, Gk) {
        const hk = ++this.lastTag,
          ck = setTimeout((() => {
            Gk(), this.emit()
          }), Qk.c);
        return this.requestCommand({
          lampLightVerb: kk,
          lampLightChoice: mk,
          lampLightCommandTag: hk
        }), {
          tag: hk,
          timeout: ck
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
      }
      formatLight(kk) {
        return Math.floor(kk).toLocaleString(this.locale)
      }
      formatPercent(kk) {
        const mk = 100 * kk;
        return mk >= 10 ? Math.round(mk).toLocaleString(this.locale) : mk.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(kk, mk) {
        if ("bite" === kk) return this.translate("skyblockGame:lampLightBite", {
          seconds: (mk.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === kk) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(mk.lampLightRareChance)
        });
        if ("notice" === kk) return null === mk.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(mk.lampLightNoticeChance)
        });
        const Gk = "meter" === kk ? mk.lampLightMeterCatches : mk.lampLightBloomCatches;
        return null === Gk ? null : this.translate("meter" === kk ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Gk))
        })
      }
      oddsLines(kk, mk) {
        const Gk = (kk, mk) => {
            var Gk;
            return null !== (Gk = {
              bite: mk.lampLightBiteMs,
              rare: mk.lampLightRareChance,
              meter: mk.lampLightMeterCatches,
              bloom: mk.lampLightBloomCatches,
              notice: mk.lampLightNoticeChance
            } [kk]) && void 0 !== Gk ? Gk : 0
          },
          Qk = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          hk = [];
        for (const ck of ["bite", "rare", "meter", "bloom", "notice"]) {
          const xk = this.formatOdds(ck, kk),
            Hk = this.formatOdds(ck, mk);
          if (null === xk || null === Hk || "bite" !== ck && "rare" !== ck && xk === Hk) continue;
          const Jk = Gk(ck, mk) - Gk(ck, kk),
            dk = Qk[ck] ? Jk < 0 : Jk > 0;
          hk.push({
            label: ck,
            before: xk,
            after: Hk,
            tone: xk === Hk ? "same" : dk ? "better" : "worse"
          })
        }
        return hk
      }
      charmView(kk, mk, Gk) {
        const Qk = kk.lampLightCharmId.charAt(0).toUpperCase() + kk.lampLightCharmId.slice(1),
          hk = "bloom" === this.situation;
        return {
          id: kk.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Qk}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Qk}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(kk.lampLightCharmCost)
          }),
          owned: kk.lampLightCharmOwned,
          affordable: Gk >= kk.lampLightCharmCost,
          socketed: mk.lampLightSocketed === kk.lampLightCharmId,
          lines: this.oddsLines(hk ? mk.lampLightBareBloom : mk.lampLightBareOpen, hk ? kk.lampLightCharmBloom : kk.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var kk, mk, Gk, Qk;
        const hk = this.message,
          ck = "ready" === (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) ? this.shop : null,
          xk = null !== (kk = null === hk || void 0 === hk ? void 0 : hk.lampLightBalance) && void 0 !== kk ? kk : 0,
          Hk = this.atChair,
          Jk = "loading" === (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          dk = "ready" !== (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) || Hk ? null !== (mk = this.refusalKey) && void 0 !== mk ? mk : Jk : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== hk && "locked" !== hk.lampLightStatus,
          status: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) && void 0 !== Gk ? Gk : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(xk)
          }),
          releasing: null !== (Qk = null === hk || void 0 === hk ? void 0 : hk.lampLightReleasing) && void 0 !== Qk && Qk,
          gained: null === hk || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) && Hk && null === this.pending,
          situation: this.situation,
          shop: null === ck ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: ck.lampLightOddsRod,
              island: this.translate(ck.lampLightIslandNameKey)
            }),
            heldRod: null !== ck.lampLightHeldRod,
            charms: ck.lampLightCharms.map((kk => this.charmView(kk, ck, xk))),
            tints: ck.lampLightTints.map((kk => {
              const mk = kk.lampLightTintId,
                [Gk, Qk, hk] = kk.lampLightTintColour;
              return {
                id: mk,
                name: this.translate(`skyblockGame:lampLightTint${mk.charAt(0).toUpperCase()}${mk.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(kk.lampLightTintCost)
                }),
                owned: kk.lampLightTintOwned,
                affordable: xk >= kk.lampLightTintCost,
                wearing: ck.lampLightTint === mk,
                colour: `rgb(${Gk}, ${Qk}, ${hk})`
              }
            })),
            wearingIslandColours: null === ck.lampLightTint
          },
          notice: null === dk ? null : this.translate(dk),
          sparkle: this.sparkle
        }
      }
    }
    const CQ = "skyblockMagmawardView";
    class oQ {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ij = kk, this.now = mk, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Bk.map((() => 0)), this.wornAt = Bk.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      fj(kk) {
        var mk, Gk;
        const Qk = Bk.map(((mk, Gk) => !0 === kk.magmawardPiecesWorn[Gk]));
        if (!Qk.includes(!0)) return this.snapshot = null, void this.Ij(null);
        const hk = this.now(),
          ck = this.snapshot;
        null === ck && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const xk = kk.magmawardFuelCarried,
          Hk = !Qk.includes(!1);
        let Jk = null !== (mk = null === ck || void 0 === ck ? void 0 : ck.pulse) && void 0 !== mk ? mk : null,
          dk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.flare) && void 0 !== Gk ? Gk : null;
        kk.magmawardFuelBurned ? (Jk = "burn", dk = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = hk, this.flareAt = hk) : null !== ck && xk > ck.fuel && (Jk = "gain", this.pulseToken++, this.pulseAt = hk), Hk && null !== ck && !ck.fullSet && (dk = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = hk, this.setLitAt = hk);
        const Zk = Bk.map(((kk, mk) => (Qk[mk] && null !== ck && !ck.pieces[mk].worn && (this.wornTokens[mk]++, this.wornAt[mk] = hk), {
          itemName: kk,
          worn: Qk[mk],
          wornToken: this.wornTokens[mk],
          justWorn: Qk[mk] && this.isPlaying(this.wornAt[mk], hk)
        })));
        this.snapshot = {
          pieces: Zk,
          wornCount: Qk.filter(Boolean).length,
          fullSet: Hk,
          fuel: xk,
          fuelState: xk <= 0 ? "empty" : xk <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, hk) ? Jk : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, hk) ? dk : null,
          flareToken: this.flareToken,
          setLit: Hk && this.isPlaying(this.setLitAt, hk),
          setLitToken: this.setLitToken
        }, this.Ij(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ij(null)
      }
      isPlaying(kk, mk) {
        return mk - kk < 1200
      }
    }
    const RQ = "skyblockGlowtideView";
    class PQ {
      constructor(kk) {
        this.Ij = kk, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = kk => {
          this.arrow = kk, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      fj(kk) {
        this.bloom = kk.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ij(null))
      }
      afterRender(kk, mk) {
        const Gk = this.bloom;
        if (null === Gk || null === kk) return;
        const Qk = Gk.glowtideBloomX - kk[0],
          hk = Gk.glowtideBloomZ - kk[2],
          ck = Math.hypot(Qk, hk),
          xk = this.snapshot,
          Hk = null !== xk && void 0 !== xk && xk.inRange ? 1 : 0,
          Jk = ck <= 12.5 + Hk && kk[1] - Gk.glowtideBloomY <= 10 + Hk;
        !Jk || null !== xk && void 0 !== xk && xk.inRange || this.inRangeToken++;
        const dk = {
          colour: Gk.glowtideBloomColour,
          inRange: Jk,
          distance: Math.round(ck),
          inRangeToken: this.inRangeToken
        };
        (null === xk || dk.colour !== xk.colour || dk.inRange !== xk.inRange || !Jk && dk.distance !== xk.distance) && (this.snapshot = dk, this.Ij(dk));
        const Zk = Mk.d.computeShortestRotation(mk, (0, Mk.pb)([Qk, 0, hk]));
        null === this.arrow || Math.abs(Zk - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Zk}rad)`, this.arrowTurn = Zk)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Ij(null)
      }
    }
    const LQ = "skyblockGlowMeterView";
    class iQ {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ij = kk, this.now = mk, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      fj(kk) {
        const mk = this.now(),
          {
            glowMeterFill: Gk,
            glowMeterCapacity: Qk
          } = kk,
          hk = Gk >= Qk,
          ck = this.snapshot;
        null !== ck && (hk && !ck.full && (this.fullToken++, this.fullAt = mk), ck.full && !hk ? (this.burstToken++, this.burstAt = mk) : Gk > ck.fill && (this.gainToken++, this.gainAt = mk)), this.snapshot = {
          fill: Gk,
          capacity: Qk,
          ratio: Math.min(1, Math.max(0, Gk / Qk)),
          full: hk,
          rares: kk.glowMeterRares,
          ready: hk && this.isPlaying(this.fullAt, mk),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, mk),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, mk),
          gainToken: this.gainToken
        }, this.Ij(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ij(null)
      }
      isPlaying(kk, mk) {
        return mk - kk < 2e3
      }
    }
    const IQ = "skyblockHushWaitView";
    class TQ {
      constructor(kk) {
        this.Ij = kk, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      fj(kk) {
        let {
          hushWaitMs: mk,
          hushWaitTotalMs: Gk,
          hushWaitLines: Qk
        } = kk;
        if (this.clearTimers(), this.token++, 0 === Qk.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (mk <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Qk[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const hk = Math.max(null !== Gk && void 0 !== Gk ? Gk : mk, mk),
          ck = hk - mk,
          xk = kk => hk * kk / Qk.length,
          Hk = kk => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: hk,
              elapsedMs: ck,
              line: Qk[kk],
              lineIndex: kk
            })
          };
        let Jk = 0;
        for (; Jk + 1 < Qk.length && xk(Jk + 1) <= ck;) Jk++;
        Hk(Jk);
        for (let dk = Jk + 1; dk < Qk.length; dk++) this.later(xk(dk) - ck, (() => {
          Hk(dk)
        }));
        this.later(mk, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(kk) {
        this.snapshot = kk, this.Ij(kk)
      }
      later(kk, mk) {
        this.timers.push(setTimeout(mk, kk))
      }
      clearTimers() {
        for (const kk of this.timers) clearTimeout(kk);
        this.timers = []
      }
    }
    const vQ = "skyblockTideChartsView",
      SQ = 36e5,
      uQ = 864e5;

    function DQ(kk, mk, Gk) {
      const [Qk, hk, ck, xk] = kk.tideChartArea, Hk = Math.floor(mk), Jk = Math.floor(Gk);
      return Hk >= Qk && Hk <= ck && Jk >= hk && Jk <= xk
    }

    function aQ(kk, mk, Gk) {
      const [Qk, hk, ck, xk] = kk.tideChartWater;
      return function(kk, mk, Gk, Qk, hk, ck) {
        const xk = 4 - Nk(Math.floor(hk) - (kk - Gk), Gk);
        return 5 * Nk(Math.floor(ck) - (mk - Qk), Qk) + xk
      }(Qk, hk, ck, xk, mk, Gk)
    }

    function wQ(kk, mk, Gk) {
      const Qk = kk.tideCharts;
      for (let hk = 0; hk < Qk.length; hk++)
        if (DQ(Qk[hk], mk, Gk)) return Qk[hk];
      return null
    }

    function EQ(kk, mk, Gk) {
      const Qk = Math.max(0, mk - Gk);
      return Qk > uQ ? kk("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Qk / uQ))
      }) : Qk > SQ ? kk("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Qk / SQ))
      }) : kk("skyblockGame:tideChartsTurnSoon")
    }
    class YQ extends dk {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(kk, Gk, Qk), this.translate = mk, this.now = hk, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Ue = kk => {
          this.picked = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        const mk = this.message;
        if (null !== mk)
          for (const Qk of kk.tideCharts) {
            var Gk;
            const kk = mk.tideCharts.find((kk => kk.tideChartIsland === Qk.tideChartIsland)),
              hk = Qk.tideChartLit & ~(null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.tideChartLit) && void 0 !== Gk ? Gk : 0);
            void 0 !== kk && 0 !== hk && (this.pulse = {
              island: Qk.tideChartIsland,
              cells: hk,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = kk, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(kk, mk) {
        var Gk;
        const Qk = null === this.message || Number.isNaN(kk) ? null : wQ(this.message, kk, mk),
          hk = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.tideChartIsland) && void 0 !== Gk ? Gk : null,
          ck = null === Qk ? -1 : function(kk, mk, Gk) {
            const [Qk, hk, ck, xk] = kk.tideChartWater;
            return function(kk, mk, Gk, Qk, hk, ck, xk) {
              return ((hk - kk) / (Gk + xk)) ** 2 + ((ck - mk) / (Qk + xk)) ** 2 <= 1
            }(Qk, hk, ck, xk, mk, Gk, 2) ? aQ(kk, mk, Gk) : -1
          }(Qk, kk, mk);
        return (hk !== this.hereIsland || ck !== this.hereCell) && (this.hereIsland = hk, this.hereCell = ck, null !== hk && (this.lastIsland = hk), !0)
      }
      afterRender(kk) {
        if (null === this.message) return;
        this.lastX = null === kk ? Number.NaN : kk[0], this.lastZ = null === kk ? Number.NaN : kk[2];
        const mk = this.locate(this.lastX, this.lastZ),
          Gk = this.expirePulses();
        (mk || Gk || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const kk = this.now();
        return !(!this.open || kk - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = kk, EQ(this.translate, this.message.tideChartTurnsInMs, kk - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(kk, mk) {
        const Gk = null === this.message ? null : wQ(this.message, kk, mk);
        if (null === Gk) return;
        const Qk = aQ(Gk, kk, mk);
        0 === (Gk.tideChartPreBlank & 1 << Qk) && (this.cast = {
          island: Gk.tideChartIsland,
          cell: Qk,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const kk = this.now();
        let mk = !1;
        return 0 !== this.pulse.cells && kk - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, mk = !0), null !== this.cast && kk - this.cast.atMs >= 1500 && (this.cast = null, mk = !0), mk
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(kk, mk) {
        var Gk;
        return null !== (Gk = kk.tideCharts.find((kk => kk.tideChartIsland === mk))) && void 0 !== Gk ? Gk : null
      }
      describe(kk) {
        var mk, Gk, Qk;
        const hk = kk.tideChartIsland,
          ck = [];
        for (let nk = 0; nk < 25; nk++) {
          const mk = 1 << nk;
          0 !== (kk.tideChartLit & mk) ? ck.push("lit") : 0 !== (kk.tideChartClear & mk) ? ck.push("clear") : 0 !== (kk.tideChartPreBlank & mk) ? ck.push("shore") : ck.push("water")
        }
        const xk = function(kk) {
            let mk = 0;
            for (let Gk = kk >>> 0; 0 !== Gk; Gk &= Gk - 1) mk++;
            return mk
          }(kk.tideChartLit),
          Hk = kk.tideChartInkCount,
          Jk = this.translate(kk.tideChartIslandNameKey),
          dk = this.translate("skyblockGame:tideChartsLit", {
            lit: String(xk),
            ink: String(Hk)
          }),
          Zk = null === kk.tideChartPictureNameKey ? null : this.translate(kk.tideChartPictureNameKey),
          jk = this.hereIsland === hk && -1 !== this.hereCell ? this.hereCell : null,
          Mk = [`${Jk}: ${dk}.`];
        if (null !== Zk && Mk.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Zk
          })), null !== jk) {
          const kk = Math.floor(jk / 5) + 1,
            mk = jk % 5 + 1;
          Mk.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(kk),
            column: String(mk)
          }))
        }
        return {
          island: hk,
          islandName: Jk,
          cells: ck,
          hereCell: jk,
          lit: xk,
          ink: Hk,
          litText: dk,
          pictureName: Zk,
          gridLabel: Mk.join(" "),
          pulseCells: this.pulse.island === hk ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (mk = this.cast) || void 0 === mk ? void 0 : mk.island) === hk ? this.cast.cell : null,
          castToken: null !== (Gk = null === (Qk = this.cast) || void 0 === Qk ? void 0 : Qk.token) && void 0 !== Gk ? Gk : 0
        }
      }
      buildSnapshot() {
        var kk, mk, Gk;
        const Qk = this.message;
        if (null === Qk || 0 === Qk.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const hk = this.findChart(Qk, this.hereIsland),
          ck = null !== (kk = null !== (mk = null !== (Gk = this.findChart(Qk, this.open ? this.picked : null)) && void 0 !== Gk ? Gk : hk) && void 0 !== mk ? mk : this.findChart(Qk, this.lastIsland)) && void 0 !== kk ? kk : Qk.tideCharts[0],
          xk = null === hk ? null : this.describe(hk);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: xk,
          card: ck === hk ? xk : this.describe(ck),
          turnsText: EQ(this.translate, Qk.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Qk.tideChartBookCount)
          }),
          tabs: Qk.tideCharts.map((kk => ({
            island: kk.tideChartIsland,
            name: this.translate(kk.tideChartIslandNameKey),
            selected: kk.tideChartIsland === ck.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const OQ = "skyblockRegularsView",
      KQ = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      bQ = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function tQ(kk, mk) {
      return "given" === kk ? mk.given : "owed" === kk ? mk.owed : mk.goal
    }
    class BQ extends dk {
      constructor(kk, mk, Gk, Qk) {
        super(kk, Gk, Qk), this.translate = mk, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = kk => kk, this.openIsland = kk => {
          this.selected = kk, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = kk => {
          this.selected = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        this.message = kk, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const kk = this.openedFromReachLog;
        return this.openedFromReachLog = !1, kk
      }
      setTranslator(kk, mk, Gk) {
        this.translate = kk, void 0 !== Gk && (this.itemName = Gk), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(kk, mk, Gk) {
        return {
          text: this.translate(tQ(kk, mk), Gk),
          given: "given" === kk
        }
      }
      describeRegular(kk, mk) {
        const Gk = this.translate,
          Qk = null !== kk.regularKg,
          hk = kk.regularMeetings,
          ck = Qk ? 0 === hk ? Gk("skyblockGame:regularsNotMet") : 1 === hk ? Gk("skyblockGame:regularsMeetingsOne") : Gk("skyblockGame:regularsMeetings", {
            count: hk
          }) : "";
        return {
          id: kk.regularId,
          name: Gk(kk.regularNameKey),
          line: Gk(kk.regularLineKey),
          itemName: kk.regularFishItem,
          fishName: this.itemName(kk.regularFishItem),
          tagged: Qk,
          size: null === kk.regularKg ? Gk("skyblockGame:regularsNotTagged") : Gk("skyblockGame:regularsSize", {
            kg: kk.regularKg.toFixed(1)
          }),
          meetings: ck,
          chance: Gk("skyblockGame:regularsChance", {
            count: kk.regularOneInCasts
          }),
          resting: kk.regularRestingToday,
          gifts: [{
            text: Gk("skyblockGame:regularsGiftFlare"),
            given: hk >= 3
          }, this.describeGift(kk.regularTintGift, KQ, {
            tint: Gk(kk.regularTintNameKey)
          })],
          history: [...kk.regularHistory].reverse().map((kk => {
            const Qk = kk.regularMeetingKg.toFixed(1),
              hk = mk - kk.regularMeetingDay;
            return hk <= 0 ? Gk("skyblockGame:regularsToday", {
              kg: Qk
            }) : Gk("skyblockGame:regularsDaysAgo", {
              days: hk,
              kg: Qk
            })
          }))
        }
      }
      describeIsland(kk, mk) {
        return {
          id: kk.regularsIslandId,
          name: this.translate(kk.regularsIslandNameKey),
          charm: this.describeGift(kk.regularsCharmGift, bQ, {
            charm: this.translate(kk.regularsCharmNameKey)
          }),
          regulars: kk.regularsList.map((kk => this.describeRegular(kk, mk)))
        }
      }
      buildSnapshot() {
        var kk, mk, Gk, Qk;
        const hk = this.message;
        if (null === hk) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const ck = hk.regularsIslands.map((kk => this.describeIsland(kk, hk.regularsToday))),
          xk = null !== (kk = null !== (mk = null === (Gk = ck.find((kk => kk.id === this.selected))) || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : null === (Qk = ck[0]) || void 0 === Qk ? void 0 : Qk.id) && void 0 !== kk ? kk : "";
        return {
          enabled: !0,
          open: this.open,
          selected: xk,
          islands: ck
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const NQ = "skyblockHiddenWatersView";
    class WQ {
      constructor(kk) {
        this.Ij = kk, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      fj(kk) {
        this.snapshot = function(kk) {
          const [mk, Gk] = kk.hiddenWatersMapSize, Qk = (kk, Qk) => ({
            left: 1 - kk / mk,
            top: Qk / Gk
          }), hk = new Map;
          for (const [xk, Hk] of kk.hiddenWatersGlimpses) {
            var ck;
            const kk = null !== (ck = hk.get(xk)) && void 0 !== ck ? ck : [];
            kk.push(Hk), hk.set(xk, kk)
          }
          return {
            found: kk.hiddenWatersFound,
            total: kk.hiddenWatersTotal,
            aspect: Gk / mk,
            pins: kk.hiddenWatersPins.map((kk => {
              let [mk, Gk] = kk;
              return Qk(mk, Gk)
            })),
            islands: kk.hiddenWatersIslands.map((kk => {
              let [hk, ck, xk, Hk] = kk;
              const {
                left: Jk,
                top: dk
              } = Qk(xk + 1, ck);
              return {
                left: Jk,
                top: dk,
                width: (xk + 1 - hk) / mk,
                height: (Hk + 1 - ck) / Gk
              }
            })),
            glimpses: hk
          }
        }(kk), this.Ij(this.snapshot)
      }
    }
    const VQ = "skyblockDialogueView";
    class zQ extends dk {
      constructor(kk, mk, Gk, Qk, hk) {
        super(kk, Gk, Qk), this.translate = mk, this.requestDialogue = hk, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = kk => {
          this.selection = {
            kind: "quest",
            questId: kk
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = kk => {
          this.selection = {
            kind: "character",
            npcId: kk
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      fj(kk) {
        this.received = !0, this.scripts = kk.questDialogueScripts, this.speakers = new Map(kk.questDialogueSpeakers.map((kk => [kk.dialogueSpeakerId, kk]))), this.emit()
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var kk;
        const mk = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...mk,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Gk = this.selection;
        if ("quest" === Gk.kind) {
          const kk = this.scripts.find((kk => kk.dialogueQuestId === Gk.questId));
          return {
            ...mk,
            characters: [],
            questFocus: Gk.questId,
            conversations: kk ? [this.conversation(kk)] : []
          }
        }
        const Qk = [];
        for (let ck = this.scripts.length - 1; ck >= 0; ck--) {
          const kk = this.scripts[ck].dialogueLines;
          for (let mk = kk.length - 1; mk >= 0; mk--) Qk.includes(kk[mk].dialogueSpeakerId) || Qk.push(kk[mk].dialogueSpeakerId)
        }
        const hk = null !== Gk.npcId && Qk.includes(Gk.npcId) ? Gk.npcId : null !== (kk = Qk[0]) && void 0 !== kk ? kk : null;
        return {
          ...mk,
          characters: Qk.map((kk => {
            var mk, Gk;
            return {
              id: kk,
              styling: null !== (mk = null === (Gk = this.speakers.get(kk)) || void 0 === Gk ? void 0 : Gk.dialogueSpeakerStyling) && void 0 !== mk ? mk : kk,
              selected: kk === hk
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((kk => kk.dialogueLines.some((kk => kk.dialogueSpeakerId === hk)))).map((kk => this.conversation(kk))).reverse()
        }
      }
      conversation(kk) {
        let mk = null;
        return {
          questId: kk.dialogueQuestId,
          questName: this.translate(kk.dialogueQuestNameKey),
          completed: kk.dialogueQuestCompleted,
          lines: kk.dialogueLines.map(((kk, Gk) => {
            var Qk;
            const hk = kk.dialogueSpeakerId === mk || null === (Qk = this.speakers.get(kk.dialogueSpeakerId)) || void 0 === Qk ? void 0 : Qk.dialogueSpeakerStyling;
            return mk = kk.dialogueSpeakerId, {
              key: Gk,
              display: {
                line: {
                  translationKey: kk.dialogueLineKey,
                  params: this.params(kk.dialogueLineParams)
                },
                speakerName: hk,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(kk) {
        if (void 0 !== kk) return Object.fromEntries(Object.entries(kk).map((kk => {
          let [mk, Gk] = kk;
          return [mk, "string" === typeof Gk ? Gk : this.translate(Gk.translationKey)]
        })))
      }
    }
    var AQ = Gk(722),
      yQ = Gk(1494),
      FQ = Gk(110);
    const fQ = "skyblockAutographsView";

    function rQ(kk) {
      const mk = AQ.l[kk];
      return {
        label: mk.chatTag.map((kk => kk.str)).join(""),
        icon: mk.icon,
        colour: mk.mainRGB
      }
    }
    class sQ extends dk {
      constructor(kk) {
        let mk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = mk, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      fj(kk) {
        this.signatures = kk.autographSignatures, kk.autographOpen ? this.show() : this.emit()
      }
      setTranslator(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = mk, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var kk;
        const mk = null !== (kk = this.signatures) && void 0 !== kk ? kk : [],
          Gk = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Qk = [...mk].sort(((kk, mk) => Number(null !== mk.autographRank) - Number(null !== kk.autographRank) || mk.autographSignedAtMs - kk.autographSignedAtMs)).map((kk => ({
            key: `${kk.autographSignedAtMs}|${kk.autographSignerName}`,
            name: (0, yQ.c)(kk.autographSignerName, !FQ.featureFlags.canSeeRealPlayerNames),
            rank: null === kk.autographRank ? null : rQ(kk.autographRank),
            signedOn: Gk.format(kk.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Qk,
          total: Qk.length,
          rankTotal: Qk.filter((kk => null !== kk.rank)).length
        }
      }
    }
    const kh = "skyblockHudView",
      mh = () => {},
      Gh = {
        getItem: () => null,
        setItem: mh,
        removeItem: mh
      };
    class Qh {
      constructor(kk) {
        let {
          translate: mk,
          translateWithIcons: Gk,
          setMenuOpen: Qk = mh,
          dismissMenu: hk = () => {
            Qk(!1)
          },
          publishSkills: ck = mh,
          publishQuests: xk = mh,
          publishQuestNotification: Hk = mh,
          publishDungeons: Jk = mh,
          publishCollections: dk = mh,
          publishMap: Zk = mh,
          publishHud: Mk = mh,
          publishPortalTransit: nk = mh,
          publishDailyReward: ek = mh,
          publishMailbox: Xk = mh,
          publishQuestGraph: Uk = mh,
          publishForge: gk = mh,
          publishSmuggler: lk = mh,
          publishKeepersChair: pk = mh,
          publishReachLog: qk = mh,
          publishLampLight: Ck = mh,
          publishMagmaward: Pk = mh,
          publishGlowtide: Lk = mh,
          publishGlowMeter: ik = mh,
          publishHushWait: Ik = mh,
          publishPassage: Tk = mh,
          publishTideCharts: vk = mh,
          publishRegulars: Sk = mh,
          publishHiddenWaters: uk = mh,
          publishDialogue: Dk = mh,
          publishAutographs: ak = mh,
          isLoadingScreenUp: wk = () => !1,
          onDailyRewardCoinLanded: Ek = mh,
          onDailyRewardStarted: Yk = mh,
          onDailyRewardFinished: Ok = mh,
          onDailyRewardItemLanded: Kk = mh,
          onMailboxStarted: bk = mh,
          journeyStorage: tk = Gh,
          requestTracking: Bk = mh,
          requestTravel: Nk = mh,
          requestDungeonEnter: Wk = mh,
          requestQuestJump: Vk = mh,
          requestQuestArrive: zk = mh,
          requestForge: Ak = mh,
          requestSmuggle: yk = mh,
          requestKeepersChairAim: Fk = mh,
          requestReachLogOpen: fk = mh,
          requestLampLight: rk = mh,
          requestDialogue: sk = mh
        } = kk;
        this.navigation = void 0, this.map = void 0, this.compass = new Rk, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = kk => kk, this.close = () => {
          for (const kk of this.panels) kk.close()
        }, this.setMenuOpen = Qk, this.publishHud = Mk, this.portalTransit = new PG(nk, tk), this.magmaward = new oQ(Pk), this.glowtide = new PQ(Lk), this.glowMeter = new iQ(ik), this.hushWait = new TQ(Ik), this.dailyReward = new IG(ek, (() => wk() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (kk => {
          this.quests.setNotificationsHeld(kk)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ek, Yk, Ok, Kk);
        const km = kk => {
          this.panels.some((kk => kk.isOpen())) || (kk ? hk() : this.setMenuOpen(!1))
        };
        this.skills = new Vm(ck, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), mk, void 0, void 0, km), this.quests = new fm(xk, Bk, mk, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, km, Hk), this.dungeons = new kG(Jk, mk, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, km, Wk), this.collections = new CG(dk, mk, (() => {
          this.beforePanelOpen(this.collections)
        }), km), this.map = new jk(Zk, Nk, mk, (() => {
          this.beforePanelOpen(this.map)
        }), km), this.questGraph = new YG(Uk, mk, (() => {
          this.beforePanelOpen(this.questGraph)
        }), km, Vk, zk, tk), this.forge = new GQ(gk, mk, (() => {
          this.beforePanelOpen(this.forge)
        }), km, Ak), this.smuggler = new cQ(lk, mk, (() => {
          this.beforePanelOpen(this.smuggler)
        }), km, yk), this.lampLight = new qQ(Ck, mk, rk), this.keepersChair = new MQ(pk, mk, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (kk => {
          this.lampLight.onChairClosed(), km(kk)
        }), Fk), this.reachLog = new lQ(qk, mk, (() => {
          this.beforePanelOpen(this.reachLog)
        }), km, fk), this.passage = new ZQ(Tk, mk, (() => {
          this.beforePanelOpen(this.passage)
        }), km), this.tideCharts = new YQ(vk, mk, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), km), this.regulars = new BQ(Sk, mk, (() => {
          this.beforePanelOpen(this.regulars)
        }), (kk => {
          this.regulars.takeReturnToReachLog() && !kk && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), km(kk)
        })), this.hiddenWaters = new WQ(uk), this.dialogue = new zQ(Dk, mk, (() => {
          this.beforePanelOpen(this.dialogue)
        }), km, sk), this.autographs = new sQ(ak, (() => {
          this.beforePanelOpen(this.autographs)
        }), km), this.mailbox = new uG(Xk, (() => wk() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), bk), this.quests.translateWithIcons = null !== Gk && void 0 !== Gk ? Gk : null, this.skills.onLevelUp = kk => {
          this.quests.notify(kk)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Nm(this.map, this.quests, this.compass, mk)
      }
      getHudSnapshot() {
        const kk = this.hudSnapshot,
          mk = this.dailyReward.getHeldCoins();
        return null === kk || mk <= 0 || !("hudPurseCoins" in kk) ? kk : {
          ...kk,
          hudPurseCoins: Math.max(0, kk.hudPurseCoins - mk)
        }
      }
      receiveHud(kk) {
        this.hudSnapshot = kk, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(kk) {
        this.setMenuOpen(!0);
        const mk = kk === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = kk;
        for (const Gk of this.panels) Gk === kk || mk && Gk === this.reachLog || Gk.close();
        this.openingPanel = null
      }
      setTranslator(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk => this.resolveItemName(mk, kk);
        this.quests.translateWithIcons = null !== Gk && void 0 !== Gk ? Gk : null, this.navigation.setTranslator(kk, mk), this.lampLight.setTranslator(kk, mk), this.mailbox.setItemName(Qk);
        for (const hk of this.panels) hk.setTranslator(kk, mk, Qk)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const kk of this.panels) kk.dispose()
      }
    }
    var hh = Gk(1291),
      ch = Gk.n(hh),
      xh = Gk(19),
      Hh = Gk(42350),
      Jh = Gk(6400),
      dh = Gk(2748),
      Zh = Gk(2548),
      jh = Gk(9928),
      Mh = Gk(1424),
      nh = Gk(1905),
      eh = Gk(1322);

    function Xh(kk) {
      let {
        controller: mk,
        minimap: Gk,
        children: Qk
      } = kk;
      const hk = (0, nh.k)(kh, mk.getHudSnapshot()),
        [ck, xk] = (0, Lk.useState)(mk.skills.getSnapshot().overallLevel);
      (0, nh.h)(Wm, (kk => {
        xk(kk.overallLevel)
      }));
      const Hk = (0, Lk.useRef)(null);
      (0, nh.h)(iG, (kk => {
        ! function(kk, mk) {
          if (null === kk || "function" !== typeof kk.animate) return;
          const Gk = mk ? 1.35 : 1.15;
          kk.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Gk})`
          }, {
            transform: "scale(1)"
          }], {
            duration: mk ? 320 : 160,
            easing: "ease-out"
          }), kk.classList.toggle("Receiving", !mk), mk && (kk.classList.remove("Shine"), kk.offsetWidth, kk.classList.add("Shine"))
        }(Hk.current, kk)
      }));
      const {
        t: Jk
      } = (0, Mh.F)(), {
        isTouchScreen: dk
      } = (0, xh.o)(["isTouchScreen"]), [Zk, jk] = (0, Lk.useState)(null);
      return (0, Jh.r)(Zk, ".SkyblockRightHud"), null !== hk || Gk ? (0, eh.jsx)(Hh.g, {
        placement: "topRight",
        children: (0, eh.jsxs)("div", {
          className: ch()("SkyblockRightHud", {
            TouchScreen: dk
          }),
          children: [Gk, null !== hk && (0, eh.jsxs)("div", {
            ref: jk,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in hk ? (0, eh.jsx)("div", {
              className: "SkyblockHudHelp",
              children: hk.hudHelpText
            }) : (0, eh.jsxs)(eh.Fragment, {
              children: [(0, eh.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, eh.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, eh.jsx)("strong", {
                    style: {
                      color: Mk.t.cyanUiText
                    },
                    children: Jk(hk.hudZoneNameKey)
                  }), null !== ck && (0, eh.jsx)("span", {
                    style: {
                      color: Mk.t.goldUiText
                    },
                    children: Jk("skyblockGame:level", {
                      level: (0, jh.f)(ck)
                    })
                  })]
                }), (0, eh.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Hk,
                  children: [(0, eh.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, eh.jsx)(dh.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, jh.f)(hk.hudPurseCoins)]
                })]
              }), hk.hudClockText.length > 0 && (0, eh.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, eh.jsx)(Zh.d, {
                  text: hk.hudClockText
                })
              })]
            }), Qk, "hudZoneNameKey" in hk && (0, eh.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Uh = Gk(65807);

    function gh(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)();
      return (0, eh.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: mk.display.mountPlayer,
        title: Gk("skyblockGame:mapYouAreHere"),
        children: (0, eh.jsx)(Uh.c, {
          icon: "player"
        })
      })
    }
    const lh = Gk(65997),
      ph = Object.fromEntries(lh.keys().map((kk => [kk.replace(/^\.\/(.*)\.png$/, "$1"), lh(kk)])));

    function qh(kk, mk) {
      var Gk;
      return null !== (Gk = ph[kk]) && void 0 !== Gk ? Gk : ph[mk]
    }

    function Ch(kk) {
      let {
        imageKey: mk,
        fallbackImageKey: Gk,
        geometryKey: Qk,
        alt: hk,
        className: ck
      } = kk;
      const [xk, Hk] = (0, Lk.useState)((() => function(kk, mk) {
        return [{
          id: 0,
          imageKey: kk,
          geometryKey: mk,
          phase: "shown"
        }]
      }(mk, Qk))), Jk = function(kk, mk, Gk) {
        const Qk = kk[kk.length - 1];
        if (Qk.imageKey === mk && Qk.geometryKey === Gk) return kk;
        const hk = {
          id: Qk.id + 1,
          imageKey: mk,
          geometryKey: Gk,
          phase: "entering"
        };
        return Qk.geometryKey === Gk ? [{
          ...Qk,
          phase: "leaving"
        }, hk] : [hk]
      }(xk, mk, Qk);
      return Jk !== xk && Hk(Jk), (0, eh.jsx)(eh.Fragment, {
        children: Jk.map((kk => (0, eh.jsx)("img", {
          className: ch()("SkyblockMapTerrainImage", ck, {
            Entering: "entering" === kk.phase,
            Leaving: "leaving" === kk.phase
          }),
          src: qh(kk.imageKey, Gk),
          alt: "leaving" === kk.phase ? "" : hk,
          onAnimationEnd: () => {
            Hk((mk => function(kk, mk) {
              return kk.flatMap((kk => kk.id !== mk ? [kk] : "leaving" === kk.phase ? [] : [{
                ...kk,
                phase: "shown"
              }]))
            }(mk, kk.id)))
          }
        }, kk.id)))
      })
    }
    var oh = Gk(6948),
      Rh = Gk(1913);

    function Ph(kk) {
      if ("Tab" !== kk.key) return;
      const mk = Array.from(kk.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Gk = mk.indexOf(document.activeElement);
      var Qk;
      if (kk.shiftKey && Gk <= 0) kk.preventDefault(), null === (Qk = mk.at(-1)) || void 0 === Qk || Qk.focus();
      else if (!kk.shiftKey && (-1 === Gk || Gk === mk.length - 1)) {
        var hk;
        kk.preventDefault(), null === (hk = mk[0]) || void 0 === hk || hk.focus()
      }
    }

    function Lh() {
      const kk = (0, Lk.useRef)(null);
      return (0, Lk.useCallback)((mk => {
        var Gk;
        mk ? (kk.current = document.activeElement, mk.focus()) : null === (Gk = kk.current) || void 0 === Gk || Gk.focus()
      }), [])
    }

    function ih(kk) {
      let {
        percent: mk,
        label: Gk,
        levelUpToken: Qk,
        colour: hk
      } = kk;
      return (0, eh.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Gk,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": mk,
        "aria-valuetext": Gk,
        children: [(0, eh.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${mk/100})`
          }
        }), null !== Qk && void 0 !== Qk && (0, eh.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": hk
          }
        }, Qk)]
      })
    }

    function Ih(kk) {
      let {
        mount: mk
      } = kk;
      return (0, eh.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: mk,
        hidden: !0,
        children: (0, eh.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, eh.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, eh.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Th(kk, mk, Gk, Qk) {
      (0, Lk.useLayoutEffect)((() => {
        const hk = kk.current;
        if (!Gk || null === mk || void 0 === mk || !mk.local || !hk) return;
        const ck = Array.from(hk.querySelectorAll(".SkyblockMapNode")),
          xk = [...mk.points, ...mk.portals],
          Hk = () => {
            const kk = hk.clientWidth,
              Gk = hk.clientHeight,
              Hk = ck.map(((hk, ck) => {
                const Hk = xk[ck];
                return {
                  id: Hk.id,
                  portal: ck >= mk.points.length,
                  x: Hk.position[0] * kk / 100,
                  y: Hk.position[1] * Gk / 100,
                  width: hk.offsetWidth / Qk,
                  height: hk.offsetHeight / Qk
                }
              })),
              Jk = new Map(xk.map(((kk, mk) => [kk.id, ck[mk]])));
            for (const mk of function(kk, mk, Gk) {
                const Qk = [],
                  hk = [...kk].sort(((kk, mk) => Number(mk.portal) - Number(kk.portal) || kk.id.localeCompare(mk.id)));
                for (const ck of hk) {
                  const kk = kk => Math.max(ck.width / 2, Math.min(mk - ck.width / 2, kk)),
                    hk = kk => Math.max(ck.height / 2, Math.min(Gk - ck.height / 2, kk)),
                    xk = [kk(ck.x)],
                    Hk = [hk(ck.y)];
                  for (const mk of Qk) xk.push(kk(mk.x - (mk.width + ck.width) / 2 - 4), kk(mk.x + (mk.width + ck.width) / 2 + 4)), Hk.push(hk(mk.y - (mk.height + ck.height) / 2 - 4), hk(mk.y + (mk.height + ck.height) / 2 + 4));
                  let Jk = {
                      ...ck,
                      x: xk[0],
                      y: Hk[0]
                    },
                    dk = 1 / 0,
                    Zk = 1 / 0;
                  for (const mk of new Set(xk))
                    for (const kk of new Set(Hk)) {
                      let Gk = 0;
                      for (const xk of Qk) Gk += Math.max(0, (ck.width + xk.width) / 2 + 4 - Math.abs(mk - xk.x)) * Math.max(0, (ck.height + xk.height) / 2 + 4 - Math.abs(kk - xk.y));
                      const hk = (mk - ck.x) ** 2 + (kk - ck.y) ** 2;
                      (Gk < dk || Gk === dk && hk < Zk) && (Jk = {
                        ...ck,
                        x: mk,
                        y: kk
                      }, dk = Gk, Zk = hk)
                    }
                  Qk.push(Jk)
                }
                return Qk
              }(Hk, kk, Gk)) {
              const kk = Jk.get(mk.id);
              kk.style.left = `${mk.x}px`, kk.style.top = `${mk.y}px`
            }
          };
        Hk();
        const Jk = new ResizeObserver(Hk);
        Jk.observe(hk);
        for (const kk of ck) Jk.observe(kk);
        return () => {
          Jk.disconnect()
        }
      }), [kk, mk, Gk, Qk])
    }
    var vh = Gk(65796),
      Sh = Gk(65786);

    function uh(kk) {
      var mk, Gk, Qk, hk;
      let {
        controller: ck,
        navigation: xk
      } = kk;
      const Hk = (0, nh.k)(Zk, ck.getSnapshot()),
        {
          t: Jk
        } = (0, Mh.F)(),
        dk = Lh(),
        jk = Hk.presentation,
        Mk = (0, Lk.useRef)(null),
        nk = (0, Lk.useRef)(null),
        ek = Boolean(Hk.open && (null === jk || void 0 === jk ? void 0 : jk.local) && jk.background),
        Xk = (0, vh.c)(Mk, ek, `${Hk.open}|${Hk.tab}|${null===jk||void 0===jk||null===(mk=jk.background)||void 0===mk?void 0:mk.geometryKey}`, null !== (Gk = null === jk || void 0 === jk || null === (Qk = jk.background) || void 0 === Qk ? void 0 : Qk.ratio) && void 0 !== Gk ? Gk : 2);
      if (Th(nk, jk, Hk.open, Xk.view.zoom), !jk || !Hk.open) return null;
      const Uk = jk.local ? jk.background : null,
        gk = {
          "--map-ratio": String(null !== (hk = null === Uk || void 0 === Uk ? void 0 : Uk.ratio) && void 0 !== hk ? hk : 2),
          backgroundColor: null === Uk || void 0 === Uk ? void 0 : Uk.colour
        },
        lk = {
          "--map-zoom": String(Xk.view.zoom),
          transform: `translate(${100*Xk.view.x}%, ${100*Xk.view.y}%) scale(${Xk.view.zoom})`
        };
      return (0, eh.jsx)(oh.b, {
        show: Hk.open,
        close: ck.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: dk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, eh.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Jk("skyblockGame:map")
              }), jk.minimap && (0, eh.jsx)("p", {
                children: jk.minimap.caption
              })]
            }), (0, eh.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((kk => (0, eh.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": kk === Hk.tab ? "true" : void 0,
                className: ch()({
                  Selected: kk === Hk.tab
                }),
                "aria-pressed": kk === Hk.tab,
                onClick: () => {
                  ck.selectTab(kk)
                },
                children: Jk("local" === kk ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, kk)))
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: ck.dismiss
            })]
          }), (0, eh.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, eh.jsxs)("div", {
              ref: Mk,
              className: ch()("SkyblockMapCanvas", {
                Local: jk.local,
                Overview: !jk.local,
                Zoomed: Xk.view.zoom > 1
              }),
              style: gk,
              children: [(0, eh.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: ek ? lk : void 0,
                children: (0, eh.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: nk,
                  children: [Uk && (0, eh.jsx)(Ch, {
                    className: "SkyblockMapTerrain",
                    imageKey: Uk.imageKey,
                    fallbackImageKey: Uk.fallbackImageKey,
                    geometryKey: Uk.geometryKey,
                    alt: Uk.label
                  }), jk.local && (0, eh.jsx)(Ih, {
                    mount: xk.display.mountMapSearchArea
                  }), !jk.local && (0, eh.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: jk.connections.map((kk => (0, eh.jsx)("line", {
                      className: ch()({
                        Explored: kk.explored
                      }),
                      x1: kk.start[0],
                      y1: kk.start[1],
                      x2: kk.end[0],
                      y2: kk.end[1]
                    }, kk.id)))
                  }), jk.points.map((kk => {
                    const mk = !jk.local && kk.thumbnail ? ph[kk.thumbnail] : void 0;
                    return (0, eh.jsxs)("div", {
                      className: ch()("SkyblockMapNode", {
                        Current: kk.current
                      }),
                      style: {
                        left: `${kk.position[0]}%`,
                        top: `${kk.position[1]}%`
                      },
                      children: [(0, eh.jsxs)(Rh.d, {
                        className: ch()("SkyblockMapPin", {
                          Unknown: !kk.visited,
                          Current: kk.current
                        }),
                        disabled: Hk.pending,
                        onClick: () => {
                          ck.travel(kk.travelKind, kk.travelId)
                        },
                        children: [mk && (0, eh.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: mk,
                          alt: ""
                        }), !mk && (0, eh.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, eh.jsx)(Uh.c, {
                            icon: kk.icon
                          })
                        }), (0, eh.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: kk.name
                        })]
                      }), kk.current && (0, eh.jsx)("span", {
                        className: ch()("SkyblockMapHereBadge", {
                          Above: kk.position[1] > 50
                        }),
                        children: Jk("skyblockGame:mapYouAreHere")
                      })]
                    }, kk.id)
                  })), jk.portals.map((kk => (0, eh.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${kk.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${kk.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, eh.jsxs)(Rh.d, {
                      className: "SkyblockMapPin",
                      disabled: Hk.pending,
                      onClick: () => {
                        ck.travel(kk.travelKind, kk.travelId)
                      },
                      children: [(0, eh.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: kk.colour
                        },
                        "aria-hidden": "true",
                        children: (0, eh.jsx)(Uh.c, {
                          icon: kk.icon
                        })
                      }), (0, eh.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: kk.name
                      })]
                    })
                  }, kk.id))), jk.local && (0, eh.jsx)(gh, {
                    controller: xk
                  })]
                })
              }), ek && (0, eh.jsx)(Sh.c, {
                zoom: Xk,
                zoomInLabel: Jk("skyblockGame:mapZoomIn"),
                zoomOutLabel: Jk("skyblockGame:mapZoomOut")
              }), (0, eh.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Hk.feedback
              })]
            })
          }), (0, eh.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [jk.progress && (0, eh.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, eh.jsx)("span", {
                children: jk.progress
              }), (0, eh.jsx)(ih, {
                percent: jk.percent,
                label: jk.progress
              })]
            }), jk.noLandmarks && (0, eh.jsx)("span", {
              children: Jk("skyblockGame:mapNoLandmarks")
            }), jk.canTravel && (0, eh.jsx)("span", {
              className: "SkyblockMapHint",
              children: Jk("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Dh(kk) {
      let {
        view: mk,
        controller: Gk,
        navigation: Qk
      } = kk;
      const {
        t: hk
      } = (0, Mh.F)(), {
        isTouchScreen: ck
      } = (0, xh.o)(["isTouchScreen"]);
      return (0, eh.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": hk("skyblockGame:mapLocal"),
        children: [ck && (0, eh.jsx)(Rh.d, {
          className: "SkyblockMinimapOpen",
          onClick: Gk.showLocal,
          children: hk("skyblockGame:map")
        }), (0, eh.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: mk.colour
          },
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Qk.display.mountTerrain,
            style: {
              width: mk.width,
              height: mk.height
            },
            children: [(0, eh.jsx)(Ch, {
              imageKey: mk.imageKey,
              fallbackImageKey: mk.fallbackImageKey,
              geometryKey: mk.geometryKey,
              alt: mk.label
            }), (0, eh.jsx)(Ih, {
              mount: Qk.display.mountMinimapSearchArea
            }), mk.markers.map((kk => (0, eh.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${kk.position[0]}%`,
                top: `${kk.position[1]}%`,
                color: kk.colour
              },
              title: kk.name,
              children: (0, eh.jsx)(Uh.c, {
                icon: kk.icon
              })
            }, kk.id)))]
          }), (0, eh.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: hk("skyblockGame:mapYouAreHere"),
            children: (0, eh.jsx)(Uh.c, {
              icon: "player"
            })
          })]
        }), (0, eh.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: mk.caption
        })]
      })
    }

    function ah(kk) {
      let {
        controller: mk
      } = kk;
      return (0, eh.jsxs)("div", {
        className: "SkyblockCompass",
        ref: mk.display.mountCompass,
        children: [(0, eh.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, eh.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, eh.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function wh(kk) {
      let {
        controller: mk,
        surface: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)(), hk = (0, nh.k)(Wm, mk.getSnapshot()), ck = Lh();
      return hk.enabled ? (0, eh.jsxs)(eh.Fragment, {
        children: ["hud" === Gk && (0, eh.jsx)(Hh.g, {
          placement: "statBars",
          children: hk.hud && (0, eh.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": hk.hud.colour
            },
            children: [(0, eh.jsx)(ih, {
              percent: hk.hud.skill.percent,
              label: hk.hud.skill.xp,
              levelUpToken: hk.hud.levelUpToken,
              colour: hk.hud.colour
            }), (0, eh.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, eh.jsxs)("span", {
                children: [hk.hud.skill.label, " \xb7 ", hk.hud.skill.level]
              }), (0, eh.jsx)("span", {
                children: hk.hud.gain
              })]
            })]
          })
        }), "hud" === Gk && (0, eh.jsx)(Hh.g, {
          children: hk.hud && (0, eh.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, eh.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, eh.jsx)("strong", {
                children: hk.hud.skill.label
              }), (0, eh.jsx)("span", {
                children: hk.hud.gain
              })]
            }), (0, eh.jsx)(ih, {
              percent: hk.hud.skill.percent,
              label: hk.hud.skill.xp,
              levelUpToken: hk.hud.levelUpToken,
              colour: hk.hud.colour
            }), (0, eh.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, eh.jsx)("span", {
                children: hk.hud.skill.level
              }), (0, eh.jsx)("span", {
                children: hk.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Gk && (0, eh.jsx)(oh.b, {
          show: hk.open,
          close: mk.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, eh.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: ck,
            onKeyDown: Ph,
            children: [(0, eh.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, eh.jsxs)("div", {
                children: [(0, eh.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Qk("skyblockGame:skills")
                }), (0, eh.jsx)("p", {
                  children: Qk("skyblockGame:skillsIntro")
                })]
              }), (0, eh.jsx)(Rh.g, {
                padIgnore: !0,
                onClick: mk.dismiss
              })]
            }), (0, eh.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, eh.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: hk.skills.map((kk => (0, eh.jsxs)(Rh.d, {
                  className: ch()("SkyblockSkillCard", {
                    Selected: kk.selected
                  }),
                  ariaPressed: kk.selected,
                  onClick: () => {
                    mk.select(kk.id)
                  },
                  children: [(0, eh.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, eh.jsx)(dh.b, {
                      itemName: kk.icon,
                      amount: 0
                    })
                  }), (0, eh.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, eh.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, eh.jsx)("strong", {
                        children: kk.label
                      }), (0, eh.jsx)("span", {
                        children: kk.level
                      })]
                    }), (0, eh.jsx)(ih, {
                      percent: kk.percent,
                      label: `${kk.label}: ${kk.xp}`
                    }), (0, eh.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: kk.xp
                    })]
                  })]
                }, kk.id)))
              }), hk.detail && (0, eh.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, eh.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, eh.jsx)(dh.b, {
                    itemName: hk.detail.icon,
                    amount: 0
                  })
                }), (0, eh.jsx)("h3", {
                  children: hk.detail.label
                }), (0, eh.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: hk.detail.level
                }), (0, eh.jsx)("p", {
                  children: hk.detail.description
                }), (0, eh.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, eh.jsx)("strong", {
                    children: Qk("skyblockGame:currentBenefit")
                  }), (0, eh.jsx)("span", {
                    children: hk.detail.benefit
                  })]
                }), (0, eh.jsx)(ih, {
                  percent: hk.detail.percent,
                  label: hk.detail.xp
                }), (0, eh.jsx)("p", {
                  children: hk.detail.xp
                }), (0, eh.jsx)("h4", {
                  children: Qk("skyblockGame:earnXp")
                }), (0, eh.jsx)("ul", {
                  children: hk.detail.sources.map((kk => (0, eh.jsx)("li", {
                    children: kk
                  }, kk)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Eh = Gk(1770),
      Yh = Gk(7834),
      Oh = Gk(439);

    function Kh(kk) {
      let {
        item: mk
      } = kk;
      return (0, eh.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, eh.jsx)(dh.b, {
          itemName: mk,
          amount: 0
        })
      })
    }

    function bh(kk) {
      let {
        name: mk,
        percent: Gk,
        progress: Qk
      } = kk;
      return (0, eh.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, eh.jsx)(ih, {
          percent: Gk,
          label: `${(0,Oh.Mb)(mk)}: ${Qk}`
        }), (0, eh.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Qk
        })]
      })
    }

    function th(kk) {
      let {
        subquests: mk,
        showDescriptions: Gk = !1
      } = kk;
      return (0, eh.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: mk.map((kk => {
          const mk = Gk && "completed" === kk.status,
            Qk = (0, eh.jsxs)("li", {
              className: ch()("SkyblockQuestStep", kk.status, {
                JustFinished: kk.justFinished,
                JustUnlocked: kk.justUnlocked
              }),
              tabIndex: mk ? 0 : void 0,
              children: [null !== kk.iconItem && (0, eh.jsx)(Kh, {
                item: kk.iconItem
              }), null === kk.iconItem && (0, eh.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === kk.status ? "\u2713" : "skipped" === kk.status ? "\u2212" : "\u25cb"
              }), (0, eh.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, eh.jsx)("strong", {
                  children: (0, eh.jsx)(Yh.b, {
                    text: kk.name
                  })
                }), Gk && !mk && (0, eh.jsx)("span", {
                  children: (0, eh.jsx)(Yh.b, {
                    text: kk.description
                  })
                }), null !== kk.barPercent && (0, eh.jsx)(bh, {
                  name: kk.name,
                  percent: kk.barPercent,
                  progress: kk.progress
                }), null === kk.barPercent && !mk && (0, eh.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: kk.statusLabel
                })]
              })]
            }, kk.id);
          return mk ? (0, eh.jsx)(Eh.h, {
            delayShow: 200,
            tooltipInner: (0, eh.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, eh.jsx)("span", {
                children: (0, eh.jsx)(Yh.b, {
                  text: kk.description
                })
              }), (0, eh.jsx)("strong", {
                children: kk.statusLabel
              })]
            }),
            children: Qk
          }, kk.id) : Qk
        }))
      })
    }

    function Bh(kk) {
      let {
        quest: mk,
        select: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)(), hk = mk.focusStep;
      return (0, eh.jsxs)(Rh.d, {
        className: ch()("SkyblockQuestCard", {
          Selected: mk.selected,
          Tracked: mk.tracked
        }),
        onClick: () => {
          Gk(mk.id)
        },
        children: [(0, eh.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, eh.jsx)("strong", {
            children: (0, eh.jsx)(Yh.b, {
              text: mk.name
            })
          }), mk.tracked && (0, eh.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Qk("skyblockGame:currentQuest")
          })]
        }), hk && (0, eh.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== hk.iconItem && (0, eh.jsx)(Kh, {
            item: hk.iconItem
          }), (0, eh.jsx)(bh, {
            name: hk.name,
            percent: hk.barPercent,
            progress: hk.progress
          })]
        }), (0, eh.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: mk.progress
        })]
      })
    }

    function Nh(kk) {
      let {
        controller: mk,
        surface: Gk
      } = kk;
      const Qk = (0, nh.k)(ym, mk.getSnapshot()),
        {
          t: hk
        } = (0, Mh.F)(),
        ck = Lh();
      return Qk.enabled ? (0, eh.jsxs)(eh.Fragment, {
        children: ["hud" === Gk && (0, eh.jsx)(eh.Fragment, {
          children: Qk.tracked && (0, eh.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Am,
            children: (0, eh.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Qk.trackedStepPulse > 0 && (0, eh.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Qk.trackedStepPulse), (0, eh.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: hk("skyblockGame:currentQuest")
              }), (0, eh.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, eh.jsx)("strong", {
                  children: (0, eh.jsx)(Yh.b, {
                    text: Qk.tracked.name
                  })
                }), null !== Qk.tracked.clock && (0, eh.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Qk.tracked.clock
                })]
              }), (0, eh.jsx)(th, {
                subquests: Qk.tracked.subquests
              })]
            })
          })
        }), "menu" === Gk && (0, eh.jsx)(oh.b, {
          show: Qk.open,
          close: mk.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, eh.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: ck,
            onKeyDown: Ph,
            children: [(0, eh.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, eh.jsx)("div", {
                children: (0, eh.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: hk("skyblockGame:quests")
                })
              }), (0, eh.jsx)(Rh.g, {
                padIgnore: !0,
                onClick: mk.dismiss
              })]
            }), (0, eh.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, eh.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, eh.jsx)("h3", {
                  children: hk("skyblockGame:current")
                }), 0 === Qk.active.length && (0, eh.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: hk("skyblockGame:noActiveQuests")
                }), Qk.active.map((kk => (0, eh.jsx)(Bh, {
                  quest: kk,
                  select: mk.select
                }, kk.id))), (0, eh.jsx)("h3", {
                  children: (0, eh.jsxs)("button", {
                    type: "button",
                    className: ch()("SkyblockQuestSectionToggle", {
                      Expanded: Qk.completedExpanded
                    }),
                    "aria-expanded": Qk.completedExpanded,
                    onClick: mk.toggleCompleted,
                    children: [(0, eh.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), hk("skyblockGame:completed"), (0, eh.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Qk.completed.length
                    })]
                  })
                }), Qk.completedExpanded && 0 === Qk.completed.length && (0, eh.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: hk("skyblockGame:noCompletedQuests")
                }), Qk.completedExpanded && Qk.completed.map((kk => (0, eh.jsx)(Bh, {
                  quest: kk,
                  select: mk.select
                }, kk.id)))]
              }), Qk.detail && (0, eh.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Qk.detail.completed && (0, eh.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: hk("skyblockGame:completedQuest")
                }), (0, eh.jsx)("h3", {
                  children: (0, eh.jsx)(Yh.b, {
                    text: Qk.detail.name
                  })
                }), (0, eh.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, eh.jsx)(Yh.b, {
                    text: Qk.detail.description
                  })
                }), (0, eh.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Qk.detail.progress, null !== Qk.detail.clock && (0, eh.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Qk.detail.clock
                  })]
                }), (0, eh.jsx)(th, {
                  subquests: Qk.detail.subquests,
                  showDescriptions: !0
                }), Qk.detail.tracked && (0, eh.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Qk.detail.trackLabel
                }), !Qk.detail.completed && !Qk.detail.tracked && (0, eh.jsx)(Rh.k, {
                  onClick: mk.trackSelected,
                  disabled: !Qk.detail.canTrack,
                  children: Qk.detail.trackLabel
                }), Qk.detail.canViewDialogue && (0, eh.jsx)(Rh.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: mk.viewDialogue,
                  children: hk("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Wh = Gk(1807),
      Vh = Gk(4529);

    function zh(kk, mk, Gk, Qk, hk) {
      const ck = kk => "linear" === hk ? kk : {
          Nc: hk,
          point: kk
        },
        xk = {};
      for (const [Hk, Jk] of Qk)
        for (const [mk, Gk] of Object.entries(kk(Hk, Jk, ck))) xk[mk] ??= {
          timeline: []
        }, xk[mk].timeline.push(Gk);
      return {
        Oc: mk,
        loop: Gk,
        bc: xk
      }
    }
    const Ah = .547,
      yh = .022,
      Fh = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      fh = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function rh(kk, mk, Gk) {
      const {
        drop: Qk = 0,
        shift: hk = 0,
        torso: ck = 0,
        nod: xk = 0,
        tilt: Hk = 0,
        legs: Jk = [0, 0],
        arms: dk = 0,
        spread: Zk = 0
      } = mk, jk = Ah * Math.cos(ck) - yh * Math.sin(ck), Mk = Ah * Math.sin(ck) + yh * Math.cos(ck), nk = Gk([0, -Qk, hk]);
      return {
        LowerBody: {
          timeFraction: kk,
          position: nk,
          rotation: Gk([0, 0, 0])
        },
        UpperBody: {
          timeFraction: kk,
          position: nk,
          rotation: Gk([ck, 0, Hk])
        },
        HeadMesh: {
          timeFraction: kk,
          position: Gk([0, jk - Ah - Qk, Mk - yh + hk]),
          rotation: Gk([ck + xk, 0, Hk])
        },
        LegLeftMesh: {
          timeFraction: kk,
          rotation: Gk([Jk[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: kk,
          rotation: Gk([Jk[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: Gk([dk, 0, Zk])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: Gk([dk, 0, -Zk])
        }
      }
    }

    function sh(kk, mk, Gk) {
      return zh(rh, kk, mk, Gk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function kc(kk) {
      return "number" === typeof kk ? [kk, kk] : kk
    }

    function mc(kk, mk, Gk) {
      const {
        rise: Qk = 0,
        shift: hk = 0,
        torso: ck = 0,
        twist: xk = 0,
        tilt: Hk = 0,
        nod: Jk = 0,
        cock: dk = 0,
        arms: Zk = 0,
        spread: jk = 0
      } = mk, [Mk, nk] = kc(Zk), [ek, Xk] = kc(jk);
      return {
        TorsoNode: {
          timeFraction: kk,
          position: Gk([0, Qk, hk]),
          rotation: Gk([ck, xk, Hk])
        },
        HeadMesh: {
          timeFraction: kk,
          rotation: Gk([Jk, 0, dk])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: Gk([Mk, 0, ek])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: Gk([nk, 0, -Xk])
        }
      }
    }
    const Gc = [1.0625, -1, 0];

    function Qc(kk) {
      return "number" === typeof kk ? [kk, kk] : kk
    }

    function hc(kk, mk, Gk) {
      const {
        drop: Qk = 0,
        shift: hk = 0,
        torso: ck = 0,
        tilt: xk = 0,
        nod: Hk = 0,
        cock: Jk = 0,
        legs: dk = [0, 0],
        arms: Zk = 0,
        spread: jk = 0
      } = mk, [Mk, nk] = Qc(Zk), [ek, Xk] = Qc(jk), Uk = -ck, gk = -xk, [lk, pk, qk] = function(kk, mk) {
        const [Gk, Qk, hk] = [-Gc[0], Gc[1], -Gc[2]], ck = Gk * Math.cos(mk) - Qk * Math.sin(mk), xk = Gk * Math.sin(mk) + Qk * Math.cos(mk);
        return [ck - Gk, -(xk * Math.cos(kk) - hk * Math.sin(kk) - Qk), xk * Math.sin(kk) + hk * Math.cos(kk) - hk]
      }(Uk, gk), Ck = Gk([0, -Qk, hk]);
      return {
        TorsoNode: {
          timeFraction: kk,
          position: Gk([lk, pk - Qk, qk + hk]),
          rotation: Gk([Uk, 0, gk])
        },
        HeadMesh: {
          timeFraction: kk,
          rotation: Gk([-Hk, 0, -Jk])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: Gk([-Mk, 0, -ek])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: Gk([-nk, 0, Xk])
        },
        LegLeftMesh: {
          timeFraction: kk,
          position: Ck,
          rotation: Gk([-dk[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: kk,
          position: Ck,
          rotation: Gk([-dk[1], 0, 0])
        }
      }
    }
    var cc = Gk(42040),
      xc = Gk(65545),
      Hc = Gk(42037);

    function Jc(kk, mk, Gk) {
      var Qk, hk;
      const ck = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return kk + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - kk) * Gk
        },
        [xk, Hk] = null !== (Qk = kk.legs) && void 0 !== Qk ? Qk : [0, 0],
        [Jk, dk] = null !== (hk = mk.legs) && void 0 !== hk ? hk : [0, 0];
      return {
        drop: ck(kk.drop, mk.drop),
        shift: ck(kk.shift, mk.shift),
        torso: ck(kk.torso, mk.torso),
        nod: ck(kk.nod, mk.nod),
        tilt: ck(kk.tilt, mk.tilt),
        legs: [ck(xk, Jk), ck(Hk, dk)],
        arms: ck(kk.arms, mk.arms),
        spread: ck(kk.spread, mk.spread)
      }
    }
    const dc = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Zc = sh(4400, !0, [
        [0, dc],
        [.16, {
          ...dc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, dc],
        [.44, {
          ...dc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Jc(dc, Fh, .7)],
        [.66, Jc(dc, Fh, .78)],
        [.74, Jc(dc, fh, .65)],
        [.86, {
          ...dc,
          drop: .14
        }],
        [1, dc]
      ], "catmull-rom-spline"),
      jc = {
        ...dc,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Mc = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      nc = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ec = {
        caveGolem: Zc,
        magmaGolem: sh(3600, !0, [
          [0, jc],
          [.12, {
            ...jc,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...jc,
            tilt: -.08
          }],
          [.4, {
            ...jc,
            tilt: .06,
            drop: .11
          }],
          [.52, Jc(jc, Fh, .9)],
          [.62, Jc(jc, fh, .8)],
          [.7, Jc(jc, fh, .45)],
          [.78, Jc(jc, fh, .85)],
          [.9, {
            ...jc,
            drop: .17
          }],
          [1, jc]
        ], "catmull-rom-spline"),
        frostWraith: function(kk, mk, Gk) {
          return zh(mc, kk, mk, Gk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Mc],
          [.14, {
            ...Mc,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Mc,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Mc,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Mc,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Mc,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Mc,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Mc,
            rise: .16,
            tilt: -.04
          }],
          [1, Mc]
        ], "catmull-rom-spline"),
        tikiTerror: function(kk, mk, Gk) {
          return zh(hc, kk, mk, Gk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, nc],
          [.16, {
            ...nc,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, nc],
          [.44, {
            ...nc,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.56, {
            drop: -.03,
            torso: -.28,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.64, {
            drop: -.03,
            torso: -.32,
            tilt: .05,
            nod: -.52,
            legs: [-.12, .12],
            arms: -1.5,
            spread: 1.2
          }],
          [.72, {
            drop: -.03,
            torso: -.28,
            tilt: -.05,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.86, {
            ...nc,
            drop: .1
          }],
          [1, nc]
        ], "catmull-rom-spline")
      },
      Xc = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Uc = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      gc = Object.fromEntries(Object.entries(ec).map((kk => {
        let [mk, Gk] = kk;
        return [mk, (0, Hc.b)((0, cc.b)(Gk), mk)]
      })));

    function lc(kk) {
      const mk = function(kk) {
        var mk;
        const Gk = (0, xc.c)(kk).poseRig;
        return null !== (mk = Uc[kk]) && void 0 !== mk ? mk : void 0 === Gk ? null : Xc[Gk]
      }(kk);
      return null === mk ? null : gc[mk]
    }

    function pc(kk) {
      return {
        "--difficulty-colour": kk
      }
    }
    const qc = (0, Lk.lazy)((() => (0, Vh.b)(Gk.e(291).then((() => Gk(68010))), (kk => kk.MobPreview))));

    function Cc(kk) {
      var mk, Gk, Qk;
      let {
        picker: hk,
        controller: ck
      } = kk;
      const {
        t: xk
      } = (0, Mh.F)(), Hk = Lh(), {
        page: Jk
      } = hk;
      return (0, eh.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Hk,
        onKeyDown: kk => {
          "ArrowLeft" === kk.key ? (kk.preventDefault(), kk.stopPropagation(), ck.previous()) : "ArrowRight" === kk.key ? (kk.preventDefault(), kk.stopPropagation(), ck.next()) : Ph(kk)
        },
        style: pc(Jk.colour),
        children: [(0, eh.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, eh.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: hk.dungeonName
          }), (0, eh.jsx)(Rh.g, {
            padIgnore: !0,
            onClick: ck.dismiss
          })]
        }), (0, eh.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, eh.jsx)(Rh.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !hk.canPrevious,
              onClick: ck.previous,
              children: (0, eh.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, eh.jsx)(Wh.c, {
                  name: "angle-up"
                })
              })
            }), (0, eh.jsxs)("div", {
              className: ch()("SkyblockBossPickerBoss", {
                Locked: !Jk.unlocked
              }),
              children: [null !== Jk.bossMobType && (0, eh.jsx)(Lk.Suspense, {
                fallback: (0, eh.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, eh.jsx)(qc, {
                  className: "SkyblockBossPickerModel",
                  mobType: Jk.bossMobType,
                  variation: Jk.bossMobVariation,
                  animation: null !== (mk = lc(Jk.bossMobType)) && void 0 !== mk ? mk : void 0
                })
              }), null === Jk.bossMobType && (0, eh.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, eh.jsx)(Rh.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !hk.canNext,
              onClick: ck.next,
              children: (0, eh.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, eh.jsx)(Wh.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, eh.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Jk.beaten && (0, eh.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Jk.label]
            }), (0, eh.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Gk = Jk.bossName) && void 0 !== Gk ? Gk : "???"
            }), (0, eh.jsxs)("span", {
              className: ch()("SkyblockBossPickerRecord", {
                Locked: null !== Jk.lockedHint
              }),
              children: [null !== Jk.lockedHintHighlight && (0, eh.jsxs)(eh.Fragment, {
                children: [Jk.lockedHintHighlight.before, (0, eh.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: pc(Jk.lockedHintHighlight.colour),
                  children: [null !== Jk.lockedHintHighlight.icon && (0, eh.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, eh.jsx)(dh.b, {
                      itemName: Jk.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Jk.lockedHintHighlight.name]
                }), Jk.lockedHintHighlight.after]
              }), null === Jk.lockedHintHighlight && (null !== (Qk = Jk.lockedHint) && void 0 !== Qk ? Qk : Jk.summary)]
            })]
          }), (0, eh.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: hk.pages.map((kk => (0, eh.jsx)("span", {
              className: ch()("SkyblockBossPickerDot", {
                Current: kk.current,
                Locked: !kk.unlocked
              }),
              style: pc(kk.colour)
            }, kk.difficulty)))
          }), (0, eh.jsx)(Rh.p, {
            className: "SkyblockBossPickerFight",
            disabled: !Jk.unlocked,
            onClick: ck.enter,
            children: xk("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function oc(kk) {
      let {
        dungeon: mk,
        select: Gk
      } = kk;
      return (0, eh.jsxs)(Rh.d, {
        className: ch()("SkyblockDungeonCard", {
          Selected: mk.selected
        }),
        onClick: () => {
          Gk(mk.id)
        },
        children: [(0, eh.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, eh.jsx)("strong", {
            children: mk.name
          }), (0, eh.jsx)("span", {
            children: mk.beatenSummary
          })]
        }), (0, eh.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: mk.difficulties.map((kk => (0, eh.jsxs)("span", {
            className: ch()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: kk.beaten
            }),
            style: pc(kk.colour),
            title: kk.summary,
            children: [kk.beaten && (0, eh.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), kk.label]
          }, kk.difficulty)))
        })]
      })
    }

    function Rc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(sm, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh();
      return Gk.enabled ? (0, eh.jsxs)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Gk.picker && (0, eh.jsx)(Cc, {
          picker: Gk.picker,
          controller: mk
        }), !Gk.picker && (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Qk("skyblockGame:dungeons")
              }), (0, eh.jsx)("p", {
                children: Qk("skyblockGame:dungeonsIntro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: mk.dismiss
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, eh.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Gk.dungeons.map((kk => (0, eh.jsx)(oc, {
                dungeon: kk,
                select: mk.select
              }, kk.id)))
            }), Gk.detail && (0, eh.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, eh.jsx)("h3", {
                children: Gk.detail.name
              }), (0, eh.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Gk.detail.difficulties.map((kk => (0, eh.jsxs)("li", {
                  className: ch()("SkyblockDungeonRecord", {
                    Beaten: kk.beaten
                  }),
                  children: [(0, eh.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: pc(kk.colour),
                    children: [kk.beaten && (0, eh.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), kk.label]
                  }), (0, eh.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: kk.summary
                  })]
                }, kk.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Pc(kk) {
      let {
        collection: mk,
        select: Gk
      } = kk;
      return (0, eh.jsxs)(Rh.d, {
        className: ch()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: mk.selected,
          Locked: mk.locked
        }),
        ariaPressed: mk.selected,
        onClick: () => {
          Gk(mk.id)
        },
        children: [(0, eh.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, eh.jsx)(dh.b, {
            itemName: mk.icon,
            amount: 0
          })
        }), (0, eh.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, eh.jsx)("strong", {
              children: mk.name
            }), (0, eh.jsx)("span", {
              children: mk.tier
            })]
          }), (0, eh.jsx)(ih, {
            percent: mk.percent,
            label: `${mk.name}: ${mk.progress}`
          }), (0, eh.jsx)("span", {
            className: "SkyblockSkillXp",
            children: mk.progress
          })]
        })]
      })
    }

    function Lc(kk) {
      let {
        collection: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)();
      return (0, eh.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, eh.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, eh.jsx)(dh.b, {
            itemName: mk.icon,
            amount: 0
          })
        }), (0, eh.jsx)("h3", {
          children: mk.name
        }), (0, eh.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: mk.tier
        }), (0, eh.jsx)("p", {
          children: mk.locked ? Gk("skyblockGame:collectionLocked") : mk.count
        }), null !== mk.nextReward && (0, eh.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, eh.jsx)("strong", {
            children: Gk("skyblockGame:collectionNextReward")
          }), (0, eh.jsx)("span", {
            children: mk.nextReward
          })]
        }), (0, eh.jsx)(ih, {
          percent: mk.percent,
          label: mk.progress
        }), (0, eh.jsx)("p", {
          children: mk.progress
        })]
      })
    }

    function ic(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(qG, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh();
      return Gk.enabled ? (0, eh.jsx)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Qk("skyblockGame:collections")
              }), (0, eh.jsxs)("p", {
                children: [Qk("skyblockGame:collectionsIntro"), " ", Gk.tiersUnlocked]
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: mk.dismiss
            })]
          }), (0, eh.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Gk.categories.map((kk => (0, eh.jsxs)(Rh.d, {
              className: ch()("SkyblockCollectionCategory", {
                Selected: kk.selected
              }),
              ariaPressed: kk.selected,
              padTabSelected: kk.selected,
              onClick: () => {
                mk.selectCategory(kk.id)
              },
              children: [(0, eh.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, eh.jsx)(dh.b, {
                  itemName: kk.icon,
                  amount: 0
                })
              }), (0, eh.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, eh.jsx)("strong", {
                  children: kk.label
                }), (0, eh.jsx)("span", {
                  children: kk.tiers
                })]
              })]
            }, kk.id)))
          }), (0, eh.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, eh.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Gk.collections.map((kk => (0, eh.jsx)(Pc, {
                collection: kk,
                select: mk.select
              }, kk.id)))
            }), Gk.detail && (0, eh.jsx)(Lc, {
              collection: Gk.detail
            })]
          })]
        })
      }) : null
    }
    const Ic = ["completed", "active", "available", "locked"],
      Tc = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function vc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(DG, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh();
      return Gk.enabled ? (0, eh.jsx)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Qk("skyblockDevQuests:title")
              }), (0, eh.jsx)("p", {
                children: Qk("skyblockDevQuests:intro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              onClick: mk.dismiss
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Ic.map((kk => (0, eh.jsx)("span", {
              className: ch()("SkyblockQuestGraphLegendState", kk),
              children: Qk(`skyblockDevQuests:state_${kk}`)
            }, kk))), Tc.map((kk => (0, eh.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, eh.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, eh.jsx)("line", {
                  className: ch()("SkyblockQuestGraphEdge", kk),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Qk(`skyblockDevQuests:edge_${kk}`)]
            }, kk)))]
          }), (0, eh.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, eh.jsxs)("div", {
              className: ch()("SkyblockQuestGraphCanvas", {
                Planning: Gk.planning
              }),
              style: {
                width: Gk.width,
                height: Gk.height
              },
              children: [(0, eh.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Gk.width,
                height: Gk.height,
                "aria-hidden": "true",
                children: [(0, eh.jsx)("defs", {
                  children: (0, eh.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, eh.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Gk.edges.map((kk => (0, eh.jsx)("path", {
                  className: ch()("SkyblockQuestGraphEdge", kk.kind, {
                    InPlan: kk.inPlan
                  }),
                  d: kk.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, kk.key)))]
              }), Gk.nodes.map((kk => (0, eh.jsxs)("button", {
                type: "button",
                className: ch()("SkyblockQuestGraphNode", kk.state, {
                  InPlan: kk.inPlan,
                  Hovered: kk.hovered
                }),
                style: {
                  left: kk.left,
                  top: kk.top,
                  width: 190,
                  height: 52
                },
                title: kk.id,
                onMouseEnter: () => {
                  mk.hover(kk.id)
                },
                onMouseLeave: () => {
                  mk.hover(null)
                },
                onFocus: () => {
                  mk.hover(kk.id)
                },
                onBlur: () => {
                  mk.hover(null)
                },
                onClick: () => {
                  mk.jump(kk.id)
                },
                children: [(0, eh.jsx)("strong", {
                  children: kk.name
                }), (0, eh.jsx)("span", {
                  children: kk.detail
                })]
              }, kk.id)))]
            })
          })]
        })
      }) : null
    }
    const Sc = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      uc = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${zG}ms`,
        "--forge-duration": "2150ms"
      },
      Dc = Array.from({
        length: 18
      }, ((kk, mk) => ({
        "--ember-left": `${(4+92*(.618034*mk%1)).toFixed(1)}%`,
        "--ember-size": 3 + mk % 3 * 2 + "px",
        "--ember-drift": 14 * (mk % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*mk%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*mk%8).toFixed(2)}s`
      })));

    function ac(kk) {
      if (kk.style.removeProperty("--part-size"), null === kk.parentElement || "wrap" === getComputedStyle(kk.parentElement).flexWrap) return;
      const mk = [...kk.children],
        Gk = getComputedStyle(kk),
        Qk = parseFloat(Gk.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        hk = (kk.clientHeight - parseFloat(Gk.rowGap) * (mk.length - 1)) / mk.length,
        ck = mk.map((kk => {
          const mk = getComputedStyle(kk),
            Gk = kk.querySelector("h3"),
            ck = kk.querySelector(".SkyblockForgeParts");
          if (null === Gk || null === ck) return Qk;
          const xk = hk - parseFloat(mk.paddingTop) - parseFloat(mk.paddingBottom) - Gk.offsetHeight - parseFloat(getComputedStyle(Gk).marginBottom),
            Hk = parseFloat(getComputedStyle(ck).columnGap),
            Jk = ck.children.length;
          let dk = 0;
          for (let Qk = 1; Qk <= Jk; Qk++) {
            const kk = Math.ceil(Jk / Qk);
            dk = Math.max(dk, Math.min((ck.clientWidth - Hk * (Qk - 1)) / Qk, (xk - Hk * (kk - 1)) / kk))
          }
          return dk
        }));
      kk.style.setProperty("--part-size", `${Math.floor(Math.max(Qk,Math.min(...ck)))}px`)
    }

    function wc(kk) {
      var mk, Gk, Qk, hk, ck;
      let {
        controller: xk
      } = kk;
      const Hk = (0, nh.k)(kQ, xk.getSnapshot()),
        {
          t: Jk
        } = (0, Mh.F)(),
        dk = Lh(),
        Zk = function() {
          const kk = (0, Lk.useRef)(null),
            mk = (0, Lk.useRef)(null);
          return (0, Lk.useLayoutEffect)((() => {
            null !== kk.current && ac(kk.current)
          })), (0, Lk.useCallback)((Gk => {
            var Qk;
            null === (Qk = mk.current) || void 0 === Qk || Qk.disconnect(), mk.current = null, kk.current = Gk, null !== Gk && (mk.current = new ResizeObserver((() => {
              ac(Gk)
            })), mk.current.observe(Gk))
          }), [])
        }(),
        jk = function(kk) {
          const mk = (0, Lk.useRef)(null);
          return (0, Lk.useLayoutEffect)((() => {
            const kk = mk.current;
            if (null !== kk) {
              kk.style.removeProperty("font-size");
              for (let mk = 1.7; mk > 1.1 && kk.scrollWidth > kk.clientWidth; mk -= .1) kk.style.fontSize = mk - .1 + "rem"
            }
          }), [kk]), (0, Lk.useCallback)((kk => {
            mk.current = kk
          }), [])
        }(null === (mk = Hk.preview) || void 0 === mk ? void 0 : mk.name),
        nk = (0, Lk.useRef)(null),
        ek = (0, Lk.useRef)({}),
        Xk = Hk.forging,
        Uk = null !== (Gk = null === Xk || void 0 === Xk ? void 0 : Xk.preview.tier) && void 0 !== Gk ? Gk : 0,
        gk = null !== (Qk = null === Xk || void 0 === Xk ? void 0 : Xk.preview.named) && void 0 !== Qk && Qk,
        lk = (0, Lk.useMemo)((() => {
          return null === Xk ? null : {
            flames: (kk = Uk, mk = gk, Array.from({
              length: 26 + 6 * kk + (mk ? 20 : 0)
            }, ((kk, mk) => {
              const Gk = mk < 6,
                Qk = Math.random() * Math.PI * 2,
                hk = Gk ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                ck = Math.cos(Qk) * hk,
                xk = Math.sin(Qk) * hk - 2 - 3 * Math.random(),
                Hk = Math.random(),
                [Jk, dk, Zk] = Gk ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Hk < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Hk < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Hk < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Jk,
                "--x0": `${(.15*ck).toFixed(2)}rem`,
                "--y0": `${(.15*xk).toFixed(2)}rem`,
                "--x": `${ck.toFixed(2)}rem`,
                "--y": `${xk.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${dk.toFixed(2)}rem`,
                "--duration": `${Math.round(Zk)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: FG(Uk, gk)
          };
          var kk, mk
        }), [null === Xk || void 0 === Xk ? void 0 : Xk.id]);
      if (!Hk.enabled) return null;
      const pk = Hk.preview,
        qk = Hk.arriving,
        Ck = null !== qk && !qk.sameSword,
        Rk = null !== pk && (0, eh.jsx)(dh.b, {
          itemName: pk.baseSword,
          amount: 0,
          enchantmentTier: pk.enchantmentTier
        });
      return (0, eh.jsx)(oh.b, {
        show: Hk.open,
        close: xk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: dk,
          onKeyDown: Ph,
          children: [(0, eh.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Dc.map(((kk, mk) => (0, eh.jsx)("span", {
              style: kk
            }, mk)))
          }), (0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Jk("skyblockGame:forgeTitle")
              }), (0, eh.jsx)("p", {
                children: Jk("skyblockGame:forgeIntro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              onClick: xk.dismiss
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, eh.jsx)("div", {
              ref: Zk,
              className: ch()("SkyblockForgeSlots", {
                Locked: null !== Xk
              }),
              children: Hk.slots.map((kk => (0, eh.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, eh.jsx)("h3", {
                  children: kk.label
                }), (0, eh.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: kk.parts.map((mk => (0, eh.jsx)("button", {
                    type: "button",
                    className: ch()("SkyblockForgePart", {
                      Selected: mk.selected,
                      Missing: mk.placeholder
                    }),
                    disabled: mk.placeholder,
                    title: mk.placeholder ? Jk("skyblockGame:forgePickParts") : mk.itemName,
                    "aria-pressed": mk.selected,
                    onClick: () => {
                      xk.select(kk.kind, mk.material)
                    },
                    children: (0, eh.jsx)(dh.b, {
                      itemName: mk.itemName,
                      amount: mk.owned
                    })
                  }, mk.material)))
                })]
              }, kk.kind)))
            }), (0, eh.jsxs)("div", {
              className: ch()("SkyblockForgeAnvil", {
                Named: null === pk || void 0 === pk ? void 0 : pk.named
              }),
              style: {
                "--tier": null === pk ? "transparent" : Mk.cb[pk.enchantmentTier]
              },
              children: [(0, eh.jsxs)("div", {
                className: ch()("SkyblockForgeAltar", {
                  Forging: null !== Xk
                }),
                style: null === Xk ? void 0 : uc,
                children: [(0, eh.jsxs)("div", {
                  className: ch()("SkyblockForgeMount", {
                    Arrive: null !== qk
                  }),
                  children: [null === pk && (0, eh.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, eh.jsx)(dh.b, {
                      itemName: Hk.unformedSword,
                      amount: 0
                    })
                  }), null !== pk && (0, eh.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== pk && null === Xk && (0, eh.jsx)("div", {
                    ref: nk,
                    className: "SkyblockForgeFloat",
                    children: (0, eh.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Rk
                    })
                  }), null !== pk && (0, eh.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: yG.map(((kk, mk) => (0, eh.jsx)("span", {
                      className: ch()({
                        Rune: "" !== kk.rune
                      }),
                      style: kk.style,
                      children: kk.rune
                    }, mk)))
                  }), null !== Xk && null !== lk && (0, eh.jsxs)(eh.Fragment, {
                    children: [(0, eh.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: lk.flames.map(((kk, mk) => (0, eh.jsx)("span", {
                        style: kk
                      }, mk)))
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: ek.current,
                      children: (0, eh.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Rk
                      })
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Uk >= 4 || gk) && (0, eh.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: lk.sparks.map(((kk, mk) => (0, eh.jsx)("span", {
                        style: kk
                      }, mk)))
                    }), (0, eh.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, eh.jsx)("p", {
                  className: ch()("SkyblockForgeStatus", null === (hk = Hk.status) || void 0 === hk ? void 0 : hk.tone),
                  children: null === (ck = Hk.status) || void 0 === ck ? void 0 : ck.text
                })]
              }), null === pk && (0, eh.jsx)("p", {
                className: ch()("SkyblockForgeName Waiting", {
                  ArriveText: Ck
                }),
                children: Jk(Hk.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== pk && (0, eh.jsx)("h3", {
                ref: jk,
                className: ch()("SkyblockForgeName", {
                  ArriveText: Ck
                }),
                title: pk.name,
                children: pk.name
              }), (null === pk || void 0 === pk ? void 0 : pk.named) && (0, eh.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Jk("skyblockGame:forgeSecret")
              }), (0, eh.jsxs)(Rh.p, {
                className: "SkyblockForgeButton",
                disabled: !Hk.canForge,
                title: null === pk ? void 0 : Jk("skyblockGame:forgeCoalOwned", {
                  owned: String(Hk.coalOwned)
                }),
                onClick: () => {
                  ek.current = function(kk) {
                    const mk = null === kk ? "none" : getComputedStyle(kk).transform,
                      Gk = new DOMMatrixReadOnly("none" === mk ? void 0 : mk);
                    return {
                      "--settle-y": `${Gk.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Gk.b,Gk.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(nk.current), sG(), xk.forge(!(0, wm.c)())
                },
                children: [Jk("skyblockGame:forgeButton"), null !== pk && (0, eh.jsxs)("span", {
                  className: ch()("SkyblockForgeCost", {
                    Short: pk.coalShort
                  }),
                  children: [(0, eh.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, eh.jsx)(dh.b, {
                      itemName: OG.e,
                      amount: 0
                    })
                  }), pk.coalCost]
                })]
              })]
            }), (0, eh.jsxs)("div", {
              className: ch()("SkyblockForgeDetails", {
                Named: null === pk || void 0 === pk ? void 0 : pk.named
              }),
              children: [(0, eh.jsx)("p", {
                className: ch()("SkyblockForgeLore", {
                  ArriveText: Ck
                }),
                title: null === pk || void 0 === pk ? void 0 : pk.lore,
                children: null === pk || void 0 === pk ? void 0 : pk.lore
              }), (0, eh.jsxs)("dl", {
                className: ch()("SkyblockForgeStats", {
                  ArriveText: Ck
                }),
                children: [null === pk && Sc.map((kk => (0, eh.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, eh.jsx)("dt", {
                    children: Jk(kk)
                  }), (0, eh.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, kk))), null === pk || void 0 === pk ? void 0 : pk.stats.map((kk => (0, eh.jsxs)("div", {
                  className: ch()("SkyblockForgeStat", {
                    Better: kk.better
                  }),
                  children: [(0, eh.jsx)("dt", {
                    children: kk.label
                  }), (0, eh.jsx)("dd", {
                    children: kk.value
                  })]
                }, kk.label)))]
              }), (0, eh.jsx)("ul", {
                className: ch()("SkyblockForgeEffects", {
                  ArriveText: Ck
                }),
                children: null === pk || void 0 === pk ? void 0 : pk.effects.map((kk => (0, eh.jsx)("li", {
                  children: kk
                }, kk)))
              })]
            })]
          })]
        })
      })
    }
    var Ec = Gk(65836);

    function Yc(kk) {
      let {
        itemName: mk,
        amount: Gk,
        owned: Qk
      } = kk;
      return (0, eh.jsxs)("span", {
        className: ch()("SmugglerPackPrice", {
          Short: Gk > Qk
        }),
        children: [(0, eh.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, eh.jsx)(dh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, eh.jsx)("span", {
          children: (0, jh.f)(Gk)
        })]
      })
    }

    function Oc(kk, mk) {
      return mk.justBought ? kk.justBought : mk.soldOut ? kk.soldOut : kk.buy
    }

    function Kc(kk) {
      let {
        keys: mk,
        deal: Gk,
        pending: Qk,
        boughtCount: hk,
        onBuy: ck
      } = kk;
      const {
        t: xk
      } = (0, Mh.F)(), Hk = function(kk) {
        return kk.prices.every((kk => {
          let {
            amount: mk,
            owned: Gk
          } = kk;
          return mk <= Gk
        }))
      }(Gk);
      return (0, eh.jsxs)("div", {
        className: ch()("SmugglerPackPocket", {
          Bought: Gk.justBought,
          Unaffordable: !Hk,
          SoldOut: Gk.soldOut && !Gk.justBought
        }),
        children: [(0, eh.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, eh.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, eh.jsx)(dh.b, {
            itemName: Gk.itemName,
            amount: 0,
            enchantmentTier: Gk.enchantmentTier
          }), Gk.amount > 1 && (0, eh.jsx)("span", {
            className: "SmugglerPackAmount",
            children: xk(mk.amount, {
              amount: Gk.amount
            })
          })]
        }), (0, eh.jsx)("h3", {
          children: Gk.displayName
        }), (0, eh.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, eh.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Gk.prices.map((kk => (0, eh.jsx)(Yc, {
              ...kk
            }, kk.itemName)))
          }), (0, eh.jsx)(Rh.d, {
            className: "SmugglerPackBuy",
            disabled: Gk.soldOut || !Hk || Qk,
            onClick: () => {
              ck(Gk.slot)
            },
            children: xk(Oc(mk, Gk))
          })]
        })]
      }, Gk.justBought ? hk : 0)
    }

    function bc(kk) {
      let {
        keys: mk,
        open: Gk,
        onDismiss: Qk,
        wallet: hk,
        deals: ck,
        rotatesAtMs: xk,
        status: Hk,
        pending: Jk,
        boughtCount: dk,
        onBuy: Zk,
        panelRef: jk,
        onKeyDown: Mk
      } = kk;
      const {
        t: nk
      } = (0, Mh.F)(), ek = (0, Ec.e)(mk, xk, Gk);
      return (0, eh.jsx)(oh.b, {
        show: Gk,
        close: Qk,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: jk,
          onKeyDown: Mk,
          children: [(0, eh.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, eh.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, eh.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "smugglerPackTitle",
                children: nk(mk.title)
              }), (0, eh.jsx)("p", {
                children: nk(mk.intro)
              })]
            }), (0, eh.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, eh.jsx)("div", {
                className: "SmugglerPackWallet",
                children: hk.map((kk => {
                  let {
                    itemName: mk,
                    amount: Gk
                  } = kk;
                  return (0, eh.jsx)(Yc, {
                    itemName: mk,
                    amount: Gk,
                    owned: Gk
                  }, mk)
                }))
              }), (0, eh.jsx)(Rh.g, {
                onClick: Qk
              })]
            })]
          }), (0, eh.jsx)("div", {
            className: "SmugglerPackPockets",
            children: ck.map((kk => (0, eh.jsx)(Kc, {
              keys: mk,
              deal: kk,
              pending: Jk,
              boughtCount: dk,
              onBuy: Zk
            }, kk.slot)))
          }), (0, eh.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, eh.jsx)("span", {
              className: "SmugglerPackRotates",
              children: ek
            }), null !== Hk && (0, eh.jsx)("span", {
              className: ch()("SmugglerPackStatus", Hk.tone),
              children: Hk.text
            })]
          })]
        })
      })
    }
    const tc = "Doom Rivet",
      Bc = "Doom Crest",
      Nc = {
        title: "skyblockGame:smugglerTitle",
        intro: "skyblockGame:smugglerIntro",
        buy: "skyblockGame:smugglerBuy",
        justBought: "skyblockGame:smugglerJustBought",
        soldOut: "skyblockGame:smugglerSoldOut",
        amount: "skyblockGame:smugglerAmount",
        rotatesSoon: "skyblockGame:smugglerRotatesSoon",
        rotatesMinutes: "skyblockGame:smugglerRotatesMinutes",
        rotatesHours: "skyblockGame:smugglerRotatesHours"
      };

    function Wc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(QQ, mk.getSnapshot()),
        Qk = Lh();
      return Gk.enabled ? (0, eh.jsx)(bc, {
        keys: Nc,
        open: Gk.open,
        onDismiss: mk.dismiss,
        wallet: [{
          itemName: tc,
          amount: Gk.rivetsOwned
        }, {
          itemName: Bc,
          amount: Gk.crestsOwned
        }],
        deals: Gk.deals.map((kk => ({
          ...kk,
          prices: [{
            itemName: tc,
            amount: kk.rivets,
            owned: Gk.rivetsOwned
          }, {
            itemName: Bc,
            amount: kk.crests,
            owned: Gk.crestsOwned
          }].filter((kk => {
            let {
              amount: mk
            } = kk;
            return mk > 0
          }))
        }))),
        rotatesAtMs: Gk.rotatesAtMs,
        status: Gk.status,
        pending: Gk.pending,
        boughtCount: Gk.boughtCount,
        onBuy: mk.buy,
        panelRef: Qk,
        onKeyDown: Ph
      }) : null
    }

    function Vc(kk) {
      let {
        phase: mk,
        className: Gk
      } = kk;
      return (0, eh.jsx)("span", {
        className: ch()("SkyblockMoon", `Moon-${mk}`, Gk),
        "aria-hidden": "true"
      })
    }

    function zc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(xQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)();
      return Gk.enabled ? (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: ch()("SkyblockPassageChip", Gk.open && "Open"),
          "aria-label": Qk("skyblockGame:passageChipLabel", {
            phase: Gk.phaseName
          }),
          title: Qk("skyblockGame:passageChipLabel", {
            phase: Gk.phaseName
          }),
          onMouseDown: kk => {
            kk.preventDefault()
          },
          onClick: mk.toggle,
          children: (0, eh.jsx)(Vc, {
            phase: Gk.phase
          }, Gk.phase)
        })
      }) : null
    }

    function Ac(kk) {
      let {
        fish: mk
      } = kk;
      return (0, eh.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, eh.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, eh.jsx)(dh.b, {
            itemName: mk.itemName,
            amount: 0
          })
        }), (0, eh.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: mk.displayName
          }), (0, eh.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: mk.where
          })]
        })]
      })
    }

    function yc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(xQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh();
      return Gk.enabled ? (0, eh.jsx)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, eh.jsx)(Vc, {
              phase: Gk.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Qk("skyblockGame:passageTitle")
              }), (0, eh.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Gk.phaseName
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: mk.dismiss
            })]
          }), (0, eh.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Qk("skyblockGame:passageIntro")
          }), (0, eh.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, eh.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, eh.jsx)("h3", {
                children: Qk("skyblockGame:passageVisiting")
              }), (0, eh.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Gk.visitors.map((kk => (0, eh.jsx)(Ac, {
                  fish: kk
                }, kk.itemName)))
              })]
            }), (0, eh.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Gk.resting && (0, eh.jsxs)(eh.Fragment, {
                children: [(0, eh.jsx)("h3", {
                  children: Qk("skyblockGame:passageResting")
                }), (0, eh.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, eh.jsx)(Ac, {
                    fish: Gk.resting
                  })
                })]
              }), (0, eh.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, eh.jsx)(Vc, {
                  phase: Gk.nextPhase
                }), (0, eh.jsx)("span", {
                  children: Gk.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Fc() {
      return (0, eh.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((kk => (0, eh.jsx)("i", {
          style: {
            "--sparkle-index": kk
          }
        }, kk)))
      })
    }

    function fc(kk) {
      var mk;
      let {
        charm: Gk,
        view: Qk,
        controller: hk
      } = kk;
      const {
        t: ck
      } = (0, Mh.F)(), xk = Qk.shop, Hk = (null === (mk = Qk.sparkle) || void 0 === mk ? void 0 : mk.id) === Gk.id;
      return (0, eh.jsxs)("li", {
        className: ch()("SkyblockLampLightCharm", Gk.owned && "Owned", Gk.socketed && "Socketed"),
        children: [Hk && (0, eh.jsx)(Fc, {}, Qk.sparkle.count), (0, eh.jsx)("h4", {
          children: Gk.name
        }), (0, eh.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Gk.effect
        }), (0, eh.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Gk.lines.map((kk => (0, eh.jsxs)("li", {
            className: ch()("SkyblockLampLightOddsLine", "better" === kk.tone ? "Better" : "worse" === kk.tone ? "Worse" : "Same"),
            children: [(0, eh.jsx)("span", {
              className: "Before",
              children: kk.before
            }), (0, eh.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, eh.jsx)("span", {
              className: "After",
              children: kk.after
            })]
          }, kk.label)))
        }), (0, eh.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Gk.owned ? Gk.socketed ? (0, eh.jsxs)(eh.Fragment, {
            children: [(0, eh.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: ck("skyblockGame:lampLightSocketed")
            }), (0, eh.jsx)(Rh.ab, {
              disabled: !Qk.canCommand,
              ariaLabel: ck("skyblockGame:lampLightRemoveLabel", {
                charm: Gk.name
              }),
              onClick: () => {
                hk.socket(null)
              },
              children: ck("skyblockGame:lampLightRemove")
            })]
          }) : (0, eh.jsx)(Rh.d, {
            disabled: !Qk.canCommand || !xk.heldRod,
            ariaLabel: ck("skyblockGame:lampLightSocketLabel", {
              charm: Gk.name
            }),
            onClick: () => {
              hk.socket(Gk.id)
            },
            children: ck("skyblockGame:lampLightSocket")
          }) : (0, eh.jsx)(Rh.d, {
            disabled: !Qk.canCommand || !Gk.affordable,
            ariaLabel: ck("skyblockGame:lampLightBuyLabel", {
              item: Gk.name,
              cost: Gk.cost
            }),
            onClick: () => {
              hk.buy(Gk.id)
            },
            children: Gk.cost
          })
        })]
      })
    }

    function rc(kk) {
      var mk;
      let {
        tint: Gk,
        view: Qk,
        controller: hk
      } = kk;
      const {
        t: ck
      } = (0, Mh.F)();
      return (0, eh.jsxs)("li", {
        className: ch()("SkyblockLampLightTint", Gk.wearing && "Wearing"),
        style: {
          "--tint-colour": Gk.colour
        },
        children: [(null === (mk = Qk.sparkle) || void 0 === mk ? void 0 : mk.id) === Gk.id && (0, eh.jsx)(Fc, {}, Qk.sparkle.count), (0, eh.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, eh.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Gk.name
        }), Gk.wearing ? (0, eh.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: ck("skyblockGame:lampLightWearing")
        }) : (0, eh.jsx)(Rh.d, {
          disabled: !Qk.canCommand || !Gk.owned && !Gk.affordable,
          ariaLabel: Gk.owned ? ck("skyblockGame:lampLightWearLabel", {
            tint: Gk.name
          }) : ck("skyblockGame:lampLightBuyLabel", {
            item: Gk.name,
            cost: Gk.cost
          }),
          onClick: () => {
            Gk.owned ? hk.wearTint(Gk.id) : hk.buy(Gk.id)
          },
          children: Gk.owned ? ck("skyblockGame:lampLightWear") : Gk.cost
        })]
      })
    }

    function sc(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(pQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Gk.shop;
      return (0, eh.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, eh.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Gk.balance
          }), (0, eh.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Gk.releasing,
            className: ch()("SkyblockLampLightSwitch", Gk.releasing && "On"),
            disabled: Gk.releasing ? "ready" !== Gk.status : !Gk.canCommand,
            onClick: () => {
              mk.setRelease(!Gk.releasing)
            },
            children: [(0, eh.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, eh.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Qk("skyblockGame:lampLightRelease")]
          }), (0, eh.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Qk("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Gk.notice && (0, eh.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Gk.notice
        }), null !== hk && (0, eh.jsxs)(eh.Fragment, {
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, eh.jsx)("h3", {
              children: Qk("skyblockGame:lampLightCharms")
            }), (0, eh.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: hk.oddsFor
            }), (0, eh.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((kk => (0, eh.jsx)("button", {
                type: "button",
                "aria-pressed": Gk.situation === kk,
                className: ch()("SkyblockLampLightSituation", Gk.situation === kk && "Selected"),
                onClick: () => {
                  mk.setSituation(kk)
                },
                children: Qk("open" === kk ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, kk)))
            })]
          }), !hk.heldRod && (0, eh.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Qk("skyblockGame:lampLightHoldRod")
          }), (0, eh.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: hk.charms.map((kk => (0, eh.jsx)(fc, {
              charm: kk,
              view: Gk,
              controller: mk
            }, kk.id)))
          }), (0, eh.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, eh.jsx)("h3", {
              children: Qk("skyblockGame:lampLightTints")
            })
          }), (0, eh.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, eh.jsxs)("li", {
              className: ch()("SkyblockLampLightTint", "Islands", hk.wearingIslandColours && "Wearing"),
              children: [(0, eh.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, eh.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Qk("skyblockGame:lampLightIslandColours")
              }), hk.wearingIslandColours ? (0, eh.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Qk("skyblockGame:lampLightWearing")
              }) : (0, eh.jsx)(Rh.d, {
                disabled: !Gk.canCommand,
                ariaLabel: Qk("skyblockGame:lampLightWearLabel", {
                  tint: Qk("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  mk.wearTint(null)
                },
                children: Qk("skyblockGame:lampLightWear")
              })]
            }), hk.tints.map((kk => (0, eh.jsx)(rc, {
              tint: kk,
              view: Gk,
              controller: mk
            }, kk.id)))]
          })]
        })]
      })
    }

    function kx(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(pQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)();
      return Gk.releasing ? (0, eh.jsx)(Hh.g, {
        children: (0, eh.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            mk.setRelease(!1)
          },
          children: [(0, eh.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, eh.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Qk("skyblockGame:lampLightReleasing"), " \xb7 ", Gk.balance]
          }), (0, eh.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Qk("skyblockGame:lampLightKeepCatches")
          }), null !== Gk.gained && (0, eh.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Gk.gained.text
          }, Gk.gained.count)]
        })
      }) : null
    }

    function mx(kk) {
      let {
        island: mk,
        view: Gk,
        aim: Qk
      } = kk;
      const {
        t: hk
      } = (0, Mh.F)(), ck = mk.featuredFish;
      return (0, eh.jsxs)("li", {
        className: ch()("SkyblockKeepersChairIsland", `Island-${mk.id}`, mk.favoured && "Aimed", !mk.relit && "Dark"),
        children: [(0, eh.jsx)("h3", {
          children: mk.name
        }), mk.relit && null !== ck ? (0, eh.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: hk("skyblockGame:keepersChairTideNotice")
          }), (0, eh.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, eh.jsx)(dh.b, {
              itemName: ck.itemName,
              amount: 0
            })
          }), (0, eh.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: ck.displayName
          })]
        }) : (0, eh.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, eh.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: hk("skyblockGame:keepersChairDark")
          })
        }), mk.relit && (mk.favoured ? (0, eh.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: hk("skyblockGame:keepersChairAimed")
        }) : (0, eh.jsx)(Rh.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !Gk.canAim,
          ariaLabel: hk("skyblockGame:keepersChairAimLabel", {
            island: mk.name
          }),
          onClick: () => {
            Qk(mk.id)
          },
          children: hk("skyblockGame:keepersChairAim")
        }))]
      }, mk.favoured ? Gk.aimedCount : 0)
    }

    function Gx(kk) {
      let {
        controller: mk,
        lampLight: Gk
      } = kk;
      const Qk = (0, nh.k)(jQ, mk.getSnapshot()),
        hk = (0, nh.k)(pQ, Gk.getSnapshot()),
        [ck, xk] = (0, Lk.useState)("lamp"),
        {
          t: Hk
        } = (0, Mh.F)(),
        Jk = Lh();
      if (!Qk.enabled) return null;
      const dk = "light" === ck && hk.enabled;
      return (0, eh.jsx)(oh.b, {
        show: Qk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: ch()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", dk && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Jk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Hk("skyblockGame:keepersChairTitle")
              }), (0, eh.jsx)("p", {
                children: Hk(dk ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              ariaLabel: Hk("skyblockGame:keepersChairClose"),
              onClick: mk.dismiss
            })]
          }), hk.enabled && (0, eh.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((kk => (0, eh.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === kk === dk,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === kk === dk ? "true" : void 0,
              className: ch()("SkyblockKeepersChairTab", "light" === kk === dk && "Selected"),
              onClick: () => {
                xk(kk)
              },
              children: [Hk("lamp" === kk ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === kk && (0, eh.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: hk.balance
              })]
            }, kk)))
          }), (0, eh.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: dk ? (0, eh.jsx)(sc, {
              controller: Gk
            }) : (0, eh.jsx)(Qx, {
              view: Qk,
              controller: mk
            })
          })]
        })
      })
    }

    function Qx(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)();
      return (0, eh.jsxs)(eh.Fragment, {
        children: [(0, eh.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: mk.islands.map((kk => (0, eh.jsx)(mx, {
            island: kk,
            view: mk,
            aim: Gk.aim
          }, kk.id)))
        }), null !== mk.almanac && (0, eh.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Qk("skyblockGame:passageTitle")
          }), (0, eh.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, eh.jsx)(Vc, {
              phase: mk.almanac.phase
            }), mk.almanac.phaseName]
          }), (0, eh.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, eh.jsx)(Vc, {
              phase: mk.almanac.nextPhase
            }), mk.almanac.next]
          })]
        }), (0, eh.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Qk("skyblockGame:keepersChairFavour")
          }), mk.aimed && (0, eh.jsx)(Rh.ab, {
            className: "SkyblockKeepersChairRest",
            disabled: !mk.canAim,
            onClick: () => {
              Gk.aim(null)
            },
            children: Qk("skyblockGame:keepersChairRest")
          })]
        }), null !== mk.status && (0, eh.jsx)("p", {
          className: ch()("SkyblockKeepersChairStatus", "refused" === mk.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: mk.status.text
        })]
      })
    }

    function hx(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(nQ, mk.getSnapshot());
      if (!Qk.enabled) return null;
      const hk = Qk.freshCount > 0 ? Gk("skyblockGame:reachLogOpenNews", {
        count: Qk.freshCount
      }) : Gk("skyblockGame:reachLogOpen");
      return (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsxs)("button", {
          type: "button",
          className: ch()("SkyblockReachLogButton", Qk.freshCount > 0 && "HasNews", Qk.pending && "Pending"),
          "aria-label": hk,
          title: hk,
          onClick: mk.ask,
          children: [Qk.news && (0, eh.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Qk.newsToken}`), (0, eh.jsx)("span", {
            className: ch()("SkyblockReachLogIcon", Qk.news && "Jump"),
            "aria-hidden": "true",
            children: (0, eh.jsx)(dh.b, {
              itemName: XQ,
              amount: 0
            })
          }, `icon:${Qk.newsToken}`), Qk.freshCount > 0 && (0, eh.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Qk.freshCount
          })]
        })
      })
    }

    function cx(kk) {
      let {
        gift: mk
      } = kk;
      return (0, eh.jsx)("li", {
        className: ch()("SkyblockRegularsGift", mk.given && "Given"),
        children: mk.text
      })
    }

    function xx(kk) {
      let {
        regular: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)();
      return (0, eh.jsxs)("li", {
        className: ch()("SkyblockRegularsCard", mk.tagged ? "Tagged" : "Untagged", mk.resting && "Resting"),
        children: [(0, eh.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: mk.fishName,
            children: (0, eh.jsx)(dh.b, {
              itemName: mk.itemName,
              amount: 0
            })
          }), (0, eh.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, eh.jsx)("h3", {
              children: mk.name
            }), (0, eh.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: mk.fishName
            })]
          })]
        }), (0, eh.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: mk.line
        }), (0, eh.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: mk.size
          }), mk.tagged && (0, eh.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: mk.resting ? Gk("skyblockGame:regularsResting") : mk.meetings
          })]
        }), (0, eh.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: mk.chance
        }), (0, eh.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: mk.gifts.map((kk => (0, eh.jsx)(cx, {
            gift: kk
          }, kk.text)))
        }), mk.history.length > 0 && (0, eh.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: mk.history.map(((kk, mk) => (0, eh.jsx)("li", {
            children: kk
          }, mk)))
        })]
      })
    }

    function Hx(kk) {
      let {
        controller: mk,
        island: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)(), hk = (0, nh.k)(OQ, mk.getSnapshot()), ck = hk.islands.find((kk => kk.id === Gk));
      if (!hk.enabled || void 0 === ck) return null;
      const xk = Qk("skyblockGame:regularsOpen");
      return (0, eh.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": xk,
        title: xk,
        onClick: () => {
          mk.openIsland(Gk)
        },
        children: [(0, eh.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Qk("skyblockGame:regularsTitle")
        }), ck.regulars.map((kk => (0, eh.jsx)("span", {
          className: ch()("SkyblockRegularsStripIcon", kk.tagged && "Tagged"),
          title: kk.name,
          children: (0, eh.jsx)(dh.b, {
            itemName: kk.itemName,
            amount: 0
          })
        }, kk.id)))]
      })
    }

    function Jx(kk) {
      var mk;
      let {
        controller: Gk
      } = kk;
      const Qk = (0, nh.k)(OQ, Gk.getSnapshot()),
        {
          t: hk
        } = (0, Mh.F)(),
        ck = Lh();
      if (!Qk.enabled) return null;
      const xk = null !== (mk = Qk.islands.find((kk => kk.id === Qk.selected))) && void 0 !== mk ? mk : null;
      return (0, eh.jsx)(oh.b, {
        show: Qk.open,
        close: Gk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: ck,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: hk("skyblockGame:regularsTitle")
              }), (0, eh.jsx)("p", {
                children: hk("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: Gk.dismiss
            })]
          }), (0, eh.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Qk.islands.map((kk => {
              const mk = kk.id === Qk.selected;
              return (0, eh.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": mk,
                "data-pad-tab": !0,
                "data-pad-selected": mk ? "true" : void 0,
                className: ch()("SkyblockReachLogTab", `Island-${kk.id}`, mk && "Selected", kk.charm.given && "GoldPage"),
                onClick: () => {
                  Gk.selectIsland(kk.id)
                },
                children: (0, eh.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: kk.name
                })
              }, kk.id)
            }))
          }), (0, eh.jsxs)("div", {
            className: ch()("SkyblockRegularsPage", null !== xk && `Island-${xk.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, eh.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: hk("skyblockGame:regularsHow")
            }), null !== xk && (0, eh.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: xk.regulars.map((kk => (0, eh.jsx)(xx, {
                regular: kk
              }, kk.id)))
            })]
          }), null !== xk && (0, eh.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, eh.jsx)("span", {
              className: ch()("SkyblockRegularsCharm", xk.charm.given && "Given"),
              children: xk.charm.text
            })
          })]
        })
      })
    }
    const dx = [{
        "--left": "12%",
        "--tilt": "14deg",
        "--duration": "11s",
        "--delay": "-3s"
      }, {
        "--left": "62%",
        "--tilt": "-10deg",
        "--duration": "14s",
        "--delay": "-9s"
      }],
      Zx = Array.from({
        length: 6
      }, ((kk, mk) => ({
        "--x": `${(88*(.618034*mk%1)).toFixed(1)}%`,
        "--y": `${(10+37*mk%70).toFixed(1)}%`,
        "--size": 7 + mk % 3 * 3 + "rem",
        "--drift-x": 3 * (mk % 3 - 1) + "rem",
        "--drift-y": 2 * (mk % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + mk % 4 * 3 + "s",
        "--delay": 2.5 * -mk + "s"
      }))),
      jx = Array.from({
        length: 14
      }, ((kk, mk) => ({
        "--left": `${(3+94*((.618034*mk+.3)%1)).toFixed(1)}%`,
        "--size": 4 + mk % 4 * 2 + "px",
        "--sway": mk % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*mk%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*mk%12).toFixed(2)}s`
      }))),
      Mx = (0, Lk.memo)((function(kk) {
        let {
          island: mk
        } = kk;
        return (0, eh.jsxs)("div", {
          className: ch()("SkyblockReachLogDepths", null !== mk && `Island-${mk}`),
          "aria-hidden": "true",
          children: [dx.map(((kk, mk) => (0, eh.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: kk
          }, `shaft${mk}`))), Zx.map(((kk, mk) => (0, eh.jsx)("span", {
            className: ch()("SkyblockReachLogMote", mk % 2 === 1 && "Violet"),
            style: kk
          }, `mote${mk}`))), jx.map(((kk, mk) => (0, eh.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: kk
          }, `bubble${mk}`)))]
        })
      })),
      nx = 100;

    function ex(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)();
      if (null === mk || 0 === mk.total) return null;
      const Qk = nx * mk.aspect,
        hk = Gk("skyblockGame:hiddenWatersCount", {
          found: mk.found,
          total: mk.total
        });
      return (0, eh.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Gk("skyblockGame:hiddenWatersTitle")}: ${hk}`,
        children: [(0, eh.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Qk}`,
          "aria-hidden": "true",
          children: [mk.islands.map(((kk, mk) => (0, eh.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (kk.left + kk.width / 2) * nx,
            cy: (kk.top + kk.height / 2) * Qk,
            rx: kk.width / 2 * nx,
            ry: kk.height / 2 * Qk
          }, mk))), mk.pins.map(((kk, mk) => (0, eh.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: kk.left * nx,
            cy: kk.top * Qk,
            r: 13
          }, mk)))]
        }), (0, eh.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, eh.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Gk("skyblockGame:hiddenWatersTitle")
          }), (0, eh.jsx)("span", {
            className: mk.found === mk.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: hk
          })]
        })]
      })
    }

    function Xx(kk) {
      let {
        view: mk,
        island: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)(), hk = null === mk || void 0 === mk ? void 0 : mk.glimpses.get(Gk);
      return void 0 === hk || 0 === hk.length ? null : (0, eh.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, eh.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Qk("skyblockGame:hiddenWatersGlimpsed")
        }), (0, eh.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: hk.map((kk => (0, eh.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, eh.jsx)(dh.b, {
              itemName: kk,
              amount: 0
            })
          }, kk)))
        })]
      })
    }
    const Ux = ["Bronze", "Silver", "Gold"],
      gx = [{
        className: "Bloom",
        titleKey: "skyblockGame:reachLogRibbonBloomTitle",
        legendKey: "skyblockGame:reachLogLegendBloom"
      }, {
        className: "Chart",
        titleKey: "skyblockGame:reachLogRibbonChartTitle",
        legendKey: "skyblockGame:reachLogLegendChart"
      }, {
        className: "LetGo",
        titleKey: "skyblockGame:reachLogRibbonLetGoTitle",
        legendKey: "skyblockGame:reachLogLegendLetGo"
      }],
      lx = gx.slice(0, 2);

    function px(kk) {
      return kk ? gx : lx
    }

    function qx(kk) {
      let {
        fish: mk,
        letGoShown: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)();
      return (0, eh.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Ux.map(((kk, Gk) => {
          const hk = Gk < mk.marks;
          return (0, eh.jsx)("span", {
            className: ch()("SkyblockReachLogPip", kk, hk && "Earned", hk && mk.fresh && Gk === mk.marks - 1 && "Newest"),
            title: Qk(eQ[Gk])
          }, kk)
        })), (0, eh.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), px(Gk).map(((kk, Gk) => (0, eh.jsx)("span", {
          className: ch()("SkyblockReachLogRibbon", kk.className, !0 === mk.ribbons[Gk] && "Earned"),
          title: Qk(kk.titleKey)
        }, kk.className)))]
      })
    }

    function Cx(kk) {
      let {
        letGoShown: mk,
        haloShown: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)();
      return (0, eh.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, eh.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Qk("skyblockGame:reachLogMarks"),
          children: [(0, eh.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Qk("skyblockGame:reachLogLegendMarks")]
        }), px(mk).map((kk => (0, eh.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Qk(kk.titleKey),
          children: [(0, eh.jsx)("span", {
            className: ch()("SkyblockReachLogRibbon", kk.className, "Earned")
          }), Qk(kk.legendKey)]
        }, kk.className))), (0, eh.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Qk("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, eh.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Qk("skyblockGame:reachLogLegendGlimmer")]
        }), Gk && (0, eh.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Qk("skyblockGame:reachLogHaloTitle"),
          children: [(0, eh.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Qk("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function ox(kk) {
      let {
        returner: mk
      } = kk;
      return (0, eh.jsxs)("div", {
        className: ch()("SkyblockReachLogReturner", mk.back && "Back"),
        children: [(0, eh.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, eh.jsx)(dh.b, {
            itemName: mk.itemName,
            amount: 0
          })
        }), (0, eh.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: mk.line
        })]
      })
    }

    function Rx(kk) {
      let {
        fish: mk,
        letGoShown: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Mh.F)();
      return (0, eh.jsxs)("li", {
        className: ch()("SkyblockReachLogCard", mk.caught ? "Caught" : "Unknown", mk.marks >= 3 && "GoldCard", mk.fresh && "Fresh", mk.visitor && "Visitor"),
        children: [mk.visitor && (0, eh.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Qk("skyblockGame:reachLogVisitor")
        }), mk.fresh && Array.from({
          length: 4
        }, ((kk, mk) => (0, eh.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, mk))), (0, eh.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [mk.halo && (0, eh.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Qk("skyblockGame:reachLogHaloTitle")
          }), (0, eh.jsx)(dh.b, {
            itemName: mk.itemName,
            amount: 0
          }), mk.glimmer && (0, eh.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Qk("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, eh.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: mk.name
        }), (0, eh.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: mk.chance
        }), (0, eh.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: mk.best
        }), (0, eh.jsx)(qx, {
          fish: mk,
          letGoShown: Gk
        })]
      })
    }

    function Px(kk) {
      let {
        page: mk,
        letGoShown: Gk,
        hiddenWaters: Qk
      } = kk;
      const {
        t: hk
      } = (0, Mh.F)();
      return mk.awake ? (0, eh.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: mk.fish.map((kk => (0, eh.jsx)(Rx, {
          fish: kk,
          letGoShown: Gk
        }, kk.itemName)))
      }) : (0, eh.jsxs)(eh.Fragment, {
        children: [(0, eh.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: hk("skyblockGame:reachLogAsleep")
        }), (0, eh.jsx)(Xx, {
          view: Qk,
          island: mk.id
        })]
      })
    }

    function Lx(kk) {
      var mk, Gk;
      let {
        controller: Qk,
        regulars: hk,
        hiddenWaters: ck
      } = kk;
      const xk = (0, nh.k)(nQ, Qk.getSnapshot()),
        Hk = function(kk) {
          return (0, nh.k)(NQ, kk.getSnapshot())
        }(ck),
        Jk = (0, nh.k)(OQ, hk.getSnapshot()),
        {
          t: dk
        } = (0, Mh.F)(),
        Zk = Lh();
      if (!xk.enabled) return null;
      const jk = null !== (mk = xk.pages.find((kk => kk.id === xk.selected))) && void 0 !== mk ? mk : null;
      return (0, eh.jsx)(oh.b, {
        show: xk.open,
        close: Qk.dismiss,
        togglePointerLock: !1,
        className: ch()("SkyblockSkillsOverlay", Jk.open && "SkyblockReachLogUnderLedger"),
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Zk,
          onKeyDown: Ph,
          children: [(0, eh.jsx)(Mx, {
            island: null !== (Gk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Gk ? Gk : null
          }), (0, eh.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: dk("skyblockGame:reachLogTitle")
              }), (0, eh.jsx)("p", {
                children: dk("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, eh.jsx)(ex, {
              view: Hk
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: Qk.dismiss
            })]
          }), (0, eh.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: xk.pages.map((kk => {
              const mk = kk.id === xk.selected,
                Gk = kk.fish.some((kk => kk.fresh));
              return (0, eh.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": mk,
                "data-pad-tab": !0,
                "data-pad-selected": mk ? "true" : void 0,
                className: ch()("SkyblockReachLogTab", `Island-${kk.id}`, mk && "Selected", !kk.awake && "Asleep", kk.gold && "GoldPage", Gk && "HasNews"),
                onClick: () => {
                  Qk.selectPage(kk.id)
                },
                children: [(0, eh.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: kk.name
                }), kk.awake && (0, eh.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: dk("skyblockGame:reachLogCaughtCount", {
                    caught: kk.caught,
                    total: kk.total
                  })
                })]
              }, kk.id)
            }))
          }), (0, eh.jsxs)("div", {
            className: ch()("SkyblockReachLogPage", null !== jk && `Island-${jk.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== jk && (0, eh.jsx)(Px, {
              page: jk,
              letGoShown: xk.letGoShown,
              hiddenWaters: Hk
            }), !0 === (null === jk || void 0 === jk ? void 0 : jk.awake) && null !== jk.returner && (0, eh.jsx)(ox, {
              returner: jk.returner
            }), !0 === (null === jk || void 0 === jk ? void 0 : jk.awake) && (0, eh.jsx)(Hx, {
              controller: hk,
              island: jk.id
            })]
          }), (0, eh.jsx)("footer", {
            className: ch()("SkyblockReachLogFooter", null !== jk && `Island-${jk.id}`, !0 === (null === jk || void 0 === jk ? void 0 : jk.gold) && "GoldPage"),
            children: !0 === (null === jk || void 0 === jk ? void 0 : jk.gold) ? (0, eh.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: dk("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, eh.jsxs)(eh.Fragment, {
              children: [(0, eh.jsx)(Cx, {
                letGoShown: xk.letGoShown,
                haloShown: !0 === (null === jk || void 0 === jk ? void 0 : jk.fish.some((kk => kk.halo)))
              }), (0, eh.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: dk("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var ix = Gk(7829);

    function Ix(kk) {
      let {
        conversation: mk,
        completedLabel: Gk
      } = kk;
      return (0, eh.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, eh.jsxs)("header", {
          children: [(0, eh.jsx)("h3", {
            children: mk.questName
          }), mk.completed && (0, eh.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Gk
          })]
        }), mk.lines.map((kk => (0, eh.jsx)(ix.d, {
          display: kk.display
        }, kk.key)))]
      })
    }

    function Tx(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(VQ, mk.getSnapshot()), hk = Lh();
      if (!Qk.enabled) return null;
      const ck = !Qk.loading && 0 === Qk.conversations.length;
      return (0, eh.jsx)(oh.b, {
        show: Qk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Gk("skyblockDialogue:title")
              }), (0, eh.jsx)("p", {
                children: Gk("skyblockDialogue:intro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: mk.dismiss
            })]
          }), (0, eh.jsxs)("div", {
            className: ch()("SkyblockDialogueBody", {
              SingleColumn: null !== Qk.questFocus || 0 === Qk.characters.length
            }),
            children: [null === Qk.questFocus && Qk.characters.length > 0 && (0, eh.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Qk.characters.map((kk => (0, eh.jsx)(Rh.d, {
                className: ch()("SkyblockDialogueCharacter", {
                  Selected: kk.selected
                }),
                onClick: () => {
                  mk.selectCharacter(kk.id)
                },
                children: (0, eh.jsx)(Zh.d, {
                  text: kk.styling
                })
              }, kk.id)))
            }), (0, eh.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Qk.questFocus && (0, eh.jsx)(Rh.d, {
                className: "SkyblockDialogueBack",
                onClick: mk.showCharacters,
                children: Gk("skyblockDialogue:allCharacters")
              }), Qk.loading && (0, eh.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Gk("skyblockDialogue:loading")
              }), ck && (0, eh.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Gk(null === Qk.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Qk.conversations.map((kk => (0, eh.jsx)(Ix, {
                conversation: kk,
                completedLabel: Qk.completedLabel
              }, kk.questId)))]
            })]
          })]
        })
      })
    }

    function vx(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(fQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh();
      return Gk.enabled ? (0, eh.jsx)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Qk("skyblockGame:autographBook")
              }), (0, eh.jsx)("p", {
                children: Qk("skyblockGame:autographBookIntro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              onClick: mk.dismiss
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, eh.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, eh.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, eh.jsx)("strong", {
                  children: Gk.total
                }), (0, eh.jsx)("span", {
                  children: Qk("skyblockGame:autographTotal")
                })]
              }), (0, eh.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, eh.jsx)("strong", {
                  children: Gk.rankTotal
                }), (0, eh.jsx)("span", {
                  children: Qk("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Gk.entries.length ? (0, eh.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Qk("skyblockGame:autographBookEmpty")
            }) : (0, eh.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Gk.entries.map((kk => (0, eh.jsxs)("li", {
                className: ch()("SkyblockAutograph", {
                  Ranked: null !== kk.rank
                }),
                style: null === kk.rank ? void 0 : {
                  color: kk.rank.colour
                },
                children: [null !== kk.rank && (0, eh.jsx)(Wh.c, {
                  className: "SkyblockAutographRankIcon",
                  name: kk.rank.icon,
                  kit: (0, Wh.e)(kk.rank.icon)
                }), (0, eh.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, eh.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: kk.name
                  }), (0, eh.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== kk.rank && (0, eh.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: kk.rank.label
                    }), (0, eh.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: kk.signedOn
                    })]
                  })]
                })]
              }, kk.key)))
            })]
          })]
        })
      }) : null
    }
    const Sx = (0, Lk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        return (0, eh.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: mk.display.mountWaypoint,
          children: [(0, eh.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, eh.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, eh.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, eh.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, eh.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, eh.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      ux = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Dx(kk) {
      return "next" === kk.phase ? "\u2192" : ux[kk.kind]
    }
    const ax = (0, Lk.memo)((function(kk) {
      let {
        controller: mk,
        display: Gk
      } = kk;
      const Qk = (0, nh.k)(Fm, mk.getNotificationSnapshot()),
        [hk, ck] = (0, Lk.useState)(!1);
      return (0, nh.h)("qteStateUpdated", (kk => {
        ck(kk.isActive)
      })), (0, eh.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (hk ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Qk && (0, eh.jsxs)("div", {
          className: `SkyblockQuestNotification ${Qk.kind} ${Qk.phase}`,
          style: {
            "--quest-notification-duration": `${Qk.durationMs}ms`,
            ...Qk.accent && {
              "--quest-notification-accent": Qk.accent
            }
          },
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Qk.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, eh.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Dx(Qk)
            }), Qk.iconItem && (0, eh.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, eh.jsx)(dh.b, {
                itemName: Qk.iconItem,
                amount: 0
              })
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, eh.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Qk.title
            }), (0, eh.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, eh.jsx)(Yh.b, {
                text: Qk.name
              })
            }), Qk.description && (0, eh.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, eh.jsx)(Yh.b, {
                text: Qk.description
              })
            }), Qk.reward && (0, eh.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, eh.jsx)(Yh.b, {
                text: Qk.reward
              })
            })]
          })]
        }, Qk.token), (null === Qk || void 0 === Qk ? void 0 : Qk.waypointNameKey) && (0, eh.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Qk.waypointNameKey,
          "data-notification-token": Qk.token,
          ref: Gk.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Qk.token}`)]
      })
    }));

    function wx(kk) {
      const mk = parseInt(kk.replace("#", ""), 16);
      return `${mk>>16&255}, ${mk>>8&255}, ${255&mk}`
    }
    const Ex = (0, Lk.memo)((function(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(oG, mk.getSnapshot());
      if (!Qk) return null;
      const hk = "arrival" === Qk.phase;
      return (0, eh.jsxs)("div", {
        className: ch()("SkyblockPortalTransit", {
          Departure: !hk,
          Arrival: hk
        }),
        style: {
          "--portal-rgb": wx(Qk.colour),
          "--portal-duration": `${Qk.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, eh.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, eh.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            mk.finishArrival(Qk.token)
          }
        }), (0, eh.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, eh.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !hk && (0, eh.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Gk("skyblockGame:portalTransitHeading")
          }), (0, eh.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Gk(Qk.zoneNameKey)
          })]
        })]
      }, Qk.token)
    }));

    function Yx() {
      const kk = document.querySelector(".SkyblockHudCoins"),
        mk = null === kk || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return mk && mk.width > 0 ? {
        x: mk.left + Math.min(mk.width, 24) / 2,
        y: mk.top + mk.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Ox(kk) {
      return {
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2
      }
    }

    function Kx() {
      var kk;
      const mk = null === (kk = document.querySelector(".HotBar")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return mk && mk.width > 0 ? Ox(mk) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function bx(kk) {
      let {
        items: mk,
        origins: Gk,
        target: Qk
      } = kk;
      return (0, eh.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: mk.map(((kk, mk) => {
          const hk = Gk[mk];
          return (0, eh.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${hk.x}px`,
              top: `${hk.y}px`,
              "--item-dx": Qk.x - hk.x + "px",
              "--item-dy": Qk.y - hk.y + "px",
              "--item-delay": 2e3 + 160 * mk + "ms",
              "--item-flight": "700ms"
            },
            children: (0, eh.jsx)(dh.b, {
              itemName: kk.dailyRewardItemName,
              amount: 0
            })
          }, kk.dailyRewardItemName)
        }))
      })
    }

    function tx(kk, mk) {
      const Gk = -Math.PI / 2 + 1.25 * (kk / (mk - 1) * 2 - 1),
        Qk = 70 + kk % 3 * 22;
      return {
        x: Math.cos(Gk) * Qk,
        y: Math.sin(Gk) * Qk * .7
      }
    }

    function Bx(kk) {
      let {
        origin: mk,
        target: Gk,
        count: Qk
      } = kk;
      const hk = [];
      for (let ck = 0; ck < Qk; ck++) {
        const kk = tx(ck, Qk);
        hk.push((0, eh.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${mk.x}px`,
            top: `${mk.y}px`,
            "--coin-bx": `${kk.x}px`,
            "--coin-by": `${kk.y}px`,
            "--coin-dx": Gk.x - mk.x + "px",
            "--coin-dy": Gk.y - mk.y + "px",
            "--coin-delay": `${TG(ck,Qk)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, eh.jsx)(dh.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, ck))
      }
      return (0, eh.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: hk
      })
    }

    function Nx(kk) {
      let {
        day: mk
      } = kk;
      const Gk = ik[mk - 1];
      return (0, eh.jsxs)(eh.Fragment, {
        children: [(0, eh.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, eh.jsx)(dh.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, jh.f)(Gk.dailyRewardCoins)]
        }), Gk.dailyRewardItems.map((kk => (0, eh.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, eh.jsx)(dh.b, {
            itemName: kk.dailyRewardItemName,
            amount: 0
          }), "\xd7", kk.dailyRewardItemAmount]
        }, kk.dailyRewardItemName)))]
      })
    }

    function Wx(kk) {
      let {
        day: mk
      } = kk;
      const Gk = Tk(mk);
      return (0, eh.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ik.map(((kk, Qk) => {
          const hk = Qk + 1;
          return (0, eh.jsxs)("li", {
            className: ch()("SkyblockDailyRewardTile", {
              Claimed: hk < mk && hk !== Gk,
              Today: hk === mk,
              Tomorrow: hk === Gk,
              Jackpot: hk === Ik
            }),
            children: [(0, eh.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: hk
            }), (0, eh.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, eh.jsx)(dh.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, jh.f)(kk.dailyRewardCoins)]
            }), kk.dailyRewardItems.map((kk => (0, eh.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, eh.jsx)(dh.b, {
                itemName: kk.dailyRewardItemName,
                amount: 0
              }), "\xd7", kk.dailyRewardItemAmount]
            }, kk.dailyRewardItemName)))]
          }, hk)
        }))
      })
    }

    function Vx(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, Lk.useRef)(null), hk = (0, Lk.useRef)(null), [ck, xk] = (0, Lk.useState)(null);
      (0, Lk.useLayoutEffect)((() => {
        var kk;
        const mk = null === (kk = Qk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        if (mk) {
          var Gk, ck;
          const kk = Array.from(null !== (Gk = null === (ck = hk.current) || void 0 === ck ? void 0 : ck.children) && void 0 !== Gk ? Gk : [], (kk => Ox(kk.getBoundingClientRect())));
          xk({
            origin: Ox(mk),
            target: Yx(),
            itemOrigins: kk,
            itemTarget: Kx()
          })
        }
      }), []);
      const Hk = Tk(mk.day),
        Jk = function(kk, mk) {
          const [Gk, Qk] = (0, Lk.useState)((() => (0, wm.c)() ? kk : 0));
          return (0, Lk.useEffect)((() => {
            if ((0, wm.c)()) return;
            const Gk = performance.now();
            let hk = 0;
            const ck = xk => {
              const Hk = Math.min(Math.max((xk - Gk) / mk, 0), 1);
              Qk(Math.round(kk * (1 - (1 - Hk) ** 3))), Hk < 1 && (hk = requestAnimationFrame(ck))
            };
            return hk = requestAnimationFrame(ck), () => {
              cancelAnimationFrame(hk)
            }
          }), [kk, mk]), Gk
        }(mk.coins, 450);
      return (0, eh.jsxs)("div", {
        className: ch()("SkyblockDailyReward", {
          Jackpot: mk.day === Ik
        }),
        style: {
          "--daily-duration": `${mk.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, eh.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, eh.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, eh.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Gk("skyblockGame:dailyRewardTitle")
            }), (0, eh.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Gk("skyblockGame:dailyRewardDay", {
                day: String(mk.day)
              })
            })]
          }), (0, eh.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Qk,
            children: [(0, eh.jsx)(dh.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, eh.jsxs)("span", {
              children: ["+", (0, jh.f)(Jk)]
            })]
          }), mk.items.length > 0 && (0, eh.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: hk,
            children: mk.items.map((kk => (0, eh.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, eh.jsx)(dh.b, {
                itemName: kk.dailyRewardItemName,
                amount: 0
              }), "\xd7", kk.dailyRewardItemAmount]
            }, kk.dailyRewardItemName)))
          }), (0, eh.jsx)(Wx, {
            day: mk.day
          }), (0, eh.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Gk("skyblockGame:dailyRewardComeBack"), (0, eh.jsx)(Nx, {
              day: Hk
            })]
          })]
        }), null !== ck && (0, eh.jsx)(Bx, {
          origin: ck.origin,
          target: ck.target,
          count: mk.flyingCoins
        }), null !== ck && ck.itemOrigins.length === mk.items.length && (0, eh.jsx)(bx, {
          items: mk.items,
          origins: ck.itemOrigins,
          target: ck.itemTarget
        })]
      })
    }
    const zx = (0, Lk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const Gk = (0, nh.k)(LG, mk.getSnapshot());
        return Gk ? (0, eh.jsx)(Vx, {
          view: Gk
        }, Gk.token) : null
      })),
      Ax = "Gold Coin";

    function yx(kk) {
      return 650 + 220 * kk
    }

    function Fx(kk) {
      return {
        "--letter-delay": `${yx(kk)}ms`,
        "--letter-land": `${yx(kk)+300}ms`
      }
    }

    function fx(kk) {
      let {
        letterCount: mk
      } = kk;
      return (0, eh.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, eh.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, eh.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, eh.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: mk
        }, ((kk, mk) => (0, eh.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Fx(mk),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, mk)))]
      })
    }

    function rx(kk) {
      var mk, Gk, Qk;
      let {
        letter: hk,
        index: ck
      } = kk;
      const {
        t: xk
      } = (0, Mh.F)(), Hk = null !== (mk = null === (Gk = hk.items[0]) || void 0 === Gk ? void 0 : Gk.itemName) && void 0 !== mk ? mk : Ax;
      return (0, eh.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Fx(ck),
        children: [(0, eh.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, eh.jsx)(dh.b, {
            itemName: Hk,
            amount: 0
          })
        }), (0, eh.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: xk(hk.reasonKey, null !== (Qk = hk.reasonParams) && void 0 !== Qk ? Qk : void 0)
        }), (0, eh.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [hk.coins > 0 && (0, eh.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, eh.jsx)(dh.b, {
              itemName: Ax,
              amount: 0
            }), "+", (0, jh.f)(hk.coins)]
          }), hk.items.map(((kk, mk) => (0, eh.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, eh.jsx)(dh.b, {
              itemName: kk.itemName,
              amount: 0
            }), kk.label, " \xd7", kk.amount]
          }, mk)))]
        })]
      })
    }

    function sx(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)();
      return (0, eh.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${mk.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${yx(mk.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, eh.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, eh.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, eh.jsx)(fx, {
              letterCount: mk.letters.length
            }), (0, eh.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Gk("skyblockGame:mailboxTitle")
            })]
          }), (0, eh.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: mk.letters.map(((kk, mk) => (0, eh.jsx)(rx, {
              letter: kk,
              index: mk
            }, mk)))
          }), mk.more > 0 && (0, eh.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Gk("skyblockGame:mailboxMore", {
              count: String(mk.more)
            })
          })]
        })
      })
    }
    const kH = (0, Lk.memo)((function(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(SG, mk.getSnapshot());
      return Gk ? (0, eh.jsx)(sx, {
        view: Gk
      }, Gk.token) : null
    }));

    function mH(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(CQ, mk.getSnapshot());
      if (null === Qk) return null;
      const hk = Qk.fullSet ? "empty" === Qk.fuelState ? {
        text: Gk("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Gk("skyblockGame:magmawardHudFullSet", {
          worn: String(Qk.wornCount)
        }),
        tone: "partial"
      };
      return (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsxs)("div", {
          className: ch()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Qk.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Qk.fullSet,
            "SkyblockMagmawardHud-armed": Qk.fullSet && "empty" !== Qk.fuelState
          }),
          children: [null !== Qk.flare && (0, eh.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Qk.flare}`
          }, `flare:${Qk.flareToken}`), (0, eh.jsx)("div", {
            className: ch()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Qk.setLit
            }),
            children: Qk.pieces.map(((kk, mk) => (0, eh.jsx)("div", {
              className: ch()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: kk.worn,
                SkyblockMagmawardPieceJustWorn: kk.justWorn
              }),
              children: (0, eh.jsx)(dh.b, {
                itemName: kk.itemName,
                amount: 0
              })
            }, `${mk}:${kk.wornToken}`)))
          }, `pieces:${Qk.setLitToken}`), (0, eh.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, eh.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, eh.jsxs)("div", {
              className: ch()("SkyblockMagmawardFuelCounter", Qk.pulse && `SkyblockMagmawardFuelCounter-${Qk.pulse}`),
              children: [(0, eh.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, eh.jsx)(dh.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, eh.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Qk.fuel
              })]
            }, `counter:${Qk.pulseToken}`), "burn" === Qk.pulse && (0, eh.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Qk.pulseToken}`)]
          }), hk && (0, eh.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${hk.tone} SmallTextBold`,
            children: hk.text
          })]
        })
      })
    }

    function GH(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Qk
      } = (0, Mh.F)(), hk = (0, nh.k)(RQ, mk.getSnapshot());
      return null === hk ? null : (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsxs)("div", {
          className: ch()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: hk.inRange
          }),
          style: {
            "--glowtide-colour": hk.colour
          },
          "aria-label": Gk("skyblockGame:glowtideChipLabel"),
          children: [(0, eh.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), hk.inRange ? (0, eh.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Gk("skyblockGame:glowtideChipInRange")
          }, `call:${hk.inRangeToken}`) : (0, eh.jsxs)(eh.Fragment, {
            children: [(0, eh.jsx)("div", {
              ref: mk.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, eh.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Gk("skyblockGame:waypointDistance", {
                distance: Ck(hk.distance, Qk.code)
              })
            })]
          })]
        })
      })
    }

    function QH(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(LQ, mk.getSnapshot());
      return null === Qk ? null : (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsxs)("div", {
          className: ch()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Qk.full
          }),
          "aria-label": Gk("skyblockGame:glowMeterLabel", {
            fill: String(Qk.fill),
            capacity: String(Qk.capacity)
          }),
          children: [Qk.burst && (0, eh.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Qk.burstToken}`), (0, eh.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, eh.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Qk.ratio})`
              }
            }), Qk.gained && (0, eh.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Qk.gainToken}`), Qk.full && Array.from({
              length: 5
            }, ((kk, mk) => (0, eh.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, mk)))]
          }), Qk.full && Qk.rares.map((kk => (0, eh.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, eh.jsx)(dh.b, {
              itemName: kk,
              amount: 0
            })
          }, kk))), Qk.ready && (0, eh.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, eh.jsx)("span", {
              children: Gk("skyblockGame:glowMeterReady")
            })
          }, `ready:${Qk.fullToken}`)]
        })
      })
    }

    function hH(kk) {
      let {
        controller: mk
      } = kk;
      const {
        t: Gk
      } = (0, Mh.F)(), Qk = (0, nh.k)(IQ, mk.getSnapshot());
      if (null === Qk) return null;
      const hk = "waiting" === Qk.phase,
        ck = {
          animationDuration: `${Qk.waitMs}ms`,
          animationDelay: -Qk.elapsedMs + "ms"
        },
        xk = hk ? void 0 : {
          animationDuration: `${Qk.waitMs}ms`
        };
      return (0, eh.jsxs)("div", {
        className: hk ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [hk && (0, eh.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((kk, mk) => (0, eh.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, mk))), (0, eh.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: ck
          }), (0, eh.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, eh.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, eh.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: ck
            })]
          }), (0, eh.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, eh.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: xk,
          children: Gk(Qk.line)
        }, Qk.lineIndex)]
      }, Qk.token)
    }

    function cH(kk) {
      let {
        chart: mk,
        showHere: Gk,
        className: Qk
      } = kk;
      return (0, eh.jsx)("div", {
        className: ch()("SkyblockTideChartGrid", Qk, null !== mk.pictureName && "Complete"),
        "aria-hidden": "true",
        children: mk.cells.map(((kk, Qk) => {
          const hk = 0 !== (mk.pulseCells & 1 << Qk),
            ck = mk.castCell === Qk;
          return (0, eh.jsx)("span", {
            className: ch()("SkyblockTideChartCell", `Cell-${kk}`, hk && "Pulse", ck && "Cast", Gk && mk.hereCell === Qk && "Here")
          }, `${Qk}:${hk?`p${mk.pulseToken}`:""}:${ck?`c${mk.castToken}`:""}`)
        }))
      })
    }

    function xH(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(vQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Gk.chip;
      if (!Gk.enabled || null === hk) return null;
      const ck = Qk("skyblockGame:tideChartsChipLabel", {
        island: hk.islandName,
        lit: String(hk.lit),
        ink: String(hk.ink)
      });
      return (0, eh.jsx)(Hh.g, {
        placement: "statBars",
        children: (0, eh.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: ch()("SkyblockTideChartsChip", Gk.open && "Open", null !== hk.pictureName && "Complete"),
          "aria-label": ck,
          title: ck,
          onMouseDown: kk => {
            kk.preventDefault()
          },
          onClick: mk.toggle,
          children: [(0, eh.jsx)(cH, {
            chart: hk,
            showHere: !1,
            className: "Mini"
          }), (0, eh.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [hk.lit, "/", hk.ink]
          })]
        })
      })
    }

    function HH(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, nh.k)(vQ, mk.getSnapshot()),
        {
          t: Qk
        } = (0, Mh.F)(),
        hk = Lh(),
        ck = Gk.card;
      return Gk.enabled && null !== ck ? (0, eh.jsx)(oh.b, {
        show: Gk.open,
        close: mk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, eh.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: hk,
          onKeyDown: Ph,
          children: [(0, eh.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, eh.jsxs)("div", {
              children: [(0, eh.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Qk("skyblockGame:tideChartsTitle")
              }), (0, eh.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Qk("skyblockGame:tideChartsIntro")
              })]
            }), (0, eh.jsx)(Rh.g, {
              padIgnore: !0,
              ariaLabel: Qk("skyblockGame:tideChartsClose"),
              onClick: mk.dismiss
            })]
          }), Gk.tabs.length > 1 && (0, eh.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Qk("skyblockGame:tideChartsIslands"),
            children: Gk.tabs.map((kk => (0, eh.jsx)("button", {
              type: "button",
              className: ch()("SkyblockTideChartsTab", kk.selected && "Selected"),
              "aria-pressed": kk.selected,
              onClick: () => {
                mk.Ue(kk.island)
              },
              children: kk.name
            }, kk.island)))
          }), (0, eh.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, eh.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": ck.gridLabel,
              children: (0, eh.jsx)(cH, {
                chart: ck,
                showHere: !0,
                className: "Large"
              })
            }), (0, eh.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, eh.jsx)("h3", {
                children: ck.islandName
              }), (0, eh.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: ck.litText
              }), null === ck.pictureName ? (0, eh.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Qk("skyblockGame:tideChartsPictureHidden")
              }) : (0, eh.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Qk("skyblockGame:tideChartsPictureRevealed", {
                  picture: ck.pictureName
                })
              }, ck.pictureName), (0, eh.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, eh.jsxs)("li", {
                  children: [(0, eh.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Qk("skyblockGame:tideChartsLegendLit")]
                }), (0, eh.jsxs)("li", {
                  children: [(0, eh.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Qk("skyblockGame:tideChartsLegendClear")]
                }), null !== ck.hereCell && (0, eh.jsxs)("li", {
                  children: [(0, eh.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Qk("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, eh.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, eh.jsx)("span", {
                  children: Gk.turnsText
                }), (0, eh.jsx)("span", {
                  children: Gk.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var JH = Gk(1298);

    function dH(kk) {
      var mk;
      let {
        controller: Gk
      } = kk;
      const {
        selectedLanguage: Qk
      } = (0, Mh.F)(), hk = Qk.code;
      (0, Lk.useEffect)((() => {
        Gk.setTranslator(((kk, mk) => (0, Mh.y)(hk, kk, mk)), hk, ((kk, mk) => (0, Mh.t)(hk, kk, mk)))
      }), [Gk, hk]);
      const ck = (0, nh.k)(Zk, Gk.map.getSnapshot()),
        xk = null !== (0, JH.q)();
      return (0, eh.jsxs)(eh.Fragment, {
        children: [(0, eh.jsx)(ax, {
          controller: Gk.quests,
          display: Gk.navigation.display
        }), ck.enabled && !xk && (0, eh.jsx)(ah, {
          controller: Gk.navigation
        }), (0, eh.jsx)(Xh, {
          controller: Gk,
          minimap: ck.enabled && (null === (mk = ck.presentation) || void 0 === mk ? void 0 : mk.minimap) && (0, eh.jsx)(Dh, {
            view: ck.presentation.minimap,
            navigation: Gk.navigation,
            controller: Gk.map
          }),
          children: (0, eh.jsx)(Nh, {
            controller: Gk.quests,
            surface: "hud"
          })
        }), (0, eh.jsx)(Sx, {
          controller: Gk.navigation
        }), (0, eh.jsx)(Ex, {
          controller: Gk.portalTransit
        }), (0, eh.jsx)(zx, {
          controller: Gk.dailyReward
        }), (0, eh.jsx)(kH, {
          controller: Gk.mailbox
        }), (0, eh.jsx)(mH, {
          controller: Gk.magmaward
        }), (0, eh.jsx)(GH, {
          controller: Gk.glowtide
        }), (0, eh.jsx)(zc, {
          controller: Gk.passage
        }), (0, eh.jsx)(xH, {
          controller: Gk.tideCharts
        }), (0, eh.jsx)(QH, {
          controller: Gk.glowMeter
        }), (0, eh.jsx)(hx, {
          controller: Gk.reachLog
        }), (0, eh.jsx)(hH, {
          controller: Gk.hushWait
        }), (0, eh.jsx)(kx, {
          controller: Gk.lampLight
        }), (0, eh.jsx)(wh, {
          controller: Gk.skills,
          surface: "hud"
        })]
      })
    }

    function ZH(kk) {
      let {
        controller: mk
      } = kk;
      return (0, eh.jsxs)(eh.Fragment, {
        children: [(0, eh.jsx)(uh, {
          controller: mk.map,
          navigation: mk.navigation
        }), (0, eh.jsx)(wh, {
          controller: mk.skills,
          surface: "menu"
        }), (0, eh.jsx)(Nh, {
          controller: mk.quests,
          surface: "menu"
        }), (0, eh.jsx)(Rc, {
          controller: mk.dungeons
        }), (0, eh.jsx)(ic, {
          controller: mk.collections
        }), (0, eh.jsx)(vc, {
          controller: mk.questGraph
        }), (0, eh.jsx)(wc, {
          controller: mk.forge
        }), (0, eh.jsx)(Wc, {
          controller: mk.smuggler
        }), (0, eh.jsx)(Gx, {
          controller: mk.keepersChair,
          lampLight: mk.lampLight
        }), (0, eh.jsx)(Lx, {
          controller: mk.reachLog,
          regulars: mk.regulars,
          hiddenWaters: mk.hiddenWaters
        }), (0, eh.jsx)(Jx, {
          controller: mk.regulars
        }), (0, eh.jsx)(yc, {
          controller: mk.passage
        }), (0, eh.jsx)(HH, {
          controller: mk.tideCharts
        }), (0, eh.jsx)(Tx, {
          controller: mk.dialogue
        }), (0, eh.jsx)(vx, {
          controller: mk.autographs
        })]
      })
    }
    var jH = Gk(13480);
    const MH = KG + zG;

    function nH(kk, mk) {
      const Gk = [{
        sound: "rpgKnifeSlice1",
        beat: KG,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: KG,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: KG,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: KG,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: KG,
        lead: 60,
        volume: .6,
        rate: 1
      }, {
        sound: "zapAccent1",
        beat: 360,
        lead: 60,
        volume: .3,
        rate: 1.3
      }, {
        sound: "firecracker",
        Ue: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: MH + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Ue: !0,
        beat: MH + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: MH + 60,
        lead: 180,
        volume: .5 + .06 * kk,
        rate: .82 + .07 * kk
      }];
      return kk >= 4 && Gk.push({
        sound: "exp_levelup",
        beat: MH + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), mk && Gk.push({
        sound: "trumpetFlare",
        beat: MH + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Gk.push({
        sound: "harp_pling",
        beat: bG,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Gk
    }
    class eH {
      constructor(kk) {
        this.deps = kk, this.pending = new Map, this.localHook = null
      }
      hookWaiting(kk, mk) {
        this.pending.delete(kk);
        const Gk = this.deps.now();
        if (null === mk) {
          var Qk;
          if ((null === (Qk = this.localHook) || void 0 === Qk ? void 0 : Qk.hookId) === kk) {
            const kk = Gk >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(kk)
          }
          return
        }
        const hk = Gk + mk;
        this.settle(kk, hk) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(kk, {
          untilMs: Gk + 1e3,
          biteAtMs: hk
        }))
      }
      getLocalHook() {
        var kk, mk;
        return null !== (kk = null === (mk = this.localHook) || void 0 === mk ? void 0 : mk.hookId) && void 0 !== kk ? kk : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const kk = this.deps.now();
        for (const [mk, {
            untilMs: Gk,
            biteAtMs: Qk
          }] of this.pending)(this.settle(mk, Qk) || kk > Gk) && this.pending.delete(mk)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(kk, mk) {
        const Gk = this.deps.getLineOwner(kk);
        if (null === Gk) return !1;
        if (!this.deps.isLocalPlayer(Gk)) return !0;
        if (this.localHook = {
            hookId: kk,
            biteAtMs: mk
          }, !this.deps.isHushWaiting()) {
          const [mk, Gk] = this.deps.getHookPosition(kk);
          this.deps.onCastLanded(mk, Gk)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var XH = Gk(3922);
    const UH = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      gH = {
        1: {
          count: 24,
          rise: 2.5,
          colour: [79, 237, 237]
        },
        2: {
          count: 40,
          rise: 3.5,
          colour: [245, 209, 66]
        },
        3: {
          count: 64,
          rise: 5,
          colour: [206, 145, 206]
        }
      };
    class lH {
      constructor(kk) {
        this.deps = kk, this.tell = null
      }
      receiveTell(kk) {
        let {
          biteTellTier: mk
        } = kk;
        this.tell = {
          tier: mk,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(kk) {
        const mk = this.tell;
        if (this.tell = null, !kk) return;
        const Gk = null !== mk && this.deps.now() - mk.atMs <= 3e3 ? mk.tier : 0;
        this.deps.vibrate(UH[Gk])
      }
      burstAtHook() {
        const kk = this.tell,
          mk = this.deps.getLocalHookPosition();
        null === kk || kk.burst || null === mk || (kk.burst = !0, this.deps.playParticles(function(kk, mk) {
          let [Gk, Qk, hk] = mk;
          const {
            count: ck,
            rise: xk,
            colour: Hk
          } = gH[kk], [Jk, dk, Zk] = Hk;
          return {
            texture: "glint",
            pos1: [Gk - .3, Qk, hk - .3],
            pos2: [Gk + .3, Qk + .2, hk + .3],
            dir1: [-.6, xk, -.6],
            dir2: [.6, 1.4 * xk, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: ck,
            gravity: [0, -4, 0],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }, {
              timeFraction: 1,
              factor: .2,
              factor2: .2
            }],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Jk, dk, Zk, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Jk, dk, Zk, 0],
              maxColor: [Jk, dk, Zk, 0]
            }],
            blendMode: XH.e.Add,
            hideDist: 48
          }
        }(kk.tier, mk)))
      }
    }
    var pH = Gk(1480),
      qH = Gk(2581),
      CH = Gk(39),
      oH = Gk(65774),
      RH = Gk(906);
    const PH = RH.f.Ze * RH.f.playerEyeToHeightRatio;
    class LH {
      constructor(kk) {
        this.host = kk, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      fj(kk) {
        this.lava = kk, this.nextUpdateAt = 0
      }
      kM() {
        var kk;
        const mk = this.host.now();
        if (mk < this.nextUpdateAt) return;
        this.nextUpdateAt = mk + 250;
        const Gk = this.host.playerPosition(),
          Qk = Gk && this.findNearest([Gk[0], Gk[1] + PH, Gk[2]]);
        if (!Qk || Qk.distance >= 40) return void this.stop();
        const hk = .5 * Math.min(1, (40 - Qk.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(hk) : this.loop = this.host.play("lavaFlow", hk, Qk.position, 40 + PH, 9, !0), null === (kk = this.loop) || void 0 === kk || kk.setPosition(Qk.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var kk;
        null === (kk = this.loop) || void 0 === kk || kk.stop(), this.loop = null
      }
      findNearest(kk) {
        let mk = -1,
          Gk = 1 / 0;
        for (let Qk = 0; Qk < this.lava.length; Qk += 3) {
          const hk = this.lava[Qk] - kk[0],
            ck = this.lava[Qk + 1] - kk[1],
            xk = this.lava[Qk + 2] - kk[2],
            Hk = hk * hk + ck * ck + xk * xk;
          Hk < Gk && (Gk = Hk, mk = Qk)
        }
        return mk < 0 ? null : {
          position: [this.lava[mk], this.lava[mk + 1], this.lava[mk + 2]],
          distance: Math.sqrt(Gk)
        }
      }
    }
    var iH = Gk(2740),
      IH = Gk(65348);
    const TH = {
      "Grey Portal": "Gray"
    };
    for (const YH of Mk.uc) TH[`${YH} Portal`] = YH;
    const vH = Object.keys(TH),
      SH = Object.fromEntries(vH.map((kk => [kk, (0, Mk.G)(Mk.t[`${(0,Mk.dd)(TH[kk])}Team`])])));
    Object.fromEntries(vH.map((kk => [kk, Mk.t[`${(0,Mk.dd)(TH[kk])}UiText`]])));
    class uH {
      constructor(kk, mk) {
        this.presentation = kk, this.portal = mk, this.unlocked = void 0
      }
      fj(kk) {
        const mk = !1 === this.unlocked && kk;
        this.unlocked = kk, this.kM();
        const {
          min: Gk,
          max: Qk,
          unlockedBlock: hk
        } = this.portal;
        if (mk && this.presentation.hasChunk(...Gk)) {
          const [kk, mk, ck] = SH[hk];
          this.presentation.playParticles({
            pos1: [...Gk],
            pos2: Qk.map((kk => kk + 1)),
            dir1: [-1, 0, -1],
            dir2: [1, 1, 1],
            texture: "glint",
            minLifeTime: .4,
            maxLifeTime: 1.2,
            minEmitPower: .5,
            maxEmitPower: 1.5,
            minSize: .12,
            maxSize: .25,
            manualEmitCount: 80,
            hideDist: 64,
            gravity: [0, .5, 0],
            colorGradients: [{
              timeFraction: 0,
              minColor: [kk, mk, ck, 1],
              maxColor: [Math.min(255, kk + 55), Math.min(255, mk + 55), Math.min(255, ck + 90), 1]
            }],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }],
            blendMode: 1
          })
        }
      }
      kM() {
        var kk;
        const mk = this.unlocked ? this.portal.unlockedBlock : null !== (kk = this.portal.lockedBlock) && void 0 !== kk ? kk : "Light Gray Portal",
          {
            min: Gk,
            max: Qk
          } = this.portal;
        for (let hk = Gk[0]; hk <= Qk[0]; hk++)
          for (let kk = Gk[1]; kk <= Qk[1]; kk++)
            for (let ck = Gk[2]; ck <= Qk[2]; ck++) this.presentation.hasChunk(hk, kk, ck) && this.presentation.Yq(hk, kk, ck) !== mk && this.presentation.IM(hk, kk, ck, mk)
      }
    }
    var DH = Gk(1307),
      aH = Gk(65828);
    Gk(65819);
    const wH = {
        farming_1: {
          raises: kk => "NPC" === kk.type && "chef" === kk.variation,
          rise: .4
        },
        fishing_1: {
          raises: kk => "Draugr Warper" === kk.type,
          rise: .4
        }
      },
      EH = (kk, mk, Gk, Qk) => {
        let {
          localPlayerId: ck
        } = Qk;
        const xk = new Qh({
          translate: (kk, mk) => (0, Mh.y)(pH.e.get().getCurrentLanguageCode(), kk, mk),
          translateWithIcons: (kk, mk) => (0, Mh.t)(pH.e.get().getCurrentLanguageCode(), kk, mk),
          setMenuOpen: kk => {
            kk ? (0, Ak.E)() : (0, Ak.p)()
          },
          dismissMenu: Ak.r,
          publishSkills: kk => {
            yk.l.Ij(Wm, kk, !0)
          },
          publishQuests: kk => {
            yk.l.Ij(ym, kk, !0)
          },
          publishQuestNotification: kk => {
            yk.l.Ij(Fm, kk, !0)
          },
          publishDungeons: kk => {
            yk.l.Ij(sm, kk, !0)
          },
          publishCollections: kk => {
            yk.l.Ij(qG, kk, !0)
          },
          publishMap: kk => {
            yk.l.Ij(Zk, kk, !0)
          },
          publishHud: kk => {
            yk.l.Ij(kh, kk, !0)
          },
          publishPortalTransit: kk => {
            yk.l.Ij(oG, kk, !0)
          },
          isLoadingScreenUp: () => xh.b.get("loadingOverlayVisible"),
          publishDailyReward: kk => {
            yk.l.Ij(LG, kk, !0)
          },
          publishMailbox: kk => {
            yk.l.Ij(SG, kk, !0)
          },
          publishQuestGraph: kk => {
            yk.l.Ij(DG, kk, !0)
          },
          publishForge: kk => {
            yk.l.Ij(kQ, kk, !0)
          },
          publishSmuggler: kk => {
            yk.l.Ij(QQ, kk, !0)
          },
          publishKeepersChair: kk => {
            yk.l.Ij(jQ, kk, !0)
          },
          publishReachLog: kk => {
            yk.l.Ij(nQ, kk, !0)
          },
          publishLampLight: kk => {
            yk.l.Ij(pQ, kk, !0)
          },
          publishMagmaward: kk => {
            yk.l.Ij(CQ, kk, !0)
          },
          publishGlowtide: kk => {
            yk.l.Ij(RQ, kk, !0)
          },
          publishGlowMeter: kk => {
            yk.l.Ij(LQ, kk, !0)
          },
          publishHushWait: kk => {
            yk.l.Ij(IQ, kk, !0)
          },
          publishPassage: kk => {
            yk.l.Ij(xQ, kk, !0)
          },
          publishTideCharts: kk => {
            yk.l.Ij(vQ, kk, !0)
          },
          publishRegulars: kk => {
            yk.l.Ij(OQ, kk, !0)
          },
          publishHiddenWaters: kk => {
            yk.l.Ij(NQ, kk, !0)
          },
          publishDialogue: kk => {
            yk.l.Ij(VQ, kk, !0)
          },
          publishAutographs: kk => {
            yk.l.Ij(fQ, kk, !0)
          },
          onDailyRewardStarted: kk => {
            uk.playSound(ck, kk.day === Ik ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (kk, mk) => {
            uk.playSound(ck, "exp_collect", .35, 1 + .6 * kk / (mk - 1)), yk.l.Ij(iG, kk === mk - 1)
          },
          onDailyRewardItemLanded: kk => {
            uk.playSound(ck, "pickUp", .6, 1 + .15 * kk)
          },
          onMailboxStarted: () => {
            uk.playSound(ck, "rpgMetalClick", .6, 1), uk.playSound(ck, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            uk.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: CH.l,
          requestTracking: kk => {
            uk.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: kk
            })
          },
          requestDungeonEnter: (kk, mk) => {
            uk.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: kk,
              dungeonEnterDifficulty: mk
            })
          },
          requestQuestJump: kk => {
            uk.sendMessageToServer(ak, {
              devQuestsAction: "jump",
              devQuestsQuestId: kk
            })
          },
          requestQuestArrive: (kk, mk) => {
            uk.sendMessageToServer(ak, {
              devQuestsAction: "arrive",
              devQuestsQuestId: kk,
              devQuestsCompletes: mk
            })
          },
          requestForge: kk => {
            let {
              blade: mk,
              guard: Gk,
              handle: Qk
            } = kk;
            uk.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: mk,
              forgeGuard: Gk,
              forgeHandle: Qk
            })
          },
          requestDialogue: () => {
            uk.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (kk, mk) => {
            uk.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: kk,
              smugglerSlot: mk
            })
          },
          requestKeepersChairAim: kk => {
            uk.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: kk
            })
          },
          requestReachLogOpen: () => {
            uk.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: kk => {
            uk.sendMessageToServer("skyblockLampLightCommand", kk)
          },
          requestTravel: kk => {
            uk.sendMessageToServer("skyblockMapTravel", kk)
          }
        });
        let Hk, Jk, dk, jk, nk, ek, pk, qk, Ck, Rk, ik, Tk, Sk, uk, Dk = null;
        const wk = wH[null !== Gk && void 0 !== Gk ? Gk : ""],
          Kk = (kk, mk) => {
            null !== wk && void 0 !== wk && wk.raises(mk) && uk.setNametagOffset(kk, wk.rise)
          },
          Bk = new lH({
            getLocalHookPosition: () => {
              const kk = Nk.getLocalHook();
              return null !== kk && uk.checkValid(kk) ? uk.zC(kk) : null
            },
            playParticles: kk => {
              uk.playParticleEffect(kk)
            },
            vibrate: kk => {
              Fk.d.play("fishBite", kk)
            },
            now: () => performance.now()
          }),
          Nk = new eH({
            getLineOwner: kk => uk.checkValid(kk) ? uk.getLineOwner(kk) : null,
            isLocalPlayer: kk => uk.isLocalPlayer(kk),
            getHookPosition: kk => {
              const [mk, , Gk] = uk.zC(kk);
              return [mk, Gk]
            },
            isHushWaiting: () => {
              var kk;
              return "waiting" === (null === (kk = xk.hushWait.getSnapshot()) || void 0 === kk ? void 0 : kk.phase)
            },
            onCastLanded: (kk, mk) => {
              xk.tideCharts.castLanded(kk, mk)
            },
            onLocalHookSettled: () => {
              Bk.onLocalHookSettled()
            },
            onLocalWaitEnded: kk => {
              Bk.onLocalWaitEnded(kk)
            },
            now: () => performance.now()
          }),
          fk = new LH({
            now: () => performance.now(),
            playerPosition: () => uk.checkValid(ck) ? uk.zC(ck) : null,
            play: (kk, mk, Gk, Qk, hk, xk) => uk.playSound(ck, kk, mk, 1, {
              Ek: Gk,
              maxHearDist: Qk,
              refDistance: hk
            }, xk)
          }),
          rk = new Map;
        let sk;
        return {
          plugins: {
            lavaParticles: (0, zk.c)(ck, (() => !fk.listsLava))
          },
          onCreate: kk => {
            uk = kk, Dk = new IH.SkyblockEntityFacing(kk, wk ? Kk : null), xk.portalTransit.resumeArrival(null !== Gk && void 0 !== Gk ? Gk : null), (null !== Gk && void 0 !== Gk ? Gk : hk) === hk && (sk = yk.l.subscribe("appManagerUpdated|menuStack", (kk => {
              const mk = (0, DH.D)(kk);
              "inventory" === (null === mk || void 0 === mk ? void 0 : mk.menu) && "Workbench" === mk.opt && "cross_to_hub" === xk.quests.getTrackedQuestId() && uk.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Qk, hk] of Object.entries(null !== (mk = Ek[null !== Gk && void 0 !== Gk ? Gk : ""]) && void 0 !== mk ? mk : {})) {
              var mk;
              rk.set(Qk, new uH({
                hasChunk: (mk, Gk, Qk) => kk.isBlockInLoadedChunk(mk, Gk, Qk),
                Yq: (mk, Gk, Qk) => kk.blockIdToBlockName(kk.getBlockId(mk, Gk, Qk)),
                IM: (mk, Gk, Qk, hk) => {
                  kk.IM(mk, Gk, Qk, hk)
                },
                playParticles: mk => {
                  kk.playParticleEffect(mk)
                }
              }, hk))
            }
            Sk = (0, iH.d)((kk => (0, Im.f)(kk) ? (0, Im.b)(kk) : null)), xk.resolveItemName = (mk, Gk) => {
              const Qk = kk.getItemStat(ck, mk, "displayName");
              return Qk && "object" === typeof Qk && "translationKey" in Qk ? Gk(Qk.translationKey, (0, Mh.q)(Qk.params, qH.d.shown)) : "string" === typeof Qk ? Gk(Qk) : mk
            }, xk.quests.notifications.onShown = kk => {
              "quest" === kk ? uk.playSound(ck, "magicAccent1", 1, 1) : "skillLevel" === kk ? uk.playSound(ck, "magicAccent1", 1, .6) : "landmark" === kk ? uk.playSound(ck, "trumpetFlare", 1, .6) : "npcNote" === kk ? uk.playSound(ck, "magicAccent2", .8, 1.1) : "started" === kk ? uk.playSound(ck, (0, jH.f)("bigDrumSwish"), 1, 1) : uk.playSound(ck, (0, jH.f)("rpgHandleSmallLeather"), 1, 1)
            }, xk.forge.onPartSelected = () => {
              uk.playSound(ck, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, xk.forge.onOpened = () => {
              ! function(kk) {
                kk.preloadSounds(nH(4, !0).map((kk => kk.sound)))
              }(kk)
            }, xk.forge.onForgeStarted = (mk, Gk, Qk) => function(kk, mk, Gk, Qk, hk) {
              const ck = [],
                xk = [],
                Hk = Gk => {
                  const Qk = kk.playSound(mk, Gk.Ue ? (0, jH.f)(Gk.sound) : Gk.sound, Gk.volume, Gk.rate);
                  Qk && (xk.push(Qk), void 0 !== Gk.cutAfter && ck.push(setTimeout((() => {
                    Qk.fade(Qk.getVolume(), 0, 300)
                  }), Gk.cutAfter)))
                };
              for (const Jk of nH(Gk, Qk)) hk ? ck.push(setTimeout((() => {
                Hk(Jk)
              }), Math.max(0, Jk.beat - Jk.lead / Jk.rate))) : Jk.beat !== KG && "magicAccent2" !== Jk.sound && "trumpetFlare" !== Jk.sound || Hk(Jk);
              return () => {
                for (const kk of ck) clearTimeout(kk);
                for (const kk of xk) kk.fade(kk.getVolume(), 0, 120)
              }
            }(kk, ck, mk, Gk, Qk), xk.smuggler.onBought = () => {
              (0, oH.c)(uk, ck)
            }, xk.compass.register(new Xk(xk.map, !0)), xk.compass.register(new Xk(xk.map, !1)), xk.compass.register(new gk(xk.map)), xk.compass.register(new lk((() => xk.quests.getSnapshot().compassTarget)));
            for (const Gk of ["enemy", "npc"]) xk.compass.register(new Uk(xk.map, Gk, (mk => kk.checkValid(mk) ? kk.zC(mk) : void 0), (mk => kk.isAlive(mk))))
          },
          onAfterRender: (kk, mk) => {
            const Gk = uk.checkValid(ck) ? uk.zC(ck) : null;
            xk.navigation.afterRender(Gk, performance.now(), mk), xk.glowtide.afterRender(Gk, mk.cameraHeading), xk.tideCharts.afterRender(Gk), Nk.afterRender()
          },
          onClose: () => {
            var kk, mk, Gk, Qk, hk, ck, Zk, Mk, ek, Xk, Uk, gk, lk, Pk, Lk;
            sk && yk.l.unsubscribe(sk), null === (kk = Sk) || void 0 === kk || kk(), fk.dispose(), null === (mk = Dk) || void 0 === mk || mk.dispose(), Nk.dispose(), xk.dispose(), null === (Gk = Hk) || void 0 === Gk || Gk(), null === (Qk = Jk) || void 0 === Qk || Qk(), null === (hk = dk) || void 0 === hk || hk(), null === (ck = jk) || void 0 === ck || ck(), null === (Zk = nk) || void 0 === Zk || Zk(), null === (Mk = pk) || void 0 === Mk || Mk(), null === (ek = undefined) || void 0 === ek || ek(), null === (Xk = qk) || void 0 === Xk || Xk(), null === (Uk = Ck) || void 0 === Uk || Uk(), null === (gk = Rk) || void 0 === gk || gk(), null === (lk = ik) || void 0 === lk || lk(), null === (Pk = undefined) || void 0 === Pk || Pk(), null === (Lk = Tk) || void 0 === Lk || Lk()
          },
          onPlayerChangeBlock: (kk, mk, Qk, hk, Hk, Jk) => {
            if (kk === ck && "Air" === Jk) {
              const kk = uk.getClientOption(ck, "creative");
              xk.skills.predictBlock([mk, Qk, hk], Hk, kk);
              const Jk = function(kk, mk) {
                  if ("hub" === mk || "farming_1" === mk || "mining_1" === mk) return !bk.has(kk) || "hub" !== mk && "mining_1" !== mk ? Object.hasOwn(Ok, kk) ? Ok[kk] : void 0 : Yk
                }(Hk, Gk),
                dk = ("hub" === Gk || "mining_1" === Gk) && (Mk.Kc.some((kk => kk === Hk)) || Object.hasOwn(tk, Hk) || "mining_1" === Gk && "Block of Coal" === Hk);
              kk || void 0 === Jk && !dk || uk.IM(mk, Qk, hk, null !== Jk && void 0 !== Jk ? Jk : Yk)
            }
          },
          onPlayerAttackEntity: (kk, mk) => {
            if (kk !== ck || "Player" !== uk.getEntityType(mk)) return;
            const [Gk, Qk, hk] = uk.zC(mk);
            uk.burstParticlePreset("critical", [Gk, Qk + 1, hk], 10)
          },
          onChangeBlockFail: kk => {
            for (const {
                rk: mk
              }
              of kk) xk.skills.rejectBlock(mk)
          },
          onReceivedMessageFromServer: (kk, mk) => {
            if ("skyblockGatedPortal" === kk) {
              var Gk;
              const [kk, Qk] = mk;
              return void(null === (Gk = rk.get(kk)) || void 0 === Gk || Gk.fj(Qk))
            }
            if ("skyblockDailyReward" === kk) return void xk.dailyReward.fj(mk);
            if ("skyblockMailbox" === kk) return void xk.mailbox.fj(mk);
            if ("skyblockPortalTransit" === kk) return void xk.portalTransit.fj(mk);
            if ("skyblockLava" === kk) return void fk.fj(mk);
            if ("skyblockForge" === kk) return void xk.forge.fj(mk);
            if ("skyblockMagmaward" === kk) return void xk.magmaward.fj(mk);
            if ("skyblockGlowtide" === kk) return void xk.glowtide.fj(mk);
            if ("skyblockGlowMeter" === kk) return void xk.glowMeter.fj(mk);
            if ("skyblockHushWait" === kk) return void xk.hushWait.fj(mk);
            if ("skyblockPassage" === kk) {
              const kk = mk;
              return xk.passage.fj(kk), xk.reachLog.receivePassagePhase(kk.passagePhase), Rk ??= (0, Pk.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: xk.passage.show
              }), void xk.keepersChair.receivePassage({
                keepersChairPassagePhase: kk.passagePhase,
                keepersChairPassageNextPhase: kk.passageNextPhase,
                keepersChairPassageTurnsInMs: kk.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === kk) {
              const kk = mk;
              return xk.tideCharts.fj(kk), void(kk.tideCharts.length > 0 && (ik ??= (0, Pk.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: xk.tideCharts.show
              })))
            }
            if (kk === Wk.z) {
              var Qk;
              const {
                hookId: kk,
                waiting: Gk
              } = mk;
              return void Nk.hookWaiting(kk, null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.remainingMs) && void 0 !== Qk ? Qk : null)
            }
            if ("skyblockBiteTell" === kk) return void Bk.receiveTell(mk);
            if ("skyblockSmuggler" === kk) return void xk.smuggler.fj(mk);
            if ("skyblockKeepersChair" === kk) return xk.keepersChair.fj(mk), void xk.lampLight.setAtChair(xk.keepersChair.isAtChair());
            if ("skyblockLampLight" === kk) {
              const kk = mk;
              var hk;
              if (xk.lampLight.fj(kk), kk.lampLightReleasing) Ck ??= (0, Pk.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  xk.lampLight.setRelease(!1)
                }
              });
              else null === (hk = Ck) || void 0 === hk || hk(), Ck = void 0;
              return
            }
            if ("skyblockRegulars" === kk) return void xk.regulars.fj(mk);
            if ("skyblockHiddenWaters" === kk) return void xk.hiddenWaters.fj(mk);
            if ("skyblockReachLog" === kk) return xk.reachLog.fj(mk), void(qk ??= (0, Pk.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: XQ
              },
              onClick: xk.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === kk) {
              for (const [kk, Gk, Qk, hk] of mk) uk.IM(kk, Gk, Qk, hk);
              return
            }
            if ("skyblockHud" === kk) xk.receiveHud(mk);
            else if ("skyblockMap" === kk) xk.map.fj(mk);
            else if (kk === Vk.e) xk.skills.fj(mk);
            else if (kk === vk && "dialogue" === mk.kind) xk.dialogue.fj(mk);
            else if (kk === vk) xk.quests.fj(mk);
            else if ("skyblockDungeons" === kk) xk.dungeons.fj(mk);
            else if ("sbCollections" === kk) xk.collections.fj(mk);
            else if ("skyblockQuestGraph" === kk) xk.questGraph.fj(mk);
            else {
              if ("skyblockAutographs" !== kk) return;
              xk.autographs.fj(mk)
            }
            if (!Jk && xk.map.getSnapshot().enabled) {
              const kk = (0, Pk.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: xk.map.show
                }),
                mk = (0, Ak.M)(xk.map.show);
              Jk = () => {
                kk(), mk()
              }
            }!dk && xk.skills.getSnapshot().enabled && (dk = (0, Pk.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: xk.skills.show
            })), !pk && xk.collections.getSnapshot().enabled && (pk = (0, Pk.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: xk.collections.show
            })), !jk && xk.quests.getSnapshot().enabled && (jk = (0, Pk.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: xk.quests.show
            })), !Tk && xk.autographs.getSnapshot().enabled && (Tk = (0, Pk.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: xk.autographs.show
            }));
            const ck = xk.dungeons.getSnapshot().enabled;
            var Zk;
            (dk || jk || ck) && ek !== ck && (ek = ck, null === (Zk = nk) || void 0 === Zk || Zk(), nk = (0, Pk.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: aH
              },
              disabled: !ck,
              panel: !0,
              onClick: xk.dungeons.show
            }));
            Hk || (Hk = (0, Ak.S)((0, Lk.createElement)(dH, {
              controller: xk
            }), {
              content: (0, Lk.createElement)(ZH, {
                controller: xk
              }),
              onClose: xk.close
            }))
          },
          kM: () => {
            var kk;
            for (const mk of rk.values()) mk.kM();
            fk.kM(), null === (kk = Dk) || void 0 === kk || kk.kM(), xk.skills.kM(), xk.quests.kM(), xk.dailyReward.kM(), xk.mailbox.kM(), xk.map.kM()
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
  65537: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      const Qk = new Set,
        hk = new ResizeObserver(Gk),
        ck = () => {
          const mk = new Set(document.querySelectorAll(kk));
          let ck = !1;
          for (const kk of Qk) mk.has(kk) || (hk.unobserve(kk), Qk.delete(kk), ck = !0);
          for (const kk of mk) Qk.has(kk) || (hk.observe(kk), xk.observe(kk, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Qk.add(kk));
          ck && Gk()
        },
        xk = new MutationObserver((mk => {
          mk.some((kk => "attributes" === kk.type)) && Gk(), mk.some((mk => function(kk, mk, Gk) {
            if ("childList" !== kk.type) return !1;
            for (const Qk of kk.addedNodes)
              if (Qk instanceof Element && (Qk.matches(mk) || Qk.querySelector(mk))) return !0;
            for (const Qk of kk.removedNodes)
              if (Qk instanceof Element)
                for (const kk of Gk)
                  if (Qk.contains(kk)) return !0;
            return !1
          }(mk, kk, Qk))) && ck()
        }));
      xk.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Hk of mk) hk.observe(Hk);
      return window.addEventListener("resize", Gk), ck(), Gk(), () => {
        hk.disconnect(), xk.disconnect(), window.removeEventListener("resize", Gk)
      }
    }
    Gk.d(mk, {
      c: () => Qk
    })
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
  },
  12999: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(19),
      hk = Gk(1724),
      ck = Gk(110);
    const xk = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Hk() {
      return (0, ck.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Jk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, mk) {
        var Gk;
        if (!this.deps.enabled()) return;
        const Qk = xk[kk],
          hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
        if (null === hk) return void console.warn("No vibration pattern for", kk);
        const ck = this.deps.now();
        ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this.playingUntil = ck + hk.reduce(((kk, mk) => kk + mk), 0), this.playingPriority = Qk.priority, this.deps.vibrate(hk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
    })
  },
  65545: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek
    });
    var Qk = Gk(906),
      hk = Gk(54207);
    const ck = 1.2,
      xk = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        ZJ: .5,
        CGk: !1
      },
      Hk = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        ZJ: .5,
        CGk: !1
      },
      Jk = {
        physicsBodyDimensions: {
          width: Qk.f.de,
          height: Qk.f.Ze
        },
        hitBoxDimensions: {
          width: Qk.f.de + .4,
          height: Qk.f.Ze + .6
        },
        eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
        rideHeight: Qk.f.Ze - .3,
        ZJ: .5,
        CGk: !1
      },
      dk = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        ZJ: .5,
        CGk: !1
      },
      Zk = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        ZJ: .5,
        CGk: !1
      },
      jk = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        ZJ: .5,
        CGk: !1
      },
      Mk = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        ZJ: .5,
        CGk: !1
      },
      nk = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: hk.e.ZJ,
          CGk: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          ZJ: .5,
          CGk: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          ZJ: .5,
          CGk: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          ZJ: .5,
          CGk: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          ZJ: .5,
          CGk: !1
        },
        Camel: {
          modelScale: ck,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          ZJ: .5,
          CGk: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          ZJ: .5,
          CGk: !1
        },
        "Cave Golem": xk,
        "Draugr Zombie": {
          ...Jk,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Jk,
        "Frost Golem": xk,
        "Frost Zombie": {
          ...Jk,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Jk,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          ZJ: .5,
          CGk: !1
        },
        Wolf: dk,
        Bear: Zk,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          ZJ: .5,
          CGk: !1
        },
        Stag: jk,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          ZJ: .5,
          CGk: !1
        },
        Gorilla: Mk,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          ZJ: .5,
          CGk: !1
        },
        "Draugr Huntress": Jk,
        "Magma Golem": xk,
        "Spirit Golem": xk,
        "Spirit Wolf": dk,
        "Spirit Bear": Zk,
        "Spirit Stag": jk,
        "Spirit Gorilla": Mk,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          ZJ: .5,
          CGk: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          ZJ: .5,
          CGk: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          ZJ: .5,
          CGk: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: .5,
          CGk: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          ZJ: .5,
          CGk: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: .5,
          CGk: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          ZJ: .5,
          CGk: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          ZJ: .5,
          CGk: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          ZJ: .5,
          CGk: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          ZJ: .5,
          CGk: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          ZJ: .5,
          CGk: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          ZJ: .5,
          CGk: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          ZJ: .5,
          CGk: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          ZJ: .5,
          CGk: !1
        },
        Zombie: {
          ...Jk,
          defaultPose: "zombie"
        },
        Skeleton: Jk,
        Mummy: {
          ...Jk,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          ZJ: .5,
          CGk: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          ZJ: .5,
          CGk: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          ZJ: .5,
          CGk: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          ZJ: .5,
          CGk: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          ZJ: .5,
          CGk: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          ZJ: .5,
          CGk: !1
        },
        "Iron Guardian": Hk,
        "Gold Guardian": Hk,
        "Diamond Guardian": Hk,
        "Moonstone Guardian": Hk,
        "Iron Goofy Golem": Hk,
        "Gold Goofy Golem": Hk,
        "Diamond Goofy Golem": Hk,
        "Moonstone Goofy Golem": Hk,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          ZJ: .5,
          CGk: !1
        }
      };

    function ek(kk) {
      return nk[kk]
    }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  13324: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      e: () => Qk
    });
    const Qk = "skyblockSkills",
      hk = "skills_test_gym"
  },
  66006: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66011: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66013: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66016: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66020: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66023: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66028: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66035: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66040: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66043: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66052: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66055: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66060: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66067: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);