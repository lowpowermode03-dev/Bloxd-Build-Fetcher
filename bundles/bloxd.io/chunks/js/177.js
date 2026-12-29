export const id = 177;
export const ids = [177];
export const modules = {
  43695: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      emptyColumnHeight: () => mh,
      loadHeatmapSchematic: () => wh,
      readSchematicBlocks: () => lh
    });
    var xh = Bh(4111),
      Vh = Bh.n(xh),
      kh = Bh(4069),
      Oh = Bh(43702),
      vh = Bh(889),
      Zh = Bh(10287),
      Rh = Bh(43713);
    const nh = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      oh = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: nh
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: nh
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...nh, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Wh = Vh().Type.forSchema({
        type: "record",
        fields: oh
      }),
      Th = Vh().Type.forSchema({
        type: "record",
        fields: [...oh, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...nh, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: nh
          }
        }]
      }),
      Hh = 2,
      th = 6,
      fh = 16,
      Xh = 4096,
      Kh = vh.l.KW,
      mh = -2147483648;
    async function wh(hh) {
      const bh = await (0, Rh.d)(),
        Bh = await lh(new Uint8Array(await hh.arrayBuffer()), (hh => bh.get(hh)));
      return {
        surface: Bh.surface,
        topDown: ih(Bh.columnTops)
      }
    }
    async function lh(hh, bh) {
      var Bh;
      if (hh.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const xh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength).getUint32(0, !0);
      if (xh > th) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Vh = (xh >= Hh ? Th : Wh).decode(kh.vW.from(hh.subarray(4)), 0).value;
      if (!Vh) throw new Error("The file isn't a schematic.");
      if (0 === Vh.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const vh = null !== (Bh = Vh.pasteOffset) && void 0 !== Bh ? Bh : {
          x: 0,
          y: 0,
          z: 0
        },
        Zh = [vh.x, vh.y, vh.z].map((hh => Math.floor(hh / Kh))),
        Rh = Vh.chunkData.map((hh => ({
          x: hh.x + Zh[0],
          y: hh.y + Zh[1],
          z: hh.z + Zh[2],
          rle: hh.rle
        }))),
        nh = new Map;
      for (const [kh, Wh] of Rh.entries()) {
        const hh = new Uint16Array(Kh ** 3);
        Oh.decode(Wh.rle, hh), nh.set(`${Wh.x},${Wh.y},${Wh.z}`, hh), kh % fh === fh - 1 && await Yh()
      }
      const oh = (hh, bh, Bh) => hh * Kh * Kh + bh * Kh + Bh,
        Xh = (hh, bh, Bh) => {
          var xh, Vh;
          const kh = Math.floor(hh / Kh),
            Oh = Math.floor(bh / Kh),
            vh = Math.floor(Bh / Kh);
          return null !== (xh = null === (Vh = nh.get(`${kh},${Oh},${vh}`)) || void 0 === Vh ? void 0 : Vh[oh(hh - kh * Kh, bh - Oh * Kh, Bh - vh * Kh)]) && void 0 !== xh ? xh : 0
        },
        wh = new Map,
        lh = [],
        ih = [];
      for (const [kh, Oh] of Rh.entries()) {
        const hh = nh.get(`${Oh.x},${Oh.y},${Oh.z}`),
          Bh = [Oh.x * Kh, Oh.y * Kh, Oh.z * Kh],
          xh = (bh, xh, Vh) => bh < 0 || xh < 0 || Vh < 0 || bh >= Kh || xh >= Kh || Vh >= Kh ? Xh(Bh[0] + bh, Bh[1] + xh, Bh[2] + Vh) : hh[oh(bh, xh, Vh)],
          Vh = `${Oh.x},${Oh.z}`;
        let vh = wh.get(Vh);
        void 0 === vh && (vh = {
          chunkX: Oh.x,
          chunkZ: Oh.z,
          heights: new Int32Array(Kh * Kh).fill(mh),
          colours: new Uint8Array(Kh * Kh * 3)
        }, wh.set(Vh, vh));
        for (let kh = 0; kh < Kh; kh++)
          for (let Vh = 0; Vh < Kh; Vh++)
            for (let Oh = 0; Oh < Kh; Oh++) {
              const Zh = hh[oh(kh, Vh, Oh)];
              if (0 === Zh) continue;
              const Rh = Bh[0] + kh,
                nh = Bh[1] + Vh,
                Wh = Bh[2] + Oh,
                Th = bh(Zh);
              if (null === Th) continue;
              const Hh = Oh * Kh + kh;
              nh > vh.heights[Hh] && (vh.heights[Hh] = nh, vh.colours.set(Th, 3 * Hh));
              !Ch(Zh) && (Ch(xh(kh + 1, Vh, Oh)) || Ch(xh(kh - 1, Vh, Oh)) || Ch(xh(kh, Vh + 1, Oh)) || Ch(xh(kh, Vh - 1, Oh)) || Ch(xh(kh, Vh, Oh + 1)) || Ch(xh(kh, Vh, Oh - 1))) && (lh.push(Rh, nh, Wh), ih.push(Th[0], Th[1], Th[2]))
            }
        kh % fh === fh - 1 && await Yh()
      }
      if (0 === lh.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Vh.name,
        surface: {
          positions: Int32Array.from(lh),
          colours: Uint8Array.from(ih),
          count: lh.length / 3
        },
        columnTops: [...wh.values()]
      }
    }

    function Ch(hh) {
      if (0 === hh) return !0;
      const bh = Zh.l[hh];
      return void 0 === bh || bh.DW || bh.transTex || !1 === bh.solid
    }

    function ih(hh) {
      let bh = 1 / 0,
        Bh = -1 / 0,
        xh = 1 / 0,
        Vh = -1 / 0;
      for (const {
          chunkX: Hh,
          chunkZ: th,
          heights: fh
        }
        of hh) fh.forEach(((hh, kh) => {
        if (hh === mh) return;
        const Oh = Hh * Kh + kh % Kh,
          vh = th * Kh + Math.floor(kh / Kh);
        bh = Math.min(bh, Oh), Bh = Math.max(Bh, Oh), xh = Math.min(xh, vh), Vh = Math.max(Vh, vh)
      }));
      const kh = Bh - bh + 1,
        Oh = Vh - xh + 1,
        vh = Math.max(1, Math.ceil(kh / Xh), Math.ceil(Oh / Xh)),
        Zh = Math.ceil(kh / vh),
        Rh = Math.ceil(Oh / vh),
        nh = document.createElement("canvas");
      nh.width = Zh, nh.height = Rh;
      const oh = nh.getContext("2d");
      if (!oh) throw new Error("Couldn't draw the schematic from above.");
      const Wh = oh.createImageData(Zh, Rh),
        Th = new Int32Array(Zh * Rh).fill(mh);
      for (const {
          chunkX: Hh,
          chunkZ: th,
          heights: fh,
          colours: Xh
        }
        of hh) fh.forEach(((hh, bh) => {
        const Vh = Hh * Kh + bh % Kh,
          kh = th * Kh + Math.floor(bh / Kh),
          Oh = Math.floor((kh - xh) / vh) * Zh + Math.floor((Bh - Vh) / vh);
        hh === mh || hh <= Th[Oh] || (Th[Oh] = hh, Wh.data.set(Xh.subarray(3 * bh, 3 * bh + 3), 4 * Oh), Wh.data[4 * Oh + 3] = 255)
      }));
      return oh.putImageData(Wh, 0, 0), {
        maxX: Bh,
        minZ: xh,
        width: Zh * vh,
        depth: Rh * vh,
        canvas: nh
      }
    }

    function Yh() {
      return new Promise((hh => {
        setTimeout(hh, 0)
      }))
    }
  },
  43713: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(43718);
    async function Vh() {
      const {
        averageColors: hh
      } = await Bh.e(9).then((() => Bh(40021)));
      return new xh.e(hh)
    }
  },
  43718: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => Oh
    });
    var xh = Bh(10287);
    const Vh = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      kh = [150, 150, 150],
      Oh = -2147483648;
    class vh {
      constructor(hh) {
        this.averages = hh, this.byId = new Map
      }
      get(hh) {
        var bh, Bh, Oh, vh, Zh;
        const Rh = this.byId.get(hh);
        if (void 0 !== Rh) return Rh;
        const nh = null !== (bh = null === (Bh = xh.l[hh]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "",
          oh = nh.split("|")[0],
          Wh = null !== (Oh = this.averages[nh]) && void 0 !== Oh ? Oh : this.averages[oh],
          Th = null !== (vh = null !== (Zh = null === Wh || void 0 === Wh ? void 0 : Wh[0]) && void 0 !== Zh ? Zh : Vh[oh]) && void 0 !== vh ? vh : 0 === (null === Wh || void 0 === Wh ? void 0 : Wh.length) ? null : kh;
        return this.byId.set(hh, Th), Th
      }
      getDrawnIds() {
        const hh = new Uint8Array(65536);
        for (let bh = 1; bh < 65536; bh++) void 0 !== xh.l[bh] && null !== this.get(bh) && (hh[bh] = 1);
        return hh
      }
      drawPixel(hh, bh, Bh, xh, Vh, kh) {
        const vh = function(hh, bh, Bh) {
            const xh = hh - bh + (hh - Bh);
            return Math.max(.65, Math.min(1.2, .97 + .055 * xh))
          }(xh, Vh === Oh ? xh : Vh, kh === Oh ? xh : kh),
          Zh = this.get(Bh);
        hh[bh] = Zh[0] * vh, hh[bh + 1] = Zh[1] * vh, hh[bh + 2] = Zh[2] * vh, hh[bh + 3] = 255
      }
    }
  },
  10422: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(10324);
    const Vh = "Air",
      kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
  },
  43702: (hh, bh, Bh) => {
    var xh = Bh(43708);

    function Vh(hh) {
      for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
        for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
        Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
      }
      return Vh
    }
    bh.size = Vh, bh.encode = function(hh, bh) {
      bh || (bh = new Uint8Array(Vh(hh)));
      for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
        for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
        for (; kh < Oh && xh >= 128;) bh[kh++] = 128 + (127 & xh), xh >>>= 7;
        if (kh >= Oh) throw new Error("RLE buffer overflow");
        for (bh[kh++] = xh, Bh >>>= 0; kh < Oh && Bh >= 128;) bh[kh++] = 128 + (127 & Bh), Bh >>>= 7;
        if (kh >= Oh) throw new Error("RLE buffer overflow");
        bh[kh++] = Bh
      }
      return bh
    }, bh.decode = function(hh, bh) {
      for (var Bh, xh, Vh, kh, Oh = bh.length, vh = hh.length, Zh = 0, Rh = 0; Rh < vh;) {
        for (Bh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Bh += (127 & hh[Rh++]) << xh, xh += 7;
        if (Bh += hh[Rh++] << xh, Rh >= vh) throw new Error("RLE buffer underrun");
        if (Zh + Bh > Oh) throw new Error("Chunk buffer overflow");
        for (Vh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Vh += (127 & hh[Rh++]) << xh, xh += 7;
        if (Rh >= vh) throw new Error("RLE buffer underrun");
        for (Vh += hh[Rh++] << xh, kh = 0; kh < Bh; ++kh) bh[Zh++] = Vh
      }
      return bh
    }
  },
  43708: (hh, bh) => {
    function Bh(hh) {
      var bh = 32;
      return (hh &= -hh) && bh--, 65535 & hh && (bh -= 16), 16711935 & hh && (bh -= 8), 252645135 & hh && (bh -= 4), 858993459 & hh && (bh -= 2), 1431655765 & hh && (bh -= 1), bh
    }
    bh.INT_BITS = 32, bh.INT_MAX = 2147483647, bh.INT_MIN = -1 << 31, bh.sign = function(hh) {
      return (hh > 0) - (hh < 0)
    }, bh.abs = function(hh) {
      var bh = hh >> 31;
      return (hh ^ bh) - bh
    }, bh.min = function(hh, bh) {
      return bh ^ (hh ^ bh) & -(hh < bh)
    }, bh.max = function(hh, bh) {
      return hh ^ (hh ^ bh) & -(hh < bh)
    }, bh.isPow2 = function(hh) {
      return !(hh & hh - 1) && !!hh
    }, bh.log2 = function(hh) {
      var bh, Bh;
      return bh = (hh > 65535) << 4, bh |= Bh = ((hh >>>= bh) > 255) << 3, bh |= Bh = ((hh >>>= Bh) > 15) << 2, (bh |= Bh = ((hh >>>= Bh) > 3) << 1) | (hh >>>= Bh) >> 1
    }, bh.log10 = function(hh) {
      return hh >= 1e9 ? 9 : hh >= 1e8 ? 8 : hh >= 1e7 ? 7 : hh >= 1e6 ? 6 : hh >= 1e5 ? 5 : hh >= 1e4 ? 4 : hh >= 1e3 ? 3 : hh >= 100 ? 2 : hh >= 10 ? 1 : 0
    }, bh.popCount = function(hh) {
      return 16843009 * ((hh = (858993459 & (hh -= hh >>> 1 & 1431655765)) + (hh >>> 2 & 858993459)) + (hh >>> 4) & 252645135) >>> 24
    }, bh.countTrailingZeros = Bh, bh.nextPow2 = function(hh) {
      return hh += 0 === hh, --hh, hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) + 1
    }, bh.prevPow2 = function(hh) {
      return hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) - (hh >>> 1)
    }, bh.parity = function(hh) {
      return hh ^= hh >>> 16, hh ^= hh >>> 8, hh ^= hh >>> 4, 27030 >>> (hh &= 15) & 1
    };
    var xh = new Array(256);
    ! function(hh) {
      for (var bh = 0; bh < 256; ++bh) {
        var Bh = bh,
          xh = bh,
          Vh = 7;
        for (Bh >>>= 1; Bh; Bh >>>= 1) xh <<= 1, xh |= 1 & Bh, --Vh;
        hh[bh] = xh << Vh & 255
      }
    }(xh), bh.reverse = function(hh) {
      return xh[255 & hh] << 24 | xh[hh >>> 8 & 255] << 16 | xh[hh >>> 16 & 255] << 8 | xh[hh >>> 24 & 255]
    }, bh.interleave2 = function(hh, bh) {
      return (hh = 1431655765 & ((hh = 858993459 & ((hh = 252645135 & ((hh = 16711935 & ((hh &= 65535) | hh << 8)) | hh << 4)) | hh << 2)) | hh << 1)) | (bh = 1431655765 & ((bh = 858993459 & ((bh = 252645135 & ((bh = 16711935 & ((bh &= 65535) | bh << 8)) | bh << 4)) | bh << 2)) | bh << 1)) << 1
    }, bh.deinterleave2 = function(hh, bh) {
      return (hh = 65535 & ((hh = 16711935 & ((hh = 252645135 & ((hh = 858993459 & ((hh = hh >>> bh & 1431655765) | hh >>> 1)) | hh >>> 2)) | hh >>> 4)) | hh >>> 16)) << 16 >> 16
    }, bh.interleave3 = function(hh, bh, Bh) {
      return hh = 1227133513 & ((hh = 3272356035 & ((hh = 251719695 & ((hh = 4278190335 & ((hh &= 1023) | hh << 16)) | hh << 8)) | hh << 4)) | hh << 2), (hh |= (bh = 1227133513 & ((bh = 3272356035 & ((bh = 251719695 & ((bh = 4278190335 & ((bh &= 1023) | bh << 16)) | bh << 8)) | bh << 4)) | bh << 2)) << 1) | (Bh = 1227133513 & ((Bh = 3272356035 & ((Bh = 251719695 & ((Bh = 4278190335 & ((Bh &= 1023) | Bh << 16)) | Bh << 8)) | Bh << 4)) | Bh << 2)) << 2
    }, bh.deinterleave3 = function(hh, bh) {
      return (hh = 1023 & ((hh = 4278190335 & ((hh = 251719695 & ((hh = 3272356035 & ((hh = hh >>> bh & 1227133513) | hh >>> 2)) | hh >>> 4)) | hh >>> 8)) | hh >>> 16)) << 22 >> 22
    }, bh.nextCombination = function(hh) {
      var bh = hh | hh - 1;
      return bh + 1 | (~bh & -~bh) - 1 >>> Bh(hh) + 1
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);