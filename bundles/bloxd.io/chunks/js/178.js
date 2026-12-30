export const id = 178;
export const ids = [178];
export const modules = {
  44034: (DD, ED, aD) => {
    var cD = aD(44040);

    function mD(DD) {
      for (var ED, aD, mD = 0, kD = DD.length, TD = 0; TD < DD.length;) {
        for (ED = DD[TD], aD = 0; TD < kD && DD[TD] === ED;) ++TD, ++aD;
        mD += cD.log2(aD) / 7 | 0, mD += cD.log2(ED >>> 0) / 7 | 0, mD += 2
      }
      return mD
    }
    ED.size = mD, ED.encode = function(DD, ED) {
      ED || (ED = new Uint8Array(mD(DD)));
      for (var aD, cD, kD = 0, TD = ED.length, vD = 0; vD < DD.length;) {
        for (aD = DD[vD], cD = 0; vD < DD.length && DD[vD] === aD;) ++vD, ++cD;
        for (; kD < TD && cD >= 128;) ED[kD++] = 128 + (127 & cD), cD >>>= 7;
        if (kD >= TD) throw new Error("RLE buffer overflow");
        for (ED[kD++] = cD, aD >>>= 0; kD < TD && aD >= 128;) ED[kD++] = 128 + (127 & aD), aD >>>= 7;
        if (kD >= TD) throw new Error("RLE buffer overflow");
        ED[kD++] = aD
      }
      return ED
    }, ED.decode = function(DD, ED) {
      for (var aD, cD, mD, kD, TD = ED.length, vD = DD.length, nD = 0, sD = 0; sD < vD;) {
        for (aD = 0, cD = 0; sD < vD && DD[sD] >= 128;) aD += (127 & DD[sD++]) << cD, cD += 7;
        if (aD += DD[sD++] << cD, sD >= vD) throw new Error("RLE buffer underrun");
        if (nD + aD > TD) throw new Error("Chunk buffer overflow");
        for (mD = 0, cD = 0; sD < vD && DD[sD] >= 128;) mD += (127 & DD[sD++]) << cD, cD += 7;
        if (sD >= vD) throw new Error("RLE buffer underrun");
        for (mD += DD[sD++] << cD, kD = 0; kD < aD; ++kD) ED[nD++] = mD
      }
      return ED
    }
  },
  44040: (DD, ED) => {
    function aD(DD) {
      var ED = 32;
      return (DD &= -DD) && ED--, 65535 & DD && (ED -= 16), 16711935 & DD && (ED -= 8), 252645135 & DD && (ED -= 4), 858993459 & DD && (ED -= 2), 1431655765 & DD && (ED -= 1), ED
    }
    ED.INT_BITS = 32, ED.INT_MAX = 2147483647, ED.INT_MIN = -1 << 31, ED.sign = function(DD) {
      return (DD > 0) - (DD < 0)
    }, ED.abs = function(DD) {
      var ED = DD >> 31;
      return (DD ^ ED) - ED
    }, ED.min = function(DD, ED) {
      return ED ^ (DD ^ ED) & -(DD < ED)
    }, ED.max = function(DD, ED) {
      return DD ^ (DD ^ ED) & -(DD < ED)
    }, ED.isPow2 = function(DD) {
      return !(DD & DD - 1) && !!DD
    }, ED.log2 = function(DD) {
      var ED, aD;
      return ED = (DD > 65535) << 4, ED |= aD = ((DD >>>= ED) > 255) << 3, ED |= aD = ((DD >>>= aD) > 15) << 2, (ED |= aD = ((DD >>>= aD) > 3) << 1) | (DD >>>= aD) >> 1
    }, ED.log10 = function(DD) {
      return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
    }, ED.popCount = function(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }, ED.countTrailingZeros = aD, ED.nextPow2 = function(DD) {
      return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
    }, ED.prevPow2 = function(DD) {
      return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
    }, ED.parity = function(DD) {
      return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
    };
    var cD = new Array(256);
    ! function(DD) {
      for (var ED = 0; ED < 256; ++ED) {
        var aD = ED,
          cD = ED,
          mD = 7;
        for (aD >>>= 1; aD; aD >>>= 1) cD <<= 1, cD |= 1 & aD, --mD;
        DD[ED] = cD << mD & 255
      }
    }(cD), ED.reverse = function(DD) {
      return cD[255 & DD] << 24 | cD[DD >>> 8 & 255] << 16 | cD[DD >>> 16 & 255] << 8 | cD[DD >>> 24 & 255]
    }, ED.interleave2 = function(DD, ED) {
      return (DD = 1431655765 & ((DD = 858993459 & ((DD = 252645135 & ((DD = 16711935 & ((DD &= 65535) | DD << 8)) | DD << 4)) | DD << 2)) | DD << 1)) | (ED = 1431655765 & ((ED = 858993459 & ((ED = 252645135 & ((ED = 16711935 & ((ED &= 65535) | ED << 8)) | ED << 4)) | ED << 2)) | ED << 1)) << 1
    }, ED.deinterleave2 = function(DD, ED) {
      return (DD = 65535 & ((DD = 16711935 & ((DD = 252645135 & ((DD = 858993459 & ((DD = DD >>> ED & 1431655765) | DD >>> 1)) | DD >>> 2)) | DD >>> 4)) | DD >>> 16)) << 16 >> 16
    }, ED.interleave3 = function(DD, ED, aD) {
      return DD = 1227133513 & ((DD = 3272356035 & ((DD = 251719695 & ((DD = 4278190335 & ((DD &= 1023) | DD << 16)) | DD << 8)) | DD << 4)) | DD << 2), (DD |= (ED = 1227133513 & ((ED = 3272356035 & ((ED = 251719695 & ((ED = 4278190335 & ((ED &= 1023) | ED << 16)) | ED << 8)) | ED << 4)) | ED << 2)) << 1) | (aD = 1227133513 & ((aD = 3272356035 & ((aD = 251719695 & ((aD = 4278190335 & ((aD &= 1023) | aD << 16)) | aD << 8)) | aD << 4)) | aD << 2)) << 2
    }, ED.deinterleave3 = function(DD, ED) {
      return (DD = 1023 & ((DD = 4278190335 & ((DD = 251719695 & ((DD = 3272356035 & ((DD = DD >>> ED & 1227133513) | DD >>> 2)) | DD >>> 4)) | DD >>> 8)) | DD >>> 16)) << 22 >> 22
    }, ED.nextCombination = function(DD) {
      var ED = DD | DD - 1;
      return ED + 1 | (~ED & -~ED) - 1 >>> aD(DD) + 1
    }
  },
  44027: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      emptyColumnHeight: () => bD,
      loadHeatmapSchematic: () => WD,
      readSchematicBlocks: () => wD
    });
    var cD = aD(4208),
      mD = aD.n(cD),
      kD = aD(4174),
      TD = aD(44034),
      vD = aD(879),
      nD = aD(10504),
      sD = aD(44046);
    const ID = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      uD = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: ID
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: ID
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...ID, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      yD = mD().Type.forSchema({
        type: "record",
        fields: uD
      }),
      SD = mD().Type.forSchema({
        type: "record",
        fields: [...uD, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...ID, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: ID
          }
        }]
      }),
      CD = 2,
      FD = 6,
      jD = 16,
      VD = 4096,
      eD = vD.f.Sy,
      bD = -2147483648;
    async function WD(DD) {
      const ED = await (0, sD.e)(),
        aD = await wD(new Uint8Array(await DD.arrayBuffer()), (DD => ED.get(DD)));
      return {
        surface: aD.surface,
        topDown: AD(aD.columnTops)
      }
    }
    async function wD(DD, ED) {
      var aD;
      if (DD.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const cD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength).getUint32(0, !0);
      if (cD > FD) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const mD = (cD >= CD ? SD : yD).decode(kD.du.from(DD.subarray(4)), 0).value;
      if (!mD) throw new Error("The file isn't a schematic.");
      if (0 === mD.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const vD = null !== (aD = mD.pasteOffset) && void 0 !== aD ? aD : {
          x: 0,
          y: 0,
          z: 0
        },
        nD = [vD.x, vD.y, vD.z].map((DD => Math.floor(DD / eD))),
        sD = mD.chunkData.map((DD => ({
          x: DD.x + nD[0],
          y: DD.y + nD[1],
          z: DD.z + nD[2],
          rle: DD.rle
        }))),
        ID = new Map;
      for (const [kD, yD] of sD.entries()) {
        const DD = new Uint16Array(eD ** 3);
        TD.decode(yD.rle, DD), ID.set(`${yD.x},${yD.y},${yD.z}`, DD), kD % jD === jD - 1 && await PD()
      }
      const uD = (DD, ED, aD) => DD * eD * eD + ED * eD + aD,
        VD = (DD, ED, aD) => {
          var cD, mD;
          const kD = Math.floor(DD / eD),
            TD = Math.floor(ED / eD),
            vD = Math.floor(aD / eD);
          return null !== (cD = null === (mD = ID.get(`${kD},${TD},${vD}`)) || void 0 === mD ? void 0 : mD[uD(DD - kD * eD, ED - TD * eD, aD - vD * eD)]) && void 0 !== cD ? cD : 0
        },
        WD = new Map,
        wD = [],
        AD = [];
      for (const [kD, TD] of sD.entries()) {
        const DD = ID.get(`${TD.x},${TD.y},${TD.z}`),
          aD = [TD.x * eD, TD.y * eD, TD.z * eD],
          cD = (ED, cD, mD) => ED < 0 || cD < 0 || mD < 0 || ED >= eD || cD >= eD || mD >= eD ? VD(aD[0] + ED, aD[1] + cD, aD[2] + mD) : DD[uD(ED, cD, mD)],
          mD = `${TD.x},${TD.z}`;
        let vD = WD.get(mD);
        void 0 === vD && (vD = {
          chunkX: TD.x,
          chunkZ: TD.z,
          heights: new Int32Array(eD * eD).fill(bD),
          colours: new Uint8Array(eD * eD * 3)
        }, WD.set(mD, vD));
        for (let kD = 0; kD < eD; kD++)
          for (let mD = 0; mD < eD; mD++)
            for (let TD = 0; TD < eD; TD++) {
              const nD = DD[uD(kD, mD, TD)];
              if (0 === nD) continue;
              const sD = aD[0] + kD,
                ID = aD[1] + mD,
                yD = aD[2] + TD,
                SD = ED(nD);
              if (null === SD) continue;
              const CD = TD * eD + kD;
              ID > vD.heights[CD] && (vD.heights[CD] = ID, vD.colours.set(SD, 3 * CD));
              !MD(nD) && (MD(cD(kD + 1, mD, TD)) || MD(cD(kD - 1, mD, TD)) || MD(cD(kD, mD + 1, TD)) || MD(cD(kD, mD - 1, TD)) || MD(cD(kD, mD, TD + 1)) || MD(cD(kD, mD, TD - 1))) && (wD.push(sD, ID, yD), AD.push(SD[0], SD[1], SD[2]))
            }
        kD % jD === jD - 1 && await PD()
      }
      if (0 === wD.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: mD.name,
        surface: {
          positions: Int32Array.from(wD),
          colours: Uint8Array.from(AD),
          count: wD.length / 3
        },
        columnTops: [...WD.values()]
      }
    }

    function MD(DD) {
      if (0 === DD) return !0;
      const ED = nD.m[DD];
      return void 0 === ED || ED.xy || ED.transTex || !1 === ED.solid
    }

    function AD(DD) {
      let ED = 1 / 0,
        aD = -1 / 0,
        cD = 1 / 0,
        mD = -1 / 0;
      for (const {
          chunkX: CD,
          chunkZ: FD,
          heights: jD
        }
        of DD) jD.forEach(((DD, kD) => {
        if (DD === bD) return;
        const TD = CD * eD + kD % eD,
          vD = FD * eD + Math.floor(kD / eD);
        ED = Math.min(ED, TD), aD = Math.max(aD, TD), cD = Math.min(cD, vD), mD = Math.max(mD, vD)
      }));
      const kD = aD - ED + 1,
        TD = mD - cD + 1,
        vD = Math.max(1, Math.ceil(kD / VD), Math.ceil(TD / VD)),
        nD = Math.ceil(kD / vD),
        sD = Math.ceil(TD / vD),
        ID = document.createElement("canvas");
      ID.width = nD, ID.height = sD;
      const uD = ID.getContext("2d");
      if (!uD) throw new Error("Couldn't draw the schematic from above.");
      const yD = uD.createImageData(nD, sD),
        SD = new Int32Array(nD * sD).fill(bD);
      for (const {
          chunkX: CD,
          chunkZ: FD,
          heights: jD,
          colours: VD
        }
        of DD) jD.forEach(((DD, ED) => {
        const mD = CD * eD + ED % eD,
          kD = FD * eD + Math.floor(ED / eD),
          TD = Math.floor((kD - cD) / vD) * nD + Math.floor((aD - mD) / vD);
        DD === bD || DD <= SD[TD] || (SD[TD] = DD, yD.data.set(VD.subarray(3 * ED, 3 * ED + 3), 4 * TD), yD.data[4 * TD + 3] = 255)
      }));
      return uD.putImageData(yD, 0, 0), {
        maxX: aD,
        minZ: cD,
        width: nD * vD,
        depth: sD * vD,
        canvas: ID
      }
    }

    function PD() {
      return new Promise((DD => {
        setTimeout(DD, 0)
      }))
    }
  },
  44046: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(44052);
    async function mD() {
      const {
        averageColors: DD
      } = await aD.e(9).then((() => aD(40331)));
      return new cD.b(DD)
    }
  },
  44052: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      f: () => TD
    });
    var cD = aD(10504);
    const mD = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      kD = [150, 150, 150],
      TD = -2147483648;
    class vD {
      constructor(DD) {
        this.averages = DD, this.byId = new Map
      }
      get(DD) {
        var ED, aD, TD, vD, nD;
        const sD = this.byId.get(DD);
        if (void 0 !== sD) return sD;
        const ID = null !== (ED = null === (aD = cD.m[DD]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : "",
          uD = ID.split("|")[0],
          yD = null !== (TD = this.averages[ID]) && void 0 !== TD ? TD : this.averages[uD],
          SD = null !== (vD = null !== (nD = null === yD || void 0 === yD ? void 0 : yD[0]) && void 0 !== nD ? nD : mD[uD]) && void 0 !== vD ? vD : 0 === (null === yD || void 0 === yD ? void 0 : yD.length) ? null : kD;
        return this.byId.set(DD, SD), SD
      }
      getDrawnIds() {
        const DD = new Uint8Array(65536);
        for (let ED = 1; ED < 65536; ED++) void 0 !== cD.m[ED] && null !== this.get(ED) && (DD[ED] = 1);
        return DD
      }
      drawPixel(DD, ED, aD, cD, mD, kD) {
        const vD = function(DD, ED, aD) {
            const cD = DD - ED + (DD - aD);
            return Math.max(.65, Math.min(1.2, .97 + .055 * cD))
          }(cD, mD === TD ? cD : mD, kD === TD ? cD : kD),
          nD = this.get(aD);
        DD[ED] = nD[0] * vD, DD[ED + 1] = nD[1] * vD, DD[ED + 2] = nD[2] * vD, DD[ED + 3] = 255
      }
    }
  },
  10632: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD
    });
    var cD = aD(10551);
    const mD = "Air",
      kD = new cD.f(mD, 0, "", (0, cD.k)(""))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);