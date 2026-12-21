export const id = 169;
export const ids = [169];
export const modules = {
  42844: (EE, mE, XE) => {
    var uE = XE(42849);

    function OE(EE) {
      for (var mE, XE, OE = 0, pE = EE.length, lE = 0; lE < EE.length;) {
        for (mE = EE[lE], XE = 0; lE < pE && EE[lE] === mE;) ++lE, ++XE;
        OE += uE.log2(XE) / 7 | 0, OE += uE.log2(mE >>> 0) / 7 | 0, OE += 2
      }
      return OE
    }
    mE.size = OE, mE.encode = function(EE, mE) {
      mE || (mE = new Uint8Array(OE(EE)));
      for (var XE, uE, pE = 0, lE = mE.length, UE = 0; UE < EE.length;) {
        for (XE = EE[UE], uE = 0; UE < EE.length && EE[UE] === XE;) ++UE, ++uE;
        for (; pE < lE && uE >= 128;) mE[pE++] = 128 + (127 & uE), uE >>>= 7;
        if (pE >= lE) throw new Error("RLE buffer overflow");
        for (mE[pE++] = uE, XE >>>= 0; pE < lE && XE >= 128;) mE[pE++] = 128 + (127 & XE), XE >>>= 7;
        if (pE >= lE) throw new Error("RLE buffer overflow");
        mE[pE++] = XE
      }
      return mE
    }, mE.decode = function(EE, mE) {
      for (var XE, uE, OE, pE, lE = mE.length, UE = EE.length, DE = 0, qE = 0; qE < UE;) {
        for (XE = 0, uE = 0; qE < UE && EE[qE] >= 128;) XE += (127 & EE[qE++]) << uE, uE += 7;
        if (XE += EE[qE++] << uE, qE >= UE) throw new Error("RLE buffer underrun");
        if (DE + XE > lE) throw new Error("Chunk buffer overflow");
        for (OE = 0, uE = 0; qE < UE && EE[qE] >= 128;) OE += (127 & EE[qE++]) << uE, uE += 7;
        if (qE >= UE) throw new Error("RLE buffer underrun");
        for (OE += EE[qE++] << uE, pE = 0; pE < XE; ++pE) mE[DE++] = OE
      }
      return mE
    }
  },
  42849: (EE, mE) => {
    function XE(EE) {
      var mE = 32;
      return (EE &= -EE) && mE--, 65535 & EE && (mE -= 16), 16711935 & EE && (mE -= 8), 252645135 & EE && (mE -= 4), 858993459 & EE && (mE -= 2), 1431655765 & EE && (mE -= 1), mE
    }
    mE.INT_BITS = 32, mE.INT_MAX = 2147483647, mE.INT_MIN = -1 << 31, mE.sign = function(EE) {
      return (EE > 0) - (EE < 0)
    }, mE.abs = function(EE) {
      var mE = EE >> 31;
      return (EE ^ mE) - mE
    }, mE.min = function(EE, mE) {
      return mE ^ (EE ^ mE) & -(EE < mE)
    }, mE.max = function(EE, mE) {
      return EE ^ (EE ^ mE) & -(EE < mE)
    }, mE.isPow2 = function(EE) {
      return !(EE & EE - 1) && !!EE
    }, mE.log2 = function(EE) {
      var mE, XE;
      return mE = (EE > 65535) << 4, mE |= XE = ((EE >>>= mE) > 255) << 3, mE |= XE = ((EE >>>= XE) > 15) << 2, (mE |= XE = ((EE >>>= XE) > 3) << 1) | (EE >>>= XE) >> 1
    }, mE.log10 = function(EE) {
      return EE >= 1e9 ? 9 : EE >= 1e8 ? 8 : EE >= 1e7 ? 7 : EE >= 1e6 ? 6 : EE >= 1e5 ? 5 : EE >= 1e4 ? 4 : EE >= 1e3 ? 3 : EE >= 100 ? 2 : EE >= 10 ? 1 : 0
    }, mE.popCount = function(EE) {
      return 16843009 * ((EE = (858993459 & (EE -= EE >>> 1 & 1431655765)) + (EE >>> 2 & 858993459)) + (EE >>> 4) & 252645135) >>> 24
    }, mE.countTrailingZeros = XE, mE.nextPow2 = function(EE) {
      return EE += 0 === EE, --EE, EE |= EE >>> 1, EE |= EE >>> 2, EE |= EE >>> 4, EE |= EE >>> 8, (EE |= EE >>> 16) + 1
    }, mE.prevPow2 = function(EE) {
      return EE |= EE >>> 1, EE |= EE >>> 2, EE |= EE >>> 4, EE |= EE >>> 8, (EE |= EE >>> 16) - (EE >>> 1)
    }, mE.parity = function(EE) {
      return EE ^= EE >>> 16, EE ^= EE >>> 8, EE ^= EE >>> 4, 27030 >>> (EE &= 15) & 1
    };
    var uE = new Array(256);
    ! function(EE) {
      for (var mE = 0; mE < 256; ++mE) {
        var XE = mE,
          uE = mE,
          OE = 7;
        for (XE >>>= 1; XE; XE >>>= 1) uE <<= 1, uE |= 1 & XE, --OE;
        EE[mE] = uE << OE & 255
      }
    }(uE), mE.reverse = function(EE) {
      return uE[255 & EE] << 24 | uE[EE >>> 8 & 255] << 16 | uE[EE >>> 16 & 255] << 8 | uE[EE >>> 24 & 255]
    }, mE.interleave2 = function(EE, mE) {
      return (EE = 1431655765 & ((EE = 858993459 & ((EE = 252645135 & ((EE = 16711935 & ((EE &= 65535) | EE << 8)) | EE << 4)) | EE << 2)) | EE << 1)) | (mE = 1431655765 & ((mE = 858993459 & ((mE = 252645135 & ((mE = 16711935 & ((mE &= 65535) | mE << 8)) | mE << 4)) | mE << 2)) | mE << 1)) << 1
    }, mE.deinterleave2 = function(EE, mE) {
      return (EE = 65535 & ((EE = 16711935 & ((EE = 252645135 & ((EE = 858993459 & ((EE = EE >>> mE & 1431655765) | EE >>> 1)) | EE >>> 2)) | EE >>> 4)) | EE >>> 16)) << 16 >> 16
    }, mE.interleave3 = function(EE, mE, XE) {
      return EE = 1227133513 & ((EE = 3272356035 & ((EE = 251719695 & ((EE = 4278190335 & ((EE &= 1023) | EE << 16)) | EE << 8)) | EE << 4)) | EE << 2), (EE |= (mE = 1227133513 & ((mE = 3272356035 & ((mE = 251719695 & ((mE = 4278190335 & ((mE &= 1023) | mE << 16)) | mE << 8)) | mE << 4)) | mE << 2)) << 1) | (XE = 1227133513 & ((XE = 3272356035 & ((XE = 251719695 & ((XE = 4278190335 & ((XE &= 1023) | XE << 16)) | XE << 8)) | XE << 4)) | XE << 2)) << 2
    }, mE.deinterleave3 = function(EE, mE) {
      return (EE = 1023 & ((EE = 4278190335 & ((EE = 251719695 & ((EE = 3272356035 & ((EE = EE >>> mE & 1227133513) | EE >>> 2)) | EE >>> 4)) | EE >>> 8)) | EE >>> 16)) << 22 >> 22
    }, mE.nextCombination = function(EE) {
      var mE = EE | EE - 1;
      return mE + 1 | (~mE & -~mE) - 1 >>> XE(EE) + 1
    }
  },
  42839: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      emptyColumnHeight: () => JE,
      loadHeatmapSchematic: () => TE,
      readSchematicBlocks: () => yE
    });
    var uE = XE(3453),
      OE = XE.n(uE),
      pE = XE(3414),
      lE = XE(42844),
      UE = XE(939),
      DE = XE(9704),
      qE = XE(42851);
    const CE = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      IE = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: CE
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: CE
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...CE, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      cE = OE().Type.forSchema({
        type: "record",
        fields: IE
      }),
      LE = OE().Type.forSchema({
        type: "record",
        fields: [...IE, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...CE, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: CE
          }
        }]
      }),
      ME = 2,
      eE = 6,
      AE = 16,
      PE = 4096,
      oE = UE.f.hI,
      JE = -2147483648;
    async function TE(EE) {
      const mE = await (0, qE.d)(),
        XE = await yE(new Uint8Array(await EE.arrayBuffer()), (EE => mE.get(EE)));
      return {
        surface: XE.surface,
        topDown: HE(XE.columnTops)
      }
    }
    async function yE(EE, mE) {
      var XE;
      if (EE.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const uE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength).getUint32(0, !0);
      if (uE > eE) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const OE = (uE >= ME ? LE : cE).decode(pE.qI.from(EE.subarray(4)), 0).value;
      if (!OE) throw new Error("The file isn't a schematic.");
      if (0 === OE.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const UE = null !== (XE = OE.pasteOffset) && void 0 !== XE ? XE : {
          x: 0,
          y: 0,
          z: 0
        },
        DE = [UE.x, UE.y, UE.z].map((EE => Math.floor(EE / oE))),
        qE = OE.chunkData.map((EE => ({
          x: EE.x + DE[0],
          y: EE.y + DE[1],
          z: EE.z + DE[2],
          rle: EE.rle
        }))),
        CE = new Map;
      for (const [pE, cE] of qE.entries()) {
        const EE = new Uint16Array(oE ** 3);
        lE.decode(cE.rle, EE), CE.set(`${cE.x},${cE.y},${cE.z}`, EE), pE % AE === AE - 1 && await hE()
      }
      const IE = (EE, mE, XE) => EE * oE * oE + mE * oE + XE,
        PE = (EE, mE, XE) => {
          var uE, OE;
          const pE = Math.floor(EE / oE),
            lE = Math.floor(mE / oE),
            UE = Math.floor(XE / oE);
          return null !== (uE = null === (OE = CE.get(`${pE},${lE},${UE}`)) || void 0 === OE ? void 0 : OE[IE(EE - pE * oE, mE - lE * oE, XE - UE * oE)]) && void 0 !== uE ? uE : 0
        },
        TE = new Map,
        yE = [],
        HE = [];
      for (const [pE, lE] of qE.entries()) {
        const EE = CE.get(`${lE.x},${lE.y},${lE.z}`),
          XE = [lE.x * oE, lE.y * oE, lE.z * oE],
          uE = (mE, uE, OE) => mE < 0 || uE < 0 || OE < 0 || mE >= oE || uE >= oE || OE >= oE ? PE(XE[0] + mE, XE[1] + uE, XE[2] + OE) : EE[IE(mE, uE, OE)],
          OE = `${lE.x},${lE.z}`;
        let UE = TE.get(OE);
        void 0 === UE && (UE = {
          chunkX: lE.x,
          chunkZ: lE.z,
          heights: new Int32Array(oE * oE).fill(JE),
          colours: new Uint8Array(oE * oE * 3)
        }, TE.set(OE, UE));
        for (let pE = 0; pE < oE; pE++)
          for (let OE = 0; OE < oE; OE++)
            for (let lE = 0; lE < oE; lE++) {
              const DE = EE[IE(pE, OE, lE)];
              if (0 === DE) continue;
              const qE = XE[0] + pE,
                CE = XE[1] + OE,
                cE = XE[2] + lE,
                LE = mE(DE);
              if (null === LE) continue;
              const ME = lE * oE + pE;
              CE > UE.heights[ME] && (UE.heights[ME] = CE, UE.colours.set(LE, 3 * ME));
              !bE(DE) && (bE(uE(pE + 1, OE, lE)) || bE(uE(pE - 1, OE, lE)) || bE(uE(pE, OE + 1, lE)) || bE(uE(pE, OE - 1, lE)) || bE(uE(pE, OE, lE + 1)) || bE(uE(pE, OE, lE - 1))) && (yE.push(qE, CE, cE), HE.push(LE[0], LE[1], LE[2]))
            }
        pE % AE === AE - 1 && await hE()
      }
      if (0 === yE.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: OE.name,
        surface: {
          positions: Int32Array.from(yE),
          colours: Uint8Array.from(HE),
          count: yE.length / 3
        },
        columnTops: [...TE.values()]
      }
    }

    function bE(EE) {
      if (0 === EE) return !0;
      const mE = DE.f[EE];
      return void 0 === mE || mE.Oc || mE.transTex || !1 === mE.solid
    }

    function HE(EE) {
      let mE = 1 / 0,
        XE = -1 / 0,
        uE = 1 / 0,
        OE = -1 / 0;
      for (const {
          chunkX: ME,
          chunkZ: eE,
          heights: AE
        }
        of EE) AE.forEach(((EE, pE) => {
        if (EE === JE) return;
        const lE = ME * oE + pE % oE,
          UE = eE * oE + Math.floor(pE / oE);
        mE = Math.min(mE, lE), XE = Math.max(XE, lE), uE = Math.min(uE, UE), OE = Math.max(OE, UE)
      }));
      const pE = XE - mE + 1,
        lE = OE - uE + 1,
        UE = Math.max(1, Math.ceil(pE / PE), Math.ceil(lE / PE)),
        DE = Math.ceil(pE / UE),
        qE = Math.ceil(lE / UE),
        CE = document.createElement("canvas");
      CE.width = DE, CE.height = qE;
      const IE = CE.getContext("2d");
      if (!IE) throw new Error("Couldn't draw the schematic from above.");
      const cE = IE.createImageData(DE, qE),
        LE = new Int32Array(DE * qE).fill(JE);
      for (const {
          chunkX: ME,
          chunkZ: eE,
          heights: AE,
          colours: PE
        }
        of EE) AE.forEach(((EE, mE) => {
        const OE = ME * oE + mE % oE,
          pE = eE * oE + Math.floor(mE / oE),
          lE = Math.floor((pE - uE) / UE) * DE + Math.floor((XE - OE) / UE);
        EE === JE || EE <= LE[lE] || (LE[lE] = EE, cE.data.set(PE.subarray(3 * mE, 3 * mE + 3), 4 * lE), cE.data[4 * lE + 3] = 255)
      }));
      return IE.putImageData(cE, 0, 0), {
        maxX: XE,
        minZ: uE,
        width: DE * UE,
        depth: qE * UE,
        canvas: CE
      }
    }

    function hE() {
      return new Promise((EE => {
        setTimeout(EE, 0)
      }))
    }
  },
  42851: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(42857);
    async function OE() {
      const {
        averageColors: EE
      } = await XE.e(9).then((() => XE(39106)));
      return new uE.b(EE)
    }
  },
  42857: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => lE
    });
    var uE = XE(9704);
    const OE = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      pE = [150, 150, 150],
      lE = -2147483648;
    class UE {
      constructor(EE) {
        this.averages = EE, this.byId = new Map
      }
      get(EE) {
        var mE, XE, lE, UE, DE;
        const qE = this.byId.get(EE);
        if (void 0 !== qE) return qE;
        const CE = null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "",
          IE = CE.split("|")[0],
          cE = null !== (lE = this.averages[CE]) && void 0 !== lE ? lE : this.averages[IE],
          LE = null !== (UE = null !== (DE = null === cE || void 0 === cE ? void 0 : cE[0]) && void 0 !== DE ? DE : OE[IE]) && void 0 !== UE ? UE : 0 === (null === cE || void 0 === cE ? void 0 : cE.length) ? null : pE;
        return this.byId.set(EE, LE), LE
      }
      getDrawnIds() {
        const EE = new Uint8Array(65536);
        for (let mE = 1; mE < 65536; mE++) void 0 !== uE.f[mE] && null !== this.get(mE) && (EE[mE] = 1);
        return EE
      }
      drawPixel(EE, mE, XE, uE, OE, pE) {
        const UE = function(EE, mE, XE) {
            const uE = EE - mE + (EE - XE);
            return Math.max(.65, Math.min(1.2, .97 + .055 * uE))
          }(uE, OE === lE ? uE : OE, pE === lE ? uE : pE),
          DE = this.get(XE);
        EE[mE] = DE[0] * UE, EE[mE + 1] = DE[1] * UE, EE[mE + 2] = DE[2] * UE, EE[mE + 3] = 255
      }
    }
  },
  9813: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => pE
    });
    var uE = XE(9741);
    const OE = "Air",
      pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);