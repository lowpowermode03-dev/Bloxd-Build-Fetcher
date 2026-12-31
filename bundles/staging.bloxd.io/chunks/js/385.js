export const id = 385;
export const ids = [385];
export const modules = {
  56247: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _TGATextureLoader: () => HU
    });
    var EU = aU(44317);

    function cU(UU) {
      let pU = 0;
      return {
        id_length: UU[pU++],
        colormap_type: UU[pU++],
        image_type: UU[pU++],
        colormap_index: UU[pU++] | UU[pU++] << 8,
        colormap_length: UU[pU++] | UU[pU++] << 8,
        colormap_size: UU[pU++],
        origin: [UU[pU++] | UU[pU++] << 8, UU[pU++] | UU[pU++] << 8],
        width: UU[pU++] | UU[pU++] << 8,
        height: UU[pU++] | UU[pU++] << 8,
        pixel_size: UU[pU++],
        flags: UU[17]
      }
    }

    function XU(UU, pU) {
      if (pU.length < 19) return void EU.b.Error("Unable to load TGA file - Not enough data to contain header");
      let aU = 18;
      const XU = cU(pU);
      if (XU.id_length + aU > pU.length) return void EU.b.Error("Unable to load TGA file - Not enough data");
      aU += XU.id_length;
      let HU, sU = !1,
        hU = !1,
        DU = !1;
      switch (XU.image_type) {
        case 9:
          sU = !0;
        case 1:
          hU = !0;
          break;
        case 10:
          sU = !0;
        case 2:
          break;
        case 11:
          sU = !0;
        case 3:
          DU = !0
      }
      const vU = XU.pixel_size >> 3,
        AU = XU.width * XU.height * vU;
      let nU, MU, KU, VU, bU, CU, rU;
      if (hU && (nU = pU.subarray(aU, aU += XU.colormap_length * (XU.colormap_size >> 3))), sU) {
        let UU, EU, cU;
        HU = new Uint8Array(AU);
        let XU = 0;
        const dU = new Uint8Array(vU);
        for (; aU < AU && XU < AU;)
          if (UU = pU[aU++], EU = 1 + (127 & UU), 128 & UU) {
            for (cU = 0; cU < vU; ++cU) dU[cU] = pU[aU++];
            for (cU = 0; cU < EU; ++cU) HU.set(dU, XU + cU * vU);
            XU += vU * EU
          } else {
            for (EU *= vU, cU = 0; cU < EU; ++cU) HU[XU + cU] = pU[aU++];
            XU += EU
          }
      } else HU = pU.subarray(aU, aU + (hU ? XU.width * XU.height : AU));
      switch ((48 & XU.flags) >> 4) {
        default:
        case 2:
          MU = 0, VU = 1, rU = XU.width, KU = 0, bU = 1, CU = XU.height;
          break;
        case 0:
          MU = 0, VU = 1, rU = XU.width, KU = XU.height - 1, bU = -1, CU = -1;
          break;
        case 3:
          MU = XU.width - 1, VU = -1, rU = -1, KU = 0, bU = 1, CU = XU.height;
          break;
        case 1:
          MU = XU.width - 1, VU = -1, rU = -1, KU = XU.height - 1, bU = -1, CU = -1
      }
      const TU = "_getImageData" + (DU ? "Grey" : "") + XU.pixel_size + "bits",
        fU = dU[TU](XU, nU, HU, KU, bU, CU, MU, VU, rU);
      UU.KV()._uploadDataToTextureDirectly(UU, fU)
    }
    const dU = {
      GetTGAHeader: cU,
      UploadContent: XU,
      _getImageData8bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = pU,
          vU = UU.width,
          AU = UU.height;
        let nU, MU, KU, VU = 0;
        const bU = new Uint8Array(vU * AU * 4);
        for (KU = EU; KU !== XU; KU += cU)
          for (MU = dU; MU !== sU; MU += HU, VU++) nU = hU[VU], bU[4 * (MU + vU * KU) + 3] = 255, bU[4 * (MU + vU * KU) + 2] = DU[3 * nU + 0], bU[4 * (MU + vU * KU) + 1] = DU[3 * nU + 1], bU[4 * (MU + vU * KU) + 0] = DU[3 * nU + 2];
        return bU
      },
      _getImageData16bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = UU.width,
          vU = UU.height;
        let AU, nU, MU, KU = 0;
        const VU = new Uint8Array(DU * vU * 4);
        for (MU = EU; MU !== XU; MU += cU)
          for (nU = dU; nU !== sU; nU += HU, KU += 2) {
            AU = hU[KU + 0] + (hU[KU + 1] << 8);
            const UU = 255 * ((31744 & AU) >> 10) / 31 | 0,
              pU = 255 * ((992 & AU) >> 5) / 31 | 0,
              aU = 255 * (31 & AU) / 31 | 0;
            VU[4 * (nU + DU * MU) + 0] = UU, VU[4 * (nU + DU * MU) + 1] = pU, VU[4 * (nU + DU * MU) + 2] = aU, VU[4 * (nU + DU * MU) + 3] = 32768 & AU ? 0 : 255
          }
        return VU
      },
      _getImageData24bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = UU.width,
          vU = UU.height;
        let AU, nU, MU = 0;
        const KU = new Uint8Array(DU * vU * 4);
        for (nU = EU; nU !== XU; nU += cU)
          for (AU = dU; AU !== sU; AU += HU, MU += 3) KU[4 * (AU + DU * nU) + 3] = 255, KU[4 * (AU + DU * nU) + 2] = hU[MU + 0], KU[4 * (AU + DU * nU) + 1] = hU[MU + 1], KU[4 * (AU + DU * nU) + 0] = hU[MU + 2];
        return KU
      },
      _getImageData32bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = UU.width,
          vU = UU.height;
        let AU, nU, MU = 0;
        const KU = new Uint8Array(DU * vU * 4);
        for (nU = EU; nU !== XU; nU += cU)
          for (AU = dU; AU !== sU; AU += HU, MU += 4) KU[4 * (AU + DU * nU) + 2] = hU[MU + 0], KU[4 * (AU + DU * nU) + 1] = hU[MU + 1], KU[4 * (AU + DU * nU) + 0] = hU[MU + 2], KU[4 * (AU + DU * nU) + 3] = hU[MU + 3];
        return KU
      },
      _getImageDataGrey8bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = UU.width,
          vU = UU.height;
        let AU, nU, MU, KU = 0;
        const VU = new Uint8Array(DU * vU * 4);
        for (MU = EU; MU !== XU; MU += cU)
          for (nU = dU; nU !== sU; nU += HU, KU++) AU = hU[KU], VU[4 * (nU + DU * MU) + 0] = AU, VU[4 * (nU + DU * MU) + 1] = AU, VU[4 * (nU + DU * MU) + 2] = AU, VU[4 * (nU + DU * MU) + 3] = 255;
        return VU
      },
      _getImageDataGrey16bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = aU,
          DU = UU.width,
          vU = UU.height;
        let AU, nU, MU = 0;
        const KU = new Uint8Array(DU * vU * 4);
        for (nU = EU; nU !== XU; nU += cU)
          for (AU = dU; AU !== sU; AU += HU, MU += 2) KU[4 * (AU + DU * nU) + 0] = hU[MU + 0], KU[4 * (AU + DU * nU) + 1] = hU[MU + 0], KU[4 * (AU + DU * nU) + 2] = hU[MU + 0], KU[4 * (AU + DU * nU) + 3] = hU[MU + 1];
        return KU
      }
    };
    class HU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(UU, pU, aU) {
        const EU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          dU = cU(EU);
        aU(dU.width, dU.height, pU.generateMipMaps, !1, (() => {
          XU(pU, EU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);