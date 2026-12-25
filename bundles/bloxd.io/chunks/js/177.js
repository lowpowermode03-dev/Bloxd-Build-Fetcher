export const id = 177;
export const ids = [177];
export const modules = {
  43323: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      emptyColumnHeight: () => Zt,
      loadHeatmapSchematic: () => Xt,
      readSchematicBlocks: () => Qt
    });
    var kt = Bt(3373),
      St = Bt.n(kt),
      Nt = Bt(3330),
      gt = Bt(43326),
      Lt = Bt(931),
      Yt = Bt(9997),
      Dt = Bt(43338);
    const dt = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      xt = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: dt
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: dt
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...dt, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      nt = St().Type.forSchema({
        type: "record",
        fields: xt
      }),
      Ut = St().Type.forSchema({
        type: "record",
        fields: [...xt, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...dt, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: dt
          }
        }]
      }),
      Mt = 2,
      it = 6,
      Wt = 16,
      ft = 4096,
      Kt = Lt.h.vx,
      Zt = -2147483648;
    async function Xt(tt) {
      const rt = await (0, Dt.c)(),
        Bt = await Qt(new Uint8Array(await tt.arrayBuffer()), (tt => rt.get(tt)));
      return {
        surface: Bt.surface,
        topDown: ht(Bt.columnTops)
      }
    }
    async function Qt(tt, rt) {
      var Bt;
      if (tt.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const kt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength).getUint32(0, !0);
      if (kt > it) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const St = (kt >= Mt ? Ut : nt).decode(Nt.Cx.from(tt.subarray(4)), 0).value;
      if (!St) throw new Error("The file isn't a schematic.");
      if (0 === St.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Lt = null !== (Bt = St.pasteOffset) && void 0 !== Bt ? Bt : {
          x: 0,
          y: 0,
          z: 0
        },
        Yt = [Lt.x, Lt.y, Lt.z].map((tt => Math.floor(tt / Kt))),
        Dt = St.chunkData.map((tt => ({
          x: tt.x + Yt[0],
          y: tt.y + Yt[1],
          z: tt.z + Yt[2],
          rle: tt.rle
        }))),
        dt = new Map;
      for (const [Nt, nt] of Dt.entries()) {
        const tt = new Uint16Array(Kt ** 3);
        gt.decode(nt.rle, tt), dt.set(`${nt.x},${nt.y},${nt.z}`, tt), Nt % Wt === Wt - 1 && await Ot()
      }
      const xt = (tt, rt, Bt) => tt * Kt * Kt + rt * Kt + Bt,
        ft = (tt, rt, Bt) => {
          var kt, St;
          const Nt = Math.floor(tt / Kt),
            gt = Math.floor(rt / Kt),
            Lt = Math.floor(Bt / Kt);
          return null !== (kt = null === (St = dt.get(`${Nt},${gt},${Lt}`)) || void 0 === St ? void 0 : St[xt(tt - Nt * Kt, rt - gt * Kt, Bt - Lt * Kt)]) && void 0 !== kt ? kt : 0
        },
        Xt = new Map,
        Qt = [],
        ht = [];
      for (const [Nt, gt] of Dt.entries()) {
        const tt = dt.get(`${gt.x},${gt.y},${gt.z}`),
          Bt = [gt.x * Kt, gt.y * Kt, gt.z * Kt],
          kt = (rt, kt, St) => rt < 0 || kt < 0 || St < 0 || rt >= Kt || kt >= Kt || St >= Kt ? ft(Bt[0] + rt, Bt[1] + kt, Bt[2] + St) : tt[xt(rt, kt, St)],
          St = `${gt.x},${gt.z}`;
        let Lt = Xt.get(St);
        void 0 === Lt && (Lt = {
          chunkX: gt.x,
          chunkZ: gt.z,
          heights: new Int32Array(Kt * Kt).fill(Zt),
          colours: new Uint8Array(Kt * Kt * 3)
        }, Xt.set(St, Lt));
        for (let Nt = 0; Nt < Kt; Nt++)
          for (let St = 0; St < Kt; St++)
            for (let gt = 0; gt < Kt; gt++) {
              const Yt = tt[xt(Nt, St, gt)];
              if (0 === Yt) continue;
              const Dt = Bt[0] + Nt,
                dt = Bt[1] + St,
                nt = Bt[2] + gt,
                Ut = rt(Yt);
              if (null === Ut) continue;
              const Mt = gt * Kt + Nt;
              dt > Lt.heights[Mt] && (Lt.heights[Mt] = dt, Lt.colours.set(Ut, 3 * Mt));
              !wt(Yt) && (wt(kt(Nt + 1, St, gt)) || wt(kt(Nt - 1, St, gt)) || wt(kt(Nt, St + 1, gt)) || wt(kt(Nt, St - 1, gt)) || wt(kt(Nt, St, gt + 1)) || wt(kt(Nt, St, gt - 1))) && (Qt.push(Dt, dt, nt), ht.push(Ut[0], Ut[1], Ut[2]))
            }
        Nt % Wt === Wt - 1 && await Ot()
      }
      if (0 === Qt.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: St.name,
        surface: {
          positions: Int32Array.from(Qt),
          colours: Uint8Array.from(ht),
          count: Qt.length / 3
        },
        columnTops: [...Xt.values()]
      }
    }

    function wt(tt) {
      if (0 === tt) return !0;
      const rt = Yt.k[tt];
      return void 0 === rt || rt.Mn || rt.transTex || !1 === rt.solid
    }

    function ht(tt) {
      let rt = 1 / 0,
        Bt = -1 / 0,
        kt = 1 / 0,
        St = -1 / 0;
      for (const {
          chunkX: Mt,
          chunkZ: it,
          heights: Wt
        }
        of tt) Wt.forEach(((tt, Nt) => {
        if (tt === Zt) return;
        const gt = Mt * Kt + Nt % Kt,
          Lt = it * Kt + Math.floor(Nt / Kt);
        rt = Math.min(rt, gt), Bt = Math.max(Bt, gt), kt = Math.min(kt, Lt), St = Math.max(St, Lt)
      }));
      const Nt = Bt - rt + 1,
        gt = St - kt + 1,
        Lt = Math.max(1, Math.ceil(Nt / ft), Math.ceil(gt / ft)),
        Yt = Math.ceil(Nt / Lt),
        Dt = Math.ceil(gt / Lt),
        dt = document.createElement("canvas");
      dt.width = Yt, dt.height = Dt;
      const xt = dt.getContext("2d");
      if (!xt) throw new Error("Couldn't draw the schematic from above.");
      const nt = xt.createImageData(Yt, Dt),
        Ut = new Int32Array(Yt * Dt).fill(Zt);
      for (const {
          chunkX: Mt,
          chunkZ: it,
          heights: Wt,
          colours: ft
        }
        of tt) Wt.forEach(((tt, rt) => {
        const St = Mt * Kt + rt % Kt,
          Nt = it * Kt + Math.floor(rt / Kt),
          gt = Math.floor((Nt - kt) / Lt) * Yt + Math.floor((Bt - St) / Lt);
        tt === Zt || tt <= Ut[gt] || (Ut[gt] = tt, nt.data.set(ft.subarray(3 * rt, 3 * rt + 3), 4 * gt), nt.data[4 * gt + 3] = 255)
      }));
      return xt.putImageData(nt, 0, 0), {
        maxX: Bt,
        minZ: kt,
        width: Yt * Lt,
        depth: Dt * Lt,
        canvas: dt
      }
    }

    function Ot() {
      return new Promise((tt => {
        setTimeout(tt, 0)
      }))
    }
  },
  43338: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(43347);
    async function St() {
      const {
        averageColors: tt
      } = await Bt.e(9).then((() => Bt(39609)));
      return new kt.d(tt)
    }
  },
  43347: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => gt
    });
    var kt = Bt(9997);
    const St = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Nt = [150, 150, 150],
      gt = -2147483648;
    class Lt {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var rt, Bt, gt, Lt, Yt;
        const Dt = this.byId.get(tt);
        if (void 0 !== Dt) return Dt;
        const dt = null !== (rt = null === (Bt = kt.k[tt]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : "",
          xt = dt.split("|")[0],
          nt = null !== (gt = this.averages[dt]) && void 0 !== gt ? gt : this.averages[xt],
          Ut = null !== (Lt = null !== (Yt = null === nt || void 0 === nt ? void 0 : nt[0]) && void 0 !== Yt ? Yt : St[xt]) && void 0 !== Lt ? Lt : 0 === (null === nt || void 0 === nt ? void 0 : nt.length) ? null : Nt;
        return this.byId.set(tt, Ut), Ut
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let rt = 1; rt < 65536; rt++) void 0 !== kt.k[rt] && null !== this.get(rt) && (tt[rt] = 1);
        return tt
      }
      drawPixel(tt, rt, Bt, kt, St, Nt) {
        const Lt = function(tt, rt, Bt) {
            const kt = tt - rt + (tt - Bt);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kt))
          }(kt, St === gt ? kt : St, Nt === gt ? kt : Nt),
          Yt = this.get(Bt);
        tt[rt] = Yt[0] * Lt, tt[rt + 1] = Yt[1] * Lt, tt[rt + 2] = Yt[2] * Lt, tt[rt + 3] = 255
      }
    }
  },
  10115: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    var kt = Bt(10033);
    const St = "Air",
      Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43326: (tt, rt, Bt) => {
    var kt = Bt(43334);

    function St(tt) {
      for (var rt, Bt, St = 0, Nt = tt.length, gt = 0; gt < tt.length;) {
        for (rt = tt[gt], Bt = 0; gt < Nt && tt[gt] === rt;) ++gt, ++Bt;
        St += kt.log2(Bt) / 7 | 0, St += kt.log2(rt >>> 0) / 7 | 0, St += 2
      }
      return St
    }
    rt.size = St, rt.encode = function(tt, rt) {
      rt || (rt = new Uint8Array(St(tt)));
      for (var Bt, kt, Nt = 0, gt = rt.length, Lt = 0; Lt < tt.length;) {
        for (Bt = tt[Lt], kt = 0; Lt < tt.length && tt[Lt] === Bt;) ++Lt, ++kt;
        for (; Nt < gt && kt >= 128;) rt[Nt++] = 128 + (127 & kt), kt >>>= 7;
        if (Nt >= gt) throw new Error("RLE buffer overflow");
        for (rt[Nt++] = kt, Bt >>>= 0; Nt < gt && Bt >= 128;) rt[Nt++] = 128 + (127 & Bt), Bt >>>= 7;
        if (Nt >= gt) throw new Error("RLE buffer overflow");
        rt[Nt++] = Bt
      }
      return rt
    }, rt.decode = function(tt, rt) {
      for (var Bt, kt, St, Nt, gt = rt.length, Lt = tt.length, Yt = 0, Dt = 0; Dt < Lt;) {
        for (Bt = 0, kt = 0; Dt < Lt && tt[Dt] >= 128;) Bt += (127 & tt[Dt++]) << kt, kt += 7;
        if (Bt += tt[Dt++] << kt, Dt >= Lt) throw new Error("RLE buffer underrun");
        if (Yt + Bt > gt) throw new Error("Chunk buffer overflow");
        for (St = 0, kt = 0; Dt < Lt && tt[Dt] >= 128;) St += (127 & tt[Dt++]) << kt, kt += 7;
        if (Dt >= Lt) throw new Error("RLE buffer underrun");
        for (St += tt[Dt++] << kt, Nt = 0; Nt < Bt; ++Nt) rt[Yt++] = St
      }
      return rt
    }
  },
  43334: (tt, rt) => {
    function Bt(tt) {
      var rt = 32;
      return (tt &= -tt) && rt--, 65535 & tt && (rt -= 16), 16711935 & tt && (rt -= 8), 252645135 & tt && (rt -= 4), 858993459 & tt && (rt -= 2), 1431655765 & tt && (rt -= 1), rt
    }
    rt.INT_BITS = 32, rt.INT_MAX = 2147483647, rt.INT_MIN = -1 << 31, rt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, rt.abs = function(tt) {
      var rt = tt >> 31;
      return (tt ^ rt) - rt
    }, rt.min = function(tt, rt) {
      return rt ^ (tt ^ rt) & -(tt < rt)
    }, rt.max = function(tt, rt) {
      return tt ^ (tt ^ rt) & -(tt < rt)
    }, rt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, rt.log2 = function(tt) {
      var rt, Bt;
      return rt = (tt > 65535) << 4, rt |= Bt = ((tt >>>= rt) > 255) << 3, rt |= Bt = ((tt >>>= Bt) > 15) << 2, (rt |= Bt = ((tt >>>= Bt) > 3) << 1) | (tt >>>= Bt) >> 1
    }, rt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, rt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, rt.countTrailingZeros = Bt, rt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, rt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, rt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var kt = new Array(256);
    ! function(tt) {
      for (var rt = 0; rt < 256; ++rt) {
        var Bt = rt,
          kt = rt,
          St = 7;
        for (Bt >>>= 1; Bt; Bt >>>= 1) kt <<= 1, kt |= 1 & Bt, --St;
        tt[rt] = kt << St & 255
      }
    }(kt), rt.reverse = function(tt) {
      return kt[255 & tt] << 24 | kt[tt >>> 8 & 255] << 16 | kt[tt >>> 16 & 255] << 8 | kt[tt >>> 24 & 255]
    }, rt.interleave2 = function(tt, rt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (rt = 1431655765 & ((rt = 858993459 & ((rt = 252645135 & ((rt = 16711935 & ((rt &= 65535) | rt << 8)) | rt << 4)) | rt << 2)) | rt << 1)) << 1
    }, rt.deinterleave2 = function(tt, rt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> rt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, rt.interleave3 = function(tt, rt, Bt) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (rt = 1227133513 & ((rt = 3272356035 & ((rt = 251719695 & ((rt = 4278190335 & ((rt &= 1023) | rt << 16)) | rt << 8)) | rt << 4)) | rt << 2)) << 1) | (Bt = 1227133513 & ((Bt = 3272356035 & ((Bt = 251719695 & ((Bt = 4278190335 & ((Bt &= 1023) | Bt << 16)) | Bt << 8)) | Bt << 4)) | Bt << 2)) << 2
    }, rt.deinterleave3 = function(tt, rt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> rt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, rt.nextCombination = function(tt) {
      var rt = tt | tt - 1;
      return rt + 1 | (~rt & -~rt) - 1 >>> Bt(tt) + 1
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);