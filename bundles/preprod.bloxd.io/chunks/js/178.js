export const id = 178;
export const ids = [178];
export const modules = {
  43708: (mm, xm, Qm) => {
    var am = Qm(43712);

    function Xm(mm) {
      for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
        for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
        Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
      }
      return Xm
    }
    xm.size = Xm, xm.encode = function(mm, xm) {
      xm || (xm = new Uint8Array(Xm(mm)));
      for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
        for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
        for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
        if (Om >= nm) throw new Error("RLE buffer overflow");
        for (xm[Om++] = am, Qm >>>= 0; Om < nm && Qm >= 128;) xm[Om++] = 128 + (127 & Qm), Qm >>>= 7;
        if (Om >= nm) throw new Error("RLE buffer overflow");
        xm[Om++] = Qm
      }
      return xm
    }, xm.decode = function(mm, xm) {
      for (var Qm, am, Xm, Om, nm = xm.length, gm = mm.length, Ym = 0, cm = 0; cm < gm;) {
        for (Qm = 0, am = 0; cm < gm && mm[cm] >= 128;) Qm += (127 & mm[cm++]) << am, am += 7;
        if (Qm += mm[cm++] << am, cm >= gm) throw new Error("RLE buffer underrun");
        if (Ym + Qm > nm) throw new Error("Chunk buffer overflow");
        for (Xm = 0, am = 0; cm < gm && mm[cm] >= 128;) Xm += (127 & mm[cm++]) << am, am += 7;
        if (cm >= gm) throw new Error("RLE buffer underrun");
        for (Xm += mm[cm++] << am, Om = 0; Om < Qm; ++Om) xm[Ym++] = Xm
      }
      return xm
    }
  },
  43712: (mm, xm) => {
    function Qm(mm) {
      var xm = 32;
      return (mm &= -mm) && xm--, 65535 & mm && (xm -= 16), 16711935 & mm && (xm -= 8), 252645135 & mm && (xm -= 4), 858993459 & mm && (xm -= 2), 1431655765 & mm && (xm -= 1), xm
    }
    xm.INT_BITS = 32, xm.INT_MAX = 2147483647, xm.INT_MIN = -1 << 31, xm.sign = function(mm) {
      return (mm > 0) - (mm < 0)
    }, xm.abs = function(mm) {
      var xm = mm >> 31;
      return (mm ^ xm) - xm
    }, xm.min = function(mm, xm) {
      return xm ^ (mm ^ xm) & -(mm < xm)
    }, xm.max = function(mm, xm) {
      return mm ^ (mm ^ xm) & -(mm < xm)
    }, xm.isPow2 = function(mm) {
      return !(mm & mm - 1) && !!mm
    }, xm.log2 = function(mm) {
      var xm, Qm;
      return xm = (mm > 65535) << 4, xm |= Qm = ((mm >>>= xm) > 255) << 3, xm |= Qm = ((mm >>>= Qm) > 15) << 2, (xm |= Qm = ((mm >>>= Qm) > 3) << 1) | (mm >>>= Qm) >> 1
    }, xm.log10 = function(mm) {
      return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
    }, xm.popCount = function(mm) {
      return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
    }, xm.countTrailingZeros = Qm, xm.nextPow2 = function(mm) {
      return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
    }, xm.prevPow2 = function(mm) {
      return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
    }, xm.parity = function(mm) {
      return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
    };
    var am = new Array(256);
    ! function(mm) {
      for (var xm = 0; xm < 256; ++xm) {
        var Qm = xm,
          am = xm,
          Xm = 7;
        for (Qm >>>= 1; Qm; Qm >>>= 1) am <<= 1, am |= 1 & Qm, --Xm;
        mm[xm] = am << Xm & 255
      }
    }(am), xm.reverse = function(mm) {
      return am[255 & mm] << 24 | am[mm >>> 8 & 255] << 16 | am[mm >>> 16 & 255] << 8 | am[mm >>> 24 & 255]
    }, xm.interleave2 = function(mm, xm) {
      return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (xm = 1431655765 & ((xm = 858993459 & ((xm = 252645135 & ((xm = 16711935 & ((xm &= 65535) | xm << 8)) | xm << 4)) | xm << 2)) | xm << 1)) << 1
    }, xm.deinterleave2 = function(mm, xm) {
      return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> xm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
    }, xm.interleave3 = function(mm, xm, Qm) {
      return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (xm = 1227133513 & ((xm = 3272356035 & ((xm = 251719695 & ((xm = 4278190335 & ((xm &= 1023) | xm << 16)) | xm << 8)) | xm << 4)) | xm << 2)) << 1) | (Qm = 1227133513 & ((Qm = 3272356035 & ((Qm = 251719695 & ((Qm = 4278190335 & ((Qm &= 1023) | Qm << 16)) | Qm << 8)) | Qm << 4)) | Qm << 2)) << 2
    }, xm.deinterleave3 = function(mm, xm) {
      return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> xm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
    }, xm.nextCombination = function(mm) {
      var xm = mm | mm - 1;
      return xm + 1 | (~xm & -~xm) - 1 >>> Qm(mm) + 1
    }
  },
  43701: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      emptyColumnHeight: () => tm,
      loadHeatmapSchematic: () => Jm,
      readSchematicBlocks: () => Am
    });
    var am = Qm(4231),
      Xm = Qm.n(am),
      Om = Qm(4201),
      nm = Qm(43708),
      gm = Qm(898),
      Ym = Qm(10442),
      cm = Qm(43718);
    const Km = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      ym = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Km
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Km
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Km, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      em = Xm().Type.forSchema({
        type: "record",
        fields: ym
      }),
      Fm = Xm().Type.forSchema({
        type: "record",
        fields: [...ym, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Km, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Km
          }
        }]
      }),
      bm = 2,
      Vm = 6,
      Dm = 16,
      um = 4096,
      Pm = gm.g.vy,
      tm = -2147483648;
    async function Jm(mm) {
      const xm = await (0, cm.e)(),
        Qm = await Am(new Uint8Array(await mm.arrayBuffer()), (mm => xm.get(mm)));
      return {
        surface: Qm.surface,
        topDown: km(Qm.columnTops)
      }
    }
    async function Am(mm, xm) {
      var Qm;
      if (mm.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const am = new DataView(mm.buffer, mm.byteOffset, mm.byteLength).getUint32(0, !0);
      if (am > Vm) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Xm = (am >= bm ? Fm : em).decode(Om.CK.from(mm.subarray(4)), 0).value;
      if (!Xm) throw new Error("The file isn't a schematic.");
      if (0 === Xm.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const gm = null !== (Qm = Xm.pasteOffset) && void 0 !== Qm ? Qm : {
          x: 0,
          y: 0,
          z: 0
        },
        Ym = [gm.x, gm.y, gm.z].map((mm => Math.floor(mm / Pm))),
        cm = Xm.chunkData.map((mm => ({
          x: mm.x + Ym[0],
          y: mm.y + Ym[1],
          z: mm.z + Ym[2],
          rle: mm.rle
        }))),
        Km = new Map;
      for (const [Om, em] of cm.entries()) {
        const mm = new Uint16Array(Pm ** 3);
        nm.decode(em.rle, mm), Km.set(`${em.x},${em.y},${em.z}`, mm), Om % Dm === Dm - 1 && await om()
      }
      const ym = (mm, xm, Qm) => mm * Pm * Pm + xm * Pm + Qm,
        um = (mm, xm, Qm) => {
          var am, Xm;
          const Om = Math.floor(mm / Pm),
            nm = Math.floor(xm / Pm),
            gm = Math.floor(Qm / Pm);
          return null !== (am = null === (Xm = Km.get(`${Om},${nm},${gm}`)) || void 0 === Xm ? void 0 : Xm[ym(mm - Om * Pm, xm - nm * Pm, Qm - gm * Pm)]) && void 0 !== am ? am : 0
        },
        Jm = new Map,
        Am = [],
        km = [];
      for (const [Om, nm] of cm.entries()) {
        const mm = Km.get(`${nm.x},${nm.y},${nm.z}`),
          Qm = [nm.x * Pm, nm.y * Pm, nm.z * Pm],
          am = (xm, am, Xm) => xm < 0 || am < 0 || Xm < 0 || xm >= Pm || am >= Pm || Xm >= Pm ? um(Qm[0] + xm, Qm[1] + am, Qm[2] + Xm) : mm[ym(xm, am, Xm)],
          Xm = `${nm.x},${nm.z}`;
        let gm = Jm.get(Xm);
        void 0 === gm && (gm = {
          chunkX: nm.x,
          chunkZ: nm.z,
          heights: new Int32Array(Pm * Pm).fill(tm),
          colours: new Uint8Array(Pm * Pm * 3)
        }, Jm.set(Xm, gm));
        for (let Om = 0; Om < Pm; Om++)
          for (let Xm = 0; Xm < Pm; Xm++)
            for (let nm = 0; nm < Pm; nm++) {
              const Ym = mm[ym(Om, Xm, nm)];
              if (0 === Ym) continue;
              const cm = Qm[0] + Om,
                Km = Qm[1] + Xm,
                em = Qm[2] + nm,
                Fm = xm(Ym);
              if (null === Fm) continue;
              const bm = nm * Pm + Om;
              Km > gm.heights[bm] && (gm.heights[bm] = Km, gm.colours.set(Fm, 3 * bm));
              !Zm(Ym) && (Zm(am(Om + 1, Xm, nm)) || Zm(am(Om - 1, Xm, nm)) || Zm(am(Om, Xm + 1, nm)) || Zm(am(Om, Xm - 1, nm)) || Zm(am(Om, Xm, nm + 1)) || Zm(am(Om, Xm, nm - 1))) && (Am.push(cm, Km, em), km.push(Fm[0], Fm[1], Fm[2]))
            }
        Om % Dm === Dm - 1 && await om()
      }
      if (0 === Am.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Xm.name,
        surface: {
          positions: Int32Array.from(Am),
          colours: Uint8Array.from(km),
          count: Am.length / 3
        },
        columnTops: [...Jm.values()]
      }
    }

    function Zm(mm) {
      if (0 === mm) return !0;
      const xm = Ym.k[mm];
      return void 0 === xm || xm.ly || xm.transTex || !1 === xm.solid
    }

    function km(mm) {
      let xm = 1 / 0,
        Qm = -1 / 0,
        am = 1 / 0,
        Xm = -1 / 0;
      for (const {
          chunkX: bm,
          chunkZ: Vm,
          heights: Dm
        }
        of mm) Dm.forEach(((mm, Om) => {
        if (mm === tm) return;
        const nm = bm * Pm + Om % Pm,
          gm = Vm * Pm + Math.floor(Om / Pm);
        xm = Math.min(xm, nm), Qm = Math.max(Qm, nm), am = Math.min(am, gm), Xm = Math.max(Xm, gm)
      }));
      const Om = Qm - xm + 1,
        nm = Xm - am + 1,
        gm = Math.max(1, Math.ceil(Om / um), Math.ceil(nm / um)),
        Ym = Math.ceil(Om / gm),
        cm = Math.ceil(nm / gm),
        Km = document.createElement("canvas");
      Km.width = Ym, Km.height = cm;
      const ym = Km.getContext("2d");
      if (!ym) throw new Error("Couldn't draw the schematic from above.");
      const em = ym.createImageData(Ym, cm),
        Fm = new Int32Array(Ym * cm).fill(tm);
      for (const {
          chunkX: bm,
          chunkZ: Vm,
          heights: Dm,
          colours: um
        }
        of mm) Dm.forEach(((mm, xm) => {
        const Xm = bm * Pm + xm % Pm,
          Om = Vm * Pm + Math.floor(xm / Pm),
          nm = Math.floor((Om - am) / gm) * Ym + Math.floor((Qm - Xm) / gm);
        mm === tm || mm <= Fm[nm] || (Fm[nm] = mm, em.data.set(um.subarray(3 * xm, 3 * xm + 3), 4 * nm), em.data[4 * nm + 3] = 255)
      }));
      return ym.putImageData(em, 0, 0), {
        maxX: Qm,
        minZ: am,
        width: Ym * gm,
        depth: cm * gm,
        canvas: Km
      }
    }

    function om() {
      return new Promise((mm => {
        setTimeout(mm, 0)
      }))
    }
  },
  43718: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(43721);
    async function Xm() {
      const {
        averageColors: mm
      } = await Qm.e(9).then((() => Qm(40004)));
      return new am.e(mm)
    }
  },
  43721: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(10442);
    const Xm = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Om = [150, 150, 150],
      nm = -2147483648;
    class gm {
      constructor(mm) {
        this.averages = mm, this.byId = new Map
      }
      get(mm) {
        var xm, Qm, nm, gm, Ym;
        const cm = this.byId.get(mm);
        if (void 0 !== cm) return cm;
        const Km = null !== (xm = null === (Qm = am.k[mm]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : "",
          ym = Km.split("|")[0],
          em = null !== (nm = this.averages[Km]) && void 0 !== nm ? nm : this.averages[ym],
          Fm = null !== (gm = null !== (Ym = null === em || void 0 === em ? void 0 : em[0]) && void 0 !== Ym ? Ym : Xm[ym]) && void 0 !== gm ? gm : 0 === (null === em || void 0 === em ? void 0 : em.length) ? null : Om;
        return this.byId.set(mm, Fm), Fm
      }
      getDrawnIds() {
        const mm = new Uint8Array(65536);
        for (let xm = 1; xm < 65536; xm++) void 0 !== am.k[xm] && null !== this.get(xm) && (mm[xm] = 1);
        return mm
      }
      drawPixel(mm, xm, Qm, am, Xm, Om) {
        const gm = function(mm, xm, Qm) {
            const am = mm - xm + (mm - Qm);
            return Math.max(.65, Math.min(1.2, .97 + .055 * am))
          }(am, Xm === nm ? am : Xm, Om === nm ? am : Om),
          Ym = this.get(Qm);
        mm[xm] = Ym[0] * gm, mm[xm + 1] = Ym[1] * gm, mm[xm + 2] = Ym[2] * gm, mm[xm + 3] = 255
      }
    }
  },
  10575: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => Om
    });
    var am = Qm(10480);
    const Xm = "Air",
      Om = new am.g(Xm, 0, "", (0, am.n)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);