export const id = 178;
export const ids = [178];
export const modules = {
  44266: (UU, pU, aU) => {
    var EU = aU(44272);

    function cU(UU) {
      for (var pU, aU, cU = 0, XU = UU.length, dU = 0; dU < UU.length;) {
        for (pU = UU[dU], aU = 0; dU < XU && UU[dU] === pU;) ++dU, ++aU;
        cU += EU.log2(aU) / 7 | 0, cU += EU.log2(pU >>> 0) / 7 | 0, cU += 2
      }
      return cU
    }
    pU.size = cU, pU.encode = function(UU, pU) {
      pU || (pU = new Uint8Array(cU(UU)));
      for (var aU, EU, XU = 0, dU = pU.length, HU = 0; HU < UU.length;) {
        for (aU = UU[HU], EU = 0; HU < UU.length && UU[HU] === aU;) ++HU, ++EU;
        for (; XU < dU && EU >= 128;) pU[XU++] = 128 + (127 & EU), EU >>>= 7;
        if (XU >= dU) throw new Error("RLE buffer overflow");
        for (pU[XU++] = EU, aU >>>= 0; XU < dU && aU >= 128;) pU[XU++] = 128 + (127 & aU), aU >>>= 7;
        if (XU >= dU) throw new Error("RLE buffer overflow");
        pU[XU++] = aU
      }
      return pU
    }, pU.decode = function(UU, pU) {
      for (var aU, EU, cU, XU, dU = pU.length, HU = UU.length, sU = 0, hU = 0; hU < HU;) {
        for (aU = 0, EU = 0; hU < HU && UU[hU] >= 128;) aU += (127 & UU[hU++]) << EU, EU += 7;
        if (aU += UU[hU++] << EU, hU >= HU) throw new Error("RLE buffer underrun");
        if (sU + aU > dU) throw new Error("Chunk buffer overflow");
        for (cU = 0, EU = 0; hU < HU && UU[hU] >= 128;) cU += (127 & UU[hU++]) << EU, EU += 7;
        if (hU >= HU) throw new Error("RLE buffer underrun");
        for (cU += UU[hU++] << EU, XU = 0; XU < aU; ++XU) pU[sU++] = cU
      }
      return pU
    }
  },
  44272: (UU, pU) => {
    function aU(UU) {
      var pU = 32;
      return (UU &= -UU) && pU--, 65535 & UU && (pU -= 16), 16711935 & UU && (pU -= 8), 252645135 & UU && (pU -= 4), 858993459 & UU && (pU -= 2), 1431655765 & UU && (pU -= 1), pU
    }
    pU.INT_BITS = 32, pU.INT_MAX = 2147483647, pU.INT_MIN = -1 << 31, pU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, pU.abs = function(UU) {
      var pU = UU >> 31;
      return (UU ^ pU) - pU
    }, pU.min = function(UU, pU) {
      return pU ^ (UU ^ pU) & -(UU < pU)
    }, pU.max = function(UU, pU) {
      return UU ^ (UU ^ pU) & -(UU < pU)
    }, pU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, pU.log2 = function(UU) {
      var pU, aU;
      return pU = (UU > 65535) << 4, pU |= aU = ((UU >>>= pU) > 255) << 3, pU |= aU = ((UU >>>= aU) > 15) << 2, (pU |= aU = ((UU >>>= aU) > 3) << 1) | (UU >>>= aU) >> 1
    }, pU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, pU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, pU.countTrailingZeros = aU, pU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, pU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, pU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var EU = new Array(256);
    ! function(UU) {
      for (var pU = 0; pU < 256; ++pU) {
        var aU = pU,
          EU = pU,
          cU = 7;
        for (aU >>>= 1; aU; aU >>>= 1) EU <<= 1, EU |= 1 & aU, --cU;
        UU[pU] = EU << cU & 255
      }
    }(EU), pU.reverse = function(UU) {
      return EU[255 & UU] << 24 | EU[UU >>> 8 & 255] << 16 | EU[UU >>> 16 & 255] << 8 | EU[UU >>> 24 & 255]
    }, pU.interleave2 = function(UU, pU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (pU = 1431655765 & ((pU = 858993459 & ((pU = 252645135 & ((pU = 16711935 & ((pU &= 65535) | pU << 8)) | pU << 4)) | pU << 2)) | pU << 1)) << 1
    }, pU.deinterleave2 = function(UU, pU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> pU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, pU.interleave3 = function(UU, pU, aU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (pU = 1227133513 & ((pU = 3272356035 & ((pU = 251719695 & ((pU = 4278190335 & ((pU &= 1023) | pU << 16)) | pU << 8)) | pU << 4)) | pU << 2)) << 1) | (aU = 1227133513 & ((aU = 3272356035 & ((aU = 251719695 & ((aU = 4278190335 & ((aU &= 1023) | aU << 16)) | aU << 8)) | aU << 4)) | aU << 2)) << 2
    }, pU.deinterleave3 = function(UU, pU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> pU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, pU.nextCombination = function(UU) {
      var pU = UU | UU - 1;
      return pU + 1 | (~pU & -~pU) - 1 >>> aU(UU) + 1
    }
  },
  44258: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      emptyColumnHeight: () => rU,
      loadHeatmapSchematic: () => TU,
      readSchematicBlocks: () => fU
    });
    var EU = aU(4293),
      cU = aU.n(EU),
      XU = aU(4260),
      dU = aU(44266),
      HU = aU(951),
      sU = aU(10610),
      hU = aU(44279);
    const DU = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      vU = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: DU
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: DU
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...DU, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      AU = cU().Type.forSchema({
        type: "record",
        fields: vU
      }),
      nU = cU().Type.forSchema({
        type: "record",
        fields: [...vU, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...DU, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: DU
          }
        }]
      }),
      MU = 2,
      KU = 6,
      VU = 16,
      bU = 4096,
      CU = HU.f.vA,
      rU = -2147483648;
    async function TU(UU) {
      const pU = await (0, hU.b)(),
        aU = await fU(new Uint8Array(await UU.arrayBuffer()), (UU => pU.get(UU)));
      return {
        surface: aU.surface,
        topDown: qU(aU.columnTops)
      }
    }
    async function fU(UU, pU) {
      var aU;
      if (UU.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const EU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength).getUint32(0, !0);
      if (EU > KU) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const cU = (EU >= MU ? nU : AU).decode(XU.UA.from(UU.subarray(4)), 0).value;
      if (!cU) throw new Error("The file isn't a schematic.");
      if (0 === cU.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const HU = null !== (aU = cU.pasteOffset) && void 0 !== aU ? aU : {
          x: 0,
          y: 0,
          z: 0
        },
        sU = [HU.x, HU.y, HU.z].map((UU => Math.floor(UU / CU))),
        hU = cU.chunkData.map((UU => ({
          x: UU.x + sU[0],
          y: UU.y + sU[1],
          z: UU.z + sU[2],
          rle: UU.rle
        }))),
        DU = new Map;
      for (const [XU, AU] of hU.entries()) {
        const UU = new Uint16Array(CU ** 3);
        dU.decode(AU.rle, UU), DU.set(`${AU.x},${AU.y},${AU.z}`, UU), XU % VU === VU - 1 && await lU()
      }
      const vU = (UU, pU, aU) => UU * CU * CU + pU * CU + aU,
        bU = (UU, pU, aU) => {
          var EU, cU;
          const XU = Math.floor(UU / CU),
            dU = Math.floor(pU / CU),
            HU = Math.floor(aU / CU);
          return null !== (EU = null === (cU = DU.get(`${XU},${dU},${HU}`)) || void 0 === cU ? void 0 : cU[vU(UU - XU * CU, pU - dU * CU, aU - HU * CU)]) && void 0 !== EU ? EU : 0
        },
        TU = new Map,
        fU = [],
        qU = [];
      for (const [XU, dU] of hU.entries()) {
        const UU = DU.get(`${dU.x},${dU.y},${dU.z}`),
          aU = [dU.x * CU, dU.y * CU, dU.z * CU],
          EU = (pU, EU, cU) => pU < 0 || EU < 0 || cU < 0 || pU >= CU || EU >= CU || cU >= CU ? bU(aU[0] + pU, aU[1] + EU, aU[2] + cU) : UU[vU(pU, EU, cU)],
          cU = `${dU.x},${dU.z}`;
        let HU = TU.get(cU);
        void 0 === HU && (HU = {
          chunkX: dU.x,
          chunkZ: dU.z,
          heights: new Int32Array(CU * CU).fill(rU),
          colours: new Uint8Array(CU * CU * 3)
        }, TU.set(cU, HU));
        for (let XU = 0; XU < CU; XU++)
          for (let cU = 0; cU < CU; cU++)
            for (let dU = 0; dU < CU; dU++) {
              const sU = UU[vU(XU, cU, dU)];
              if (0 === sU) continue;
              const hU = aU[0] + XU,
                DU = aU[1] + cU,
                AU = aU[2] + dU,
                nU = pU(sU);
              if (null === nU) continue;
              const MU = dU * CU + XU;
              DU > HU.heights[MU] && (HU.heights[MU] = DU, HU.colours.set(nU, 3 * MU));
              !WU(sU) && (WU(EU(XU + 1, cU, dU)) || WU(EU(XU - 1, cU, dU)) || WU(EU(XU, cU + 1, dU)) || WU(EU(XU, cU - 1, dU)) || WU(EU(XU, cU, dU + 1)) || WU(EU(XU, cU, dU - 1))) && (fU.push(hU, DU, AU), qU.push(nU[0], nU[1], nU[2]))
            }
        XU % VU === VU - 1 && await lU()
      }
      if (0 === fU.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: cU.name,
        surface: {
          positions: Int32Array.from(fU),
          colours: Uint8Array.from(qU),
          count: fU.length / 3
        },
        columnTops: [...TU.values()]
      }
    }

    function WU(UU) {
      if (0 === UU) return !0;
      const pU = sU.l[UU];
      return void 0 === pU || pU.YA || pU.transTex || !1 === pU.solid
    }

    function qU(UU) {
      let pU = 1 / 0,
        aU = -1 / 0,
        EU = 1 / 0,
        cU = -1 / 0;
      for (const {
          chunkX: MU,
          chunkZ: KU,
          heights: VU
        }
        of UU) VU.forEach(((UU, XU) => {
        if (UU === rU) return;
        const dU = MU * CU + XU % CU,
          HU = KU * CU + Math.floor(XU / CU);
        pU = Math.min(pU, dU), aU = Math.max(aU, dU), EU = Math.min(EU, HU), cU = Math.max(cU, HU)
      }));
      const XU = aU - pU + 1,
        dU = cU - EU + 1,
        HU = Math.max(1, Math.ceil(XU / bU), Math.ceil(dU / bU)),
        sU = Math.ceil(XU / HU),
        hU = Math.ceil(dU / HU),
        DU = document.createElement("canvas");
      DU.width = sU, DU.height = hU;
      const vU = DU.getContext("2d");
      if (!vU) throw new Error("Couldn't draw the schematic from above.");
      const AU = vU.createImageData(sU, hU),
        nU = new Int32Array(sU * hU).fill(rU);
      for (const {
          chunkX: MU,
          chunkZ: KU,
          heights: VU,
          colours: bU
        }
        of UU) VU.forEach(((UU, pU) => {
        const cU = MU * CU + pU % CU,
          XU = KU * CU + Math.floor(pU / CU),
          dU = Math.floor((XU - EU) / HU) * sU + Math.floor((aU - cU) / HU);
        UU === rU || UU <= nU[dU] || (nU[dU] = UU, AU.data.set(bU.subarray(3 * pU, 3 * pU + 3), 4 * dU), AU.data[4 * dU + 3] = 255)
      }));
      return vU.putImageData(AU, 0, 0), {
        maxX: aU,
        minZ: EU,
        width: sU * HU,
        depth: hU * HU,
        canvas: DU
      }
    }

    function lU() {
      return new Promise((UU => {
        setTimeout(UU, 0)
      }))
    }
  },
  44279: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(44283);
    async function cU() {
      const {
        averageColors: UU
      } = await aU.e(9).then((() => aU(40599)));
      return new EU.c(UU)
    }
  },
  44283: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => HU
    });
    var EU = aU(10610);

    function cU(UU, pU, aU) {
      const EU = UU - pU + (UU - aU);
      return Math.max(.65, Math.min(1.2, .97 + .055 * EU))
    }
    const XU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      dU = [150, 150, 150],
      HU = -2147483648;
    class sU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var pU, aU, cU, HU, sU;
        const hU = this.byId.get(UU);
        if (void 0 !== hU) return hU;
        const DU = null !== (pU = null === (aU = EU.l[UU]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : "",
          vU = DU.split("|")[0],
          AU = null !== (cU = this.averages[DU]) && void 0 !== cU ? cU : this.averages[vU],
          nU = null !== (HU = null !== (sU = null === AU || void 0 === AU ? void 0 : AU[0]) && void 0 !== sU ? sU : XU[vU]) && void 0 !== HU ? HU : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : dU;
        return this.byId.set(UU, nU), nU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let pU = 1; pU < 65536; pU++) void 0 !== EU.l[pU] && null !== this.get(pU) && (UU[pU] = 1);
        return UU
      }
      drawPixel(UU, pU, aU, EU, XU, dU) {
        const sU = cU(EU, XU === HU ? EU : XU, dU === HU ? EU : dU),
          hU = this.get(aU);
        UU[pU] = hU[0] * sU, UU[pU + 1] = hU[1] * sU, UU[pU + 2] = hU[2] * sU, UU[pU + 3] = 255
      }
    }
  },
  10752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      d: () => XU
    });
    var EU = aU(10663);
    const cU = "Air",
      XU = new EU.d(cU, 0, "", (0, EU.o)(""))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);