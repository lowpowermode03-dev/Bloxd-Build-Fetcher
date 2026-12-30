export const id = 376;
export const ids = [375, 376];
export const modules = {
  55931: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _DDSTextureLoader: () => kD
    });
    var cD = aD(44237),
      mD = aD(55922);
    class kD {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(DD, ED, aD, kD) {
        const TD = ED.bV();
        let vD, nD = !1,
          sD = 1e3;
        if (Array.isArray(DD))
          for (let cD = 0; cD < DD.length; cD++) {
            const aD = DD[cD];
            vD = mD.DDSTools.GetDDSInfo(aD), ED.width = vD.width, ED.height = vD.height, nD = (vD.isRGB || vD.isLuminance || vD.mipmapCount > 1) && ED.generateMipMaps, TD._unpackFlipY(vD.isCompressed), mD.DDSTools.UploadDDSLevels(TD, ED, aD, vD, nD, 6, -1, cD), vD.isFourCC || 1 !== vD.mipmapCount ? sD = vD.mipmapCount - 1 : TD.generateMipMapsForCubemap(ED)
          } else {
            const kD = DD;
            vD = mD.DDSTools.GetDDSInfo(kD), ED.width = vD.width, ED.height = vD.height, aD && (vD.sphericalPolynomial = new cD.c), nD = (vD.isRGB || vD.isLuminance || vD.mipmapCount > 1) && ED.generateMipMaps, TD._unpackFlipY(vD.isCompressed), mD.DDSTools.UploadDDSLevels(TD, ED, kD, vD, nD, 6), vD.isFourCC || 1 !== vD.mipmapCount ? sD = vD.mipmapCount - 1 : TD.generateMipMapsForCubemap(ED, !1)
          }
        TD._setCubeMapTextureParams(ED, nD, sD), ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), kD && kD({
          isDDS: !0,
          width: ED.width,
          info: vD,
          data: DD,
          texture: ED
        })
      }
      loadData(DD, ED, aD) {
        const cD = mD.DDSTools.GetDDSInfo(DD),
          kD = (cD.isRGB || cD.isLuminance || cD.mipmapCount > 1) && ED.generateMipMaps && Math.max(cD.width, cD.height) >> cD.mipmapCount - 1 === 1;
        aD(cD.width, cD.height, kD, cD.isFourCC, (() => {
          mD.DDSTools.UploadDDSLevels(ED.bV(), ED, DD, cD, kD, 1)
        }))
      }
    }
  },
  55924: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(44245),
      mD = aD(44259),
      kD = aD(44237),
      TD = aD(44254),
      vD = aD(44308);
    class nD {
      constructor(DD, ED, aD, cD) {
        this.name = DD, this.worldAxisForNormal = ED, this.worldAxisForFileX = aD, this.worldAxisForFileY = cD
      }
    }
    class sD {
      static _NearestPow2Floor(DD) {
        return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(DD) {
        if (!DD.isCube) return null;
        DD.ZED()?.bV().flushFramebuffer();
        const ED = DD.getSize().width,
          aD = DD._sphericalPolynomialTargetSize,
          cD = aD > 0 ? this._NearestPow2Floor(aD) : 0,
          mD = !DD.noMipmap && !0 === DD._texture?.generateMipMaps,
          kD = cD > 0 && cD < ED && mD,
          TD = kD ? Math.max(0, Math.round(Math.log2(ED / cD))) : 0,
          vD = kD ? Math.max(1, Math.floor(ED / Math.pow(2, TD))) : ED,
          nD = DD.readPixels(0, TD, void 0, !1),
          sD = DD.readPixels(1, TD, void 0, !1);
        let ID, uD;
        DD.isRenderTarget ? (ID = DD.readPixels(3, TD, void 0, !1), uD = DD.readPixels(2, TD, void 0, !1)) : (ID = DD.readPixels(2, TD, void 0, !1), uD = DD.readPixels(3, TD, void 0, !1));
        const yD = DD.readPixels(4, TD, void 0, !1),
          SD = DD.readPixels(5, TD, void 0, !1),
          CD = DD.gammaSpace,
          FD = cD > 0 && cD < ED && !kD;
        return new Promise((DD => {
          Promise.all([sD, nD, ID, uD, yD, SD]).then((aD => {
            let [mD, kD, TD, nD, sD, ID] = aD, uD = vD;
            if (FD) {
              const DD = 4;
              mD = this._DownsampleFace(mD, ED, cD, DD), kD = this._DownsampleFace(kD, ED, cD, DD), TD = this._DownsampleFace(TD, ED, cD, DD), nD = this._DownsampleFace(nD, ED, cD, DD), sD = this._DownsampleFace(sD, ED, cD, DD), ID = this._DownsampleFace(ID, ED, cD, DD), uD = cD
            }
            const yD = {
              size: uD,
              right: kD,
              left: mD,
              up: TD,
              down: nD,
              front: sD,
              back: ID,
              format: 5,
              type: mD instanceof Float32Array ? 1 : 0,
              gammaSpace: CD
            };
            DD(this.ConvertCubeMapToSphericalPolynomial(yD))
          }))
        }))
      }
      static _AreaElement(DD, ED) {
        return Math.atan2(DD * ED, Math.sqrt(DD * DD + ED * ED + 1))
      }
      static _DownsampleFace(DD, ED, aD, cD) {
        const mD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
          kD = aD * aD * cD,
          TD = new Float32Array(kD),
          vD = ED / aD,
          nD = 1 / (vD * vD);
        for (let ID = 0; ID < aD; ID++) {
          const DD = Math.floor(ID * vD),
            kD = Math.floor((ID + 1) * vD);
          for (let sD = 0; sD < aD; sD++) {
            const uD = Math.floor(sD * vD),
              yD = Math.floor((sD + 1) * vD),
              SD = (ID * aD + sD) * cD;
            for (let aD = 0; aD < cD; aD++) {
              let vD = 0;
              for (let TD = DD; TD < kD; TD++)
                for (let DD = uD; DD < yD; DD++) vD += mD[(TD * ED + DD) * cD + aD];
              TD[SD + aD] = vD * nD
            }
          }
        }
        if (DD instanceof Float32Array) return TD;
        const sD = new(0, DD.constructor)(kD);
        for (let ID = 0; ID < kD; ID++) sD[ID] = TD[ID] + .5 | 0;
        return sD
      }
      static ConvertCubeMapToSphericalPolynomial(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aD = ED > 0 ? this._NearestPow2Floor(ED) : 0;
        if (aD > 0 && DD.size > aD) {
          const ED = 5 === DD.format ? 4 : 3,
            cD = ["right", "left", "up", "down", "front", "back"],
            mD = {};
          for (const kD of cD) mD[kD] = this._DownsampleFace(DD[kD], DD.size, aD, ED);
          DD = {
            ...DD,
            ...mD,
            size: aD
          }
        }
        const cD = new kD.b;
        let nD = 0;
        const sD = 2 / DD.size,
          ID = sD,
          uD = .5 * sD,
          yD = uD - 1;
        for (let kD = 0; kD < 6; kD++) {
          const ED = this._FileFaces[kD],
            aD = DD[ED.name];
          let SD = yD;
          const CD = 5 === DD.format ? 4 : 3;
          for (let kD = 0; kD < DD.size; kD++) {
            let FD = yD;
            for (let ID = 0; ID < DD.size; ID++) {
              const yD = ED.worldAxisForFileX.scale(FD).add(ED.worldAxisForFileY.scale(SD)).add(ED.worldAxisForNormal);
              yD.normalize();
              const jD = this._AreaElement(FD - uD, SD - uD) - this._AreaElement(FD - uD, SD + uD) - this._AreaElement(FD + uD, SD - uD) + this._AreaElement(FD + uD, SD + uD);
              let VD = aD[kD * DD.size * CD + ID * CD + 0],
                eD = aD[kD * DD.size * CD + ID * CD + 1],
                bD = aD[kD * DD.size * CD + ID * CD + 2];
              isNaN(VD) && (VD = 0), isNaN(eD) && (eD = 0), isNaN(bD) && (bD = 0), 0 === DD.type && (VD /= 255, eD /= 255, bD /= 255), DD.gammaSpace && (VD = Math.pow((0, mD.b)(VD), TD.e), eD = Math.pow((0, mD.b)(eD), TD.e), bD = Math.pow((0, mD.b)(bD), TD.e));
              const WD = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const DD = Math.max(VD, eD, bD);
                if (DD > WD) {
                  const ED = WD / DD;
                  VD *= ED, eD *= ED, bD *= ED
                }
              } else VD = (0, mD.b)(VD, 0, WD), eD = (0, mD.b)(eD, 0, WD), bD = (0, mD.b)(bD, 0, WD);
              const wD = new vD.b(VD, eD, bD);
              cD.addLight(yD, wD, jD), nD += jD, FD += sD
            }
            SD += ID
          }
        }
        const SD = 6 * (4 * Math.PI) / 6 / nD;
        return cD.scaleInPlace(SD), cD.convertIncidentRadianceToIrradiance(), cD.convertIrradianceToLambertianRadiance(), kD.c.FromHarmonics(cD)
      }
    }
    sD._FileFaces = [new nD("right", new cD.p(1, 0, 0), new cD.p(0, 0, -1), new cD.p(0, -1, 0)), new nD("left", new cD.p(-1, 0, 0), new cD.p(0, 0, 1), new cD.p(0, -1, 0)), new nD("up", new cD.p(0, 1, 0), new cD.p(1, 0, 0), new cD.p(0, 0, 1)), new nD("down", new cD.p(0, -1, 0), new cD.p(1, 0, 0), new cD.p(0, 0, -1)), new nD("front", new cD.p(0, 0, 1), new cD.p(1, 0, 0), new cD.p(0, -1, 0)), new nD("back", new cD.p(0, 0, -1), new cD.p(-1, 0, 0), new cD.p(0, -1, 0))], sD.MAX_HDRI_VALUE = 4096, sD.PRESERVE_CLAMPED_COLORS = !1
  },
  55922: (DD, ED, aD) => {
    aD.d(ED, {
      DDSTools: () => CD
    });
    var cD = aD(44259),
      mD = aD(44106),
      kD = aD(55924),
      TD = aD(44342);
    const vD = 131072,
      nD = 131072;

    function sD(DD) {
      return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
    }
    const ID = sD("DXT1"),
      uD = sD("DXT3"),
      yD = sD("DXT5"),
      SD = sD("DX10");
    class CD {
      static GetDDSInfo(DD) {
        const ED = new Int32Array(DD.buffer, DD.byteOffset, 31),
          aD = new Int32Array(DD.buffer, DD.byteOffset, 35);
        let cD = 1;
        ED[2] & vD && (cD = Math.max(1, ED[7]));
        const mD = ED[21],
          kD = mD === SD ? aD[32] : 0;
        let TD = 0;
        switch (mD) {
          case 113:
            TD = 2;
            break;
          case 116:
            TD = 1;
            break;
          case SD:
            if (10 === kD) {
              TD = 2;
              break
            }
            if (2 === kD) {
              TD = 1;
              break
            }
        }
        return {
          width: ED[4],
          height: ED[3],
          mipmapCount: cD,
          isFourCC: 4 === (4 & ED[20]),
          isRGB: 64 === (64 & ED[20]),
          isLuminance: (ED[20] & nD) === nD,
          isCube: 512 === (512 & ED[28]),
          isCompressed: mD === ID || mD === uD || mD === yD,
          dxgiFormat: kD,
          textureType: TD
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(DD, ED, aD, cD, mD, kD) {
        const vD = new Float32Array(cD),
          nD = new Uint16Array(mD, aD);
        let sD = 0;
        for (let ID = 0; ID < ED; ID++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = 4 * (ED + ID * DD);
            vD[sD] = (0, TD.d)(nD[aD]), vD[sD + 1] = (0, TD.d)(nD[aD + 1]), vD[sD + 2] = (0, TD.d)(nD[aD + 2]), CD.StoreLODInAlphaChannel ? vD[sD + 3] = kD : vD[sD + 3] = (0, TD.d)(nD[aD + 3]), sD += 4
          }
        return vD
      }
      static _GetHalfFloatRGBAArrayBuffer(DD, ED, aD, cD, mD, kD) {
        if (CD.StoreLODInAlphaChannel) {
          const vD = new Uint16Array(cD),
            nD = new Uint16Array(mD, aD);
          let sD = 0;
          for (let aD = 0; aD < ED; aD++)
            for (let ED = 0; ED < DD; ED++) {
              const cD = 4 * (ED + aD * DD);
              vD[sD] = nD[cD], vD[sD + 1] = nD[cD + 1], vD[sD + 2] = nD[cD + 2], vD[sD + 3] = (0, TD.h)(kD), sD += 4
            }
          return vD
        }
        return new Uint16Array(mD, aD, cD)
      }
      static _GetFloatRGBAArrayBuffer(DD, ED, aD, cD, mD, kD) {
        if (CD.StoreLODInAlphaChannel) {
          const TD = new Float32Array(cD),
            vD = new Float32Array(mD, aD);
          let nD = 0;
          for (let aD = 0; aD < ED; aD++)
            for (let ED = 0; ED < DD; ED++) {
              const cD = 4 * (ED + aD * DD);
              TD[nD] = vD[cD], TD[nD + 1] = vD[cD + 1], TD[nD + 2] = vD[cD + 2], TD[nD + 3] = kD, nD += 4
            }
          return TD
        }
        return new Float32Array(mD, aD, cD)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(DD, ED, aD, cD, mD, kD) {
        const vD = new Uint16Array(cD),
          nD = new Float32Array(mD, aD);
        let sD = 0;
        for (let ID = 0; ID < ED; ID++)
          for (let ED = 0; ED < DD; ED++) vD[sD] = (0, TD.h)(nD[sD]), vD[sD + 1] = (0, TD.h)(nD[sD + 1]), vD[sD + 2] = (0, TD.h)(nD[sD + 2]), CD.StoreLODInAlphaChannel ? vD[sD + 3] = (0, TD.h)(kD) : vD[sD + 3] = (0, TD.h)(nD[sD + 3]), sD += 4;
        return vD
      }
      static _GetFloatAsUIntRGBAArrayBuffer(DD, ED, aD, mD, kD, TD) {
        const vD = new Uint8Array(mD),
          nD = new Float32Array(kD, aD);
        let sD = 0;
        for (let ID = 0; ID < ED; ID++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = 4 * (ED + ID * DD);
            vD[sD] = 255 * (0, cD.b)(nD[aD]), vD[sD + 1] = 255 * (0, cD.b)(nD[aD + 1]), vD[sD + 2] = 255 * (0, cD.b)(nD[aD + 2]), CD.StoreLODInAlphaChannel ? vD[sD + 3] = TD : vD[sD + 3] = 255 * (0, cD.b)(nD[aD + 3]), sD += 4
          }
        return vD
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(DD, ED, aD, mD, kD, vD) {
        const nD = new Uint8Array(mD),
          sD = new Uint16Array(kD, aD);
        let ID = 0;
        for (let uD = 0; uD < ED; uD++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = 4 * (ED + uD * DD);
            nD[ID] = 255 * (0, cD.b)((0, TD.d)(sD[aD])), nD[ID + 1] = 255 * (0, cD.b)((0, TD.d)(sD[aD + 1])), nD[ID + 2] = 255 * (0, cD.b)((0, TD.d)(sD[aD + 2])), CD.StoreLODInAlphaChannel ? nD[ID + 3] = vD : nD[ID + 3] = 255 * (0, cD.b)((0, TD.d)(sD[aD + 3])), ID += 4
          }
        return nD
      }
      static _GetRGBAArrayBuffer(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        const sD = new Uint8Array(cD),
          ID = new Uint8Array(mD, aD);
        let uD = 0;
        for (let yD = 0; yD < ED; yD++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = 4 * (ED + yD * DD);
            sD[uD] = ID[aD + kD], sD[uD + 1] = ID[aD + TD], sD[uD + 2] = ID[aD + vD], sD[uD + 3] = ID[aD + nD], uD += 4
          }
        return sD
      }
      static _ExtractLongWordOrder(DD) {
        return 0 === DD || 255 === DD || -16777216 === DD ? 0 : 1 + CD._ExtractLongWordOrder(DD >> 8)
      }
      static _GetRGBArrayBuffer(DD, ED, aD, cD, mD, kD, TD, vD) {
        const nD = new Uint8Array(cD),
          sD = new Uint8Array(mD, aD);
        let ID = 0;
        for (let uD = 0; uD < ED; uD++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = 3 * (ED + uD * DD);
            nD[ID] = sD[aD + kD], nD[ID + 1] = sD[aD + TD], nD[ID + 2] = sD[aD + vD], ID += 3
          }
        return nD
      }
      static _GetLuminanceArrayBuffer(DD, ED, aD, cD, mD) {
        const kD = new Uint8Array(cD),
          TD = new Uint8Array(mD, aD);
        let vD = 0;
        for (let nD = 0; nD < ED; nD++)
          for (let ED = 0; ED < DD; ED++) {
            const aD = ED + nD * DD;
            kD[vD] = TD[aD], vD++
          }
        return kD
      }
      static UploadDDSLevels(DD, ED, aD, cD, TD, nD) {
        let sD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          FD = arguments.length > 7 ? arguments[7] : void 0,
          jD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          VD = null;
        cD.sphericalPolynomial && (VD = []);
        const eD = !!DD.getCaps().s3tc;
        ED.generateMipMaps = TD;
        const bD = new Int32Array(aD.buffer, aD.byteOffset, 31);
        let WD, wD, MD, AD, PD, ND, GD, tD = 0,
          KD = 0,
          HD = 1;
        if (542327876 !== bD[0]) return void mD.b.Error("Invalid magic number in DDS header");
        if (!cD.isFourCC && !cD.isRGB && !cD.isLuminance) return void mD.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (cD.isCompressed && !eD) return void mD.b.Error("Compressed textures are not supported on this platform.");
        let QD = bD[22];
        AD = bD[1] + 4;
        let rD = !1;
        if (cD.isFourCC) switch (WD = bD[21], WD) {
          case ID:
            HD = 8, KD = 33777;
            break;
          case uD:
            HD = 16, KD = 33778;
            break;
          case yD:
            HD = 16, KD = 33779;
            break;
          case 113:
            rD = !0, QD = 64;
            break;
          case 116:
            rD = !0, QD = 128;
            break;
          case SD: {
            AD += 20;
            let DD = !1;
            switch (cD.dxgiFormat) {
              case 10:
                rD = !0, QD = 64, DD = !0;
                break;
              case 2:
                rD = !0, QD = 128, DD = !0;
                break;
              case 88:
                cD.isRGB = !0, cD.isFourCC = !1, QD = 32, DD = !0
            }
            if (DD) break
          }
          default:
            return void mD.b.Error(["Unsupported FourCC code:", (qD = WD, String.fromCharCode(255 & qD, qD >> 8 & 255, qD >> 16 & 255, qD >> 24 & 255))])
        }
        var qD;
        const BD = CD._ExtractLongWordOrder(bD[23]),
          JD = CD._ExtractLongWordOrder(bD[24]),
          RD = CD._ExtractLongWordOrder(bD[25]),
          XD = CD._ExtractLongWordOrder(bD[26]);
        rD && (KD = DD._getRGBABufferInternalSizedFormat(cD.textureType)), ND = 1, bD[2] & vD && !1 !== TD && (ND = Math.max(1, bD[7]));
        const oD = FD || 0,
          LD = DD.getCaps();
        for (let mD = oD; mD < nD; mD++) {
          for (wD = bD[4], MD = bD[3], GD = 0; GD < ND; ++GD) {
            if (-1 === sD || sD === GD) {
              const kD = -1 === sD ? GD : 0;
              if (!cD.isCompressed && cD.isFourCC) {
                ED.format = 5, tD = wD * MD * 4;
                let cD = null;
                if (DD._badOS || DD._badDesktopOS || !LD.textureHalfFloat && !LD.textureFloat) 128 === QD ? (cD = CD._GetFloatAsUIntRGBAArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD), VD && 0 == kD && VD.push(CD._GetFloatRGBAArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD))) : 64 === QD && (cD = CD._GetHalfFloatAsUIntRGBAArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD), VD && 0 == kD && VD.push(CD._GetHalfFloatAsFloatRGBAArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD))), ED.type = 0;
                else {
                  const DD = LD.textureFloat && (jD && LD.textureFloatLinearFiltering || !jD),
                    mD = LD.textureHalfFloat && (jD && LD.textureHalfFloatLinearFiltering || !jD),
                    TD = (128 === QD || 64 === QD && !mD) && DD ? 1 : (64 === QD || 128 === QD && !DD) && mD ? 2 : 0;
                  let vD, nD = null;
                  if (128 === QD) switch (TD) {
                    case 1:
                      vD = CD._GetFloatRGBAArrayBuffer, nD = null;
                      break;
                    case 2:
                      vD = CD._GetFloatAsHalfFloatRGBAArrayBuffer, nD = CD._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      vD = CD._GetFloatAsUIntRGBAArrayBuffer, nD = CD._GetFloatRGBAArrayBuffer
                  } else switch (TD) {
                    case 1:
                      vD = CD._GetHalfFloatAsFloatRGBAArrayBuffer, nD = null;
                      break;
                    case 2:
                      vD = CD._GetHalfFloatRGBAArrayBuffer, nD = CD._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      vD = CD._GetHalfFloatAsUIntRGBAArrayBuffer, nD = CD._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ED.type = TD, cD = vD(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD), VD && 0 == kD && VD.push(nD ? nD(wD, MD, aD.byteOffset + AD, tD, aD.buffer, kD) : cD)
                }
                cD && DD._uploadDataToTextureDirectly(ED, cD, mD, kD)
              } else if (cD.isRGB) ED.type = 0, 24 === QD ? (ED.format = 4, tD = wD * MD * 3, PD = CD._GetRGBArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, BD, JD, RD), DD._uploadDataToTextureDirectly(ED, PD, mD, kD)) : (ED.format = 5, tD = wD * MD * 4, PD = CD._GetRGBAArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer, BD, JD, RD, XD), DD._uploadDataToTextureDirectly(ED, PD, mD, kD));
              else if (cD.isLuminance) {
                const cD = DD._getUnpackAlignement(),
                  TD = wD;
                tD = Math.floor((wD + cD - 1) / cD) * cD * (MD - 1) + TD, PD = CD._GetLuminanceArrayBuffer(wD, MD, aD.byteOffset + AD, tD, aD.buffer), ED.format = 1, ED.type = 0, DD._uploadDataToTextureDirectly(ED, PD, mD, kD)
              } else tD = Math.max(4, wD) / 4 * Math.max(4, MD) / 4 * HD, PD = new Uint8Array(aD.buffer, aD.byteOffset + AD, tD), ED.type = 0, DD._uploadCompressedDataToTextureDirectly(ED, KD, wD, MD, PD, mD, kD)
            }
            AD += QD ? wD * MD * (QD / 8) : tD, wD *= .5, MD *= .5, wD = Math.max(1, wD), MD = Math.max(1, MD)
          }
          if (void 0 !== FD) break
        }
        VD && VD.length > 0 ? cD.sphericalPolynomial = kD.e.ConvertCubeMapToSphericalPolynomial({
          size: bD[4],
          right: VD[0],
          left: VD[1],
          up: VD[2],
          down: VD[3],
          front: VD[4],
          back: VD[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : cD.sphericalPolynomial = void 0
      }
    }
    CD.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);