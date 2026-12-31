export const id = 103;
export const ids = [103];
export const modules = {
  10713: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => EU,
      h: () => cU,
      l: () => AU,
      n: () => vU,
      q: () => dU,
      r: () => hU,
      s: () => sU
    });
    const EU = ["nx", "px", "ny", "py", "nz", "pz"],
      cU = 56 == aU.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      XU = 63;

    function dU(UU) {
      return 1 ^ UU
    }

    function HU(UU) {
      return `${UU}|meta|single`
    }

    function sU(UU, pU) {
      return !0 === pU[UU].connectedTexture && HU(UU) in pU
    }

    function hU(UU, pU) {
      if (pU === XU) return UU;
      if (0 === pU) return HU(UU);
      return `${UU}|meta|conn|${EU.filter(((UU,aU)=>pU>>aU&1)).join("_")}`
    }

    function DU(UU) {
      const pU = {
        ...UU
      };
      return delete pU.connectedTexture, pU
    }

    function vU(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(UU)) pU[HU(aU)] = DU(EU);
      return pU
    }

    function AU(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(UU))
        for (let UU = 1; UU < XU; UU++) pU[hU(aU, UU)] = DU(EU);
      return pU
    }
  },
  10720: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => qU,
      A: () => tU,
      E: () => jU,
      H: () => nU,
      I: () => MU,
      M: () => fU,
      Q: () => VU,
      T: () => RU,
      U: () => WU,
      W: () => TU,
      Y: () => xU,
      Z: () => rU,
      _: () => bU,
      b: () => hU,
      db: () => lU,
      e: () => XU,
      eb: () => HU,
      f: () => dU,
      gb: () => zU,
      i: () => vU,
      l: () => sU,
      p: () => DU,
      s: () => NU,
      v: () => QU,
      x: () => iU
    });
    var EU = aU(153),
      cU = aU(10713);
    const XU = 1,
      dU = 2;

    function HU(UU) {
      return UU === XU ? dU : XU
    }
    const sU = 3,
      hU = 51,
      DU = 12,
      vU = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function AU(UU) {
      return UU === dU ? 3 : 48
    }

    function nU(UU, pU) {
      return UU === sU ? pU & hU : AU(UU)
    }

    function MU(UU) {
      const pU = 3 === (3 & UU);
      return pU === (48 === (48 & UU)) ? void 0 : pU ? dU : XU
    }

    function KU(UU, pU) {
      const aU = 1 === pU || 16 === pU;
      return UU === XU ? aU ? 32 : 16 : aU ? 1 : 2
    }

    function VU(UU) {
      return 1 === (3 & UU) === (16 === (48 & UU)) ? dU : XU
    }

    function bU(UU) {
      const pU = 3 & UU,
        aU = 48 & UU;
      return (1 === pU || 2 === pU) && (16 === aU || 32 === aU)
    }
    const CU = vU.filter(bU);

    function rU(UU, pU) {
      return bU(UU) && pU !== VU(UU)
    }

    function TU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const cU = pU & hU,
        HU = bU(aU),
        DU = UU => ({
          kind: UU,
          arms: AU(UU)
        }),
        vU = pU => bU(pU) ? {
          kind: sU,
          arms: pU,
          sheet: null !== UU && void 0 !== UU ? UU : VU(pU)
        } : {
          kind: sU,
          arms: pU
        };
      if (0 === cU) return DU(null !== UU && void 0 !== UU ? UU : dU);
      if (HU && 0 === (cU & ~aU) && 0 === (aU & ~cU & EU)) return vU(aU);
      if (0 !== (3 & cU) && 0 !== (48 & cU)) return vU(cU);
      const nU = 0 === (48 & cU) ? dU : XU;
      return HU || void 0 === UU || UU === nU || cU === AU(nU) || 0 !== (KU(UU, cU) & EU) ? DU(nU) : vU(KU(UU, cU) | cU)
    }

    function fU(UU) {
      return UU === dU ? 15 : UU === XU ? 60 : 12
    }

    function WU(UU) {
      return `${UU} Pane`
    }

    function qU(UU) {
      return /^Patterned .+ Glass$/.test(UU)
    }

    function lU(UU) {
      return /^Patterned .+ Glass Pane(\||$)/.test(UU)
    }

    function RU(UU) {
      const pU = UU === dU ? 0 : 2;
      return Array.from({
        length: 16
      }, ((UU, aU) => aU << pU))
    }

    function FU(UU) {
      const pU = cU.d.filter(((pU, aU) => UU >> aU & 1));
      return 0 === pU.length ? "none" : pU.join("_")
    }

    function PU(UU) {
      return UU === dU ? "z" : "x"
    }

    function IU(UU, pU, aU) {
      const EU = `${UU}|meta|arms|${FU(pU)}`;
      return void 0 !== aU && rU(pU, aU) ? `${EU}|${PU(aU)}` : EU
    }

    function ZU(UU) {
      return 0 === (-64 & UU) && vU.includes(UU & hU)
    }

    function xU(UU, pU, aU, EU) {
      if (pU === sU) {
        if (!ZU(aU)) throw new Error(`Glass pane joins ${aU} are no corner`);
        return IU(UU, aU, EU)
      }
      const cU = fU(pU);
      if (0 !== (aU & ~cU)) throw new Error(`Glass pane joins ${aU} leave its plane`);
      return pU === dU && aU === cU ? UU : `${UU}|meta|${PU(pU)}|${FU(aU)}`
    }

    function zU(UU, pU) {
      return pU === dU ? UU : `${UU}|meta|x`
    }
    const BU = {
      [dU]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [XU]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function uU(UU) {
      const pU = (UU, pU) => [UU ? 0 : 7 / 16, pU ? 1 : 9 / 16],
        [aU, EU] = pU(0 !== (1 & UU), 0 !== (2 & UU)),
        [cU, XU] = pU(0 !== (16 & UU), 0 !== (32 & UU));
      return [aU, 0, 7 / 16, EU, 1, 9 / 16, 7 / 16, 0, cU, 9 / 16, 1, XU]
    }
    const YU = new Map(vU.map((UU => [UU, uU(UU)]))),
      NU = [0, 4, 8, 12];

    function LU(UU) {
      if ("string" !== typeof UU.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${UU.textureInfo}_pane`
    }
    const GU = new WeakMap;

    function SU(UU, pU) {
      const aU = GU.get(pU);
      if (void 0 !== aU) return aU;
      const cU = {
        displayName: {
          translationKey: `item:${(0,EU.Ed)(UU)}`
        },
        ttb: pU.ttb,
        textureInfo: pU.textureInfo,
        itemTexture: LU(pU),
        transTex: !0,
        harvestType: pU.harvestType,
        soundType: pU.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return GU.set(pU, cU), cU
    }

    function iU(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(UU)) {
        const UU = WU(aU),
          cU = SU(UU, EU);
        pU[UU] = {
          ...cU,
          lN: BU[dU]
        };
        for (const aU of [dU, XU])
          for (const EU of RU(aU)) {
            const XU = xU(UU, aU, EU);
            XU !== UU && (pU[XU] = {
              ...cU,
              lN: BU[aU]
            })
          }
      }
      return pU
    }

    function jU(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(UU)) {
        const UU = WU(aU),
          cU = SU(UU, EU);
        pU[UU] = {
          ...cU,
          lN: BU[dU]
        }, pU[zU(UU, XU)] = {
          ...cU,
          lN: BU[XU]
        }
      }
      return pU
    }

    function eU(UU, pU, aU) {
      const EU = {};
      for (const [cU, XU] of Object.entries(UU)) {
        const UU = WU(cU),
          dU = SU(UU, XU);
        for (const XU of pU)
          for (const pU of qU(cU) ? [0] : NU) {
            EU[xU(UU, sU, XU | pU, null === aU || void 0 === aU ? void 0 : aU(XU))] = {
              ...dU,
              lN: YU.get(XU)
            }
          }
      }
      return EU
    }

    function QU(UU, pU) {
      return {
        ...eU(UU, vU),
        ...eU(pU, vU)
      }
    }

    function tU(UU, pU) {
      const aU = UU => HU(VU(UU));
      return {
        ...eU(UU, CU, aU),
        ...eU(pU, CU, aU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);