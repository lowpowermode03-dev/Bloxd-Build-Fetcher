export const id = 174;
export const ids = [174];
export const modules = {
  43232: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      emptyColumnHeight: () => pI,
      loadHeatmapSchematic: () => zI,
      readSchematicBlocks: () => dI
    });
    var AI = eI(3339),
      XI = eI.n(AI),
      aI = eI(3292),
      KI = eI(43240),
      SI = eI(896),
      fI = eI(9539),
      GI = eI(43256);
    const uI = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      yI = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: uI
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: uI
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...uI, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      TI = XI().Type.forSchema({
        type: "record",
        fields: yI
      }),
      HI = XI().Type.forSchema({
        type: "record",
        fields: [...yI, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...uI, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: uI
          }
        }]
      }),
      vI = 2,
      cI = 6,
      JI = 16,
      BI = 4096,
      hI = SI.i.jy,
      pI = -2147483648;
    async function zI(II) {
      const LI = await (0, GI.b)(),
        eI = await dI(new Uint8Array(await II.arrayBuffer()), (II => LI.get(II)));
      return {
        surface: eI.surface,
        topDown: wI(eI.columnTops)
      }
    }
    async function dI(II, LI) {
      var eI;
      if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const AI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
      if (AI > cI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const XI = (AI >= vI ? HI : TI).decode(aI.Cy.from(II.subarray(4)), 0).value;
      if (!XI) throw new Error("The file isn't a schematic.");
      if (0 === XI.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const SI = null !== (eI = XI.pasteOffset) && void 0 !== eI ? eI : {
          x: 0,
          y: 0,
          z: 0
        },
        fI = [SI.x, SI.y, SI.z].map((II => Math.floor(II / hI))),
        GI = XI.chunkData.map((II => ({
          x: II.x + fI[0],
          y: II.y + fI[1],
          z: II.z + fI[2],
          rle: II.rle
        }))),
        uI = new Map;
      for (const [aI, TI] of GI.entries()) {
        const II = new Uint16Array(hI ** 3);
        KI.decode(TI.rle, II), uI.set(`${TI.x},${TI.y},${TI.z}`, II), aI % JI === JI - 1 && await mI()
      }
      const yI = (II, LI, eI) => II * hI * hI + LI * hI + eI,
        BI = (II, LI, eI) => {
          var AI, XI;
          const aI = Math.floor(II / hI),
            KI = Math.floor(LI / hI),
            SI = Math.floor(eI / hI);
          return null !== (AI = null === (XI = uI.get(`${aI},${KI},${SI}`)) || void 0 === XI ? void 0 : XI[yI(II - aI * hI, LI - KI * hI, eI - SI * hI)]) && void 0 !== AI ? AI : 0
        },
        zI = new Map,
        dI = [],
        wI = [];
      for (const [aI, KI] of GI.entries()) {
        const II = uI.get(`${KI.x},${KI.y},${KI.z}`),
          eI = [KI.x * hI, KI.y * hI, KI.z * hI],
          AI = (LI, AI, XI) => LI < 0 || AI < 0 || XI < 0 || LI >= hI || AI >= hI || XI >= hI ? BI(eI[0] + LI, eI[1] + AI, eI[2] + XI) : II[yI(LI, AI, XI)],
          XI = `${KI.x},${KI.z}`;
        let SI = zI.get(XI);
        void 0 === SI && (SI = {
          chunkX: KI.x,
          chunkZ: KI.z,
          heights: new Int32Array(hI * hI).fill(pI),
          colours: new Uint8Array(hI * hI * 3)
        }, zI.set(XI, SI));
        for (let aI = 0; aI < hI; aI++)
          for (let XI = 0; XI < hI; XI++)
            for (let KI = 0; KI < hI; KI++) {
              const fI = II[yI(aI, XI, KI)];
              if (0 === fI) continue;
              const GI = eI[0] + aI,
                uI = eI[1] + XI,
                TI = eI[2] + KI,
                HI = LI(fI);
              if (null === HI) continue;
              const vI = KI * hI + aI;
              uI > SI.heights[vI] && (SI.heights[vI] = uI, SI.colours.set(HI, 3 * vI));
              !CI(fI) && (CI(AI(aI + 1, XI, KI)) || CI(AI(aI - 1, XI, KI)) || CI(AI(aI, XI + 1, KI)) || CI(AI(aI, XI - 1, KI)) || CI(AI(aI, XI, KI + 1)) || CI(AI(aI, XI, KI - 1))) && (dI.push(GI, uI, TI), wI.push(HI[0], HI[1], HI[2]))
            }
        aI % JI === JI - 1 && await mI()
      }
      if (0 === dI.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: XI.name,
        surface: {
          positions: Int32Array.from(dI),
          colours: Uint8Array.from(wI),
          count: dI.length / 3
        },
        columnTops: [...zI.values()]
      }
    }

    function CI(II) {
      if (0 === II) return !0;
      const LI = fI.j[II];
      return void 0 === LI || LI.HT || LI.transTex || !1 === LI.solid
    }

    function wI(II) {
      let LI = 1 / 0,
        eI = -1 / 0,
        AI = 1 / 0,
        XI = -1 / 0;
      for (const {
          chunkX: vI,
          chunkZ: cI,
          heights: JI
        }
        of II) JI.forEach(((II, aI) => {
        if (II === pI) return;
        const KI = vI * hI + aI % hI,
          SI = cI * hI + Math.floor(aI / hI);
        LI = Math.min(LI, KI), eI = Math.max(eI, KI), AI = Math.min(AI, SI), XI = Math.max(XI, SI)
      }));
      const aI = eI - LI + 1,
        KI = XI - AI + 1,
        SI = Math.max(1, Math.ceil(aI / BI), Math.ceil(KI / BI)),
        fI = Math.ceil(aI / SI),
        GI = Math.ceil(KI / SI),
        uI = document.createElement("canvas");
      uI.width = fI, uI.height = GI;
      const yI = uI.getContext("2d");
      if (!yI) throw new Error("Couldn't draw the schematic from above.");
      const TI = yI.createImageData(fI, GI),
        HI = new Int32Array(fI * GI).fill(pI);
      for (const {
          chunkX: vI,
          chunkZ: cI,
          heights: JI,
          colours: BI
        }
        of II) JI.forEach(((II, LI) => {
        const XI = vI * hI + LI % hI,
          aI = cI * hI + Math.floor(LI / hI),
          KI = Math.floor((aI - AI) / SI) * fI + Math.floor((eI - XI) / SI);
        II === pI || II <= HI[KI] || (HI[KI] = II, TI.data.set(BI.subarray(3 * LI, 3 * LI + 3), 4 * KI), TI.data[4 * KI + 3] = 255)
      }));
      return yI.putImageData(TI, 0, 0), {
        maxX: eI,
        minZ: AI,
        width: fI * SI,
        depth: GI * SI,
        canvas: uI
      }
    }

    function mI() {
      return new Promise((II => {
        setTimeout(II, 0)
      }))
    }
  },
  43256: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(43259);
    async function XI() {
      const {
        averageColors: II
      } = await eI.e(9).then((() => eI(39434)));
      return new AI.c(II)
    }
  },
  43259: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => KI
    });
    var AI = eI(9539);
    const XI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      aI = [150, 150, 150],
      KI = -2147483648;
    class SI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var LI, eI, KI, SI, fI;
        const GI = this.byId.get(II);
        if (void 0 !== GI) return GI;
        const uI = null !== (LI = null === (eI = AI.j[II]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : "",
          yI = uI.split("|")[0],
          TI = null !== (KI = this.averages[uI]) && void 0 !== KI ? KI : this.averages[yI],
          HI = null !== (SI = null !== (fI = null === TI || void 0 === TI ? void 0 : TI[0]) && void 0 !== fI ? fI : XI[yI]) && void 0 !== SI ? SI : 0 === (null === TI || void 0 === TI ? void 0 : TI.length) ? null : aI;
        return this.byId.set(II, HI), HI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let LI = 1; LI < 65536; LI++) void 0 !== AI.j[LI] && null !== this.get(LI) && (II[LI] = 1);
        return II
      }
      drawPixel(II, LI, eI, AI, XI, aI) {
        const SI = function(II, LI, eI) {
            const AI = II - LI + (II - eI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * AI))
          }(AI, XI === KI ? AI : XI, aI === KI ? AI : aI),
          fI = this.get(eI);
        II[LI] = fI[0] * SI, II[LI + 1] = fI[1] * SI, II[LI + 2] = fI[2] * SI, II[LI + 3] = 255
      }
    }
  },
  9662: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      g: () => aI
    });
    var AI = eI(9580);
    const XI = "Air",
      aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43240: (II, LI, eI) => {
    var AI = eI(43248);

    function XI(II) {
      for (var LI, eI, XI = 0, aI = II.length, KI = 0; KI < II.length;) {
        for (LI = II[KI], eI = 0; KI < aI && II[KI] === LI;) ++KI, ++eI;
        XI += AI.log2(eI) / 7 | 0, XI += AI.log2(LI >>> 0) / 7 | 0, XI += 2
      }
      return XI
    }
    LI.size = XI, LI.encode = function(II, LI) {
      LI || (LI = new Uint8Array(XI(II)));
      for (var eI, AI, aI = 0, KI = LI.length, SI = 0; SI < II.length;) {
        for (eI = II[SI], AI = 0; SI < II.length && II[SI] === eI;) ++SI, ++AI;
        for (; aI < KI && AI >= 128;) LI[aI++] = 128 + (127 & AI), AI >>>= 7;
        if (aI >= KI) throw new Error("RLE buffer overflow");
        for (LI[aI++] = AI, eI >>>= 0; aI < KI && eI >= 128;) LI[aI++] = 128 + (127 & eI), eI >>>= 7;
        if (aI >= KI) throw new Error("RLE buffer overflow");
        LI[aI++] = eI
      }
      return LI
    }, LI.decode = function(II, LI) {
      for (var eI, AI, XI, aI, KI = LI.length, SI = II.length, fI = 0, GI = 0; GI < SI;) {
        for (eI = 0, AI = 0; GI < SI && II[GI] >= 128;) eI += (127 & II[GI++]) << AI, AI += 7;
        if (eI += II[GI++] << AI, GI >= SI) throw new Error("RLE buffer underrun");
        if (fI + eI > KI) throw new Error("Chunk buffer overflow");
        for (XI = 0, AI = 0; GI < SI && II[GI] >= 128;) XI += (127 & II[GI++]) << AI, AI += 7;
        if (GI >= SI) throw new Error("RLE buffer underrun");
        for (XI += II[GI++] << AI, aI = 0; aI < eI; ++aI) LI[fI++] = XI
      }
      return LI
    }
  },
  43248: (II, LI) => {
    function eI(II) {
      var LI = 32;
      return (II &= -II) && LI--, 65535 & II && (LI -= 16), 16711935 & II && (LI -= 8), 252645135 & II && (LI -= 4), 858993459 & II && (LI -= 2), 1431655765 & II && (LI -= 1), LI
    }
    LI.INT_BITS = 32, LI.INT_MAX = 2147483647, LI.INT_MIN = -1 << 31, LI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, LI.abs = function(II) {
      var LI = II >> 31;
      return (II ^ LI) - LI
    }, LI.min = function(II, LI) {
      return LI ^ (II ^ LI) & -(II < LI)
    }, LI.max = function(II, LI) {
      return II ^ (II ^ LI) & -(II < LI)
    }, LI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, LI.log2 = function(II) {
      var LI, eI;
      return LI = (II > 65535) << 4, LI |= eI = ((II >>>= LI) > 255) << 3, LI |= eI = ((II >>>= eI) > 15) << 2, (LI |= eI = ((II >>>= eI) > 3) << 1) | (II >>>= eI) >> 1
    }, LI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, LI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, LI.countTrailingZeros = eI, LI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, LI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, LI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var AI = new Array(256);
    ! function(II) {
      for (var LI = 0; LI < 256; ++LI) {
        var eI = LI,
          AI = LI,
          XI = 7;
        for (eI >>>= 1; eI; eI >>>= 1) AI <<= 1, AI |= 1 & eI, --XI;
        II[LI] = AI << XI & 255
      }
    }(AI), LI.reverse = function(II) {
      return AI[255 & II] << 24 | AI[II >>> 8 & 255] << 16 | AI[II >>> 16 & 255] << 8 | AI[II >>> 24 & 255]
    }, LI.interleave2 = function(II, LI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (LI = 1431655765 & ((LI = 858993459 & ((LI = 252645135 & ((LI = 16711935 & ((LI &= 65535) | LI << 8)) | LI << 4)) | LI << 2)) | LI << 1)) << 1
    }, LI.deinterleave2 = function(II, LI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> LI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, LI.interleave3 = function(II, LI, eI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (LI = 1227133513 & ((LI = 3272356035 & ((LI = 251719695 & ((LI = 4278190335 & ((LI &= 1023) | LI << 16)) | LI << 8)) | LI << 4)) | LI << 2)) << 1) | (eI = 1227133513 & ((eI = 3272356035 & ((eI = 251719695 & ((eI = 4278190335 & ((eI &= 1023) | eI << 16)) | eI << 8)) | eI << 4)) | eI << 2)) << 2
    }, LI.deinterleave3 = function(II, LI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> LI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, LI.nextCombination = function(II) {
      var LI = II | II - 1;
      return LI + 1 | (~LI & -~LI) - 1 >>> eI(II) + 1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);