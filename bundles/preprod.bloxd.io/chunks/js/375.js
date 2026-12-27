export const id = 375;
export const ids = [375];
export const modules = {
  55571: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _HDRTextureLoader: () => gZ
    });
    var aZ = QZ(43968);
    class sZ {
      static ConvertPanoramaToCubemap(ZZ, fZ, QZ, aZ) {
        let sZ, GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ZZ) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ZZ.length != fZ * QZ * 3) {
          if (ZZ.length != fZ * QZ * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          sZ = 4
        } else sZ = 3;
        return {
          front: this.CreateCubemapTexture(aZ, this.FACE_FRONT, ZZ, fZ, QZ, GZ, pZ, sZ),
          back: this.CreateCubemapTexture(aZ, this.FACE_BACK, ZZ, fZ, QZ, GZ, pZ, sZ),
          left: this.CreateCubemapTexture(aZ, this.FACE_LEFT, ZZ, fZ, QZ, GZ, pZ, sZ),
          right: this.CreateCubemapTexture(aZ, this.FACE_RIGHT, ZZ, fZ, QZ, GZ, pZ, sZ),
          up: this.CreateCubemapTexture(aZ, this.FACE_UP, ZZ, fZ, QZ, GZ, pZ, sZ),
          down: this.CreateCubemapTexture(aZ, this.FACE_DOWN, ZZ, fZ, QZ, GZ, pZ, sZ),
          size: aZ,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        const rZ = new ArrayBuffer(ZZ * ZZ * 4 * 3),
          NZ = new Float32Array(rZ),
          gZ = GZ ? Math.max(1, Math.round(aZ / 4 / ZZ)) : 1,
          IZ = 1 / gZ,
          CZ = IZ * IZ,
          KZ = fZ[1].subtract(fZ[0]).scale(IZ / ZZ),
          vZ = fZ[3].subtract(fZ[2]).scale(IZ / ZZ),
          uZ = 1 / ZZ;
        let qZ = 0;
        for (let zZ = 0; zZ < ZZ; zZ++)
          for (let GZ = 0; GZ < gZ; GZ++) {
            let GZ = fZ[0],
              rZ = fZ[2];
            for (let fZ = 0; fZ < ZZ; fZ++)
              for (let IZ = 0; IZ < gZ; IZ++) {
                const gZ = rZ.subtract(GZ).scale(qZ).add(GZ);
                gZ.normalize();
                const IZ = this.CalcProjectionSpherical(gZ, QZ, aZ, sZ, yZ, pZ);
                NZ[zZ * ZZ * 3 + 3 * fZ + 0] += IZ.r * CZ, NZ[zZ * ZZ * 3 + 3 * fZ + 1] += IZ.g * CZ, NZ[zZ * ZZ * 3 + 3 * fZ + 2] += IZ.b * CZ, GZ = GZ.add(KZ), rZ = rZ.add(vZ)
              }
            qZ += uZ * IZ
          }
        return NZ
      }
      static CalcProjectionSpherical(ZZ, fZ, QZ, aZ, sZ, GZ) {
        let pZ = Math.atan2(ZZ.z, ZZ.x);
        const yZ = Math.acos(ZZ.y);
        for (; pZ < -Math.PI;) pZ += 2 * Math.PI;
        for (; pZ > Math.PI;) pZ -= 2 * Math.PI;
        let rZ = pZ / Math.PI;
        const NZ = yZ / Math.PI;
        rZ = .5 * rZ + .5;
        let gZ = Math.round(rZ * QZ);
        gZ < 0 ? gZ = 0 : gZ >= QZ && (gZ = QZ - 1);
        let IZ = Math.round(NZ * aZ);
        IZ < 0 ? IZ = 0 : IZ >= aZ && (IZ = aZ - 1);
        const CZ = GZ ? aZ - IZ - 1 : IZ;
        return {
          r: fZ[CZ * QZ * sZ + gZ * sZ + 0],
          g: fZ[CZ * QZ * sZ + gZ * sZ + 1],
          b: fZ[CZ * QZ * sZ + gZ * sZ + 2]
        }
      }
    }

    function GZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      sZ > 0 ? (sZ = function(ZZ, fZ) {
        return fZ > 1023 ? ZZ * Math.pow(2, 1023) * Math.pow(2, fZ - 1023) : fZ < -1074 ? ZZ * Math.pow(2, -1074) * Math.pow(2, fZ + 1074) : ZZ * Math.pow(2, fZ)
      }(1, sZ - 136), ZZ[GZ + 0] = fZ * sZ, ZZ[GZ + 1] = QZ * sZ, ZZ[GZ + 2] = aZ * sZ) : (ZZ[GZ + 0] = 0, ZZ[GZ + 1] = 0, ZZ[GZ + 2] = 0)
    }

    function pZ(ZZ, fZ) {
      let QZ, aZ = "";
      for (let sZ = fZ; sZ < ZZ.length - fZ && (QZ = String.fromCharCode(ZZ[sZ]), "\n" != QZ); sZ++) aZ += QZ;
      return aZ
    }

    function yZ(ZZ) {
      let fZ = pZ(ZZ, 0);
      if ("#" != fZ[0] || "?" != fZ[1]) throw "Bad HDR Format.";
      let QZ = !1,
        aZ = !1,
        sZ = 0;
      do {
        sZ += fZ.length + 1, fZ = pZ(ZZ, sZ), "FORMAT=32-bit_rle_rgbe" == fZ ? aZ = !0 : 0 == fZ.length && (QZ = !0)
      } while (!QZ);
      if (!aZ) throw "HDR Bad header format, unsupported FORMAT";
      sZ += fZ.length + 1, fZ = pZ(ZZ, sZ);
      const GZ = /^-Y (.*) \+X (.*)$/g.exec(fZ);
      if (!GZ || GZ.length < 3) throw "HDR Bad header format, no size";
      const yZ = parseInt(GZ[2]),
        rZ = parseInt(GZ[1]);
      if (yZ < 8 || yZ > 32767) throw "HDR Bad header format, unsupported size";
      return sZ += fZ.length + 1, {
        height: rZ,
        width: yZ,
        dataPosition: sZ
      }
    }

    function rZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        let QZ = fZ.height;
        const aZ = fZ.width;
        let sZ, pZ, yZ, rZ, gZ, IZ, CZ, KZ, vZ = fZ.dataPosition;
        const uZ = new ArrayBuffer(4 * aZ),
          qZ = new Uint8Array(uZ),
          zZ = new ArrayBuffer(fZ.width * fZ.height * 4 * 3),
          hZ = new Float32Array(zZ);
        for (; QZ > 0;) {
          if (sZ = ZZ[vZ++], pZ = ZZ[vZ++], yZ = ZZ[vZ++], rZ = ZZ[vZ++], 2 != sZ || 2 != pZ || 128 & yZ || fZ.width < 8 || fZ.width > 32767) return NZ(ZZ, fZ);
          if ((yZ << 8 | rZ) != aZ) throw "HDR Bad header format, wrong scan line width";
          for (IZ = 0, KZ = 0; KZ < 4; KZ++)
            for (CZ = (KZ + 1) * aZ; IZ < CZ;)
              if (sZ = ZZ[vZ++], pZ = ZZ[vZ++], sZ > 128) {
                if (gZ = sZ - 128, 0 == gZ || gZ > CZ - IZ) throw "HDR Bad Format, bad scanline data (run)";
                for (; gZ-- > 0;) qZ[IZ++] = pZ
              } else {
                if (gZ = sZ, 0 == gZ || gZ > CZ - IZ) throw "HDR Bad Format, bad scanline data (non-run)";
                if (qZ[IZ++] = pZ, --gZ > 0)
                  for (let fZ = 0; fZ < gZ; fZ++) qZ[IZ++] = ZZ[vZ++]
              } for (KZ = 0; KZ < aZ; KZ++) sZ = qZ[KZ], pZ = qZ[KZ + aZ], yZ = qZ[KZ + 2 * aZ], rZ = qZ[KZ + 3 * aZ], GZ(hZ, sZ, pZ, yZ, rZ, (fZ.height - QZ) * aZ * 3 + 3 * KZ);
          QZ--
        }
        return hZ
      }(ZZ, fZ)
    }

    function NZ(ZZ, fZ) {
      let QZ = fZ.height;
      const aZ = fZ.width;
      let sZ, pZ, yZ, rZ, NZ, gZ = fZ.dataPosition;
      const IZ = new ArrayBuffer(fZ.width * fZ.height * 4 * 3),
        CZ = new Float32Array(IZ);
      for (; QZ > 0;) {
        for (NZ = 0; NZ < fZ.width; NZ++) sZ = ZZ[gZ++], pZ = ZZ[gZ++], yZ = ZZ[gZ++], rZ = ZZ[gZ++], GZ(CZ, sZ, pZ, yZ, rZ, (fZ.height - QZ) * aZ * 3 + 3 * NZ);
        QZ--
      }
      return CZ
    }
    sZ.FACE_LEFT = [new aZ.l(-1, -1, -1), new aZ.l(1, -1, -1), new aZ.l(-1, 1, -1), new aZ.l(1, 1, -1)], sZ.FACE_RIGHT = [new aZ.l(1, -1, 1), new aZ.l(-1, -1, 1), new aZ.l(1, 1, 1), new aZ.l(-1, 1, 1)], sZ.FACE_FRONT = [new aZ.l(1, -1, -1), new aZ.l(1, -1, 1), new aZ.l(1, 1, -1), new aZ.l(1, 1, 1)], sZ.FACE_BACK = [new aZ.l(-1, -1, 1), new aZ.l(-1, -1, -1), new aZ.l(-1, 1, 1), new aZ.l(-1, 1, -1)], sZ.FACE_DOWN = [new aZ.l(1, 1, -1), new aZ.l(1, 1, 1), new aZ.l(-1, 1, -1), new aZ.l(-1, 1, 1)], sZ.FACE_UP = [new aZ.l(-1, -1, -1), new aZ.l(-1, -1, 1), new aZ.l(1, -1, -1), new aZ.l(1, -1, 1)];
    class gZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ZZ, fZ, QZ) {
        const aZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength),
          sZ = yZ(aZ),
          GZ = rZ(aZ, sZ),
          pZ = sZ.width * sZ.height,
          NZ = new Float32Array(4 * pZ);
        for (let yZ = 0; yZ < pZ; yZ += 1) NZ[4 * yZ] = GZ[3 * yZ], NZ[4 * yZ + 1] = GZ[3 * yZ + 1], NZ[4 * yZ + 2] = GZ[3 * yZ + 2], NZ[4 * yZ + 3] = 1;
        QZ(sZ.width, sZ.height, fZ.generateMipMaps, !1, (() => {
          const ZZ = fZ.qJ();
          fZ.type = 1, fZ.format = 5, fZ._gammaSpace = !1, ZZ._uploadDataToTextureDirectly(fZ, NZ)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);