export const id = 369;
export const ids = [369];
export const modules = {
  54477: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _TGATextureLoader: () => UE
    });
    var uE = XE(42898);

    function OE(EE) {
      let mE = 0;
      return {
        id_length: EE[mE++],
        colormap_type: EE[mE++],
        image_type: EE[mE++],
        colormap_index: EE[mE++] | EE[mE++] << 8,
        colormap_length: EE[mE++] | EE[mE++] << 8,
        colormap_size: EE[mE++],
        origin: [EE[mE++] | EE[mE++] << 8, EE[mE++] | EE[mE++] << 8],
        width: EE[mE++] | EE[mE++] << 8,
        height: EE[mE++] | EE[mE++] << 8,
        pixel_size: EE[mE++],
        flags: EE[17]
      }
    }

    function pE(EE, mE) {
      if (mE.length < 19) return void uE.d.Error("Unable to load TGA file - Not enough data to contain header");
      let XE = 18;
      const pE = OE(mE);
      if (pE.id_length + XE > mE.length) return void uE.d.Error("Unable to load TGA file - Not enough data");
      XE += pE.id_length;
      let UE, DE = !1,
        qE = !1,
        CE = !1;
      switch (pE.image_type) {
        case 9:
          DE = !0;
        case 1:
          qE = !0;
          break;
        case 10:
          DE = !0;
        case 2:
          break;
        case 11:
          DE = !0;
        case 3:
          CE = !0
      }
      const IE = pE.pixel_size >> 3,
        cE = pE.width * pE.height * IE;
      let LE, ME, eE, AE, PE, oE, JE;
      if (qE && (LE = mE.subarray(XE, XE += pE.colormap_length * (pE.colormap_size >> 3))), DE) {
        let EE, uE, OE;
        UE = new Uint8Array(cE);
        let pE = 0;
        const lE = new Uint8Array(IE);
        for (; XE < cE && pE < cE;)
          if (EE = mE[XE++], uE = 1 + (127 & EE), 128 & EE) {
            for (OE = 0; OE < IE; ++OE) lE[OE] = mE[XE++];
            for (OE = 0; OE < uE; ++OE) UE.set(lE, pE + OE * IE);
            pE += IE * uE
          } else {
            for (uE *= IE, OE = 0; OE < uE; ++OE) UE[pE + OE] = mE[XE++];
            pE += uE
          }
      } else UE = mE.subarray(XE, XE + (qE ? pE.width * pE.height : cE));
      switch ((48 & pE.flags) >> 4) {
        default:
        case 2:
          ME = 0, AE = 1, JE = pE.width, eE = 0, PE = 1, oE = pE.height;
          break;
        case 0:
          ME = 0, AE = 1, JE = pE.width, eE = pE.height - 1, PE = -1, oE = -1;
          break;
        case 3:
          ME = pE.width - 1, AE = -1, JE = -1, eE = 0, PE = 1, oE = pE.height;
          break;
        case 1:
          ME = pE.width - 1, AE = -1, JE = -1, eE = pE.height - 1, PE = -1, oE = -1
      }
      const TE = "_getImageData" + (CE ? "Grey" : "") + pE.pixel_size + "bits",
        yE = lE[TE](pE, LE, UE, eE, PE, oE, ME, AE, JE);
      EE.LJ()._uploadDataToTextureDirectly(EE, yE)
    }
    const lE = {
      GetTGAHeader: OE,
      UploadContent: pE,
      _getImageData8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = mE,
          IE = EE.width,
          cE = EE.height;
        let LE, ME, eE, AE = 0;
        const PE = new Uint8Array(IE * cE * 4);
        for (eE = uE; eE !== pE; eE += OE)
          for (ME = lE; ME !== DE; ME += UE, AE++) LE = qE[AE], PE[4 * (ME + IE * eE) + 3] = 255, PE[4 * (ME + IE * eE) + 2] = CE[3 * LE + 0], PE[4 * (ME + IE * eE) + 1] = CE[3 * LE + 1], PE[4 * (ME + IE * eE) + 0] = CE[3 * LE + 2];
        return PE
      },
      _getImageData16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = EE.width,
          IE = EE.height;
        let cE, LE, ME, eE = 0;
        const AE = new Uint8Array(CE * IE * 4);
        for (ME = uE; ME !== pE; ME += OE)
          for (LE = lE; LE !== DE; LE += UE, eE += 2) {
            cE = qE[eE + 0] + (qE[eE + 1] << 8);
            const EE = 255 * ((31744 & cE) >> 10) / 31 | 0,
              mE = 255 * ((992 & cE) >> 5) / 31 | 0,
              XE = 255 * (31 & cE) / 31 | 0;
            AE[4 * (LE + CE * ME) + 0] = EE, AE[4 * (LE + CE * ME) + 1] = mE, AE[4 * (LE + CE * ME) + 2] = XE, AE[4 * (LE + CE * ME) + 3] = 32768 & cE ? 0 : 255
          }
        return AE
      },
      _getImageData24bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = EE.width,
          IE = EE.height;
        let cE, LE, ME = 0;
        const eE = new Uint8Array(CE * IE * 4);
        for (LE = uE; LE !== pE; LE += OE)
          for (cE = lE; cE !== DE; cE += UE, ME += 3) eE[4 * (cE + CE * LE) + 3] = 255, eE[4 * (cE + CE * LE) + 2] = qE[ME + 0], eE[4 * (cE + CE * LE) + 1] = qE[ME + 1], eE[4 * (cE + CE * LE) + 0] = qE[ME + 2];
        return eE
      },
      _getImageData32bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = EE.width,
          IE = EE.height;
        let cE, LE, ME = 0;
        const eE = new Uint8Array(CE * IE * 4);
        for (LE = uE; LE !== pE; LE += OE)
          for (cE = lE; cE !== DE; cE += UE, ME += 4) eE[4 * (cE + CE * LE) + 2] = qE[ME + 0], eE[4 * (cE + CE * LE) + 1] = qE[ME + 1], eE[4 * (cE + CE * LE) + 0] = qE[ME + 2], eE[4 * (cE + CE * LE) + 3] = qE[ME + 3];
        return eE
      },
      _getImageDataGrey8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = EE.width,
          IE = EE.height;
        let cE, LE, ME, eE = 0;
        const AE = new Uint8Array(CE * IE * 4);
        for (ME = uE; ME !== pE; ME += OE)
          for (LE = lE; LE !== DE; LE += UE, eE++) cE = qE[eE], AE[4 * (LE + CE * ME) + 0] = cE, AE[4 * (LE + CE * ME) + 1] = cE, AE[4 * (LE + CE * ME) + 2] = cE, AE[4 * (LE + CE * ME) + 3] = 255;
        return AE
      },
      _getImageDataGrey16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = XE,
          CE = EE.width,
          IE = EE.height;
        let cE, LE, ME = 0;
        const eE = new Uint8Array(CE * IE * 4);
        for (LE = uE; LE !== pE; LE += OE)
          for (cE = lE; cE !== DE; cE += UE, ME += 2) eE[4 * (cE + CE * LE) + 0] = qE[ME + 0], eE[4 * (cE + CE * LE) + 1] = qE[ME + 0], eE[4 * (cE + CE * LE) + 2] = qE[ME + 0], eE[4 * (cE + CE * LE) + 3] = qE[ME + 1];
        return eE
      }
    };
    class UE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(EE, mE, XE) {
        const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
          lE = OE(uE);
        XE(lE.width, lE.height, mE.generateMipMaps, !1, (() => {
          pE(mE, uE)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);