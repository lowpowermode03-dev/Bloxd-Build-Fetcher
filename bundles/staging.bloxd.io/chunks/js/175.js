export const id = 175;
export const ids = [175];
export const modules = {
  43260: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      emptyColumnHeight: () => wV,
      loadHeatmapSchematic: () => oV,
      readSchematicBlocks: () => OV
    });
    var kV = FV(3449),
      iV = FV.n(kV),
      lV = FV(3408),
      fV = FV(43267),
      KV = FV(948),
      yV = FV(9799),
      IV = FV(43285);
    const dV = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      XV = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: dV
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: dV
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...dV, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      MV = iV().Type.forSchema({
        type: "record",
        fields: XV
      }),
      LV = iV().Type.forSchema({
        type: "record",
        fields: [...XV, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...dV, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: dV
          }
        }]
      }),
      jV = 2,
      RV = 6,
      eV = 16,
      gV = 4096,
      YV = KV.h.UX,
      wV = -2147483648;
    async function oV(VV) {
      const GV = await (0, IV.e)(),
        FV = await OV(new Uint8Array(await VV.arrayBuffer()), (VV => GV.get(VV)));
      return {
        surface: FV.surface,
        topDown: qV(FV.columnTops)
      }
    }
    async function OV(VV, GV) {
      var FV;
      if (VV.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const kV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength).getUint32(0, !0);
      if (kV > RV) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const iV = (kV >= jV ? LV : MV).decode(lV.oX.from(VV.subarray(4)), 0).value;
      if (!iV) throw new Error("The file isn't a schematic.");
      if (0 === iV.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const KV = null !== (FV = iV.pasteOffset) && void 0 !== FV ? FV : {
          x: 0,
          y: 0,
          z: 0
        },
        yV = [KV.x, KV.y, KV.z].map((VV => Math.floor(VV / YV))),
        IV = iV.chunkData.map((VV => ({
          x: VV.x + yV[0],
          y: VV.y + yV[1],
          z: VV.z + yV[2],
          rle: VV.rle
        }))),
        dV = new Map;
      for (const [lV, MV] of IV.entries()) {
        const VV = new Uint16Array(YV ** 3);
        fV.decode(MV.rle, VV), dV.set(`${MV.x},${MV.y},${MV.z}`, VV), lV % eV === eV - 1 && await AV()
      }
      const XV = (VV, GV, FV) => VV * YV * YV + GV * YV + FV,
        gV = (VV, GV, FV) => {
          var kV, iV;
          const lV = Math.floor(VV / YV),
            fV = Math.floor(GV / YV),
            KV = Math.floor(FV / YV);
          return null !== (kV = null === (iV = dV.get(`${lV},${fV},${KV}`)) || void 0 === iV ? void 0 : iV[XV(VV - lV * YV, GV - fV * YV, FV - KV * YV)]) && void 0 !== kV ? kV : 0
        },
        oV = new Map,
        OV = [],
        qV = [];
      for (const [lV, fV] of IV.entries()) {
        const VV = dV.get(`${fV.x},${fV.y},${fV.z}`),
          FV = [fV.x * YV, fV.y * YV, fV.z * YV],
          kV = (GV, kV, iV) => GV < 0 || kV < 0 || iV < 0 || GV >= YV || kV >= YV || iV >= YV ? gV(FV[0] + GV, FV[1] + kV, FV[2] + iV) : VV[XV(GV, kV, iV)],
          iV = `${fV.x},${fV.z}`;
        let KV = oV.get(iV);
        void 0 === KV && (KV = {
          chunkX: fV.x,
          chunkZ: fV.z,
          heights: new Int32Array(YV * YV).fill(wV),
          colours: new Uint8Array(YV * YV * 3)
        }, oV.set(iV, KV));
        for (let lV = 0; lV < YV; lV++)
          for (let iV = 0; iV < YV; iV++)
            for (let fV = 0; fV < YV; fV++) {
              const yV = VV[XV(lV, iV, fV)];
              if (0 === yV) continue;
              const IV = FV[0] + lV,
                dV = FV[1] + iV,
                MV = FV[2] + fV,
                LV = GV(yV);
              if (null === LV) continue;
              const jV = fV * YV + lV;
              dV > KV.heights[jV] && (KV.heights[jV] = dV, KV.colours.set(LV, 3 * jV));
              !tV(yV) && (tV(kV(lV + 1, iV, fV)) || tV(kV(lV - 1, iV, fV)) || tV(kV(lV, iV + 1, fV)) || tV(kV(lV, iV - 1, fV)) || tV(kV(lV, iV, fV + 1)) || tV(kV(lV, iV, fV - 1))) && (OV.push(IV, dV, MV), qV.push(LV[0], LV[1], LV[2]))
            }
        lV % eV === eV - 1 && await AV()
      }
      if (0 === OV.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: iV.name,
        surface: {
          positions: Int32Array.from(OV),
          colours: Uint8Array.from(qV),
          count: OV.length / 3
        },
        columnTops: [...oV.values()]
      }
    }

    function tV(VV) {
      if (0 === VV) return !0;
      const GV = yV.l[VV];
      return void 0 === GV || GV.gM || GV.transTex || !1 === GV.solid
    }

    function qV(VV) {
      let GV = 1 / 0,
        FV = -1 / 0,
        kV = 1 / 0,
        iV = -1 / 0;
      for (const {
          chunkX: jV,
          chunkZ: RV,
          heights: eV
        }
        of VV) eV.forEach(((VV, lV) => {
        if (VV === wV) return;
        const fV = jV * YV + lV % YV,
          KV = RV * YV + Math.floor(lV / YV);
        GV = Math.min(GV, fV), FV = Math.max(FV, fV), kV = Math.min(kV, KV), iV = Math.max(iV, KV)
      }));
      const lV = FV - GV + 1,
        fV = iV - kV + 1,
        KV = Math.max(1, Math.ceil(lV / gV), Math.ceil(fV / gV)),
        yV = Math.ceil(lV / KV),
        IV = Math.ceil(fV / KV),
        dV = document.createElement("canvas");
      dV.width = yV, dV.height = IV;
      const XV = dV.getContext("2d");
      if (!XV) throw new Error("Couldn't draw the schematic from above.");
      const MV = XV.createImageData(yV, IV),
        LV = new Int32Array(yV * IV).fill(wV);
      for (const {
          chunkX: jV,
          chunkZ: RV,
          heights: eV,
          colours: gV
        }
        of VV) eV.forEach(((VV, GV) => {
        const iV = jV * YV + GV % YV,
          lV = RV * YV + Math.floor(GV / YV),
          fV = Math.floor((lV - kV) / KV) * yV + Math.floor((FV - iV) / KV);
        VV === wV || VV <= LV[fV] || (LV[fV] = VV, MV.data.set(gV.subarray(3 * GV, 3 * GV + 3), 4 * fV), MV.data[4 * fV + 3] = 255)
      }));
      return XV.putImageData(MV, 0, 0), {
        maxX: FV,
        minZ: kV,
        width: yV * KV,
        depth: IV * KV,
        canvas: dV
      }
    }

    function AV() {
      return new Promise((VV => {
        setTimeout(VV, 0)
      }))
    }
  },
  43285: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(43292);
    async function iV() {
      const {
        averageColors: VV
      } = await FV.e(9).then((() => FV(39539)));
      return new kV.d(VV)
    }
  },
  43292: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => fV
    });
    var kV = FV(9799);
    const iV = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      lV = [150, 150, 150],
      fV = -2147483648;
    class KV {
      constructor(VV) {
        this.averages = VV, this.byId = new Map
      }
      get(VV) {
        var GV, FV, fV, KV, yV;
        const IV = this.byId.get(VV);
        if (void 0 !== IV) return IV;
        const dV = null !== (GV = null === (FV = kV.l[VV]) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : "",
          XV = dV.split("|")[0],
          MV = null !== (fV = this.averages[dV]) && void 0 !== fV ? fV : this.averages[XV],
          LV = null !== (KV = null !== (yV = null === MV || void 0 === MV ? void 0 : MV[0]) && void 0 !== yV ? yV : iV[XV]) && void 0 !== KV ? KV : 0 === (null === MV || void 0 === MV ? void 0 : MV.length) ? null : lV;
        return this.byId.set(VV, LV), LV
      }
      getDrawnIds() {
        const VV = new Uint8Array(65536);
        for (let GV = 1; GV < 65536; GV++) void 0 !== kV.l[GV] && null !== this.get(GV) && (VV[GV] = 1);
        return VV
      }
      drawPixel(VV, GV, FV, kV, iV, lV) {
        const KV = function(VV, GV, FV) {
            const kV = VV - GV + (VV - FV);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kV))
          }(kV, iV === fV ? kV : iV, lV === fV ? kV : lV),
          yV = this.get(FV);
        VV[GV] = yV[0] * KV, VV[GV + 1] = yV[1] * KV, VV[GV + 2] = yV[2] * KV, VV[GV + 3] = 255
      }
    }
  },
  9924: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      e: () => lV
    });
    var kV = FV(9845);
    const iV = "Air",
      lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43267: (VV, GV, FV) => {
    var kV = FV(43276);

    function iV(VV) {
      for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
        for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
        iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
      }
      return iV
    }
    GV.size = iV, GV.encode = function(VV, GV) {
      GV || (GV = new Uint8Array(iV(VV)));
      for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
        for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
        for (; lV < fV && kV >= 128;) GV[lV++] = 128 + (127 & kV), kV >>>= 7;
        if (lV >= fV) throw new Error("RLE buffer overflow");
        for (GV[lV++] = kV, FV >>>= 0; lV < fV && FV >= 128;) GV[lV++] = 128 + (127 & FV), FV >>>= 7;
        if (lV >= fV) throw new Error("RLE buffer overflow");
        GV[lV++] = FV
      }
      return GV
    }, GV.decode = function(VV, GV) {
      for (var FV, kV, iV, lV, fV = GV.length, KV = VV.length, yV = 0, IV = 0; IV < KV;) {
        for (FV = 0, kV = 0; IV < KV && VV[IV] >= 128;) FV += (127 & VV[IV++]) << kV, kV += 7;
        if (FV += VV[IV++] << kV, IV >= KV) throw new Error("RLE buffer underrun");
        if (yV + FV > fV) throw new Error("Chunk buffer overflow");
        for (iV = 0, kV = 0; IV < KV && VV[IV] >= 128;) iV += (127 & VV[IV++]) << kV, kV += 7;
        if (IV >= KV) throw new Error("RLE buffer underrun");
        for (iV += VV[IV++] << kV, lV = 0; lV < FV; ++lV) GV[yV++] = iV
      }
      return GV
    }
  },
  43276: (VV, GV) => {
    function FV(VV) {
      var GV = 32;
      return (VV &= -VV) && GV--, 65535 & VV && (GV -= 16), 16711935 & VV && (GV -= 8), 252645135 & VV && (GV -= 4), 858993459 & VV && (GV -= 2), 1431655765 & VV && (GV -= 1), GV
    }
    GV.INT_BITS = 32, GV.INT_MAX = 2147483647, GV.INT_MIN = -1 << 31, GV.sign = function(VV) {
      return (VV > 0) - (VV < 0)
    }, GV.abs = function(VV) {
      var GV = VV >> 31;
      return (VV ^ GV) - GV
    }, GV.min = function(VV, GV) {
      return GV ^ (VV ^ GV) & -(VV < GV)
    }, GV.max = function(VV, GV) {
      return VV ^ (VV ^ GV) & -(VV < GV)
    }, GV.isPow2 = function(VV) {
      return !(VV & VV - 1) && !!VV
    }, GV.log2 = function(VV) {
      var GV, FV;
      return GV = (VV > 65535) << 4, GV |= FV = ((VV >>>= GV) > 255) << 3, GV |= FV = ((VV >>>= FV) > 15) << 2, (GV |= FV = ((VV >>>= FV) > 3) << 1) | (VV >>>= FV) >> 1
    }, GV.log10 = function(VV) {
      return VV >= 1e9 ? 9 : VV >= 1e8 ? 8 : VV >= 1e7 ? 7 : VV >= 1e6 ? 6 : VV >= 1e5 ? 5 : VV >= 1e4 ? 4 : VV >= 1e3 ? 3 : VV >= 100 ? 2 : VV >= 10 ? 1 : 0
    }, GV.popCount = function(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }, GV.countTrailingZeros = FV, GV.nextPow2 = function(VV) {
      return VV += 0 === VV, --VV, VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) + 1
    }, GV.prevPow2 = function(VV) {
      return VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) - (VV >>> 1)
    }, GV.parity = function(VV) {
      return VV ^= VV >>> 16, VV ^= VV >>> 8, VV ^= VV >>> 4, 27030 >>> (VV &= 15) & 1
    };
    var kV = new Array(256);
    ! function(VV) {
      for (var GV = 0; GV < 256; ++GV) {
        var FV = GV,
          kV = GV,
          iV = 7;
        for (FV >>>= 1; FV; FV >>>= 1) kV <<= 1, kV |= 1 & FV, --iV;
        VV[GV] = kV << iV & 255
      }
    }(kV), GV.reverse = function(VV) {
      return kV[255 & VV] << 24 | kV[VV >>> 8 & 255] << 16 | kV[VV >>> 16 & 255] << 8 | kV[VV >>> 24 & 255]
    }, GV.interleave2 = function(VV, GV) {
      return (VV = 1431655765 & ((VV = 858993459 & ((VV = 252645135 & ((VV = 16711935 & ((VV &= 65535) | VV << 8)) | VV << 4)) | VV << 2)) | VV << 1)) | (GV = 1431655765 & ((GV = 858993459 & ((GV = 252645135 & ((GV = 16711935 & ((GV &= 65535) | GV << 8)) | GV << 4)) | GV << 2)) | GV << 1)) << 1
    }, GV.deinterleave2 = function(VV, GV) {
      return (VV = 65535 & ((VV = 16711935 & ((VV = 252645135 & ((VV = 858993459 & ((VV = VV >>> GV & 1431655765) | VV >>> 1)) | VV >>> 2)) | VV >>> 4)) | VV >>> 16)) << 16 >> 16
    }, GV.interleave3 = function(VV, GV, FV) {
      return VV = 1227133513 & ((VV = 3272356035 & ((VV = 251719695 & ((VV = 4278190335 & ((VV &= 1023) | VV << 16)) | VV << 8)) | VV << 4)) | VV << 2), (VV |= (GV = 1227133513 & ((GV = 3272356035 & ((GV = 251719695 & ((GV = 4278190335 & ((GV &= 1023) | GV << 16)) | GV << 8)) | GV << 4)) | GV << 2)) << 1) | (FV = 1227133513 & ((FV = 3272356035 & ((FV = 251719695 & ((FV = 4278190335 & ((FV &= 1023) | FV << 16)) | FV << 8)) | FV << 4)) | FV << 2)) << 2
    }, GV.deinterleave3 = function(VV, GV) {
      return (VV = 1023 & ((VV = 4278190335 & ((VV = 251719695 & ((VV = 3272356035 & ((VV = VV >>> GV & 1227133513) | VV >>> 2)) | VV >>> 4)) | VV >>> 8)) | VV >>> 16)) << 22 >> 22
    }, GV.nextCombination = function(VV) {
      var GV = VV | VV - 1;
      return GV + 1 | (~GV & -~GV) - 1 >>> FV(VV) + 1
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);