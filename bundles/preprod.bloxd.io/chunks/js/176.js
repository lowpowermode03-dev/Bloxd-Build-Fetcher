export const id = 176;
export const ids = [176];
export const modules = {
  43787: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      emptyColumnHeight: () => oZ,
      loadHeatmapSchematic: () => nZ,
      readSchematicBlocks: () => JZ
    });
    var aZ = QZ(3495),
      sZ = QZ.n(aZ),
      GZ = QZ(3455),
      pZ = QZ(43789),
      yZ = QZ(913),
      rZ = QZ(10264),
      NZ = QZ(43796);
    const gZ = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      IZ = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: gZ
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: gZ
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...gZ, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      CZ = sZ().Type.forSchema({
        type: "record",
        fields: IZ
      }),
      KZ = sZ().Type.forSchema({
        type: "record",
        fields: [...IZ, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...gZ, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: gZ
          }
        }]
      }),
      vZ = 2,
      uZ = 6,
      qZ = 16,
      zZ = 4096,
      hZ = yZ.h.IC,
      oZ = -2147483648;
    async function nZ(ZZ) {
      const fZ = await (0, NZ.d)(),
        QZ = await JZ(new Uint8Array(await ZZ.arrayBuffer()), (ZZ => fZ.get(ZZ)));
      return {
        surface: QZ.surface,
        topDown: bZ(QZ.columnTops)
      }
    }
    async function JZ(ZZ, fZ) {
      var QZ;
      if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
      if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
      if (!sZ) throw new Error("The file isn't a schematic.");
      if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
          x: 0,
          y: 0,
          z: 0
        },
        rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
        NZ = sZ.chunkData.map((ZZ => ({
          x: ZZ.x + rZ[0],
          y: ZZ.y + rZ[1],
          z: ZZ.z + rZ[2],
          rle: ZZ.rle
        }))),
        gZ = new Map;
      for (const [GZ, CZ] of NZ.entries()) {
        const ZZ = new Uint16Array(hZ ** 3);
        pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
      }
      const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
        zZ = (ZZ, fZ, QZ) => {
          var aZ, sZ;
          const GZ = Math.floor(ZZ / hZ),
            pZ = Math.floor(fZ / hZ),
            yZ = Math.floor(QZ / hZ);
          return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
        },
        nZ = new Map,
        JZ = [],
        bZ = [];
      for (const [GZ, pZ] of NZ.entries()) {
        const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
          QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
          aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
          sZ = `${pZ.x},${pZ.z}`;
        let yZ = nZ.get(sZ);
        void 0 === yZ && (yZ = {
          chunkX: pZ.x,
          chunkZ: pZ.z,
          heights: new Int32Array(hZ * hZ).fill(oZ),
          colours: new Uint8Array(hZ * hZ * 3)
        }, nZ.set(sZ, yZ));
        for (let GZ = 0; GZ < hZ; GZ++)
          for (let sZ = 0; sZ < hZ; sZ++)
            for (let pZ = 0; pZ < hZ; pZ++) {
              const rZ = ZZ[IZ(GZ, sZ, pZ)];
              if (0 === rZ) continue;
              const NZ = QZ[0] + GZ,
                gZ = QZ[1] + sZ,
                CZ = QZ[2] + pZ,
                KZ = fZ(rZ);
              if (null === KZ) continue;
              const vZ = pZ * hZ + GZ;
              gZ > yZ.heights[vZ] && (yZ.heights[vZ] = gZ, yZ.colours.set(KZ, 3 * vZ));
              !cZ(rZ) && (cZ(aZ(GZ + 1, sZ, pZ)) || cZ(aZ(GZ - 1, sZ, pZ)) || cZ(aZ(GZ, sZ + 1, pZ)) || cZ(aZ(GZ, sZ - 1, pZ)) || cZ(aZ(GZ, sZ, pZ + 1)) || cZ(aZ(GZ, sZ, pZ - 1))) && (JZ.push(NZ, gZ, CZ), bZ.push(KZ[0], KZ[1], KZ[2]))
            }
        GZ % qZ === qZ - 1 && await AZ()
      }
      if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: sZ.name,
        surface: {
          positions: Int32Array.from(JZ),
          colours: Uint8Array.from(bZ),
          count: JZ.length / 3
        },
        columnTops: [...nZ.values()]
      }
    }

    function cZ(ZZ) {
      if (0 === ZZ) return !0;
      const fZ = rZ.j[ZZ];
      return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
    }

    function bZ(ZZ) {
      let fZ = 1 / 0,
        QZ = -1 / 0,
        aZ = 1 / 0,
        sZ = -1 / 0;
      for (const {
          chunkX: vZ,
          chunkZ: uZ,
          heights: qZ
        }
        of ZZ) qZ.forEach(((ZZ, GZ) => {
        if (ZZ === oZ) return;
        const pZ = vZ * hZ + GZ % hZ,
          yZ = uZ * hZ + Math.floor(GZ / hZ);
        fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
      }));
      const GZ = QZ - fZ + 1,
        pZ = sZ - aZ + 1,
        yZ = Math.max(1, Math.ceil(GZ / zZ), Math.ceil(pZ / zZ)),
        rZ = Math.ceil(GZ / yZ),
        NZ = Math.ceil(pZ / yZ),
        gZ = document.createElement("canvas");
      gZ.width = rZ, gZ.height = NZ;
      const IZ = gZ.getContext("2d");
      if (!IZ) throw new Error("Couldn't draw the schematic from above.");
      const CZ = IZ.createImageData(rZ, NZ),
        KZ = new Int32Array(rZ * NZ).fill(oZ);
      for (const {
          chunkX: vZ,
          chunkZ: uZ,
          heights: qZ,
          colours: zZ
        }
        of ZZ) qZ.forEach(((ZZ, fZ) => {
        const sZ = vZ * hZ + fZ % hZ,
          GZ = uZ * hZ + Math.floor(fZ / hZ),
          pZ = Math.floor((GZ - aZ) / yZ) * rZ + Math.floor((QZ - sZ) / yZ);
        ZZ === oZ || ZZ <= KZ[pZ] || (KZ[pZ] = ZZ, CZ.data.set(zZ.subarray(3 * fZ, 3 * fZ + 3), 4 * pZ), CZ.data[4 * pZ + 3] = 255)
      }));
      return IZ.putImageData(CZ, 0, 0), {
        maxX: QZ,
        minZ: aZ,
        width: rZ * yZ,
        depth: NZ * yZ,
        canvas: gZ
      }
    }

    function AZ() {
      return new Promise((ZZ => {
        setTimeout(ZZ, 0)
      }))
    }
  },
  43796: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(43800);
    async function sZ() {
      const {
        averageColors: ZZ
      } = await QZ.e(9).then((() => QZ(40079)));
      return new aZ.d(ZZ)
    }
  },
  43800: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(10264);
    const sZ = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      GZ = [150, 150, 150],
      pZ = -2147483648;
    class yZ {
      constructor(ZZ) {
        this.averages = ZZ, this.byId = new Map
      }
      get(ZZ) {
        var fZ, QZ, pZ, yZ, rZ;
        const NZ = this.byId.get(ZZ);
        if (void 0 !== NZ) return NZ;
        const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
          IZ = gZ.split("|")[0],
          CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
          KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
        return this.byId.set(ZZ, KZ), KZ
      }
      getDrawnIds() {
        const ZZ = new Uint8Array(65536);
        for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
        return ZZ
      }
      drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const yZ = function(ZZ, fZ, QZ) {
            const aZ = ZZ - fZ + (ZZ - QZ);
            return Math.max(.65, Math.min(1.2, .97 + .055 * aZ))
          }(aZ, sZ === pZ ? aZ : sZ, GZ === pZ ? aZ : GZ),
          rZ = this.get(QZ);
        ZZ[fZ] = rZ[0] * yZ, ZZ[fZ + 1] = rZ[1] * yZ, ZZ[fZ + 2] = rZ[2] * yZ, ZZ[fZ + 3] = 255
      }
    }
  },
  10380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(10310);
    const sZ = "Air",
      GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43789: (ZZ, fZ, QZ) => {
    var aZ = QZ(43794);

    function sZ(ZZ) {
      for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
        for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
        sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
      }
      return sZ
    }
    fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
      fZ || (fZ = new Uint8Array(sZ(ZZ)));
      for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
        for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
        for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
        if (GZ >= pZ) throw new Error("RLE buffer overflow");
        for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
        if (GZ >= pZ) throw new Error("RLE buffer overflow");
        fZ[GZ++] = QZ
      }
      return fZ
    }, fZ.decode = function(ZZ, fZ) {
      for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
        for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
        if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
        if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
        for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
        if (NZ >= yZ) throw new Error("RLE buffer underrun");
        for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
      }
      return fZ
    }
  },
  43794: (ZZ, fZ) => {
    function QZ(ZZ) {
      var fZ = 32;
      return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
    }
    fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
      return (ZZ > 0) - (ZZ < 0)
    }, fZ.abs = function(ZZ) {
      var fZ = ZZ >> 31;
      return (ZZ ^ fZ) - fZ
    }, fZ.min = function(ZZ, fZ) {
      return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
    }, fZ.max = function(ZZ, fZ) {
      return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
    }, fZ.isPow2 = function(ZZ) {
      return !(ZZ & ZZ - 1) && !!ZZ
    }, fZ.log2 = function(ZZ) {
      var fZ, QZ;
      return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
    }, fZ.log10 = function(ZZ) {
      return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
    }, fZ.popCount = function(ZZ) {
      return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
    }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
      return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
    }, fZ.prevPow2 = function(ZZ) {
      return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
    }, fZ.parity = function(ZZ) {
      return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
    };
    var aZ = new Array(256);
    ! function(ZZ) {
      for (var fZ = 0; fZ < 256; ++fZ) {
        var QZ = fZ,
          aZ = fZ,
          sZ = 7;
        for (QZ >>>= 1; QZ; QZ >>>= 1) aZ <<= 1, aZ |= 1 & QZ, --sZ;
        ZZ[fZ] = aZ << sZ & 255
      }
    }(aZ), fZ.reverse = function(ZZ) {
      return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
    }, fZ.interleave2 = function(ZZ, fZ) {
      return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | fZ << 1)) << 1
    }, fZ.deinterleave2 = function(ZZ, fZ) {
      return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
    }, fZ.interleave3 = function(ZZ, fZ, QZ) {
      return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | fZ << 4)) | fZ << 2)) << 1) | (QZ = 1227133513 & ((QZ = 3272356035 & ((QZ = 251719695 & ((QZ = 4278190335 & ((QZ &= 1023) | QZ << 16)) | QZ << 8)) | QZ << 4)) | QZ << 2)) << 2
    }, fZ.deinterleave3 = function(ZZ, fZ) {
      return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
    }, fZ.nextCombination = function(ZZ) {
      var fZ = ZZ | ZZ - 1;
      return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);