export const id = 177;
export const ids = [177];
export const modules = {
  43706: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      emptyColumnHeight: () => uK,
      loadHeatmapSchematic: () => YK,
      readSchematicBlocks: () => qK
    });
    var pK = iK(4218),
      aK = iK.n(pK),
      AK = iK(4184),
      XK = iK(43714),
      VK = iK(866),
      rK = iK(10591),
      QK = iK(43725);
    const WK = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      UK = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: WK
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: WK
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...WK, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      vK = aK().Type.forSchema({
        type: "record",
        fields: UK
      }),
      sK = aK().Type.forSchema({
        type: "record",
        fields: [...UK, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...WK, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: WK
          }
        }]
      }),
      jK = 2,
      tK = 6,
      RK = 16,
      cK = 4096,
      PK = VK.k.TU,
      uK = -2147483648;
    async function YK(KK) {
      const wK = await (0, QK.d)(),
        iK = await qK(new Uint8Array(await KK.arrayBuffer()), (KK => wK.get(KK)));
      return {
        surface: iK.surface,
        topDown: IK(iK.columnTops)
      }
    }
    async function qK(KK, wK) {
      var iK;
      if (KK.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const pK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength).getUint32(0, !0);
      if (pK > tK) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const aK = (pK >= jK ? sK : vK).decode(AK.dU.from(KK.subarray(4)), 0).value;
      if (!aK) throw new Error("The file isn't a schematic.");
      if (0 === aK.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const VK = null !== (iK = aK.pasteOffset) && void 0 !== iK ? iK : {
          x: 0,
          y: 0,
          z: 0
        },
        rK = [VK.x, VK.y, VK.z].map((KK => Math.floor(KK / PK))),
        QK = aK.chunkData.map((KK => ({
          x: KK.x + rK[0],
          y: KK.y + rK[1],
          z: KK.z + rK[2],
          rle: KK.rle
        }))),
        WK = new Map;
      for (const [AK, vK] of QK.entries()) {
        const KK = new Uint16Array(PK ** 3);
        XK.decode(vK.rle, KK), WK.set(`${vK.x},${vK.y},${vK.z}`, KK), AK % RK === RK - 1 && await LK()
      }
      const UK = (KK, wK, iK) => KK * PK * PK + wK * PK + iK,
        cK = (KK, wK, iK) => {
          var pK, aK;
          const AK = Math.floor(KK / PK),
            XK = Math.floor(wK / PK),
            VK = Math.floor(iK / PK);
          return null !== (pK = null === (aK = WK.get(`${AK},${XK},${VK}`)) || void 0 === aK ? void 0 : aK[UK(KK - AK * PK, wK - XK * PK, iK - VK * PK)]) && void 0 !== pK ? pK : 0
        },
        YK = new Map,
        qK = [],
        IK = [];
      for (const [AK, XK] of QK.entries()) {
        const KK = WK.get(`${XK.x},${XK.y},${XK.z}`),
          iK = [XK.x * PK, XK.y * PK, XK.z * PK],
          pK = (wK, pK, aK) => wK < 0 || pK < 0 || aK < 0 || wK >= PK || pK >= PK || aK >= PK ? cK(iK[0] + wK, iK[1] + pK, iK[2] + aK) : KK[UK(wK, pK, aK)],
          aK = `${XK.x},${XK.z}`;
        let VK = YK.get(aK);
        void 0 === VK && (VK = {
          chunkX: XK.x,
          chunkZ: XK.z,
          heights: new Int32Array(PK * PK).fill(uK),
          colours: new Uint8Array(PK * PK * 3)
        }, YK.set(aK, VK));
        for (let AK = 0; AK < PK; AK++)
          for (let aK = 0; aK < PK; aK++)
            for (let XK = 0; XK < PK; XK++) {
              const rK = KK[UK(AK, aK, XK)];
              if (0 === rK) continue;
              const QK = iK[0] + AK,
                WK = iK[1] + aK,
                vK = iK[2] + XK,
                sK = wK(rK);
              if (null === sK) continue;
              const jK = XK * PK + AK;
              WK > VK.heights[jK] && (VK.heights[jK] = WK, VK.colours.set(sK, 3 * jK));
              !gK(rK) && (gK(pK(AK + 1, aK, XK)) || gK(pK(AK - 1, aK, XK)) || gK(pK(AK, aK + 1, XK)) || gK(pK(AK, aK - 1, XK)) || gK(pK(AK, aK, XK + 1)) || gK(pK(AK, aK, XK - 1))) && (qK.push(QK, WK, vK), IK.push(sK[0], sK[1], sK[2]))
            }
        AK % RK === RK - 1 && await LK()
      }
      if (0 === qK.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: aK.name,
        surface: {
          positions: Int32Array.from(qK),
          colours: Uint8Array.from(IK),
          count: qK.length / 3
        },
        columnTops: [...YK.values()]
      }
    }

    function gK(KK) {
      if (0 === KK) return !0;
      const wK = rK.k[KK];
      return void 0 === wK || wK.hv || wK.transTex || !1 === wK.solid
    }

    function IK(KK) {
      let wK = 1 / 0,
        iK = -1 / 0,
        pK = 1 / 0,
        aK = -1 / 0;
      for (const {
          chunkX: jK,
          chunkZ: tK,
          heights: RK
        }
        of KK) RK.forEach(((KK, AK) => {
        if (KK === uK) return;
        const XK = jK * PK + AK % PK,
          VK = tK * PK + Math.floor(AK / PK);
        wK = Math.min(wK, XK), iK = Math.max(iK, XK), pK = Math.min(pK, VK), aK = Math.max(aK, VK)
      }));
      const AK = iK - wK + 1,
        XK = aK - pK + 1,
        VK = Math.max(1, Math.ceil(AK / cK), Math.ceil(XK / cK)),
        rK = Math.ceil(AK / VK),
        QK = Math.ceil(XK / VK),
        WK = document.createElement("canvas");
      WK.width = rK, WK.height = QK;
      const UK = WK.getContext("2d");
      if (!UK) throw new Error("Couldn't draw the schematic from above.");
      const vK = UK.createImageData(rK, QK),
        sK = new Int32Array(rK * QK).fill(uK);
      for (const {
          chunkX: jK,
          chunkZ: tK,
          heights: RK,
          colours: cK
        }
        of KK) RK.forEach(((KK, wK) => {
        const aK = jK * PK + wK % PK,
          AK = tK * PK + Math.floor(wK / PK),
          XK = Math.floor((AK - pK) / VK) * rK + Math.floor((iK - aK) / VK);
        KK === uK || KK <= sK[XK] || (sK[XK] = KK, vK.data.set(cK.subarray(3 * wK, 3 * wK + 3), 4 * XK), vK.data[4 * XK + 3] = 255)
      }));
      return UK.putImageData(vK, 0, 0), {
        maxX: iK,
        minZ: pK,
        width: rK * VK,
        depth: QK * VK,
        canvas: WK
      }
    }

    function LK() {
      return new Promise((KK => {
        setTimeout(KK, 0)
      }))
    }
  },
  43725: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(43733);
    async function aK() {
      const {
        averageColors: KK
      } = await iK.e(9).then((() => iK(40069)));
      return new pK.b(KK)
    }
  },
  43733: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => XK
    });
    var pK = iK(10591);
    const aK = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      AK = [150, 150, 150],
      XK = -2147483648;
    class VK {
      constructor(KK) {
        this.averages = KK, this.byId = new Map
      }
      get(KK) {
        var wK, iK, XK, VK, rK;
        const QK = this.byId.get(KK);
        if (void 0 !== QK) return QK;
        const WK = null !== (wK = null === (iK = pK.k[KK]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "",
          UK = WK.split("|")[0],
          vK = null !== (XK = this.averages[WK]) && void 0 !== XK ? XK : this.averages[UK],
          sK = null !== (VK = null !== (rK = null === vK || void 0 === vK ? void 0 : vK[0]) && void 0 !== rK ? rK : aK[UK]) && void 0 !== VK ? VK : 0 === (null === vK || void 0 === vK ? void 0 : vK.length) ? null : AK;
        return this.byId.set(KK, sK), sK
      }
      getDrawnIds() {
        const KK = new Uint8Array(65536);
        for (let wK = 1; wK < 65536; wK++) void 0 !== pK.k[wK] && null !== this.get(wK) && (KK[wK] = 1);
        return KK
      }
      drawPixel(KK, wK, iK, pK, aK, AK) {
        const VK = function(KK, wK, iK) {
            const pK = KK - wK + (KK - iK);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pK))
          }(pK, aK === XK ? pK : aK, AK === XK ? pK : AK),
          rK = this.get(iK);
        KK[wK] = rK[0] * VK, KK[wK + 1] = rK[1] * VK, KK[wK + 2] = rK[2] * VK, KK[wK + 3] = 255
      }
    }
  },
  10730: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(10646);
    const aK = "Air",
      AK = new pK.f(aK, 0, "", (0, pK.l)(""))
  },
  43714: (KK, wK, iK) => {
    var pK = iK(43721);

    function aK(KK) {
      for (var wK, iK, aK = 0, AK = KK.length, XK = 0; XK < KK.length;) {
        for (wK = KK[XK], iK = 0; XK < AK && KK[XK] === wK;) ++XK, ++iK;
        aK += pK.log2(iK) / 7 | 0, aK += pK.log2(wK >>> 0) / 7 | 0, aK += 2
      }
      return aK
    }
    wK.size = aK, wK.encode = function(KK, wK) {
      wK || (wK = new Uint8Array(aK(KK)));
      for (var iK, pK, AK = 0, XK = wK.length, VK = 0; VK < KK.length;) {
        for (iK = KK[VK], pK = 0; VK < KK.length && KK[VK] === iK;) ++VK, ++pK;
        for (; AK < XK && pK >= 128;) wK[AK++] = 128 + (127 & pK), pK >>>= 7;
        if (AK >= XK) throw new Error("RLE buffer overflow");
        for (wK[AK++] = pK, iK >>>= 0; AK < XK && iK >= 128;) wK[AK++] = 128 + (127 & iK), iK >>>= 7;
        if (AK >= XK) throw new Error("RLE buffer overflow");
        wK[AK++] = iK
      }
      return wK
    }, wK.decode = function(KK, wK) {
      for (var iK, pK, aK, AK, XK = wK.length, VK = KK.length, rK = 0, QK = 0; QK < VK;) {
        for (iK = 0, pK = 0; QK < VK && KK[QK] >= 128;) iK += (127 & KK[QK++]) << pK, pK += 7;
        if (iK += KK[QK++] << pK, QK >= VK) throw new Error("RLE buffer underrun");
        if (rK + iK > XK) throw new Error("Chunk buffer overflow");
        for (aK = 0, pK = 0; QK < VK && KK[QK] >= 128;) aK += (127 & KK[QK++]) << pK, pK += 7;
        if (QK >= VK) throw new Error("RLE buffer underrun");
        for (aK += KK[QK++] << pK, AK = 0; AK < iK; ++AK) wK[rK++] = aK
      }
      return wK
    }
  },
  43721: (KK, wK) => {
    function iK(KK) {
      var wK = 32;
      return (KK &= -KK) && wK--, 65535 & KK && (wK -= 16), 16711935 & KK && (wK -= 8), 252645135 & KK && (wK -= 4), 858993459 & KK && (wK -= 2), 1431655765 & KK && (wK -= 1), wK
    }
    wK.INT_BITS = 32, wK.INT_MAX = 2147483647, wK.INT_MIN = -1 << 31, wK.sign = function(KK) {
      return (KK > 0) - (KK < 0)
    }, wK.abs = function(KK) {
      var wK = KK >> 31;
      return (KK ^ wK) - wK
    }, wK.min = function(KK, wK) {
      return wK ^ (KK ^ wK) & -(KK < wK)
    }, wK.max = function(KK, wK) {
      return KK ^ (KK ^ wK) & -(KK < wK)
    }, wK.isPow2 = function(KK) {
      return !(KK & KK - 1) && !!KK
    }, wK.log2 = function(KK) {
      var wK, iK;
      return wK = (KK > 65535) << 4, wK |= iK = ((KK >>>= wK) > 255) << 3, wK |= iK = ((KK >>>= iK) > 15) << 2, (wK |= iK = ((KK >>>= iK) > 3) << 1) | (KK >>>= iK) >> 1
    }, wK.log10 = function(KK) {
      return KK >= 1e9 ? 9 : KK >= 1e8 ? 8 : KK >= 1e7 ? 7 : KK >= 1e6 ? 6 : KK >= 1e5 ? 5 : KK >= 1e4 ? 4 : KK >= 1e3 ? 3 : KK >= 100 ? 2 : KK >= 10 ? 1 : 0
    }, wK.popCount = function(KK) {
      return 16843009 * ((KK = (858993459 & (KK -= KK >>> 1 & 1431655765)) + (KK >>> 2 & 858993459)) + (KK >>> 4) & 252645135) >>> 24
    }, wK.countTrailingZeros = iK, wK.nextPow2 = function(KK) {
      return KK += 0 === KK, --KK, KK |= KK >>> 1, KK |= KK >>> 2, KK |= KK >>> 4, KK |= KK >>> 8, (KK |= KK >>> 16) + 1
    }, wK.prevPow2 = function(KK) {
      return KK |= KK >>> 1, KK |= KK >>> 2, KK |= KK >>> 4, KK |= KK >>> 8, (KK |= KK >>> 16) - (KK >>> 1)
    }, wK.parity = function(KK) {
      return KK ^= KK >>> 16, KK ^= KK >>> 8, KK ^= KK >>> 4, 27030 >>> (KK &= 15) & 1
    };
    var pK = new Array(256);
    ! function(KK) {
      for (var wK = 0; wK < 256; ++wK) {
        var iK = wK,
          pK = wK,
          aK = 7;
        for (iK >>>= 1; iK; iK >>>= 1) pK <<= 1, pK |= 1 & iK, --aK;
        KK[wK] = pK << aK & 255
      }
    }(pK), wK.reverse = function(KK) {
      return pK[255 & KK] << 24 | pK[KK >>> 8 & 255] << 16 | pK[KK >>> 16 & 255] << 8 | pK[KK >>> 24 & 255]
    }, wK.interleave2 = function(KK, wK) {
      return (KK = 1431655765 & ((KK = 858993459 & ((KK = 252645135 & ((KK = 16711935 & ((KK &= 65535) | KK << 8)) | KK << 4)) | KK << 2)) | KK << 1)) | (wK = 1431655765 & ((wK = 858993459 & ((wK = 252645135 & ((wK = 16711935 & ((wK &= 65535) | wK << 8)) | wK << 4)) | wK << 2)) | wK << 1)) << 1
    }, wK.deinterleave2 = function(KK, wK) {
      return (KK = 65535 & ((KK = 16711935 & ((KK = 252645135 & ((KK = 858993459 & ((KK = KK >>> wK & 1431655765) | KK >>> 1)) | KK >>> 2)) | KK >>> 4)) | KK >>> 16)) << 16 >> 16
    }, wK.interleave3 = function(KK, wK, iK) {
      return KK = 1227133513 & ((KK = 3272356035 & ((KK = 251719695 & ((KK = 4278190335 & ((KK &= 1023) | KK << 16)) | KK << 8)) | KK << 4)) | KK << 2), (KK |= (wK = 1227133513 & ((wK = 3272356035 & ((wK = 251719695 & ((wK = 4278190335 & ((wK &= 1023) | wK << 16)) | wK << 8)) | wK << 4)) | wK << 2)) << 1) | (iK = 1227133513 & ((iK = 3272356035 & ((iK = 251719695 & ((iK = 4278190335 & ((iK &= 1023) | iK << 16)) | iK << 8)) | iK << 4)) | iK << 2)) << 2
    }, wK.deinterleave3 = function(KK, wK) {
      return (KK = 1023 & ((KK = 4278190335 & ((KK = 251719695 & ((KK = 3272356035 & ((KK = KK >>> wK & 1227133513) | KK >>> 2)) | KK >>> 4)) | KK >>> 8)) | KK >>> 16)) << 22 >> 22
    }, wK.nextCombination = function(KK) {
      var wK = KK | KK - 1;
      return wK + 1 | (~wK & -~wK) - 1 >>> iK(KK) + 1
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);