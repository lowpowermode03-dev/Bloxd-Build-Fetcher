export const id = 375;
export const ids = [375];
export const modules = {
  54904: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _TGATextureLoader: () => KV
    });
    var kV = FV(43335);

    function iV(VV) {
      let GV = 0;
      return {
        id_length: VV[GV++],
        colormap_type: VV[GV++],
        image_type: VV[GV++],
        colormap_index: VV[GV++] | VV[GV++] << 8,
        colormap_length: VV[GV++] | VV[GV++] << 8,
        colormap_size: VV[GV++],
        origin: [VV[GV++] | VV[GV++] << 8, VV[GV++] | VV[GV++] << 8],
        width: VV[GV++] | VV[GV++] << 8,
        height: VV[GV++] | VV[GV++] << 8,
        pixel_size: VV[GV++],
        flags: VV[17]
      }
    }

    function lV(VV, GV) {
      if (GV.length < 19) return void kV.e.Error("Unable to load TGA file - Not enough data to contain header");
      let FV = 18;
      const lV = iV(GV);
      if (lV.id_length + FV > GV.length) return void kV.e.Error("Unable to load TGA file - Not enough data");
      FV += lV.id_length;
      let KV, yV = !1,
        IV = !1,
        dV = !1;
      switch (lV.image_type) {
        case 9:
          yV = !0;
        case 1:
          IV = !0;
          break;
        case 10:
          yV = !0;
        case 2:
          break;
        case 11:
          yV = !0;
        case 3:
          dV = !0
      }
      const XV = lV.pixel_size >> 3,
        MV = lV.width * lV.height * XV;
      let LV, jV, RV, eV, gV, YV, wV;
      if (IV && (LV = GV.subarray(FV, FV += lV.colormap_length * (lV.colormap_size >> 3))), yV) {
        let VV, kV, iV;
        KV = new Uint8Array(MV);
        let lV = 0;
        const fV = new Uint8Array(XV);
        for (; FV < MV && lV < MV;)
          if (VV = GV[FV++], kV = 1 + (127 & VV), 128 & VV) {
            for (iV = 0; iV < XV; ++iV) fV[iV] = GV[FV++];
            for (iV = 0; iV < kV; ++iV) KV.set(fV, lV + iV * XV);
            lV += XV * kV
          } else {
            for (kV *= XV, iV = 0; iV < kV; ++iV) KV[lV + iV] = GV[FV++];
            lV += kV
          }
      } else KV = GV.subarray(FV, FV + (IV ? lV.width * lV.height : MV));
      switch ((48 & lV.flags) >> 4) {
        default:
        case 2:
          jV = 0, eV = 1, wV = lV.width, RV = 0, gV = 1, YV = lV.height;
          break;
        case 0:
          jV = 0, eV = 1, wV = lV.width, RV = lV.height - 1, gV = -1, YV = -1;
          break;
        case 3:
          jV = lV.width - 1, eV = -1, wV = -1, RV = 0, gV = 1, YV = lV.height;
          break;
        case 1:
          jV = lV.width - 1, eV = -1, wV = -1, RV = lV.height - 1, gV = -1, YV = -1
      }
      const oV = "_getImageData" + (dV ? "Grey" : "") + lV.pixel_size + "bits",
        OV = fV[oV](lV, LV, KV, RV, gV, YV, jV, eV, wV);
      VV.JR()._uploadDataToTextureDirectly(VV, OV)
    }
    const fV = {
      GetTGAHeader: iV,
      UploadContent: lV,
      _getImageData8bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = GV,
          XV = VV.width,
          MV = VV.height;
        let LV, jV, RV, eV = 0;
        const gV = new Uint8Array(XV * MV * 4);
        for (RV = kV; RV !== lV; RV += iV)
          for (jV = fV; jV !== yV; jV += KV, eV++) LV = IV[eV], gV[4 * (jV + XV * RV) + 3] = 255, gV[4 * (jV + XV * RV) + 2] = dV[3 * LV + 0], gV[4 * (jV + XV * RV) + 1] = dV[3 * LV + 1], gV[4 * (jV + XV * RV) + 0] = dV[3 * LV + 2];
        return gV
      },
      _getImageData16bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = VV.width,
          XV = VV.height;
        let MV, LV, jV, RV = 0;
        const eV = new Uint8Array(dV * XV * 4);
        for (jV = kV; jV !== lV; jV += iV)
          for (LV = fV; LV !== yV; LV += KV, RV += 2) {
            MV = IV[RV + 0] + (IV[RV + 1] << 8);
            const VV = 255 * ((31744 & MV) >> 10) / 31 | 0,
              GV = 255 * ((992 & MV) >> 5) / 31 | 0,
              FV = 255 * (31 & MV) / 31 | 0;
            eV[4 * (LV + dV * jV) + 0] = VV, eV[4 * (LV + dV * jV) + 1] = GV, eV[4 * (LV + dV * jV) + 2] = FV, eV[4 * (LV + dV * jV) + 3] = 32768 & MV ? 0 : 255
          }
        return eV
      },
      _getImageData24bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = VV.width,
          XV = VV.height;
        let MV, LV, jV = 0;
        const RV = new Uint8Array(dV * XV * 4);
        for (LV = kV; LV !== lV; LV += iV)
          for (MV = fV; MV !== yV; MV += KV, jV += 3) RV[4 * (MV + dV * LV) + 3] = 255, RV[4 * (MV + dV * LV) + 2] = IV[jV + 0], RV[4 * (MV + dV * LV) + 1] = IV[jV + 1], RV[4 * (MV + dV * LV) + 0] = IV[jV + 2];
        return RV
      },
      _getImageData32bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = VV.width,
          XV = VV.height;
        let MV, LV, jV = 0;
        const RV = new Uint8Array(dV * XV * 4);
        for (LV = kV; LV !== lV; LV += iV)
          for (MV = fV; MV !== yV; MV += KV, jV += 4) RV[4 * (MV + dV * LV) + 2] = IV[jV + 0], RV[4 * (MV + dV * LV) + 1] = IV[jV + 1], RV[4 * (MV + dV * LV) + 0] = IV[jV + 2], RV[4 * (MV + dV * LV) + 3] = IV[jV + 3];
        return RV
      },
      _getImageDataGrey8bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = VV.width,
          XV = VV.height;
        let MV, LV, jV, RV = 0;
        const eV = new Uint8Array(dV * XV * 4);
        for (jV = kV; jV !== lV; jV += iV)
          for (LV = fV; LV !== yV; LV += KV, RV++) MV = IV[RV], eV[4 * (LV + dV * jV) + 0] = MV, eV[4 * (LV + dV * jV) + 1] = MV, eV[4 * (LV + dV * jV) + 2] = MV, eV[4 * (LV + dV * jV) + 3] = 255;
        return eV
      },
      _getImageDataGrey16bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = FV,
          dV = VV.width,
          XV = VV.height;
        let MV, LV, jV = 0;
        const RV = new Uint8Array(dV * XV * 4);
        for (LV = kV; LV !== lV; LV += iV)
          for (MV = fV; MV !== yV; MV += KV, jV += 2) RV[4 * (MV + dV * LV) + 0] = IV[jV + 0], RV[4 * (MV + dV * LV) + 1] = IV[jV + 0], RV[4 * (MV + dV * LV) + 2] = IV[jV + 0], RV[4 * (MV + dV * LV) + 3] = IV[jV + 1];
        return RV
      }
    };
    class KV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(VV, GV, FV) {
        const kV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
          fV = iV(kV);
        FV(fV.width, fV.height, GV.generateMipMaps, !1, (() => {
          lV(GV, kV)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);