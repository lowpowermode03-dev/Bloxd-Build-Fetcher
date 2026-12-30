export const id = 177;
export const ids = [177];
export const modules = {
  43739: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      emptyColumnHeight: () => Vw,
      loadHeatmapSchematic: () => Iw,
      readSchematicBlocks: () => Nw
    });
    var sw = xw(4251),
      Kw = xw.n(sw),
      ow = xw(4209),
      vw = xw(43742),
      Ow = xw(952),
      Ww = xw(10389),
      Sw = xw(43753);
    const Cw = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Hw = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Cw
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Cw
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Cw, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      bw = Kw().Type.forSchema({
        type: "record",
        fields: Hw
      }),
      mw = Kw().Type.forSchema({
        type: "record",
        fields: [...Hw, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Cw, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Cw
          }
        }]
      }),
      Dw = 2,
      Yw = 6,
      tw = 16,
      Mw = 4096,
      nw = Ow.f.Ub,
      Vw = -2147483648;
    async function Iw(ww) {
      const dw = await (0, Sw.b)(),
        xw = await Nw(new Uint8Array(await ww.arrayBuffer()), (ww => dw.get(ww)));
      return {
        surface: xw.surface,
        topDown: yw(xw.columnTops)
      }
    }
    async function Nw(ww, dw) {
      var xw;
      if (ww.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const sw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength).getUint32(0, !0);
      if (sw > Yw) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Kw = (sw >= Dw ? mw : bw).decode(ow.nb.from(ww.subarray(4)), 0).value;
      if (!Kw) throw new Error("The file isn't a schematic.");
      if (0 === Kw.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Ow = null !== (xw = Kw.pasteOffset) && void 0 !== xw ? xw : {
          x: 0,
          y: 0,
          z: 0
        },
        Ww = [Ow.x, Ow.y, Ow.z].map((ww => Math.floor(ww / nw))),
        Sw = Kw.chunkData.map((ww => ({
          x: ww.x + Ww[0],
          y: ww.y + Ww[1],
          z: ww.z + Ww[2],
          rle: ww.rle
        }))),
        Cw = new Map;
      for (const [ow, bw] of Sw.entries()) {
        const ww = new Uint16Array(nw ** 3);
        vw.decode(bw.rle, ww), Cw.set(`${bw.x},${bw.y},${bw.z}`, ww), ow % tw === tw - 1 && await Ew()
      }
      const Hw = (ww, dw, xw) => ww * nw * nw + dw * nw + xw,
        Mw = (ww, dw, xw) => {
          var sw, Kw;
          const ow = Math.floor(ww / nw),
            vw = Math.floor(dw / nw),
            Ow = Math.floor(xw / nw);
          return null !== (sw = null === (Kw = Cw.get(`${ow},${vw},${Ow}`)) || void 0 === Kw ? void 0 : Kw[Hw(ww - ow * nw, dw - vw * nw, xw - Ow * nw)]) && void 0 !== sw ? sw : 0
        },
        Iw = new Map,
        Nw = [],
        yw = [];
      for (const [ow, vw] of Sw.entries()) {
        const ww = Cw.get(`${vw.x},${vw.y},${vw.z}`),
          xw = [vw.x * nw, vw.y * nw, vw.z * nw],
          sw = (dw, sw, Kw) => dw < 0 || sw < 0 || Kw < 0 || dw >= nw || sw >= nw || Kw >= nw ? Mw(xw[0] + dw, xw[1] + sw, xw[2] + Kw) : ww[Hw(dw, sw, Kw)],
          Kw = `${vw.x},${vw.z}`;
        let Ow = Iw.get(Kw);
        void 0 === Ow && (Ow = {
          chunkX: vw.x,
          chunkZ: vw.z,
          heights: new Int32Array(nw * nw).fill(Vw),
          colours: new Uint8Array(nw * nw * 3)
        }, Iw.set(Kw, Ow));
        for (let ow = 0; ow < nw; ow++)
          for (let Kw = 0; Kw < nw; Kw++)
            for (let vw = 0; vw < nw; vw++) {
              const Ww = ww[Hw(ow, Kw, vw)];
              if (0 === Ww) continue;
              const Sw = xw[0] + ow,
                Cw = xw[1] + Kw,
                bw = xw[2] + vw,
                mw = dw(Ww);
              if (null === mw) continue;
              const Dw = vw * nw + ow;
              Cw > Ow.heights[Dw] && (Ow.heights[Dw] = Cw, Ow.colours.set(mw, 3 * Dw));
              !Pw(Ww) && (Pw(sw(ow + 1, Kw, vw)) || Pw(sw(ow - 1, Kw, vw)) || Pw(sw(ow, Kw + 1, vw)) || Pw(sw(ow, Kw - 1, vw)) || Pw(sw(ow, Kw, vw + 1)) || Pw(sw(ow, Kw, vw - 1))) && (Nw.push(Sw, Cw, bw), yw.push(mw[0], mw[1], mw[2]))
            }
        ow % tw === tw - 1 && await Ew()
      }
      if (0 === Nw.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Kw.name,
        surface: {
          positions: Int32Array.from(Nw),
          colours: Uint8Array.from(yw),
          count: Nw.length / 3
        },
        columnTops: [...Iw.values()]
      }
    }

    function Pw(ww) {
      if (0 === ww) return !0;
      const dw = Ww.m[ww];
      return void 0 === dw || dw.eb || dw.transTex || !1 === dw.solid
    }

    function yw(ww) {
      let dw = 1 / 0,
        xw = -1 / 0,
        sw = 1 / 0,
        Kw = -1 / 0;
      for (const {
          chunkX: Dw,
          chunkZ: Yw,
          heights: tw
        }
        of ww) tw.forEach(((ww, ow) => {
        if (ww === Vw) return;
        const vw = Dw * nw + ow % nw,
          Ow = Yw * nw + Math.floor(ow / nw);
        dw = Math.min(dw, vw), xw = Math.max(xw, vw), sw = Math.min(sw, Ow), Kw = Math.max(Kw, Ow)
      }));
      const ow = xw - dw + 1,
        vw = Kw - sw + 1,
        Ow = Math.max(1, Math.ceil(ow / Mw), Math.ceil(vw / Mw)),
        Ww = Math.ceil(ow / Ow),
        Sw = Math.ceil(vw / Ow),
        Cw = document.createElement("canvas");
      Cw.width = Ww, Cw.height = Sw;
      const Hw = Cw.getContext("2d");
      if (!Hw) throw new Error("Couldn't draw the schematic from above.");
      const bw = Hw.createImageData(Ww, Sw),
        mw = new Int32Array(Ww * Sw).fill(Vw);
      for (const {
          chunkX: Dw,
          chunkZ: Yw,
          heights: tw,
          colours: Mw
        }
        of ww) tw.forEach(((ww, dw) => {
        const Kw = Dw * nw + dw % nw,
          ow = Yw * nw + Math.floor(dw / nw),
          vw = Math.floor((ow - sw) / Ow) * Ww + Math.floor((xw - Kw) / Ow);
        ww === Vw || ww <= mw[vw] || (mw[vw] = ww, bw.data.set(Mw.subarray(3 * dw, 3 * dw + 3), 4 * vw), bw.data[4 * vw + 3] = 255)
      }));
      return Hw.putImageData(bw, 0, 0), {
        maxX: xw,
        minZ: sw,
        width: Ww * Ow,
        depth: Sw * Ow,
        canvas: Cw
      }
    }

    function Ew() {
      return new Promise((ww => {
        setTimeout(ww, 0)
      }))
    }
  },
  43753: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(43762);
    async function Kw() {
      const {
        averageColors: ww
      } = await xw.e(9).then((() => xw(40154)));
      return new sw.d(ww)
    }
  },
  43762: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      g: () => vw
    });
    var sw = xw(10389);
    const Kw = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ow = [150, 150, 150],
      vw = -2147483648;
    class Ow {
      constructor(ww) {
        this.averages = ww, this.byId = new Map
      }
      get(ww) {
        var dw, xw, vw, Ow, Ww;
        const Sw = this.byId.get(ww);
        if (void 0 !== Sw) return Sw;
        const Cw = null !== (dw = null === (xw = sw.m[ww]) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : "",
          Hw = Cw.split("|")[0],
          bw = null !== (vw = this.averages[Cw]) && void 0 !== vw ? vw : this.averages[Hw],
          mw = null !== (Ow = null !== (Ww = null === bw || void 0 === bw ? void 0 : bw[0]) && void 0 !== Ww ? Ww : Kw[Hw]) && void 0 !== Ow ? Ow : 0 === (null === bw || void 0 === bw ? void 0 : bw.length) ? null : ow;
        return this.byId.set(ww, mw), mw
      }
      getDrawnIds() {
        const ww = new Uint8Array(65536);
        for (let dw = 1; dw < 65536; dw++) void 0 !== sw.m[dw] && null !== this.get(dw) && (ww[dw] = 1);
        return ww
      }
      drawPixel(ww, dw, xw, sw, Kw, ow) {
        const Ow = function(ww, dw, xw) {
            const sw = ww - dw + (ww - xw);
            return Math.max(.65, Math.min(1.2, .97 + .055 * sw))
          }(sw, Kw === vw ? sw : Kw, ow === vw ? sw : ow),
          Ww = this.get(xw);
        ww[dw] = Ww[0] * Ow, ww[dw + 1] = Ww[1] * Ow, ww[dw + 2] = Ww[2] * Ow, ww[dw + 3] = 255
      }
    }
  },
  10508: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    var sw = xw(10431);
    const Kw = "Air",
      ow = new sw.g(Kw, 0, "", (0, sw.q)(""))
  },
  43742: (ww, dw, xw) => {
    var sw = xw(43748);

    function Kw(ww) {
      for (var dw, xw, Kw = 0, ow = ww.length, vw = 0; vw < ww.length;) {
        for (dw = ww[vw], xw = 0; vw < ow && ww[vw] === dw;) ++vw, ++xw;
        Kw += sw.log2(xw) / 7 | 0, Kw += sw.log2(dw >>> 0) / 7 | 0, Kw += 2
      }
      return Kw
    }
    dw.size = Kw, dw.encode = function(ww, dw) {
      dw || (dw = new Uint8Array(Kw(ww)));
      for (var xw, sw, ow = 0, vw = dw.length, Ow = 0; Ow < ww.length;) {
        for (xw = ww[Ow], sw = 0; Ow < ww.length && ww[Ow] === xw;) ++Ow, ++sw;
        for (; ow < vw && sw >= 128;) dw[ow++] = 128 + (127 & sw), sw >>>= 7;
        if (ow >= vw) throw new Error("RLE buffer overflow");
        for (dw[ow++] = sw, xw >>>= 0; ow < vw && xw >= 128;) dw[ow++] = 128 + (127 & xw), xw >>>= 7;
        if (ow >= vw) throw new Error("RLE buffer overflow");
        dw[ow++] = xw
      }
      return dw
    }, dw.decode = function(ww, dw) {
      for (var xw, sw, Kw, ow, vw = dw.length, Ow = ww.length, Ww = 0, Sw = 0; Sw < Ow;) {
        for (xw = 0, sw = 0; Sw < Ow && ww[Sw] >= 128;) xw += (127 & ww[Sw++]) << sw, sw += 7;
        if (xw += ww[Sw++] << sw, Sw >= Ow) throw new Error("RLE buffer underrun");
        if (Ww + xw > vw) throw new Error("Chunk buffer overflow");
        for (Kw = 0, sw = 0; Sw < Ow && ww[Sw] >= 128;) Kw += (127 & ww[Sw++]) << sw, sw += 7;
        if (Sw >= Ow) throw new Error("RLE buffer underrun");
        for (Kw += ww[Sw++] << sw, ow = 0; ow < xw; ++ow) dw[Ww++] = Kw
      }
      return dw
    }
  },
  43748: (ww, dw) => {
    function xw(ww) {
      var dw = 32;
      return (ww &= -ww) && dw--, 65535 & ww && (dw -= 16), 16711935 & ww && (dw -= 8), 252645135 & ww && (dw -= 4), 858993459 & ww && (dw -= 2), 1431655765 & ww && (dw -= 1), dw
    }
    dw.INT_BITS = 32, dw.INT_MAX = 2147483647, dw.INT_MIN = -1 << 31, dw.sign = function(ww) {
      return (ww > 0) - (ww < 0)
    }, dw.abs = function(ww) {
      var dw = ww >> 31;
      return (ww ^ dw) - dw
    }, dw.min = function(ww, dw) {
      return dw ^ (ww ^ dw) & -(ww < dw)
    }, dw.max = function(ww, dw) {
      return ww ^ (ww ^ dw) & -(ww < dw)
    }, dw.isPow2 = function(ww) {
      return !(ww & ww - 1) && !!ww
    }, dw.log2 = function(ww) {
      var dw, xw;
      return dw = (ww > 65535) << 4, dw |= xw = ((ww >>>= dw) > 255) << 3, dw |= xw = ((ww >>>= xw) > 15) << 2, (dw |= xw = ((ww >>>= xw) > 3) << 1) | (ww >>>= xw) >> 1
    }, dw.log10 = function(ww) {
      return ww >= 1e9 ? 9 : ww >= 1e8 ? 8 : ww >= 1e7 ? 7 : ww >= 1e6 ? 6 : ww >= 1e5 ? 5 : ww >= 1e4 ? 4 : ww >= 1e3 ? 3 : ww >= 100 ? 2 : ww >= 10 ? 1 : 0
    }, dw.popCount = function(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }, dw.countTrailingZeros = xw, dw.nextPow2 = function(ww) {
      return ww += 0 === ww, --ww, ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) + 1
    }, dw.prevPow2 = function(ww) {
      return ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) - (ww >>> 1)
    }, dw.parity = function(ww) {
      return ww ^= ww >>> 16, ww ^= ww >>> 8, ww ^= ww >>> 4, 27030 >>> (ww &= 15) & 1
    };
    var sw = new Array(256);
    ! function(ww) {
      for (var dw = 0; dw < 256; ++dw) {
        var xw = dw,
          sw = dw,
          Kw = 7;
        for (xw >>>= 1; xw; xw >>>= 1) sw <<= 1, sw |= 1 & xw, --Kw;
        ww[dw] = sw << Kw & 255
      }
    }(sw), dw.reverse = function(ww) {
      return sw[255 & ww] << 24 | sw[ww >>> 8 & 255] << 16 | sw[ww >>> 16 & 255] << 8 | sw[ww >>> 24 & 255]
    }, dw.interleave2 = function(ww, dw) {
      return (ww = 1431655765 & ((ww = 858993459 & ((ww = 252645135 & ((ww = 16711935 & ((ww &= 65535) | ww << 8)) | ww << 4)) | ww << 2)) | ww << 1)) | (dw = 1431655765 & ((dw = 858993459 & ((dw = 252645135 & ((dw = 16711935 & ((dw &= 65535) | dw << 8)) | dw << 4)) | dw << 2)) | dw << 1)) << 1
    }, dw.deinterleave2 = function(ww, dw) {
      return (ww = 65535 & ((ww = 16711935 & ((ww = 252645135 & ((ww = 858993459 & ((ww = ww >>> dw & 1431655765) | ww >>> 1)) | ww >>> 2)) | ww >>> 4)) | ww >>> 16)) << 16 >> 16
    }, dw.interleave3 = function(ww, dw, xw) {
      return ww = 1227133513 & ((ww = 3272356035 & ((ww = 251719695 & ((ww = 4278190335 & ((ww &= 1023) | ww << 16)) | ww << 8)) | ww << 4)) | ww << 2), (ww |= (dw = 1227133513 & ((dw = 3272356035 & ((dw = 251719695 & ((dw = 4278190335 & ((dw &= 1023) | dw << 16)) | dw << 8)) | dw << 4)) | dw << 2)) << 1) | (xw = 1227133513 & ((xw = 3272356035 & ((xw = 251719695 & ((xw = 4278190335 & ((xw &= 1023) | xw << 16)) | xw << 8)) | xw << 4)) | xw << 2)) << 2
    }, dw.deinterleave3 = function(ww, dw) {
      return (ww = 1023 & ((ww = 4278190335 & ((ww = 251719695 & ((ww = 3272356035 & ((ww = ww >>> dw & 1227133513) | ww >>> 2)) | ww >>> 4)) | ww >>> 8)) | ww >>> 16)) << 22 >> 22
    }, dw.nextCombination = function(ww) {
      var dw = ww | ww - 1;
      return dw + 1 | (~dw & -~dw) - 1 >>> xw(ww) + 1
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);