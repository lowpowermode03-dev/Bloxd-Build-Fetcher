export const id = 383;
export const ids = [383];
export const modules = {
  55976: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _TGATextureLoader: () => vD
    });
    var cD = aD(44106);

    function mD(DD) {
      let ED = 0;
      return {
        id_length: DD[ED++],
        colormap_type: DD[ED++],
        image_type: DD[ED++],
        colormap_index: DD[ED++] | DD[ED++] << 8,
        colormap_length: DD[ED++] | DD[ED++] << 8,
        colormap_size: DD[ED++],
        origin: [DD[ED++] | DD[ED++] << 8, DD[ED++] | DD[ED++] << 8],
        width: DD[ED++] | DD[ED++] << 8,
        height: DD[ED++] | DD[ED++] << 8,
        pixel_size: DD[ED++],
        flags: DD[17]
      }
    }

    function kD(DD, ED) {
      if (ED.length < 19) return void cD.b.Error("Unable to load TGA file - Not enough data to contain header");
      let aD = 18;
      const kD = mD(ED);
      if (kD.id_length + aD > ED.length) return void cD.b.Error("Unable to load TGA file - Not enough data");
      aD += kD.id_length;
      let vD, nD = !1,
        sD = !1,
        ID = !1;
      switch (kD.image_type) {
        case 9:
          nD = !0;
        case 1:
          sD = !0;
          break;
        case 10:
          nD = !0;
        case 2:
          break;
        case 11:
          nD = !0;
        case 3:
          ID = !0
      }
      const uD = kD.pixel_size >> 3,
        yD = kD.width * kD.height * uD;
      let SD, CD, FD, jD, VD, eD, bD;
      if (sD && (SD = ED.subarray(aD, aD += kD.colormap_length * (kD.colormap_size >> 3))), nD) {
        let DD, cD, mD;
        vD = new Uint8Array(yD);
        let kD = 0;
        const TD = new Uint8Array(uD);
        for (; aD < yD && kD < yD;)
          if (DD = ED[aD++], cD = 1 + (127 & DD), 128 & DD) {
            for (mD = 0; mD < uD; ++mD) TD[mD] = ED[aD++];
            for (mD = 0; mD < cD; ++mD) vD.set(TD, kD + mD * uD);
            kD += uD * cD
          } else {
            for (cD *= uD, mD = 0; mD < cD; ++mD) vD[kD + mD] = ED[aD++];
            kD += cD
          }
      } else vD = ED.subarray(aD, aD + (sD ? kD.width * kD.height : yD));
      switch ((48 & kD.flags) >> 4) {
        default:
        case 2:
          CD = 0, jD = 1, bD = kD.width, FD = 0, VD = 1, eD = kD.height;
          break;
        case 0:
          CD = 0, jD = 1, bD = kD.width, FD = kD.height - 1, VD = -1, eD = -1;
          break;
        case 3:
          CD = kD.width - 1, jD = -1, bD = -1, FD = 0, VD = 1, eD = kD.height;
          break;
        case 1:
          CD = kD.width - 1, jD = -1, bD = -1, FD = kD.height - 1, VD = -1, eD = -1
      }
      const WD = "_getImageData" + (ID ? "Grey" : "") + kD.pixel_size + "bits",
        wD = TD[WD](kD, SD, vD, FD, VD, eD, CD, jD, bD);
      DD.bV()._uploadDataToTextureDirectly(DD, wD)
    }
    const TD = {
      GetTGAHeader: mD,
      UploadContent: kD,
      _getImageData8bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = ED,
          uD = DD.width,
          yD = DD.height;
        let SD, CD, FD, jD = 0;
        const VD = new Uint8Array(uD * yD * 4);
        for (FD = cD; FD !== kD; FD += mD)
          for (CD = TD; CD !== nD; CD += vD, jD++) SD = sD[jD], VD[4 * (CD + uD * FD) + 3] = 255, VD[4 * (CD + uD * FD) + 2] = ID[3 * SD + 0], VD[4 * (CD + uD * FD) + 1] = ID[3 * SD + 1], VD[4 * (CD + uD * FD) + 0] = ID[3 * SD + 2];
        return VD
      },
      _getImageData16bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = DD.width,
          uD = DD.height;
        let yD, SD, CD, FD = 0;
        const jD = new Uint8Array(ID * uD * 4);
        for (CD = cD; CD !== kD; CD += mD)
          for (SD = TD; SD !== nD; SD += vD, FD += 2) {
            yD = sD[FD + 0] + (sD[FD + 1] << 8);
            const DD = 255 * ((31744 & yD) >> 10) / 31 | 0,
              ED = 255 * ((992 & yD) >> 5) / 31 | 0,
              aD = 255 * (31 & yD) / 31 | 0;
            jD[4 * (SD + ID * CD) + 0] = DD, jD[4 * (SD + ID * CD) + 1] = ED, jD[4 * (SD + ID * CD) + 2] = aD, jD[4 * (SD + ID * CD) + 3] = 32768 & yD ? 0 : 255
          }
        return jD
      },
      _getImageData24bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = DD.width,
          uD = DD.height;
        let yD, SD, CD = 0;
        const FD = new Uint8Array(ID * uD * 4);
        for (SD = cD; SD !== kD; SD += mD)
          for (yD = TD; yD !== nD; yD += vD, CD += 3) FD[4 * (yD + ID * SD) + 3] = 255, FD[4 * (yD + ID * SD) + 2] = sD[CD + 0], FD[4 * (yD + ID * SD) + 1] = sD[CD + 1], FD[4 * (yD + ID * SD) + 0] = sD[CD + 2];
        return FD
      },
      _getImageData32bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = DD.width,
          uD = DD.height;
        let yD, SD, CD = 0;
        const FD = new Uint8Array(ID * uD * 4);
        for (SD = cD; SD !== kD; SD += mD)
          for (yD = TD; yD !== nD; yD += vD, CD += 4) FD[4 * (yD + ID * SD) + 2] = sD[CD + 0], FD[4 * (yD + ID * SD) + 1] = sD[CD + 1], FD[4 * (yD + ID * SD) + 0] = sD[CD + 2], FD[4 * (yD + ID * SD) + 3] = sD[CD + 3];
        return FD
      },
      _getImageDataGrey8bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = DD.width,
          uD = DD.height;
        let yD, SD, CD, FD = 0;
        const jD = new Uint8Array(ID * uD * 4);
        for (CD = cD; CD !== kD; CD += mD)
          for (SD = TD; SD !== nD; SD += vD, FD++) yD = sD[FD], jD[4 * (SD + ID * CD) + 0] = yD, jD[4 * (SD + ID * CD) + 1] = yD, jD[4 * (SD + ID * CD) + 2] = yD, jD[4 * (SD + ID * CD) + 3] = 255;
        return jD
      },
      _getImageDataGrey16bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = aD,
          ID = DD.width,
          uD = DD.height;
        let yD, SD, CD = 0;
        const FD = new Uint8Array(ID * uD * 4);
        for (SD = cD; SD !== kD; SD += mD)
          for (yD = TD; yD !== nD; yD += vD, CD += 2) FD[4 * (yD + ID * SD) + 0] = sD[CD + 0], FD[4 * (yD + ID * SD) + 1] = sD[CD + 0], FD[4 * (yD + ID * SD) + 2] = sD[CD + 0], FD[4 * (yD + ID * SD) + 3] = sD[CD + 1];
        return FD
      }
    };
    class vD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(DD, ED, aD) {
        const cD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
          TD = mD(cD);
        aD(TD.width, TD.height, ED.generateMipMaps, !1, (() => {
          kD(ED, cD)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);