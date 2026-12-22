export const id = 174;
export const ids = [174];
export const modules = {
  43356: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      emptyColumnHeight: () => QF,
      loadHeatmapSchematic: () => MF,
      readSchematicBlocks: () => wF
    });
    var EF = yF(3439),
      VF = yF.n(EF),
      UF = yF(3400),
      ZF = yF(43365),
      pF = yF(870),
      uF = yF(9693),
      HF = yF(43380);
    const NF = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      rF = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: NF
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: NF
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...NF, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      AF = VF().Type.forSchema({
        type: "record",
        fields: rF
      }),
      CF = VF().Type.forSchema({
        type: "record",
        fields: [...rF, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...NF, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: NF
          }
        }]
      }),
      JF = 2,
      GF = 6,
      eF = 16,
      bF = 4096,
      vF = pF.g.qr,
      QF = -2147483648;
    async function MF(FF) {
      const LF = await (0, HF.c)(),
        yF = await wF(new Uint8Array(await FF.arrayBuffer()), (FF => LF.get(FF)));
      return {
        surface: yF.surface,
        topDown: RF(yF.columnTops)
      }
    }
    async function wF(FF, LF) {
      var yF;
      if (FF.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const EF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength).getUint32(0, !0);
      if (EF > GF) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const VF = (EF >= JF ? CF : AF).decode(UF.Nr.from(FF.subarray(4)), 0).value;
      if (!VF) throw new Error("The file isn't a schematic.");
      if (0 === VF.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const pF = null !== (yF = VF.pasteOffset) && void 0 !== yF ? yF : {
          x: 0,
          y: 0,
          z: 0
        },
        uF = [pF.x, pF.y, pF.z].map((FF => Math.floor(FF / vF))),
        HF = VF.chunkData.map((FF => ({
          x: FF.x + uF[0],
          y: FF.y + uF[1],
          z: FF.z + uF[2],
          rle: FF.rle
        }))),
        NF = new Map;
      for (const [UF, AF] of HF.entries()) {
        const FF = new Uint16Array(vF ** 3);
        ZF.decode(AF.rle, FF), NF.set(`${AF.x},${AF.y},${AF.z}`, FF), UF % eF === eF - 1 && await qF()
      }
      const rF = (FF, LF, yF) => FF * vF * vF + LF * vF + yF,
        bF = (FF, LF, yF) => {
          var EF, VF;
          const UF = Math.floor(FF / vF),
            ZF = Math.floor(LF / vF),
            pF = Math.floor(yF / vF);
          return null !== (EF = null === (VF = NF.get(`${UF},${ZF},${pF}`)) || void 0 === VF ? void 0 : VF[rF(FF - UF * vF, LF - ZF * vF, yF - pF * vF)]) && void 0 !== EF ? EF : 0
        },
        MF = new Map,
        wF = [],
        RF = [];
      for (const [UF, ZF] of HF.entries()) {
        const FF = NF.get(`${ZF.x},${ZF.y},${ZF.z}`),
          yF = [ZF.x * vF, ZF.y * vF, ZF.z * vF],
          EF = (LF, EF, VF) => LF < 0 || EF < 0 || VF < 0 || LF >= vF || EF >= vF || VF >= vF ? bF(yF[0] + LF, yF[1] + EF, yF[2] + VF) : FF[rF(LF, EF, VF)],
          VF = `${ZF.x},${ZF.z}`;
        let pF = MF.get(VF);
        void 0 === pF && (pF = {
          chunkX: ZF.x,
          chunkZ: ZF.z,
          heights: new Int32Array(vF * vF).fill(QF),
          colours: new Uint8Array(vF * vF * 3)
        }, MF.set(VF, pF));
        for (let UF = 0; UF < vF; UF++)
          for (let VF = 0; VF < vF; VF++)
            for (let ZF = 0; ZF < vF; ZF++) {
              const uF = FF[rF(UF, VF, ZF)];
              if (0 === uF) continue;
              const HF = yF[0] + UF,
                NF = yF[1] + VF,
                AF = yF[2] + ZF,
                CF = LF(uF);
              if (null === CF) continue;
              const JF = ZF * vF + UF;
              NF > pF.heights[JF] && (pF.heights[JF] = NF, pF.colours.set(CF, 3 * JF));
              !aF(uF) && (aF(EF(UF + 1, VF, ZF)) || aF(EF(UF - 1, VF, ZF)) || aF(EF(UF, VF + 1, ZF)) || aF(EF(UF, VF - 1, ZF)) || aF(EF(UF, VF, ZF + 1)) || aF(EF(UF, VF, ZF - 1))) && (wF.push(HF, NF, AF), RF.push(CF[0], CF[1], CF[2]))
            }
        UF % eF === eF - 1 && await qF()
      }
      if (0 === wF.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: VF.name,
        surface: {
          positions: Int32Array.from(wF),
          colours: Uint8Array.from(RF),
          count: wF.length / 3
        },
        columnTops: [...MF.values()]
      }
    }

    function aF(FF) {
      if (0 === FF) return !0;
      const LF = uF.f[FF];
      return void 0 === LF || LF.NA || LF.transTex || !1 === LF.solid
    }

    function RF(FF) {
      let LF = 1 / 0,
        yF = -1 / 0,
        EF = 1 / 0,
        VF = -1 / 0;
      for (const {
          chunkX: JF,
          chunkZ: GF,
          heights: eF
        }
        of FF) eF.forEach(((FF, UF) => {
        if (FF === QF) return;
        const ZF = JF * vF + UF % vF,
          pF = GF * vF + Math.floor(UF / vF);
        LF = Math.min(LF, ZF), yF = Math.max(yF, ZF), EF = Math.min(EF, pF), VF = Math.max(VF, pF)
      }));
      const UF = yF - LF + 1,
        ZF = VF - EF + 1,
        pF = Math.max(1, Math.ceil(UF / bF), Math.ceil(ZF / bF)),
        uF = Math.ceil(UF / pF),
        HF = Math.ceil(ZF / pF),
        NF = document.createElement("canvas");
      NF.width = uF, NF.height = HF;
      const rF = NF.getContext("2d");
      if (!rF) throw new Error("Couldn't draw the schematic from above.");
      const AF = rF.createImageData(uF, HF),
        CF = new Int32Array(uF * HF).fill(QF);
      for (const {
          chunkX: JF,
          chunkZ: GF,
          heights: eF,
          colours: bF
        }
        of FF) eF.forEach(((FF, LF) => {
        const VF = JF * vF + LF % vF,
          UF = GF * vF + Math.floor(LF / vF),
          ZF = Math.floor((UF - EF) / pF) * uF + Math.floor((yF - VF) / pF);
        FF === QF || FF <= CF[ZF] || (CF[ZF] = FF, AF.data.set(bF.subarray(3 * LF, 3 * LF + 3), 4 * ZF), AF.data[4 * ZF + 3] = 255)
      }));
      return rF.putImageData(AF, 0, 0), {
        maxX: yF,
        minZ: EF,
        width: uF * pF,
        depth: HF * pF,
        canvas: NF
      }
    }

    function qF() {
      return new Promise((FF => {
        setTimeout(FF, 0)
      }))
    }
  },
  43380: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(43385);
    async function VF() {
      const {
        averageColors: FF
      } = await yF.e(9).then((() => yF(39554)));
      return new EF.c(FF)
    }
  },
  43385: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      f: () => ZF
    });
    var EF = yF(9693);
    const VF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      UF = [150, 150, 150],
      ZF = -2147483648;
    class pF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var LF, yF, ZF, pF, uF;
        const HF = this.byId.get(FF);
        if (void 0 !== HF) return HF;
        const NF = null !== (LF = null === (yF = EF.f[FF]) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : "",
          rF = NF.split("|")[0],
          AF = null !== (ZF = this.averages[NF]) && void 0 !== ZF ? ZF : this.averages[rF],
          CF = null !== (pF = null !== (uF = null === AF || void 0 === AF ? void 0 : AF[0]) && void 0 !== uF ? uF : VF[rF]) && void 0 !== pF ? pF : 0 === (null === AF || void 0 === AF ? void 0 : AF.length) ? null : UF;
        return this.byId.set(FF, CF), CF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let LF = 1; LF < 65536; LF++) void 0 !== EF.f[LF] && null !== this.get(LF) && (FF[LF] = 1);
        return FF
      }
      drawPixel(FF, LF, yF, EF, VF, UF) {
        const pF = function(FF, LF, yF) {
            const EF = FF - LF + (FF - yF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * EF))
          }(EF, VF === ZF ? EF : VF, UF === ZF ? EF : UF),
          uF = this.get(yF);
        FF[LF] = uF[0] * pF, FF[LF + 1] = uF[1] * pF, FF[LF + 2] = uF[2] * pF, FF[LF + 3] = 255
      }
    }
  },
  9810: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => UF
    });
    var EF = yF(9733);
    const VF = "Air",
      UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43365: (FF, LF, yF) => {
    var EF = yF(43374);

    function VF(FF) {
      for (var LF, yF, VF = 0, UF = FF.length, ZF = 0; ZF < FF.length;) {
        for (LF = FF[ZF], yF = 0; ZF < UF && FF[ZF] === LF;) ++ZF, ++yF;
        VF += EF.log2(yF) / 7 | 0, VF += EF.log2(LF >>> 0) / 7 | 0, VF += 2
      }
      return VF
    }
    LF.size = VF, LF.encode = function(FF, LF) {
      LF || (LF = new Uint8Array(VF(FF)));
      for (var yF, EF, UF = 0, ZF = LF.length, pF = 0; pF < FF.length;) {
        for (yF = FF[pF], EF = 0; pF < FF.length && FF[pF] === yF;) ++pF, ++EF;
        for (; UF < ZF && EF >= 128;) LF[UF++] = 128 + (127 & EF), EF >>>= 7;
        if (UF >= ZF) throw new Error("RLE buffer overflow");
        for (LF[UF++] = EF, yF >>>= 0; UF < ZF && yF >= 128;) LF[UF++] = 128 + (127 & yF), yF >>>= 7;
        if (UF >= ZF) throw new Error("RLE buffer overflow");
        LF[UF++] = yF
      }
      return LF
    }, LF.decode = function(FF, LF) {
      for (var yF, EF, VF, UF, ZF = LF.length, pF = FF.length, uF = 0, HF = 0; HF < pF;) {
        for (yF = 0, EF = 0; HF < pF && FF[HF] >= 128;) yF += (127 & FF[HF++]) << EF, EF += 7;
        if (yF += FF[HF++] << EF, HF >= pF) throw new Error("RLE buffer underrun");
        if (uF + yF > ZF) throw new Error("Chunk buffer overflow");
        for (VF = 0, EF = 0; HF < pF && FF[HF] >= 128;) VF += (127 & FF[HF++]) << EF, EF += 7;
        if (HF >= pF) throw new Error("RLE buffer underrun");
        for (VF += FF[HF++] << EF, UF = 0; UF < yF; ++UF) LF[uF++] = VF
      }
      return LF
    }
  },
  43374: (FF, LF) => {
    function yF(FF) {
      var LF = 32;
      return (FF &= -FF) && LF--, 65535 & FF && (LF -= 16), 16711935 & FF && (LF -= 8), 252645135 & FF && (LF -= 4), 858993459 & FF && (LF -= 2), 1431655765 & FF && (LF -= 1), LF
    }
    LF.INT_BITS = 32, LF.INT_MAX = 2147483647, LF.INT_MIN = -1 << 31, LF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, LF.abs = function(FF) {
      var LF = FF >> 31;
      return (FF ^ LF) - LF
    }, LF.min = function(FF, LF) {
      return LF ^ (FF ^ LF) & -(FF < LF)
    }, LF.max = function(FF, LF) {
      return FF ^ (FF ^ LF) & -(FF < LF)
    }, LF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, LF.log2 = function(FF) {
      var LF, yF;
      return LF = (FF > 65535) << 4, LF |= yF = ((FF >>>= LF) > 255) << 3, LF |= yF = ((FF >>>= yF) > 15) << 2, (LF |= yF = ((FF >>>= yF) > 3) << 1) | (FF >>>= yF) >> 1
    }, LF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, LF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, LF.countTrailingZeros = yF, LF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, LF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, LF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var EF = new Array(256);
    ! function(FF) {
      for (var LF = 0; LF < 256; ++LF) {
        var yF = LF,
          EF = LF,
          VF = 7;
        for (yF >>>= 1; yF; yF >>>= 1) EF <<= 1, EF |= 1 & yF, --VF;
        FF[LF] = EF << VF & 255
      }
    }(EF), LF.reverse = function(FF) {
      return EF[255 & FF] << 24 | EF[FF >>> 8 & 255] << 16 | EF[FF >>> 16 & 255] << 8 | EF[FF >>> 24 & 255]
    }, LF.interleave2 = function(FF, LF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (LF = 1431655765 & ((LF = 858993459 & ((LF = 252645135 & ((LF = 16711935 & ((LF &= 65535) | LF << 8)) | LF << 4)) | LF << 2)) | LF << 1)) << 1
    }, LF.deinterleave2 = function(FF, LF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> LF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, LF.interleave3 = function(FF, LF, yF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (LF = 1227133513 & ((LF = 3272356035 & ((LF = 251719695 & ((LF = 4278190335 & ((LF &= 1023) | LF << 16)) | LF << 8)) | LF << 4)) | LF << 2)) << 1) | (yF = 1227133513 & ((yF = 3272356035 & ((yF = 251719695 & ((yF = 4278190335 & ((yF &= 1023) | yF << 16)) | yF << 8)) | yF << 4)) | yF << 2)) << 2
    }, LF.deinterleave3 = function(FF, LF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> LF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, LF.nextCombination = function(FF) {
      var LF = FF | FF - 1;
      return LF + 1 | (~LF & -~LF) - 1 >>> yF(FF) + 1
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);