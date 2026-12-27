export const id = 377;
export const ids = [377];
export const modules = {
  55580: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _TGATextureLoader: () => yZ
    });
    var aZ = QZ(43838);

    function sZ(ZZ) {
      let fZ = 0;
      return {
        id_length: ZZ[fZ++],
        colormap_type: ZZ[fZ++],
        image_type: ZZ[fZ++],
        colormap_index: ZZ[fZ++] | ZZ[fZ++] << 8,
        colormap_length: ZZ[fZ++] | ZZ[fZ++] << 8,
        colormap_size: ZZ[fZ++],
        origin: [ZZ[fZ++] | ZZ[fZ++] << 8, ZZ[fZ++] | ZZ[fZ++] << 8],
        width: ZZ[fZ++] | ZZ[fZ++] << 8,
        height: ZZ[fZ++] | ZZ[fZ++] << 8,
        pixel_size: ZZ[fZ++],
        flags: ZZ[17]
      }
    }

    function GZ(ZZ, fZ) {
      if (fZ.length < 19) return void aZ.b.Error("Unable to load TGA file - Not enough data to contain header");
      let QZ = 18;
      const GZ = sZ(fZ);
      if (GZ.id_length + QZ > fZ.length) return void aZ.b.Error("Unable to load TGA file - Not enough data");
      QZ += GZ.id_length;
      let yZ, rZ = !1,
        NZ = !1,
        gZ = !1;
      switch (GZ.image_type) {
        case 9:
          rZ = !0;
        case 1:
          NZ = !0;
          break;
        case 10:
          rZ = !0;
        case 2:
          break;
        case 11:
          rZ = !0;
        case 3:
          gZ = !0
      }
      const IZ = GZ.pixel_size >> 3,
        CZ = GZ.width * GZ.height * IZ;
      let KZ, vZ, uZ, qZ, zZ, hZ, oZ;
      if (NZ && (KZ = fZ.subarray(QZ, QZ += GZ.colormap_length * (GZ.colormap_size >> 3))), rZ) {
        let ZZ, aZ, sZ;
        yZ = new Uint8Array(CZ);
        let GZ = 0;
        const pZ = new Uint8Array(IZ);
        for (; QZ < CZ && GZ < CZ;)
          if (ZZ = fZ[QZ++], aZ = 1 + (127 & ZZ), 128 & ZZ) {
            for (sZ = 0; sZ < IZ; ++sZ) pZ[sZ] = fZ[QZ++];
            for (sZ = 0; sZ < aZ; ++sZ) yZ.set(pZ, GZ + sZ * IZ);
            GZ += IZ * aZ
          } else {
            for (aZ *= IZ, sZ = 0; sZ < aZ; ++sZ) yZ[GZ + sZ] = fZ[QZ++];
            GZ += aZ
          }
      } else yZ = fZ.subarray(QZ, QZ + (NZ ? GZ.width * GZ.height : CZ));
      switch ((48 & GZ.flags) >> 4) {
        default:
        case 2:
          vZ = 0, qZ = 1, oZ = GZ.width, uZ = 0, zZ = 1, hZ = GZ.height;
          break;
        case 0:
          vZ = 0, qZ = 1, oZ = GZ.width, uZ = GZ.height - 1, zZ = -1, hZ = -1;
          break;
        case 3:
          vZ = GZ.width - 1, qZ = -1, oZ = -1, uZ = 0, zZ = 1, hZ = GZ.height;
          break;
        case 1:
          vZ = GZ.width - 1, qZ = -1, oZ = -1, uZ = GZ.height - 1, zZ = -1, hZ = -1
      }
      const nZ = "_getImageData" + (gZ ? "Grey" : "") + GZ.pixel_size + "bits",
        JZ = pZ[nZ](GZ, KZ, yZ, uZ, zZ, hZ, vZ, qZ, oZ);
      ZZ.qJ()._uploadDataToTextureDirectly(ZZ, JZ)
    }
    const pZ = {
      GetTGAHeader: sZ,
      UploadContent: GZ,
      _getImageData8bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = fZ,
          IZ = ZZ.width,
          CZ = ZZ.height;
        let KZ, vZ, uZ, qZ = 0;
        const zZ = new Uint8Array(IZ * CZ * 4);
        for (uZ = aZ; uZ !== GZ; uZ += sZ)
          for (vZ = pZ; vZ !== rZ; vZ += yZ, qZ++) KZ = NZ[qZ], zZ[4 * (vZ + IZ * uZ) + 3] = 255, zZ[4 * (vZ + IZ * uZ) + 2] = gZ[3 * KZ + 0], zZ[4 * (vZ + IZ * uZ) + 1] = gZ[3 * KZ + 1], zZ[4 * (vZ + IZ * uZ) + 0] = gZ[3 * KZ + 2];
        return zZ
      },
      _getImageData16bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = ZZ.width,
          IZ = ZZ.height;
        let CZ, KZ, vZ, uZ = 0;
        const qZ = new Uint8Array(gZ * IZ * 4);
        for (vZ = aZ; vZ !== GZ; vZ += sZ)
          for (KZ = pZ; KZ !== rZ; KZ += yZ, uZ += 2) {
            CZ = NZ[uZ + 0] + (NZ[uZ + 1] << 8);
            const ZZ = 255 * ((31744 & CZ) >> 10) / 31 | 0,
              fZ = 255 * ((992 & CZ) >> 5) / 31 | 0,
              QZ = 255 * (31 & CZ) / 31 | 0;
            qZ[4 * (KZ + gZ * vZ) + 0] = ZZ, qZ[4 * (KZ + gZ * vZ) + 1] = fZ, qZ[4 * (KZ + gZ * vZ) + 2] = QZ, qZ[4 * (KZ + gZ * vZ) + 3] = 32768 & CZ ? 0 : 255
          }
        return qZ
      },
      _getImageData24bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = ZZ.width,
          IZ = ZZ.height;
        let CZ, KZ, vZ = 0;
        const uZ = new Uint8Array(gZ * IZ * 4);
        for (KZ = aZ; KZ !== GZ; KZ += sZ)
          for (CZ = pZ; CZ !== rZ; CZ += yZ, vZ += 3) uZ[4 * (CZ + gZ * KZ) + 3] = 255, uZ[4 * (CZ + gZ * KZ) + 2] = NZ[vZ + 0], uZ[4 * (CZ + gZ * KZ) + 1] = NZ[vZ + 1], uZ[4 * (CZ + gZ * KZ) + 0] = NZ[vZ + 2];
        return uZ
      },
      _getImageData32bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = ZZ.width,
          IZ = ZZ.height;
        let CZ, KZ, vZ = 0;
        const uZ = new Uint8Array(gZ * IZ * 4);
        for (KZ = aZ; KZ !== GZ; KZ += sZ)
          for (CZ = pZ; CZ !== rZ; CZ += yZ, vZ += 4) uZ[4 * (CZ + gZ * KZ) + 2] = NZ[vZ + 0], uZ[4 * (CZ + gZ * KZ) + 1] = NZ[vZ + 1], uZ[4 * (CZ + gZ * KZ) + 0] = NZ[vZ + 2], uZ[4 * (CZ + gZ * KZ) + 3] = NZ[vZ + 3];
        return uZ
      },
      _getImageDataGrey8bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = ZZ.width,
          IZ = ZZ.height;
        let CZ, KZ, vZ, uZ = 0;
        const qZ = new Uint8Array(gZ * IZ * 4);
        for (vZ = aZ; vZ !== GZ; vZ += sZ)
          for (KZ = pZ; KZ !== rZ; KZ += yZ, uZ++) CZ = NZ[uZ], qZ[4 * (KZ + gZ * vZ) + 0] = CZ, qZ[4 * (KZ + gZ * vZ) + 1] = CZ, qZ[4 * (KZ + gZ * vZ) + 2] = CZ, qZ[4 * (KZ + gZ * vZ) + 3] = 255;
        return qZ
      },
      _getImageDataGrey16bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = QZ,
          gZ = ZZ.width,
          IZ = ZZ.height;
        let CZ, KZ, vZ = 0;
        const uZ = new Uint8Array(gZ * IZ * 4);
        for (KZ = aZ; KZ !== GZ; KZ += sZ)
          for (CZ = pZ; CZ !== rZ; CZ += yZ, vZ += 2) uZ[4 * (CZ + gZ * KZ) + 0] = NZ[vZ + 0], uZ[4 * (CZ + gZ * KZ) + 1] = NZ[vZ + 0], uZ[4 * (CZ + gZ * KZ) + 2] = NZ[vZ + 0], uZ[4 * (CZ + gZ * KZ) + 3] = NZ[vZ + 1];
        return uZ
      }
    };
    class yZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ZZ, fZ, QZ) {
        const aZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength),
          pZ = sZ(aZ);
        QZ(pZ.width, pZ.height, fZ.generateMipMaps, !1, (() => {
          GZ(fZ, aZ)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);