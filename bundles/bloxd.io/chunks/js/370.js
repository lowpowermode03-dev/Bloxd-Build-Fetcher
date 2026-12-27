export const id = 370;
export const ids = [369, 370];
export const modules = {
  55531: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _DDSTextureLoader: () => GZ
    });
    var aZ = QZ(43961),
      sZ = QZ(55518);
    class GZ {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ZZ, fZ, QZ, GZ) {
        const pZ = fZ.qJ();
        let yZ, rZ = !1,
          NZ = 1e3;
        if (Array.isArray(ZZ))
          for (let aZ = 0; aZ < ZZ.length; aZ++) {
            const QZ = ZZ[aZ];
            yZ = sZ.DDSTools.GetDDSInfo(QZ), fZ.width = yZ.width, fZ.height = yZ.height, rZ = (yZ.isRGB || yZ.isLuminance || yZ.mipmapCount > 1) && fZ.generateMipMaps, pZ._unpackFlipY(yZ.isCompressed), sZ.DDSTools.UploadDDSLevels(pZ, fZ, QZ, yZ, rZ, 6, -1, aZ), yZ.isFourCC || 1 !== yZ.mipmapCount ? NZ = yZ.mipmapCount - 1 : pZ.generateMipMapsForCubemap(fZ)
          } else {
            const GZ = ZZ;
            yZ = sZ.DDSTools.GetDDSInfo(GZ), fZ.width = yZ.width, fZ.height = yZ.height, QZ && (yZ.sphericalPolynomial = new aZ.f), rZ = (yZ.isRGB || yZ.isLuminance || yZ.mipmapCount > 1) && fZ.generateMipMaps, pZ._unpackFlipY(yZ.isCompressed), sZ.DDSTools.UploadDDSLevels(pZ, fZ, GZ, yZ, rZ, 6), yZ.isFourCC || 1 !== yZ.mipmapCount ? NZ = yZ.mipmapCount - 1 : pZ.generateMipMapsForCubemap(fZ, !1)
          }
        pZ._setCubeMapTextureParams(fZ, rZ, NZ), fZ.isReady = !0, fZ.onLoadedObservable.notifyObservers(fZ), fZ.onLoadedObservable.clear(), GZ && GZ({
          isDDS: !0,
          width: fZ.width,
          info: yZ,
          data: ZZ,
          texture: fZ
        })
      }
      loadData(ZZ, fZ, QZ) {
        const aZ = sZ.DDSTools.GetDDSInfo(ZZ),
          GZ = (aZ.isRGB || aZ.isLuminance || aZ.mipmapCount > 1) && fZ.generateMipMaps && Math.max(aZ.width, aZ.height) >> aZ.mipmapCount - 1 === 1;
        QZ(aZ.width, aZ.height, GZ, aZ.isFourCC, (() => {
          sZ.DDSTools.UploadDDSLevels(fZ.qJ(), fZ, ZZ, aZ, GZ, 1)
        }))
      }
    }
  },
  55521: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ
    });
    var aZ = QZ(43968),
      sZ = QZ(43990),
      GZ = QZ(43961),
      pZ = QZ(43977),
      yZ = QZ(44058);
    class rZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.name = ZZ, this.worldAxisForNormal = fZ, this.worldAxisForFileX = QZ, this.worldAxisForFileY = aZ
      }
    }
    class NZ {
      static _NearestPow2Floor(ZZ) {
        return ZZ <= 1 ? 1 : 1 << Math.floor(Math.log2(ZZ))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ZZ) {
        if (!ZZ.isCube) return null;
        ZZ.WfZ()?.qJ().flushFramebuffer();
        const fZ = ZZ.getSize().width,
          QZ = ZZ._sphericalPolynomialTargetSize,
          aZ = QZ > 0 ? this._NearestPow2Floor(QZ) : 0,
          sZ = !ZZ.noMipmap && !0 === ZZ._texture?.generateMipMaps,
          GZ = aZ > 0 && aZ < fZ && sZ,
          pZ = GZ ? Math.max(0, Math.round(Math.log2(fZ / aZ))) : 0,
          yZ = GZ ? Math.max(1, Math.floor(fZ / Math.pow(2, pZ))) : fZ,
          rZ = ZZ.readPixels(0, pZ, void 0, !1),
          NZ = ZZ.readPixels(1, pZ, void 0, !1);
        let gZ, IZ;
        ZZ.isRenderTarget ? (gZ = ZZ.readPixels(3, pZ, void 0, !1), IZ = ZZ.readPixels(2, pZ, void 0, !1)) : (gZ = ZZ.readPixels(2, pZ, void 0, !1), IZ = ZZ.readPixels(3, pZ, void 0, !1));
        const CZ = ZZ.readPixels(4, pZ, void 0, !1),
          KZ = ZZ.readPixels(5, pZ, void 0, !1),
          vZ = ZZ.gammaSpace,
          uZ = aZ > 0 && aZ < fZ && !GZ;
        return new Promise((ZZ => {
          Promise.all([NZ, rZ, gZ, IZ, CZ, KZ]).then((QZ => {
            let [sZ, GZ, pZ, rZ, NZ, gZ] = QZ, IZ = yZ;
            if (uZ) {
              const ZZ = 4;
              sZ = this._DownsampleFace(sZ, fZ, aZ, ZZ), GZ = this._DownsampleFace(GZ, fZ, aZ, ZZ), pZ = this._DownsampleFace(pZ, fZ, aZ, ZZ), rZ = this._DownsampleFace(rZ, fZ, aZ, ZZ), NZ = this._DownsampleFace(NZ, fZ, aZ, ZZ), gZ = this._DownsampleFace(gZ, fZ, aZ, ZZ), IZ = aZ
            }
            const CZ = {
              size: IZ,
              right: GZ,
              left: sZ,
              up: pZ,
              down: rZ,
              front: NZ,
              back: gZ,
              format: 5,
              type: sZ instanceof Float32Array ? 1 : 0,
              gammaSpace: vZ
            };
            ZZ(this.ConvertCubeMapToSphericalPolynomial(CZ))
          }))
        }))
      }
      static _AreaElement(ZZ, fZ) {
        return Math.atan2(ZZ * fZ, Math.sqrt(ZZ * ZZ + fZ * fZ + 1))
      }
      static _DownsampleFace(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ instanceof Float32Array ? ZZ : Float32Array.from(ZZ),
          GZ = QZ * QZ * aZ,
          pZ = new Float32Array(GZ),
          yZ = fZ / QZ,
          rZ = 1 / (yZ * yZ);
        for (let gZ = 0; gZ < QZ; gZ++) {
          const ZZ = Math.floor(gZ * yZ),
            GZ = Math.floor((gZ + 1) * yZ);
          for (let NZ = 0; NZ < QZ; NZ++) {
            const IZ = Math.floor(NZ * yZ),
              CZ = Math.floor((NZ + 1) * yZ),
              KZ = (gZ * QZ + NZ) * aZ;
            for (let QZ = 0; QZ < aZ; QZ++) {
              let yZ = 0;
              for (let pZ = ZZ; pZ < GZ; pZ++)
                for (let ZZ = IZ; ZZ < CZ; ZZ++) yZ += sZ[(pZ * fZ + ZZ) * aZ + QZ];
              pZ[KZ + QZ] = yZ * rZ
            }
          }
        }
        if (ZZ instanceof Float32Array) return pZ;
        const NZ = new(0, ZZ.constructor)(GZ);
        for (let gZ = 0; gZ < GZ; gZ++) NZ[gZ] = pZ[gZ] + .5 | 0;
        return NZ
      }
      static ConvertCubeMapToSphericalPolynomial(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const QZ = fZ > 0 ? this._NearestPow2Floor(fZ) : 0;
        if (QZ > 0 && ZZ.size > QZ) {
          const fZ = 5 === ZZ.format ? 4 : 3,
            aZ = ["right", "left", "up", "down", "front", "back"],
            sZ = {};
          for (const GZ of aZ) sZ[GZ] = this._DownsampleFace(ZZ[GZ], ZZ.size, QZ, fZ);
          ZZ = {
            ...ZZ,
            ...sZ,
            size: QZ
          }
        }
        const aZ = new GZ.d;
        let rZ = 0;
        const NZ = 2 / ZZ.size,
          gZ = NZ,
          IZ = .5 * NZ,
          CZ = IZ - 1;
        for (let GZ = 0; GZ < 6; GZ++) {
          const fZ = this._FileFaces[GZ],
            QZ = ZZ[fZ.name];
          let KZ = CZ;
          const vZ = 5 === ZZ.format ? 4 : 3;
          for (let GZ = 0; GZ < ZZ.size; GZ++) {
            let uZ = CZ;
            for (let gZ = 0; gZ < ZZ.size; gZ++) {
              const CZ = fZ.worldAxisForFileX.scale(uZ).add(fZ.worldAxisForFileY.scale(KZ)).add(fZ.worldAxisForNormal);
              CZ.normalize();
              const qZ = this._AreaElement(uZ - IZ, KZ - IZ) - this._AreaElement(uZ - IZ, KZ + IZ) - this._AreaElement(uZ + IZ, KZ - IZ) + this._AreaElement(uZ + IZ, KZ + IZ);
              let zZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 0],
                hZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 1],
                oZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 2];
              isNaN(zZ) && (zZ = 0), isNaN(hZ) && (hZ = 0), isNaN(oZ) && (oZ = 0), 0 === ZZ.type && (zZ /= 255, hZ /= 255, oZ /= 255), ZZ.gammaSpace && (zZ = Math.pow((0, sZ.e)(zZ), pZ.f), hZ = Math.pow((0, sZ.e)(hZ), pZ.f), oZ = Math.pow((0, sZ.e)(oZ), pZ.f));
              const nZ = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ZZ = Math.max(zZ, hZ, oZ);
                if (ZZ > nZ) {
                  const fZ = nZ / ZZ;
                  zZ *= fZ, hZ *= fZ, oZ *= fZ
                }
              } else zZ = (0, sZ.e)(zZ, 0, nZ), hZ = (0, sZ.e)(hZ, 0, nZ), oZ = (0, sZ.e)(oZ, 0, nZ);
              const JZ = new yZ.c(zZ, hZ, oZ);
              aZ.addLight(CZ, JZ, qZ), rZ += qZ, uZ += NZ
            }
            KZ += gZ
          }
        }
        const KZ = 6 * (4 * Math.PI) / 6 / rZ;
        return aZ.scaleInPlace(KZ), aZ.convertIncidentRadianceToIrradiance(), aZ.convertIrradianceToLambertianRadiance(), GZ.f.FromHarmonics(aZ)
      }
    }
    NZ._FileFaces = [new rZ("right", new aZ.l(1, 0, 0), new aZ.l(0, 0, -1), new aZ.l(0, -1, 0)), new rZ("left", new aZ.l(-1, 0, 0), new aZ.l(0, 0, 1), new aZ.l(0, -1, 0)), new rZ("up", new aZ.l(0, 1, 0), new aZ.l(1, 0, 0), new aZ.l(0, 0, 1)), new rZ("down", new aZ.l(0, -1, 0), new aZ.l(1, 0, 0), new aZ.l(0, 0, -1)), new rZ("front", new aZ.l(0, 0, 1), new aZ.l(1, 0, 0), new aZ.l(0, -1, 0)), new rZ("back", new aZ.l(0, 0, -1), new aZ.l(-1, 0, 0), new aZ.l(0, -1, 0))], NZ.MAX_HDRI_VALUE = 4096, NZ.PRESERVE_CLAMPED_COLORS = !1
  },
  55518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      DDSTools: () => vZ
    });
    var aZ = QZ(43990),
      sZ = QZ(43838),
      GZ = QZ(55521),
      pZ = QZ(44092);
    const yZ = 131072,
      rZ = 131072;

    function NZ(ZZ) {
      return ZZ.charCodeAt(0) + (ZZ.charCodeAt(1) << 8) + (ZZ.charCodeAt(2) << 16) + (ZZ.charCodeAt(3) << 24)
    }
    const gZ = NZ("DXT1"),
      IZ = NZ("DXT3"),
      CZ = NZ("DXT5"),
      KZ = NZ("DX10");
    class vZ {
      static GetDDSInfo(ZZ) {
        const fZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 31),
          QZ = new Int32Array(ZZ.buffer, ZZ.byteOffset, 35);
        let aZ = 1;
        fZ[2] & yZ && (aZ = Math.max(1, fZ[7]));
        const sZ = fZ[21],
          GZ = sZ === KZ ? QZ[32] : 0;
        let pZ = 0;
        switch (sZ) {
          case 113:
            pZ = 2;
            break;
          case 116:
            pZ = 1;
            break;
          case KZ:
            if (10 === GZ) {
              pZ = 2;
              break
            }
            if (2 === GZ) {
              pZ = 1;
              break
            }
        }
        return {
          width: fZ[4],
          height: fZ[3],
          mipmapCount: aZ,
          isFourCC: 4 === (4 & fZ[20]),
          isRGB: 64 === (64 & fZ[20]),
          isLuminance: (fZ[20] & rZ) === rZ,
          isCube: 512 === (512 & fZ[28]),
          isCompressed: sZ === gZ || sZ === IZ || sZ === CZ,
          dxgiFormat: GZ,
          textureType: pZ
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const yZ = new Float32Array(aZ),
          rZ = new Uint16Array(sZ, QZ);
        let NZ = 0;
        for (let gZ = 0; gZ < fZ; gZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = 4 * (fZ + gZ * ZZ);
            yZ[NZ] = (0, pZ.d)(rZ[QZ]), yZ[NZ + 1] = (0, pZ.d)(rZ[QZ + 1]), yZ[NZ + 2] = (0, pZ.d)(rZ[QZ + 2]), vZ.StoreLODInAlphaChannel ? yZ[NZ + 3] = GZ : yZ[NZ + 3] = (0, pZ.d)(rZ[QZ + 3]), NZ += 4
          }
        return yZ
      }
      static _GetHalfFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (vZ.StoreLODInAlphaChannel) {
          const yZ = new Uint16Array(aZ),
            rZ = new Uint16Array(sZ, QZ);
          let NZ = 0;
          for (let QZ = 0; QZ < fZ; QZ++)
            for (let fZ = 0; fZ < ZZ; fZ++) {
              const aZ = 4 * (fZ + QZ * ZZ);
              yZ[NZ] = rZ[aZ], yZ[NZ + 1] = rZ[aZ + 1], yZ[NZ + 2] = rZ[aZ + 2], yZ[NZ + 3] = (0, pZ.f)(GZ), NZ += 4
            }
          return yZ
        }
        return new Uint16Array(sZ, QZ, aZ)
      }
      static _GetFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (vZ.StoreLODInAlphaChannel) {
          const pZ = new Float32Array(aZ),
            yZ = new Float32Array(sZ, QZ);
          let rZ = 0;
          for (let QZ = 0; QZ < fZ; QZ++)
            for (let fZ = 0; fZ < ZZ; fZ++) {
              const aZ = 4 * (fZ + QZ * ZZ);
              pZ[rZ] = yZ[aZ], pZ[rZ + 1] = yZ[aZ + 1], pZ[rZ + 2] = yZ[aZ + 2], pZ[rZ + 3] = GZ, rZ += 4
            }
          return pZ
        }
        return new Float32Array(sZ, QZ, aZ)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const yZ = new Uint16Array(aZ),
          rZ = new Float32Array(sZ, QZ);
        let NZ = 0;
        for (let gZ = 0; gZ < fZ; gZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) yZ[NZ] = (0, pZ.f)(rZ[NZ]), yZ[NZ + 1] = (0, pZ.f)(rZ[NZ + 1]), yZ[NZ + 2] = (0, pZ.f)(rZ[NZ + 2]), vZ.StoreLODInAlphaChannel ? yZ[NZ + 3] = (0, pZ.f)(GZ) : yZ[NZ + 3] = (0, pZ.f)(rZ[NZ + 3]), NZ += 4;
        return yZ
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ZZ, fZ, QZ, sZ, GZ, pZ) {
        const yZ = new Uint8Array(sZ),
          rZ = new Float32Array(GZ, QZ);
        let NZ = 0;
        for (let gZ = 0; gZ < fZ; gZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = 4 * (fZ + gZ * ZZ);
            yZ[NZ] = 255 * (0, aZ.e)(rZ[QZ]), yZ[NZ + 1] = 255 * (0, aZ.e)(rZ[QZ + 1]), yZ[NZ + 2] = 255 * (0, aZ.e)(rZ[QZ + 2]), vZ.StoreLODInAlphaChannel ? yZ[NZ + 3] = pZ : yZ[NZ + 3] = 255 * (0, aZ.e)(rZ[QZ + 3]), NZ += 4
          }
        return yZ
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ZZ, fZ, QZ, sZ, GZ, yZ) {
        const rZ = new Uint8Array(sZ),
          NZ = new Uint16Array(GZ, QZ);
        let gZ = 0;
        for (let IZ = 0; IZ < fZ; IZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = 4 * (fZ + IZ * ZZ);
            rZ[gZ] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ])), rZ[gZ + 1] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 1])), rZ[gZ + 2] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 2])), vZ.StoreLODInAlphaChannel ? rZ[gZ + 3] = yZ : rZ[gZ + 3] = 255 * (0, aZ.e)((0, pZ.d)(NZ[QZ + 3])), gZ += 4
          }
        return rZ
      }
      static _GetRGBAArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        const NZ = new Uint8Array(aZ),
          gZ = new Uint8Array(sZ, QZ);
        let IZ = 0;
        for (let CZ = 0; CZ < fZ; CZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = 4 * (fZ + CZ * ZZ);
            NZ[IZ] = gZ[QZ + GZ], NZ[IZ + 1] = gZ[QZ + pZ], NZ[IZ + 2] = gZ[QZ + yZ], NZ[IZ + 3] = gZ[QZ + rZ], IZ += 4
          }
        return NZ
      }
      static _ExtractLongWordOrder(ZZ) {
        return 0 === ZZ || 255 === ZZ || -16777216 === ZZ ? 0 : 1 + vZ._ExtractLongWordOrder(ZZ >> 8)
      }
      static _GetRGBArrayBuffer(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        const rZ = new Uint8Array(aZ),
          NZ = new Uint8Array(sZ, QZ);
        let gZ = 0;
        for (let IZ = 0; IZ < fZ; IZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = 3 * (fZ + IZ * ZZ);
            rZ[gZ] = NZ[QZ + GZ], rZ[gZ + 1] = NZ[QZ + pZ], rZ[gZ + 2] = NZ[QZ + yZ], gZ += 3
          }
        return rZ
      }
      static _GetLuminanceArrayBuffer(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = new Uint8Array(aZ),
          pZ = new Uint8Array(sZ, QZ);
        let yZ = 0;
        for (let rZ = 0; rZ < fZ; rZ++)
          for (let fZ = 0; fZ < ZZ; fZ++) {
            const QZ = fZ + rZ * ZZ;
            GZ[yZ] = pZ[QZ], yZ++
          }
        return GZ
      }
      static UploadDDSLevels(ZZ, fZ, QZ, aZ, pZ, rZ) {
        let NZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          uZ = arguments.length > 7 ? arguments[7] : void 0,
          qZ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zZ = null;
        aZ.sphericalPolynomial && (zZ = []);
        const hZ = !!ZZ.getCaps().s3tc;
        fZ.generateMipMaps = pZ;
        const oZ = new Int32Array(QZ.buffer, QZ.byteOffset, 31);
        let nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ = 0,
          eZ = 0,
          MZ = 1;
        if (542327876 !== oZ[0]) return void sZ.b.Error("Invalid magic number in DDS header");
        if (!aZ.isFourCC && !aZ.isRGB && !aZ.isLuminance) return void sZ.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (aZ.isCompressed && !hZ) return void sZ.b.Error("Compressed textures are not supported on this platform.");
        let XZ = oZ[22];
        bZ = oZ[1] + 4;
        let dZ = !1;
        if (aZ.isFourCC) switch (nZ = oZ[21], nZ) {
          case gZ:
            MZ = 8, eZ = 33777;
            break;
          case IZ:
            MZ = 16, eZ = 33778;
            break;
          case CZ:
            MZ = 16, eZ = 33779;
            break;
          case 113:
            dZ = !0, XZ = 64;
            break;
          case 116:
            dZ = !0, XZ = 128;
            break;
          case KZ: {
            bZ += 20;
            let ZZ = !1;
            switch (aZ.dxgiFormat) {
              case 10:
                dZ = !0, XZ = 64, ZZ = !0;
                break;
              case 2:
                dZ = !0, XZ = 128, ZZ = !0;
                break;
              case 88:
                aZ.isRGB = !0, aZ.isFourCC = !1, XZ = 32, ZZ = !0
            }
            if (ZZ) break
          }
          default:
            return void sZ.b.Error(["Unsupported FourCC code:", (EZ = nZ, String.fromCharCode(255 & EZ, EZ >> 8 & 255, EZ >> 16 & 255, EZ >> 24 & 255))])
        }
        var EZ;
        const tZ = vZ._ExtractLongWordOrder(oZ[23]),
          iZ = vZ._ExtractLongWordOrder(oZ[24]),
          HZ = vZ._ExtractLongWordOrder(oZ[25]),
          PZ = vZ._ExtractLongWordOrder(oZ[26]);
        dZ && (eZ = ZZ._getRGBABufferInternalSizedFormat(aZ.textureType)), WZ = 1, oZ[2] & yZ && !1 !== pZ && (WZ = Math.max(1, oZ[7]));
        const UZ = uZ || 0,
          kZ = ZZ.getCaps();
        for (let sZ = UZ; sZ < rZ; sZ++) {
          for (JZ = oZ[4], cZ = oZ[3], SZ = 0; SZ < WZ; ++SZ) {
            if (-1 === NZ || NZ === SZ) {
              const GZ = -1 === NZ ? SZ : 0;
              if (!aZ.isCompressed && aZ.isFourCC) {
                fZ.format = 5, LZ = JZ * cZ * 4;
                let aZ = null;
                if (ZZ._badOS || ZZ._badDesktopOS || !kZ.textureHalfFloat && !kZ.textureFloat) 128 === XZ ? (aZ = vZ._GetFloatAsUIntRGBAArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ), zZ && 0 == GZ && zZ.push(vZ._GetFloatRGBAArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ))) : 64 === XZ && (aZ = vZ._GetHalfFloatAsUIntRGBAArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ), zZ && 0 == GZ && zZ.push(vZ._GetHalfFloatAsFloatRGBAArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ))), fZ.type = 0;
                else {
                  const ZZ = kZ.textureFloat && (qZ && kZ.textureFloatLinearFiltering || !qZ),
                    sZ = kZ.textureHalfFloat && (qZ && kZ.textureHalfFloatLinearFiltering || !qZ),
                    pZ = (128 === XZ || 64 === XZ && !sZ) && ZZ ? 1 : (64 === XZ || 128 === XZ && !ZZ) && sZ ? 2 : 0;
                  let yZ, rZ = null;
                  if (128 === XZ) switch (pZ) {
                    case 1:
                      yZ = vZ._GetFloatRGBAArrayBuffer, rZ = null;
                      break;
                    case 2:
                      yZ = vZ._GetFloatAsHalfFloatRGBAArrayBuffer, rZ = vZ._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      yZ = vZ._GetFloatAsUIntRGBAArrayBuffer, rZ = vZ._GetFloatRGBAArrayBuffer
                  } else switch (pZ) {
                    case 1:
                      yZ = vZ._GetHalfFloatAsFloatRGBAArrayBuffer, rZ = null;
                      break;
                    case 2:
                      yZ = vZ._GetHalfFloatRGBAArrayBuffer, rZ = vZ._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      yZ = vZ._GetHalfFloatAsUIntRGBAArrayBuffer, rZ = vZ._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  fZ.type = pZ, aZ = yZ(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ), zZ && 0 == GZ && zZ.push(rZ ? rZ(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, GZ) : aZ)
                }
                aZ && ZZ._uploadDataToTextureDirectly(fZ, aZ, sZ, GZ)
              } else if (aZ.isRGB) fZ.type = 0, 24 === XZ ? (fZ.format = 4, LZ = JZ * cZ * 3, AZ = vZ._GetRGBArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, tZ, iZ, HZ), ZZ._uploadDataToTextureDirectly(fZ, AZ, sZ, GZ)) : (fZ.format = 5, LZ = JZ * cZ * 4, AZ = vZ._GetRGBAArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer, tZ, iZ, HZ, PZ), ZZ._uploadDataToTextureDirectly(fZ, AZ, sZ, GZ));
              else if (aZ.isLuminance) {
                const aZ = ZZ._getUnpackAlignement(),
                  pZ = JZ;
                LZ = Math.floor((JZ + aZ - 1) / aZ) * aZ * (cZ - 1) + pZ, AZ = vZ._GetLuminanceArrayBuffer(JZ, cZ, QZ.byteOffset + bZ, LZ, QZ.buffer), fZ.format = 1, fZ.type = 0, ZZ._uploadDataToTextureDirectly(fZ, AZ, sZ, GZ)
              } else LZ = Math.max(4, JZ) / 4 * Math.max(4, cZ) / 4 * MZ, AZ = new Uint8Array(QZ.buffer, QZ.byteOffset + bZ, LZ), fZ.type = 0, ZZ._uploadCompressedDataToTextureDirectly(fZ, eZ, JZ, cZ, AZ, sZ, GZ)
            }
            bZ += XZ ? JZ * cZ * (XZ / 8) : LZ, JZ *= .5, cZ *= .5, JZ = Math.max(1, JZ), cZ = Math.max(1, cZ)
          }
          if (void 0 !== uZ) break
        }
        zZ && zZ.length > 0 ? aZ.sphericalPolynomial = GZ.e.ConvertCubeMapToSphericalPolynomial({
          size: oZ[4],
          right: zZ[0],
          left: zZ[1],
          up: zZ[2],
          down: zZ[3],
          front: zZ[4],
          back: zZ[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : aZ.sphericalPolynomial = void 0
      }
    }
    vZ.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);