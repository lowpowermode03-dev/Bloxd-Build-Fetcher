export const id = 381;
export const ids = [381];
export const modules = {
  55769: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _TGATextureLoader: () => VK
    });
    var pK = iK(43770);

    function aK(KK) {
      let wK = 0;
      return {
        id_length: KK[wK++],
        colormap_type: KK[wK++],
        image_type: KK[wK++],
        colormap_index: KK[wK++] | KK[wK++] << 8,
        colormap_length: KK[wK++] | KK[wK++] << 8,
        colormap_size: KK[wK++],
        origin: [KK[wK++] | KK[wK++] << 8, KK[wK++] | KK[wK++] << 8],
        width: KK[wK++] | KK[wK++] << 8,
        height: KK[wK++] | KK[wK++] << 8,
        pixel_size: KK[wK++],
        flags: KK[17]
      }
    }

    function AK(KK, wK) {
      if (wK.length < 19) return void pK.d.Error("Unable to load TGA file - Not enough data to contain header");
      let iK = 18;
      const AK = aK(wK);
      if (AK.id_length + iK > wK.length) return void pK.d.Error("Unable to load TGA file - Not enough data");
      iK += AK.id_length;
      let VK, rK = !1,
        QK = !1,
        WK = !1;
      switch (AK.image_type) {
        case 9:
          rK = !0;
        case 1:
          QK = !0;
          break;
        case 10:
          rK = !0;
        case 2:
          break;
        case 11:
          rK = !0;
        case 3:
          WK = !0
      }
      const UK = AK.pixel_size >> 3,
        vK = AK.width * AK.height * UK;
      let sK, jK, tK, RK, cK, PK, uK;
      if (QK && (sK = wK.subarray(iK, iK += AK.colormap_length * (AK.colormap_size >> 3))), rK) {
        let KK, pK, aK;
        VK = new Uint8Array(vK);
        let AK = 0;
        const XK = new Uint8Array(UK);
        for (; iK < vK && AK < vK;)
          if (KK = wK[iK++], pK = 1 + (127 & KK), 128 & KK) {
            for (aK = 0; aK < UK; ++aK) XK[aK] = wK[iK++];
            for (aK = 0; aK < pK; ++aK) VK.set(XK, AK + aK * UK);
            AK += UK * pK
          } else {
            for (pK *= UK, aK = 0; aK < pK; ++aK) VK[AK + aK] = wK[iK++];
            AK += pK
          }
      } else VK = wK.subarray(iK, iK + (QK ? AK.width * AK.height : vK));
      switch ((48 & AK.flags) >> 4) {
        default:
        case 2:
          jK = 0, RK = 1, uK = AK.width, tK = 0, cK = 1, PK = AK.height;
          break;
        case 0:
          jK = 0, RK = 1, uK = AK.width, tK = AK.height - 1, cK = -1, PK = -1;
          break;
        case 3:
          jK = AK.width - 1, RK = -1, uK = -1, tK = 0, cK = 1, PK = AK.height;
          break;
        case 1:
          jK = AK.width - 1, RK = -1, uK = -1, tK = AK.height - 1, cK = -1, PK = -1
      }
      const YK = "_getImageData" + (WK ? "Grey" : "") + AK.pixel_size + "bits",
        qK = XK[YK](AK, sK, VK, tK, cK, PK, jK, RK, uK);
      KK.RY()._uploadDataToTextureDirectly(KK, qK)
    }
    const XK = {
      GetTGAHeader: aK,
      UploadContent: AK,
      _getImageData8bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = wK,
          UK = KK.width,
          vK = KK.height;
        let sK, jK, tK, RK = 0;
        const cK = new Uint8Array(UK * vK * 4);
        for (tK = pK; tK !== AK; tK += aK)
          for (jK = XK; jK !== rK; jK += VK, RK++) sK = QK[RK], cK[4 * (jK + UK * tK) + 3] = 255, cK[4 * (jK + UK * tK) + 2] = WK[3 * sK + 0], cK[4 * (jK + UK * tK) + 1] = WK[3 * sK + 1], cK[4 * (jK + UK * tK) + 0] = WK[3 * sK + 2];
        return cK
      },
      _getImageData16bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = KK.width,
          UK = KK.height;
        let vK, sK, jK, tK = 0;
        const RK = new Uint8Array(WK * UK * 4);
        for (jK = pK; jK !== AK; jK += aK)
          for (sK = XK; sK !== rK; sK += VK, tK += 2) {
            vK = QK[tK + 0] + (QK[tK + 1] << 8);
            const KK = 255 * ((31744 & vK) >> 10) / 31 | 0,
              wK = 255 * ((992 & vK) >> 5) / 31 | 0,
              iK = 255 * (31 & vK) / 31 | 0;
            RK[4 * (sK + WK * jK) + 0] = KK, RK[4 * (sK + WK * jK) + 1] = wK, RK[4 * (sK + WK * jK) + 2] = iK, RK[4 * (sK + WK * jK) + 3] = 32768 & vK ? 0 : 255
          }
        return RK
      },
      _getImageData24bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = KK.width,
          UK = KK.height;
        let vK, sK, jK = 0;
        const tK = new Uint8Array(WK * UK * 4);
        for (sK = pK; sK !== AK; sK += aK)
          for (vK = XK; vK !== rK; vK += VK, jK += 3) tK[4 * (vK + WK * sK) + 3] = 255, tK[4 * (vK + WK * sK) + 2] = QK[jK + 0], tK[4 * (vK + WK * sK) + 1] = QK[jK + 1], tK[4 * (vK + WK * sK) + 0] = QK[jK + 2];
        return tK
      },
      _getImageData32bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = KK.width,
          UK = KK.height;
        let vK, sK, jK = 0;
        const tK = new Uint8Array(WK * UK * 4);
        for (sK = pK; sK !== AK; sK += aK)
          for (vK = XK; vK !== rK; vK += VK, jK += 4) tK[4 * (vK + WK * sK) + 2] = QK[jK + 0], tK[4 * (vK + WK * sK) + 1] = QK[jK + 1], tK[4 * (vK + WK * sK) + 0] = QK[jK + 2], tK[4 * (vK + WK * sK) + 3] = QK[jK + 3];
        return tK
      },
      _getImageDataGrey8bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = KK.width,
          UK = KK.height;
        let vK, sK, jK, tK = 0;
        const RK = new Uint8Array(WK * UK * 4);
        for (jK = pK; jK !== AK; jK += aK)
          for (sK = XK; sK !== rK; sK += VK, tK++) vK = QK[tK], RK[4 * (sK + WK * jK) + 0] = vK, RK[4 * (sK + WK * jK) + 1] = vK, RK[4 * (sK + WK * jK) + 2] = vK, RK[4 * (sK + WK * jK) + 3] = 255;
        return RK
      },
      _getImageDataGrey16bits: function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = iK,
          WK = KK.width,
          UK = KK.height;
        let vK, sK, jK = 0;
        const tK = new Uint8Array(WK * UK * 4);
        for (sK = pK; sK !== AK; sK += aK)
          for (vK = XK; vK !== rK; vK += VK, jK += 2) tK[4 * (vK + WK * sK) + 0] = QK[jK + 0], tK[4 * (vK + WK * sK) + 1] = QK[jK + 0], tK[4 * (vK + WK * sK) + 2] = QK[jK + 0], tK[4 * (vK + WK * sK) + 3] = QK[jK + 1];
        return tK
      }
    };
    class VK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(KK, wK, iK) {
        const pK = new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength),
          XK = aK(pK);
        iK(XK.width, XK.height, wK.generateMipMaps, !1, (() => {
          AK(wK, pK)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);