export const id = 381;
export const ids = [381];
export const modules = {
  55712: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _TGATextureLoader: () => vh
    });
    var xh = Bh(43759);

    function Vh(hh) {
      let bh = 0;
      return {
        id_length: hh[bh++],
        colormap_type: hh[bh++],
        image_type: hh[bh++],
        colormap_index: hh[bh++] | hh[bh++] << 8,
        colormap_length: hh[bh++] | hh[bh++] << 8,
        colormap_size: hh[bh++],
        origin: [hh[bh++] | hh[bh++] << 8, hh[bh++] | hh[bh++] << 8],
        width: hh[bh++] | hh[bh++] << 8,
        height: hh[bh++] | hh[bh++] << 8,
        pixel_size: hh[bh++],
        flags: hh[17]
      }
    }

    function kh(hh, bh) {
      if (bh.length < 19) return void xh.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Bh = 18;
      const kh = Vh(bh);
      if (kh.id_length + Bh > bh.length) return void xh.c.Error("Unable to load TGA file - Not enough data");
      Bh += kh.id_length;
      let vh, Zh = !1,
        Rh = !1,
        nh = !1;
      switch (kh.image_type) {
        case 9:
          Zh = !0;
        case 1:
          Rh = !0;
          break;
        case 10:
          Zh = !0;
        case 2:
          break;
        case 11:
          Zh = !0;
        case 3:
          nh = !0
      }
      const oh = kh.pixel_size >> 3,
        Wh = kh.width * kh.height * oh;
      let Th, Hh, th, fh, Xh, Kh, mh;
      if (Rh && (Th = bh.subarray(Bh, Bh += kh.colormap_length * (kh.colormap_size >> 3))), Zh) {
        let hh, xh, Vh;
        vh = new Uint8Array(Wh);
        let kh = 0;
        const Oh = new Uint8Array(oh);
        for (; Bh < Wh && kh < Wh;)
          if (hh = bh[Bh++], xh = 1 + (127 & hh), 128 & hh) {
            for (Vh = 0; Vh < oh; ++Vh) Oh[Vh] = bh[Bh++];
            for (Vh = 0; Vh < xh; ++Vh) vh.set(Oh, kh + Vh * oh);
            kh += oh * xh
          } else {
            for (xh *= oh, Vh = 0; Vh < xh; ++Vh) vh[kh + Vh] = bh[Bh++];
            kh += xh
          }
      } else vh = bh.subarray(Bh, Bh + (Rh ? kh.width * kh.height : Wh));
      switch ((48 & kh.flags) >> 4) {
        default:
        case 2:
          Hh = 0, fh = 1, mh = kh.width, th = 0, Xh = 1, Kh = kh.height;
          break;
        case 0:
          Hh = 0, fh = 1, mh = kh.width, th = kh.height - 1, Xh = -1, Kh = -1;
          break;
        case 3:
          Hh = kh.width - 1, fh = -1, mh = -1, th = 0, Xh = 1, Kh = kh.height;
          break;
        case 1:
          Hh = kh.width - 1, fh = -1, mh = -1, th = kh.height - 1, Xh = -1, Kh = -1
      }
      const wh = "_getImageData" + (nh ? "Grey" : "") + kh.pixel_size + "bits",
        lh = Oh[wh](kh, Th, vh, th, Xh, Kh, Hh, fh, mh);
      hh.NK()._uploadDataToTextureDirectly(hh, lh)
    }
    const Oh = {
      GetTGAHeader: Vh,
      UploadContent: kh,
      _getImageData8bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = bh,
          oh = hh.width,
          Wh = hh.height;
        let Th, Hh, th, fh = 0;
        const Xh = new Uint8Array(oh * Wh * 4);
        for (th = xh; th !== kh; th += Vh)
          for (Hh = Oh; Hh !== Zh; Hh += vh, fh++) Th = Rh[fh], Xh[4 * (Hh + oh * th) + 3] = 255, Xh[4 * (Hh + oh * th) + 2] = nh[3 * Th + 0], Xh[4 * (Hh + oh * th) + 1] = nh[3 * Th + 1], Xh[4 * (Hh + oh * th) + 0] = nh[3 * Th + 2];
        return Xh
      },
      _getImageData16bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = hh.width,
          oh = hh.height;
        let Wh, Th, Hh, th = 0;
        const fh = new Uint8Array(nh * oh * 4);
        for (Hh = xh; Hh !== kh; Hh += Vh)
          for (Th = Oh; Th !== Zh; Th += vh, th += 2) {
            Wh = Rh[th + 0] + (Rh[th + 1] << 8);
            const hh = 255 * ((31744 & Wh) >> 10) / 31 | 0,
              bh = 255 * ((992 & Wh) >> 5) / 31 | 0,
              Bh = 255 * (31 & Wh) / 31 | 0;
            fh[4 * (Th + nh * Hh) + 0] = hh, fh[4 * (Th + nh * Hh) + 1] = bh, fh[4 * (Th + nh * Hh) + 2] = Bh, fh[4 * (Th + nh * Hh) + 3] = 32768 & Wh ? 0 : 255
          }
        return fh
      },
      _getImageData24bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = hh.width,
          oh = hh.height;
        let Wh, Th, Hh = 0;
        const th = new Uint8Array(nh * oh * 4);
        for (Th = xh; Th !== kh; Th += Vh)
          for (Wh = Oh; Wh !== Zh; Wh += vh, Hh += 3) th[4 * (Wh + nh * Th) + 3] = 255, th[4 * (Wh + nh * Th) + 2] = Rh[Hh + 0], th[4 * (Wh + nh * Th) + 1] = Rh[Hh + 1], th[4 * (Wh + nh * Th) + 0] = Rh[Hh + 2];
        return th
      },
      _getImageData32bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = hh.width,
          oh = hh.height;
        let Wh, Th, Hh = 0;
        const th = new Uint8Array(nh * oh * 4);
        for (Th = xh; Th !== kh; Th += Vh)
          for (Wh = Oh; Wh !== Zh; Wh += vh, Hh += 4) th[4 * (Wh + nh * Th) + 2] = Rh[Hh + 0], th[4 * (Wh + nh * Th) + 1] = Rh[Hh + 1], th[4 * (Wh + nh * Th) + 0] = Rh[Hh + 2], th[4 * (Wh + nh * Th) + 3] = Rh[Hh + 3];
        return th
      },
      _getImageDataGrey8bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = hh.width,
          oh = hh.height;
        let Wh, Th, Hh, th = 0;
        const fh = new Uint8Array(nh * oh * 4);
        for (Hh = xh; Hh !== kh; Hh += Vh)
          for (Th = Oh; Th !== Zh; Th += vh, th++) Wh = Rh[th], fh[4 * (Th + nh * Hh) + 0] = Wh, fh[4 * (Th + nh * Hh) + 1] = Wh, fh[4 * (Th + nh * Hh) + 2] = Wh, fh[4 * (Th + nh * Hh) + 3] = 255;
        return fh
      },
      _getImageDataGrey16bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = Bh,
          nh = hh.width,
          oh = hh.height;
        let Wh, Th, Hh = 0;
        const th = new Uint8Array(nh * oh * 4);
        for (Th = xh; Th !== kh; Th += Vh)
          for (Wh = Oh; Wh !== Zh; Wh += vh, Hh += 2) th[4 * (Wh + nh * Th) + 0] = Rh[Hh + 0], th[4 * (Wh + nh * Th) + 1] = Rh[Hh + 0], th[4 * (Wh + nh * Th) + 2] = Rh[Hh + 0], th[4 * (Wh + nh * Th) + 3] = Rh[Hh + 1];
        return th
      }
    };
    class vh {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(hh, bh, Bh) {
        const xh = new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength),
          Oh = Vh(xh);
        Bh(Oh.width, Oh.height, bh.generateMipMaps, !1, (() => {
          kh(bh, xh)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);