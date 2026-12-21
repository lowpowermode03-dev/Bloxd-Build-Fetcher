export const id = 27;
export const ids = [27];
export const modules = {
  12805: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => HE,
      E: () => hE,
      F: () => jE,
      I: () => AE,
      M: () => iE,
      P: () => ME,
      c: () => bE,
      g: () => yE,
      j: () => LE,
      m: () => JE,
      o: () => TE,
      p: () => CE,
      r: () => DE,
      s: () => qE,
      v: () => IE,
      x: () => cE,
      z: () => eE
    });
    var uE = XE(86),
      OE = XE(4989),
      pE = XE(4396),
      lE = XE(33),
      UE = XE(6663);
    const DE = 8,
      qE = "InGameHeaderContainer",
      CE = "TopLeftStack",
      IE = `.${qE}, .${CE}`,
      cE = "TopRightElements",
      LE = "--InGameHeaderRowsHeight";

    function ME(EE, mE, XE) {
      const uE = new ResizeObserver((() => {
        const uE = `${EE.offsetHeight}px`;
        mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
      }));
      return uE.observe(EE), () => {
        uE.disconnect(), mE.style.removeProperty(XE)
      }
    }
    const eE = "TopRightAlerts";

    function AE(EE) {
      const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const mE = document.querySelector(IE),
          XE = document.querySelector(`.${cE}`),
          uE = () => {
            const uE = EE.getBoundingClientRect(),
              OE = mE ? mE.getBoundingClientRect().right : 0,
              lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
              UE = uE.left < OE + DE,
              qE = uE.right > lE - DE;
            pE(UE || qE)
          };
        uE();
        const OE = new ResizeObserver(uE);
        return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
          OE.disconnect()
        }
      }), [EE, mE]), XE
    }
    const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
      oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JE = `.InGameUi .${cE}`,
      TE = `${JE} .${UE.b}`,
      yE = "cornerPushed",
      bE = 1e3;

    function HE(EE, mE, XE) {
      for (const uE of XE) mE.includes(uE) || EE.observe(uE);
      for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
      return XE
    }

    function hE(EE, mE) {
      return zE(EE).some((EE => QE(EE, mE)))
    }

    function jE(EE, mE) {
      return zE(EE).some((EE => {
        var XE;
        return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
      }))
    }

    function zE(EE) {
      return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
    }

    function QE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
      return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
    }
    const SE = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
        XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const uE = new ResizeObserver((() => {
          ME()
        }));
        uE.observe(EE), mE && mE !== EE && uE.observe(mE);
        let UE = [],
          IE = null;

        function cE(EE, mE, XE) {
          qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
            top: EE,
            bottom: mE,
            belowToasts: XE
          }))
        }

        function LE(EE) {
          var XE, uE;
          const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
          return Math.ceil(EE + DE / 2) - Math.round(OE)
        }

        function ME() {
          var mE;
          const pE = EE.getBoundingClientRect(),
            lE = Math.ceil(pE.bottom),
            qE = function() {
              var EE, mE;
              const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
              IE = OE ? document.querySelector(TE) : null;
              const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
                lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
              return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
            }(),
            CE = function(EE) {
              if (!IE) return null;
              const mE = IE.getBoundingClientRect();
              return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
            }(pE),
            ME = qE.filter((EE => {
              const mE = EE.getBoundingClientRect();
              return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
            }));
          if (0 === ME.length && !XE) return void cE(null, lE, CE);
          const AE = qE.find((EE => EE.matches(PE)));
          cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
        }
        CE.current = ME;
        const AE = setInterval(ME, bE);
        ME(), window.addEventListener("resize", ME);
        const yE = (0, lE.q)(pE.d, ME);
        return () => {
          CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
        }
      }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.call(CE)
      }), [UE.top, UE.belowToasts]), UE
    }
  },
  64422: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => lE,
      h: () => UE,
      i: () => qE,
      l: () => IE,
      p: () => cE,
      s: () => CE
    });
    const uE = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      OE = [0, 1, 2, 0, 2, 3],
      pE = [4, 5];

    function lE(EE, mE, XE, uE, OE) {
      for (let lE = 0; lE < 6; lE++) pE.includes(lE) === OE && LE(EE, mE, XE, uE, lE)
    }

    function UE(EE, mE, XE, uE) {
      for (let OE = 0; OE < 6; OE++) LE(EE, mE, XE, uE, OE)
    }

    function DE(EE, mE, XE, uE, OE) {
      for (let pE = 0; pE < 3; pE++) {
        const [lE, DE] = [(pE + 1) % 3, (pE + 2) % 3];
        for (const qE of [-1, 1])
          for (const CE of [-1, 1]) {
            const IE = [XE[0], XE[1], XE[2]];
            IE[lE] += qE * uE[lE] / 2, IE[DE] += CE * uE[DE] / 2;
            const cE = [OE, OE, OE];
            cE[pE] = uE[pE] + OE, UE(EE, mE, IE, cE)
          }
      }
    }

    function qE(EE, mE, XE, pE, lE) {
      for (let UE = 0; UE < 6; UE++)
        for (const DE of [0, 1]) {
          const [qE, CE, IE] = [DE + 2, DE + 1, (DE + 3) % 4], cE = EE.length / 3;
          for (const [mE, OE] of [
              [DE, CE],
              [qE, CE],
              [qE, IE],
              [DE, IE]
            ])
            for (let DE = 0; DE < 3; DE++) {
              const qE = uE[3 * (4 * UE + mE) + DE],
                CE = uE[3 * (4 * UE + OE) + DE];
              EE.push((qE + (CE - qE) * lE) * pE / 2 + XE[DE])
            }
          for (const EE of OE) mE.push(cE + EE)
        }
    }

    function CE(EE, mE, XE) {
      const uE = [mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2]],
        OE = [(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2],
        pE = [];
      for (let lE = 0; lE < 3; lE++) {
        const UE = (lE + 1) % 3,
          DE = (lE + 2) % 3;
        for (const qE of [EE[UE], mE[UE]])
          for (const CE of [EE[DE], mE[DE]]) {
            const EE = [0, 0, 0],
              mE = [XE, XE, XE];
            EE[lE] = OE[lE], mE[lE] = uE[lE] + XE, EE[UE] = qE, EE[DE] = CE, pE.push([EE, mE])
          }
      }
      return pE
    }

    function IE(EE, mE, XE) {
      const uE = mE[0][0],
        OE = [],
        pE = [];
      for (const [lE, DE] of mE) UE(OE, pE, [lE[0] - uE[0], lE[1] - uE[1], lE[2] - uE[2]], DE);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function cE(EE, mE, XE, uE) {
      const OE = [],
        pE = [];
      for (const [lE, DE, qE, CE, IE, cE] of mE) UE(OE, pE, [CE + .5, IE + .5, cE + .5], [lE, DE, qE]);
      return EE.createGameMesh({
        positions: OE,
        indices: pE
      }, XE, uE)
    }

    function LE(EE, mE, XE, pE, lE) {
      let [UE, DE, qE] = XE, [CE, IE, cE] = pE;
      const LE = EE.length / 3;
      for (let OE = 4 * lE; OE < 4 * lE + 4; OE++) EE.push(uE[3 * OE] * CE / 2 + UE, uE[3 * OE + 1] * IE / 2 + DE, uE[3 * OE + 2] * cE / 2 + qE);
      for (const uE of OE) mE.push(LE + uE)
    }
  },
  64974: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => KE
    });
    var uE = XE(86),
      OE = XE(4274),
      pE = XE(64978);
    const lE = [1, .62, .05],
      UE = [.35, .45, .55, .65, .55, .45].map((EE => ({
        size: .85,
        alpha: EE,
        crossed: !1
      })));
    class DE {
      constructor(EE) {
        this.api = EE, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new pE.l(EE)
      }
      RI(EE) {
        this.cells = EE, this.shown = "", 0 === EE.length && this.meshes.dispose()
      }
      afterRender(EE) {
        if (0 === this.cells.length) return;
        this.pulseMs += EE;
        const mE = UE[Math.floor(this.pulseMs / 160) % UE.length],
          XE = new pE.h,
          uE = [];
        for (let pE = 0; pE < this.cells.length; pE += 3) {
          const [EE, OE, UE] = [this.cells[pE], this.cells[pE + 1], this.cells[pE + 2]];
          this.api.isBlockInLoadedChunk(EE, OE, UE) && 0 === this.api.getBlockId(EE, OE, UE) && (XE.add(EE, OE, UE, lE, mE), uE.push(EE, OE, UE))
        }
        const OE = `${UE.indexOf(mE)}|${uE.join(",")}`;
        OE !== this.shown && (this.shown = OE, this.meshes.show(XE.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var qE = XE(33),
      CE = XE(64599);
    const IE = "obQuestCardChanged",
      cE = "obBlockPop",
      LE = "obPhaseParty";
    class ME {
      constructor(EE) {
        this.getOneBlockPos = EE, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(EE) {
        null === this.holdTimeout ? (this.card = EE, qE.n.DI(IE, EE, !0), "task" === EE[0] && EE[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const EE = this.pending;
          this.pending = null, null !== EE && this.receiveCard(EE)
        }), 1e3))) : this.pending = EE
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(EE) {
        qE.n.DI(cE, EE, !0)
      }
      receiveParty(EE) {
        qE.n.DI(LE, EE, !0)
      }
      setPointer(EE) {
        this.pointer = EE
      }
      afterRender(EE) {
        const mE = this.pointer;
        if (null === mE) return;
        const XE = this.getOneBlockPos(),
          uE = null === XE ? null : EE.projectWorldPosToViewport([XE[0] + .5, XE[1] + 1.9, XE[2] + .5]),
          OE = null !== uE && uE.x >= 0 && uE.x <= 100 && uE.y >= 0 && uE.y <= 100;
        (0, CE.h)(mE, !OE), OE && (0, CE.e)(mE, Math.round(100 * uE.x) / 100, Math.round(100 * uE.y) / 100)
      }
    }
    var eE = XE(2778),
      AE = XE(1979),
      PE = XE(1530),
      oE = XE(1412);
    let JE = 1;

    function TE() {
      const [EE, mE] = (0, uE.useState)([]), [XE, OE] = (0, uE.useState)(null);
      return (0, AE.c)(cE, (() => {
        const EE = {
          id: JE++,
          driftRem: 6 * (Math.random() - .5)
        };
        mE((mE => [...mE.slice(-4), EE])), setTimeout((() => {
          mE((mE => mE.filter((mE => mE.id !== EE.id))))
        }), 900)
      })), (0, AE.c)(LE, (EE => {
        OE({
          id: JE++,
          wire: EE
        })
      })), (0, oE.jsxs)(oE.Fragment, {
        children: [(0, oE.jsx)("div", {
          className: "OBBlockPops",
          children: EE.map((EE => (0, oE.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${EE.driftRem}rem`
            },
            children: (0, oE.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, EE.id)))
        }), null !== XE && (0, oE.jsx)(bE, {
          wire: XE.wire,
          onDone: () => {
            OE((EE => (null === EE || void 0 === EE ? void 0 : EE.id) === XE.id ? null : EE))
          }
        }, XE.id)]
      })
    }
    const yE = {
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

    function bE(EE) {
      let {
        wire: mE,
        onDone: XE
      } = EE;
      const {
        t: OE
      } = (0, PE.F)(), [pE, lE, UE, DE] = mE, qE = Object.hasOwn(yE, pE) ? OE(yE[pE]) : pE, CE = (0, uE.useRef)(XE);
      return CE.current = XE, (0, uE.useEffect)((() => {
        const EE = setTimeout((() => {
          CE.current()
        }), 5200);
        return () => {
          clearTimeout(EE)
        }
      }), []), (0, oE.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, oE.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((EE, mE) => (0, oE.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * mE % 100 + "%",
              "--ob-confetti-delay": mE % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (mE % 2 === 0 ? 1 : -1)
            }
          }, mE)))
        }), (0, oE.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": lE
          },
          children: [(0, oE.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: OE("oneblockGame:obPartyUnlocked", {
              phase: qE
            })
          }), UE.length > 0 && (0, oE.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, oE.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: OE("oneblockGame:obPartyNewBlocks")
            }), UE.map((EE => (0, oE.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, oE.jsx)(eE.e, {
                itemName: EE,
                amount: 1
              })
            }, EE)))]
          }), DE && (0, oE.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, oE.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, oE.jsx)(eE.e, {
                itemName: "Chest",
                amount: 1
              })
            }), OE("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var HE = XE(1392),
      hE = XE.n(HE),
      jE = XE(12805);
    const zE = {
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

    function QE(EE) {
      let {
        hud: mE
      } = EE;
      const XE = (0, AE.f)(IE, mE.getCard());
      if ("none" === XE[0] || void 0 === zE[XE[1]]) return null;
      const [, uE, OE, pE, lE, UE, DE, qE, CE, cE] = XE;
      return (0, oE.jsxs)(oE.Fragment, {
        children: [(0, oE.jsx)(SE, {
          task: zE[uE],
          progress: OE,
          goal: pE,
          completed: lE,
          mineFirst: UE,
          pickBlockKey: cE,
          plains: "reach_plains" === uE ? null : {
            blocksMined: DE,
            plainsAt: qE
          },
          touch: CE
        }, uE), "mine_1" === uE && 0 === OE && !lE && (0, oE.jsx)(sE, {
          hud: mE
        })]
      })
    }

    function SE(EE) {
      let {
        task: mE,
        progress: XE,
        goal: OE,
        completed: pE,
        mineFirst: lE,
        pickBlockKey: UE,
        plains: DE,
        touch: qE
      } = EE;
      const {
        t: CE
      } = (0, PE.F)(), [IE, cE] = (0, uE.useState)(null), LE = (0, jE.I)(IE);
      let ME = CE(qE && mE.touchKey ? mE.touchKey : mE.key);
      return null !== UE ? ME = CE("oneblockGame:obPickABlock", {
        key: UE
      }) : lE > 0 && (ME = CE("oneblockGame:obMineFirst", {
        count: lE
      })), (0, oE.jsx)("div", {
        className: hE()("OBQuestCardContainer", {
          Below: LE
        }),
        children: (0, oE.jsxs)("div", {
          ref: cE,
          className: hE()("OBQuestCard", {
            Completed: pE,
            Short: lE > 0 || null !== UE
          }),
          role: "status",
          children: [(0, oE.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, oE.jsx)(eE.e, {
              itemName: mE.icon,
              amount: 1
            }), pE && (0, oE.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, oE.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, oE.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: ME
            }), OE > 1 && (0, oE.jsx)(iE, {
              className: "OBQuestCardTaskBar",
              progress: XE,
              goal: OE
            }), null !== DE && DE.blocksMined < DE.plainsAt && (0, oE.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, oE.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: CE("oneblockGame:obCardPlainsIn", {
                  count: DE.plainsAt - DE.blocksMined
                })
              }), (0, oE.jsx)(iE, {
                className: "OBQuestCardPlainsBar",
                progress: DE.blocksMined,
                goal: DE.plainsAt,
                hideCount: !0
              })]
            })]
          }), pE && (0, oE.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function iE(EE) {
      let {
        className: mE,
        progress: XE,
        goal: uE,
        hideCount: OE = !1
      } = EE;
      const pE = Math.min(XE, uE);
      return (0, oE.jsxs)("div", {
        className: hE()("OBQuestCardBar", mE),
        children: [(0, oE.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": uE,
          "aria-valuenow": pE,
          children: (0, oE.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${uE>0?pE/uE:0})`
            }
          })
        }), !OE && (0, oE.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [pE, "/", uE]
        })]
      })
    }

    function sE(EE) {
      let {
        hud: mE
      } = EE;
      return (0, oE.jsx)("div", {
        ref: EE => {
          mE.setPointer(EE)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, oE.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const RE = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const BE = 6400;

    function fE(EE, mE) {
      const XE = Math.ceil((EE - 3200) / BE);
      if (XE !== Math.ceil((mE - 3200) / BE) || XE <= 0) return null;
      const uE = XE * BE + 6;
      return [uE, 10, uE]
    }
    const KE = function(EE, mE, XE, pE) {
      let lE, {
          localPlayerId: UE
        } = pE,
        qE = [],
        CE = null,
        IE = null;
      const cE = new ME((() => {
        const EE = lE.getPositionView(UE);
        return null === EE ? null : fE(EE[0], EE[2])
      }));
      return {
        onCreate: EE => {
          lE = EE, CE = new DE(lE), IE = (0, OE.P)((0, uE.createElement)(uE.Fragment, null, (0, uE.createElement)(QE, {
            hud: cE
          }), (0, uE.createElement)(TE)))
        },
        onClose: () => {
          var EE, mE;
          null === (EE = IE) || void 0 === EE || EE(), cE.dispose(), null === (mE = CE) || void 0 === mE || mE.dispose(), CE = null
        },
        onReceivedMessageFromServer: (EE, mE) => {
          if ("oneBlockNextBlocks" === EE) qE = mE.blocks.map((EE => lE.blockNameToBlockId(EE)));
          else if ("obQuestCard" === EE) cE.receiveCard(mE);
          else if ("obGhostLedge" === EE) {
            var XE;
            null === (XE = CE) || void 0 === XE || XE.RI(mE)
          } else "obBlockPop" === EE ? cE.receivePop(mE) : "obPhaseParty" === EE && cE.receiveParty(mE)
        },
        onAfterRender: (EE, mE) => {
          var XE;
          null === (XE = CE) || void 0 === XE || XE.afterRender(EE), cE.afterRender(mE)
        },
        KI: () => {
          if (0 === qE.length) return;
          const EE = lE.getPositionView(UE),
            mE = fE(EE[0], EE[2]);
          if (!mE) return;
          const [XE, uE, OE] = mE;
          if (lE.isBlockInLoadedChunk(XE, uE, OE) && 0 === lE.getBlockId(XE, uE, OE)) {
            const EE = qE.shift();
            lE.setBlockId(XE, uE, OE, EE)
          }
        },
        onPlayerAltAction: (EE, mE, XE, uE, OE, pE) => {
          ! function(EE, mE, XE, uE) {
            if (!XE || "Mesh" !== EE.getEntityType(XE)) return !1;
            const OE = RE[EE.getEntityName(XE)];
            !!OE && EE.openShop(mE, uE, OE)
          }(lE, EE, pE, !1)
        }
      }
    }
  },
  64978: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      e: () => DE,
      g: () => lE,
      h: () => qE,
      l: () => CE
    });
    var uE = XE(64986),
      OE = XE(64422);
    const pE = .35,
      lE = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      UE = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      DE = [.95, .2, .15];
    class qE {
      constructor() {
        this.groups = []
      }
      add(EE, mE, XE, OE, pE) {
        let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uE.d;
        for (const uE of this.groups)
          if (cE(uE, OE, pE)) return uE.cells.push(EE, mE, XE), void uE.boxes.push(lE);
        this.groups.push({
          rgb: OE,
          look: pE,
          cells: [EE, mE, XE],
          boxes: [lE]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class CE {
      constructor(EE) {
        this.api = EE, this.shown = []
      }
      show(EE) {
        const mE = [];
        for (const XE of EE) {
          const EE = this.shown.findIndex((EE => {
            let {
              group: mE
            } = EE;
            return cE(mE, XE.rgb, XE.look) && LE(mE, XE)
          })); - 1 === EE ? mE.push(this.build(XE)) : (mE.push(this.shown[EE]), this.shown.splice(EE, 1))
        }
        this.dispose(), this.shown = mE
      }
      dispose() {
        for (const {
            meshes: EE
          }
          of this.shown)
          for (const mE of EE) this.api.disposeGameMesh(mE);
        this.shown = []
      }
      build(EE) {
        const {
          rgb: mE,
          look: XE,
          boxes: uE
        } = EE, lE = [mE[0] + (1 - mE[0]) * pE, mE[1] + (1 - mE[1]) * pE, mE[2] + (1 - mE[2]) * pE], UE = [this.buildMesh(EE.cells, mE, XE.alpha, ((EE, mE, OE, pE) => {
          IE(EE, mE, OE, uE[pE], XE.size, !1)
        })), this.buildMesh(EE.cells, lE, XE.alpha, ((EE, mE, OE, pE) => {
          IE(EE, mE, OE, uE[pE], XE.size, !0)
        }))];
        return XE.crossed && UE.push(this.buildMesh(EE.cells, mE, .9, ((EE, mE, uE) => {
          (0, OE.i)(EE, mE, uE, XE.size + .01, .12)
        }))), {
          group: EE,
          meshes: UE
        }
      }
      buildMesh(EE, mE, XE, uE) {
        const OE = [EE[0], EE[1], EE[2]],
          pE = [],
          lE = [];
        for (let UE = 0; UE < EE.length; UE += 3) uE(pE, lE, [EE[UE] - OE[0] + .5, EE[UE + 1] - OE[1] + .5, EE[UE + 2] - OE[2] + .5], UE / 3);
        return this.api.createGameMesh({
          positions: pE,
          indices: lE
        }, {
          rgb: [mE[0], mE[1], mE[2]],
          alpha: XE
        }, OE)
      }
    }

    function IE(EE, mE, XE, uE, pE, lE) {
      for (let UE = 0; UE < uE.length; UE += 6) {
        const DE = [0, 0, 0],
          qE = [0, 0, 0];
        for (let EE = 0; EE < 3; EE++) DE[EE] = XE[EE] + ((uE[UE + EE] + uE[UE + EE + 3]) / 2 - .5) * pE, qE[EE] = (uE[UE + EE + 3] - uE[UE + EE]) * pE;
        (0, OE.d)(EE, mE, DE, qE, lE)
      }
    }

    function cE(EE, mE, XE) {
      return EE.rgb[0] === mE[0] && EE.rgb[1] === mE[1] && EE.rgb[2] === mE[2] && EE.look === XE
    }

    function LE(EE, mE) {
      if (EE.cells.length !== mE.cells.length) return !1;
      for (let XE = 0; XE < EE.cells.length; XE++)
        if (EE.cells[XE] !== mE.cells[XE]) return !1;
      return EE.boxes.every(((EE, XE) => EE === mE.boxes[XE]))
    }
  },
  64599: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE
    });
    const uE = new WeakMap;

    function OE(EE) {
      let mE = uE.get(EE);
      return mE || (mE = {
        hidden: EE.hidden,
        x: NaN,
        y: NaN
      }, uE.set(EE, mE)), mE
    }

    function pE(EE, mE) {
      const XE = OE(EE);
      XE.hidden !== mE && (XE.hidden = mE, EE.hidden = mE)
    }

    function lE(EE, mE, XE) {
      const uE = OE(EE);
      uE.x === mE && uE.y === XE || (uE.x = mE, uE.y = XE, EE.style.translate = `${mE}vw ${XE}vh`)
    }
  },
  64986: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      e: () => IE
    });
    var uE = XE(9704),
      OE = XE(9729),
      pE = XE(9741);
    const lE = [0, 0, 0, 1, 1, 1],
      UE = (0, OE.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      DE = (0, OE.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      qE = (0, OE.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      CE = [0, 1, 2, 3].map((EE => (0, OE.e)((0, OE.o)([
        [3, 2, 0, 5, 7, 3]
      ], EE))));

    function IE(EE) {
      const {
        RY: mE,
        model: XE,
        blockModel: OE,
        meta: IE
      } = uE.f[EE];
      return void 0 !== mE ? mE : "CentreCross" === XE ? UE : null !== OE && void 0 !== OE && OE.startsWith("torch") ? IE.halfblockPlacement === pE.e.side ? CE[IE.rot - 1] : IE.halfblockPlacement === pE.e.top ? qE : DE : lE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);