export const id = 381;
export const ids = [381];
export const modules = {
  55848: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _TGATextureLoader: () => Bm
    });
    var dm = Um(44114);

    function xm(mm) {
      let Hm = 0;
      return {
        id_length: mm[Hm++],
        colormap_type: mm[Hm++],
        image_type: mm[Hm++],
        colormap_index: mm[Hm++] | mm[Hm++] << 8,
        colormap_length: mm[Hm++] | mm[Hm++] << 8,
        colormap_size: mm[Hm++],
        origin: [mm[Hm++] | mm[Hm++] << 8, mm[Hm++] | mm[Hm++] << 8],
        width: mm[Hm++] | mm[Hm++] << 8,
        height: mm[Hm++] | mm[Hm++] << 8,
        pixel_size: mm[Hm++],
        flags: mm[17]
      }
    }

    function Am(mm, Hm) {
      if (Hm.length < 19) return void dm.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Um = 18;
      const Am = xm(Hm);
      if (Am.id_length + Um > Hm.length) return void dm.c.Error("Unable to load TGA file - Not enough data");
      Um += Am.id_length;
      let Bm, Pm = !1,
        Lm = !1,
        Fm = !1;
      switch (Am.image_type) {
        case 9:
          Pm = !0;
        case 1:
          Lm = !0;
          break;
        case 10:
          Pm = !0;
        case 2:
          break;
        case 11:
          Pm = !0;
        case 3:
          Fm = !0
      }
      const hm = Am.pixel_size >> 3,
        bm = Am.width * Am.height * hm;
      let am, km, Rm, lm, Im, Nm, sm;
      if (Lm && (am = Hm.subarray(Um, Um += Am.colormap_length * (Am.colormap_size >> 3))), Pm) {
        let mm, dm, xm;
        Bm = new Uint8Array(bm);
        let Am = 0;
        const Dm = new Uint8Array(hm);
        for (; Um < bm && Am < bm;)
          if (mm = Hm[Um++], dm = 1 + (127 & mm), 128 & mm) {
            for (xm = 0; xm < hm; ++xm) Dm[xm] = Hm[Um++];
            for (xm = 0; xm < dm; ++xm) Bm.set(Dm, Am + xm * hm);
            Am += hm * dm
          } else {
            for (dm *= hm, xm = 0; xm < dm; ++xm) Bm[Am + xm] = Hm[Um++];
            Am += dm
          }
      } else Bm = Hm.subarray(Um, Um + (Lm ? Am.width * Am.height : bm));
      switch ((48 & Am.flags) >> 4) {
        default:
        case 2:
          km = 0, lm = 1, sm = Am.width, Rm = 0, Im = 1, Nm = Am.height;
          break;
        case 0:
          km = 0, lm = 1, sm = Am.width, Rm = Am.height - 1, Im = -1, Nm = -1;
          break;
        case 3:
          km = Am.width - 1, lm = -1, sm = -1, Rm = 0, Im = 1, Nm = Am.height;
          break;
        case 1:
          km = Am.width - 1, lm = -1, sm = -1, Rm = Am.height - 1, Im = -1, Nm = -1
      }
      const pm = "_getImageData" + (Fm ? "Grey" : "") + Am.pixel_size + "bits",
        Mm = Dm[pm](Am, am, Bm, Rm, Im, Nm, km, lm, sm);
      mm.JR()._uploadDataToTextureDirectly(mm, Mm)
    }
    const Dm = {
      GetTGAHeader: xm,
      UploadContent: Am,
      _getImageData8bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = Hm,
          hm = mm.width,
          bm = mm.height;
        let am, km, Rm, lm = 0;
        const Im = new Uint8Array(hm * bm * 4);
        for (Rm = dm; Rm !== Am; Rm += xm)
          for (km = Dm; km !== Pm; km += Bm, lm++) am = Lm[lm], Im[4 * (km + hm * Rm) + 3] = 255, Im[4 * (km + hm * Rm) + 2] = Fm[3 * am + 0], Im[4 * (km + hm * Rm) + 1] = Fm[3 * am + 1], Im[4 * (km + hm * Rm) + 0] = Fm[3 * am + 2];
        return Im
      },
      _getImageData16bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = mm.width,
          hm = mm.height;
        let bm, am, km, Rm = 0;
        const lm = new Uint8Array(Fm * hm * 4);
        for (km = dm; km !== Am; km += xm)
          for (am = Dm; am !== Pm; am += Bm, Rm += 2) {
            bm = Lm[Rm + 0] + (Lm[Rm + 1] << 8);
            const mm = 255 * ((31744 & bm) >> 10) / 31 | 0,
              Hm = 255 * ((992 & bm) >> 5) / 31 | 0,
              Um = 255 * (31 & bm) / 31 | 0;
            lm[4 * (am + Fm * km) + 0] = mm, lm[4 * (am + Fm * km) + 1] = Hm, lm[4 * (am + Fm * km) + 2] = Um, lm[4 * (am + Fm * km) + 3] = 32768 & bm ? 0 : 255
          }
        return lm
      },
      _getImageData24bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = mm.width,
          hm = mm.height;
        let bm, am, km = 0;
        const Rm = new Uint8Array(Fm * hm * 4);
        for (am = dm; am !== Am; am += xm)
          for (bm = Dm; bm !== Pm; bm += Bm, km += 3) Rm[4 * (bm + Fm * am) + 3] = 255, Rm[4 * (bm + Fm * am) + 2] = Lm[km + 0], Rm[4 * (bm + Fm * am) + 1] = Lm[km + 1], Rm[4 * (bm + Fm * am) + 0] = Lm[km + 2];
        return Rm
      },
      _getImageData32bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = mm.width,
          hm = mm.height;
        let bm, am, km = 0;
        const Rm = new Uint8Array(Fm * hm * 4);
        for (am = dm; am !== Am; am += xm)
          for (bm = Dm; bm !== Pm; bm += Bm, km += 4) Rm[4 * (bm + Fm * am) + 2] = Lm[km + 0], Rm[4 * (bm + Fm * am) + 1] = Lm[km + 1], Rm[4 * (bm + Fm * am) + 0] = Lm[km + 2], Rm[4 * (bm + Fm * am) + 3] = Lm[km + 3];
        return Rm
      },
      _getImageDataGrey8bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = mm.width,
          hm = mm.height;
        let bm, am, km, Rm = 0;
        const lm = new Uint8Array(Fm * hm * 4);
        for (km = dm; km !== Am; km += xm)
          for (am = Dm; am !== Pm; am += Bm, Rm++) bm = Lm[Rm], lm[4 * (am + Fm * km) + 0] = bm, lm[4 * (am + Fm * km) + 1] = bm, lm[4 * (am + Fm * km) + 2] = bm, lm[4 * (am + Fm * km) + 3] = 255;
        return lm
      },
      _getImageDataGrey16bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = Um,
          Fm = mm.width,
          hm = mm.height;
        let bm, am, km = 0;
        const Rm = new Uint8Array(Fm * hm * 4);
        for (am = dm; am !== Am; am += xm)
          for (bm = Dm; bm !== Pm; bm += Bm, km += 2) Rm[4 * (bm + Fm * am) + 0] = Lm[km + 0], Rm[4 * (bm + Fm * am) + 1] = Lm[km + 0], Rm[4 * (bm + Fm * am) + 2] = Lm[km + 0], Rm[4 * (bm + Fm * am) + 3] = Lm[km + 1];
        return Rm
      }
    };
    class Bm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(mm, Hm, Um) {
        const dm = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
          Dm = xm(dm);
        Um(Dm.width, Dm.height, Hm.generateMipMaps, !1, (() => {
          Am(Hm, dm)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);