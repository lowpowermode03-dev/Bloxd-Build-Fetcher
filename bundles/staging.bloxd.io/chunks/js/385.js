export const id = 385;
export const ids = [385];
export const modules = {
  55827: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _TGATextureLoader: () => yC
    });
    var IC = zC(44084);

    function wC(CC) {
      let FC = 0;
      return {
        id_length: CC[FC++],
        colormap_type: CC[FC++],
        image_type: CC[FC++],
        colormap_index: CC[FC++] | CC[FC++] << 8,
        colormap_length: CC[FC++] | CC[FC++] << 8,
        colormap_size: CC[FC++],
        origin: [CC[FC++] | CC[FC++] << 8, CC[FC++] | CC[FC++] << 8],
        width: CC[FC++] | CC[FC++] << 8,
        height: CC[FC++] | CC[FC++] << 8,
        pixel_size: CC[FC++],
        flags: CC[17]
      }
    }

    function cC(CC, FC) {
      if (FC.length < 19) return void IC.c.Error("Unable to load TGA file - Not enough data to contain header");
      let zC = 18;
      const cC = wC(FC);
      if (cC.id_length + zC > FC.length) return void IC.c.Error("Unable to load TGA file - Not enough data");
      zC += cC.id_length;
      let yC, kC = !1,
        GC = !1,
        vC = !1;
      switch (cC.image_type) {
        case 9:
          kC = !0;
        case 1:
          GC = !0;
          break;
        case 10:
          kC = !0;
        case 2:
          break;
        case 11:
          kC = !0;
        case 3:
          vC = !0
      }
      const pC = cC.pixel_size >> 3,
        nC = cC.width * cC.height * pC;
      let MC, NC, iC, tC, JC, fC, UC;
      if (GC && (MC = FC.subarray(zC, zC += cC.colormap_length * (cC.colormap_size >> 3))), kC) {
        let CC, IC, wC;
        yC = new Uint8Array(nC);
        let cC = 0;
        const gC = new Uint8Array(pC);
        for (; zC < nC && cC < nC;)
          if (CC = FC[zC++], IC = 1 + (127 & CC), 128 & CC) {
            for (wC = 0; wC < pC; ++wC) gC[wC] = FC[zC++];
            for (wC = 0; wC < IC; ++wC) yC.set(gC, cC + wC * pC);
            cC += pC * IC
          } else {
            for (IC *= pC, wC = 0; wC < IC; ++wC) yC[cC + wC] = FC[zC++];
            cC += IC
          }
      } else yC = FC.subarray(zC, zC + (GC ? cC.width * cC.height : nC));
      switch ((48 & cC.flags) >> 4) {
        default:
        case 2:
          NC = 0, tC = 1, UC = cC.width, iC = 0, JC = 1, fC = cC.height;
          break;
        case 0:
          NC = 0, tC = 1, UC = cC.width, iC = cC.height - 1, JC = -1, fC = -1;
          break;
        case 3:
          NC = cC.width - 1, tC = -1, UC = -1, iC = 0, JC = 1, fC = cC.height;
          break;
        case 1:
          NC = cC.width - 1, tC = -1, UC = -1, iC = cC.height - 1, JC = -1, fC = -1
      }
      const SC = "_getImageData" + (vC ? "Grey" : "") + cC.pixel_size + "bits",
        PC = gC[SC](cC, MC, yC, iC, JC, fC, NC, tC, UC);
      CC.AJ()._uploadDataToTextureDirectly(CC, PC)
    }
    const gC = {
      GetTGAHeader: wC,
      UploadContent: cC,
      _getImageData8bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = FC,
          pC = CC.width,
          nC = CC.height;
        let MC, NC, iC, tC = 0;
        const JC = new Uint8Array(pC * nC * 4);
        for (iC = IC; iC !== cC; iC += wC)
          for (NC = gC; NC !== kC; NC += yC, tC++) MC = GC[tC], JC[4 * (NC + pC * iC) + 3] = 255, JC[4 * (NC + pC * iC) + 2] = vC[3 * MC + 0], JC[4 * (NC + pC * iC) + 1] = vC[3 * MC + 1], JC[4 * (NC + pC * iC) + 0] = vC[3 * MC + 2];
        return JC
      },
      _getImageData16bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = CC.width,
          pC = CC.height;
        let nC, MC, NC, iC = 0;
        const tC = new Uint8Array(vC * pC * 4);
        for (NC = IC; NC !== cC; NC += wC)
          for (MC = gC; MC !== kC; MC += yC, iC += 2) {
            nC = GC[iC + 0] + (GC[iC + 1] << 8);
            const CC = 255 * ((31744 & nC) >> 10) / 31 | 0,
              FC = 255 * ((992 & nC) >> 5) / 31 | 0,
              zC = 255 * (31 & nC) / 31 | 0;
            tC[4 * (MC + vC * NC) + 0] = CC, tC[4 * (MC + vC * NC) + 1] = FC, tC[4 * (MC + vC * NC) + 2] = zC, tC[4 * (MC + vC * NC) + 3] = 32768 & nC ? 0 : 255
          }
        return tC
      },
      _getImageData24bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = CC.width,
          pC = CC.height;
        let nC, MC, NC = 0;
        const iC = new Uint8Array(vC * pC * 4);
        for (MC = IC; MC !== cC; MC += wC)
          for (nC = gC; nC !== kC; nC += yC, NC += 3) iC[4 * (nC + vC * MC) + 3] = 255, iC[4 * (nC + vC * MC) + 2] = GC[NC + 0], iC[4 * (nC + vC * MC) + 1] = GC[NC + 1], iC[4 * (nC + vC * MC) + 0] = GC[NC + 2];
        return iC
      },
      _getImageData32bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = CC.width,
          pC = CC.height;
        let nC, MC, NC = 0;
        const iC = new Uint8Array(vC * pC * 4);
        for (MC = IC; MC !== cC; MC += wC)
          for (nC = gC; nC !== kC; nC += yC, NC += 4) iC[4 * (nC + vC * MC) + 2] = GC[NC + 0], iC[4 * (nC + vC * MC) + 1] = GC[NC + 1], iC[4 * (nC + vC * MC) + 0] = GC[NC + 2], iC[4 * (nC + vC * MC) + 3] = GC[NC + 3];
        return iC
      },
      _getImageDataGrey8bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = CC.width,
          pC = CC.height;
        let nC, MC, NC, iC = 0;
        const tC = new Uint8Array(vC * pC * 4);
        for (NC = IC; NC !== cC; NC += wC)
          for (MC = gC; MC !== kC; MC += yC, iC++) nC = GC[iC], tC[4 * (MC + vC * NC) + 0] = nC, tC[4 * (MC + vC * NC) + 1] = nC, tC[4 * (MC + vC * NC) + 2] = nC, tC[4 * (MC + vC * NC) + 3] = 255;
        return tC
      },
      _getImageDataGrey16bits: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = zC,
          vC = CC.width,
          pC = CC.height;
        let nC, MC, NC = 0;
        const iC = new Uint8Array(vC * pC * 4);
        for (MC = IC; MC !== cC; MC += wC)
          for (nC = gC; nC !== kC; nC += yC, NC += 2) iC[4 * (nC + vC * MC) + 0] = GC[NC + 0], iC[4 * (nC + vC * MC) + 1] = GC[NC + 0], iC[4 * (nC + vC * MC) + 2] = GC[NC + 0], iC[4 * (nC + vC * MC) + 3] = GC[NC + 1];
        return iC
      }
    };
    class yC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(CC, FC, zC) {
        const IC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
          gC = wC(IC);
        zC(gC.width, gC.height, FC.generateMipMaps, !1, (() => {
          cC(FC, IC)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);