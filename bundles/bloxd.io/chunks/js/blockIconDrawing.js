export const id = 1;
export const ids = [1];
export const modules = {
  45477: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      drawBlockIcon: () => FU,
      drawBlockIconUrl: () => PU,
      getDrawnBlockIcon: () => RU,
      resetBlockIconDrawingForTests: () => WU
    });
    var EU = aU(45483);
    const cU = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      XU = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      dU = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      HU = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: {
          corner: 1 / 8
        }
      },
      sU = {
        ...HU,
        frameEdges: {
          corner: 0
        }
      },
      hU = 1 / 32;

    function DU(UU) {
      switch (UU) {
        case "CubeBlock":
          return cU;
        case "SlabBlock":
          return XU;
        case "StairsBlock":
          return dU;
        case "PaneBlock":
          return HU;
        case "PatternedPaneBlock":
          return sU
      }
    }

    function vU(UU, pU, aU, cU) {
      var XU, dU;
      const HU = (0, EU.j)(aU, cU),
        sU = HU * EU.e.across,
        DU = HU * EU.e.down,
        vU = HU * EU.e.up,
        AU = Math.max(...pU.boxes.map((UU => UU[4]))),
        nU = aU / 2,
        KU = DU + (aU - DU - DU - AU * vU) / 2,
        VU = (UU, pU, aU) => ({
          x: nU + (UU - aU) * sU,
          y: KU - DU + (UU + aU) * DU + (AU - pU) * vU
        }),
        bU = function(UU, aU, EU, cU, XU, dU) {
          let HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            u: 0,
            v: 0
          };
          return {
            origin: UU,
            across: {
              x: aU.x - UU.x,
              y: aU.y - UU.y
            },
            down: {
              x: EU.x - UU.x,
              y: EU.y - UU.y
            },
            texture: cU,
            rect: pU.cropFaces ? XU : [0, 0, 1, 1],
            shade: dU,
            corners: HU
          }
        },
        CU = new Uint8ClampedArray(aU * aU * 4),
        rU = new Uint8Array(aU * aU),
        TU = EU.g,
        fU = null !== (XU = null === (dU = pU.frameEdges) || void 0 === dU ? void 0 : dU.corner) && void 0 !== XU ? XU : 0;
      for (const [EU, WU, qU, lU, RU, FU] of pU.boxes) {
        const cU = bU(VU(lU, RU, FU), VU(lU, RU, qU), VU(lU, WU, FU), UU.right, pU.frameEdges ? [0, 1 - RU, hU, 1 - WU] : [1 - FU, 1 - RU, 1 - qU, 1 - WU], TU.right, {
            u: 0,
            v: fU
          }),
          XU = bU(VU(EU, RU, FU), VU(lU, RU, FU), VU(EU, WU, FU), UU.left, [EU, 1 - RU, lU, 1 - WU], TU.left),
          dU = bU(VU(EU, RU, qU), VU(lU, RU, qU), VU(EU, RU, FU), UU.top, pU.frameEdges ? [EU, 1 - hU, lU, 1] : [EU, qU, lU, FU], TU.top, {
            u: fU,
            v: 0
          });
        for (const UU of [cU, XU, dU]) MU(CU, rU, aU, UU)
      }
      return (0, EU.m)(CU, aU, cU, (UU => 1 === rU[UU])), CU
    }
    const AU = 1e-6;

    function nU(UU, pU, aU) {
      const EU = (Math.min(pU - 1, Math.floor(UU * pU)) + .5) / pU;
      return Math.floor((EU < aU ? EU + aU : EU > 1 - aU ? EU - aU : EU) * pU)
    }

    function MU(UU, pU, aU, EU) {
      let {
        origin: cU,
        across: XU,
        down: dU,
        texture: HU,
        rect: [sU, hU, DU, vU],
        shade: MU,
        corners: KU
      } = EU;
      const VU = XU.x * dU.y - XU.y * dU.x;
      if (Math.abs(VU) < 1e-9) return;
      const bU = [cU.x, cU.x + XU.x, cU.x + dU.x, cU.x + XU.x + dU.x],
        CU = [cU.y, cU.y + XU.y, cU.y + dU.y, cU.y + XU.y + dU.y],
        rU = Math.max(0, Math.floor(Math.min(...bU))),
        TU = Math.min(aU - 1, Math.ceil(Math.max(...bU))),
        fU = Math.max(0, Math.floor(Math.min(...CU))),
        WU = Math.min(aU - 1, Math.ceil(Math.max(...CU)));
      for (let qU = fU; qU <= WU; qU++)
        for (let EU = rU; EU <= TU; EU++) {
          const bU = EU + .5 - cU.x,
            CU = qU + .5 - cU.y,
            rU = (bU * dU.y - CU * dU.x) / VU,
            TU = (XU.x * CU - XU.y * bU) / VU;
          if (rU < -AU || rU > 1 + AU || TU < -AU || TU > 1 + AU) continue;
          const fU = qU * aU + EU;
          pU[fU] = 1;
          const WU = sU + Math.min(Math.max(rU, 0), 1) * (DU - sU),
            lU = hU + Math.min(Math.max(TU, 0), 1) * (vU - hU),
            RU = nU(WU, HU.width, KU.u),
            FU = 4 * (nU(lU, HU.height, KU.v) * HU.width + RU),
            PU = HU.pixels[FU + 3] / 255;
          if (0 === PU) continue;
          const IU = 4 * fU,
            ZU = UU[IU + 3] / 255 * (1 - PU),
            xU = PU + ZU;
          for (let pU = 0; pU < 3; pU++) UU[IU + pU] = (HU.pixels[FU + pU] * MU * PU + UU[IU + pU] * ZU) / xU;
          UU[IU + 3] = 255 * xU
        }
    }
    var KU = aU(45237),
      VU = aU(45215),
      bU = aU(45239);
    const CU = new Map,
      rU = new Map,
      TU = new Map,
      fU = new Map;

    function WU() {
      CU.clear(), rU.clear(), TU.clear(), fU.clear()
    }

    function qU(UU, pU, aU) {
      return `${pU}|${aU}|${UU}`
    }

    function lU(UU, pU, aU) {
      let EU = UU.get(pU);
      return void 0 === EU && (EU = aU().catch((aU => {
        throw UU.delete(pU), aU
      })), UU.set(pU, EU)), EU
    }

    function RU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return rU.get(qU(UU, pU, aU))
    }

    function FU(UU, pU, aU, EU) {
      const cU = qU(UU, pU, aU);
      return lU(CU, cU, (async () => {
        const XU = await IU(EU(UU), pU, aU);
        return rU.set(cU, XU), XU
      }))
    }

    function PU(UU, pU, aU, EU) {
      return lU(TU, qU(UU, pU, aU), (async () => {
        const cU = EU(UU),
          XU = await (0, VU.b)(cU, pU, aU);
        if (null !== XU) return XU;
        const dU = await IU(cU, pU, aU);
        return (0, bU.q)("encodeMs", (() => dU.toDataURL()))
      }))
    }
    async function IU(UU, pU, aU) {
      let {
        top: EU,
        left: cU,
        right: XU,
        itemType: dU
      } = UU;
      const [HU, sU, hU] = await Promise.all([ZU(EU), ZU(cU), ZU(XU)]);
      return (0, bU.m)(!1), (0, bU.q)("rasterMs", (() => {
        const UU = vU({
            top: HU,
            left: sU,
            right: hU
          }, DU(dU), pU, aU),
          EU = document.createElement("canvas");
        EU.width = pU, EU.height = pU;
        const cU = EU.getContext("2d", {
          willReadFrequently: !0
        });
        if (!cU) throw new Error("Failed to get 2D context");
        return cU.putImageData(new ImageData(UU, pU, pU), 0, 0), EU
      }))
    }

    function ZU(UU) {
      return lU(fU, (0, KU.e)(UU), (async () => {
        if ("string" === typeof UU) return xU(UU);
        const {
          sheetUrl: pU,
          top: aU,
          size: EU,
          fileUrl: cU
        } = UU;
        try {
          return zU(await (0, VU.s)(pU), aU, EU, EU)
        } catch {
          return xU(cU)
        }
      }))
    }
    async function xU(UU) {
      const pU = await (0, VU.q)(UU);
      return zU(pU, 0, pU.width, pU.height)
    }

    function zU(UU, pU, aU, EU) {
      return (0, bU.q)("textureMs", (() => {
        const cU = document.createElement("canvas");
        cU.width = aU, cU.height = EU;
        const XU = cU.getContext("2d", {
          willReadFrequently: !0
        });
        if (!XU) throw new Error("Failed to get 2D context");
        return XU.drawImage(UU, 0, pU, aU, EU, 0, 0, aU, EU), {
          width: aU,
          height: EU,
          pixels: XU.getImageData(0, 0, aU, EU).data
        }
      }))
    }
  },
  45237: (UU, pU, aU) => {
    function EU(UU) {
      return "string" === typeof UU ? UU : UU.key
    }
    aU.d(pU, {
      d: () => cU,
      e: () => EU
    });
    class cU {
      constructor(UU, pU) {
        this.layout = pU, this.layers = new Map;
        const aU = UU.split("\n"),
          EU = pU.imagesPerAtlas.reduce(((UU, pU) => UU + pU), 0);
        aU.length === EU && pU.blockAtlasUrls.length === pU.imagesPerAtlas.length ? aU.forEach(((UU, pU) => {
          this.layers.set(UU, pU)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aU.length} texture names for the built atlas's ${EU} layers`)
      }
      cell(UU, pU) {
        const aU = this.layers.get(UU);
        if (void 0 === aU) return null;
        const {
          blockAtlasUrls: EU,
          imagesPerAtlas: cU,
          blockAtlasWidth: XU
        } = this.layout;
        let dU = 0,
          HU = aU;
        for (; HU >= cU[dU];) HU -= cU[dU], dU++;
        return {
          key: `atlas:${aU}`,
          sheetUrl: EU[dU],
          top: HU * XU,
          size: XU,
          fileUrl: pU
        }
      }
    }
  },
  45483: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => hU,
      j: () => dU,
      m: () => MU,
      o: () => DU
    });
    const EU = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      cU = .6,
      XU = {
        width: 2 * EU.across,
        height: 2 * EU.down + EU.up
      };

    function dU(UU, pU) {
      const aU = pU > 0 ? pU + 1 : 0,
        dU = UU * cU - pU / EU.across;
      return Math.max(0, Math.min(dU, (UU - 2 * aU) / XU.height))
    }

    function HU(UU, pU) {
      const aU = dU(UU, pU),
        EU = XU.width * aU,
        cU = XU.height * aU;
      return {
        left: (UU - EU) / 2,
        top: (UU - cU) / 2,
        width: EU,
        height: cU
      }
    }
    const sU = [15, 15, 15],
      hU = {
        top: 1,
        left: .85,
        right: .7
      };

    function DU(UU, pU, aU, EU) {
      const {
        vertices: cU,
        uvs: XU,
        indices: dU,
        shades: sU
      } = UU, hU = HU(aU, EU), DU = new Float32Array(cU.length);
      for (let HU = 0; HU < cU.length; HU += 3) DU[HU] = hU.left + cU[HU] * hU.width, DU[HU + 1] = hU.top + cU[HU + 1] * hU.height, DU[HU + 2] = cU[HU + 2];
      const vU = new Float32Array(aU * aU).fill(-1 / 0),
        AU = new Uint8ClampedArray(aU * aU * 4),
        nU = 255 * UU.alphaCutoff;
      for (let HU = 0; HU < dU.length; HU += 3) {
        const [UU, EU, cU] = [dU[HU], dU[HU + 1], dU[HU + 2]], [hU, MU, KU] = [3 * UU, 3 * EU, 3 * cU], [VU, bU, CU, rU, TU, fU] = [DU[hU], DU[hU + 1], DU[MU], DU[MU + 1], DU[KU], DU[KU + 1]], WU = (CU - VU) * (fU - bU) - (TU - VU) * (rU - bU);
        if (Math.abs(WU) < 1e-9) continue;
        const qU = sU[HU / 3],
          [lU, RU, FU, PU, IU, ZU] = [XU[2 * UU], XU[2 * UU + 1], XU[2 * EU], XU[2 * EU + 1], XU[2 * cU], XU[2 * cU + 1]],
          xU = Math.max(0, Math.floor(Math.min(VU, CU, TU))),
          zU = Math.min(aU - 1, Math.ceil(Math.max(VU, CU, TU))),
          BU = Math.max(0, Math.floor(Math.min(bU, rU, fU))),
          uU = Math.min(aU - 1, Math.ceil(Math.max(bU, rU, fU)));
        for (let XU = BU; XU <= uU; XU++)
          for (let UU = xU; UU <= zU; UU++) {
            const [EU, cU] = [UU + .5, XU + .5], dU = ((EU - VU) * (fU - bU) - (TU - VU) * (cU - bU)) / WU, HU = ((CU - VU) * (cU - bU) - (EU - VU) * (rU - bU)) / WU, sU = 1 - dU - HU;
            if (sU < 0 || dU < 0 || HU < 0) continue;
            const xU = sU * DU[hU + 2] + dU * DU[MU + 2] + HU * DU[KU + 2],
              zU = XU * aU + UU;
            if (xU <= vU[zU]) continue;
            const BU = Math.max(0, Math.min(pU.width - 1, Math.floor((sU * lU + dU * FU + HU * IU) * pU.width))),
              uU = 4 * (Math.max(0, Math.min(pU.height - 1, Math.floor((sU * RU + dU * PU + HU * ZU) * pU.height))) * pU.width + BU);
            pU.pixels[uU + 3] < nU || (vU[zU] = xU, AU[4 * zU] = pU.pixels[uU] * qU, AU[4 * zU + 1] = pU.pixels[uU + 1] * qU, AU[4 * zU + 2] = pU.pixels[uU + 2] * qU, AU[4 * zU + 3] = 255)
          }
      }
      return MU(AU, aU, EU), AU
    }
    let vU = NaN,
      AU = new Int32Array(0);

    function nU(UU) {
      if (UU !== vU) {
        const pU = Math.ceil(UU + 1),
          aU = [];
        for (let EU = -pU; EU <= pU; EU++)
          for (let cU = -pU; cU <= pU; cU++) {
            const pU = cU * cU + EU * EU;
            pU > 0 && pU < (UU + 1) ** 2 && aU.push(cU, EU, pU)
          }
        vU = UU, AU = Int32Array.from(aU)
      }
      return AU
    }

    function MU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pU => 0 !== UU[4 * pU + 3];
      const cU = new Uint8Array(pU * pU);
      for (let sU = 0; sU < pU * pU; sU++) cU[sU] = EU(sU) ? 1 : 0;
      const XU = (UU, aU) => UU >= 0 && aU >= 0 && UU < pU && aU < pU && 0 === cU[aU * pU + UU],
        dU = new Float32Array(pU * pU).fill(1 / 0),
        HU = nU(aU);
      for (let sU = 0; sU < pU; sU++)
        for (let UU = 0; UU < pU; UU++) {
          if (1 === cU[sU * pU + UU] && (XU(UU - 1, sU) || XU(UU + 1, sU) || XU(UU, sU - 1) || XU(UU, sU + 1)))
            for (let aU = 0; aU < HU.length; aU += 3) {
              const EU = UU + HU[aU],
                cU = sU + HU[aU + 1];
              if (EU >= 0 && cU >= 0 && EU < pU && cU < pU) {
                const UU = cU * pU + EU;
                dU[UU] = Math.min(dU[UU], HU[aU + 2])
              }
            }
        }
      for (let hU = 0; hU < pU * pU; hU++) 1 !== cU[hU] && dU[hU] !== 1 / 0 && (UU.set(sU, 4 * hU), UU[4 * hU + 3] = Math.round(255 * Math.min(1, aU + 1 - Math.sqrt(dU[hU]))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);