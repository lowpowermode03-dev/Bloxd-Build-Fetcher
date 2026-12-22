export const id = 27;
export const ids = [27];
export const modules = {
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
  65323: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => xk,
      j: () => Hk,
      m: () => dk,
      n: () => jk,
      p: () => Mk,
      r: () => Zk
    });
    const Qk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      hk = [0, 1, 2, 0, 2, 3],
      ck = [4, 5];

    function xk(kk, mk, Gk, Qk, hk) {
      for (let xk = 0; xk < 6; xk++) ck.includes(xk) === hk && nk(kk, mk, Gk, Qk, xk)
    }

    function Hk(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < 6; hk++) nk(kk, mk, Gk, Qk, hk)
    }

    function Jk(kk, mk, Gk, Qk, hk) {
      for (let ck = 0; ck < 3; ck++) {
        const [xk, Jk] = [(ck + 1) % 3, (ck + 2) % 3];
        for (const dk of [-1, 1])
          for (const Zk of [-1, 1]) {
            const jk = [Gk[0], Gk[1], Gk[2]];
            jk[xk] += dk * Qk[xk] / 2, jk[Jk] += Zk * Qk[Jk] / 2;
            const Mk = [hk, hk, hk];
            Mk[ck] = Qk[ck] + hk, Hk(kk, mk, jk, Mk)
          }
      }
    }

    function dk(kk, mk, Gk, ck, xk) {
      for (let Hk = 0; Hk < 6; Hk++)
        for (const Jk of [0, 1]) {
          const [dk, Zk, jk] = [Jk + 2, Jk + 1, (Jk + 3) % 4], Mk = kk.length / 3;
          for (const [mk, hk] of [
              [Jk, Zk],
              [dk, Zk],
              [dk, jk],
              [Jk, jk]
            ])
            for (let Jk = 0; Jk < 3; Jk++) {
              const dk = Qk[3 * (4 * Hk + mk) + Jk],
                Zk = Qk[3 * (4 * Hk + hk) + Jk];
              kk.push((dk + (Zk - dk) * xk) * ck / 2 + Gk[Jk])
            }
          for (const kk of hk) mk.push(Mk + kk)
        }
    }

    function Zk(kk, mk, Gk) {
      const Qk = [mk[0] - kk[0], mk[1] - kk[1], mk[2] - kk[2]],
        hk = [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2],
        ck = [];
      for (let xk = 0; xk < 3; xk++) {
        const Hk = (xk + 1) % 3,
          Jk = (xk + 2) % 3;
        for (const dk of [kk[Hk], mk[Hk]])
          for (const Zk of [kk[Jk], mk[Jk]]) {
            const kk = [0, 0, 0],
              mk = [Gk, Gk, Gk];
            kk[xk] = hk[xk], mk[xk] = Qk[xk] + Gk, kk[Hk] = dk, kk[Jk] = Zk, ck.push([kk, mk])
          }
      }
      return ck
    }

    function jk(kk, mk, Gk) {
      const Qk = mk[0][0],
        hk = [],
        ck = [];
      for (const [xk, Jk] of mk) Hk(hk, ck, [xk[0] - Qk[0], xk[1] - Qk[1], xk[2] - Qk[2]], Jk);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function Mk(kk, mk, Gk, Qk) {
      const hk = [],
        ck = [];
      for (const [xk, Jk, dk, Zk, jk, Mk] of mk) Hk(hk, ck, [Zk + .5, jk + .5, Mk + .5], [xk, Jk, dk]);
      return kk.createGameMesh({
        positions: hk,
        indices: ck
      }, Gk, Qk)
    }

    function nk(kk, mk, Gk, ck, xk) {
      let [Hk, Jk, dk] = Gk, [Zk, jk, Mk] = ck;
      const nk = kk.length / 3;
      for (let hk = 4 * xk; hk < 4 * xk + 4; hk++) kk.push(Qk[3 * hk] * Zk / 2 + Hk, Qk[3 * hk + 1] * jk / 2 + Jk, Qk[3 * hk + 2] * Mk / 2 + dk);
      for (const Qk of hk) mk.push(nk + Qk)
    }
  },
  65883: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Ek
    });
    var Qk = Gk(68),
      hk = Gk(4287),
      ck = Gk(65888);
    const xk = [1, .62, .05],
      Hk = [.35, .45, .55, .65, .55, .45].map((kk => ({
        size: .85,
        alpha: kk,
        crossed: !1
      })));
    class Jk {
      constructor(kk) {
        this.api = kk, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new ck.j(kk)
      }
      fj(kk) {
        this.cells = kk, this.shown = "", 0 === kk.length && this.meshes.dispose()
      }
      afterRender(kk) {
        if (0 === this.cells.length) return;
        this.pulseMs += kk;
        const mk = Hk[Math.floor(this.pulseMs / 160) % Hk.length],
          Gk = new ck.h,
          Qk = [];
        for (let ck = 0; ck < this.cells.length; ck += 3) {
          const [kk, hk, Hk] = [this.cells[ck], this.cells[ck + 1], this.cells[ck + 2]];
          this.api.isBlockInLoadedChunk(kk, hk, Hk) && 0 === this.api.getBlockId(kk, hk, Hk) && (Gk.add(kk, hk, Hk, xk, mk), Qk.push(kk, hk, Hk))
        }
        const hk = `${Hk.indexOf(mk)}|${Qk.join(",")}`;
        hk !== this.shown && (this.shown = hk, this.meshes.show(Gk.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var dk = Gk(27),
      Zk = Gk(65519);
    const jk = "obQuestCardChanged",
      Mk = "obBlockPop",
      nk = "obPhaseParty";
    class ek {
      constructor(kk) {
        this.getOneBlockPos = kk, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(kk) {
        null === this.holdTimeout ? (this.card = kk, dk.l.Ij(jk, kk, !0), "task" === kk[0] && kk[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const kk = this.pending;
          this.pending = null, null !== kk && this.receiveCard(kk)
        }), 1e3))) : this.pending = kk
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(kk) {
        dk.l.Ij(Mk, kk, !0)
      }
      receiveParty(kk) {
        dk.l.Ij(nk, kk, !0)
      }
      setPointer(kk) {
        this.pointer = kk
      }
      afterRender(kk) {
        const mk = this.pointer;
        if (null === mk) return;
        const Gk = this.getOneBlockPos(),
          Qk = null === Gk ? null : kk.projectWorldPosToViewport([Gk[0] + .5, Gk[1] + 1.9, Gk[2] + .5]),
          hk = null !== Qk && Qk.x >= 0 && Qk.x <= 100 && Qk.y >= 0 && Qk.y <= 100;
        (0, Zk.g)(mk, !hk), hk && (0, Zk.d)(mk, Math.round(100 * Qk.x) / 100, Math.round(100 * Qk.y) / 100)
      }
    }
    var Xk = Gk(2748),
      Uk = Gk(1905),
      gk = Gk(1424),
      lk = Gk(1322);
    let pk = 1;

    function qk() {
      const [kk, mk] = (0, Qk.useState)([]), [Gk, hk] = (0, Qk.useState)(null);
      return (0, Uk.h)(Mk, (() => {
        const kk = {
          id: pk++,
          driftRem: 6 * (Math.random() - .5)
        };
        mk((mk => [...mk.slice(-4), kk])), setTimeout((() => {
          mk((mk => mk.filter((mk => mk.id !== kk.id))))
        }), 900)
      })), (0, Uk.h)(nk, (kk => {
        hk({
          id: pk++,
          wire: kk
        })
      })), (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("div", {
          className: "OBBlockPops",
          children: kk.map((kk => (0, lk.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${kk.driftRem}rem`
            },
            children: (0, lk.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, kk.id)))
        }), null !== Gk && (0, lk.jsx)(Rk, {
          wire: Gk.wire,
          onDone: () => {
            hk((kk => (null === kk || void 0 === kk ? void 0 : kk.id) === Gk.id ? null : kk))
          }
        }, Gk.id)]
      })
    }
    const Ck = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function Rk(kk) {
      let {
        wire: mk,
        onDone: Gk
      } = kk;
      const {
        t: hk
      } = (0, gk.F)(), [ck, xk, Hk, Jk] = mk, dk = Object.hasOwn(Ck, ck) ? hk(Ck[ck]) : ck, Zk = (0, Qk.useRef)(Gk);
      return Zk.current = Gk, (0, Qk.useEffect)((() => {
        const kk = setTimeout((() => {
          Zk.current()
        }), 5200);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, lk.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, lk.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((kk, mk) => (0, lk.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * mk % 100 + "%",
              "--ob-confetti-delay": mk % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (mk % 2 === 0 ? 1 : -1)
            }
          }, mk)))
        }), (0, lk.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": xk
          },
          children: [(0, lk.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: hk("oneblockGame:obPartyUnlocked", {
              phase: dk
            })
          }), Hk.length > 0 && (0, lk.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, lk.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: hk("oneblockGame:obPartyNewBlocks")
            }), Hk.map((kk => (0, lk.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, lk.jsx)(Xk.b, {
                itemName: kk,
                amount: 1
              })
            }, kk)))]
          }), Jk && (0, lk.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, lk.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, lk.jsx)(Xk.b, {
                itemName: "Chest",
                amount: 1
              })
            }), hk("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Pk = Gk(1291),
      Lk = Gk.n(Pk),
      ik = Gk(13034);
    const Ik = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function Tk(kk) {
      let {
        hud: mk
      } = kk;
      const Gk = (0, Uk.k)(jk, mk.getCard());
      if ("none" === Gk[0] || void 0 === Ik[Gk[1]]) return null;
      const [, Qk, hk, ck, xk, Hk, Jk, dk, Zk, Mk] = Gk;
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(vk, {
          task: Ik[Qk],
          progress: hk,
          goal: ck,
          completed: xk,
          mineFirst: Hk,
          pickBlockKey: Mk,
          plains: "reach_plains" === Qk ? null : {
            blocksMined: Jk,
            plainsAt: dk
          },
          touch: Zk
        }, Qk), "mine_1" === Qk && 0 === hk && !xk && (0, lk.jsx)(uk, {
          hud: mk
        })]
      })
    }

    function vk(kk) {
      let {
        task: mk,
        progress: Gk,
        goal: hk,
        completed: ck,
        mineFirst: xk,
        pickBlockKey: Hk,
        plains: Jk,
        touch: dk
      } = kk;
      const {
        t: Zk
      } = (0, gk.F)(), [jk, Mk] = (0, Qk.useState)(null), nk = (0, ik.N)(jk);
      let ek = Zk(dk && mk.touchKey ? mk.touchKey : mk.key);
      return null !== Hk ? ek = Zk("oneblockGame:obPickABlock", {
        key: Hk
      }) : xk > 0 && (ek = Zk("oneblockGame:obMineFirst", {
        count: xk
      })), (0, lk.jsx)("div", {
        className: Lk()("OBQuestCardContainer", {
          Below: nk
        }),
        children: (0, lk.jsxs)("div", {
          ref: Mk,
          className: Lk()("OBQuestCard", {
            Completed: ck,
            Short: xk > 0 || null !== Hk
          }),
          role: "status",
          children: [(0, lk.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, lk.jsx)(Xk.b, {
              itemName: mk.icon,
              amount: 1
            }), ck && (0, lk.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, lk.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, lk.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: ek
            }), hk > 1 && (0, lk.jsx)(Sk, {
              className: "OBQuestCardTaskBar",
              progress: Gk,
              goal: hk
            }), null !== Jk && Jk.blocksMined < Jk.plainsAt && (0, lk.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, lk.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Zk("oneblockGame:obCardPlainsIn", {
                  count: Jk.plainsAt - Jk.blocksMined
                })
              }), (0, lk.jsx)(Sk, {
                className: "OBQuestCardPlainsBar",
                progress: Jk.blocksMined,
                goal: Jk.plainsAt,
                hideCount: !0
              })]
            })]
          }), ck && (0, lk.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Sk(kk) {
      let {
        className: mk,
        progress: Gk,
        goal: Qk,
        hideCount: hk = !1
      } = kk;
      const ck = Math.min(Gk, Qk);
      return (0, lk.jsxs)("div", {
        className: Lk()("OBQuestCardBar", mk),
        children: [(0, lk.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qk,
          "aria-valuenow": ck,
          children: (0, lk.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Qk>0?ck/Qk:0})`
            }
          })
        }), !hk && (0, lk.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [ck, "/", Qk]
        })]
      })
    }

    function uk(kk) {
      let {
        hud: mk
      } = kk;
      return (0, lk.jsx)("div", {
        ref: kk => {
          mk.setPointer(kk)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, lk.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Dk = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const ak = 6400;

    function wk(kk, mk) {
      const Gk = Math.ceil((kk - 3200) / ak);
      if (Gk !== Math.ceil((mk - 3200) / ak) || Gk <= 0) return null;
      const Qk = Gk * ak + 6;
      return [Qk, 10, Qk]
    }
    const Ek = function(kk, mk, Gk, ck) {
      let xk, {
          localPlayerId: Hk
        } = ck,
        dk = [],
        Zk = null,
        jk = null;
      const Mk = new ek((() => {
        const kk = xk.getPositionView(Hk);
        return null === kk ? null : wk(kk[0], kk[2])
      }));
      return {
        onCreate: kk => {
          xk = kk, Zk = new Jk(xk), jk = (0, hk.S)((0, Qk.createElement)(Qk.Fragment, null, (0, Qk.createElement)(Tk, {
            hud: Mk
          }), (0, Qk.createElement)(qk)))
        },
        onClose: () => {
          var kk, mk;
          null === (kk = jk) || void 0 === kk || kk(), Mk.dispose(), null === (mk = Zk) || void 0 === mk || mk.dispose(), Zk = null
        },
        onReceivedMessageFromServer: (kk, mk) => {
          if ("oneBlockNextBlocks" === kk) dk = mk.blocks.map((kk => xk.blockNameToBlockId(kk)));
          else if ("obQuestCard" === kk) Mk.receiveCard(mk);
          else if ("obGhostLedge" === kk) {
            var Gk;
            null === (Gk = Zk) || void 0 === Gk || Gk.fj(mk)
          } else "obBlockPop" === kk ? Mk.receivePop(mk) : "obPhaseParty" === kk && Mk.receiveParty(mk)
        },
        onAfterRender: (kk, mk) => {
          var Gk;
          null === (Gk = Zk) || void 0 === Gk || Gk.afterRender(kk), Mk.afterRender(mk)
        },
        kM: () => {
          if (0 === dk.length) return;
          const kk = xk.getPositionView(Hk),
            mk = wk(kk[0], kk[2]);
          if (!mk) return;
          const [Gk, Qk, hk] = mk;
          if (xk.isBlockInLoadedChunk(Gk, Qk, hk) && 0 === xk.getBlockId(Gk, Qk, hk)) {
            const kk = dk.shift();
            xk.setBlockId(Gk, Qk, hk, kk)
          }
        },
        onPlayerAltAction: (kk, mk, Gk, Qk, hk, ck) => {
          ! function(kk, mk, Gk, Qk) {
            if (!Gk || "Mesh" !== kk.getEntityType(Gk)) return !1;
            const hk = Dk[kk.getEntityName(Gk)];
            !!hk && kk.openShop(mk, Qk, hk)
          }(xk, kk, ck, !1)
        }
      }
    }
  },
  65888: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      c: () => Jk,
      g: () => xk,
      h: () => dk,
      j: () => Zk
    });
    var Qk = Gk(65897),
      hk = Gk(65323);
    const ck = .35,
      xk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Hk = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Jk = [.95, .2, .15];
    class dk {
      constructor() {
        this.groups = []
      }
      add(kk, mk, Gk, hk, ck) {
        let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Qk.d;
        for (const Qk of this.groups)
          if (Mk(Qk, hk, ck)) return Qk.cells.push(kk, mk, Gk), void Qk.boxes.push(xk);
        this.groups.push({
          rgb: hk,
          look: ck,
          cells: [kk, mk, Gk],
          boxes: [xk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Zk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const mk = [];
        for (const Gk of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: mk
            } = kk;
            return Mk(mk, Gk.rgb, Gk.look) && nk(mk, Gk)
          })); - 1 === kk ? mk.push(this.build(Gk)) : (mk.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = mk
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const mk of kk) this.api.disposeGameMesh(mk);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: mk,
          look: Gk,
          boxes: Qk
        } = kk, xk = [mk[0] + (1 - mk[0]) * ck, mk[1] + (1 - mk[1]) * ck, mk[2] + (1 - mk[2]) * ck], Hk = [this.buildMesh(kk.cells, mk, Gk.alpha, ((kk, mk, hk, ck) => {
          jk(kk, mk, hk, Qk[ck], Gk.size, !1)
        })), this.buildMesh(kk.cells, xk, Gk.alpha, ((kk, mk, hk, ck) => {
          jk(kk, mk, hk, Qk[ck], Gk.size, !0)
        }))];
        return Gk.crossed && Hk.push(this.buildMesh(kk.cells, mk, .9, ((kk, mk, Qk) => {
          (0, hk.m)(kk, mk, Qk, Gk.size + .01, .12)
        }))), {
          group: kk,
          meshes: Hk
        }
      }
      buildMesh(kk, mk, Gk, Qk) {
        const hk = [kk[0], kk[1], kk[2]],
          ck = [],
          xk = [];
        for (let Hk = 0; Hk < kk.length; Hk += 3) Qk(ck, xk, [kk[Hk] - hk[0] + .5, kk[Hk + 1] - hk[1] + .5, kk[Hk + 2] - hk[2] + .5], Hk / 3);
        return this.api.createGameMesh({
          positions: ck,
          indices: xk
        }, {
          rgb: [mk[0], mk[1], mk[2]],
          alpha: Gk
        }, hk)
      }
    }

    function jk(kk, mk, Gk, Qk, ck, xk) {
      for (let Hk = 0; Hk < Qk.length; Hk += 6) {
        const Jk = [0, 0, 0],
          dk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) Jk[kk] = Gk[kk] + ((Qk[Hk + kk] + Qk[Hk + kk + 3]) / 2 - .5) * ck, dk[kk] = (Qk[Hk + kk + 3] - Qk[Hk + kk]) * ck;
        (0, hk.h)(kk, mk, Jk, dk, xk)
      }
    }

    function Mk(kk, mk, Gk) {
      return kk.rgb[0] === mk[0] && kk.rgb[1] === mk[1] && kk.rgb[2] === mk[2] && kk.look === Gk
    }

    function nk(kk, mk) {
      if (kk.cells.length !== mk.cells.length) return !1;
      for (let Gk = 0; Gk < kk.cells.length; Gk++)
        if (kk.cells[Gk] !== mk.cells[Gk]) return !1;
      return kk.boxes.every(((kk, Gk) => kk === mk.boxes[Gk]))
    }
  },
  65519: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk) {
      let mk = Qk.get(kk);
      return mk || (mk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Qk.set(kk, mk)), mk
    }

    function ck(kk, mk) {
      const Gk = hk(kk);
      Gk.hidden !== mk && (Gk.hidden = mk, kk.hidden = mk)
    }

    function xk(kk, mk, Gk) {
      const Qk = hk(kk);
      Qk.x === mk && Qk.y === Gk || (Qk.x = mk, Qk.y = Gk, kk.style.translate = `${mk}vw ${Gk}vh`)
    }
  },
  65897: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => jk
    });
    var Qk = Gk(9761),
      hk = Gk(9786),
      ck = Gk(9799);
    const xk = [0, 0, 0, 1, 1, 1],
      Hk = (0, hk.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Jk = (0, hk.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      dk = (0, hk.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Zk = [0, 1, 2, 3].map((kk => (0, hk.c)((0, hk.k)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function jk(kk) {
      const {
        kN: mk,
        model: Gk,
        blockModel: hk,
        meta: jk
      } = Qk.g[kk];
      return void 0 !== mk ? mk : "CentreCross" === Gk ? Hk : null !== hk && void 0 !== hk && hk.startsWith("torch") ? jk.halfblockPlacement === ck.b.side ? Zk[jk.rot - 1] : jk.halfblockPlacement === ck.b.top ? dk : Jk : xk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);