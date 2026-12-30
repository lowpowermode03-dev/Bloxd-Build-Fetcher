export const id = 374;
export const ids = [373, 374];
export const modules = {
  55722: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _DDSTextureLoader: () => AK
    });
    var pK = iK(43886),
      aK = iK(55704);
    class AK {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(KK, wK, iK, AK) {
        const XK = wK.RY();
        let VK, rK = !1,
          QK = 1e3;
        if (Array.isArray(KK))
          for (let pK = 0; pK < KK.length; pK++) {
            const iK = KK[pK];
            VK = aK.DDSTools.GetDDSInfo(iK), wK.width = VK.width, wK.height = VK.height, rK = (VK.isRGB || VK.isLuminance || VK.mipmapCount > 1) && wK.generateMipMaps, XK._unpackFlipY(VK.isCompressed), aK.DDSTools.UploadDDSLevels(XK, wK, iK, VK, rK, 6, -1, pK), VK.isFourCC || 1 !== VK.mipmapCount ? QK = VK.mipmapCount - 1 : XK.generateMipMapsForCubemap(wK)
          } else {
            const AK = KK;
            VK = aK.DDSTools.GetDDSInfo(AK), wK.width = VK.width, wK.height = VK.height, iK && (VK.sphericalPolynomial = new pK.c), rK = (VK.isRGB || VK.isLuminance || VK.mipmapCount > 1) && wK.generateMipMaps, XK._unpackFlipY(VK.isCompressed), aK.DDSTools.UploadDDSLevels(XK, wK, AK, VK, rK, 6), VK.isFourCC || 1 !== VK.mipmapCount ? QK = VK.mipmapCount - 1 : XK.generateMipMapsForCubemap(wK, !1)
          }
        XK._setCubeMapTextureParams(wK, rK, QK), wK.isReady = !0, wK.onLoadedObservable.notifyObservers(wK), wK.onLoadedObservable.clear(), AK && AK({
          isDDS: !0,
          width: wK.width,
          info: VK,
          data: KK,
          texture: wK
        })
      }
      loadData(KK, wK, iK) {
        const pK = aK.DDSTools.GetDDSInfo(KK),
          AK = (pK.isRGB || pK.isLuminance || pK.mipmapCount > 1) && wK.generateMipMaps && Math.max(pK.width, pK.height) >> pK.mipmapCount - 1 === 1;
        iK(pK.width, pK.height, AK, pK.isFourCC, (() => {
          aK.DDSTools.UploadDDSLevels(wK.RY(), wK, KK, pK, AK, 1)
        }))
      }
    }
  },
  55708: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK
    });
    var pK = iK(43891),
      aK = iK(43912),
      AK = iK(43886),
      XK = iK(43897),
      VK = iK(43974);
    class rK {
      constructor(KK, wK, iK, pK) {
        this.name = KK, this.worldAxisForNormal = wK, this.worldAxisForFileX = iK, this.worldAxisForFileY = pK
      }
    }
    class QK {
      static _NearestPow2Floor(KK) {
        return KK <= 1 ? 1 : 1 << Math.floor(Math.log2(KK))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(KK) {
        if (!KK.isCube) return null;
        KK.wiK()?.RY().flushFramebuffer();
        const wK = KK.getSize().width,
          iK = KK._sphericalPolynomialTargetSize,
          pK = iK > 0 ? this._NearestPow2Floor(iK) : 0,
          aK = !KK.noMipmap && !0 === KK._texture?.generateMipMaps,
          AK = pK > 0 && pK < wK && aK,
          XK = AK ? Math.max(0, Math.round(Math.log2(wK / pK))) : 0,
          VK = AK ? Math.max(1, Math.floor(wK / Math.pow(2, XK))) : wK,
          rK = KK.readPixels(0, XK, void 0, !1),
          QK = KK.readPixels(1, XK, void 0, !1);
        let WK, UK;
        KK.isRenderTarget ? (WK = KK.readPixels(3, XK, void 0, !1), UK = KK.readPixels(2, XK, void 0, !1)) : (WK = KK.readPixels(2, XK, void 0, !1), UK = KK.readPixels(3, XK, void 0, !1));
        const vK = KK.readPixels(4, XK, void 0, !1),
          sK = KK.readPixels(5, XK, void 0, !1),
          jK = KK.gammaSpace,
          tK = pK > 0 && pK < wK && !AK;
        return new Promise((KK => {
          Promise.all([QK, rK, WK, UK, vK, sK]).then((iK => {
            let [aK, AK, XK, rK, QK, WK] = iK, UK = VK;
            if (tK) {
              const KK = 4;
              aK = this._DownsampleFace(aK, wK, pK, KK), AK = this._DownsampleFace(AK, wK, pK, KK), XK = this._DownsampleFace(XK, wK, pK, KK), rK = this._DownsampleFace(rK, wK, pK, KK), QK = this._DownsampleFace(QK, wK, pK, KK), WK = this._DownsampleFace(WK, wK, pK, KK), UK = pK
            }
            const vK = {
              size: UK,
              right: AK,
              left: aK,
              up: XK,
              down: rK,
              front: QK,
              back: WK,
              format: 5,
              type: aK instanceof Float32Array ? 1 : 0,
              gammaSpace: jK
            };
            KK(this.ConvertCubeMapToSphericalPolynomial(vK))
          }))
        }))
      }
      static _AreaElement(KK, wK) {
        return Math.atan2(KK * wK, Math.sqrt(KK * KK + wK * wK + 1))
      }
      static _DownsampleFace(KK, wK, iK, pK) {
        const aK = KK instanceof Float32Array ? KK : Float32Array.from(KK),
          AK = iK * iK * pK,
          XK = new Float32Array(AK),
          VK = wK / iK,
          rK = 1 / (VK * VK);
        for (let WK = 0; WK < iK; WK++) {
          const KK = Math.floor(WK * VK),
            AK = Math.floor((WK + 1) * VK);
          for (let QK = 0; QK < iK; QK++) {
            const UK = Math.floor(QK * VK),
              vK = Math.floor((QK + 1) * VK),
              sK = (WK * iK + QK) * pK;
            for (let iK = 0; iK < pK; iK++) {
              let VK = 0;
              for (let XK = KK; XK < AK; XK++)
                for (let KK = UK; KK < vK; KK++) VK += aK[(XK * wK + KK) * pK + iK];
              XK[sK + iK] = VK * rK
            }
          }
        }
        if (KK instanceof Float32Array) return XK;
        const QK = new(0, KK.constructor)(AK);
        for (let WK = 0; WK < AK; WK++) QK[WK] = XK[WK] + .5 | 0;
        return QK
      }
      static ConvertCubeMapToSphericalPolynomial(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iK = wK > 0 ? this._NearestPow2Floor(wK) : 0;
        if (iK > 0 && KK.size > iK) {
          const wK = 5 === KK.format ? 4 : 3,
            pK = ["right", "left", "up", "down", "front", "back"],
            aK = {};
          for (const AK of pK) aK[AK] = this._DownsampleFace(KK[AK], KK.size, iK, wK);
          KK = {
            ...KK,
            ...aK,
            size: iK
          }
        }
        const pK = new AK.b;
        let rK = 0;
        const QK = 2 / KK.size,
          WK = QK,
          UK = .5 * QK,
          vK = UK - 1;
        for (let AK = 0; AK < 6; AK++) {
          const wK = this._FileFaces[AK],
            iK = KK[wK.name];
          let sK = vK;
          const jK = 5 === KK.format ? 4 : 3;
          for (let AK = 0; AK < KK.size; AK++) {
            let tK = vK;
            for (let WK = 0; WK < KK.size; WK++) {
              const vK = wK.worldAxisForFileX.scale(tK).add(wK.worldAxisForFileY.scale(sK)).add(wK.worldAxisForNormal);
              vK.normalize();
              const RK = this._AreaElement(tK - UK, sK - UK) - this._AreaElement(tK - UK, sK + UK) - this._AreaElement(tK + UK, sK - UK) + this._AreaElement(tK + UK, sK + UK);
              let cK = iK[AK * KK.size * jK + WK * jK + 0],
                PK = iK[AK * KK.size * jK + WK * jK + 1],
                uK = iK[AK * KK.size * jK + WK * jK + 2];
              isNaN(cK) && (cK = 0), isNaN(PK) && (PK = 0), isNaN(uK) && (uK = 0), 0 === KK.type && (cK /= 255, PK /= 255, uK /= 255), KK.gammaSpace && (cK = Math.pow((0, aK.c)(cK), XK.g), PK = Math.pow((0, aK.c)(PK), XK.g), uK = Math.pow((0, aK.c)(uK), XK.g));
              const YK = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const KK = Math.max(cK, PK, uK);
                if (KK > YK) {
                  const wK = YK / KK;
                  cK *= wK, PK *= wK, uK *= wK
                }
              } else cK = (0, aK.c)(cK, 0, YK), PK = (0, aK.c)(PK, 0, YK), uK = (0, aK.c)(uK, 0, YK);
              const qK = new VK.e(cK, PK, uK);
              pK.addLight(vK, qK, RK), rK += RK, tK += QK
            }
            sK += WK
          }
        }
        const sK = 6 * (4 * Math.PI) / 6 / rK;
        return pK.scaleInPlace(sK), pK.convertIncidentRadianceToIrradiance(), pK.convertIrradianceToLambertianRadiance(), AK.c.FromHarmonics(pK)
      }
    }
    QK._FileFaces = [new rK("right", new pK.o(1, 0, 0), new pK.o(0, 0, -1), new pK.o(0, -1, 0)), new rK("left", new pK.o(-1, 0, 0), new pK.o(0, 0, 1), new pK.o(0, -1, 0)), new rK("up", new pK.o(0, 1, 0), new pK.o(1, 0, 0), new pK.o(0, 0, 1)), new rK("down", new pK.o(0, -1, 0), new pK.o(1, 0, 0), new pK.o(0, 0, -1)), new rK("front", new pK.o(0, 0, 1), new pK.o(1, 0, 0), new pK.o(0, -1, 0)), new rK("back", new pK.o(0, 0, -1), new pK.o(-1, 0, 0), new pK.o(0, -1, 0))], QK.MAX_HDRI_VALUE = 4096, QK.PRESERVE_CLAMPED_COLORS = !1
  },
  55704: (KK, wK, iK) => {
    iK.d(wK, {
      DDSTools: () => jK
    });
    var pK = iK(43912),
      aK = iK(43770),
      AK = iK(55708),
      XK = iK(44002);
    const VK = 131072,
      rK = 131072;

    function QK(KK) {
      return KK.charCodeAt(0) + (KK.charCodeAt(1) << 8) + (KK.charCodeAt(2) << 16) + (KK.charCodeAt(3) << 24)
    }
    const WK = QK("DXT1"),
      UK = QK("DXT3"),
      vK = QK("DXT5"),
      sK = QK("DX10");
    class jK {
      static GetDDSInfo(KK) {
        const wK = new Int32Array(KK.buffer, KK.byteOffset, 31),
          iK = new Int32Array(KK.buffer, KK.byteOffset, 35);
        let pK = 1;
        wK[2] & VK && (pK = Math.max(1, wK[7]));
        const aK = wK[21],
          AK = aK === sK ? iK[32] : 0;
        let XK = 0;
        switch (aK) {
          case 113:
            XK = 2;
            break;
          case 116:
            XK = 1;
            break;
          case sK:
            if (10 === AK) {
              XK = 2;
              break
            }
            if (2 === AK) {
              XK = 1;
              break
            }
        }
        return {
          width: wK[4],
          height: wK[3],
          mipmapCount: pK,
          isFourCC: 4 === (4 & wK[20]),
          isRGB: 64 === (64 & wK[20]),
          isLuminance: (wK[20] & rK) === rK,
          isCube: 512 === (512 & wK[28]),
          isCompressed: aK === WK || aK === UK || aK === vK,
          dxgiFormat: AK,
          textureType: XK
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(KK, wK, iK, pK, aK, AK) {
        const VK = new Float32Array(pK),
          rK = new Uint16Array(aK, iK);
        let QK = 0;
        for (let WK = 0; WK < wK; WK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = 4 * (wK + WK * KK);
            VK[QK] = (0, XK.c)(rK[iK]), VK[QK + 1] = (0, XK.c)(rK[iK + 1]), VK[QK + 2] = (0, XK.c)(rK[iK + 2]), jK.StoreLODInAlphaChannel ? VK[QK + 3] = AK : VK[QK + 3] = (0, XK.c)(rK[iK + 3]), QK += 4
          }
        return VK
      }
      static _GetHalfFloatRGBAArrayBuffer(KK, wK, iK, pK, aK, AK) {
        if (jK.StoreLODInAlphaChannel) {
          const VK = new Uint16Array(pK),
            rK = new Uint16Array(aK, iK);
          let QK = 0;
          for (let iK = 0; iK < wK; iK++)
            for (let wK = 0; wK < KK; wK++) {
              const pK = 4 * (wK + iK * KK);
              VK[QK] = rK[pK], VK[QK + 1] = rK[pK + 1], VK[QK + 2] = rK[pK + 2], VK[QK + 3] = (0, XK.i)(AK), QK += 4
            }
          return VK
        }
        return new Uint16Array(aK, iK, pK)
      }
      static _GetFloatRGBAArrayBuffer(KK, wK, iK, pK, aK, AK) {
        if (jK.StoreLODInAlphaChannel) {
          const XK = new Float32Array(pK),
            VK = new Float32Array(aK, iK);
          let rK = 0;
          for (let iK = 0; iK < wK; iK++)
            for (let wK = 0; wK < KK; wK++) {
              const pK = 4 * (wK + iK * KK);
              XK[rK] = VK[pK], XK[rK + 1] = VK[pK + 1], XK[rK + 2] = VK[pK + 2], XK[rK + 3] = AK, rK += 4
            }
          return XK
        }
        return new Float32Array(aK, iK, pK)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(KK, wK, iK, pK, aK, AK) {
        const VK = new Uint16Array(pK),
          rK = new Float32Array(aK, iK);
        let QK = 0;
        for (let WK = 0; WK < wK; WK++)
          for (let wK = 0; wK < KK; wK++) VK[QK] = (0, XK.i)(rK[QK]), VK[QK + 1] = (0, XK.i)(rK[QK + 1]), VK[QK + 2] = (0, XK.i)(rK[QK + 2]), jK.StoreLODInAlphaChannel ? VK[QK + 3] = (0, XK.i)(AK) : VK[QK + 3] = (0, XK.i)(rK[QK + 3]), QK += 4;
        return VK
      }
      static _GetFloatAsUIntRGBAArrayBuffer(KK, wK, iK, aK, AK, XK) {
        const VK = new Uint8Array(aK),
          rK = new Float32Array(AK, iK);
        let QK = 0;
        for (let WK = 0; WK < wK; WK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = 4 * (wK + WK * KK);
            VK[QK] = 255 * (0, pK.c)(rK[iK]), VK[QK + 1] = 255 * (0, pK.c)(rK[iK + 1]), VK[QK + 2] = 255 * (0, pK.c)(rK[iK + 2]), jK.StoreLODInAlphaChannel ? VK[QK + 3] = XK : VK[QK + 3] = 255 * (0, pK.c)(rK[iK + 3]), QK += 4
          }
        return VK
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(KK, wK, iK, aK, AK, VK) {
        const rK = new Uint8Array(aK),
          QK = new Uint16Array(AK, iK);
        let WK = 0;
        for (let UK = 0; UK < wK; UK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = 4 * (wK + UK * KK);
            rK[WK] = 255 * (0, pK.c)((0, XK.c)(QK[iK])), rK[WK + 1] = 255 * (0, pK.c)((0, XK.c)(QK[iK + 1])), rK[WK + 2] = 255 * (0, pK.c)((0, XK.c)(QK[iK + 2])), jK.StoreLODInAlphaChannel ? rK[WK + 3] = VK : rK[WK + 3] = 255 * (0, pK.c)((0, XK.c)(QK[iK + 3])), WK += 4
          }
        return rK
      }
      static _GetRGBAArrayBuffer(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        const QK = new Uint8Array(pK),
          WK = new Uint8Array(aK, iK);
        let UK = 0;
        for (let vK = 0; vK < wK; vK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = 4 * (wK + vK * KK);
            QK[UK] = WK[iK + AK], QK[UK + 1] = WK[iK + XK], QK[UK + 2] = WK[iK + VK], QK[UK + 3] = WK[iK + rK], UK += 4
          }
        return QK
      }
      static _ExtractLongWordOrder(KK) {
        return 0 === KK || 255 === KK || -16777216 === KK ? 0 : 1 + jK._ExtractLongWordOrder(KK >> 8)
      }
      static _GetRGBArrayBuffer(KK, wK, iK, pK, aK, AK, XK, VK) {
        const rK = new Uint8Array(pK),
          QK = new Uint8Array(aK, iK);
        let WK = 0;
        for (let UK = 0; UK < wK; UK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = 3 * (wK + UK * KK);
            rK[WK] = QK[iK + AK], rK[WK + 1] = QK[iK + XK], rK[WK + 2] = QK[iK + VK], WK += 3
          }
        return rK
      }
      static _GetLuminanceArrayBuffer(KK, wK, iK, pK, aK) {
        const AK = new Uint8Array(pK),
          XK = new Uint8Array(aK, iK);
        let VK = 0;
        for (let rK = 0; rK < wK; rK++)
          for (let wK = 0; wK < KK; wK++) {
            const iK = wK + rK * KK;
            AK[VK] = XK[iK], VK++
          }
        return AK
      }
      static UploadDDSLevels(KK, wK, iK, pK, XK, rK) {
        let QK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          tK = arguments.length > 7 ? arguments[7] : void 0,
          RK = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          cK = null;
        pK.sphericalPolynomial && (cK = []);
        const PK = !!KK.getCaps().s3tc;
        wK.generateMipMaps = XK;
        const uK = new Int32Array(iK.buffer, iK.byteOffset, 31);
        let YK, qK, gK, IK, LK, HK, hK, NK = 0,
          bK = 0,
          CK = 1;
        if (542327876 !== uK[0]) return void aK.d.Error("Invalid magic number in DDS header");
        if (!pK.isFourCC && !pK.isRGB && !pK.isLuminance) return void aK.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (pK.isCompressed && !PK) return void aK.d.Error("Compressed textures are not supported on this platform.");
        let DK = uK[22];
        IK = uK[1] + 4;
        let JK = !1;
        if (pK.isFourCC) switch (YK = uK[21], YK) {
          case WK:
            CK = 8, bK = 33777;
            break;
          case UK:
            CK = 16, bK = 33778;
            break;
          case vK:
            CK = 16, bK = 33779;
            break;
          case 113:
            JK = !0, DK = 64;
            break;
          case 116:
            JK = !0, DK = 128;
            break;
          case sK: {
            IK += 20;
            let KK = !1;
            switch (pK.dxgiFormat) {
              case 10:
                JK = !0, DK = 64, KK = !0;
                break;
              case 2:
                JK = !0, DK = 128, KK = !0;
                break;
              case 88:
                pK.isRGB = !0, pK.isFourCC = !1, DK = 32, KK = !0
            }
            if (KK) break
          }
          default:
            return void aK.d.Error(["Unsupported FourCC code:", (MK = YK, String.fromCharCode(255 & MK, MK >> 8 & 255, MK >> 16 & 255, MK >> 24 & 255))])
        }
        var MK;
        const OK = jK._ExtractLongWordOrder(uK[23]),
          dK = jK._ExtractLongWordOrder(uK[24]),
          fK = jK._ExtractLongWordOrder(uK[25]),
          eK = jK._ExtractLongWordOrder(uK[26]);
        JK && (bK = KK._getRGBABufferInternalSizedFormat(pK.textureType)), HK = 1, uK[2] & VK && !1 !== XK && (HK = Math.max(1, uK[7]));
        const oK = tK || 0,
          FK = KK.getCaps();
        for (let aK = oK; aK < rK; aK++) {
          for (qK = uK[4], gK = uK[3], hK = 0; hK < HK; ++hK) {
            if (-1 === QK || QK === hK) {
              const AK = -1 === QK ? hK : 0;
              if (!pK.isCompressed && pK.isFourCC) {
                wK.format = 5, NK = qK * gK * 4;
                let pK = null;
                if (KK._badOS || KK._badDesktopOS || !FK.textureHalfFloat && !FK.textureFloat) 128 === DK ? (pK = jK._GetFloatAsUIntRGBAArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK), cK && 0 == AK && cK.push(jK._GetFloatRGBAArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK))) : 64 === DK && (pK = jK._GetHalfFloatAsUIntRGBAArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK), cK && 0 == AK && cK.push(jK._GetHalfFloatAsFloatRGBAArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK))), wK.type = 0;
                else {
                  const KK = FK.textureFloat && (RK && FK.textureFloatLinearFiltering || !RK),
                    aK = FK.textureHalfFloat && (RK && FK.textureHalfFloatLinearFiltering || !RK),
                    XK = (128 === DK || 64 === DK && !aK) && KK ? 1 : (64 === DK || 128 === DK && !KK) && aK ? 2 : 0;
                  let VK, rK = null;
                  if (128 === DK) switch (XK) {
                    case 1:
                      VK = jK._GetFloatRGBAArrayBuffer, rK = null;
                      break;
                    case 2:
                      VK = jK._GetFloatAsHalfFloatRGBAArrayBuffer, rK = jK._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      VK = jK._GetFloatAsUIntRGBAArrayBuffer, rK = jK._GetFloatRGBAArrayBuffer
                  } else switch (XK) {
                    case 1:
                      VK = jK._GetHalfFloatAsFloatRGBAArrayBuffer, rK = null;
                      break;
                    case 2:
                      VK = jK._GetHalfFloatRGBAArrayBuffer, rK = jK._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      VK = jK._GetHalfFloatAsUIntRGBAArrayBuffer, rK = jK._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  wK.type = XK, pK = VK(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK), cK && 0 == AK && cK.push(rK ? rK(qK, gK, iK.byteOffset + IK, NK, iK.buffer, AK) : pK)
                }
                pK && KK._uploadDataToTextureDirectly(wK, pK, aK, AK)
              } else if (pK.isRGB) wK.type = 0, 24 === DK ? (wK.format = 4, NK = qK * gK * 3, LK = jK._GetRGBArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, OK, dK, fK), KK._uploadDataToTextureDirectly(wK, LK, aK, AK)) : (wK.format = 5, NK = qK * gK * 4, LK = jK._GetRGBAArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer, OK, dK, fK, eK), KK._uploadDataToTextureDirectly(wK, LK, aK, AK));
              else if (pK.isLuminance) {
                const pK = KK._getUnpackAlignement(),
                  XK = qK;
                NK = Math.floor((qK + pK - 1) / pK) * pK * (gK - 1) + XK, LK = jK._GetLuminanceArrayBuffer(qK, gK, iK.byteOffset + IK, NK, iK.buffer), wK.format = 1, wK.type = 0, KK._uploadDataToTextureDirectly(wK, LK, aK, AK)
              } else NK = Math.max(4, qK) / 4 * Math.max(4, gK) / 4 * CK, LK = new Uint8Array(iK.buffer, iK.byteOffset + IK, NK), wK.type = 0, KK._uploadCompressedDataToTextureDirectly(wK, bK, qK, gK, LK, aK, AK)
            }
            IK += DK ? qK * gK * (DK / 8) : NK, qK *= .5, gK *= .5, qK = Math.max(1, qK), gK = Math.max(1, gK)
          }
          if (void 0 !== tK) break
        }
        cK && cK.length > 0 ? pK.sphericalPolynomial = AK.b.ConvertCubeMapToSphericalPolynomial({
          size: uK[4],
          right: cK[0],
          left: cK[1],
          up: cK[2],
          down: cK[3],
          front: cK[4],
          back: cK[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : pK.sphericalPolynomial = void 0
      }
    }
    jK.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);