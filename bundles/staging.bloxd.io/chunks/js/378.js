export const id = 378;
export const ids = [377, 378];
export const modules = {
  55777: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _DDSTextureLoader: () => cC
    });
    var IC = zC(44202),
      wC = zC(55759);
    class cC {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(CC, FC, zC, cC) {
        const gC = FC.AJ();
        let yC, kC = !1,
          GC = 1e3;
        if (Array.isArray(CC))
          for (let IC = 0; IC < CC.length; IC++) {
            const zC = CC[IC];
            yC = wC.DDSTools.GetDDSInfo(zC), FC.width = yC.width, FC.height = yC.height, kC = (yC.isRGB || yC.isLuminance || yC.mipmapCount > 1) && FC.generateMipMaps, gC._unpackFlipY(yC.isCompressed), wC.DDSTools.UploadDDSLevels(gC, FC, zC, yC, kC, 6, -1, IC), yC.isFourCC || 1 !== yC.mipmapCount ? GC = yC.mipmapCount - 1 : gC.generateMipMapsForCubemap(FC)
          } else {
            const cC = CC;
            yC = wC.DDSTools.GetDDSInfo(cC), FC.width = yC.width, FC.height = yC.height, zC && (yC.sphericalPolynomial = new IC.i), kC = (yC.isRGB || yC.isLuminance || yC.mipmapCount > 1) && FC.generateMipMaps, gC._unpackFlipY(yC.isCompressed), wC.DDSTools.UploadDDSLevels(gC, FC, cC, yC, kC, 6), yC.isFourCC || 1 !== yC.mipmapCount ? GC = yC.mipmapCount - 1 : gC.generateMipMapsForCubemap(FC, !1)
          }
        gC._setCubeMapTextureParams(FC, kC, GC), FC.isReady = !0, FC.onLoadedObservable.notifyObservers(FC), FC.onLoadedObservable.clear(), cC && cC({
          isDDS: !0,
          width: FC.width,
          info: yC,
          data: CC,
          texture: FC
        })
      }
      loadData(CC, FC, zC) {
        const IC = wC.DDSTools.GetDDSInfo(CC),
          cC = (IC.isRGB || IC.isLuminance || IC.mipmapCount > 1) && FC.generateMipMaps && Math.max(IC.width, IC.height) >> IC.mipmapCount - 1 === 1;
        zC(IC.width, IC.height, cC, IC.isFourCC, (() => {
          wC.DDSTools.UploadDDSLevels(FC.AJ(), FC, CC, IC, cC, 1)
        }))
      }
    }
  },
  55764: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC
    });
    var IC = zC(44210),
      wC = zC(44223),
      cC = zC(44202),
      gC = zC(44218),
      yC = zC(44296);
    class kC {
      constructor(CC, FC, zC, IC) {
        this.name = CC, this.worldAxisForNormal = FC, this.worldAxisForFileX = zC, this.worldAxisForFileY = IC
      }
    }
    class GC {
      static _NearestPow2Floor(CC) {
        return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(CC) {
        if (!CC.isCube) return null;
        CC.gzC()?.AJ().flushFramebuffer();
        const FC = CC.getSize().width,
          zC = CC._sphericalPolynomialTargetSize,
          IC = zC > 0 ? this._NearestPow2Floor(zC) : 0,
          wC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
          cC = IC > 0 && IC < FC && wC,
          gC = cC ? Math.max(0, Math.round(Math.log2(FC / IC))) : 0,
          yC = cC ? Math.max(1, Math.floor(FC / Math.pow(2, gC))) : FC,
          kC = CC.readPixels(0, gC, void 0, !1),
          GC = CC.readPixels(1, gC, void 0, !1);
        let vC, pC;
        CC.isRenderTarget ? (vC = CC.readPixels(3, gC, void 0, !1), pC = CC.readPixels(2, gC, void 0, !1)) : (vC = CC.readPixels(2, gC, void 0, !1), pC = CC.readPixels(3, gC, void 0, !1));
        const nC = CC.readPixels(4, gC, void 0, !1),
          MC = CC.readPixels(5, gC, void 0, !1),
          NC = CC.gammaSpace,
          iC = IC > 0 && IC < FC && !cC;
        return new Promise((CC => {
          Promise.all([GC, kC, vC, pC, nC, MC]).then((zC => {
            let [wC, cC, gC, kC, GC, vC] = zC, pC = yC;
            if (iC) {
              const CC = 4;
              wC = this._DownsampleFace(wC, FC, IC, CC), cC = this._DownsampleFace(cC, FC, IC, CC), gC = this._DownsampleFace(gC, FC, IC, CC), kC = this._DownsampleFace(kC, FC, IC, CC), GC = this._DownsampleFace(GC, FC, IC, CC), vC = this._DownsampleFace(vC, FC, IC, CC), pC = IC
            }
            const nC = {
              size: pC,
              right: cC,
              left: wC,
              up: gC,
              down: kC,
              front: GC,
              back: vC,
              format: 5,
              type: wC instanceof Float32Array ? 1 : 0,
              gammaSpace: NC
            };
            CC(this.ConvertCubeMapToSphericalPolynomial(nC))
          }))
        }))
      }
      static _AreaElement(CC, FC) {
        return Math.atan2(CC * FC, Math.sqrt(CC * CC + FC * FC + 1))
      }
      static _DownsampleFace(CC, FC, zC, IC) {
        const wC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
          cC = zC * zC * IC,
          gC = new Float32Array(cC),
          yC = FC / zC,
          kC = 1 / (yC * yC);
        for (let vC = 0; vC < zC; vC++) {
          const CC = Math.floor(vC * yC),
            cC = Math.floor((vC + 1) * yC);
          for (let GC = 0; GC < zC; GC++) {
            const pC = Math.floor(GC * yC),
              nC = Math.floor((GC + 1) * yC),
              MC = (vC * zC + GC) * IC;
            for (let zC = 0; zC < IC; zC++) {
              let yC = 0;
              for (let gC = CC; gC < cC; gC++)
                for (let CC = pC; CC < nC; CC++) yC += wC[(gC * FC + CC) * IC + zC];
              gC[MC + zC] = yC * kC
            }
          }
        }
        if (CC instanceof Float32Array) return gC;
        const GC = new(0, CC.constructor)(cC);
        for (let vC = 0; vC < cC; vC++) GC[vC] = gC[vC] + .5 | 0;
        return GC
      }
      static ConvertCubeMapToSphericalPolynomial(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const zC = FC > 0 ? this._NearestPow2Floor(FC) : 0;
        if (zC > 0 && CC.size > zC) {
          const FC = 5 === CC.format ? 4 : 3,
            IC = ["right", "left", "up", "down", "front", "back"],
            wC = {};
          for (const cC of IC) wC[cC] = this._DownsampleFace(CC[cC], CC.size, zC, FC);
          CC = {
            ...CC,
            ...wC,
            size: zC
          }
        }
        const IC = new cC.e;
        let kC = 0;
        const GC = 2 / CC.size,
          vC = GC,
          pC = .5 * GC,
          nC = pC - 1;
        for (let cC = 0; cC < 6; cC++) {
          const FC = this._FileFaces[cC],
            zC = CC[FC.name];
          let MC = nC;
          const NC = 5 === CC.format ? 4 : 3;
          for (let cC = 0; cC < CC.size; cC++) {
            let iC = nC;
            for (let vC = 0; vC < CC.size; vC++) {
              const nC = FC.worldAxisForFileX.scale(iC).add(FC.worldAxisForFileY.scale(MC)).add(FC.worldAxisForNormal);
              nC.normalize();
              const tC = this._AreaElement(iC - pC, MC - pC) - this._AreaElement(iC - pC, MC + pC) - this._AreaElement(iC + pC, MC - pC) + this._AreaElement(iC + pC, MC + pC);
              let JC = zC[cC * CC.size * NC + vC * NC + 0],
                fC = zC[cC * CC.size * NC + vC * NC + 1],
                UC = zC[cC * CC.size * NC + vC * NC + 2];
              isNaN(JC) && (JC = 0), isNaN(fC) && (fC = 0), isNaN(UC) && (UC = 0), 0 === CC.type && (JC /= 255, fC /= 255, UC /= 255), CC.gammaSpace && (JC = Math.pow((0, wC.b)(JC), gC.h), fC = Math.pow((0, wC.b)(fC), gC.h), UC = Math.pow((0, wC.b)(UC), gC.h));
              const SC = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const CC = Math.max(JC, fC, UC);
                if (CC > SC) {
                  const FC = SC / CC;
                  JC *= FC, fC *= FC, UC *= FC
                }
              } else JC = (0, wC.b)(JC, 0, SC), fC = (0, wC.b)(fC, 0, SC), UC = (0, wC.b)(UC, 0, SC);
              const PC = new yC.d(JC, fC, UC);
              IC.addLight(nC, PC, tC), kC += tC, iC += GC
            }
            MC += vC
          }
        }
        const MC = 6 * (4 * Math.PI) / 6 / kC;
        return IC.scaleInPlace(MC), IC.convertIncidentRadianceToIrradiance(), IC.convertIrradianceToLambertianRadiance(), cC.i.FromHarmonics(IC)
      }
    }
    GC._FileFaces = [new kC("right", new IC.j(1, 0, 0), new IC.j(0, 0, -1), new IC.j(0, -1, 0)), new kC("left", new IC.j(-1, 0, 0), new IC.j(0, 0, 1), new IC.j(0, -1, 0)), new kC("up", new IC.j(0, 1, 0), new IC.j(1, 0, 0), new IC.j(0, 0, 1)), new kC("down", new IC.j(0, -1, 0), new IC.j(1, 0, 0), new IC.j(0, 0, -1)), new kC("front", new IC.j(0, 0, 1), new IC.j(1, 0, 0), new IC.j(0, -1, 0)), new kC("back", new IC.j(0, 0, -1), new IC.j(-1, 0, 0), new IC.j(0, -1, 0))], GC.MAX_HDRI_VALUE = 4096, GC.PRESERVE_CLAMPED_COLORS = !1
  },
  55759: (CC, FC, zC) => {
    zC.d(FC, {
      DDSTools: () => NC
    });
    var IC = zC(44223),
      wC = zC(44084),
      cC = zC(55764),
      gC = zC(44334);
    const yC = 131072,
      kC = 131072;

    function GC(CC) {
      return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
    }
    const vC = GC("DXT1"),
      pC = GC("DXT3"),
      nC = GC("DXT5"),
      MC = GC("DX10");
    class NC {
      static GetDDSInfo(CC) {
        const FC = new Int32Array(CC.buffer, CC.byteOffset, 31),
          zC = new Int32Array(CC.buffer, CC.byteOffset, 35);
        let IC = 1;
        FC[2] & yC && (IC = Math.max(1, FC[7]));
        const wC = FC[21],
          cC = wC === MC ? zC[32] : 0;
        let gC = 0;
        switch (wC) {
          case 113:
            gC = 2;
            break;
          case 116:
            gC = 1;
            break;
          case MC:
            if (10 === cC) {
              gC = 2;
              break
            }
            if (2 === cC) {
              gC = 1;
              break
            }
        }
        return {
          width: FC[4],
          height: FC[3],
          mipmapCount: IC,
          isFourCC: 4 === (4 & FC[20]),
          isRGB: 64 === (64 & FC[20]),
          isLuminance: (FC[20] & kC) === kC,
          isCube: 512 === (512 & FC[28]),
          isCompressed: wC === vC || wC === pC || wC === nC,
          dxgiFormat: cC,
          textureType: gC
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(CC, FC, zC, IC, wC, cC) {
        const yC = new Float32Array(IC),
          kC = new Uint16Array(wC, zC);
        let GC = 0;
        for (let vC = 0; vC < FC; vC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = 4 * (FC + vC * CC);
            yC[GC] = (0, gC.b)(kC[zC]), yC[GC + 1] = (0, gC.b)(kC[zC + 1]), yC[GC + 2] = (0, gC.b)(kC[zC + 2]), NC.StoreLODInAlphaChannel ? yC[GC + 3] = cC : yC[GC + 3] = (0, gC.b)(kC[zC + 3]), GC += 4
          }
        return yC
      }
      static _GetHalfFloatRGBAArrayBuffer(CC, FC, zC, IC, wC, cC) {
        if (NC.StoreLODInAlphaChannel) {
          const yC = new Uint16Array(IC),
            kC = new Uint16Array(wC, zC);
          let GC = 0;
          for (let zC = 0; zC < FC; zC++)
            for (let FC = 0; FC < CC; FC++) {
              const IC = 4 * (FC + zC * CC);
              yC[GC] = kC[IC], yC[GC + 1] = kC[IC + 1], yC[GC + 2] = kC[IC + 2], yC[GC + 3] = (0, gC.g)(cC), GC += 4
            }
          return yC
        }
        return new Uint16Array(wC, zC, IC)
      }
      static _GetFloatRGBAArrayBuffer(CC, FC, zC, IC, wC, cC) {
        if (NC.StoreLODInAlphaChannel) {
          const gC = new Float32Array(IC),
            yC = new Float32Array(wC, zC);
          let kC = 0;
          for (let zC = 0; zC < FC; zC++)
            for (let FC = 0; FC < CC; FC++) {
              const IC = 4 * (FC + zC * CC);
              gC[kC] = yC[IC], gC[kC + 1] = yC[IC + 1], gC[kC + 2] = yC[IC + 2], gC[kC + 3] = cC, kC += 4
            }
          return gC
        }
        return new Float32Array(wC, zC, IC)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(CC, FC, zC, IC, wC, cC) {
        const yC = new Uint16Array(IC),
          kC = new Float32Array(wC, zC);
        let GC = 0;
        for (let vC = 0; vC < FC; vC++)
          for (let FC = 0; FC < CC; FC++) yC[GC] = (0, gC.g)(kC[GC]), yC[GC + 1] = (0, gC.g)(kC[GC + 1]), yC[GC + 2] = (0, gC.g)(kC[GC + 2]), NC.StoreLODInAlphaChannel ? yC[GC + 3] = (0, gC.g)(cC) : yC[GC + 3] = (0, gC.g)(kC[GC + 3]), GC += 4;
        return yC
      }
      static _GetFloatAsUIntRGBAArrayBuffer(CC, FC, zC, wC, cC, gC) {
        const yC = new Uint8Array(wC),
          kC = new Float32Array(cC, zC);
        let GC = 0;
        for (let vC = 0; vC < FC; vC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = 4 * (FC + vC * CC);
            yC[GC] = 255 * (0, IC.b)(kC[zC]), yC[GC + 1] = 255 * (0, IC.b)(kC[zC + 1]), yC[GC + 2] = 255 * (0, IC.b)(kC[zC + 2]), NC.StoreLODInAlphaChannel ? yC[GC + 3] = gC : yC[GC + 3] = 255 * (0, IC.b)(kC[zC + 3]), GC += 4
          }
        return yC
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(CC, FC, zC, wC, cC, yC) {
        const kC = new Uint8Array(wC),
          GC = new Uint16Array(cC, zC);
        let vC = 0;
        for (let pC = 0; pC < FC; pC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = 4 * (FC + pC * CC);
            kC[vC] = 255 * (0, IC.b)((0, gC.b)(GC[zC])), kC[vC + 1] = 255 * (0, IC.b)((0, gC.b)(GC[zC + 1])), kC[vC + 2] = 255 * (0, IC.b)((0, gC.b)(GC[zC + 2])), NC.StoreLODInAlphaChannel ? kC[vC + 3] = yC : kC[vC + 3] = 255 * (0, IC.b)((0, gC.b)(GC[zC + 3])), vC += 4
          }
        return kC
      }
      static _GetRGBAArrayBuffer(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        const GC = new Uint8Array(IC),
          vC = new Uint8Array(wC, zC);
        let pC = 0;
        for (let nC = 0; nC < FC; nC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = 4 * (FC + nC * CC);
            GC[pC] = vC[zC + cC], GC[pC + 1] = vC[zC + gC], GC[pC + 2] = vC[zC + yC], GC[pC + 3] = vC[zC + kC], pC += 4
          }
        return GC
      }
      static _ExtractLongWordOrder(CC) {
        return 0 === CC || 255 === CC || -16777216 === CC ? 0 : 1 + NC._ExtractLongWordOrder(CC >> 8)
      }
      static _GetRGBArrayBuffer(CC, FC, zC, IC, wC, cC, gC, yC) {
        const kC = new Uint8Array(IC),
          GC = new Uint8Array(wC, zC);
        let vC = 0;
        for (let pC = 0; pC < FC; pC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = 3 * (FC + pC * CC);
            kC[vC] = GC[zC + cC], kC[vC + 1] = GC[zC + gC], kC[vC + 2] = GC[zC + yC], vC += 3
          }
        return kC
      }
      static _GetLuminanceArrayBuffer(CC, FC, zC, IC, wC) {
        const cC = new Uint8Array(IC),
          gC = new Uint8Array(wC, zC);
        let yC = 0;
        for (let kC = 0; kC < FC; kC++)
          for (let FC = 0; FC < CC; FC++) {
            const zC = FC + kC * CC;
            cC[yC] = gC[zC], yC++
          }
        return cC
      }
      static UploadDDSLevels(CC, FC, zC, IC, gC, kC) {
        let GC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          iC = arguments.length > 7 ? arguments[7] : void 0,
          tC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          JC = null;
        IC.sphericalPolynomial && (JC = []);
        const fC = !!CC.getCaps().s3tc;
        FC.generateMipMaps = gC;
        const UC = new Int32Array(zC.buffer, zC.byteOffset, 31);
        let SC, PC, WC, VC, aC, HC, RC, OC = 0,
          bC = 0,
          xC = 1;
        if (542327876 !== UC[0]) return void wC.c.Error("Invalid magic number in DDS header");
        if (!IC.isFourCC && !IC.isRGB && !IC.isLuminance) return void wC.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (IC.isCompressed && !fC) return void wC.c.Error("Compressed textures are not supported on this platform.");
        let ZC = UC[22];
        VC = UC[1] + 4;
        let EC = !1;
        if (IC.isFourCC) switch (SC = UC[21], SC) {
          case vC:
            xC = 8, bC = 33777;
            break;
          case pC:
            xC = 16, bC = 33778;
            break;
          case nC:
            xC = 16, bC = 33779;
            break;
          case 113:
            EC = !0, ZC = 64;
            break;
          case 116:
            EC = !0, ZC = 128;
            break;
          case MC: {
            VC += 20;
            let CC = !1;
            switch (IC.dxgiFormat) {
              case 10:
                EC = !0, ZC = 64, CC = !0;
                break;
              case 2:
                EC = !0, ZC = 128, CC = !0;
                break;
              case 88:
                IC.isRGB = !0, IC.isFourCC = !1, ZC = 32, CC = !0
            }
            if (CC) break
          }
          default:
            return void wC.c.Error(["Unsupported FourCC code:", (QC = SC, String.fromCharCode(255 & QC, QC >> 8 & 255, QC >> 16 & 255, QC >> 24 & 255))])
        }
        var QC;
        const DC = NC._ExtractLongWordOrder(UC[23]),
          uC = NC._ExtractLongWordOrder(UC[24]),
          qC = NC._ExtractLongWordOrder(UC[25]),
          dC = NC._ExtractLongWordOrder(UC[26]);
        EC && (bC = CC._getRGBABufferInternalSizedFormat(IC.textureType)), HC = 1, UC[2] & yC && !1 !== gC && (HC = Math.max(1, UC[7]));
        const hC = iC || 0,
          TC = CC.getCaps();
        for (let wC = hC; wC < kC; wC++) {
          for (PC = UC[4], WC = UC[3], RC = 0; RC < HC; ++RC) {
            if (-1 === GC || GC === RC) {
              const cC = -1 === GC ? RC : 0;
              if (!IC.isCompressed && IC.isFourCC) {
                FC.format = 5, OC = PC * WC * 4;
                let IC = null;
                if (CC._badOS || CC._badDesktopOS || !TC.textureHalfFloat && !TC.textureFloat) 128 === ZC ? (IC = NC._GetFloatAsUIntRGBAArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC), JC && 0 == cC && JC.push(NC._GetFloatRGBAArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC))) : 64 === ZC && (IC = NC._GetHalfFloatAsUIntRGBAArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC), JC && 0 == cC && JC.push(NC._GetHalfFloatAsFloatRGBAArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC))), FC.type = 0;
                else {
                  const CC = TC.textureFloat && (tC && TC.textureFloatLinearFiltering || !tC),
                    wC = TC.textureHalfFloat && (tC && TC.textureHalfFloatLinearFiltering || !tC),
                    gC = (128 === ZC || 64 === ZC && !wC) && CC ? 1 : (64 === ZC || 128 === ZC && !CC) && wC ? 2 : 0;
                  let yC, kC = null;
                  if (128 === ZC) switch (gC) {
                    case 1:
                      yC = NC._GetFloatRGBAArrayBuffer, kC = null;
                      break;
                    case 2:
                      yC = NC._GetFloatAsHalfFloatRGBAArrayBuffer, kC = NC._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      yC = NC._GetFloatAsUIntRGBAArrayBuffer, kC = NC._GetFloatRGBAArrayBuffer
                  } else switch (gC) {
                    case 1:
                      yC = NC._GetHalfFloatAsFloatRGBAArrayBuffer, kC = null;
                      break;
                    case 2:
                      yC = NC._GetHalfFloatRGBAArrayBuffer, kC = NC._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      yC = NC._GetHalfFloatAsUIntRGBAArrayBuffer, kC = NC._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  FC.type = gC, IC = yC(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC), JC && 0 == cC && JC.push(kC ? kC(PC, WC, zC.byteOffset + VC, OC, zC.buffer, cC) : IC)
                }
                IC && CC._uploadDataToTextureDirectly(FC, IC, wC, cC)
              } else if (IC.isRGB) FC.type = 0, 24 === ZC ? (FC.format = 4, OC = PC * WC * 3, aC = NC._GetRGBArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, DC, uC, qC), CC._uploadDataToTextureDirectly(FC, aC, wC, cC)) : (FC.format = 5, OC = PC * WC * 4, aC = NC._GetRGBAArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer, DC, uC, qC, dC), CC._uploadDataToTextureDirectly(FC, aC, wC, cC));
              else if (IC.isLuminance) {
                const IC = CC._getUnpackAlignement(),
                  gC = PC;
                OC = Math.floor((PC + IC - 1) / IC) * IC * (WC - 1) + gC, aC = NC._GetLuminanceArrayBuffer(PC, WC, zC.byteOffset + VC, OC, zC.buffer), FC.format = 1, FC.type = 0, CC._uploadDataToTextureDirectly(FC, aC, wC, cC)
              } else OC = Math.max(4, PC) / 4 * Math.max(4, WC) / 4 * xC, aC = new Uint8Array(zC.buffer, zC.byteOffset + VC, OC), FC.type = 0, CC._uploadCompressedDataToTextureDirectly(FC, bC, PC, WC, aC, wC, cC)
            }
            VC += ZC ? PC * WC * (ZC / 8) : OC, PC *= .5, WC *= .5, PC = Math.max(1, PC), WC = Math.max(1, WC)
          }
          if (void 0 !== iC) break
        }
        JC && JC.length > 0 ? IC.sphericalPolynomial = cC.c.ConvertCubeMapToSphericalPolynomial({
          size: UC[4],
          right: JC[0],
          left: JC[1],
          up: JC[2],
          down: JC[3],
          front: JC[4],
          back: JC[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : IC.sphericalPolynomial = void 0
      }
    }
    NC.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);