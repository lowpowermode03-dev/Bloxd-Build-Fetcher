export const id = 377;
export const ids = [377];
export const modules = {
  55225: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _TGATextureLoader: () => li
    });
    var ei = Ui(43288);

    function Ri(ii) {
      let ui = 0;
      return {
        id_length: ii[ui++],
        colormap_type: ii[ui++],
        image_type: ii[ui++],
        colormap_index: ii[ui++] | ii[ui++] << 8,
        colormap_length: ii[ui++] | ii[ui++] << 8,
        colormap_size: ii[ui++],
        origin: [ii[ui++] | ii[ui++] << 8, ii[ui++] | ii[ui++] << 8],
        width: ii[ui++] | ii[ui++] << 8,
        height: ii[ui++] | ii[ui++] << 8,
        pixel_size: ii[ui++],
        flags: ii[17]
      }
    }

    function Wi(ii, ui) {
      if (ui.length < 19) return void ei.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Ui = 18;
      const Wi = Ri(ui);
      if (Wi.id_length + Ui > ui.length) return void ei.d.Error("Unable to load TGA file - Not enough data");
      Ui += Wi.id_length;
      let li, Gi = !1,
        Ii = !1,
        vi = !1;
      switch (Wi.image_type) {
        case 9:
          Gi = !0;
        case 1:
          Ii = !0;
          break;
        case 10:
          Gi = !0;
        case 2:
          break;
        case 11:
          Gi = !0;
        case 3:
          vi = !0
      }
      const Si = Wi.pixel_size >> 3,
        Pi = Wi.width * Wi.height * Si;
      let Di, Zi, Xi, Qi, zi, Yi, di;
      if (Ii && (Di = ui.subarray(Ui, Ui += Wi.colormap_length * (Wi.colormap_size >> 3))), Gi) {
        let ii, ei, Ri;
        li = new Uint8Array(Pi);
        let Wi = 0;
        const mi = new Uint8Array(Si);
        for (; Ui < Pi && Wi < Pi;)
          if (ii = ui[Ui++], ei = 1 + (127 & ii), 128 & ii) {
            for (Ri = 0; Ri < Si; ++Ri) mi[Ri] = ui[Ui++];
            for (Ri = 0; Ri < ei; ++Ri) li.set(mi, Wi + Ri * Si);
            Wi += Si * ei
          } else {
            for (ei *= Si, Ri = 0; Ri < ei; ++Ri) li[Wi + Ri] = ui[Ui++];
            Wi += ei
          }
      } else li = ui.subarray(Ui, Ui + (Ii ? Wi.width * Wi.height : Pi));
      switch ((48 & Wi.flags) >> 4) {
        default:
        case 2:
          Zi = 0, Qi = 1, di = Wi.width, Xi = 0, zi = 1, Yi = Wi.height;
          break;
        case 0:
          Zi = 0, Qi = 1, di = Wi.width, Xi = Wi.height - 1, zi = -1, Yi = -1;
          break;
        case 3:
          Zi = Wi.width - 1, Qi = -1, di = -1, Xi = 0, zi = 1, Yi = Wi.height;
          break;
        case 1:
          Zi = Wi.width - 1, Qi = -1, di = -1, Xi = Wi.height - 1, zi = -1, Yi = -1
      }
      const si = "_getImageData" + (vi ? "Grey" : "") + Wi.pixel_size + "bits",
        Oi = mi[si](Wi, Di, li, Xi, zi, Yi, Zi, Qi, di);
      ii.FX()._uploadDataToTextureDirectly(ii, Oi)
    }
    const mi = {
      GetTGAHeader: Ri,
      UploadContent: Wi,
      _getImageData8bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ui,
          Si = ii.width,
          Pi = ii.height;
        let Di, Zi, Xi, Qi = 0;
        const zi = new Uint8Array(Si * Pi * 4);
        for (Xi = ei; Xi !== Wi; Xi += Ri)
          for (Zi = mi; Zi !== Gi; Zi += li, Qi++) Di = Ii[Qi], zi[4 * (Zi + Si * Xi) + 3] = 255, zi[4 * (Zi + Si * Xi) + 2] = vi[3 * Di + 0], zi[4 * (Zi + Si * Xi) + 1] = vi[3 * Di + 1], zi[4 * (Zi + Si * Xi) + 0] = vi[3 * Di + 2];
        return zi
      },
      _getImageData16bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ii.width,
          Si = ii.height;
        let Pi, Di, Zi, Xi = 0;
        const Qi = new Uint8Array(vi * Si * 4);
        for (Zi = ei; Zi !== Wi; Zi += Ri)
          for (Di = mi; Di !== Gi; Di += li, Xi += 2) {
            Pi = Ii[Xi + 0] + (Ii[Xi + 1] << 8);
            const ii = 255 * ((31744 & Pi) >> 10) / 31 | 0,
              ui = 255 * ((992 & Pi) >> 5) / 31 | 0,
              Ui = 255 * (31 & Pi) / 31 | 0;
            Qi[4 * (Di + vi * Zi) + 0] = ii, Qi[4 * (Di + vi * Zi) + 1] = ui, Qi[4 * (Di + vi * Zi) + 2] = Ui, Qi[4 * (Di + vi * Zi) + 3] = 32768 & Pi ? 0 : 255
          }
        return Qi
      },
      _getImageData24bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ii.width,
          Si = ii.height;
        let Pi, Di, Zi = 0;
        const Xi = new Uint8Array(vi * Si * 4);
        for (Di = ei; Di !== Wi; Di += Ri)
          for (Pi = mi; Pi !== Gi; Pi += li, Zi += 3) Xi[4 * (Pi + vi * Di) + 3] = 255, Xi[4 * (Pi + vi * Di) + 2] = Ii[Zi + 0], Xi[4 * (Pi + vi * Di) + 1] = Ii[Zi + 1], Xi[4 * (Pi + vi * Di) + 0] = Ii[Zi + 2];
        return Xi
      },
      _getImageData32bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ii.width,
          Si = ii.height;
        let Pi, Di, Zi = 0;
        const Xi = new Uint8Array(vi * Si * 4);
        for (Di = ei; Di !== Wi; Di += Ri)
          for (Pi = mi; Pi !== Gi; Pi += li, Zi += 4) Xi[4 * (Pi + vi * Di) + 2] = Ii[Zi + 0], Xi[4 * (Pi + vi * Di) + 1] = Ii[Zi + 1], Xi[4 * (Pi + vi * Di) + 0] = Ii[Zi + 2], Xi[4 * (Pi + vi * Di) + 3] = Ii[Zi + 3];
        return Xi
      },
      _getImageDataGrey8bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ii.width,
          Si = ii.height;
        let Pi, Di, Zi, Xi = 0;
        const Qi = new Uint8Array(vi * Si * 4);
        for (Zi = ei; Zi !== Wi; Zi += Ri)
          for (Di = mi; Di !== Gi; Di += li, Xi++) Pi = Ii[Xi], Qi[4 * (Di + vi * Zi) + 0] = Pi, Qi[4 * (Di + vi * Zi) + 1] = Pi, Qi[4 * (Di + vi * Zi) + 2] = Pi, Qi[4 * (Di + vi * Zi) + 3] = 255;
        return Qi
      },
      _getImageDataGrey16bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = Ui,
          vi = ii.width,
          Si = ii.height;
        let Pi, Di, Zi = 0;
        const Xi = new Uint8Array(vi * Si * 4);
        for (Di = ei; Di !== Wi; Di += Ri)
          for (Pi = mi; Pi !== Gi; Pi += li, Zi += 2) Xi[4 * (Pi + vi * Di) + 0] = Ii[Zi + 0], Xi[4 * (Pi + vi * Di) + 1] = Ii[Zi + 0], Xi[4 * (Pi + vi * Di) + 2] = Ii[Zi + 0], Xi[4 * (Pi + vi * Di) + 3] = Ii[Zi + 1];
        return Xi
      }
    };
    class li {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ii, ui, Ui) {
        const ei = new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength),
          mi = Ri(ei);
        Ui(mi.width, mi.height, ui.generateMipMaps, !1, (() => {
          Wi(ui, ei)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);