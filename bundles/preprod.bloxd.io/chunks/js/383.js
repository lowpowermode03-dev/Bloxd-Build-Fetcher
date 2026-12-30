export const id = 383;
export const ids = [383];
export const modules = {
  55566: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _TGATextureLoader: () => gm
    });
    var am = Qm(43756);

    function Xm(mm) {
      let xm = 0;
      return {
        id_length: mm[xm++],
        colormap_type: mm[xm++],
        image_type: mm[xm++],
        colormap_index: mm[xm++] | mm[xm++] << 8,
        colormap_length: mm[xm++] | mm[xm++] << 8,
        colormap_size: mm[xm++],
        origin: [mm[xm++] | mm[xm++] << 8, mm[xm++] | mm[xm++] << 8],
        width: mm[xm++] | mm[xm++] << 8,
        height: mm[xm++] | mm[xm++] << 8,
        pixel_size: mm[xm++],
        flags: mm[17]
      }
    }

    function Om(mm, xm) {
      if (xm.length < 19) return void am.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Qm = 18;
      const Om = Xm(xm);
      if (Om.id_length + Qm > xm.length) return void am.c.Error("Unable to load TGA file - Not enough data");
      Qm += Om.id_length;
      let gm, Ym = !1,
        cm = !1,
        Km = !1;
      switch (Om.image_type) {
        case 9:
          Ym = !0;
        case 1:
          cm = !0;
          break;
        case 10:
          Ym = !0;
        case 2:
          break;
        case 11:
          Ym = !0;
        case 3:
          Km = !0
      }
      const ym = Om.pixel_size >> 3,
        em = Om.width * Om.height * ym;
      let Fm, bm, Vm, Dm, um, Pm, tm;
      if (cm && (Fm = xm.subarray(Qm, Qm += Om.colormap_length * (Om.colormap_size >> 3))), Ym) {
        let mm, am, Xm;
        gm = new Uint8Array(em);
        let Om = 0;
        const nm = new Uint8Array(ym);
        for (; Qm < em && Om < em;)
          if (mm = xm[Qm++], am = 1 + (127 & mm), 128 & mm) {
            for (Xm = 0; Xm < ym; ++Xm) nm[Xm] = xm[Qm++];
            for (Xm = 0; Xm < am; ++Xm) gm.set(nm, Om + Xm * ym);
            Om += ym * am
          } else {
            for (am *= ym, Xm = 0; Xm < am; ++Xm) gm[Om + Xm] = xm[Qm++];
            Om += am
          }
      } else gm = xm.subarray(Qm, Qm + (cm ? Om.width * Om.height : em));
      switch ((48 & Om.flags) >> 4) {
        default:
        case 2:
          bm = 0, Dm = 1, tm = Om.width, Vm = 0, um = 1, Pm = Om.height;
          break;
        case 0:
          bm = 0, Dm = 1, tm = Om.width, Vm = Om.height - 1, um = -1, Pm = -1;
          break;
        case 3:
          bm = Om.width - 1, Dm = -1, tm = -1, Vm = 0, um = 1, Pm = Om.height;
          break;
        case 1:
          bm = Om.width - 1, Dm = -1, tm = -1, Vm = Om.height - 1, um = -1, Pm = -1
      }
      const Jm = "_getImageData" + (Km ? "Grey" : "") + Om.pixel_size + "bits",
        Am = nm[Jm](Om, Fm, gm, Vm, um, Pm, bm, Dm, tm);
      mm.mD()._uploadDataToTextureDirectly(mm, Am)
    }
    const nm = {
      GetTGAHeader: Xm,
      UploadContent: Om,
      _getImageData8bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = xm,
          ym = mm.width,
          em = mm.height;
        let Fm, bm, Vm, Dm = 0;
        const um = new Uint8Array(ym * em * 4);
        for (Vm = am; Vm !== Om; Vm += Xm)
          for (bm = nm; bm !== Ym; bm += gm, Dm++) Fm = cm[Dm], um[4 * (bm + ym * Vm) + 3] = 255, um[4 * (bm + ym * Vm) + 2] = Km[3 * Fm + 0], um[4 * (bm + ym * Vm) + 1] = Km[3 * Fm + 1], um[4 * (bm + ym * Vm) + 0] = Km[3 * Fm + 2];
        return um
      },
      _getImageData16bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = mm.width,
          ym = mm.height;
        let em, Fm, bm, Vm = 0;
        const Dm = new Uint8Array(Km * ym * 4);
        for (bm = am; bm !== Om; bm += Xm)
          for (Fm = nm; Fm !== Ym; Fm += gm, Vm += 2) {
            em = cm[Vm + 0] + (cm[Vm + 1] << 8);
            const mm = 255 * ((31744 & em) >> 10) / 31 | 0,
              xm = 255 * ((992 & em) >> 5) / 31 | 0,
              Qm = 255 * (31 & em) / 31 | 0;
            Dm[4 * (Fm + Km * bm) + 0] = mm, Dm[4 * (Fm + Km * bm) + 1] = xm, Dm[4 * (Fm + Km * bm) + 2] = Qm, Dm[4 * (Fm + Km * bm) + 3] = 32768 & em ? 0 : 255
          }
        return Dm
      },
      _getImageData24bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = mm.width,
          ym = mm.height;
        let em, Fm, bm = 0;
        const Vm = new Uint8Array(Km * ym * 4);
        for (Fm = am; Fm !== Om; Fm += Xm)
          for (em = nm; em !== Ym; em += gm, bm += 3) Vm[4 * (em + Km * Fm) + 3] = 255, Vm[4 * (em + Km * Fm) + 2] = cm[bm + 0], Vm[4 * (em + Km * Fm) + 1] = cm[bm + 1], Vm[4 * (em + Km * Fm) + 0] = cm[bm + 2];
        return Vm
      },
      _getImageData32bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = mm.width,
          ym = mm.height;
        let em, Fm, bm = 0;
        const Vm = new Uint8Array(Km * ym * 4);
        for (Fm = am; Fm !== Om; Fm += Xm)
          for (em = nm; em !== Ym; em += gm, bm += 4) Vm[4 * (em + Km * Fm) + 2] = cm[bm + 0], Vm[4 * (em + Km * Fm) + 1] = cm[bm + 1], Vm[4 * (em + Km * Fm) + 0] = cm[bm + 2], Vm[4 * (em + Km * Fm) + 3] = cm[bm + 3];
        return Vm
      },
      _getImageDataGrey8bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = mm.width,
          ym = mm.height;
        let em, Fm, bm, Vm = 0;
        const Dm = new Uint8Array(Km * ym * 4);
        for (bm = am; bm !== Om; bm += Xm)
          for (Fm = nm; Fm !== Ym; Fm += gm, Vm++) em = cm[Vm], Dm[4 * (Fm + Km * bm) + 0] = em, Dm[4 * (Fm + Km * bm) + 1] = em, Dm[4 * (Fm + Km * bm) + 2] = em, Dm[4 * (Fm + Km * bm) + 3] = 255;
        return Dm
      },
      _getImageDataGrey16bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = Qm,
          Km = mm.width,
          ym = mm.height;
        let em, Fm, bm = 0;
        const Vm = new Uint8Array(Km * ym * 4);
        for (Fm = am; Fm !== Om; Fm += Xm)
          for (em = nm; em !== Ym; em += gm, bm += 2) Vm[4 * (em + Km * Fm) + 0] = cm[bm + 0], Vm[4 * (em + Km * Fm) + 1] = cm[bm + 0], Vm[4 * (em + Km * Fm) + 2] = cm[bm + 0], Vm[4 * (em + Km * Fm) + 3] = cm[bm + 1];
        return Vm
      }
    };
    class gm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(mm, xm, Qm) {
        const am = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
          nm = Xm(am);
        Qm(nm.width, nm.height, xm.generateMipMaps, !1, (() => {
          Om(xm, am)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);