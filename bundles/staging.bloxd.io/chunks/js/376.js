export const id = 376;
export const ids = [376];
export const modules = {
  55067: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _TGATextureLoader: () => pF
    });
    var EF = yF(43426);

    function VF(FF) {
      let LF = 0;
      return {
        id_length: FF[LF++],
        colormap_type: FF[LF++],
        image_type: FF[LF++],
        colormap_index: FF[LF++] | FF[LF++] << 8,
        colormap_length: FF[LF++] | FF[LF++] << 8,
        colormap_size: FF[LF++],
        origin: [FF[LF++] | FF[LF++] << 8, FF[LF++] | FF[LF++] << 8],
        width: FF[LF++] | FF[LF++] << 8,
        height: FF[LF++] | FF[LF++] << 8,
        pixel_size: FF[LF++],
        flags: FF[17]
      }
    }

    function UF(FF, LF) {
      if (LF.length < 19) return void EF.b.Error("Unable to load TGA file - Not enough data to contain header");
      let yF = 18;
      const UF = VF(LF);
      if (UF.id_length + yF > LF.length) return void EF.b.Error("Unable to load TGA file - Not enough data");
      yF += UF.id_length;
      let pF, uF = !1,
        HF = !1,
        NF = !1;
      switch (UF.image_type) {
        case 9:
          uF = !0;
        case 1:
          HF = !0;
          break;
        case 10:
          uF = !0;
        case 2:
          break;
        case 11:
          uF = !0;
        case 3:
          NF = !0
      }
      const rF = UF.pixel_size >> 3,
        AF = UF.width * UF.height * rF;
      let CF, JF, GF, eF, bF, vF, QF;
      if (HF && (CF = LF.subarray(yF, yF += UF.colormap_length * (UF.colormap_size >> 3))), uF) {
        let FF, EF, VF;
        pF = new Uint8Array(AF);
        let UF = 0;
        const ZF = new Uint8Array(rF);
        for (; yF < AF && UF < AF;)
          if (FF = LF[yF++], EF = 1 + (127 & FF), 128 & FF) {
            for (VF = 0; VF < rF; ++VF) ZF[VF] = LF[yF++];
            for (VF = 0; VF < EF; ++VF) pF.set(ZF, UF + VF * rF);
            UF += rF * EF
          } else {
            for (EF *= rF, VF = 0; VF < EF; ++VF) pF[UF + VF] = LF[yF++];
            UF += EF
          }
      } else pF = LF.subarray(yF, yF + (HF ? UF.width * UF.height : AF));
      switch ((48 & UF.flags) >> 4) {
        default:
        case 2:
          JF = 0, eF = 1, QF = UF.width, GF = 0, bF = 1, vF = UF.height;
          break;
        case 0:
          JF = 0, eF = 1, QF = UF.width, GF = UF.height - 1, bF = -1, vF = -1;
          break;
        case 3:
          JF = UF.width - 1, eF = -1, QF = -1, GF = 0, bF = 1, vF = UF.height;
          break;
        case 1:
          JF = UF.width - 1, eF = -1, QF = -1, GF = UF.height - 1, bF = -1, vF = -1
      }
      const MF = "_getImageData" + (NF ? "Grey" : "") + UF.pixel_size + "bits",
        wF = ZF[MF](UF, CF, pF, GF, bF, vF, JF, eF, QF);
      FF.pG()._uploadDataToTextureDirectly(FF, wF)
    }
    const ZF = {
      GetTGAHeader: VF,
      UploadContent: UF,
      _getImageData8bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = LF,
          rF = FF.width,
          AF = FF.height;
        let CF, JF, GF, eF = 0;
        const bF = new Uint8Array(rF * AF * 4);
        for (GF = EF; GF !== UF; GF += VF)
          for (JF = ZF; JF !== uF; JF += pF, eF++) CF = HF[eF], bF[4 * (JF + rF * GF) + 3] = 255, bF[4 * (JF + rF * GF) + 2] = NF[3 * CF + 0], bF[4 * (JF + rF * GF) + 1] = NF[3 * CF + 1], bF[4 * (JF + rF * GF) + 0] = NF[3 * CF + 2];
        return bF
      },
      _getImageData16bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = FF.width,
          rF = FF.height;
        let AF, CF, JF, GF = 0;
        const eF = new Uint8Array(NF * rF * 4);
        for (JF = EF; JF !== UF; JF += VF)
          for (CF = ZF; CF !== uF; CF += pF, GF += 2) {
            AF = HF[GF + 0] + (HF[GF + 1] << 8);
            const FF = 255 * ((31744 & AF) >> 10) / 31 | 0,
              LF = 255 * ((992 & AF) >> 5) / 31 | 0,
              yF = 255 * (31 & AF) / 31 | 0;
            eF[4 * (CF + NF * JF) + 0] = FF, eF[4 * (CF + NF * JF) + 1] = LF, eF[4 * (CF + NF * JF) + 2] = yF, eF[4 * (CF + NF * JF) + 3] = 32768 & AF ? 0 : 255
          }
        return eF
      },
      _getImageData24bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = FF.width,
          rF = FF.height;
        let AF, CF, JF = 0;
        const GF = new Uint8Array(NF * rF * 4);
        for (CF = EF; CF !== UF; CF += VF)
          for (AF = ZF; AF !== uF; AF += pF, JF += 3) GF[4 * (AF + NF * CF) + 3] = 255, GF[4 * (AF + NF * CF) + 2] = HF[JF + 0], GF[4 * (AF + NF * CF) + 1] = HF[JF + 1], GF[4 * (AF + NF * CF) + 0] = HF[JF + 2];
        return GF
      },
      _getImageData32bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = FF.width,
          rF = FF.height;
        let AF, CF, JF = 0;
        const GF = new Uint8Array(NF * rF * 4);
        for (CF = EF; CF !== UF; CF += VF)
          for (AF = ZF; AF !== uF; AF += pF, JF += 4) GF[4 * (AF + NF * CF) + 2] = HF[JF + 0], GF[4 * (AF + NF * CF) + 1] = HF[JF + 1], GF[4 * (AF + NF * CF) + 0] = HF[JF + 2], GF[4 * (AF + NF * CF) + 3] = HF[JF + 3];
        return GF
      },
      _getImageDataGrey8bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = FF.width,
          rF = FF.height;
        let AF, CF, JF, GF = 0;
        const eF = new Uint8Array(NF * rF * 4);
        for (JF = EF; JF !== UF; JF += VF)
          for (CF = ZF; CF !== uF; CF += pF, GF++) AF = HF[GF], eF[4 * (CF + NF * JF) + 0] = AF, eF[4 * (CF + NF * JF) + 1] = AF, eF[4 * (CF + NF * JF) + 2] = AF, eF[4 * (CF + NF * JF) + 3] = 255;
        return eF
      },
      _getImageDataGrey16bits: function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = yF,
          NF = FF.width,
          rF = FF.height;
        let AF, CF, JF = 0;
        const GF = new Uint8Array(NF * rF * 4);
        for (CF = EF; CF !== UF; CF += VF)
          for (AF = ZF; AF !== uF; AF += pF, JF += 2) GF[4 * (AF + NF * CF) + 0] = HF[JF + 0], GF[4 * (AF + NF * CF) + 1] = HF[JF + 0], GF[4 * (AF + NF * CF) + 2] = HF[JF + 0], GF[4 * (AF + NF * CF) + 3] = HF[JF + 1];
        return GF
      }
    };
    class pF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(FF, LF, yF) {
        const EF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          ZF = VF(EF);
        yF(ZF.width, ZF.height, LF.generateMipMaps, !1, (() => {
          UF(LF, EF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);