export const id = 362;
export const ids = [361, 362];
export const modules = {
  54439: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _DDSTextureLoader: () => pE
    });
    var uE = XE(43020),
      OE = XE(54415);
    class pE {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(EE, mE, XE, pE) {
        const lE = mE.LJ();
        let UE, DE = !1,
          qE = 1e3;
        if (Array.isArray(EE))
          for (let uE = 0; uE < EE.length; uE++) {
            const XE = EE[uE];
            UE = OE.DDSTools.GetDDSInfo(XE), mE.width = UE.width, mE.height = UE.height, DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, XE, UE, DE, 6, -1, uE), UE.isFourCC || 1 !== UE.mipmapCount ? qE = UE.mipmapCount - 1 : lE.generateMipMapsForCubemap(mE)
          } else {
            const pE = EE;
            UE = OE.DDSTools.GetDDSInfo(pE), mE.width = UE.width, mE.height = UE.height, XE && (UE.sphericalPolynomial = new uE.h), DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, pE, UE, DE, 6), UE.isFourCC || 1 !== UE.mipmapCount ? qE = UE.mipmapCount - 1 : lE.generateMipMapsForCubemap(mE, !1)
          }
        lE._setCubeMapTextureParams(mE, DE, qE), mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), pE && pE({
          isDDS: !0,
          width: mE.width,
          info: UE,
          data: EE,
          texture: mE
        })
      }
      loadData(EE, mE, XE) {
        const uE = OE.DDSTools.GetDDSInfo(EE),
          pE = (uE.isRGB || uE.isLuminance || uE.mipmapCount > 1) && mE.generateMipMaps && Math.max(uE.width, uE.height) >> uE.mipmapCount - 1 === 1;
        XE(uE.width, uE.height, pE, uE.isFourCC, (() => {
          OE.DDSTools.UploadDDSLevels(mE.LJ(), mE, EE, uE, pE, 1)
        }))
      }
    }
  },
  54424: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE
    });
    var uE = XE(43025),
      OE = XE(43048),
      pE = XE(43020),
      lE = XE(43034),
      UE = XE(43110);
    class DE {
      constructor(EE, mE, XE, uE) {
        this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
      }
    }
    class qE {
      static _NearestPow2Floor(EE) {
        return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(EE) {
        if (!EE.isCube) return null;
        EE.hXE()?.LJ().flushFramebuffer();
        const mE = EE.getSize().width,
          XE = EE._sphericalPolynomialTargetSize,
          uE = XE > 0 ? this._NearestPow2Floor(XE) : 0,
          OE = !EE.noMipmap && !0 === EE._texture?.generateMipMaps,
          pE = uE > 0 && uE < mE && OE,
          lE = pE ? Math.max(0, Math.round(Math.log2(mE / uE))) : 0,
          UE = pE ? Math.max(1, Math.floor(mE / Math.pow(2, lE))) : mE,
          DE = EE.readPixels(0, lE, void 0, !1),
          qE = EE.readPixels(1, lE, void 0, !1);
        let CE, IE;
        EE.isRenderTarget ? (CE = EE.readPixels(3, lE, void 0, !1), IE = EE.readPixels(2, lE, void 0, !1)) : (CE = EE.readPixels(2, lE, void 0, !1), IE = EE.readPixels(3, lE, void 0, !1));
        const cE = EE.readPixels(4, lE, void 0, !1),
          LE = EE.readPixels(5, lE, void 0, !1),
          ME = EE.gammaSpace,
          eE = uE > 0 && uE < mE && !pE;
        return new Promise((EE => {
          Promise.all([qE, DE, CE, IE, cE, LE]).then((XE => {
            let [OE, pE, lE, DE, qE, CE] = XE, IE = UE;
            if (eE) {
              const EE = 4;
              OE = this._DownsampleFace(OE, mE, uE, EE), pE = this._DownsampleFace(pE, mE, uE, EE), lE = this._DownsampleFace(lE, mE, uE, EE), DE = this._DownsampleFace(DE, mE, uE, EE), qE = this._DownsampleFace(qE, mE, uE, EE), CE = this._DownsampleFace(CE, mE, uE, EE), IE = uE
            }
            const cE = {
              size: IE,
              right: pE,
              left: OE,
              up: lE,
              down: DE,
              front: qE,
              back: CE,
              format: 5,
              type: OE instanceof Float32Array ? 1 : 0,
              gammaSpace: ME
            };
            EE(this.ConvertCubeMapToSphericalPolynomial(cE))
          }))
        }))
      }
      static _AreaElement(EE, mE) {
        return Math.atan2(EE * mE, Math.sqrt(EE * EE + mE * mE + 1))
      }
      static _DownsampleFace(EE, mE, XE, uE) {
        const OE = EE instanceof Float32Array ? EE : Float32Array.from(EE),
          pE = XE * XE * uE,
          lE = new Float32Array(pE),
          UE = mE / XE,
          DE = 1 / (UE * UE);
        for (let CE = 0; CE < XE; CE++) {
          const EE = Math.floor(CE * UE),
            pE = Math.floor((CE + 1) * UE);
          for (let qE = 0; qE < XE; qE++) {
            const IE = Math.floor(qE * UE),
              cE = Math.floor((qE + 1) * UE),
              LE = (CE * XE + qE) * uE;
            for (let XE = 0; XE < uE; XE++) {
              let UE = 0;
              for (let lE = EE; lE < pE; lE++)
                for (let EE = IE; EE < cE; EE++) UE += OE[(lE * mE + EE) * uE + XE];
              lE[LE + XE] = UE * DE
            }
          }
        }
        if (EE instanceof Float32Array) return lE;
        const qE = new(0, EE.constructor)(pE);
        for (let CE = 0; CE < pE; CE++) qE[CE] = lE[CE] + .5 | 0;
        return qE
      }
      static ConvertCubeMapToSphericalPolynomial(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
        if (XE > 0 && EE.size > XE) {
          const mE = 5 === EE.format ? 4 : 3,
            uE = ["right", "left", "up", "down", "front", "back"],
            OE = {};
          for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
          EE = {
            ...EE,
            ...OE,
            size: XE
          }
        }
        const uE = new pE.d;
        let DE = 0;
        const qE = 2 / EE.size,
          CE = qE,
          IE = .5 * qE,
          cE = IE - 1;
        for (let pE = 0; pE < 6; pE++) {
          const mE = this._FileFaces[pE],
            XE = EE[mE.name];
          let LE = cE;
          const ME = 5 === EE.format ? 4 : 3;
          for (let pE = 0; pE < EE.size; pE++) {
            let eE = cE;
            for (let CE = 0; CE < EE.size; CE++) {
              const cE = mE.worldAxisForFileX.scale(eE).add(mE.worldAxisForFileY.scale(LE)).add(mE.worldAxisForNormal);
              cE.normalize();
              const AE = this._AreaElement(eE - IE, LE - IE) - this._AreaElement(eE - IE, LE + IE) - this._AreaElement(eE + IE, LE - IE) + this._AreaElement(eE + IE, LE + IE);
              let PE = XE[pE * EE.size * ME + CE * ME + 0],
                oE = XE[pE * EE.size * ME + CE * ME + 1],
                JE = XE[pE * EE.size * ME + CE * ME + 2];
              isNaN(PE) && (PE = 0), isNaN(oE) && (oE = 0), isNaN(JE) && (JE = 0), 0 === EE.type && (PE /= 255, oE /= 255, JE /= 255), EE.gammaSpace && (PE = Math.pow((0, OE.c)(PE), lE.h), oE = Math.pow((0, OE.c)(oE), lE.h), JE = Math.pow((0, OE.c)(JE), lE.h));
              const TE = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const EE = Math.max(PE, oE, JE);
                if (EE > TE) {
                  const mE = TE / EE;
                  PE *= mE, oE *= mE, JE *= mE
                }
              } else PE = (0, OE.c)(PE, 0, TE), oE = (0, OE.c)(oE, 0, TE), JE = (0, OE.c)(JE, 0, TE);
              const yE = new UE.c(PE, oE, JE);
              uE.addLight(cE, yE, AE), DE += AE, eE += qE
            }
            LE += CE
          }
        }
        const LE = 6 * (4 * Math.PI) / 6 / DE;
        return uE.scaleInPlace(LE), uE.convertIncidentRadianceToIrradiance(), uE.convertIrradianceToLambertianRadiance(), pE.h.FromHarmonics(uE)
      }
    }
    qE._FileFaces = [new DE("right", new uE.s(1, 0, 0), new uE.s(0, 0, -1), new uE.s(0, -1, 0)), new DE("left", new uE.s(-1, 0, 0), new uE.s(0, 0, 1), new uE.s(0, -1, 0)), new DE("up", new uE.s(0, 1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, 1)), new DE("down", new uE.s(0, -1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, -1)), new DE("front", new uE.s(0, 0, 1), new uE.s(1, 0, 0), new uE.s(0, -1, 0)), new DE("back", new uE.s(0, 0, -1), new uE.s(-1, 0, 0), new uE.s(0, -1, 0))], qE.MAX_HDRI_VALUE = 4096, qE.PRESERVE_CLAMPED_COLORS = !1
  },
  54415: (EE, mE, XE) => {
    XE.d(mE, {
      DDSTools: () => ME
    });
    var uE = XE(43048),
      OE = XE(42898),
      pE = XE(54424),
      lE = XE(43145);
    const UE = 131072,
      DE = 131072;

    function qE(EE) {
      return EE.charCodeAt(0) + (EE.charCodeAt(1) << 8) + (EE.charCodeAt(2) << 16) + (EE.charCodeAt(3) << 24)
    }
    const CE = qE("DXT1"),
      IE = qE("DXT3"),
      cE = qE("DXT5"),
      LE = qE("DX10");
    class ME {
      static GetDDSInfo(EE) {
        const mE = new Int32Array(EE.buffer, EE.byteOffset, 31),
          XE = new Int32Array(EE.buffer, EE.byteOffset, 35);
        let uE = 1;
        mE[2] & UE && (uE = Math.max(1, mE[7]));
        const OE = mE[21],
          pE = OE === LE ? XE[32] : 0;
        let lE = 0;
        switch (OE) {
          case 113:
            lE = 2;
            break;
          case 116:
            lE = 1;
            break;
          case LE:
            if (10 === pE) {
              lE = 2;
              break
            }
            if (2 === pE) {
              lE = 1;
              break
            }
        }
        return {
          width: mE[4],
          height: mE[3],
          mipmapCount: uE,
          isFourCC: 4 === (4 & mE[20]),
          isRGB: 64 === (64 & mE[20]),
          isLuminance: (mE[20] & DE) === DE,
          isCube: 512 === (512 & mE[28]),
          isCompressed: OE === CE || OE === IE || OE === cE,
          dxgiFormat: pE,
          textureType: lE
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
        const UE = new Float32Array(uE),
          DE = new Uint16Array(OE, XE);
        let qE = 0;
        for (let CE = 0; CE < mE; CE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = 4 * (mE + CE * EE);
            UE[qE] = (0, lE.b)(DE[XE]), UE[qE + 1] = (0, lE.b)(DE[XE + 1]), UE[qE + 2] = (0, lE.b)(DE[XE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = pE : UE[qE + 3] = (0, lE.b)(DE[XE + 3]), qE += 4
          }
        return UE
      }
      static _GetHalfFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
        if (ME.StoreLODInAlphaChannel) {
          const UE = new Uint16Array(uE),
            DE = new Uint16Array(OE, XE);
          let qE = 0;
          for (let XE = 0; XE < mE; XE++)
            for (let mE = 0; mE < EE; mE++) {
              const uE = 4 * (mE + XE * EE);
              UE[qE] = DE[uE], UE[qE + 1] = DE[uE + 1], UE[qE + 2] = DE[uE + 2], UE[qE + 3] = (0, lE.f)(pE), qE += 4
            }
          return UE
        }
        return new Uint16Array(OE, XE, uE)
      }
      static _GetFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
        if (ME.StoreLODInAlphaChannel) {
          const lE = new Float32Array(uE),
            UE = new Float32Array(OE, XE);
          let DE = 0;
          for (let XE = 0; XE < mE; XE++)
            for (let mE = 0; mE < EE; mE++) {
              const uE = 4 * (mE + XE * EE);
              lE[DE] = UE[uE], lE[DE + 1] = UE[uE + 1], lE[DE + 2] = UE[uE + 2], lE[DE + 3] = pE, DE += 4
            }
          return lE
        }
        return new Float32Array(OE, XE, uE)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
        const UE = new Uint16Array(uE),
          DE = new Float32Array(OE, XE);
        let qE = 0;
        for (let CE = 0; CE < mE; CE++)
          for (let mE = 0; mE < EE; mE++) UE[qE] = (0, lE.f)(DE[qE]), UE[qE + 1] = (0, lE.f)(DE[qE + 1]), UE[qE + 2] = (0, lE.f)(DE[qE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = (0, lE.f)(pE) : UE[qE + 3] = (0, lE.f)(DE[qE + 3]), qE += 4;
        return UE
      }
      static _GetFloatAsUIntRGBAArrayBuffer(EE, mE, XE, OE, pE, lE) {
        const UE = new Uint8Array(OE),
          DE = new Float32Array(pE, XE);
        let qE = 0;
        for (let CE = 0; CE < mE; CE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = 4 * (mE + CE * EE);
            UE[qE] = 255 * (0, uE.c)(DE[XE]), UE[qE + 1] = 255 * (0, uE.c)(DE[XE + 1]), UE[qE + 2] = 255 * (0, uE.c)(DE[XE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = lE : UE[qE + 3] = 255 * (0, uE.c)(DE[XE + 3]), qE += 4
          }
        return UE
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(EE, mE, XE, OE, pE, UE) {
        const DE = new Uint8Array(OE),
          qE = new Uint16Array(pE, XE);
        let CE = 0;
        for (let IE = 0; IE < mE; IE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = 4 * (mE + IE * EE);
            DE[CE] = 255 * (0, uE.c)((0, lE.b)(qE[XE])), DE[CE + 1] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 1])), DE[CE + 2] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 2])), ME.StoreLODInAlphaChannel ? DE[CE + 3] = UE : DE[CE + 3] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 3])), CE += 4
          }
        return DE
      }
      static _GetRGBAArrayBuffer(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        const qE = new Uint8Array(uE),
          CE = new Uint8Array(OE, XE);
        let IE = 0;
        for (let cE = 0; cE < mE; cE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = 4 * (mE + cE * EE);
            qE[IE] = CE[XE + pE], qE[IE + 1] = CE[XE + lE], qE[IE + 2] = CE[XE + UE], qE[IE + 3] = CE[XE + DE], IE += 4
          }
        return qE
      }
      static _ExtractLongWordOrder(EE) {
        return 0 === EE || 255 === EE || -16777216 === EE ? 0 : 1 + ME._ExtractLongWordOrder(EE >> 8)
      }
      static _GetRGBArrayBuffer(EE, mE, XE, uE, OE, pE, lE, UE) {
        const DE = new Uint8Array(uE),
          qE = new Uint8Array(OE, XE);
        let CE = 0;
        for (let IE = 0; IE < mE; IE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = 3 * (mE + IE * EE);
            DE[CE] = qE[XE + pE], DE[CE + 1] = qE[XE + lE], DE[CE + 2] = qE[XE + UE], CE += 3
          }
        return DE
      }
      static _GetLuminanceArrayBuffer(EE, mE, XE, uE, OE) {
        const pE = new Uint8Array(uE),
          lE = new Uint8Array(OE, XE);
        let UE = 0;
        for (let DE = 0; DE < mE; DE++)
          for (let mE = 0; mE < EE; mE++) {
            const XE = mE + DE * EE;
            pE[UE] = lE[XE], UE++
          }
        return pE
      }
      static UploadDDSLevels(EE, mE, XE, uE, lE, DE) {
        let qE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          eE = arguments.length > 7 ? arguments[7] : void 0,
          AE = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          PE = null;
        uE.sphericalPolynomial && (PE = []);
        const oE = !!EE.getCaps().s3tc;
        mE.generateMipMaps = lE;
        const JE = new Int32Array(XE.buffer, XE.byteOffset, 31);
        let TE, yE, bE, HE, hE, jE, zE, QE = 0,
          SE = 0,
          iE = 1;
        if (542327876 !== JE[0]) return void OE.d.Error("Invalid magic number in DDS header");
        if (!uE.isFourCC && !uE.isRGB && !uE.isLuminance) return void OE.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (uE.isCompressed && !oE) return void OE.d.Error("Compressed textures are not supported on this platform.");
        let sE = JE[22];
        HE = JE[1] + 4;
        let RE = !1;
        if (uE.isFourCC) switch (TE = JE[21], TE) {
          case CE:
            iE = 8, SE = 33777;
            break;
          case IE:
            iE = 16, SE = 33778;
            break;
          case cE:
            iE = 16, SE = 33779;
            break;
          case 113:
            RE = !0, sE = 64;
            break;
          case 116:
            RE = !0, sE = 128;
            break;
          case LE: {
            HE += 20;
            let EE = !1;
            switch (uE.dxgiFormat) {
              case 10:
                RE = !0, sE = 64, EE = !0;
                break;
              case 2:
                RE = !0, sE = 128, EE = !0;
                break;
              case 88:
                uE.isRGB = !0, uE.isFourCC = !1, sE = 32, EE = !0
            }
            if (EE) break
          }
          default:
            return void OE.d.Error(["Unsupported FourCC code:", (BE = TE, String.fromCharCode(255 & BE, BE >> 8 & 255, BE >> 16 & 255, BE >> 24 & 255))])
        }
        var BE;
        const fE = ME._ExtractLongWordOrder(JE[23]),
          KE = ME._ExtractLongWordOrder(JE[24]),
          gE = ME._ExtractLongWordOrder(JE[25]),
          WE = ME._ExtractLongWordOrder(JE[26]);
        RE && (SE = EE._getRGBABufferInternalSizedFormat(uE.textureType)), jE = 1, JE[2] & UE && !1 !== lE && (jE = Math.max(1, JE[7]));
        const xE = eE || 0,
          NE = EE.getCaps();
        for (let OE = xE; OE < DE; OE++) {
          for (yE = JE[4], bE = JE[3], zE = 0; zE < jE; ++zE) {
            if (-1 === qE || qE === zE) {
              const pE = -1 === qE ? zE : 0;
              if (!uE.isCompressed && uE.isFourCC) {
                mE.format = 5, QE = yE * bE * 4;
                let uE = null;
                if (EE._badOS || EE._badDesktopOS || !NE.textureHalfFloat && !NE.textureFloat) 128 === sE ? (uE = ME._GetFloatAsUIntRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE), PE && 0 == pE && PE.push(ME._GetFloatRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE))) : 64 === sE && (uE = ME._GetHalfFloatAsUIntRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE), PE && 0 == pE && PE.push(ME._GetHalfFloatAsFloatRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE))), mE.type = 0;
                else {
                  const EE = NE.textureFloat && (AE && NE.textureFloatLinearFiltering || !AE),
                    OE = NE.textureHalfFloat && (AE && NE.textureHalfFloatLinearFiltering || !AE),
                    lE = (128 === sE || 64 === sE && !OE) && EE ? 1 : (64 === sE || 128 === sE && !EE) && OE ? 2 : 0;
                  let UE, DE = null;
                  if (128 === sE) switch (lE) {
                    case 1:
                      UE = ME._GetFloatRGBAArrayBuffer, DE = null;
                      break;
                    case 2:
                      UE = ME._GetFloatAsHalfFloatRGBAArrayBuffer, DE = ME._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      UE = ME._GetFloatAsUIntRGBAArrayBuffer, DE = ME._GetFloatRGBAArrayBuffer
                  } else switch (lE) {
                    case 1:
                      UE = ME._GetHalfFloatAsFloatRGBAArrayBuffer, DE = null;
                      break;
                    case 2:
                      UE = ME._GetHalfFloatRGBAArrayBuffer, DE = ME._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      UE = ME._GetHalfFloatAsUIntRGBAArrayBuffer, DE = ME._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  mE.type = lE, uE = UE(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE), PE && 0 == pE && PE.push(DE ? DE(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE) : uE)
                }
                uE && EE._uploadDataToTextureDirectly(mE, uE, OE, pE)
              } else if (uE.isRGB) mE.type = 0, 24 === sE ? (mE.format = 4, QE = yE * bE * 3, hE = ME._GetRGBArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, fE, KE, gE), EE._uploadDataToTextureDirectly(mE, hE, OE, pE)) : (mE.format = 5, QE = yE * bE * 4, hE = ME._GetRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, fE, KE, gE, WE), EE._uploadDataToTextureDirectly(mE, hE, OE, pE));
              else if (uE.isLuminance) {
                const uE = EE._getUnpackAlignement(),
                  lE = yE;
                QE = Math.floor((yE + uE - 1) / uE) * uE * (bE - 1) + lE, hE = ME._GetLuminanceArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer), mE.format = 1, mE.type = 0, EE._uploadDataToTextureDirectly(mE, hE, OE, pE)
              } else QE = Math.max(4, yE) / 4 * Math.max(4, bE) / 4 * iE, hE = new Uint8Array(XE.buffer, XE.byteOffset + HE, QE), mE.type = 0, EE._uploadCompressedDataToTextureDirectly(mE, SE, yE, bE, hE, OE, pE)
            }
            HE += sE ? yE * bE * (sE / 8) : QE, yE *= .5, bE *= .5, yE = Math.max(1, yE), bE = Math.max(1, bE)
          }
          if (void 0 !== eE) break
        }
        PE && PE.length > 0 ? uE.sphericalPolynomial = pE.b.ConvertCubeMapToSphericalPolynomial({
          size: JE[4],
          right: PE[0],
          left: PE[1],
          up: PE[2],
          down: PE[3],
          front: PE[4],
          back: PE[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : uE.sphericalPolynomial = void 0
      }
    }
    ME.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);