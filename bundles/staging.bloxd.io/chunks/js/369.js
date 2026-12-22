export const id = 369;
export const ids = [368, 369];
export const modules = {
  55117: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _DDSTextureLoader: () => aI
    });
    var AI = eI(43433),
      XI = eI(55092);
    class aI {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(II, LI, eI, aI) {
        const KI = LI.RJ();
        let SI, fI = !1,
          GI = 1e3;
        if (Array.isArray(II))
          for (let AI = 0; AI < II.length; AI++) {
            const eI = II[AI];
            SI = XI.DDSTools.GetDDSInfo(eI), LI.width = SI.width, LI.height = SI.height, fI = (SI.isRGB || SI.isLuminance || SI.mipmapCount > 1) && LI.generateMipMaps, KI._unpackFlipY(SI.isCompressed), XI.DDSTools.UploadDDSLevels(KI, LI, eI, SI, fI, 6, -1, AI), SI.isFourCC || 1 !== SI.mipmapCount ? GI = SI.mipmapCount - 1 : KI.generateMipMapsForCubemap(LI)
          } else {
            const aI = II;
            SI = XI.DDSTools.GetDDSInfo(aI), LI.width = SI.width, LI.height = SI.height, eI && (SI.sphericalPolynomial = new AI.e), fI = (SI.isRGB || SI.isLuminance || SI.mipmapCount > 1) && LI.generateMipMaps, KI._unpackFlipY(SI.isCompressed), XI.DDSTools.UploadDDSLevels(KI, LI, aI, SI, fI, 6), SI.isFourCC || 1 !== SI.mipmapCount ? GI = SI.mipmapCount - 1 : KI.generateMipMapsForCubemap(LI, !1)
          }
        KI._setCubeMapTextureParams(LI, fI, GI), LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), aI && aI({
          isDDS: !0,
          width: LI.width,
          info: SI,
          data: II,
          texture: LI
        })
      }
      loadData(II, LI, eI) {
        const AI = XI.DDSTools.GetDDSInfo(II),
          aI = (AI.isRGB || AI.isLuminance || AI.mipmapCount > 1) && LI.generateMipMaps && Math.max(AI.width, AI.height) >> AI.mipmapCount - 1 === 1;
        eI(AI.width, AI.height, aI, AI.isFourCC, (() => {
          XI.DDSTools.UploadDDSLevels(LI.RJ(), LI, II, AI, aI, 1)
        }))
      }
    }
  },
  55100: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI
    });
    var AI = eI(43439),
      XI = eI(43450),
      aI = eI(43433),
      KI = eI(43445),
      SI = eI(43498);
    class fI {
      constructor(II, LI, eI, AI) {
        this.name = II, this.worldAxisForNormal = LI, this.worldAxisForFileX = eI, this.worldAxisForFileY = AI
      }
    }
    class GI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.LeI()?.RJ().flushFramebuffer();
        const LI = II.getSize().width,
          eI = II._sphericalPolynomialTargetSize,
          AI = eI > 0 ? this._NearestPow2Floor(eI) : 0,
          XI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          aI = AI > 0 && AI < LI && XI,
          KI = aI ? Math.max(0, Math.round(Math.log2(LI / AI))) : 0,
          SI = aI ? Math.max(1, Math.floor(LI / Math.pow(2, KI))) : LI,
          fI = II.readPixels(0, KI, void 0, !1),
          GI = II.readPixels(1, KI, void 0, !1);
        let uI, yI;
        II.isRenderTarget ? (uI = II.readPixels(3, KI, void 0, !1), yI = II.readPixels(2, KI, void 0, !1)) : (uI = II.readPixels(2, KI, void 0, !1), yI = II.readPixels(3, KI, void 0, !1));
        const TI = II.readPixels(4, KI, void 0, !1),
          HI = II.readPixels(5, KI, void 0, !1),
          vI = II.gammaSpace,
          cI = AI > 0 && AI < LI && !aI;
        return new Promise((II => {
          Promise.all([GI, fI, uI, yI, TI, HI]).then((eI => {
            let [XI, aI, KI, fI, GI, uI] = eI, yI = SI;
            if (cI) {
              const II = 4;
              XI = this._DownsampleFace(XI, LI, AI, II), aI = this._DownsampleFace(aI, LI, AI, II), KI = this._DownsampleFace(KI, LI, AI, II), fI = this._DownsampleFace(fI, LI, AI, II), GI = this._DownsampleFace(GI, LI, AI, II), uI = this._DownsampleFace(uI, LI, AI, II), yI = AI
            }
            const TI = {
              size: yI,
              right: aI,
              left: XI,
              up: KI,
              down: fI,
              front: GI,
              back: uI,
              format: 5,
              type: XI instanceof Float32Array ? 1 : 0,
              gammaSpace: vI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(TI))
          }))
        }))
      }
      static _AreaElement(II, LI) {
        return Math.atan2(II * LI, Math.sqrt(II * II + LI * LI + 1))
      }
      static _DownsampleFace(II, LI, eI, AI) {
        const XI = II instanceof Float32Array ? II : Float32Array.from(II),
          aI = eI * eI * AI,
          KI = new Float32Array(aI),
          SI = LI / eI,
          fI = 1 / (SI * SI);
        for (let uI = 0; uI < eI; uI++) {
          const II = Math.floor(uI * SI),
            aI = Math.floor((uI + 1) * SI);
          for (let GI = 0; GI < eI; GI++) {
            const yI = Math.floor(GI * SI),
              TI = Math.floor((GI + 1) * SI),
              HI = (uI * eI + GI) * AI;
            for (let eI = 0; eI < AI; eI++) {
              let SI = 0;
              for (let KI = II; KI < aI; KI++)
                for (let II = yI; II < TI; II++) SI += XI[(KI * LI + II) * AI + eI];
              KI[HI + eI] = SI * fI
            }
          }
        }
        if (II instanceof Float32Array) return KI;
        const GI = new(0, II.constructor)(aI);
        for (let uI = 0; uI < aI; uI++) GI[uI] = KI[uI] + .5 | 0;
        return GI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eI = LI > 0 ? this._NearestPow2Floor(LI) : 0;
        if (eI > 0 && II.size > eI) {
          const LI = 5 === II.format ? 4 : 3,
            AI = ["right", "left", "up", "down", "front", "back"],
            XI = {};
          for (const aI of AI) XI[aI] = this._DownsampleFace(II[aI], II.size, eI, LI);
          II = {
            ...II,
            ...XI,
            size: eI
          }
        }
        const AI = new aI.c;
        let fI = 0;
        const GI = 2 / II.size,
          uI = GI,
          yI = .5 * GI,
          TI = yI - 1;
        for (let aI = 0; aI < 6; aI++) {
          const LI = this._FileFaces[aI],
            eI = II[LI.name];
          let HI = TI;
          const vI = 5 === II.format ? 4 : 3;
          for (let aI = 0; aI < II.size; aI++) {
            let cI = TI;
            for (let uI = 0; uI < II.size; uI++) {
              const TI = LI.worldAxisForFileX.scale(cI).add(LI.worldAxisForFileY.scale(HI)).add(LI.worldAxisForNormal);
              TI.normalize();
              const JI = this._AreaElement(cI - yI, HI - yI) - this._AreaElement(cI - yI, HI + yI) - this._AreaElement(cI + yI, HI - yI) + this._AreaElement(cI + yI, HI + yI);
              let BI = eI[aI * II.size * vI + uI * vI + 0],
                hI = eI[aI * II.size * vI + uI * vI + 1],
                pI = eI[aI * II.size * vI + uI * vI + 2];
              isNaN(BI) && (BI = 0), isNaN(hI) && (hI = 0), isNaN(pI) && (pI = 0), 0 === II.type && (BI /= 255, hI /= 255, pI /= 255), II.gammaSpace && (BI = Math.pow((0, XI.e)(BI), KI.h), hI = Math.pow((0, XI.e)(hI), KI.h), pI = Math.pow((0, XI.e)(pI), KI.h));
              const zI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(BI, hI, pI);
                if (II > zI) {
                  const LI = zI / II;
                  BI *= LI, hI *= LI, pI *= LI
                }
              } else BI = (0, XI.e)(BI, 0, zI), hI = (0, XI.e)(hI, 0, zI), pI = (0, XI.e)(pI, 0, zI);
              const dI = new SI.b(BI, hI, pI);
              AI.addLight(TI, dI, JI), fI += JI, cI += GI
            }
            HI += uI
          }
        }
        const HI = 6 * (4 * Math.PI) / 6 / fI;
        return AI.scaleInPlace(HI), AI.convertIncidentRadianceToIrradiance(), AI.convertIrradianceToLambertianRadiance(), aI.e.FromHarmonics(AI)
      }
    }
    GI._FileFaces = [new fI("right", new AI.l(1, 0, 0), new AI.l(0, 0, -1), new AI.l(0, -1, 0)), new fI("left", new AI.l(-1, 0, 0), new AI.l(0, 0, 1), new AI.l(0, -1, 0)), new fI("up", new AI.l(0, 1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, 1)), new fI("down", new AI.l(0, -1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, -1)), new fI("front", new AI.l(0, 0, 1), new AI.l(1, 0, 0), new AI.l(0, -1, 0)), new fI("back", new AI.l(0, 0, -1), new AI.l(-1, 0, 0), new AI.l(0, -1, 0))], GI.MAX_HDRI_VALUE = 4096, GI.PRESERVE_CLAMPED_COLORS = !1
  },
  55092: (II, LI, eI) => {
    eI.d(LI, {
      DDSTools: () => vI
    });
    var AI = eI(43450),
      XI = eI(43305),
      aI = eI(55100),
      KI = eI(43527);
    const SI = 131072,
      fI = 131072;

    function GI(II) {
      return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
    }
    const uI = GI("DXT1"),
      yI = GI("DXT3"),
      TI = GI("DXT5"),
      HI = GI("DX10");
    class vI {
      static GetDDSInfo(II) {
        const LI = new Int32Array(II.buffer, II.byteOffset, 31),
          eI = new Int32Array(II.buffer, II.byteOffset, 35);
        let AI = 1;
        LI[2] & SI && (AI = Math.max(1, LI[7]));
        const XI = LI[21],
          aI = XI === HI ? eI[32] : 0;
        let KI = 0;
        switch (XI) {
          case 113:
            KI = 2;
            break;
          case 116:
            KI = 1;
            break;
          case HI:
            if (10 === aI) {
              KI = 2;
              break
            }
            if (2 === aI) {
              KI = 1;
              break
            }
        }
        return {
          width: LI[4],
          height: LI[3],
          mipmapCount: AI,
          isFourCC: 4 === (4 & LI[20]),
          isRGB: 64 === (64 & LI[20]),
          isLuminance: (LI[20] & fI) === fI,
          isCube: 512 === (512 & LI[28]),
          isCompressed: XI === uI || XI === yI || XI === TI,
          dxgiFormat: aI,
          textureType: KI
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
        const SI = new Float32Array(AI),
          fI = new Uint16Array(XI, eI);
        let GI = 0;
        for (let uI = 0; uI < LI; uI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = 4 * (LI + uI * II);
            SI[GI] = (0, KI.b)(fI[eI]), SI[GI + 1] = (0, KI.b)(fI[eI + 1]), SI[GI + 2] = (0, KI.b)(fI[eI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = aI : SI[GI + 3] = (0, KI.b)(fI[eI + 3]), GI += 4
          }
        return SI
      }
      static _GetHalfFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
        if (vI.StoreLODInAlphaChannel) {
          const SI = new Uint16Array(AI),
            fI = new Uint16Array(XI, eI);
          let GI = 0;
          for (let eI = 0; eI < LI; eI++)
            for (let LI = 0; LI < II; LI++) {
              const AI = 4 * (LI + eI * II);
              SI[GI] = fI[AI], SI[GI + 1] = fI[AI + 1], SI[GI + 2] = fI[AI + 2], SI[GI + 3] = (0, KI.h)(aI), GI += 4
            }
          return SI
        }
        return new Uint16Array(XI, eI, AI)
      }
      static _GetFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
        if (vI.StoreLODInAlphaChannel) {
          const KI = new Float32Array(AI),
            SI = new Float32Array(XI, eI);
          let fI = 0;
          for (let eI = 0; eI < LI; eI++)
            for (let LI = 0; LI < II; LI++) {
              const AI = 4 * (LI + eI * II);
              KI[fI] = SI[AI], KI[fI + 1] = SI[AI + 1], KI[fI + 2] = SI[AI + 2], KI[fI + 3] = aI, fI += 4
            }
          return KI
        }
        return new Float32Array(XI, eI, AI)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
        const SI = new Uint16Array(AI),
          fI = new Float32Array(XI, eI);
        let GI = 0;
        for (let uI = 0; uI < LI; uI++)
          for (let LI = 0; LI < II; LI++) SI[GI] = (0, KI.h)(fI[GI]), SI[GI + 1] = (0, KI.h)(fI[GI + 1]), SI[GI + 2] = (0, KI.h)(fI[GI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = (0, KI.h)(aI) : SI[GI + 3] = (0, KI.h)(fI[GI + 3]), GI += 4;
        return SI
      }
      static _GetFloatAsUIntRGBAArrayBuffer(II, LI, eI, XI, aI, KI) {
        const SI = new Uint8Array(XI),
          fI = new Float32Array(aI, eI);
        let GI = 0;
        for (let uI = 0; uI < LI; uI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = 4 * (LI + uI * II);
            SI[GI] = 255 * (0, AI.e)(fI[eI]), SI[GI + 1] = 255 * (0, AI.e)(fI[eI + 1]), SI[GI + 2] = 255 * (0, AI.e)(fI[eI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = KI : SI[GI + 3] = 255 * (0, AI.e)(fI[eI + 3]), GI += 4
          }
        return SI
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(II, LI, eI, XI, aI, SI) {
        const fI = new Uint8Array(XI),
          GI = new Uint16Array(aI, eI);
        let uI = 0;
        for (let yI = 0; yI < LI; yI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = 4 * (LI + yI * II);
            fI[uI] = 255 * (0, AI.e)((0, KI.b)(GI[eI])), fI[uI + 1] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 1])), fI[uI + 2] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 2])), vI.StoreLODInAlphaChannel ? fI[uI + 3] = SI : fI[uI + 3] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 3])), uI += 4
          }
        return fI
      }
      static _GetRGBAArrayBuffer(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        const GI = new Uint8Array(AI),
          uI = new Uint8Array(XI, eI);
        let yI = 0;
        for (let TI = 0; TI < LI; TI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = 4 * (LI + TI * II);
            GI[yI] = uI[eI + aI], GI[yI + 1] = uI[eI + KI], GI[yI + 2] = uI[eI + SI], GI[yI + 3] = uI[eI + fI], yI += 4
          }
        return GI
      }
      static _ExtractLongWordOrder(II) {
        return 0 === II || 255 === II || -16777216 === II ? 0 : 1 + vI._ExtractLongWordOrder(II >> 8)
      }
      static _GetRGBArrayBuffer(II, LI, eI, AI, XI, aI, KI, SI) {
        const fI = new Uint8Array(AI),
          GI = new Uint8Array(XI, eI);
        let uI = 0;
        for (let yI = 0; yI < LI; yI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = 3 * (LI + yI * II);
            fI[uI] = GI[eI + aI], fI[uI + 1] = GI[eI + KI], fI[uI + 2] = GI[eI + SI], uI += 3
          }
        return fI
      }
      static _GetLuminanceArrayBuffer(II, LI, eI, AI, XI) {
        const aI = new Uint8Array(AI),
          KI = new Uint8Array(XI, eI);
        let SI = 0;
        for (let fI = 0; fI < LI; fI++)
          for (let LI = 0; LI < II; LI++) {
            const eI = LI + fI * II;
            aI[SI] = KI[eI], SI++
          }
        return aI
      }
      static UploadDDSLevels(II, LI, eI, AI, KI, fI) {
        let GI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          cI = arguments.length > 7 ? arguments[7] : void 0,
          JI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          BI = null;
        AI.sphericalPolynomial && (BI = []);
        const hI = !!II.getCaps().s3tc;
        LI.generateMipMaps = KI;
        const pI = new Int32Array(eI.buffer, eI.byteOffset, 31);
        let zI, dI, CI, wI, mI, UI, sI, WI = 0,
          FI = 0,
          lI = 1;
        if (542327876 !== pI[0]) return void XI.b.Error("Invalid magic number in DDS header");
        if (!AI.isFourCC && !AI.isRGB && !AI.isLuminance) return void XI.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (AI.isCompressed && !hI) return void XI.b.Error("Compressed textures are not supported on this platform.");
        let nI = pI[22];
        wI = pI[1] + 4;
        let DI = !1;
        if (AI.isFourCC) switch (zI = pI[21], zI) {
          case uI:
            lI = 8, FI = 33777;
            break;
          case yI:
            lI = 16, FI = 33778;
            break;
          case TI:
            lI = 16, FI = 33779;
            break;
          case 113:
            DI = !0, nI = 64;
            break;
          case 116:
            DI = !0, nI = 128;
            break;
          case HI: {
            wI += 20;
            let II = !1;
            switch (AI.dxgiFormat) {
              case 10:
                DI = !0, nI = 64, II = !0;
                break;
              case 2:
                DI = !0, nI = 128, II = !0;
                break;
              case 88:
                AI.isRGB = !0, AI.isFourCC = !1, nI = 32, II = !0
            }
            if (II) break
          }
          default:
            return void XI.b.Error(["Unsupported FourCC code:", (OI = zI, String.fromCharCode(255 & OI, OI >> 8 & 255, OI >> 16 & 255, OI >> 24 & 255))])
        }
        var OI;
        const MI = vI._ExtractLongWordOrder(pI[23]),
          NI = vI._ExtractLongWordOrder(pI[24]),
          ZI = vI._ExtractLongWordOrder(pI[25]),
          jI = vI._ExtractLongWordOrder(pI[26]);
        DI && (FI = II._getRGBABufferInternalSizedFormat(AI.textureType)), UI = 1, pI[2] & SI && !1 !== KI && (UI = Math.max(1, pI[7]));
        const QI = cI || 0,
          iI = II.getCaps();
        for (let XI = QI; XI < fI; XI++) {
          for (dI = pI[4], CI = pI[3], sI = 0; sI < UI; ++sI) {
            if (-1 === GI || GI === sI) {
              const aI = -1 === GI ? sI : 0;
              if (!AI.isCompressed && AI.isFourCC) {
                LI.format = 5, WI = dI * CI * 4;
                let AI = null;
                if (II._badOS || II._badDesktopOS || !iI.textureHalfFloat && !iI.textureFloat) 128 === nI ? (AI = vI._GetFloatAsUIntRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI), BI && 0 == aI && BI.push(vI._GetFloatRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI))) : 64 === nI && (AI = vI._GetHalfFloatAsUIntRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI), BI && 0 == aI && BI.push(vI._GetHalfFloatAsFloatRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI))), LI.type = 0;
                else {
                  const II = iI.textureFloat && (JI && iI.textureFloatLinearFiltering || !JI),
                    XI = iI.textureHalfFloat && (JI && iI.textureHalfFloatLinearFiltering || !JI),
                    KI = (128 === nI || 64 === nI && !XI) && II ? 1 : (64 === nI || 128 === nI && !II) && XI ? 2 : 0;
                  let SI, fI = null;
                  if (128 === nI) switch (KI) {
                    case 1:
                      SI = vI._GetFloatRGBAArrayBuffer, fI = null;
                      break;
                    case 2:
                      SI = vI._GetFloatAsHalfFloatRGBAArrayBuffer, fI = vI._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      SI = vI._GetFloatAsUIntRGBAArrayBuffer, fI = vI._GetFloatRGBAArrayBuffer
                  } else switch (KI) {
                    case 1:
                      SI = vI._GetHalfFloatAsFloatRGBAArrayBuffer, fI = null;
                      break;
                    case 2:
                      SI = vI._GetHalfFloatRGBAArrayBuffer, fI = vI._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      SI = vI._GetHalfFloatAsUIntRGBAArrayBuffer, fI = vI._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  LI.type = KI, AI = SI(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI), BI && 0 == aI && BI.push(fI ? fI(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI) : AI)
                }
                AI && II._uploadDataToTextureDirectly(LI, AI, XI, aI)
              } else if (AI.isRGB) LI.type = 0, 24 === nI ? (LI.format = 4, WI = dI * CI * 3, mI = vI._GetRGBArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, MI, NI, ZI), II._uploadDataToTextureDirectly(LI, mI, XI, aI)) : (LI.format = 5, WI = dI * CI * 4, mI = vI._GetRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, MI, NI, ZI, jI), II._uploadDataToTextureDirectly(LI, mI, XI, aI));
              else if (AI.isLuminance) {
                const AI = II._getUnpackAlignement(),
                  KI = dI;
                WI = Math.floor((dI + AI - 1) / AI) * AI * (CI - 1) + KI, mI = vI._GetLuminanceArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer), LI.format = 1, LI.type = 0, II._uploadDataToTextureDirectly(LI, mI, XI, aI)
              } else WI = Math.max(4, dI) / 4 * Math.max(4, CI) / 4 * lI, mI = new Uint8Array(eI.buffer, eI.byteOffset + wI, WI), LI.type = 0, II._uploadCompressedDataToTextureDirectly(LI, FI, dI, CI, mI, XI, aI)
            }
            wI += nI ? dI * CI * (nI / 8) : WI, dI *= .5, CI *= .5, dI = Math.max(1, dI), CI = Math.max(1, CI)
          }
          if (void 0 !== cI) break
        }
        BI && BI.length > 0 ? AI.sphericalPolynomial = aI.d.ConvertCubeMapToSphericalPolynomial({
          size: pI[4],
          right: BI[0],
          left: BI[1],
          up: BI[2],
          down: BI[3],
          front: BI[4],
          back: BI[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : AI.sphericalPolynomial = void 0
      }
    }
    vI.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);