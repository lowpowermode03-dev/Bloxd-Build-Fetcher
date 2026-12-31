export const id = 378;
export const ids = [377, 378];
export const modules = {
  56200: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _DDSTextureLoader: () => XU
    });
    var EU = aU(44453),
      cU = aU(56183);
    class XU {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(UU, pU, aU, XU) {
        const dU = pU.KV();
        let HU, sU = !1,
          hU = 1e3;
        if (Array.isArray(UU))
          for (let EU = 0; EU < UU.length; EU++) {
            const aU = UU[EU];
            HU = cU.DDSTools.GetDDSInfo(aU), pU.width = HU.width, pU.height = HU.height, sU = (HU.isRGB || HU.isLuminance || HU.mipmapCount > 1) && pU.generateMipMaps, dU._unpackFlipY(HU.isCompressed), cU.DDSTools.UploadDDSLevels(dU, pU, aU, HU, sU, 6, -1, EU), HU.isFourCC || 1 !== HU.mipmapCount ? hU = HU.mipmapCount - 1 : dU.generateMipMapsForCubemap(pU)
          } else {
            const XU = UU;
            HU = cU.DDSTools.GetDDSInfo(XU), pU.width = HU.width, pU.height = HU.height, aU && (HU.sphericalPolynomial = new EU.g), sU = (HU.isRGB || HU.isLuminance || HU.mipmapCount > 1) && pU.generateMipMaps, dU._unpackFlipY(HU.isCompressed), cU.DDSTools.UploadDDSLevels(dU, pU, XU, HU, sU, 6), HU.isFourCC || 1 !== HU.mipmapCount ? hU = HU.mipmapCount - 1 : dU.generateMipMapsForCubemap(pU, !1)
          }
        dU._setCubeMapTextureParams(pU, sU, hU), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), XU && XU({
          isDDS: !0,
          width: pU.width,
          info: HU,
          data: UU,
          texture: pU
        })
      }
      loadData(UU, pU, aU) {
        const EU = cU.DDSTools.GetDDSInfo(UU),
          XU = (EU.isRGB || EU.isLuminance || EU.mipmapCount > 1) && pU.generateMipMaps && Math.max(EU.width, EU.height) >> EU.mipmapCount - 1 === 1;
        aU(EU.width, EU.height, XU, EU.isFourCC, (() => {
          cU.DDSTools.UploadDDSLevels(pU.KV(), pU, UU, EU, XU, 1)
        }))
      }
    }
  },
  56185: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(44459),
      cU = aU(44477),
      XU = aU(44453),
      dU = aU(44461),
      HU = aU(44517);
    class sU {
      constructor(UU, pU, aU, EU) {
        this.name = UU, this.worldAxisForNormal = pU, this.worldAxisForFileX = aU, this.worldAxisForFileY = EU
      }
    }
    class hU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.CpU()?.KV().flushFramebuffer();
        const pU = UU.getSize().width,
          aU = UU._sphericalPolynomialTargetSize,
          EU = aU > 0 ? this._NearestPow2Floor(aU) : 0,
          cU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          XU = EU > 0 && EU < pU && cU,
          dU = XU ? Math.max(0, Math.round(Math.log2(pU / EU))) : 0,
          HU = XU ? Math.max(1, Math.floor(pU / Math.pow(2, dU))) : pU,
          sU = UU.readPixels(0, dU, void 0, !1),
          hU = UU.readPixels(1, dU, void 0, !1);
        let DU, vU;
        UU.isRenderTarget ? (DU = UU.readPixels(3, dU, void 0, !1), vU = UU.readPixels(2, dU, void 0, !1)) : (DU = UU.readPixels(2, dU, void 0, !1), vU = UU.readPixels(3, dU, void 0, !1));
        const AU = UU.readPixels(4, dU, void 0, !1),
          nU = UU.readPixels(5, dU, void 0, !1),
          MU = UU.gammaSpace,
          KU = EU > 0 && EU < pU && !XU;
        return new Promise((UU => {
          Promise.all([hU, sU, DU, vU, AU, nU]).then((aU => {
            let [cU, XU, dU, sU, hU, DU] = aU, vU = HU;
            if (KU) {
              const UU = 4;
              cU = this._DownsampleFace(cU, pU, EU, UU), XU = this._DownsampleFace(XU, pU, EU, UU), dU = this._DownsampleFace(dU, pU, EU, UU), sU = this._DownsampleFace(sU, pU, EU, UU), hU = this._DownsampleFace(hU, pU, EU, UU), DU = this._DownsampleFace(DU, pU, EU, UU), vU = EU
            }
            const AU = {
              size: vU,
              right: XU,
              left: cU,
              up: dU,
              down: sU,
              front: hU,
              back: DU,
              format: 5,
              type: cU instanceof Float32Array ? 1 : 0,
              gammaSpace: MU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(AU))
          }))
        }))
      }
      static _AreaElement(UU, pU) {
        return Math.atan2(UU * pU, Math.sqrt(UU * UU + pU * pU + 1))
      }
      static _DownsampleFace(UU, pU, aU, EU) {
        const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          XU = aU * aU * EU,
          dU = new Float32Array(XU),
          HU = pU / aU,
          sU = 1 / (HU * HU);
        for (let DU = 0; DU < aU; DU++) {
          const UU = Math.floor(DU * HU),
            XU = Math.floor((DU + 1) * HU);
          for (let hU = 0; hU < aU; hU++) {
            const vU = Math.floor(hU * HU),
              AU = Math.floor((hU + 1) * HU),
              nU = (DU * aU + hU) * EU;
            for (let aU = 0; aU < EU; aU++) {
              let HU = 0;
              for (let dU = UU; dU < XU; dU++)
                for (let UU = vU; UU < AU; UU++) HU += cU[(dU * pU + UU) * EU + aU];
              dU[nU + aU] = HU * sU
            }
          }
        }
        if (UU instanceof Float32Array) return dU;
        const hU = new(0, UU.constructor)(XU);
        for (let DU = 0; DU < XU; DU++) hU[DU] = dU[DU] + .5 | 0;
        return hU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aU = pU > 0 ? this._NearestPow2Floor(pU) : 0;
        if (aU > 0 && UU.size > aU) {
          const pU = 5 === UU.format ? 4 : 3,
            EU = ["right", "left", "up", "down", "front", "back"],
            cU = {};
          for (const XU of EU) cU[XU] = this._DownsampleFace(UU[XU], UU.size, aU, pU);
          UU = {
            ...UU,
            ...cU,
            size: aU
          }
        }
        const EU = new XU.c;
        let sU = 0;
        const hU = 2 / UU.size,
          DU = hU,
          vU = .5 * hU,
          AU = vU - 1;
        for (let XU = 0; XU < 6; XU++) {
          const pU = this._FileFaces[XU],
            aU = UU[pU.name];
          let nU = AU;
          const MU = 5 === UU.format ? 4 : 3;
          for (let XU = 0; XU < UU.size; XU++) {
            let KU = AU;
            for (let DU = 0; DU < UU.size; DU++) {
              const AU = pU.worldAxisForFileX.scale(KU).add(pU.worldAxisForFileY.scale(nU)).add(pU.worldAxisForNormal);
              AU.normalize();
              const VU = this._AreaElement(KU - vU, nU - vU) - this._AreaElement(KU - vU, nU + vU) - this._AreaElement(KU + vU, nU - vU) + this._AreaElement(KU + vU, nU + vU);
              let bU = aU[XU * UU.size * MU + DU * MU + 0],
                CU = aU[XU * UU.size * MU + DU * MU + 1],
                rU = aU[XU * UU.size * MU + DU * MU + 2];
              isNaN(bU) && (bU = 0), isNaN(CU) && (CU = 0), isNaN(rU) && (rU = 0), 0 === UU.type && (bU /= 255, CU /= 255, rU /= 255), UU.gammaSpace && (bU = Math.pow((0, cU.d)(bU), dU.l), CU = Math.pow((0, cU.d)(CU), dU.l), rU = Math.pow((0, cU.d)(rU), dU.l));
              const TU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(bU, CU, rU);
                if (UU > TU) {
                  const pU = TU / UU;
                  bU *= pU, CU *= pU, rU *= pU
                }
              } else bU = (0, cU.d)(bU, 0, TU), CU = (0, cU.d)(CU, 0, TU), rU = (0, cU.d)(rU, 0, TU);
              const fU = new HU.d(bU, CU, rU);
              EU.addLight(AU, fU, VU), sU += VU, KU += hU
            }
            nU += DU
          }
        }
        const nU = 6 * (4 * Math.PI) / 6 / sU;
        return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
      }
    }
    hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, -1)), new sU("front", new EU.t(0, 0, 1), new EU.t(1, 0, 0), new EU.t(0, -1, 0)), new sU("back", new EU.t(0, 0, -1), new EU.t(-1, 0, 0), new EU.t(0, -1, 0))], hU.MAX_HDRI_VALUE = 4096, hU.PRESERVE_CLAMPED_COLORS = !1
  },
  56183: (UU, pU, aU) => {
    aU.d(pU, {
      DDSTools: () => MU
    });
    var EU = aU(44477),
      cU = aU(44317),
      XU = aU(56185),
      dU = aU(44557);
    const HU = 131072,
      sU = 131072;

    function hU(UU) {
      return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
    }
    const DU = hU("DXT1"),
      vU = hU("DXT3"),
      AU = hU("DXT5"),
      nU = hU("DX10");
    class MU {
      static GetDDSInfo(UU) {
        const pU = new Int32Array(UU.buffer, UU.byteOffset, 31),
          aU = new Int32Array(UU.buffer, UU.byteOffset, 35);
        let EU = 1;
        pU[2] & HU && (EU = Math.max(1, pU[7]));
        const cU = pU[21],
          XU = cU === nU ? aU[32] : 0;
        let dU = 0;
        switch (cU) {
          case 113:
            dU = 2;
            break;
          case 116:
            dU = 1;
            break;
          case nU:
            if (10 === XU) {
              dU = 2;
              break
            }
            if (2 === XU) {
              dU = 1;
              break
            }
        }
        return {
          width: pU[4],
          height: pU[3],
          mipmapCount: EU,
          isFourCC: 4 === (4 & pU[20]),
          isRGB: 64 === (64 & pU[20]),
          isLuminance: (pU[20] & sU) === sU,
          isCube: 512 === (512 & pU[28]),
          isCompressed: cU === DU || cU === vU || cU === AU,
          dxgiFormat: XU,
          textureType: dU
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
        const HU = new Float32Array(EU),
          sU = new Uint16Array(cU, aU);
        let hU = 0;
        for (let DU = 0; DU < pU; DU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = 4 * (pU + DU * UU);
            HU[hU] = (0, dU.c)(sU[aU]), HU[hU + 1] = (0, dU.c)(sU[aU + 1]), HU[hU + 2] = (0, dU.c)(sU[aU + 2]), MU.StoreLODInAlphaChannel ? HU[hU + 3] = XU : HU[hU + 3] = (0, dU.c)(sU[aU + 3]), hU += 4
          }
        return HU
      }
      static _GetHalfFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
        if (MU.StoreLODInAlphaChannel) {
          const HU = new Uint16Array(EU),
            sU = new Uint16Array(cU, aU);
          let hU = 0;
          for (let aU = 0; aU < pU; aU++)
            for (let pU = 0; pU < UU; pU++) {
              const EU = 4 * (pU + aU * UU);
              HU[hU] = sU[EU], HU[hU + 1] = sU[EU + 1], HU[hU + 2] = sU[EU + 2], HU[hU + 3] = (0, dU.f)(XU), hU += 4
            }
          return HU
        }
        return new Uint16Array(cU, aU, EU)
      }
      static _GetFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
        if (MU.StoreLODInAlphaChannel) {
          const dU = new Float32Array(EU),
            HU = new Float32Array(cU, aU);
          let sU = 0;
          for (let aU = 0; aU < pU; aU++)
            for (let pU = 0; pU < UU; pU++) {
              const EU = 4 * (pU + aU * UU);
              dU[sU] = HU[EU], dU[sU + 1] = HU[EU + 1], dU[sU + 2] = HU[EU + 2], dU[sU + 3] = XU, sU += 4
            }
          return dU
        }
        return new Float32Array(cU, aU, EU)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
        const HU = new Uint16Array(EU),
          sU = new Float32Array(cU, aU);
        let hU = 0;
        for (let DU = 0; DU < pU; DU++)
          for (let pU = 0; pU < UU; pU++) HU[hU] = (0, dU.f)(sU[hU]), HU[hU + 1] = (0, dU.f)(sU[hU + 1]), HU[hU + 2] = (0, dU.f)(sU[hU + 2]), MU.StoreLODInAlphaChannel ? HU[hU + 3] = (0, dU.f)(XU) : HU[hU + 3] = (0, dU.f)(sU[hU + 3]), hU += 4;
        return HU
      }
      static _GetFloatAsUIntRGBAArrayBuffer(UU, pU, aU, cU, XU, dU) {
        const HU = new Uint8Array(cU),
          sU = new Float32Array(XU, aU);
        let hU = 0;
        for (let DU = 0; DU < pU; DU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = 4 * (pU + DU * UU);
            HU[hU] = 255 * (0, EU.d)(sU[aU]), HU[hU + 1] = 255 * (0, EU.d)(sU[aU + 1]), HU[hU + 2] = 255 * (0, EU.d)(sU[aU + 2]), MU.StoreLODInAlphaChannel ? HU[hU + 3] = dU : HU[hU + 3] = 255 * (0, EU.d)(sU[aU + 3]), hU += 4
          }
        return HU
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(UU, pU, aU, cU, XU, HU) {
        const sU = new Uint8Array(cU),
          hU = new Uint16Array(XU, aU);
        let DU = 0;
        for (let vU = 0; vU < pU; vU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = 4 * (pU + vU * UU);
            sU[DU] = 255 * (0, EU.d)((0, dU.c)(hU[aU])), sU[DU + 1] = 255 * (0, EU.d)((0, dU.c)(hU[aU + 1])), sU[DU + 2] = 255 * (0, EU.d)((0, dU.c)(hU[aU + 2])), MU.StoreLODInAlphaChannel ? sU[DU + 3] = HU : sU[DU + 3] = 255 * (0, EU.d)((0, dU.c)(hU[aU + 3])), DU += 4
          }
        return sU
      }
      static _GetRGBAArrayBuffer(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        const hU = new Uint8Array(EU),
          DU = new Uint8Array(cU, aU);
        let vU = 0;
        for (let AU = 0; AU < pU; AU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = 4 * (pU + AU * UU);
            hU[vU] = DU[aU + XU], hU[vU + 1] = DU[aU + dU], hU[vU + 2] = DU[aU + HU], hU[vU + 3] = DU[aU + sU], vU += 4
          }
        return hU
      }
      static _ExtractLongWordOrder(UU) {
        return 0 === UU || 255 === UU || -16777216 === UU ? 0 : 1 + MU._ExtractLongWordOrder(UU >> 8)
      }
      static _GetRGBArrayBuffer(UU, pU, aU, EU, cU, XU, dU, HU) {
        const sU = new Uint8Array(EU),
          hU = new Uint8Array(cU, aU);
        let DU = 0;
        for (let vU = 0; vU < pU; vU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = 3 * (pU + vU * UU);
            sU[DU] = hU[aU + XU], sU[DU + 1] = hU[aU + dU], sU[DU + 2] = hU[aU + HU], DU += 3
          }
        return sU
      }
      static _GetLuminanceArrayBuffer(UU, pU, aU, EU, cU) {
        const XU = new Uint8Array(EU),
          dU = new Uint8Array(cU, aU);
        let HU = 0;
        for (let sU = 0; sU < pU; sU++)
          for (let pU = 0; pU < UU; pU++) {
            const aU = pU + sU * UU;
            XU[HU] = dU[aU], HU++
          }
        return XU
      }
      static UploadDDSLevels(UU, pU, aU, EU, dU, sU) {
        let hU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          KU = arguments.length > 7 ? arguments[7] : void 0,
          VU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          bU = null;
        EU.sphericalPolynomial && (bU = []);
        const CU = !!UU.getCaps().s3tc;
        pU.generateMipMaps = dU;
        const rU = new Int32Array(aU.buffer, aU.byteOffset, 31);
        let TU, fU, WU, qU, lU, RU, FU, PU = 0,
          IU = 0,
          ZU = 1;
        if (542327876 !== rU[0]) return void cU.b.Error("Invalid magic number in DDS header");
        if (!EU.isFourCC && !EU.isRGB && !EU.isLuminance) return void cU.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (EU.isCompressed && !CU) return void cU.b.Error("Compressed textures are not supported on this platform.");
        let xU = rU[22];
        qU = rU[1] + 4;
        let zU = !1;
        if (EU.isFourCC) switch (TU = rU[21], TU) {
          case DU:
            ZU = 8, IU = 33777;
            break;
          case vU:
            ZU = 16, IU = 33778;
            break;
          case AU:
            ZU = 16, IU = 33779;
            break;
          case 113:
            zU = !0, xU = 64;
            break;
          case 116:
            zU = !0, xU = 128;
            break;
          case nU: {
            qU += 20;
            let UU = !1;
            switch (EU.dxgiFormat) {
              case 10:
                zU = !0, xU = 64, UU = !0;
                break;
              case 2:
                zU = !0, xU = 128, UU = !0;
                break;
              case 88:
                EU.isRGB = !0, EU.isFourCC = !1, xU = 32, UU = !0
            }
            if (UU) break
          }
          default:
            return void cU.b.Error(["Unsupported FourCC code:", (BU = TU, String.fromCharCode(255 & BU, BU >> 8 & 255, BU >> 16 & 255, BU >> 24 & 255))])
        }
        var BU;
        const uU = MU._ExtractLongWordOrder(rU[23]),
          YU = MU._ExtractLongWordOrder(rU[24]),
          NU = MU._ExtractLongWordOrder(rU[25]),
          LU = MU._ExtractLongWordOrder(rU[26]);
        zU && (IU = UU._getRGBABufferInternalSizedFormat(EU.textureType)), RU = 1, rU[2] & HU && !1 !== dU && (RU = Math.max(1, rU[7]));
        const GU = KU || 0,
          SU = UU.getCaps();
        for (let cU = GU; cU < sU; cU++) {
          for (fU = rU[4], WU = rU[3], FU = 0; FU < RU; ++FU) {
            if (-1 === hU || hU === FU) {
              const XU = -1 === hU ? FU : 0;
              if (!EU.isCompressed && EU.isFourCC) {
                pU.format = 5, PU = fU * WU * 4;
                let EU = null;
                if (UU._badOS || UU._badDesktopOS || !SU.textureHalfFloat && !SU.textureFloat) 128 === xU ? (EU = MU._GetFloatAsUIntRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU), bU && 0 == XU && bU.push(MU._GetFloatRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU))) : 64 === xU && (EU = MU._GetHalfFloatAsUIntRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU), bU && 0 == XU && bU.push(MU._GetHalfFloatAsFloatRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU))), pU.type = 0;
                else {
                  const UU = SU.textureFloat && (VU && SU.textureFloatLinearFiltering || !VU),
                    cU = SU.textureHalfFloat && (VU && SU.textureHalfFloatLinearFiltering || !VU),
                    dU = (128 === xU || 64 === xU && !cU) && UU ? 1 : (64 === xU || 128 === xU && !UU) && cU ? 2 : 0;
                  let HU, sU = null;
                  if (128 === xU) switch (dU) {
                    case 1:
                      HU = MU._GetFloatRGBAArrayBuffer, sU = null;
                      break;
                    case 2:
                      HU = MU._GetFloatAsHalfFloatRGBAArrayBuffer, sU = MU._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      HU = MU._GetFloatAsUIntRGBAArrayBuffer, sU = MU._GetFloatRGBAArrayBuffer
                  } else switch (dU) {
                    case 1:
                      HU = MU._GetHalfFloatAsFloatRGBAArrayBuffer, sU = null;
                      break;
                    case 2:
                      HU = MU._GetHalfFloatRGBAArrayBuffer, sU = MU._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      HU = MU._GetHalfFloatAsUIntRGBAArrayBuffer, sU = MU._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  pU.type = dU, EU = HU(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU), bU && 0 == XU && bU.push(sU ? sU(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU) : EU)
                }
                EU && UU._uploadDataToTextureDirectly(pU, EU, cU, XU)
              } else if (EU.isRGB) pU.type = 0, 24 === xU ? (pU.format = 4, PU = fU * WU * 3, lU = MU._GetRGBArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, uU, YU, NU), UU._uploadDataToTextureDirectly(pU, lU, cU, XU)) : (pU.format = 5, PU = fU * WU * 4, lU = MU._GetRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, uU, YU, NU, LU), UU._uploadDataToTextureDirectly(pU, lU, cU, XU));
              else if (EU.isLuminance) {
                const EU = UU._getUnpackAlignement(),
                  dU = fU;
                PU = Math.floor((fU + EU - 1) / EU) * EU * (WU - 1) + dU, lU = MU._GetLuminanceArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer), pU.format = 1, pU.type = 0, UU._uploadDataToTextureDirectly(pU, lU, cU, XU)
              } else PU = Math.max(4, fU) / 4 * Math.max(4, WU) / 4 * ZU, lU = new Uint8Array(aU.buffer, aU.byteOffset + qU, PU), pU.type = 0, UU._uploadCompressedDataToTextureDirectly(pU, IU, fU, WU, lU, cU, XU)
            }
            qU += xU ? fU * WU * (xU / 8) : PU, fU *= .5, WU *= .5, fU = Math.max(1, fU), WU = Math.max(1, WU)
          }
          if (void 0 !== KU) break
        }
        bU && bU.length > 0 ? EU.sphericalPolynomial = XU.b.ConvertCubeMapToSphericalPolynomial({
          size: rU[4],
          right: bU[0],
          left: bU[1],
          up: bU[2],
          down: bU[3],
          front: bU[4],
          back: bU[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : EU.sphericalPolynomial = void 0
      }
    }
    MU.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);