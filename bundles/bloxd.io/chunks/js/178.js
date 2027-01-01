export const id = 178;
export const ids = [178];
export const modules = {
  44036: (CC, FC, zC) => {
    var IC = zC(44041);

    function wC(CC) {
      for (var FC, zC, wC = 0, cC = CC.length, gC = 0; gC < CC.length;) {
        for (FC = CC[gC], zC = 0; gC < cC && CC[gC] === FC;) ++gC, ++zC;
        wC += IC.log2(zC) / 7 | 0, wC += IC.log2(FC >>> 0) / 7 | 0, wC += 2
      }
      return wC
    }
    FC.size = wC, FC.encode = function(CC, FC) {
      FC || (FC = new Uint8Array(wC(CC)));
      for (var zC, IC, cC = 0, gC = FC.length, yC = 0; yC < CC.length;) {
        for (zC = CC[yC], IC = 0; yC < CC.length && CC[yC] === zC;) ++yC, ++IC;
        for (; cC < gC && IC >= 128;) FC[cC++] = 128 + (127 & IC), IC >>>= 7;
        if (cC >= gC) throw new Error("RLE buffer overflow");
        for (FC[cC++] = IC, zC >>>= 0; cC < gC && zC >= 128;) FC[cC++] = 128 + (127 & zC), zC >>>= 7;
        if (cC >= gC) throw new Error("RLE buffer overflow");
        FC[cC++] = zC
      }
      return FC
    }, FC.decode = function(CC, FC) {
      for (var zC, IC, wC, cC, gC = FC.length, yC = CC.length, kC = 0, GC = 0; GC < yC;) {
        for (zC = 0, IC = 0; GC < yC && CC[GC] >= 128;) zC += (127 & CC[GC++]) << IC, IC += 7;
        if (zC += CC[GC++] << IC, GC >= yC) throw new Error("RLE buffer underrun");
        if (kC + zC > gC) throw new Error("Chunk buffer overflow");
        for (wC = 0, IC = 0; GC < yC && CC[GC] >= 128;) wC += (127 & CC[GC++]) << IC, IC += 7;
        if (GC >= yC) throw new Error("RLE buffer underrun");
        for (wC += CC[GC++] << IC, cC = 0; cC < zC; ++cC) FC[kC++] = wC
      }
      return FC
    }
  },
  44041: (CC, FC) => {
    function zC(CC) {
      var FC = 32;
      return (CC &= -CC) && FC--, 65535 & CC && (FC -= 16), 16711935 & CC && (FC -= 8), 252645135 & CC && (FC -= 4), 858993459 & CC && (FC -= 2), 1431655765 & CC && (FC -= 1), FC
    }
    FC.INT_BITS = 32, FC.INT_MAX = 2147483647, FC.INT_MIN = -1 << 31, FC.sign = function(CC) {
      return (CC > 0) - (CC < 0)
    }, FC.abs = function(CC) {
      var FC = CC >> 31;
      return (CC ^ FC) - FC
    }, FC.min = function(CC, FC) {
      return FC ^ (CC ^ FC) & -(CC < FC)
    }, FC.max = function(CC, FC) {
      return CC ^ (CC ^ FC) & -(CC < FC)
    }, FC.isPow2 = function(CC) {
      return !(CC & CC - 1) && !!CC
    }, FC.log2 = function(CC) {
      var FC, zC;
      return FC = (CC > 65535) << 4, FC |= zC = ((CC >>>= FC) > 255) << 3, FC |= zC = ((CC >>>= zC) > 15) << 2, (FC |= zC = ((CC >>>= zC) > 3) << 1) | (CC >>>= zC) >> 1
    }, FC.log10 = function(CC) {
      return CC >= 1e9 ? 9 : CC >= 1e8 ? 8 : CC >= 1e7 ? 7 : CC >= 1e6 ? 6 : CC >= 1e5 ? 5 : CC >= 1e4 ? 4 : CC >= 1e3 ? 3 : CC >= 100 ? 2 : CC >= 10 ? 1 : 0
    }, FC.popCount = function(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }, FC.countTrailingZeros = zC, FC.nextPow2 = function(CC) {
      return CC += 0 === CC, --CC, CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) + 1
    }, FC.prevPow2 = function(CC) {
      return CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) - (CC >>> 1)
    }, FC.parity = function(CC) {
      return CC ^= CC >>> 16, CC ^= CC >>> 8, CC ^= CC >>> 4, 27030 >>> (CC &= 15) & 1
    };
    var IC = new Array(256);
    ! function(CC) {
      for (var FC = 0; FC < 256; ++FC) {
        var zC = FC,
          IC = FC,
          wC = 7;
        for (zC >>>= 1; zC; zC >>>= 1) IC <<= 1, IC |= 1 & zC, --wC;
        CC[FC] = IC << wC & 255
      }
    }(IC), FC.reverse = function(CC) {
      return IC[255 & CC] << 24 | IC[CC >>> 8 & 255] << 16 | IC[CC >>> 16 & 255] << 8 | IC[CC >>> 24 & 255]
    }, FC.interleave2 = function(CC, FC) {
      return (CC = 1431655765 & ((CC = 858993459 & ((CC = 252645135 & ((CC = 16711935 & ((CC &= 65535) | CC << 8)) | CC << 4)) | CC << 2)) | CC << 1)) | (FC = 1431655765 & ((FC = 858993459 & ((FC = 252645135 & ((FC = 16711935 & ((FC &= 65535) | FC << 8)) | FC << 4)) | FC << 2)) | FC << 1)) << 1
    }, FC.deinterleave2 = function(CC, FC) {
      return (CC = 65535 & ((CC = 16711935 & ((CC = 252645135 & ((CC = 858993459 & ((CC = CC >>> FC & 1431655765) | CC >>> 1)) | CC >>> 2)) | CC >>> 4)) | CC >>> 16)) << 16 >> 16
    }, FC.interleave3 = function(CC, FC, zC) {
      return CC = 1227133513 & ((CC = 3272356035 & ((CC = 251719695 & ((CC = 4278190335 & ((CC &= 1023) | CC << 16)) | CC << 8)) | CC << 4)) | CC << 2), (CC |= (FC = 1227133513 & ((FC = 3272356035 & ((FC = 251719695 & ((FC = 4278190335 & ((FC &= 1023) | FC << 16)) | FC << 8)) | FC << 4)) | FC << 2)) << 1) | (zC = 1227133513 & ((zC = 3272356035 & ((zC = 251719695 & ((zC = 4278190335 & ((zC &= 1023) | zC << 16)) | zC << 8)) | zC << 4)) | zC << 2)) << 2
    }, FC.deinterleave3 = function(CC, FC) {
      return (CC = 1023 & ((CC = 4278190335 & ((CC = 251719695 & ((CC = 3272356035 & ((CC = CC >>> FC & 1227133513) | CC >>> 2)) | CC >>> 4)) | CC >>> 8)) | CC >>> 16)) << 22 >> 22
    }, FC.nextCombination = function(CC) {
      var FC = CC | CC - 1;
      return FC + 1 | (~FC & -~FC) - 1 >>> zC(CC) + 1
    }
  },
  44029: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      emptyColumnHeight: () => UC,
      loadHeatmapSchematic: () => SC,
      readSchematicBlocks: () => PC
    });
    var IC = zC(4305),
      wC = zC.n(IC),
      cC = zC(4263),
      gC = zC(44036),
      yC = zC(990),
      kC = zC(10683),
      GC = zC(44045);
    const vC = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      pC = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: vC
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: vC
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...vC, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      nC = wC().Type.forSchema({
        type: "record",
        fields: pC
      }),
      MC = wC().Type.forSchema({
        type: "record",
        fields: [...pC, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...vC, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: vC
          }
        }]
      }),
      NC = 2,
      iC = 6,
      tC = 16,
      JC = 4096,
      fC = yC.j.yn,
      UC = -2147483648;
    async function SC(CC) {
      const FC = await (0, GC.c)(),
        zC = await PC(new Uint8Array(await CC.arrayBuffer()), (CC => FC.get(CC)));
      return {
        surface: zC.surface,
        topDown: VC(zC.columnTops)
      }
    }
    async function PC(CC, FC) {
      var zC;
      if (CC.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const IC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength).getUint32(0, !0);
      if (IC > iC) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const wC = (IC >= NC ? MC : nC).decode(cC.jp.from(CC.subarray(4)), 0).value;
      if (!wC) throw new Error("The file isn't a schematic.");
      if (0 === wC.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const yC = null !== (zC = wC.pasteOffset) && void 0 !== zC ? zC : {
          x: 0,
          y: 0,
          z: 0
        },
        kC = [yC.x, yC.y, yC.z].map((CC => Math.floor(CC / fC))),
        GC = wC.chunkData.map((CC => ({
          x: CC.x + kC[0],
          y: CC.y + kC[1],
          z: CC.z + kC[2],
          rle: CC.rle
        }))),
        vC = new Map;
      for (const [cC, nC] of GC.entries()) {
        const CC = new Uint16Array(fC ** 3);
        gC.decode(nC.rle, CC), vC.set(`${nC.x},${nC.y},${nC.z}`, CC), cC % tC === tC - 1 && await aC()
      }
      const pC = (CC, FC, zC) => CC * fC * fC + FC * fC + zC,
        JC = (CC, FC, zC) => {
          var IC, wC;
          const cC = Math.floor(CC / fC),
            gC = Math.floor(FC / fC),
            yC = Math.floor(zC / fC);
          return null !== (IC = null === (wC = vC.get(`${cC},${gC},${yC}`)) || void 0 === wC ? void 0 : wC[pC(CC - cC * fC, FC - gC * fC, zC - yC * fC)]) && void 0 !== IC ? IC : 0
        },
        SC = new Map,
        PC = [],
        VC = [];
      for (const [cC, gC] of GC.entries()) {
        const CC = vC.get(`${gC.x},${gC.y},${gC.z}`),
          zC = [gC.x * fC, gC.y * fC, gC.z * fC],
          IC = (FC, IC, wC) => FC < 0 || IC < 0 || wC < 0 || FC >= fC || IC >= fC || wC >= fC ? JC(zC[0] + FC, zC[1] + IC, zC[2] + wC) : CC[pC(FC, IC, wC)],
          wC = `${gC.x},${gC.z}`;
        let yC = SC.get(wC);
        void 0 === yC && (yC = {
          chunkX: gC.x,
          chunkZ: gC.z,
          heights: new Int32Array(fC * fC).fill(UC),
          colours: new Uint8Array(fC * fC * 3)
        }, SC.set(wC, yC));
        for (let cC = 0; cC < fC; cC++)
          for (let wC = 0; wC < fC; wC++)
            for (let gC = 0; gC < fC; gC++) {
              const kC = CC[pC(cC, wC, gC)];
              if (0 === kC) continue;
              const GC = zC[0] + cC,
                vC = zC[1] + wC,
                nC = zC[2] + gC,
                MC = FC(kC);
              if (null === MC) continue;
              const NC = gC * fC + cC;
              vC > yC.heights[NC] && (yC.heights[NC] = vC, yC.colours.set(MC, 3 * NC));
              !WC(kC) && (WC(IC(cC + 1, wC, gC)) || WC(IC(cC - 1, wC, gC)) || WC(IC(cC, wC + 1, gC)) || WC(IC(cC, wC - 1, gC)) || WC(IC(cC, wC, gC + 1)) || WC(IC(cC, wC, gC - 1))) && (PC.push(GC, vC, nC), VC.push(MC[0], MC[1], MC[2]))
            }
        cC % tC === tC - 1 && await aC()
      }
      if (0 === PC.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: wC.name,
        surface: {
          positions: Int32Array.from(PC),
          colours: Uint8Array.from(VC),
          count: PC.length / 3
        },
        columnTops: [...SC.values()]
      }
    }

    function WC(CC) {
      if (0 === CC) return !0;
      const FC = kC.h[CC];
      return void 0 === FC || FC.dn || FC.transTex || !1 === FC.solid
    }

    function VC(CC) {
      let FC = 1 / 0,
        zC = -1 / 0,
        IC = 1 / 0,
        wC = -1 / 0;
      for (const {
          chunkX: NC,
          chunkZ: iC,
          heights: tC
        }
        of CC) tC.forEach(((CC, cC) => {
        if (CC === UC) return;
        const gC = NC * fC + cC % fC,
          yC = iC * fC + Math.floor(cC / fC);
        FC = Math.min(FC, gC), zC = Math.max(zC, gC), IC = Math.min(IC, yC), wC = Math.max(wC, yC)
      }));
      const cC = zC - FC + 1,
        gC = wC - IC + 1,
        yC = Math.max(1, Math.ceil(cC / JC), Math.ceil(gC / JC)),
        kC = Math.ceil(cC / yC),
        GC = Math.ceil(gC / yC),
        vC = document.createElement("canvas");
      vC.width = kC, vC.height = GC;
      const pC = vC.getContext("2d");
      if (!pC) throw new Error("Couldn't draw the schematic from above.");
      const nC = pC.createImageData(kC, GC),
        MC = new Int32Array(kC * GC).fill(UC);
      for (const {
          chunkX: NC,
          chunkZ: iC,
          heights: tC,
          colours: JC
        }
        of CC) tC.forEach(((CC, FC) => {
        const wC = NC * fC + FC % fC,
          cC = iC * fC + Math.floor(FC / fC),
          gC = Math.floor((cC - IC) / yC) * kC + Math.floor((zC - wC) / yC);
        CC === UC || CC <= MC[gC] || (MC[gC] = CC, nC.data.set(JC.subarray(3 * FC, 3 * FC + 3), 4 * gC), nC.data[4 * gC + 3] = 255)
      }));
      return pC.putImageData(nC, 0, 0), {
        maxX: zC,
        minZ: IC,
        width: kC * yC,
        depth: GC * yC,
        canvas: vC
      }
    }

    function aC() {
      return new Promise((CC => {
        setTimeout(CC, 0)
      }))
    }
  },
  44045: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(44053);
    async function wC() {
      const {
        averageColors: CC
      } = await zC.e(9).then((() => zC(40297)));
      return new IC.d(CC)
    }
  },
  44053: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => yC
    });
    var IC = zC(10683);

    function wC(CC, FC, zC) {
      const IC = CC - FC + (CC - zC);
      return Math.max(.65, Math.min(1.2, .97 + .055 * IC))
    }
    const cC = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      gC = [150, 150, 150],
      yC = -2147483648;
    class kC {
      constructor(CC) {
        this.averages = CC, this.byId = new Map
      }
      get(CC) {
        var FC, zC, wC, yC, kC;
        const GC = this.byId.get(CC);
        if (void 0 !== GC) return GC;
        const vC = null !== (FC = null === (zC = IC.h[CC]) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : "",
          pC = vC.split("|")[0],
          nC = null !== (wC = this.averages[vC]) && void 0 !== wC ? wC : this.averages[pC],
          MC = null !== (yC = null !== (kC = null === nC || void 0 === nC ? void 0 : nC[0]) && void 0 !== kC ? kC : cC[pC]) && void 0 !== yC ? yC : 0 === (null === nC || void 0 === nC ? void 0 : nC.length) ? null : gC;
        return this.byId.set(CC, MC), MC
      }
      getDrawnIds() {
        const CC = new Uint8Array(65536);
        for (let FC = 1; FC < 65536; FC++) void 0 !== IC.h[FC] && null !== this.get(FC) && (CC[FC] = 1);
        return CC
      }
      drawPixel(CC, FC, zC, IC, cC, gC) {
        const kC = wC(IC, cC === yC ? IC : cC, gC === yC ? IC : gC),
          GC = this.get(zC);
        CC[FC] = GC[0] * kC, CC[FC + 1] = GC[1] * kC, CC[FC + 2] = GC[2] * kC, CC[FC + 3] = 255
      }
    }
  },
  10830: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    var IC = zC(10723);
    const wC = "Air",
      cC = new IC.f(wC, 0, "", (0, IC.s)(""))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);