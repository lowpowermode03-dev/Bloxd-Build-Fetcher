export const id = 177;
export const ids = [177];
export const modules = {
  44035: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      emptyColumnHeight: () => sm,
      loadHeatmapSchematic: () => pm,
      readSchematicBlocks: () => Mm
    });
    var dm = Um(4223),
      xm = Um.n(dm),
      Am = Um(4191),
      Dm = Um(44039),
      Bm = Um(911),
      Pm = Um(10466),
      Lm = Um(44052);
    const Fm = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      hm = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Fm
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Fm
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Fm, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      bm = xm().Type.forSchema({
        type: "record",
        fields: hm
      }),
      am = xm().Type.forSchema({
        type: "record",
        fields: [...hm, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Fm, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Fm
          }
        }]
      }),
      km = 2,
      Rm = 6,
      lm = 16,
      Im = 4096,
      Nm = Bm.h.Bb,
      sm = -2147483648;
    async function pm(mm) {
      const Hm = await (0, Lm.b)(),
        Um = await Mm(new Uint8Array(await mm.arrayBuffer()), (mm => Hm.get(mm)));
      return {
        surface: Um.surface,
        topDown: Qm(Um.columnTops)
      }
    }
    async function Mm(mm, Hm) {
      var Um;
      if (mm.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const dm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength).getUint32(0, !0);
      if (dm > Rm) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const xm = (dm >= km ? am : bm).decode(Am.fh.from(mm.subarray(4)), 0).value;
      if (!xm) throw new Error("The file isn't a schematic.");
      if (0 === xm.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Bm = null !== (Um = xm.pasteOffset) && void 0 !== Um ? Um : {
          x: 0,
          y: 0,
          z: 0
        },
        Pm = [Bm.x, Bm.y, Bm.z].map((mm => Math.floor(mm / Nm))),
        Lm = xm.chunkData.map((mm => ({
          x: mm.x + Pm[0],
          y: mm.y + Pm[1],
          z: mm.z + Pm[2],
          rle: mm.rle
        }))),
        Fm = new Map;
      for (const [Am, bm] of Lm.entries()) {
        const mm = new Uint16Array(Nm ** 3);
        Dm.decode(bm.rle, mm), Fm.set(`${bm.x},${bm.y},${bm.z}`, mm), Am % lm === lm - 1 && await qm()
      }
      const hm = (mm, Hm, Um) => mm * Nm * Nm + Hm * Nm + Um,
        Im = (mm, Hm, Um) => {
          var dm, xm;
          const Am = Math.floor(mm / Nm),
            Dm = Math.floor(Hm / Nm),
            Bm = Math.floor(Um / Nm);
          return null !== (dm = null === (xm = Fm.get(`${Am},${Dm},${Bm}`)) || void 0 === xm ? void 0 : xm[hm(mm - Am * Nm, Hm - Dm * Nm, Um - Bm * Nm)]) && void 0 !== dm ? dm : 0
        },
        pm = new Map,
        Mm = [],
        Qm = [];
      for (const [Am, Dm] of Lm.entries()) {
        const mm = Fm.get(`${Dm.x},${Dm.y},${Dm.z}`),
          Um = [Dm.x * Nm, Dm.y * Nm, Dm.z * Nm],
          dm = (Hm, dm, xm) => Hm < 0 || dm < 0 || xm < 0 || Hm >= Nm || dm >= Nm || xm >= Nm ? Im(Um[0] + Hm, Um[1] + dm, Um[2] + xm) : mm[hm(Hm, dm, xm)],
          xm = `${Dm.x},${Dm.z}`;
        let Bm = pm.get(xm);
        void 0 === Bm && (Bm = {
          chunkX: Dm.x,
          chunkZ: Dm.z,
          heights: new Int32Array(Nm * Nm).fill(sm),
          colours: new Uint8Array(Nm * Nm * 3)
        }, pm.set(xm, Bm));
        for (let Am = 0; Am < Nm; Am++)
          for (let xm = 0; xm < Nm; xm++)
            for (let Dm = 0; Dm < Nm; Dm++) {
              const Pm = mm[hm(Am, xm, Dm)];
              if (0 === Pm) continue;
              const Lm = Um[0] + Am,
                Fm = Um[1] + xm,
                bm = Um[2] + Dm,
                am = Hm(Pm);
              if (null === am) continue;
              const km = Dm * Nm + Am;
              Fm > Bm.heights[km] && (Bm.heights[km] = Fm, Bm.colours.set(am, 3 * km));
              !Km(Pm) && (Km(dm(Am + 1, xm, Dm)) || Km(dm(Am - 1, xm, Dm)) || Km(dm(Am, xm + 1, Dm)) || Km(dm(Am, xm - 1, Dm)) || Km(dm(Am, xm, Dm + 1)) || Km(dm(Am, xm, Dm - 1))) && (Mm.push(Lm, Fm, bm), Qm.push(am[0], am[1], am[2]))
            }
        Am % lm === lm - 1 && await qm()
      }
      if (0 === Mm.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: xm.name,
        surface: {
          positions: Int32Array.from(Mm),
          colours: Uint8Array.from(Qm),
          count: Mm.length / 3
        },
        columnTops: [...pm.values()]
      }
    }

    function Km(mm) {
      if (0 === mm) return !0;
      const Hm = Pm.k[mm];
      return void 0 === Hm || Hm.zb || Hm.transTex || !1 === Hm.solid
    }

    function Qm(mm) {
      let Hm = 1 / 0,
        Um = -1 / 0,
        dm = 1 / 0,
        xm = -1 / 0;
      for (const {
          chunkX: km,
          chunkZ: Rm,
          heights: lm
        }
        of mm) lm.forEach(((mm, Am) => {
        if (mm === sm) return;
        const Dm = km * Nm + Am % Nm,
          Bm = Rm * Nm + Math.floor(Am / Nm);
        Hm = Math.min(Hm, Dm), Um = Math.max(Um, Dm), dm = Math.min(dm, Bm), xm = Math.max(xm, Bm)
      }));
      const Am = Um - Hm + 1,
        Dm = xm - dm + 1,
        Bm = Math.max(1, Math.ceil(Am / Im), Math.ceil(Dm / Im)),
        Pm = Math.ceil(Am / Bm),
        Lm = Math.ceil(Dm / Bm),
        Fm = document.createElement("canvas");
      Fm.width = Pm, Fm.height = Lm;
      const hm = Fm.getContext("2d");
      if (!hm) throw new Error("Couldn't draw the schematic from above.");
      const bm = hm.createImageData(Pm, Lm),
        am = new Int32Array(Pm * Lm).fill(sm);
      for (const {
          chunkX: km,
          chunkZ: Rm,
          heights: lm,
          colours: Im
        }
        of mm) lm.forEach(((mm, Hm) => {
        const xm = km * Nm + Hm % Nm,
          Am = Rm * Nm + Math.floor(Hm / Nm),
          Dm = Math.floor((Am - dm) / Bm) * Pm + Math.floor((Um - xm) / Bm);
        mm === sm || mm <= am[Dm] || (am[Dm] = mm, bm.data.set(Im.subarray(3 * Hm, 3 * Hm + 3), 4 * Dm), bm.data[4 * Dm + 3] = 255)
      }));
      return hm.putImageData(bm, 0, 0), {
        maxX: Um,
        minZ: dm,
        width: Pm * Bm,
        depth: Lm * Bm,
        canvas: Fm
      }
    }

    function qm() {
      return new Promise((mm => {
        setTimeout(mm, 0)
      }))
    }
  },
  44052: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(44058);
    async function xm() {
      const {
        averageColors: mm
      } = await Um.e(9).then((() => Um(40298)));
      return new dm.c(mm)
    }
  },
  44058: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      g: () => Dm
    });
    var dm = Um(10466);
    const xm = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Am = [150, 150, 150],
      Dm = -2147483648;
    class Bm {
      constructor(mm) {
        this.averages = mm, this.byId = new Map
      }
      get(mm) {
        var Hm, Um, Dm, Bm, Pm;
        const Lm = this.byId.get(mm);
        if (void 0 !== Lm) return Lm;
        const Fm = null !== (Hm = null === (Um = dm.k[mm]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : "",
          hm = Fm.split("|")[0],
          bm = null !== (Dm = this.averages[Fm]) && void 0 !== Dm ? Dm : this.averages[hm],
          am = null !== (Bm = null !== (Pm = null === bm || void 0 === bm ? void 0 : bm[0]) && void 0 !== Pm ? Pm : xm[hm]) && void 0 !== Bm ? Bm : 0 === (null === bm || void 0 === bm ? void 0 : bm.length) ? null : Am;
        return this.byId.set(mm, am), am
      }
      getDrawnIds() {
        const mm = new Uint8Array(65536);
        for (let Hm = 1; Hm < 65536; Hm++) void 0 !== dm.k[Hm] && null !== this.get(Hm) && (mm[Hm] = 1);
        return mm
      }
      drawPixel(mm, Hm, Um, dm, xm, Am) {
        const Bm = function(mm, Hm, Um) {
            const dm = mm - Hm + (mm - Um);
            return Math.max(.65, Math.min(1.2, .97 + .055 * dm))
          }(dm, xm === Dm ? dm : xm, Am === Dm ? dm : Am),
          Pm = this.get(Um);
        mm[Hm] = Pm[0] * Bm, mm[Hm + 1] = Pm[1] * Bm, mm[Hm + 2] = Pm[2] * Bm, mm[Hm + 3] = 255
      }
    }
  },
  10594: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => Am
    });
    var dm = Um(10508);
    const xm = "Air",
      Am = new dm.h(xm, 0, "", (0, dm.t)(""))
  },
  44039: (mm, Hm, Um) => {
    var dm = Um(44047);

    function xm(mm) {
      for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
        for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
        xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
      }
      return xm
    }
    Hm.size = xm, Hm.encode = function(mm, Hm) {
      Hm || (Hm = new Uint8Array(xm(mm)));
      for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
        for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
        for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
        if (Am >= Dm) throw new Error("RLE buffer overflow");
        for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
        if (Am >= Dm) throw new Error("RLE buffer overflow");
        Hm[Am++] = Um
      }
      return Hm
    }, Hm.decode = function(mm, Hm) {
      for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
        for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
        if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
        if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
        for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
        if (Lm >= Bm) throw new Error("RLE buffer underrun");
        for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
      }
      return Hm
    }
  },
  44047: (mm, Hm) => {
    function Um(mm) {
      var Hm = 32;
      return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
    }
    Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
      return (mm > 0) - (mm < 0)
    }, Hm.abs = function(mm) {
      var Hm = mm >> 31;
      return (mm ^ Hm) - Hm
    }, Hm.min = function(mm, Hm) {
      return Hm ^ (mm ^ Hm) & -(mm < Hm)
    }, Hm.max = function(mm, Hm) {
      return mm ^ (mm ^ Hm) & -(mm < Hm)
    }, Hm.isPow2 = function(mm) {
      return !(mm & mm - 1) && !!mm
    }, Hm.log2 = function(mm) {
      var Hm, Um;
      return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
    }, Hm.log10 = function(mm) {
      return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
    }, Hm.popCount = function(mm) {
      return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
    }, Hm.countTrailingZeros = Um, Hm.nextPow2 = function(mm) {
      return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
    }, Hm.prevPow2 = function(mm) {
      return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
    }, Hm.parity = function(mm) {
      return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
    };
    var dm = new Array(256);
    ! function(mm) {
      for (var Hm = 0; Hm < 256; ++Hm) {
        var Um = Hm,
          dm = Hm,
          xm = 7;
        for (Um >>>= 1; Um; Um >>>= 1) dm <<= 1, dm |= 1 & Um, --xm;
        mm[Hm] = dm << xm & 255
      }
    }(dm), Hm.reverse = function(mm) {
      return dm[255 & mm] << 24 | dm[mm >>> 8 & 255] << 16 | dm[mm >>> 16 & 255] << 8 | dm[mm >>> 24 & 255]
    }, Hm.interleave2 = function(mm, Hm) {
      return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (Hm = 1431655765 & ((Hm = 858993459 & ((Hm = 252645135 & ((Hm = 16711935 & ((Hm &= 65535) | Hm << 8)) | Hm << 4)) | Hm << 2)) | Hm << 1)) << 1
    }, Hm.deinterleave2 = function(mm, Hm) {
      return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> Hm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
    }, Hm.interleave3 = function(mm, Hm, Um) {
      return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (Hm = 1227133513 & ((Hm = 3272356035 & ((Hm = 251719695 & ((Hm = 4278190335 & ((Hm &= 1023) | Hm << 16)) | Hm << 8)) | Hm << 4)) | Hm << 2)) << 1) | (Um = 1227133513 & ((Um = 3272356035 & ((Um = 251719695 & ((Um = 4278190335 & ((Um &= 1023) | Um << 16)) | Um << 8)) | Um << 4)) | Um << 2)) << 2
    }, Hm.deinterleave3 = function(mm, Hm) {
      return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> Hm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
    }, Hm.nextCombination = function(mm) {
      var Hm = mm | mm - 1;
      return Hm + 1 | (~Hm & -~Hm) - 1 >>> Um(mm) + 1
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);