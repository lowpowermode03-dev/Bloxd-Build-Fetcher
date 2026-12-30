export const id = 230;
export const ids = [230];
export const modules = {
  42830: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      g: () => PK,
      j: () => sK,
      k: () => YK,
      o: () => vK,
      q: () => uK,
      r: () => cK
    });
    var pK = iK(39786),
      aK = iK(5036),
      AK = iK(5038),
      XK = iK(13716),
      VK = iK(1966),
      rK = iK(7344),
      QK = iK(59),
      WK = iK(78),
      UK = iK(1368);

    function vK() {
      var KK;
      return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
        children: null === (KK = (0, aK.z)()) || void 0 === KK ? void 0 : KK.content
      })
    }

    function sK(KK) {
      var wK;
      let {
        show: iK
      } = KK;
      (0, VK.i)(aK.f, (0, aK.z)());
      const rK = null === (wK = (0, aK.z)()) || void 0 === wK ? void 0 : wK.menu;
      return (0, QK.useEffect)((() => {
        var KK;
        iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
      }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
        showing: iK,
        globallyUniqueKey: "clientGameMenu",
        children: null === rK || void 0 === rK ? void 0 : rK.content
      })
    }
    const jK = new Map;

    function tK(KK) {
      let wK = jK.get(KK);
      return wK || (wK = new rK.b, jK.set(KK, wK)), wK
    }

    function RK(KK) {
      let {
        placement: wK = "bottom"
      } = KK;
      const iK = (0, QK.useRef)(null);
      return (0, QK.useLayoutEffect)((() => tK(wK).claim(iK.current)), [wK]), (0, UK.jsx)("div", {
        ref: iK,
        id: `clientGameHud-${wK}`,
        style: {
          display: "contents"
        }
      })
    }

    function cK(KK) {
      return (0, rK.e)(tK(KK))
    }

    function PK(KK) {
      let {
        children: wK,
        placement: iK = "bottom"
      } = KK;
      const pK = cK(iK);
      return pK ? (0, WK.createPortal)(wK, pK) : null
    }
    const uK = new rK.b;

    function YK() {
      const KK = (0, rK.e)(uK);
      return (0, UK.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === KK ? void 0 : {
          "--top-hud-floor": `${KK}px`
        },
        children: (0, UK.jsx)(RK, {
          placement: "topCentre"
        })
      })
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  66034: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => XK,
      g: () => VK,
      h: () => QK,
      l: () => UK,
      m: () => vK,
      p: () => WK
    });
    const pK = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aK = [0, 1, 2, 0, 2, 3],
      AK = [4, 5];

    function XK(KK, wK, iK, pK, aK) {
      for (let XK = 0; XK < 6; XK++) AK.includes(XK) === aK && sK(KK, wK, iK, pK, XK)
    }

    function VK(KK, wK, iK, pK) {
      for (let aK = 0; aK < 6; aK++) sK(KK, wK, iK, pK, aK)
    }

    function rK(KK, wK, iK, pK, aK) {
      for (let AK = 0; AK < 3; AK++) {
        const [XK, rK] = [(AK + 1) % 3, (AK + 2) % 3];
        for (const QK of [-1, 1])
          for (const WK of [-1, 1]) {
            const UK = [iK[0], iK[1], iK[2]];
            UK[XK] += QK * pK[XK] / 2, UK[rK] += WK * pK[rK] / 2;
            const vK = [aK, aK, aK];
            vK[AK] = pK[AK] + aK, VK(KK, wK, UK, vK)
          }
      }
    }

    function QK(KK, wK, iK, AK, XK) {
      for (let VK = 0; VK < 6; VK++)
        for (const rK of [0, 1]) {
          const [QK, WK, UK] = [rK + 2, rK + 1, (rK + 3) % 4], vK = KK.length / 3;
          for (const [wK, aK] of [
              [rK, WK],
              [QK, WK],
              [QK, UK],
              [rK, UK]
            ])
            for (let rK = 0; rK < 3; rK++) {
              const QK = pK[3 * (4 * VK + wK) + rK],
                WK = pK[3 * (4 * VK + aK) + rK];
              KK.push((QK + (WK - QK) * XK) * AK / 2 + iK[rK])
            }
          for (const KK of aK) wK.push(vK + KK)
        }
    }

    function WK(KK, wK, iK) {
      const pK = [wK[0] - KK[0], wK[1] - KK[1], wK[2] - KK[2]],
        aK = [(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2],
        AK = [];
      for (let XK = 0; XK < 3; XK++) {
        const VK = (XK + 1) % 3,
          rK = (XK + 2) % 3;
        for (const QK of [KK[VK], wK[VK]])
          for (const WK of [KK[rK], wK[rK]]) {
            const KK = [0, 0, 0],
              wK = [iK, iK, iK];
            KK[XK] = aK[XK], wK[XK] = pK[XK] + iK, KK[VK] = QK, KK[rK] = WK, AK.push([KK, wK])
          }
      }
      return AK
    }

    function UK(KK, wK, iK) {
      const pK = wK[0][0],
        aK = [],
        AK = [];
      for (const [XK, rK] of wK) VK(aK, AK, [XK[0] - pK[0], XK[1] - pK[1], XK[2] - pK[2]], rK);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function vK(KK, wK, iK, pK) {
      const aK = [],
        AK = [];
      for (const [XK, rK, QK, WK, UK, vK] of wK) VK(aK, AK, [WK + .5, UK + .5, vK + .5], [XK, rK, QK]);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function sK(KK, wK, iK, AK, XK) {
      let [VK, rK, QK] = iK, [WK, UK, vK] = AK;
      const sK = KK.length / 3;
      for (let aK = 4 * XK; aK < 4 * XK + 4; aK++) KK.push(pK[3 * aK] * WK / 2 + VK, pK[3 * aK + 1] * UK / 2 + rK, pK[3 * aK + 2] * vK / 2 + QK);
      for (const pK of aK) wK.push(sK + pK)
    }
  },
  66218: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(66215);
    const aK = 5,
      AK = [0, 0, 0],
      XK = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function VK(KK, wK, iK, VK, rK, QK) {
      let [WK, UK, vK] = VK;
      const sK = (WK + .5 - iK[0]) ** 2 + (UK - iK[1]) ** 2 + (vK + .5 - iK[2]) ** 2;
      let jK = null;
      sK <= QK ** 2 && (AK[0] = WK + .5, AK[1] = UK + rK, AK[2] = vK + .5, jK = wK.projectWorldPosToViewport(AK));
      const tK = null !== jK && jK.x > -aK && jK.x < 100 + aK && jK.y > -aK && jK.y < 100 + aK;
      return (0, pK.f)(KK, !tK), tK ? (XK.x = jK.x, XK.y = jK.y, XK.distSq = sK, XK) : null
    }
  },
  66215: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => AK
    });
    const pK = new WeakMap;

    function aK(KK) {
      let wK = pK.get(KK);
      return wK || (wK = {
        hidden: KK.hidden,
        x: NaN,
        y: NaN
      }, pK.set(KK, wK)), wK
    }

    function AK(KK, wK) {
      const iK = aK(KK);
      iK.hidden !== wK && (iK.hidden = wK, KK.hidden = wK)
    }

    function XK(KK, wK, iK) {
      const pK = aK(KK);
      pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
    }
  },
  66212: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => IK,
      E: () => qK,
      I: () => YK,
      L: () => vK,
      M: () => tK,
      Q: () => cK,
      U: () => aK,
      e: () => WK,
      i: () => rK,
      m: () => uK,
      p: () => QK,
      q: () => VK,
      s: () => XK,
      u: () => AK,
      x: () => sK,
      y: () => gK
    });
    var pK = iK(10689);

    function aK(KK) {
      return Math.floor(KK).toLocaleString("en-US")
    }
    const AK = 2e3,
      XK = .005,
      VK = .001,
      rK = 2,
      QK = "Fluid Tank",
      WK = "Coolant Mixer",
      UK = 144;

    function vK(KK) {
      const wK = KK.split("|")[0];
      return (0, pK.k)(wK) ? wK === pK.c ? "cryo" : "water" : null
    }
    const sK = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      jK = 63;

    function tK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iK = wK ? function(KK, wK, iK) {
        const pK = sK.findIndex((pK => {
          let [aK, AK, XK] = pK;
          return aK === KK && AK === wK && XK === iK
        }));
        return pK < 0 ? 0 : 1 << pK
      }(wK[0], wK[1], wK[2]) : 0;
      return "maker" === KK ? {
        kind: KK,
        faces: iK
      } : "user" === KK ? {
        kind: KK,
        faces: jK & ~iK
      } : {
        kind: KK,
        faces: jK
      }
    }

    function RK(KK) {
      return "pipe" === KK || "tank" === KK || "maker" === KK
    }

    function cK(KK, wK, iK) {
      return 0 !== (KK.faces & 1 << iK) && 0 !== (wK.faces & 1 << (1 ^ iK)) && (RK(KK.kind) || RK(wK.kind))
    }
    const PK = (KK, wK, iK, pK) => ({
        input: KK,
        inputAmount: pK,
        output: wK,
        outputAmount: iK
      }),
      uK = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [PK("Uranium Grit", "Uranium Pellet", 1, 12), PK("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [PK("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: UK,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function YK(KK, wK) {
      return 1e3 * (null !== wK && void 0 !== wK ? wK : 0) / KK.opMs
    }

    function qK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iK = YK(uK["Coolant Mixer"], UK) * wK;
      return KK <= 0 ? 0 : Math.ceil(KK / iK - 1e-9)
    }
    const gK = "baf2Water",
      IK = "baf2WaterRequest"
  },
  66235: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => HK,
      d: () => YK,
      h: () => uK
    });
    var pK = iK(10591),
      aK = iK(10618),
      AK = iK(10689),
      XK = iK(66212),
      VK = iK(10678);
    const rK = (0, XK.M)("pipe"),
      QK = (0, XK.M)("tank"),
      WK = (0, XK.M)("port"),
      UK = "Reactor Port";

    function vK(KK, wK, iK) {
      const pK = new Set([AK.e, AK.c, UK, ...wK, ...iK, ...KK ? [XK.p] : []]);
      return {
        makers: new Set(wK),
        roots: pK
      }
    }
    const sK = {
        water: vK(!0, ["Condenser"], ["Centrifuge", "Synthesizer", XK.e]),
        cryo: vK(!1, [XK.e], [])
      },
      jK = new Set([...sK.water.roots, ...sK.cryo.roots]),
      tK = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      RK = aK.i.map((KK => tK[KK])),
      cK = RK.map((KK => {
        let [wK, iK, pK] = KK;
        return XK.x.findIndex((KK => {
          let [aK, AK, XK] = KK;
          return aK === wK && AK === iK && XK === pK
        }))
      }));

    function PK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const iK = pK.k[KK],
        aK = null === iK || void 0 === iK ? void 0 : iK.meta.rootName,
        vK = sK[wK];
      if (!aK || !vK.roots.has(aK)) return null;
      if ((0, AK.k)(aK)) return (0, XK.L)(iK.name) === wK ? rK : null;
      if (aK === XK.p) return QK;
      if (aK === UK) return iK.name.endsWith("|Water") ? WK : null;
      const [jK, tK] = VK.d[(iK.meta.rot || 1) - 1];
      return (0, XK.M)(vK.makers.has(aK) ? "maker" : "user", [-jK, 0, -tK])
    }

    function uK(KK, wK, iK, aK) {
      let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: VK
      } = sK[AK];
      return RK.some(((QK, WK) => {
        var UK, vK;
        let [sK, jK, tK] = QK;
        const RK = KK(wK + sK, iK + jK, aK + tK),
          uK = PK(RK, AK);
        return null !== uK && VK.has(null !== (UK = null === (vK = pK.k[RK]) || void 0 === vK ? void 0 : vK.meta.rootName) && void 0 !== UK ? UK : "") && !(0, XK.Q)(rK, uK, cK[WK])
      }))
    }

    function YK(KK) {
      const wK = pK.k[KK];
      return wK ? (0, XK.L)(wK.name) : null
    }
    let qK = null;

    function gK(KK) {
      if (!qK) {
        qK = new Map;
        for (const KK of ["water", "cryo"])
          for (let wK = 0; wK < 64; wK++)
            for (const iK of [!1, !0]) qK.set((0, AK.m)(KK, wK, iK), {
              hv: KK,
              mask: wK,
              full: iK
            })
      }
      return qK.get(KK)
    }
    const IK = new Map(Array.from({
      length: AK.g + 1
    }, ((KK, wK) => [(0, AK.o)(wK), wK])));

    function LK(KK, wK, iK, aK, AK, XK) {
      return RK.some(((VK, rK) => {
        var QK, WK, UK;
        let [vK, sK, jK] = VK;
        if (0 === (XK >> rK & 1)) return !1;
        const tK = null !== (QK = null === (WK = pK.k[KK(wK + vK, iK + sK, aK + jK)]) || void 0 === WK ? void 0 : WK.name) && void 0 !== QK ? QK : "",
          RK = gK(tK);
        return RK ? RK.hv === AK && RK.full : (null !== (UK = function(KK) {
          var wK;
          return null !== (wK = IK.get(KK)) && void 0 !== wK ? wK : null
        }(tK)) && void 0 !== UK ? UK : 0) > 0
      }))
    }
    class HK {
      constructor() {
        this.reshapeOffsets = RK
      }
      handles(KK) {
        return null !== YK(KK)
      }
      affects(KK) {
        var wK, iK;
        return jK.has(null !== (wK = null === (iK = pK.k[KK]) || void 0 === iK ? void 0 : iK.meta.rootName) && void 0 !== wK ? wK : "")
      }
      placedBy(KK) {
        var wK;
        return (null === (wK = pK.k[KK]) || void 0 === wK ? void 0 : wK.meta.rootName) === AK.c ? AK.e : null
      }
      shape(KK, wK, iK, aK, VK, QK) {
        var WK, UK, vK;
        const sK = null !== (WK = null === (UK = pK.k[VK]) || void 0 === UK ? void 0 : UK.name) && void 0 !== WK ? WK : "",
          jK = QK || sK !== AK.e ? null !== (vK = (0, XK.L)(sK)) && void 0 !== vK ? vK : "water" : function(KK, wK, iK, pK) {
            return RK.some(((aK, AK) => {
              let [VK, QK, WK] = aK;
              const UK = PK(KK(wK + VK, iK + QK, pK + WK), "cryo");
              return null !== UK && "port" !== UK.kind && (0, XK.Q)(rK, UK, cK[AK])
            })) ? "cryo" : "water"
          }(KK, wK, iK, aK),
          tK = function(KK, wK, iK, pK) {
            let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              AK = 0;
            return RK.forEach(((VK, QK) => {
              let [WK, UK, vK] = VK;
              const sK = PK(KK(wK + WK, iK + UK, pK + vK), aK);
              sK && (0, XK.Q)(rK, sK, cK[QK]) && (AK |= 1 << QK)
            })), AK
          }(KK, wK, iK, aK, jK),
          uK = QK ? function(KK) {
            var wK;
            return !0 === (null === (wK = gK(KK)) || void 0 === wK ? void 0 : wK.full)
          }(sK) : LK(KK, wK, iK, aK, jK, tK);
        return (0, pK.n)((0, AK.m)(jK, tK, uK))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);