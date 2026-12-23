export const id = 368;
export const ids = [367, 368];
export const modules = {
  54850: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _DDSTextureLoader: () => lV
    });
    var kV = FV(43460),
      iV = FV(54834);
    class lV {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(VV, GV, FV, lV) {
        const fV = GV.JR();
        let KV, yV = !1,
          IV = 1e3;
        if (Array.isArray(VV))
          for (let kV = 0; kV < VV.length; kV++) {
            const FV = VV[kV];
            KV = iV.DDSTools.GetDDSInfo(FV), GV.width = KV.width, GV.height = KV.height, yV = (KV.isRGB || KV.isLuminance || KV.mipmapCount > 1) && GV.generateMipMaps, fV._unpackFlipY(KV.isCompressed), iV.DDSTools.UploadDDSLevels(fV, GV, FV, KV, yV, 6, -1, kV), KV.isFourCC || 1 !== KV.mipmapCount ? IV = KV.mipmapCount - 1 : fV.generateMipMapsForCubemap(GV)
          } else {
            const lV = VV;
            KV = iV.DDSTools.GetDDSInfo(lV), GV.width = KV.width, GV.height = KV.height, FV && (KV.sphericalPolynomial = new kV.h), yV = (KV.isRGB || KV.isLuminance || KV.mipmapCount > 1) && GV.generateMipMaps, fV._unpackFlipY(KV.isCompressed), iV.DDSTools.UploadDDSLevels(fV, GV, lV, KV, yV, 6), KV.isFourCC || 1 !== KV.mipmapCount ? IV = KV.mipmapCount - 1 : fV.generateMipMapsForCubemap(GV, !1)
          }
        fV._setCubeMapTextureParams(GV, yV, IV), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), lV && lV({
          isDDS: !0,
          width: GV.width,
          info: KV,
          data: VV,
          texture: GV
        })
      }
      loadData(VV, GV, FV) {
        const kV = iV.DDSTools.GetDDSInfo(VV),
          lV = (kV.isRGB || kV.isLuminance || kV.mipmapCount > 1) && GV.generateMipMaps && Math.max(kV.width, kV.height) >> kV.mipmapCount - 1 === 1;
        FV(kV.width, kV.height, lV, kV.isFourCC, (() => {
          iV.DDSTools.UploadDDSLevels(GV.JR(), GV, VV, kV, lV, 1)
        }))
      }
    }
  },
  54840: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(43467),
      iV = FV(43487),
      lV = FV(43460),
      fV = FV(43473),
      KV = FV(43550);
    class yV {
      constructor(VV, GV, FV, kV) {
        this.name = VV, this.worldAxisForNormal = GV, this.worldAxisForFileX = FV, this.worldAxisForFileY = kV
      }
    }
    class IV {
      static _NearestPow2Floor(VV) {
        return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(VV) {
        if (!VV.isCube) return null;
        VV.IFV()?.JR().flushFramebuffer();
        const GV = VV.getSize().width,
          FV = VV._sphericalPolynomialTargetSize,
          kV = FV > 0 ? this._NearestPow2Floor(FV) : 0,
          iV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
          lV = kV > 0 && kV < GV && iV,
          fV = lV ? Math.max(0, Math.round(Math.log2(GV / kV))) : 0,
          KV = lV ? Math.max(1, Math.floor(GV / Math.pow(2, fV))) : GV,
          yV = VV.readPixels(0, fV, void 0, !1),
          IV = VV.readPixels(1, fV, void 0, !1);
        let dV, XV;
        VV.isRenderTarget ? (dV = VV.readPixels(3, fV, void 0, !1), XV = VV.readPixels(2, fV, void 0, !1)) : (dV = VV.readPixels(2, fV, void 0, !1), XV = VV.readPixels(3, fV, void 0, !1));
        const MV = VV.readPixels(4, fV, void 0, !1),
          LV = VV.readPixels(5, fV, void 0, !1),
          jV = VV.gammaSpace,
          RV = kV > 0 && kV < GV && !lV;
        return new Promise((VV => {
          Promise.all([IV, yV, dV, XV, MV, LV]).then((FV => {
            let [iV, lV, fV, yV, IV, dV] = FV, XV = KV;
            if (RV) {
              const VV = 4;
              iV = this._DownsampleFace(iV, GV, kV, VV), lV = this._DownsampleFace(lV, GV, kV, VV), fV = this._DownsampleFace(fV, GV, kV, VV), yV = this._DownsampleFace(yV, GV, kV, VV), IV = this._DownsampleFace(IV, GV, kV, VV), dV = this._DownsampleFace(dV, GV, kV, VV), XV = kV
            }
            const MV = {
              size: XV,
              right: lV,
              left: iV,
              up: fV,
              down: yV,
              front: IV,
              back: dV,
              format: 5,
              type: iV instanceof Float32Array ? 1 : 0,
              gammaSpace: jV
            };
            VV(this.ConvertCubeMapToSphericalPolynomial(MV))
          }))
        }))
      }
      static _AreaElement(VV, GV) {
        return Math.atan2(VV * GV, Math.sqrt(VV * VV + GV * GV + 1))
      }
      static _DownsampleFace(VV, GV, FV, kV) {
        const iV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
          lV = FV * FV * kV,
          fV = new Float32Array(lV),
          KV = GV / FV,
          yV = 1 / (KV * KV);
        for (let dV = 0; dV < FV; dV++) {
          const VV = Math.floor(dV * KV),
            lV = Math.floor((dV + 1) * KV);
          for (let IV = 0; IV < FV; IV++) {
            const XV = Math.floor(IV * KV),
              MV = Math.floor((IV + 1) * KV),
              LV = (dV * FV + IV) * kV;
            for (let FV = 0; FV < kV; FV++) {
              let KV = 0;
              for (let fV = VV; fV < lV; fV++)
                for (let VV = XV; VV < MV; VV++) KV += iV[(fV * GV + VV) * kV + FV];
              fV[LV + FV] = KV * yV
            }
          }
        }
        if (VV instanceof Float32Array) return fV;
        const IV = new(0, VV.constructor)(lV);
        for (let dV = 0; dV < lV; dV++) IV[dV] = fV[dV] + .5 | 0;
        return IV
      }
      static ConvertCubeMapToSphericalPolynomial(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FV = GV > 0 ? this._NearestPow2Floor(GV) : 0;
        if (FV > 0 && VV.size > FV) {
          const GV = 5 === VV.format ? 4 : 3,
            kV = ["right", "left", "up", "down", "front", "back"],
            iV = {};
          for (const lV of kV) iV[lV] = this._DownsampleFace(VV[lV], VV.size, FV, GV);
          VV = {
            ...VV,
            ...iV,
            size: FV
          }
        }
        const kV = new lV.e;
        let yV = 0;
        const IV = 2 / VV.size,
          dV = IV,
          XV = .5 * IV,
          MV = XV - 1;
        for (let lV = 0; lV < 6; lV++) {
          const GV = this._FileFaces[lV],
            FV = VV[GV.name];
          let LV = MV;
          const jV = 5 === VV.format ? 4 : 3;
          for (let lV = 0; lV < VV.size; lV++) {
            let RV = MV;
            for (let dV = 0; dV < VV.size; dV++) {
              const MV = GV.worldAxisForFileX.scale(RV).add(GV.worldAxisForFileY.scale(LV)).add(GV.worldAxisForNormal);
              MV.normalize();
              const eV = this._AreaElement(RV - XV, LV - XV) - this._AreaElement(RV - XV, LV + XV) - this._AreaElement(RV + XV, LV - XV) + this._AreaElement(RV + XV, LV + XV);
              let gV = FV[lV * VV.size * jV + dV * jV + 0],
                YV = FV[lV * VV.size * jV + dV * jV + 1],
                wV = FV[lV * VV.size * jV + dV * jV + 2];
              isNaN(gV) && (gV = 0), isNaN(YV) && (YV = 0), isNaN(wV) && (wV = 0), 0 === VV.type && (gV /= 255, YV /= 255, wV /= 255), VV.gammaSpace && (gV = Math.pow((0, iV.d)(gV), fV.g), YV = Math.pow((0, iV.d)(YV), fV.g), wV = Math.pow((0, iV.d)(wV), fV.g));
              const oV = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const VV = Math.max(gV, YV, wV);
                if (VV > oV) {
                  const GV = oV / VV;
                  gV *= GV, YV *= GV, wV *= GV
                }
              } else gV = (0, iV.d)(gV, 0, oV), YV = (0, iV.d)(YV, 0, oV), wV = (0, iV.d)(wV, 0, oV);
              const OV = new KV.c(gV, YV, wV);
              kV.addLight(MV, OV, eV), yV += eV, RV += IV
            }
            LV += dV
          }
        }
        const LV = 6 * (4 * Math.PI) / 6 / yV;
        return kV.scaleInPlace(LV), kV.convertIncidentRadianceToIrradiance(), kV.convertIrradianceToLambertianRadiance(), lV.h.FromHarmonics(kV)
      }
    }
    IV._FileFaces = [new yV("right", new kV.q(1, 0, 0), new kV.q(0, 0, -1), new kV.q(0, -1, 0)), new yV("left", new kV.q(-1, 0, 0), new kV.q(0, 0, 1), new kV.q(0, -1, 0)), new yV("up", new kV.q(0, 1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, 1)), new yV("down", new kV.q(0, -1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, -1)), new yV("front", new kV.q(0, 0, 1), new kV.q(1, 0, 0), new kV.q(0, -1, 0)), new yV("back", new kV.q(0, 0, -1), new kV.q(-1, 0, 0), new kV.q(0, -1, 0))], IV.MAX_HDRI_VALUE = 4096, IV.PRESERVE_CLAMPED_COLORS = !1
  },
  54834: (VV, GV, FV) => {
    FV.d(GV, {
      DDSTools: () => jV
    });
    var kV = FV(43487),
      iV = FV(43335),
      lV = FV(54840),
      fV = FV(43581);
    const KV = 131072,
      yV = 131072;

    function IV(VV) {
      return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
    }
    const dV = IV("DXT1"),
      XV = IV("DXT3"),
      MV = IV("DXT5"),
      LV = IV("DX10");
    class jV {
      static GetDDSInfo(VV) {
        const GV = new Int32Array(VV.buffer, VV.byteOffset, 31),
          FV = new Int32Array(VV.buffer, VV.byteOffset, 35);
        let kV = 1;
        GV[2] & KV && (kV = Math.max(1, GV[7]));
        const iV = GV[21],
          lV = iV === LV ? FV[32] : 0;
        let fV = 0;
        switch (iV) {
          case 113:
            fV = 2;
            break;
          case 116:
            fV = 1;
            break;
          case LV:
            if (10 === lV) {
              fV = 2;
              break
            }
            if (2 === lV) {
              fV = 1;
              break
            }
        }
        return {
          width: GV[4],
          height: GV[3],
          mipmapCount: kV,
          isFourCC: 4 === (4 & GV[20]),
          isRGB: 64 === (64 & GV[20]),
          isLuminance: (GV[20] & yV) === yV,
          isCube: 512 === (512 & GV[28]),
          isCompressed: iV === dV || iV === XV || iV === MV,
          dxgiFormat: lV,
          textureType: fV
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(VV, GV, FV, kV, iV, lV) {
        const KV = new Float32Array(kV),
          yV = new Uint16Array(iV, FV);
        let IV = 0;
        for (let dV = 0; dV < GV; dV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = 4 * (GV + dV * VV);
            KV[IV] = (0, fV.d)(yV[FV]), KV[IV + 1] = (0, fV.d)(yV[FV + 1]), KV[IV + 2] = (0, fV.d)(yV[FV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = lV : KV[IV + 3] = (0, fV.d)(yV[FV + 3]), IV += 4
          }
        return KV
      }
      static _GetHalfFloatRGBAArrayBuffer(VV, GV, FV, kV, iV, lV) {
        if (jV.StoreLODInAlphaChannel) {
          const KV = new Uint16Array(kV),
            yV = new Uint16Array(iV, FV);
          let IV = 0;
          for (let FV = 0; FV < GV; FV++)
            for (let GV = 0; GV < VV; GV++) {
              const kV = 4 * (GV + FV * VV);
              KV[IV] = yV[kV], KV[IV + 1] = yV[kV + 1], KV[IV + 2] = yV[kV + 2], KV[IV + 3] = (0, fV.j)(lV), IV += 4
            }
          return KV
        }
        return new Uint16Array(iV, FV, kV)
      }
      static _GetFloatRGBAArrayBuffer(VV, GV, FV, kV, iV, lV) {
        if (jV.StoreLODInAlphaChannel) {
          const fV = new Float32Array(kV),
            KV = new Float32Array(iV, FV);
          let yV = 0;
          for (let FV = 0; FV < GV; FV++)
            for (let GV = 0; GV < VV; GV++) {
              const kV = 4 * (GV + FV * VV);
              fV[yV] = KV[kV], fV[yV + 1] = KV[kV + 1], fV[yV + 2] = KV[kV + 2], fV[yV + 3] = lV, yV += 4
            }
          return fV
        }
        return new Float32Array(iV, FV, kV)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(VV, GV, FV, kV, iV, lV) {
        const KV = new Uint16Array(kV),
          yV = new Float32Array(iV, FV);
        let IV = 0;
        for (let dV = 0; dV < GV; dV++)
          for (let GV = 0; GV < VV; GV++) KV[IV] = (0, fV.j)(yV[IV]), KV[IV + 1] = (0, fV.j)(yV[IV + 1]), KV[IV + 2] = (0, fV.j)(yV[IV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = (0, fV.j)(lV) : KV[IV + 3] = (0, fV.j)(yV[IV + 3]), IV += 4;
        return KV
      }
      static _GetFloatAsUIntRGBAArrayBuffer(VV, GV, FV, iV, lV, fV) {
        const KV = new Uint8Array(iV),
          yV = new Float32Array(lV, FV);
        let IV = 0;
        for (let dV = 0; dV < GV; dV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = 4 * (GV + dV * VV);
            KV[IV] = 255 * (0, kV.d)(yV[FV]), KV[IV + 1] = 255 * (0, kV.d)(yV[FV + 1]), KV[IV + 2] = 255 * (0, kV.d)(yV[FV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = fV : KV[IV + 3] = 255 * (0, kV.d)(yV[FV + 3]), IV += 4
          }
        return KV
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(VV, GV, FV, iV, lV, KV) {
        const yV = new Uint8Array(iV),
          IV = new Uint16Array(lV, FV);
        let dV = 0;
        for (let XV = 0; XV < GV; XV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = 4 * (GV + XV * VV);
            yV[dV] = 255 * (0, kV.d)((0, fV.d)(IV[FV])), yV[dV + 1] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 1])), yV[dV + 2] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 2])), jV.StoreLODInAlphaChannel ? yV[dV + 3] = KV : yV[dV + 3] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 3])), dV += 4
          }
        return yV
      }
      static _GetRGBAArrayBuffer(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        const IV = new Uint8Array(kV),
          dV = new Uint8Array(iV, FV);
        let XV = 0;
        for (let MV = 0; MV < GV; MV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = 4 * (GV + MV * VV);
            IV[XV] = dV[FV + lV], IV[XV + 1] = dV[FV + fV], IV[XV + 2] = dV[FV + KV], IV[XV + 3] = dV[FV + yV], XV += 4
          }
        return IV
      }
      static _ExtractLongWordOrder(VV) {
        return 0 === VV || 255 === VV || -16777216 === VV ? 0 : 1 + jV._ExtractLongWordOrder(VV >> 8)
      }
      static _GetRGBArrayBuffer(VV, GV, FV, kV, iV, lV, fV, KV) {
        const yV = new Uint8Array(kV),
          IV = new Uint8Array(iV, FV);
        let dV = 0;
        for (let XV = 0; XV < GV; XV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = 3 * (GV + XV * VV);
            yV[dV] = IV[FV + lV], yV[dV + 1] = IV[FV + fV], yV[dV + 2] = IV[FV + KV], dV += 3
          }
        return yV
      }
      static _GetLuminanceArrayBuffer(VV, GV, FV, kV, iV) {
        const lV = new Uint8Array(kV),
          fV = new Uint8Array(iV, FV);
        let KV = 0;
        for (let yV = 0; yV < GV; yV++)
          for (let GV = 0; GV < VV; GV++) {
            const FV = GV + yV * VV;
            lV[KV] = fV[FV], KV++
          }
        return lV
      }
      static UploadDDSLevels(VV, GV, FV, kV, fV, yV) {
        let IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          RV = arguments.length > 7 ? arguments[7] : void 0,
          eV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          gV = null;
        kV.sphericalPolynomial && (gV = []);
        const YV = !!VV.getCaps().s3tc;
        GV.generateMipMaps = fV;
        const wV = new Int32Array(FV.buffer, FV.byteOffset, 31);
        let oV, OV, tV, qV, AV, TV, cV, pV = 0,
          aV = 0,
          BV = 1;
        if (542327876 !== wV[0]) return void iV.e.Error("Invalid magic number in DDS header");
        if (!kV.isFourCC && !kV.isRGB && !kV.isLuminance) return void iV.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (kV.isCompressed && !YV) return void iV.e.Error("Compressed textures are not supported on this platform.");
        let mV = wV[22];
        qV = wV[1] + 4;
        let DV = !1;
        if (kV.isFourCC) switch (oV = wV[21], oV) {
          case dV:
            BV = 8, aV = 33777;
            break;
          case XV:
            BV = 16, aV = 33778;
            break;
          case MV:
            BV = 16, aV = 33779;
            break;
          case 113:
            DV = !0, mV = 64;
            break;
          case 116:
            DV = !0, mV = 128;
            break;
          case LV: {
            qV += 20;
            let VV = !1;
            switch (kV.dxgiFormat) {
              case 10:
                DV = !0, mV = 64, VV = !0;
                break;
              case 2:
                DV = !0, mV = 128, VV = !0;
                break;
              case 88:
                kV.isRGB = !0, kV.isFourCC = !1, mV = 32, VV = !0
            }
            if (VV) break
          }
          default:
            return void iV.e.Error(["Unsupported FourCC code:", (CV = oV, String.fromCharCode(255 & CV, CV >> 8 & 255, CV >> 16 & 255, CV >> 24 & 255))])
        }
        var CV;
        const UV = jV._ExtractLongWordOrder(wV[23]),
          JV = jV._ExtractLongWordOrder(wV[24]),
          EV = jV._ExtractLongWordOrder(wV[25]),
          uV = jV._ExtractLongWordOrder(wV[26]);
        DV && (aV = VV._getRGBABufferInternalSizedFormat(kV.textureType)), TV = 1, wV[2] & KV && !1 !== fV && (TV = Math.max(1, wV[7]));
        const rV = RV || 0,
          ZV = VV.getCaps();
        for (let iV = rV; iV < yV; iV++) {
          for (OV = wV[4], tV = wV[3], cV = 0; cV < TV; ++cV) {
            if (-1 === IV || IV === cV) {
              const lV = -1 === IV ? cV : 0;
              if (!kV.isCompressed && kV.isFourCC) {
                GV.format = 5, pV = OV * tV * 4;
                let kV = null;
                if (VV._badOS || VV._badDesktopOS || !ZV.textureHalfFloat && !ZV.textureFloat) 128 === mV ? (kV = jV._GetFloatAsUIntRGBAArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV), gV && 0 == lV && gV.push(jV._GetFloatRGBAArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV))) : 64 === mV && (kV = jV._GetHalfFloatAsUIntRGBAArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV), gV && 0 == lV && gV.push(jV._GetHalfFloatAsFloatRGBAArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV))), GV.type = 0;
                else {
                  const VV = ZV.textureFloat && (eV && ZV.textureFloatLinearFiltering || !eV),
                    iV = ZV.textureHalfFloat && (eV && ZV.textureHalfFloatLinearFiltering || !eV),
                    fV = (128 === mV || 64 === mV && !iV) && VV ? 1 : (64 === mV || 128 === mV && !VV) && iV ? 2 : 0;
                  let KV, yV = null;
                  if (128 === mV) switch (fV) {
                    case 1:
                      KV = jV._GetFloatRGBAArrayBuffer, yV = null;
                      break;
                    case 2:
                      KV = jV._GetFloatAsHalfFloatRGBAArrayBuffer, yV = jV._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KV = jV._GetFloatAsUIntRGBAArrayBuffer, yV = jV._GetFloatRGBAArrayBuffer
                  } else switch (fV) {
                    case 1:
                      KV = jV._GetHalfFloatAsFloatRGBAArrayBuffer, yV = null;
                      break;
                    case 2:
                      KV = jV._GetHalfFloatRGBAArrayBuffer, yV = jV._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KV = jV._GetHalfFloatAsUIntRGBAArrayBuffer, yV = jV._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  GV.type = fV, kV = KV(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV), gV && 0 == lV && gV.push(yV ? yV(OV, tV, FV.byteOffset + qV, pV, FV.buffer, lV) : kV)
                }
                kV && VV._uploadDataToTextureDirectly(GV, kV, iV, lV)
              } else if (kV.isRGB) GV.type = 0, 24 === mV ? (GV.format = 4, pV = OV * tV * 3, AV = jV._GetRGBArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, UV, JV, EV), VV._uploadDataToTextureDirectly(GV, AV, iV, lV)) : (GV.format = 5, pV = OV * tV * 4, AV = jV._GetRGBAArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer, UV, JV, EV, uV), VV._uploadDataToTextureDirectly(GV, AV, iV, lV));
              else if (kV.isLuminance) {
                const kV = VV._getUnpackAlignement(),
                  fV = OV;
                pV = Math.floor((OV + kV - 1) / kV) * kV * (tV - 1) + fV, AV = jV._GetLuminanceArrayBuffer(OV, tV, FV.byteOffset + qV, pV, FV.buffer), GV.format = 1, GV.type = 0, VV._uploadDataToTextureDirectly(GV, AV, iV, lV)
              } else pV = Math.max(4, OV) / 4 * Math.max(4, tV) / 4 * BV, AV = new Uint8Array(FV.buffer, FV.byteOffset + qV, pV), GV.type = 0, VV._uploadCompressedDataToTextureDirectly(GV, aV, OV, tV, AV, iV, lV)
            }
            qV += mV ? OV * tV * (mV / 8) : pV, OV *= .5, tV *= .5, OV = Math.max(1, OV), tV = Math.max(1, tV)
          }
          if (void 0 !== RV) break
        }
        gV && gV.length > 0 ? kV.sphericalPolynomial = lV.b.ConvertCubeMapToSphericalPolynomial({
          size: wV[4],
          right: gV[0],
          left: gV[1],
          up: gV[2],
          down: gV[3],
          front: gV[4],
          back: gV[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : kV.sphericalPolynomial = void 0
      }
    }
    jV.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);