export const id = 376;
export const ids = [376];
export const modules = {
  55164: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _TGATextureLoader: () => SI
    });
    var AI = eI(43305);

    function XI(II) {
      let LI = 0;
      return {
        id_length: II[LI++],
        colormap_type: II[LI++],
        image_type: II[LI++],
        colormap_index: II[LI++] | II[LI++] << 8,
        colormap_length: II[LI++] | II[LI++] << 8,
        colormap_size: II[LI++],
        origin: [II[LI++] | II[LI++] << 8, II[LI++] | II[LI++] << 8],
        width: II[LI++] | II[LI++] << 8,
        height: II[LI++] | II[LI++] << 8,
        pixel_size: II[LI++],
        flags: II[17]
      }
    }

    function aI(II, LI) {
      if (LI.length < 19) return void AI.b.Error("Unable to load TGA file - Not enough data to contain header");
      let eI = 18;
      const aI = XI(LI);
      if (aI.id_length + eI > LI.length) return void AI.b.Error("Unable to load TGA file - Not enough data");
      eI += aI.id_length;
      let SI, fI = !1,
        GI = !1,
        uI = !1;
      switch (aI.image_type) {
        case 9:
          fI = !0;
        case 1:
          GI = !0;
          break;
        case 10:
          fI = !0;
        case 2:
          break;
        case 11:
          fI = !0;
        case 3:
          uI = !0
      }
      const yI = aI.pixel_size >> 3,
        TI = aI.width * aI.height * yI;
      let HI, vI, cI, JI, BI, hI, pI;
      if (GI && (HI = LI.subarray(eI, eI += aI.colormap_length * (aI.colormap_size >> 3))), fI) {
        let II, AI, XI;
        SI = new Uint8Array(TI);
        let aI = 0;
        const KI = new Uint8Array(yI);
        for (; eI < TI && aI < TI;)
          if (II = LI[eI++], AI = 1 + (127 & II), 128 & II) {
            for (XI = 0; XI < yI; ++XI) KI[XI] = LI[eI++];
            for (XI = 0; XI < AI; ++XI) SI.set(KI, aI + XI * yI);
            aI += yI * AI
          } else {
            for (AI *= yI, XI = 0; XI < AI; ++XI) SI[aI + XI] = LI[eI++];
            aI += AI
          }
      } else SI = LI.subarray(eI, eI + (GI ? aI.width * aI.height : TI));
      switch ((48 & aI.flags) >> 4) {
        default:
        case 2:
          vI = 0, JI = 1, pI = aI.width, cI = 0, BI = 1, hI = aI.height;
          break;
        case 0:
          vI = 0, JI = 1, pI = aI.width, cI = aI.height - 1, BI = -1, hI = -1;
          break;
        case 3:
          vI = aI.width - 1, JI = -1, pI = -1, cI = 0, BI = 1, hI = aI.height;
          break;
        case 1:
          vI = aI.width - 1, JI = -1, pI = -1, cI = aI.height - 1, BI = -1, hI = -1
      }
      const zI = "_getImageData" + (uI ? "Grey" : "") + aI.pixel_size + "bits",
        dI = KI[zI](aI, HI, SI, cI, BI, hI, vI, JI, pI);
      II.RJ()._uploadDataToTextureDirectly(II, dI)
    }
    const KI = {
      GetTGAHeader: XI,
      UploadContent: aI,
      _getImageData8bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = LI,
          yI = II.width,
          TI = II.height;
        let HI, vI, cI, JI = 0;
        const BI = new Uint8Array(yI * TI * 4);
        for (cI = AI; cI !== aI; cI += XI)
          for (vI = KI; vI !== fI; vI += SI, JI++) HI = GI[JI], BI[4 * (vI + yI * cI) + 3] = 255, BI[4 * (vI + yI * cI) + 2] = uI[3 * HI + 0], BI[4 * (vI + yI * cI) + 1] = uI[3 * HI + 1], BI[4 * (vI + yI * cI) + 0] = uI[3 * HI + 2];
        return BI
      },
      _getImageData16bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = II.width,
          yI = II.height;
        let TI, HI, vI, cI = 0;
        const JI = new Uint8Array(uI * yI * 4);
        for (vI = AI; vI !== aI; vI += XI)
          for (HI = KI; HI !== fI; HI += SI, cI += 2) {
            TI = GI[cI + 0] + (GI[cI + 1] << 8);
            const II = 255 * ((31744 & TI) >> 10) / 31 | 0,
              LI = 255 * ((992 & TI) >> 5) / 31 | 0,
              eI = 255 * (31 & TI) / 31 | 0;
            JI[4 * (HI + uI * vI) + 0] = II, JI[4 * (HI + uI * vI) + 1] = LI, JI[4 * (HI + uI * vI) + 2] = eI, JI[4 * (HI + uI * vI) + 3] = 32768 & TI ? 0 : 255
          }
        return JI
      },
      _getImageData24bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = II.width,
          yI = II.height;
        let TI, HI, vI = 0;
        const cI = new Uint8Array(uI * yI * 4);
        for (HI = AI; HI !== aI; HI += XI)
          for (TI = KI; TI !== fI; TI += SI, vI += 3) cI[4 * (TI + uI * HI) + 3] = 255, cI[4 * (TI + uI * HI) + 2] = GI[vI + 0], cI[4 * (TI + uI * HI) + 1] = GI[vI + 1], cI[4 * (TI + uI * HI) + 0] = GI[vI + 2];
        return cI
      },
      _getImageData32bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = II.width,
          yI = II.height;
        let TI, HI, vI = 0;
        const cI = new Uint8Array(uI * yI * 4);
        for (HI = AI; HI !== aI; HI += XI)
          for (TI = KI; TI !== fI; TI += SI, vI += 4) cI[4 * (TI + uI * HI) + 2] = GI[vI + 0], cI[4 * (TI + uI * HI) + 1] = GI[vI + 1], cI[4 * (TI + uI * HI) + 0] = GI[vI + 2], cI[4 * (TI + uI * HI) + 3] = GI[vI + 3];
        return cI
      },
      _getImageDataGrey8bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = II.width,
          yI = II.height;
        let TI, HI, vI, cI = 0;
        const JI = new Uint8Array(uI * yI * 4);
        for (vI = AI; vI !== aI; vI += XI)
          for (HI = KI; HI !== fI; HI += SI, cI++) TI = GI[cI], JI[4 * (HI + uI * vI) + 0] = TI, JI[4 * (HI + uI * vI) + 1] = TI, JI[4 * (HI + uI * vI) + 2] = TI, JI[4 * (HI + uI * vI) + 3] = 255;
        return JI
      },
      _getImageDataGrey16bits: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = eI,
          uI = II.width,
          yI = II.height;
        let TI, HI, vI = 0;
        const cI = new Uint8Array(uI * yI * 4);
        for (HI = AI; HI !== aI; HI += XI)
          for (TI = KI; TI !== fI; TI += SI, vI += 2) cI[4 * (TI + uI * HI) + 0] = GI[vI + 0], cI[4 * (TI + uI * HI) + 1] = GI[vI + 0], cI[4 * (TI + uI * HI) + 2] = GI[vI + 0], cI[4 * (TI + uI * HI) + 3] = GI[vI + 1];
        return cI
      }
    };
    class SI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(II, LI, eI) {
        const AI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          KI = XI(AI);
        eI(KI.width, KI.height, LI.generateMipMaps, !1, (() => {
          aI(LI, AI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);