export const id = 174;
export const ids = [174];
export const modules = {
  43293: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      emptyColumnHeight: () => pk,
      loadHeatmapSchematic: () => qk,
      readSchematicBlocks: () => Ck
    });
    var Qk = Gk(3436),
      hk = Gk.n(Qk),
      ck = Gk(3398),
      xk = Gk(43300),
      Hk = Gk(906),
      Jk = Gk(9761),
      dk = Gk(43317);
    const Zk = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      jk = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Zk
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Zk
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Zk, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Mk = hk().Type.forSchema({
        type: "record",
        fields: jk
      }),
      nk = hk().Type.forSchema({
        type: "record",
        fields: [...jk, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Zk, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Zk
          }
        }]
      }),
      ek = 2,
      Xk = 6,
      Uk = 16,
      gk = 4096,
      lk = Hk.f.Nj,
      pk = -2147483648;
    async function qk(kk) {
      const mk = await (0, dk.b)(),
        Gk = await Ck(new Uint8Array(await kk.arrayBuffer()), (kk => mk.get(kk)));
      return {
        surface: Gk.surface,
        topDown: Pk(Gk.columnTops)
      }
    }
    async function Ck(kk, mk) {
      var Gk;
      if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Qk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
      if (Qk > Xk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const hk = (Qk >= ek ? nk : Mk).decode(ck.Tj.from(kk.subarray(4)), 0).value;
      if (!hk) throw new Error("The file isn't a schematic.");
      if (0 === hk.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Hk = null !== (Gk = hk.pasteOffset) && void 0 !== Gk ? Gk : {
          x: 0,
          y: 0,
          z: 0
        },
        Jk = [Hk.x, Hk.y, Hk.z].map((kk => Math.floor(kk / lk))),
        dk = hk.chunkData.map((kk => ({
          x: kk.x + Jk[0],
          y: kk.y + Jk[1],
          z: kk.z + Jk[2],
          rle: kk.rle
        }))),
        Zk = new Map;
      for (const [ck, Mk] of dk.entries()) {
        const kk = new Uint16Array(lk ** 3);
        xk.decode(Mk.rle, kk), Zk.set(`${Mk.x},${Mk.y},${Mk.z}`, kk), ck % Uk === Uk - 1 && await Lk()
      }
      const jk = (kk, mk, Gk) => kk * lk * lk + mk * lk + Gk,
        gk = (kk, mk, Gk) => {
          var Qk, hk;
          const ck = Math.floor(kk / lk),
            xk = Math.floor(mk / lk),
            Hk = Math.floor(Gk / lk);
          return null !== (Qk = null === (hk = Zk.get(`${ck},${xk},${Hk}`)) || void 0 === hk ? void 0 : hk[jk(kk - ck * lk, mk - xk * lk, Gk - Hk * lk)]) && void 0 !== Qk ? Qk : 0
        },
        qk = new Map,
        Ck = [],
        Pk = [];
      for (const [ck, xk] of dk.entries()) {
        const kk = Zk.get(`${xk.x},${xk.y},${xk.z}`),
          Gk = [xk.x * lk, xk.y * lk, xk.z * lk],
          Qk = (mk, Qk, hk) => mk < 0 || Qk < 0 || hk < 0 || mk >= lk || Qk >= lk || hk >= lk ? gk(Gk[0] + mk, Gk[1] + Qk, Gk[2] + hk) : kk[jk(mk, Qk, hk)],
          hk = `${xk.x},${xk.z}`;
        let Hk = qk.get(hk);
        void 0 === Hk && (Hk = {
          chunkX: xk.x,
          chunkZ: xk.z,
          heights: new Int32Array(lk * lk).fill(pk),
          colours: new Uint8Array(lk * lk * 3)
        }, qk.set(hk, Hk));
        for (let ck = 0; ck < lk; ck++)
          for (let hk = 0; hk < lk; hk++)
            for (let xk = 0; xk < lk; xk++) {
              const Jk = kk[jk(ck, hk, xk)];
              if (0 === Jk) continue;
              const dk = Gk[0] + ck,
                Zk = Gk[1] + hk,
                Mk = Gk[2] + xk,
                nk = mk(Jk);
              if (null === nk) continue;
              const ek = xk * lk + ck;
              Zk > Hk.heights[ek] && (Hk.heights[ek] = Zk, Hk.colours.set(nk, 3 * ek));
              !Rk(Jk) && (Rk(Qk(ck + 1, hk, xk)) || Rk(Qk(ck - 1, hk, xk)) || Rk(Qk(ck, hk + 1, xk)) || Rk(Qk(ck, hk - 1, xk)) || Rk(Qk(ck, hk, xk + 1)) || Rk(Qk(ck, hk, xk - 1))) && (Ck.push(dk, Zk, Mk), Pk.push(nk[0], nk[1], nk[2]))
            }
        ck % Uk === Uk - 1 && await Lk()
      }
      if (0 === Ck.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: hk.name,
        surface: {
          positions: Int32Array.from(Ck),
          colours: Uint8Array.from(Pk),
          count: Ck.length / 3
        },
        columnTops: [...qk.values()]
      }
    }

    function Rk(kk) {
      if (0 === kk) return !0;
      const mk = Jk.g[kk];
      return void 0 === mk || mk.CM || mk.transTex || !1 === mk.solid
    }

    function Pk(kk) {
      let mk = 1 / 0,
        Gk = -1 / 0,
        Qk = 1 / 0,
        hk = -1 / 0;
      for (const {
          chunkX: ek,
          chunkZ: Xk,
          heights: Uk
        }
        of kk) Uk.forEach(((kk, ck) => {
        if (kk === pk) return;
        const xk = ek * lk + ck % lk,
          Hk = Xk * lk + Math.floor(ck / lk);
        mk = Math.min(mk, xk), Gk = Math.max(Gk, xk), Qk = Math.min(Qk, Hk), hk = Math.max(hk, Hk)
      }));
      const ck = Gk - mk + 1,
        xk = hk - Qk + 1,
        Hk = Math.max(1, Math.ceil(ck / gk), Math.ceil(xk / gk)),
        Jk = Math.ceil(ck / Hk),
        dk = Math.ceil(xk / Hk),
        Zk = document.createElement("canvas");
      Zk.width = Jk, Zk.height = dk;
      const jk = Zk.getContext("2d");
      if (!jk) throw new Error("Couldn't draw the schematic from above.");
      const Mk = jk.createImageData(Jk, dk),
        nk = new Int32Array(Jk * dk).fill(pk);
      for (const {
          chunkX: ek,
          chunkZ: Xk,
          heights: Uk,
          colours: gk
        }
        of kk) Uk.forEach(((kk, mk) => {
        const hk = ek * lk + mk % lk,
          ck = Xk * lk + Math.floor(mk / lk),
          xk = Math.floor((ck - Qk) / Hk) * Jk + Math.floor((Gk - hk) / Hk);
        kk === pk || kk <= nk[xk] || (nk[xk] = kk, Mk.data.set(gk.subarray(3 * mk, 3 * mk + 3), 4 * xk), Mk.data[4 * xk + 3] = 255)
      }));
      return jk.putImageData(Mk, 0, 0), {
        maxX: Gk,
        minZ: Qk,
        width: Jk * Hk,
        depth: dk * Hk,
        canvas: Zk
      }
    }

    function Lk() {
      return new Promise((kk => {
        setTimeout(kk, 0)
      }))
    }
  },
  43317: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(43323);
    async function hk() {
      const {
        averageColors: kk
      } = await Gk.e(9).then((() => Gk(39389)));
      return new Qk.c(kk)
    }
  },
  43323: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      f: () => xk
    });
    var Qk = Gk(9761);
    const hk = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ck = [150, 150, 150],
      xk = -2147483648;
    class Hk {
      constructor(kk) {
        this.averages = kk, this.byId = new Map
      }
      get(kk) {
        var mk, Gk, xk, Hk, Jk;
        const dk = this.byId.get(kk);
        if (void 0 !== dk) return dk;
        const Zk = null !== (mk = null === (Gk = Qk.g[kk]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "",
          jk = Zk.split("|")[0],
          Mk = null !== (xk = this.averages[Zk]) && void 0 !== xk ? xk : this.averages[jk],
          nk = null !== (Hk = null !== (Jk = null === Mk || void 0 === Mk ? void 0 : Mk[0]) && void 0 !== Jk ? Jk : hk[jk]) && void 0 !== Hk ? Hk : 0 === (null === Mk || void 0 === Mk ? void 0 : Mk.length) ? null : ck;
        return this.byId.set(kk, nk), nk
      }
      getDrawnIds() {
        const kk = new Uint8Array(65536);
        for (let mk = 1; mk < 65536; mk++) void 0 !== Qk.g[mk] && null !== this.get(mk) && (kk[mk] = 1);
        return kk
      }
      drawPixel(kk, mk, Gk, Qk, hk, ck) {
        const Hk = function(kk, mk, Gk) {
            const Qk = kk - mk + (kk - Gk);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Qk))
          }(Qk, hk === xk ? Qk : hk, ck === xk ? Qk : ck),
          Jk = this.get(Gk);
        kk[mk] = Jk[0] * Hk, kk[mk + 1] = Jk[1] * Hk, kk[mk + 2] = Jk[2] * Hk, kk[mk + 3] = 255
      }
    }
  },
  9886: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    var Qk = Gk(9799);
    const hk = "Air",
      ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43300: (kk, mk, Gk) => {
    var Qk = Gk(43308);

    function hk(kk) {
      for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
        for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
        hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
      }
      return hk
    }
    mk.size = hk, mk.encode = function(kk, mk) {
      mk || (mk = new Uint8Array(hk(kk)));
      for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
        for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
        for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
        if (ck >= xk) throw new Error("RLE buffer overflow");
        for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
        if (ck >= xk) throw new Error("RLE buffer overflow");
        mk[ck++] = Gk
      }
      return mk
    }, mk.decode = function(kk, mk) {
      for (var Gk, Qk, hk, ck, xk = mk.length, Hk = kk.length, Jk = 0, dk = 0; dk < Hk;) {
        for (Gk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) Gk += (127 & kk[dk++]) << Qk, Qk += 7;
        if (Gk += kk[dk++] << Qk, dk >= Hk) throw new Error("RLE buffer underrun");
        if (Jk + Gk > xk) throw new Error("Chunk buffer overflow");
        for (hk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) hk += (127 & kk[dk++]) << Qk, Qk += 7;
        if (dk >= Hk) throw new Error("RLE buffer underrun");
        for (hk += kk[dk++] << Qk, ck = 0; ck < Gk; ++ck) mk[Jk++] = hk
      }
      return mk
    }
  },
  43308: (kk, mk) => {
    function Gk(kk) {
      var mk = 32;
      return (kk &= -kk) && mk--, 65535 & kk && (mk -= 16), 16711935 & kk && (mk -= 8), 252645135 & kk && (mk -= 4), 858993459 & kk && (mk -= 2), 1431655765 & kk && (mk -= 1), mk
    }
    mk.INT_BITS = 32, mk.INT_MAX = 2147483647, mk.INT_MIN = -1 << 31, mk.sign = function(kk) {
      return (kk > 0) - (kk < 0)
    }, mk.abs = function(kk) {
      var mk = kk >> 31;
      return (kk ^ mk) - mk
    }, mk.min = function(kk, mk) {
      return mk ^ (kk ^ mk) & -(kk < mk)
    }, mk.max = function(kk, mk) {
      return kk ^ (kk ^ mk) & -(kk < mk)
    }, mk.isPow2 = function(kk) {
      return !(kk & kk - 1) && !!kk
    }, mk.log2 = function(kk) {
      var mk, Gk;
      return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
    }, mk.log10 = function(kk) {
      return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
    }, mk.popCount = function(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }, mk.countTrailingZeros = Gk, mk.nextPow2 = function(kk) {
      return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
    }, mk.prevPow2 = function(kk) {
      return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
    }, mk.parity = function(kk) {
      return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
    };
    var Qk = new Array(256);
    ! function(kk) {
      for (var mk = 0; mk < 256; ++mk) {
        var Gk = mk,
          Qk = mk,
          hk = 7;
        for (Gk >>>= 1; Gk; Gk >>>= 1) Qk <<= 1, Qk |= 1 & Gk, --hk;
        kk[mk] = Qk << hk & 255
      }
    }(Qk), mk.reverse = function(kk) {
      return Qk[255 & kk] << 24 | Qk[kk >>> 8 & 255] << 16 | Qk[kk >>> 16 & 255] << 8 | Qk[kk >>> 24 & 255]
    }, mk.interleave2 = function(kk, mk) {
      return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (mk = 1431655765 & ((mk = 858993459 & ((mk = 252645135 & ((mk = 16711935 & ((mk &= 65535) | mk << 8)) | mk << 4)) | mk << 2)) | mk << 1)) << 1
    }, mk.deinterleave2 = function(kk, mk) {
      return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> mk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
    }, mk.interleave3 = function(kk, mk, Gk) {
      return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (mk = 1227133513 & ((mk = 3272356035 & ((mk = 251719695 & ((mk = 4278190335 & ((mk &= 1023) | mk << 16)) | mk << 8)) | mk << 4)) | mk << 2)) << 1) | (Gk = 1227133513 & ((Gk = 3272356035 & ((Gk = 251719695 & ((Gk = 4278190335 & ((Gk &= 1023) | Gk << 16)) | Gk << 8)) | Gk << 4)) | Gk << 2)) << 2
    }, mk.deinterleave3 = function(kk, mk) {
      return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> mk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
    }, mk.nextCombination = function(kk) {
      var mk = kk | kk - 1;
      return mk + 1 | (~mk & -~mk) - 1 >>> Gk(kk) + 1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);