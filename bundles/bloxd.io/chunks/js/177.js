export const id = 177;
export const ids = [177];
export const modules = {
  43224: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      emptyColumnHeight: () => di,
      loadHeatmapSchematic: () => si,
      readSchematicBlocks: () => Oi
    });
    var ei = Ui(3469),
      Ri = Ui.n(ei),
      Wi = Ui(3430),
      mi = Ui(43226),
      li = Ui(914),
      Gi = Ui(10003),
      Ii = Ui(43232);
    const vi = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Si = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: vi
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: vi
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...vi, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Pi = Ri().Type.forSchema({
        type: "record",
        fields: Si
      }),
      Di = Ri().Type.forSchema({
        type: "record",
        fields: [...Si, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...vi, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: vi
          }
        }]
      }),
      Zi = 2,
      Xi = 6,
      Qi = 16,
      zi = 4096,
      Yi = li.e.HS,
      di = -2147483648;
    async function si(ii) {
      const ui = await (0, Ii.b)(),
        Ui = await Oi(new Uint8Array(await ii.arrayBuffer()), (ii => ui.get(ii)));
      return {
        surface: Ui.surface,
        topDown: Ti(Ui.columnTops)
      }
    }
    async function Oi(ii, ui) {
      var Ui;
      if (ii.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const ei = new DataView(ii.buffer, ii.byteOffset, ii.byteLength).getUint32(0, !0);
      if (ei > Xi) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Ri = (ei >= Zi ? Di : Pi).decode(Wi.sS.from(ii.subarray(4)), 0).value;
      if (!Ri) throw new Error("The file isn't a schematic.");
      if (0 === Ri.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const li = null !== (Ui = Ri.pasteOffset) && void 0 !== Ui ? Ui : {
          x: 0,
          y: 0,
          z: 0
        },
        Gi = [li.x, li.y, li.z].map((ii => Math.floor(ii / Yi))),
        Ii = Ri.chunkData.map((ii => ({
          x: ii.x + Gi[0],
          y: ii.y + Gi[1],
          z: ii.z + Gi[2],
          rle: ii.rle
        }))),
        vi = new Map;
      for (const [Wi, Pi] of Ii.entries()) {
        const ii = new Uint16Array(Yi ** 3);
        mi.decode(Pi.rle, ii), vi.set(`${Pi.x},${Pi.y},${Pi.z}`, ii), Wi % Qi === Qi - 1 && await qi()
      }
      const Si = (ii, ui, Ui) => ii * Yi * Yi + ui * Yi + Ui,
        zi = (ii, ui, Ui) => {
          var ei, Ri;
          const Wi = Math.floor(ii / Yi),
            mi = Math.floor(ui / Yi),
            li = Math.floor(Ui / Yi);
          return null !== (ei = null === (Ri = vi.get(`${Wi},${mi},${li}`)) || void 0 === Ri ? void 0 : Ri[Si(ii - Wi * Yi, ui - mi * Yi, Ui - li * Yi)]) && void 0 !== ei ? ei : 0
        },
        si = new Map,
        Oi = [],
        Ti = [];
      for (const [Wi, mi] of Ii.entries()) {
        const ii = vi.get(`${mi.x},${mi.y},${mi.z}`),
          Ui = [mi.x * Yi, mi.y * Yi, mi.z * Yi],
          ei = (ui, ei, Ri) => ui < 0 || ei < 0 || Ri < 0 || ui >= Yi || ei >= Yi || Ri >= Yi ? zi(Ui[0] + ui, Ui[1] + ei, Ui[2] + Ri) : ii[Si(ui, ei, Ri)],
          Ri = `${mi.x},${mi.z}`;
        let li = si.get(Ri);
        void 0 === li && (li = {
          chunkX: mi.x,
          chunkZ: mi.z,
          heights: new Int32Array(Yi * Yi).fill(di),
          colours: new Uint8Array(Yi * Yi * 3)
        }, si.set(Ri, li));
        for (let Wi = 0; Wi < Yi; Wi++)
          for (let Ri = 0; Ri < Yi; Ri++)
            for (let mi = 0; mi < Yi; mi++) {
              const Gi = ii[Si(Wi, Ri, mi)];
              if (0 === Gi) continue;
              const Ii = Ui[0] + Wi,
                vi = Ui[1] + Ri,
                Pi = Ui[2] + mi,
                Di = ui(Gi);
              if (null === Di) continue;
              const Zi = mi * Yi + Wi;
              vi > li.heights[Zi] && (li.heights[Zi] = vi, li.colours.set(Di, 3 * Zi));
              !ti(Gi) && (ti(ei(Wi + 1, Ri, mi)) || ti(ei(Wi - 1, Ri, mi)) || ti(ei(Wi, Ri + 1, mi)) || ti(ei(Wi, Ri - 1, mi)) || ti(ei(Wi, Ri, mi + 1)) || ti(ei(Wi, Ri, mi - 1))) && (Oi.push(Ii, vi, Pi), Ti.push(Di[0], Di[1], Di[2]))
            }
        Wi % Qi === Qi - 1 && await qi()
      }
      if (0 === Oi.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Ri.name,
        surface: {
          positions: Int32Array.from(Oi),
          colours: Uint8Array.from(Ti),
          count: Oi.length / 3
        },
        columnTops: [...si.values()]
      }
    }

    function ti(ii) {
      if (0 === ii) return !0;
      const ui = Gi.n[ii];
      return void 0 === ui || ui.lP || ui.transTex || !1 === ui.solid
    }

    function Ti(ii) {
      let ui = 1 / 0,
        Ui = -1 / 0,
        ei = 1 / 0,
        Ri = -1 / 0;
      for (const {
          chunkX: Zi,
          chunkZ: Xi,
          heights: Qi
        }
        of ii) Qi.forEach(((ii, Wi) => {
        if (ii === di) return;
        const mi = Zi * Yi + Wi % Yi,
          li = Xi * Yi + Math.floor(Wi / Yi);
        ui = Math.min(ui, mi), Ui = Math.max(Ui, mi), ei = Math.min(ei, li), Ri = Math.max(Ri, li)
      }));
      const Wi = Ui - ui + 1,
        mi = Ri - ei + 1,
        li = Math.max(1, Math.ceil(Wi / zi), Math.ceil(mi / zi)),
        Gi = Math.ceil(Wi / li),
        Ii = Math.ceil(mi / li),
        vi = document.createElement("canvas");
      vi.width = Gi, vi.height = Ii;
      const Si = vi.getContext("2d");
      if (!Si) throw new Error("Couldn't draw the schematic from above.");
      const Pi = Si.createImageData(Gi, Ii),
        Di = new Int32Array(Gi * Ii).fill(di);
      for (const {
          chunkX: Zi,
          chunkZ: Xi,
          heights: Qi,
          colours: zi
        }
        of ii) Qi.forEach(((ii, ui) => {
        const Ri = Zi * Yi + ui % Yi,
          Wi = Xi * Yi + Math.floor(ui / Yi),
          mi = Math.floor((Wi - ei) / li) * Gi + Math.floor((Ui - Ri) / li);
        ii === di || ii <= Di[mi] || (Di[mi] = ii, Pi.data.set(zi.subarray(3 * ui, 3 * ui + 3), 4 * mi), Pi.data[4 * mi + 3] = 255)
      }));
      return Si.putImageData(Pi, 0, 0), {
        maxX: Ui,
        minZ: ei,
        width: Gi * li,
        depth: Ii * li,
        canvas: vi
      }
    }

    function qi() {
      return new Promise((ii => {
        setTimeout(ii, 0)
      }))
    }
  },
  43232: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(43237);
    async function Ri() {
      const {
        averageColors: ii
      } = await Ui.e(9).then((() => Ui(39557)));
      return new ei.b(ii)
    }
  },
  43237: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => mi
    });
    var ei = Ui(10003);
    const Ri = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Wi = [150, 150, 150],
      mi = -2147483648;
    class li {
      constructor(ii) {
        this.averages = ii, this.byId = new Map
      }
      get(ii) {
        var ui, Ui, mi, li, Gi;
        const Ii = this.byId.get(ii);
        if (void 0 !== Ii) return Ii;
        const vi = null !== (ui = null === (Ui = ei.n[ii]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : "",
          Si = vi.split("|")[0],
          Pi = null !== (mi = this.averages[vi]) && void 0 !== mi ? mi : this.averages[Si],
          Di = null !== (li = null !== (Gi = null === Pi || void 0 === Pi ? void 0 : Pi[0]) && void 0 !== Gi ? Gi : Ri[Si]) && void 0 !== li ? li : 0 === (null === Pi || void 0 === Pi ? void 0 : Pi.length) ? null : Wi;
        return this.byId.set(ii, Di), Di
      }
      getDrawnIds() {
        const ii = new Uint8Array(65536);
        for (let ui = 1; ui < 65536; ui++) void 0 !== ei.n[ui] && null !== this.get(ui) && (ii[ui] = 1);
        return ii
      }
      drawPixel(ii, ui, Ui, ei, Ri, Wi) {
        const li = function(ii, ui, Ui) {
            const ei = ii - ui + (ii - Ui);
            return Math.max(.65, Math.min(1.2, .97 + .055 * ei))
          }(ei, Ri === mi ? ei : Ri, Wi === mi ? ei : Wi),
          Gi = this.get(Ui);
        ii[ui] = Gi[0] * li, ii[ui + 1] = Gi[1] * li, ii[ui + 2] = Gi[2] * li, ii[ui + 3] = 255
      }
    }
  },
  10132: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => Wi
    });
    var ei = Ui(10042);
    const Ri = "Air",
      Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43226: (ii, ui, Ui) => {
    var ei = Ui(43229);

    function Ri(ii) {
      for (var ui, Ui, Ri = 0, Wi = ii.length, mi = 0; mi < ii.length;) {
        for (ui = ii[mi], Ui = 0; mi < Wi && ii[mi] === ui;) ++mi, ++Ui;
        Ri += ei.log2(Ui) / 7 | 0, Ri += ei.log2(ui >>> 0) / 7 | 0, Ri += 2
      }
      return Ri
    }
    ui.size = Ri, ui.encode = function(ii, ui) {
      ui || (ui = new Uint8Array(Ri(ii)));
      for (var Ui, ei, Wi = 0, mi = ui.length, li = 0; li < ii.length;) {
        for (Ui = ii[li], ei = 0; li < ii.length && ii[li] === Ui;) ++li, ++ei;
        for (; Wi < mi && ei >= 128;) ui[Wi++] = 128 + (127 & ei), ei >>>= 7;
        if (Wi >= mi) throw new Error("RLE buffer overflow");
        for (ui[Wi++] = ei, Ui >>>= 0; Wi < mi && Ui >= 128;) ui[Wi++] = 128 + (127 & Ui), Ui >>>= 7;
        if (Wi >= mi) throw new Error("RLE buffer overflow");
        ui[Wi++] = Ui
      }
      return ui
    }, ui.decode = function(ii, ui) {
      for (var Ui, ei, Ri, Wi, mi = ui.length, li = ii.length, Gi = 0, Ii = 0; Ii < li;) {
        for (Ui = 0, ei = 0; Ii < li && ii[Ii] >= 128;) Ui += (127 & ii[Ii++]) << ei, ei += 7;
        if (Ui += ii[Ii++] << ei, Ii >= li) throw new Error("RLE buffer underrun");
        if (Gi + Ui > mi) throw new Error("Chunk buffer overflow");
        for (Ri = 0, ei = 0; Ii < li && ii[Ii] >= 128;) Ri += (127 & ii[Ii++]) << ei, ei += 7;
        if (Ii >= li) throw new Error("RLE buffer underrun");
        for (Ri += ii[Ii++] << ei, Wi = 0; Wi < Ui; ++Wi) ui[Gi++] = Ri
      }
      return ui
    }
  },
  43229: (ii, ui) => {
    function Ui(ii) {
      var ui = 32;
      return (ii &= -ii) && ui--, 65535 & ii && (ui -= 16), 16711935 & ii && (ui -= 8), 252645135 & ii && (ui -= 4), 858993459 & ii && (ui -= 2), 1431655765 & ii && (ui -= 1), ui
    }
    ui.INT_BITS = 32, ui.INT_MAX = 2147483647, ui.INT_MIN = -1 << 31, ui.sign = function(ii) {
      return (ii > 0) - (ii < 0)
    }, ui.abs = function(ii) {
      var ui = ii >> 31;
      return (ii ^ ui) - ui
    }, ui.min = function(ii, ui) {
      return ui ^ (ii ^ ui) & -(ii < ui)
    }, ui.max = function(ii, ui) {
      return ii ^ (ii ^ ui) & -(ii < ui)
    }, ui.isPow2 = function(ii) {
      return !(ii & ii - 1) && !!ii
    }, ui.log2 = function(ii) {
      var ui, Ui;
      return ui = (ii > 65535) << 4, ui |= Ui = ((ii >>>= ui) > 255) << 3, ui |= Ui = ((ii >>>= Ui) > 15) << 2, (ui |= Ui = ((ii >>>= Ui) > 3) << 1) | (ii >>>= Ui) >> 1
    }, ui.log10 = function(ii) {
      return ii >= 1e9 ? 9 : ii >= 1e8 ? 8 : ii >= 1e7 ? 7 : ii >= 1e6 ? 6 : ii >= 1e5 ? 5 : ii >= 1e4 ? 4 : ii >= 1e3 ? 3 : ii >= 100 ? 2 : ii >= 10 ? 1 : 0
    }, ui.popCount = function(ii) {
      return 16843009 * ((ii = (858993459 & (ii -= ii >>> 1 & 1431655765)) + (ii >>> 2 & 858993459)) + (ii >>> 4) & 252645135) >>> 24
    }, ui.countTrailingZeros = Ui, ui.nextPow2 = function(ii) {
      return ii += 0 === ii, --ii, ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) + 1
    }, ui.prevPow2 = function(ii) {
      return ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) - (ii >>> 1)
    }, ui.parity = function(ii) {
      return ii ^= ii >>> 16, ii ^= ii >>> 8, ii ^= ii >>> 4, 27030 >>> (ii &= 15) & 1
    };
    var ei = new Array(256);
    ! function(ii) {
      for (var ui = 0; ui < 256; ++ui) {
        var Ui = ui,
          ei = ui,
          Ri = 7;
        for (Ui >>>= 1; Ui; Ui >>>= 1) ei <<= 1, ei |= 1 & Ui, --Ri;
        ii[ui] = ei << Ri & 255
      }
    }(ei), ui.reverse = function(ii) {
      return ei[255 & ii] << 24 | ei[ii >>> 8 & 255] << 16 | ei[ii >>> 16 & 255] << 8 | ei[ii >>> 24 & 255]
    }, ui.interleave2 = function(ii, ui) {
      return (ii = 1431655765 & ((ii = 858993459 & ((ii = 252645135 & ((ii = 16711935 & ((ii &= 65535) | ii << 8)) | ii << 4)) | ii << 2)) | ii << 1)) | (ui = 1431655765 & ((ui = 858993459 & ((ui = 252645135 & ((ui = 16711935 & ((ui &= 65535) | ui << 8)) | ui << 4)) | ui << 2)) | ui << 1)) << 1
    }, ui.deinterleave2 = function(ii, ui) {
      return (ii = 65535 & ((ii = 16711935 & ((ii = 252645135 & ((ii = 858993459 & ((ii = ii >>> ui & 1431655765) | ii >>> 1)) | ii >>> 2)) | ii >>> 4)) | ii >>> 16)) << 16 >> 16
    }, ui.interleave3 = function(ii, ui, Ui) {
      return ii = 1227133513 & ((ii = 3272356035 & ((ii = 251719695 & ((ii = 4278190335 & ((ii &= 1023) | ii << 16)) | ii << 8)) | ii << 4)) | ii << 2), (ii |= (ui = 1227133513 & ((ui = 3272356035 & ((ui = 251719695 & ((ui = 4278190335 & ((ui &= 1023) | ui << 16)) | ui << 8)) | ui << 4)) | ui << 2)) << 1) | (Ui = 1227133513 & ((Ui = 3272356035 & ((Ui = 251719695 & ((Ui = 4278190335 & ((Ui &= 1023) | Ui << 16)) | Ui << 8)) | Ui << 4)) | Ui << 2)) << 2
    }, ui.deinterleave3 = function(ii, ui) {
      return (ii = 1023 & ((ii = 4278190335 & ((ii = 251719695 & ((ii = 3272356035 & ((ii = ii >>> ui & 1227133513) | ii >>> 2)) | ii >>> 4)) | ii >>> 8)) | ii >>> 16)) << 22 >> 22
    }, ui.nextCombination = function(ii) {
      var ui = ii | ii - 1;
      return ui + 1 | (~ui & -~ui) - 1 >>> Ui(ii) + 1
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);