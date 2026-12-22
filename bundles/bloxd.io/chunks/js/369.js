export const id = 369;
export const ids = [368, 369];
export const modules = {
  55021: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _DDSTextureLoader: () => UF
    });
    var EF = yF(43555),
      VF = yF(55005);
    class UF {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(FF, LF, yF, UF) {
        const ZF = LF.pG();
        let pF, uF = !1,
          HF = 1e3;
        if (Array.isArray(FF))
          for (let EF = 0; EF < FF.length; EF++) {
            const yF = FF[EF];
            pF = VF.DDSTools.GetDDSInfo(yF), LF.width = pF.width, LF.height = pF.height, uF = (pF.isRGB || pF.isLuminance || pF.mipmapCount > 1) && LF.generateMipMaps, ZF._unpackFlipY(pF.isCompressed), VF.DDSTools.UploadDDSLevels(ZF, LF, yF, pF, uF, 6, -1, EF), pF.isFourCC || 1 !== pF.mipmapCount ? HF = pF.mipmapCount - 1 : ZF.generateMipMapsForCubemap(LF)
          } else {
            const UF = FF;
            pF = VF.DDSTools.GetDDSInfo(UF), LF.width = pF.width, LF.height = pF.height, yF && (pF.sphericalPolynomial = new EF.d), uF = (pF.isRGB || pF.isLuminance || pF.mipmapCount > 1) && LF.generateMipMaps, ZF._unpackFlipY(pF.isCompressed), VF.DDSTools.UploadDDSLevels(ZF, LF, UF, pF, uF, 6), pF.isFourCC || 1 !== pF.mipmapCount ? HF = pF.mipmapCount - 1 : ZF.generateMipMapsForCubemap(LF, !1)
          }
        ZF._setCubeMapTextureParams(LF, uF, HF), LF.isReady = !0, LF.onLoadedObservable.notifyObservers(LF), LF.onLoadedObservable.clear(), UF && UF({
          isDDS: !0,
          width: LF.width,
          info: pF,
          data: FF,
          texture: LF
        })
      }
      loadData(FF, LF, yF) {
        const EF = VF.DDSTools.GetDDSInfo(FF),
          UF = (EF.isRGB || EF.isLuminance || EF.mipmapCount > 1) && LF.generateMipMaps && Math.max(EF.width, EF.height) >> EF.mipmapCount - 1 === 1;
        yF(EF.width, EF.height, UF, EF.isFourCC, (() => {
          VF.DDSTools.UploadDDSLevels(LF.pG(), LF, FF, EF, UF, 1)
        }))
      }
    }
  },
  55011: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(43564),
      VF = yF(43583),
      UF = yF(43555),
      ZF = yF(43571),
      pF = yF(43644);
    class uF {
      constructor(FF, LF, yF, EF) {
        this.name = FF, this.worldAxisForNormal = LF, this.worldAxisForFileX = yF, this.worldAxisForFileY = EF
      }
    }
    class HF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.WyF()?.pG().flushFramebuffer();
        const LF = FF.getSize().width,
          yF = FF._sphericalPolynomialTargetSize,
          EF = yF > 0 ? this._NearestPow2Floor(yF) : 0,
          VF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          UF = EF > 0 && EF < LF && VF,
          ZF = UF ? Math.max(0, Math.round(Math.log2(LF / EF))) : 0,
          pF = UF ? Math.max(1, Math.floor(LF / Math.pow(2, ZF))) : LF,
          uF = FF.readPixels(0, ZF, void 0, !1),
          HF = FF.readPixels(1, ZF, void 0, !1);
        let NF, rF;
        FF.isRenderTarget ? (NF = FF.readPixels(3, ZF, void 0, !1), rF = FF.readPixels(2, ZF, void 0, !1)) : (NF = FF.readPixels(2, ZF, void 0, !1), rF = FF.readPixels(3, ZF, void 0, !1));
        const AF = FF.readPixels(4, ZF, void 0, !1),
          CF = FF.readPixels(5, ZF, void 0, !1),
          JF = FF.gammaSpace,
          GF = EF > 0 && EF < LF && !UF;
        return new Promise((FF => {
          Promise.all([HF, uF, NF, rF, AF, CF]).then((yF => {
            let [VF, UF, ZF, uF, HF, NF] = yF, rF = pF;
            if (GF) {
              const FF = 4;
              VF = this._DownsampleFace(VF, LF, EF, FF), UF = this._DownsampleFace(UF, LF, EF, FF), ZF = this._DownsampleFace(ZF, LF, EF, FF), uF = this._DownsampleFace(uF, LF, EF, FF), HF = this._DownsampleFace(HF, LF, EF, FF), NF = this._DownsampleFace(NF, LF, EF, FF), rF = EF
            }
            const AF = {
              size: rF,
              right: UF,
              left: VF,
              up: ZF,
              down: uF,
              front: HF,
              back: NF,
              format: 5,
              type: VF instanceof Float32Array ? 1 : 0,
              gammaSpace: JF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(AF))
          }))
        }))
      }
      static _AreaElement(FF, LF) {
        return Math.atan2(FF * LF, Math.sqrt(FF * FF + LF * LF + 1))
      }
      static _DownsampleFace(FF, LF, yF, EF) {
        const VF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          UF = yF * yF * EF,
          ZF = new Float32Array(UF),
          pF = LF / yF,
          uF = 1 / (pF * pF);
        for (let NF = 0; NF < yF; NF++) {
          const FF = Math.floor(NF * pF),
            UF = Math.floor((NF + 1) * pF);
          for (let HF = 0; HF < yF; HF++) {
            const rF = Math.floor(HF * pF),
              AF = Math.floor((HF + 1) * pF),
              CF = (NF * yF + HF) * EF;
            for (let yF = 0; yF < EF; yF++) {
              let pF = 0;
              for (let ZF = FF; ZF < UF; ZF++)
                for (let FF = rF; FF < AF; FF++) pF += VF[(ZF * LF + FF) * EF + yF];
              ZF[CF + yF] = pF * uF
            }
          }
        }
        if (FF instanceof Float32Array) return ZF;
        const HF = new(0, FF.constructor)(UF);
        for (let NF = 0; NF < UF; NF++) HF[NF] = ZF[NF] + .5 | 0;
        return HF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const yF = LF > 0 ? this._NearestPow2Floor(LF) : 0;
        if (yF > 0 && FF.size > yF) {
          const LF = 5 === FF.format ? 4 : 3,
            EF = ["right", "left", "up", "down", "front", "back"],
            VF = {};
          for (const UF of EF) VF[UF] = this._DownsampleFace(FF[UF], FF.size, yF, LF);
          FF = {
            ...FF,
            ...VF,
            size: yF
          }
        }
        const EF = new UF.c;
        let uF = 0;
        const HF = 2 / FF.size,
          NF = HF,
          rF = .5 * HF,
          AF = rF - 1;
        for (let UF = 0; UF < 6; UF++) {
          const LF = this._FileFaces[UF],
            yF = FF[LF.name];
          let CF = AF;
          const JF = 5 === FF.format ? 4 : 3;
          for (let UF = 0; UF < FF.size; UF++) {
            let GF = AF;
            for (let NF = 0; NF < FF.size; NF++) {
              const AF = LF.worldAxisForFileX.scale(GF).add(LF.worldAxisForFileY.scale(CF)).add(LF.worldAxisForNormal);
              AF.normalize();
              const eF = this._AreaElement(GF - rF, CF - rF) - this._AreaElement(GF - rF, CF + rF) - this._AreaElement(GF + rF, CF - rF) + this._AreaElement(GF + rF, CF + rF);
              let bF = yF[UF * FF.size * JF + NF * JF + 0],
                vF = yF[UF * FF.size * JF + NF * JF + 1],
                QF = yF[UF * FF.size * JF + NF * JF + 2];
              isNaN(bF) && (bF = 0), isNaN(vF) && (vF = 0), isNaN(QF) && (QF = 0), 0 === FF.type && (bF /= 255, vF /= 255, QF /= 255), FF.gammaSpace && (bF = Math.pow((0, VF.c)(bF), ZF.k), vF = Math.pow((0, VF.c)(vF), ZF.k), QF = Math.pow((0, VF.c)(QF), ZF.k));
              const MF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(bF, vF, QF);
                if (FF > MF) {
                  const LF = MF / FF;
                  bF *= LF, vF *= LF, QF *= LF
                }
              } else bF = (0, VF.c)(bF, 0, MF), vF = (0, VF.c)(vF, 0, MF), QF = (0, VF.c)(QF, 0, MF);
              const wF = new pF.c(bF, vF, QF);
              EF.addLight(AF, wF, eF), uF += eF, GF += HF
            }
            CF += NF
          }
        }
        const CF = 6 * (4 * Math.PI) / 6 / uF;
        return EF.scaleInPlace(CF), EF.convertIncidentRadianceToIrradiance(), EF.convertIrradianceToLambertianRadiance(), UF.d.FromHarmonics(EF)
      }
    }
    HF._FileFaces = [new uF("right", new EF.t(1, 0, 0), new EF.t(0, 0, -1), new EF.t(0, -1, 0)), new uF("left", new EF.t(-1, 0, 0), new EF.t(0, 0, 1), new EF.t(0, -1, 0)), new uF("up", new EF.t(0, 1, 0), new EF.t(1, 0, 0), new EF.t(0, 0, 1)), new uF("down", new EF.t(0, -1, 0), new EF.t(1, 0, 0), new EF.t(0, 0, -1)), new uF("front", new EF.t(0, 0, 1), new EF.t(1, 0, 0), new EF.t(0, -1, 0)), new uF("back", new EF.t(0, 0, -1), new EF.t(-1, 0, 0), new EF.t(0, -1, 0))], HF.MAX_HDRI_VALUE = 4096, HF.PRESERVE_CLAMPED_COLORS = !1
  },
  55005: (FF, LF, yF) => {
    yF.d(LF, {
      DDSTools: () => JF
    });
    var EF = yF(43583),
      VF = yF(43426),
      UF = yF(55011),
      ZF = yF(43665);
    const pF = 131072,
      uF = 131072;

    function HF(FF) {
      return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
    }
    const NF = HF("DXT1"),
      rF = HF("DXT3"),
      AF = HF("DXT5"),
      CF = HF("DX10");
    class JF {
      static GetDDSInfo(FF) {
        const LF = new Int32Array(FF.buffer, FF.byteOffset, 31),
          yF = new Int32Array(FF.buffer, FF.byteOffset, 35);
        let EF = 1;
        LF[2] & pF && (EF = Math.max(1, LF[7]));
        const VF = LF[21],
          UF = VF === CF ? yF[32] : 0;
        let ZF = 0;
        switch (VF) {
          case 113:
            ZF = 2;
            break;
          case 116:
            ZF = 1;
            break;
          case CF:
            if (10 === UF) {
              ZF = 2;
              break
            }
            if (2 === UF) {
              ZF = 1;
              break
            }
        }
        return {
          width: LF[4],
          height: LF[3],
          mipmapCount: EF,
          isFourCC: 4 === (4 & LF[20]),
          isRGB: 64 === (64 & LF[20]),
          isLuminance: (LF[20] & uF) === uF,
          isCube: 512 === (512 & LF[28]),
          isCompressed: VF === NF || VF === rF || VF === AF,
          dxgiFormat: UF,
          textureType: ZF
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, LF, yF, EF, VF, UF) {
        const pF = new Float32Array(EF),
          uF = new Uint16Array(VF, yF);
        let HF = 0;
        for (let NF = 0; NF < LF; NF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = 4 * (LF + NF * FF);
            pF[HF] = (0, ZF.c)(uF[yF]), pF[HF + 1] = (0, ZF.c)(uF[yF + 1]), pF[HF + 2] = (0, ZF.c)(uF[yF + 2]), JF.StoreLODInAlphaChannel ? pF[HF + 3] = UF : pF[HF + 3] = (0, ZF.c)(uF[yF + 3]), HF += 4
          }
        return pF
      }
      static _GetHalfFloatRGBAArrayBuffer(FF, LF, yF, EF, VF, UF) {
        if (JF.StoreLODInAlphaChannel) {
          const pF = new Uint16Array(EF),
            uF = new Uint16Array(VF, yF);
          let HF = 0;
          for (let yF = 0; yF < LF; yF++)
            for (let LF = 0; LF < FF; LF++) {
              const EF = 4 * (LF + yF * FF);
              pF[HF] = uF[EF], pF[HF + 1] = uF[EF + 1], pF[HF + 2] = uF[EF + 2], pF[HF + 3] = (0, ZF.h)(UF), HF += 4
            }
          return pF
        }
        return new Uint16Array(VF, yF, EF)
      }
      static _GetFloatRGBAArrayBuffer(FF, LF, yF, EF, VF, UF) {
        if (JF.StoreLODInAlphaChannel) {
          const ZF = new Float32Array(EF),
            pF = new Float32Array(VF, yF);
          let uF = 0;
          for (let yF = 0; yF < LF; yF++)
            for (let LF = 0; LF < FF; LF++) {
              const EF = 4 * (LF + yF * FF);
              ZF[uF] = pF[EF], ZF[uF + 1] = pF[EF + 1], ZF[uF + 2] = pF[EF + 2], ZF[uF + 3] = UF, uF += 4
            }
          return ZF
        }
        return new Float32Array(VF, yF, EF)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, LF, yF, EF, VF, UF) {
        const pF = new Uint16Array(EF),
          uF = new Float32Array(VF, yF);
        let HF = 0;
        for (let NF = 0; NF < LF; NF++)
          for (let LF = 0; LF < FF; LF++) pF[HF] = (0, ZF.h)(uF[HF]), pF[HF + 1] = (0, ZF.h)(uF[HF + 1]), pF[HF + 2] = (0, ZF.h)(uF[HF + 2]), JF.StoreLODInAlphaChannel ? pF[HF + 3] = (0, ZF.h)(UF) : pF[HF + 3] = (0, ZF.h)(uF[HF + 3]), HF += 4;
        return pF
      }
      static _GetFloatAsUIntRGBAArrayBuffer(FF, LF, yF, VF, UF, ZF) {
        const pF = new Uint8Array(VF),
          uF = new Float32Array(UF, yF);
        let HF = 0;
        for (let NF = 0; NF < LF; NF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = 4 * (LF + NF * FF);
            pF[HF] = 255 * (0, EF.c)(uF[yF]), pF[HF + 1] = 255 * (0, EF.c)(uF[yF + 1]), pF[HF + 2] = 255 * (0, EF.c)(uF[yF + 2]), JF.StoreLODInAlphaChannel ? pF[HF + 3] = ZF : pF[HF + 3] = 255 * (0, EF.c)(uF[yF + 3]), HF += 4
          }
        return pF
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, LF, yF, VF, UF, pF) {
        const uF = new Uint8Array(VF),
          HF = new Uint16Array(UF, yF);
        let NF = 0;
        for (let rF = 0; rF < LF; rF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = 4 * (LF + rF * FF);
            uF[NF] = 255 * (0, EF.c)((0, ZF.c)(HF[yF])), uF[NF + 1] = 255 * (0, EF.c)((0, ZF.c)(HF[yF + 1])), uF[NF + 2] = 255 * (0, EF.c)((0, ZF.c)(HF[yF + 2])), JF.StoreLODInAlphaChannel ? uF[NF + 3] = pF : uF[NF + 3] = 255 * (0, EF.c)((0, ZF.c)(HF[yF + 3])), NF += 4
          }
        return uF
      }
      static _GetRGBAArrayBuffer(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        const HF = new Uint8Array(EF),
          NF = new Uint8Array(VF, yF);
        let rF = 0;
        for (let AF = 0; AF < LF; AF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = 4 * (LF + AF * FF);
            HF[rF] = NF[yF + UF], HF[rF + 1] = NF[yF + ZF], HF[rF + 2] = NF[yF + pF], HF[rF + 3] = NF[yF + uF], rF += 4
          }
        return HF
      }
      static _ExtractLongWordOrder(FF) {
        return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + JF._ExtractLongWordOrder(FF >> 8)
      }
      static _GetRGBArrayBuffer(FF, LF, yF, EF, VF, UF, ZF, pF) {
        const uF = new Uint8Array(EF),
          HF = new Uint8Array(VF, yF);
        let NF = 0;
        for (let rF = 0; rF < LF; rF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = 3 * (LF + rF * FF);
            uF[NF] = HF[yF + UF], uF[NF + 1] = HF[yF + ZF], uF[NF + 2] = HF[yF + pF], NF += 3
          }
        return uF
      }
      static _GetLuminanceArrayBuffer(FF, LF, yF, EF, VF) {
        const UF = new Uint8Array(EF),
          ZF = new Uint8Array(VF, yF);
        let pF = 0;
        for (let uF = 0; uF < LF; uF++)
          for (let LF = 0; LF < FF; LF++) {
            const yF = LF + uF * FF;
            UF[pF] = ZF[yF], pF++
          }
        return UF
      }
      static UploadDDSLevels(FF, LF, yF, EF, ZF, uF) {
        let HF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          GF = arguments.length > 7 ? arguments[7] : void 0,
          eF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          bF = null;
        EF.sphericalPolynomial && (bF = []);
        const vF = !!FF.getCaps().s3tc;
        LF.generateMipMaps = ZF;
        const QF = new Int32Array(yF.buffer, yF.byteOffset, 31);
        let MF, wF, aF, RF, qF, gF, fF, tF = 0,
          XF = 0,
          kF = 1;
        if (542327876 !== QF[0]) return void VF.b.Error("Invalid magic number in DDS header");
        if (!EF.isFourCC && !EF.isRGB && !EF.isLuminance) return void VF.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (EF.isCompressed && !vF) return void VF.b.Error("Compressed textures are not supported on this platform.");
        let PF = QF[22];
        RF = QF[1] + 4;
        let nF = !1;
        if (EF.isFourCC) switch (MF = QF[21], MF) {
          case NF:
            kF = 8, XF = 33777;
            break;
          case rF:
            kF = 16, XF = 33778;
            break;
          case AF:
            kF = 16, XF = 33779;
            break;
          case 113:
            nF = !0, PF = 64;
            break;
          case 116:
            nF = !0, PF = 128;
            break;
          case CF: {
            RF += 20;
            let FF = !1;
            switch (EF.dxgiFormat) {
              case 10:
                nF = !0, PF = 64, FF = !0;
                break;
              case 2:
                nF = !0, PF = 128, FF = !0;
                break;
              case 88:
                EF.isRGB = !0, EF.isFourCC = !1, PF = 32, FF = !0
            }
            if (FF) break
          }
          default:
            return void VF.b.Error(["Unsupported FourCC code:", (IF = MF, String.fromCharCode(255 & IF, IF >> 8 & 255, IF >> 16 & 255, IF >> 24 & 255))])
        }
        var IF;
        const DF = JF._ExtractLongWordOrder(QF[23]),
          WF = JF._ExtractLongWordOrder(QF[24]),
          KF = JF._ExtractLongWordOrder(QF[25]),
          cF = JF._ExtractLongWordOrder(QF[26]);
        nF && (XF = FF._getRGBABufferInternalSizedFormat(EF.textureType)), gF = 1, QF[2] & pF && !1 !== ZF && (gF = Math.max(1, QF[7]));
        const mF = GF || 0,
          hF = FF.getCaps();
        for (let VF = mF; VF < uF; VF++) {
          for (wF = QF[4], aF = QF[3], fF = 0; fF < gF; ++fF) {
            if (-1 === HF || HF === fF) {
              const UF = -1 === HF ? fF : 0;
              if (!EF.isCompressed && EF.isFourCC) {
                LF.format = 5, tF = wF * aF * 4;
                let EF = null;
                if (FF._badOS || FF._badDesktopOS || !hF.textureHalfFloat && !hF.textureFloat) 128 === PF ? (EF = JF._GetFloatAsUIntRGBAArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF), bF && 0 == UF && bF.push(JF._GetFloatRGBAArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF))) : 64 === PF && (EF = JF._GetHalfFloatAsUIntRGBAArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF), bF && 0 == UF && bF.push(JF._GetHalfFloatAsFloatRGBAArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF))), LF.type = 0;
                else {
                  const FF = hF.textureFloat && (eF && hF.textureFloatLinearFiltering || !eF),
                    VF = hF.textureHalfFloat && (eF && hF.textureHalfFloatLinearFiltering || !eF),
                    ZF = (128 === PF || 64 === PF && !VF) && FF ? 1 : (64 === PF || 128 === PF && !FF) && VF ? 2 : 0;
                  let pF, uF = null;
                  if (128 === PF) switch (ZF) {
                    case 1:
                      pF = JF._GetFloatRGBAArrayBuffer, uF = null;
                      break;
                    case 2:
                      pF = JF._GetFloatAsHalfFloatRGBAArrayBuffer, uF = JF._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      pF = JF._GetFloatAsUIntRGBAArrayBuffer, uF = JF._GetFloatRGBAArrayBuffer
                  } else switch (ZF) {
                    case 1:
                      pF = JF._GetHalfFloatAsFloatRGBAArrayBuffer, uF = null;
                      break;
                    case 2:
                      pF = JF._GetHalfFloatRGBAArrayBuffer, uF = JF._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      pF = JF._GetHalfFloatAsUIntRGBAArrayBuffer, uF = JF._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  LF.type = ZF, EF = pF(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF), bF && 0 == UF && bF.push(uF ? uF(wF, aF, yF.byteOffset + RF, tF, yF.buffer, UF) : EF)
                }
                EF && FF._uploadDataToTextureDirectly(LF, EF, VF, UF)
              } else if (EF.isRGB) LF.type = 0, 24 === PF ? (LF.format = 4, tF = wF * aF * 3, qF = JF._GetRGBArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, DF, WF, KF), FF._uploadDataToTextureDirectly(LF, qF, VF, UF)) : (LF.format = 5, tF = wF * aF * 4, qF = JF._GetRGBAArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer, DF, WF, KF, cF), FF._uploadDataToTextureDirectly(LF, qF, VF, UF));
              else if (EF.isLuminance) {
                const EF = FF._getUnpackAlignement(),
                  ZF = wF;
                tF = Math.floor((wF + EF - 1) / EF) * EF * (aF - 1) + ZF, qF = JF._GetLuminanceArrayBuffer(wF, aF, yF.byteOffset + RF, tF, yF.buffer), LF.format = 1, LF.type = 0, FF._uploadDataToTextureDirectly(LF, qF, VF, UF)
              } else tF = Math.max(4, wF) / 4 * Math.max(4, aF) / 4 * kF, qF = new Uint8Array(yF.buffer, yF.byteOffset + RF, tF), LF.type = 0, FF._uploadCompressedDataToTextureDirectly(LF, XF, wF, aF, qF, VF, UF)
            }
            RF += PF ? wF * aF * (PF / 8) : tF, wF *= .5, aF *= .5, wF = Math.max(1, wF), aF = Math.max(1, aF)
          }
          if (void 0 !== GF) break
        }
        bF && bF.length > 0 ? EF.sphericalPolynomial = UF.e.ConvertCubeMapToSphericalPolynomial({
          size: QF[4],
          right: bF[0],
          left: bF[1],
          up: bF[2],
          down: bF[3],
          front: bF[4],
          back: bF[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : EF.sphericalPolynomial = void 0
      }
    }
    JF.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);