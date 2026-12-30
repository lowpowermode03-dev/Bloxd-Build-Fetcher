export const id = 381;
export const ids = [381];
export const modules = {
  55622: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _TGATextureLoader: () => Ow
    });
    var sw = xw(43799);

    function Kw(ww) {
      let dw = 0;
      return {
        id_length: ww[dw++],
        colormap_type: ww[dw++],
        image_type: ww[dw++],
        colormap_index: ww[dw++] | ww[dw++] << 8,
        colormap_length: ww[dw++] | ww[dw++] << 8,
        colormap_size: ww[dw++],
        origin: [ww[dw++] | ww[dw++] << 8, ww[dw++] | ww[dw++] << 8],
        width: ww[dw++] | ww[dw++] << 8,
        height: ww[dw++] | ww[dw++] << 8,
        pixel_size: ww[dw++],
        flags: ww[17]
      }
    }

    function ow(ww, dw) {
      if (dw.length < 19) return void sw.d.Error("Unable to load TGA file - Not enough data to contain header");
      let xw = 18;
      const ow = Kw(dw);
      if (ow.id_length + xw > dw.length) return void sw.d.Error("Unable to load TGA file - Not enough data");
      xw += ow.id_length;
      let Ow, Ww = !1,
        Sw = !1,
        Cw = !1;
      switch (ow.image_type) {
        case 9:
          Ww = !0;
        case 1:
          Sw = !0;
          break;
        case 10:
          Ww = !0;
        case 2:
          break;
        case 11:
          Ww = !0;
        case 3:
          Cw = !0
      }
      const Hw = ow.pixel_size >> 3,
        bw = ow.width * ow.height * Hw;
      let mw, Dw, Yw, tw, Mw, nw, Vw;
      if (Sw && (mw = dw.subarray(xw, xw += ow.colormap_length * (ow.colormap_size >> 3))), Ww) {
        let ww, sw, Kw;
        Ow = new Uint8Array(bw);
        let ow = 0;
        const vw = new Uint8Array(Hw);
        for (; xw < bw && ow < bw;)
          if (ww = dw[xw++], sw = 1 + (127 & ww), 128 & ww) {
            for (Kw = 0; Kw < Hw; ++Kw) vw[Kw] = dw[xw++];
            for (Kw = 0; Kw < sw; ++Kw) Ow.set(vw, ow + Kw * Hw);
            ow += Hw * sw
          } else {
            for (sw *= Hw, Kw = 0; Kw < sw; ++Kw) Ow[ow + Kw] = dw[xw++];
            ow += sw
          }
      } else Ow = dw.subarray(xw, xw + (Sw ? ow.width * ow.height : bw));
      switch ((48 & ow.flags) >> 4) {
        default:
        case 2:
          Dw = 0, tw = 1, Vw = ow.width, Yw = 0, Mw = 1, nw = ow.height;
          break;
        case 0:
          Dw = 0, tw = 1, Vw = ow.width, Yw = ow.height - 1, Mw = -1, nw = -1;
          break;
        case 3:
          Dw = ow.width - 1, tw = -1, Vw = -1, Yw = 0, Mw = 1, nw = ow.height;
          break;
        case 1:
          Dw = ow.width - 1, tw = -1, Vw = -1, Yw = ow.height - 1, Mw = -1, nw = -1
      }
      const Iw = "_getImageData" + (Cw ? "Grey" : "") + ow.pixel_size + "bits",
        Nw = vw[Iw](ow, mw, Ow, Yw, Mw, nw, Dw, tw, Vw);
      ww.RY()._uploadDataToTextureDirectly(ww, Nw)
    }
    const vw = {
      GetTGAHeader: Kw,
      UploadContent: ow,
      _getImageData8bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = dw,
          Hw = ww.width,
          bw = ww.height;
        let mw, Dw, Yw, tw = 0;
        const Mw = new Uint8Array(Hw * bw * 4);
        for (Yw = sw; Yw !== ow; Yw += Kw)
          for (Dw = vw; Dw !== Ww; Dw += Ow, tw++) mw = Sw[tw], Mw[4 * (Dw + Hw * Yw) + 3] = 255, Mw[4 * (Dw + Hw * Yw) + 2] = Cw[3 * mw + 0], Mw[4 * (Dw + Hw * Yw) + 1] = Cw[3 * mw + 1], Mw[4 * (Dw + Hw * Yw) + 0] = Cw[3 * mw + 2];
        return Mw
      },
      _getImageData16bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = ww.width,
          Hw = ww.height;
        let bw, mw, Dw, Yw = 0;
        const tw = new Uint8Array(Cw * Hw * 4);
        for (Dw = sw; Dw !== ow; Dw += Kw)
          for (mw = vw; mw !== Ww; mw += Ow, Yw += 2) {
            bw = Sw[Yw + 0] + (Sw[Yw + 1] << 8);
            const ww = 255 * ((31744 & bw) >> 10) / 31 | 0,
              dw = 255 * ((992 & bw) >> 5) / 31 | 0,
              xw = 255 * (31 & bw) / 31 | 0;
            tw[4 * (mw + Cw * Dw) + 0] = ww, tw[4 * (mw + Cw * Dw) + 1] = dw, tw[4 * (mw + Cw * Dw) + 2] = xw, tw[4 * (mw + Cw * Dw) + 3] = 32768 & bw ? 0 : 255
          }
        return tw
      },
      _getImageData24bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = ww.width,
          Hw = ww.height;
        let bw, mw, Dw = 0;
        const Yw = new Uint8Array(Cw * Hw * 4);
        for (mw = sw; mw !== ow; mw += Kw)
          for (bw = vw; bw !== Ww; bw += Ow, Dw += 3) Yw[4 * (bw + Cw * mw) + 3] = 255, Yw[4 * (bw + Cw * mw) + 2] = Sw[Dw + 0], Yw[4 * (bw + Cw * mw) + 1] = Sw[Dw + 1], Yw[4 * (bw + Cw * mw) + 0] = Sw[Dw + 2];
        return Yw
      },
      _getImageData32bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = ww.width,
          Hw = ww.height;
        let bw, mw, Dw = 0;
        const Yw = new Uint8Array(Cw * Hw * 4);
        for (mw = sw; mw !== ow; mw += Kw)
          for (bw = vw; bw !== Ww; bw += Ow, Dw += 4) Yw[4 * (bw + Cw * mw) + 2] = Sw[Dw + 0], Yw[4 * (bw + Cw * mw) + 1] = Sw[Dw + 1], Yw[4 * (bw + Cw * mw) + 0] = Sw[Dw + 2], Yw[4 * (bw + Cw * mw) + 3] = Sw[Dw + 3];
        return Yw
      },
      _getImageDataGrey8bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = ww.width,
          Hw = ww.height;
        let bw, mw, Dw, Yw = 0;
        const tw = new Uint8Array(Cw * Hw * 4);
        for (Dw = sw; Dw !== ow; Dw += Kw)
          for (mw = vw; mw !== Ww; mw += Ow, Yw++) bw = Sw[Yw], tw[4 * (mw + Cw * Dw) + 0] = bw, tw[4 * (mw + Cw * Dw) + 1] = bw, tw[4 * (mw + Cw * Dw) + 2] = bw, tw[4 * (mw + Cw * Dw) + 3] = 255;
        return tw
      },
      _getImageDataGrey16bits: function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = xw,
          Cw = ww.width,
          Hw = ww.height;
        let bw, mw, Dw = 0;
        const Yw = new Uint8Array(Cw * Hw * 4);
        for (mw = sw; mw !== ow; mw += Kw)
          for (bw = vw; bw !== Ww; bw += Ow, Dw += 2) Yw[4 * (bw + Cw * mw) + 0] = Sw[Dw + 0], Yw[4 * (bw + Cw * mw) + 1] = Sw[Dw + 0], Yw[4 * (bw + Cw * mw) + 2] = Sw[Dw + 0], Yw[4 * (bw + Cw * mw) + 3] = Sw[Dw + 1];
        return Yw
      }
    };
    class Ow {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ww, dw, xw) {
        const sw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
          vw = Kw(sw);
        xw(vw.width, vw.height, dw.generateMipMaps, !1, (() => {
          ow(dw, sw)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);