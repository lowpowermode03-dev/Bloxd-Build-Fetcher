export const id = 370;
export const ids = [369, 370];
export const modules = {
  55178: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _DDSTextureLoader: () => Wi
    });
    var ei = Ui(43405),
      Ri = Ui(55161);
    class Wi {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ii, ui, Ui, Wi) {
        const mi = ui.FX();
        let li, Gi = !1,
          Ii = 1e3;
        if (Array.isArray(ii))
          for (let ei = 0; ei < ii.length; ei++) {
            const Ui = ii[ei];
            li = Ri.DDSTools.GetDDSInfo(Ui), ui.width = li.width, ui.height = li.height, Gi = (li.isRGB || li.isLuminance || li.mipmapCount > 1) && ui.generateMipMaps, mi._unpackFlipY(li.isCompressed), Ri.DDSTools.UploadDDSLevels(mi, ui, Ui, li, Gi, 6, -1, ei), li.isFourCC || 1 !== li.mipmapCount ? Ii = li.mipmapCount - 1 : mi.generateMipMapsForCubemap(ui)
          } else {
            const Wi = ii;
            li = Ri.DDSTools.GetDDSInfo(Wi), ui.width = li.width, ui.height = li.height, Ui && (li.sphericalPolynomial = new ei.g), Gi = (li.isRGB || li.isLuminance || li.mipmapCount > 1) && ui.generateMipMaps, mi._unpackFlipY(li.isCompressed), Ri.DDSTools.UploadDDSLevels(mi, ui, Wi, li, Gi, 6), li.isFourCC || 1 !== li.mipmapCount ? Ii = li.mipmapCount - 1 : mi.generateMipMapsForCubemap(ui, !1)
          }
        mi._setCubeMapTextureParams(ui, Gi, Ii), ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), Wi && Wi({
          isDDS: !0,
          width: ui.width,
          info: li,
          data: ii,
          texture: ui
        })
      }
      loadData(ii, ui, Ui) {
        const ei = Ri.DDSTools.GetDDSInfo(ii),
          Wi = (ei.isRGB || ei.isLuminance || ei.mipmapCount > 1) && ui.generateMipMaps && Math.max(ei.width, ei.height) >> ei.mipmapCount - 1 === 1;
        Ui(ei.width, ei.height, Wi, ei.isFourCC, (() => {
          Ri.DDSTools.UploadDDSLevels(ui.FX(), ui, ii, ei, Wi, 1)
        }))
      }
    }
  },
  55166: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii
    });
    var ei = Ui(43414),
      Ri = Ui(43429),
      Wi = Ui(43405),
      mi = Ui(43423),
      li = Ui(43489);
    class Gi {
      constructor(ii, ui, Ui, ei) {
        this.name = ii, this.worldAxisForNormal = ui, this.worldAxisForFileX = Ui, this.worldAxisForFileY = ei
      }
    }
    class Ii {
      static _NearestPow2Floor(ii) {
        return ii <= 1 ? 1 : 1 << Math.floor(Math.log2(ii))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ii) {
        if (!ii.isCube) return null;
        ii.aui()?.FX().flushFramebuffer();
        const ui = ii.getSize().width,
          Ui = ii._sphericalPolynomialTargetSize,
          ei = Ui > 0 ? this._NearestPow2Floor(Ui) : 0,
          Ri = !ii.noMipmap && !0 === ii._texture?.generateMipMaps,
          Wi = ei > 0 && ei < ui && Ri,
          mi = Wi ? Math.max(0, Math.round(Math.log2(ui / ei))) : 0,
          li = Wi ? Math.max(1, Math.floor(ui / Math.pow(2, mi))) : ui,
          Gi = ii.readPixels(0, mi, void 0, !1),
          Ii = ii.readPixels(1, mi, void 0, !1);
        let vi, Si;
        ii.isRenderTarget ? (vi = ii.readPixels(3, mi, void 0, !1), Si = ii.readPixels(2, mi, void 0, !1)) : (vi = ii.readPixels(2, mi, void 0, !1), Si = ii.readPixels(3, mi, void 0, !1));
        const Pi = ii.readPixels(4, mi, void 0, !1),
          Di = ii.readPixels(5, mi, void 0, !1),
          Zi = ii.gammaSpace,
          Xi = ei > 0 && ei < ui && !Wi;
        return new Promise((ii => {
          Promise.all([Ii, Gi, vi, Si, Pi, Di]).then((Ui => {
            let [Ri, Wi, mi, Gi, Ii, vi] = Ui, Si = li;
            if (Xi) {
              const ii = 4;
              Ri = this._DownsampleFace(Ri, ui, ei, ii), Wi = this._DownsampleFace(Wi, ui, ei, ii), mi = this._DownsampleFace(mi, ui, ei, ii), Gi = this._DownsampleFace(Gi, ui, ei, ii), Ii = this._DownsampleFace(Ii, ui, ei, ii), vi = this._DownsampleFace(vi, ui, ei, ii), Si = ei
            }
            const Pi = {
              size: Si,
              right: Wi,
              left: Ri,
              up: mi,
              down: Gi,
              front: Ii,
              back: vi,
              format: 5,
              type: Ri instanceof Float32Array ? 1 : 0,
              gammaSpace: Zi
            };
            ii(this.ConvertCubeMapToSphericalPolynomial(Pi))
          }))
        }))
      }
      static _AreaElement(ii, ui) {
        return Math.atan2(ii * ui, Math.sqrt(ii * ii + ui * ui + 1))
      }
      static _DownsampleFace(ii, ui, Ui, ei) {
        const Ri = ii instanceof Float32Array ? ii : Float32Array.from(ii),
          Wi = Ui * Ui * ei,
          mi = new Float32Array(Wi),
          li = ui / Ui,
          Gi = 1 / (li * li);
        for (let vi = 0; vi < Ui; vi++) {
          const ii = Math.floor(vi * li),
            Wi = Math.floor((vi + 1) * li);
          for (let Ii = 0; Ii < Ui; Ii++) {
            const Si = Math.floor(Ii * li),
              Pi = Math.floor((Ii + 1) * li),
              Di = (vi * Ui + Ii) * ei;
            for (let Ui = 0; Ui < ei; Ui++) {
              let li = 0;
              for (let mi = ii; mi < Wi; mi++)
                for (let ii = Si; ii < Pi; ii++) li += Ri[(mi * ui + ii) * ei + Ui];
              mi[Di + Ui] = li * Gi
            }
          }
        }
        if (ii instanceof Float32Array) return mi;
        const Ii = new(0, ii.constructor)(Wi);
        for (let vi = 0; vi < Wi; vi++) Ii[vi] = mi[vi] + .5 | 0;
        return Ii
      }
      static ConvertCubeMapToSphericalPolynomial(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ui = ui > 0 ? this._NearestPow2Floor(ui) : 0;
        if (Ui > 0 && ii.size > Ui) {
          const ui = 5 === ii.format ? 4 : 3,
            ei = ["right", "left", "up", "down", "front", "back"],
            Ri = {};
          for (const Wi of ei) Ri[Wi] = this._DownsampleFace(ii[Wi], ii.size, Ui, ui);
          ii = {
            ...ii,
            ...Ri,
            size: Ui
          }
        }
        const ei = new Wi.e;
        let Gi = 0;
        const Ii = 2 / ii.size,
          vi = Ii,
          Si = .5 * Ii,
          Pi = Si - 1;
        for (let Wi = 0; Wi < 6; Wi++) {
          const ui = this._FileFaces[Wi],
            Ui = ii[ui.name];
          let Di = Pi;
          const Zi = 5 === ii.format ? 4 : 3;
          for (let Wi = 0; Wi < ii.size; Wi++) {
            let Xi = Pi;
            for (let vi = 0; vi < ii.size; vi++) {
              const Pi = ui.worldAxisForFileX.scale(Xi).add(ui.worldAxisForFileY.scale(Di)).add(ui.worldAxisForNormal);
              Pi.normalize();
              const Qi = this._AreaElement(Xi - Si, Di - Si) - this._AreaElement(Xi - Si, Di + Si) - this._AreaElement(Xi + Si, Di - Si) + this._AreaElement(Xi + Si, Di + Si);
              let zi = Ui[Wi * ii.size * Zi + vi * Zi + 0],
                Yi = Ui[Wi * ii.size * Zi + vi * Zi + 1],
                di = Ui[Wi * ii.size * Zi + vi * Zi + 2];
              isNaN(zi) && (zi = 0), isNaN(Yi) && (Yi = 0), isNaN(di) && (di = 0), 0 === ii.type && (zi /= 255, Yi /= 255, di /= 255), ii.gammaSpace && (zi = Math.pow((0, Ri.d)(zi), mi.i), Yi = Math.pow((0, Ri.d)(Yi), mi.i), di = Math.pow((0, Ri.d)(di), mi.i));
              const si = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ii = Math.max(zi, Yi, di);
                if (ii > si) {
                  const ui = si / ii;
                  zi *= ui, Yi *= ui, di *= ui
                }
              } else zi = (0, Ri.d)(zi, 0, si), Yi = (0, Ri.d)(Yi, 0, si), di = (0, Ri.d)(di, 0, si);
              const Oi = new li.b(zi, Yi, di);
              ei.addLight(Pi, Oi, Qi), Gi += Qi, Xi += Ii
            }
            Di += vi
          }
        }
        const Di = 6 * (4 * Math.PI) / 6 / Gi;
        return ei.scaleInPlace(Di), ei.convertIncidentRadianceToIrradiance(), ei.convertIrradianceToLambertianRadiance(), Wi.g.FromHarmonics(ei)
      }
    }
    Ii._FileFaces = [new Gi("right", new ei.p(1, 0, 0), new ei.p(0, 0, -1), new ei.p(0, -1, 0)), new Gi("left", new ei.p(-1, 0, 0), new ei.p(0, 0, 1), new ei.p(0, -1, 0)), new Gi("up", new ei.p(0, 1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, 1)), new Gi("down", new ei.p(0, -1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, -1)), new Gi("front", new ei.p(0, 0, 1), new ei.p(1, 0, 0), new ei.p(0, -1, 0)), new Gi("back", new ei.p(0, 0, -1), new ei.p(-1, 0, 0), new ei.p(0, -1, 0))], Ii.MAX_HDRI_VALUE = 4096, Ii.PRESERVE_CLAMPED_COLORS = !1
  },
  55161: (ii, ui, Ui) => {
    Ui.d(ui, {
      DDSTools: () => Zi
    });
    var ei = Ui(43429),
      Ri = Ui(43288),
      Wi = Ui(55166),
      mi = Ui(43527);
    const li = 131072,
      Gi = 131072;

    function Ii(ii) {
      return ii.charCodeAt(0) + (ii.charCodeAt(1) << 8) + (ii.charCodeAt(2) << 16) + (ii.charCodeAt(3) << 24)
    }
    const vi = Ii("DXT1"),
      Si = Ii("DXT3"),
      Pi = Ii("DXT5"),
      Di = Ii("DX10");
    class Zi {
      static GetDDSInfo(ii) {
        const ui = new Int32Array(ii.buffer, ii.byteOffset, 31),
          Ui = new Int32Array(ii.buffer, ii.byteOffset, 35);
        let ei = 1;
        ui[2] & li && (ei = Math.max(1, ui[7]));
        const Ri = ui[21],
          Wi = Ri === Di ? Ui[32] : 0;
        let mi = 0;
        switch (Ri) {
          case 113:
            mi = 2;
            break;
          case 116:
            mi = 1;
            break;
          case Di:
            if (10 === Wi) {
              mi = 2;
              break
            }
            if (2 === Wi) {
              mi = 1;
              break
            }
        }
        return {
          width: ui[4],
          height: ui[3],
          mipmapCount: ei,
          isFourCC: 4 === (4 & ui[20]),
          isRGB: 64 === (64 & ui[20]),
          isLuminance: (ui[20] & Gi) === Gi,
          isCube: 512 === (512 & ui[28]),
          isCompressed: Ri === vi || Ri === Si || Ri === Pi,
          dxgiFormat: Wi,
          textureType: mi
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
        const li = new Float32Array(ei),
          Gi = new Uint16Array(Ri, Ui);
        let Ii = 0;
        for (let vi = 0; vi < ui; vi++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = 4 * (ui + vi * ii);
            li[Ii] = (0, mi.d)(Gi[Ui]), li[Ii + 1] = (0, mi.d)(Gi[Ui + 1]), li[Ii + 2] = (0, mi.d)(Gi[Ui + 2]), Zi.StoreLODInAlphaChannel ? li[Ii + 3] = Wi : li[Ii + 3] = (0, mi.d)(Gi[Ui + 3]), Ii += 4
          }
        return li
      }
      static _GetHalfFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
        if (Zi.StoreLODInAlphaChannel) {
          const li = new Uint16Array(ei),
            Gi = new Uint16Array(Ri, Ui);
          let Ii = 0;
          for (let Ui = 0; Ui < ui; Ui++)
            for (let ui = 0; ui < ii; ui++) {
              const ei = 4 * (ui + Ui * ii);
              li[Ii] = Gi[ei], li[Ii + 1] = Gi[ei + 1], li[Ii + 2] = Gi[ei + 2], li[Ii + 3] = (0, mi.f)(Wi), Ii += 4
            }
          return li
        }
        return new Uint16Array(Ri, Ui, ei)
      }
      static _GetFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
        if (Zi.StoreLODInAlphaChannel) {
          const mi = new Float32Array(ei),
            li = new Float32Array(Ri, Ui);
          let Gi = 0;
          for (let Ui = 0; Ui < ui; Ui++)
            for (let ui = 0; ui < ii; ui++) {
              const ei = 4 * (ui + Ui * ii);
              mi[Gi] = li[ei], mi[Gi + 1] = li[ei + 1], mi[Gi + 2] = li[ei + 2], mi[Gi + 3] = Wi, Gi += 4
            }
          return mi
        }
        return new Float32Array(Ri, Ui, ei)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
        const li = new Uint16Array(ei),
          Gi = new Float32Array(Ri, Ui);
        let Ii = 0;
        for (let vi = 0; vi < ui; vi++)
          for (let ui = 0; ui < ii; ui++) li[Ii] = (0, mi.f)(Gi[Ii]), li[Ii + 1] = (0, mi.f)(Gi[Ii + 1]), li[Ii + 2] = (0, mi.f)(Gi[Ii + 2]), Zi.StoreLODInAlphaChannel ? li[Ii + 3] = (0, mi.f)(Wi) : li[Ii + 3] = (0, mi.f)(Gi[Ii + 3]), Ii += 4;
        return li
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ii, ui, Ui, Ri, Wi, mi) {
        const li = new Uint8Array(Ri),
          Gi = new Float32Array(Wi, Ui);
        let Ii = 0;
        for (let vi = 0; vi < ui; vi++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = 4 * (ui + vi * ii);
            li[Ii] = 255 * (0, ei.d)(Gi[Ui]), li[Ii + 1] = 255 * (0, ei.d)(Gi[Ui + 1]), li[Ii + 2] = 255 * (0, ei.d)(Gi[Ui + 2]), Zi.StoreLODInAlphaChannel ? li[Ii + 3] = mi : li[Ii + 3] = 255 * (0, ei.d)(Gi[Ui + 3]), Ii += 4
          }
        return li
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ii, ui, Ui, Ri, Wi, li) {
        const Gi = new Uint8Array(Ri),
          Ii = new Uint16Array(Wi, Ui);
        let vi = 0;
        for (let Si = 0; Si < ui; Si++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = 4 * (ui + Si * ii);
            Gi[vi] = 255 * (0, ei.d)((0, mi.d)(Ii[Ui])), Gi[vi + 1] = 255 * (0, ei.d)((0, mi.d)(Ii[Ui + 1])), Gi[vi + 2] = 255 * (0, ei.d)((0, mi.d)(Ii[Ui + 2])), Zi.StoreLODInAlphaChannel ? Gi[vi + 3] = li : Gi[vi + 3] = 255 * (0, ei.d)((0, mi.d)(Ii[Ui + 3])), vi += 4
          }
        return Gi
      }
      static _GetRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        const Ii = new Uint8Array(ei),
          vi = new Uint8Array(Ri, Ui);
        let Si = 0;
        for (let Pi = 0; Pi < ui; Pi++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = 4 * (ui + Pi * ii);
            Ii[Si] = vi[Ui + Wi], Ii[Si + 1] = vi[Ui + mi], Ii[Si + 2] = vi[Ui + li], Ii[Si + 3] = vi[Ui + Gi], Si += 4
          }
        return Ii
      }
      static _ExtractLongWordOrder(ii) {
        return 0 === ii || 255 === ii || -16777216 === ii ? 0 : 1 + Zi._ExtractLongWordOrder(ii >> 8)
      }
      static _GetRGBArrayBuffer(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        const Gi = new Uint8Array(ei),
          Ii = new Uint8Array(Ri, Ui);
        let vi = 0;
        for (let Si = 0; Si < ui; Si++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = 3 * (ui + Si * ii);
            Gi[vi] = Ii[Ui + Wi], Gi[vi + 1] = Ii[Ui + mi], Gi[vi + 2] = Ii[Ui + li], vi += 3
          }
        return Gi
      }
      static _GetLuminanceArrayBuffer(ii, ui, Ui, ei, Ri) {
        const Wi = new Uint8Array(ei),
          mi = new Uint8Array(Ri, Ui);
        let li = 0;
        for (let Gi = 0; Gi < ui; Gi++)
          for (let ui = 0; ui < ii; ui++) {
            const Ui = ui + Gi * ii;
            Wi[li] = mi[Ui], li++
          }
        return Wi
      }
      static UploadDDSLevels(ii, ui, Ui, ei, mi, Gi) {
        let Ii = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Xi = arguments.length > 7 ? arguments[7] : void 0,
          Qi = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zi = null;
        ei.sphericalPolynomial && (zi = []);
        const Yi = !!ii.getCaps().s3tc;
        ui.generateMipMaps = mi;
        const di = new Int32Array(Ui.buffer, Ui.byteOffset, 31);
        let si, Oi, ti, Ti, qi, gi, ri, ki = 0,
          ji = 0,
          ni = 1;
        if (542327876 !== di[0]) return void Ri.d.Error("Invalid magic number in DDS header");
        if (!ei.isFourCC && !ei.isRGB && !ei.isLuminance) return void Ri.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (ei.isCompressed && !Yi) return void Ri.d.Error("Compressed textures are not supported on this platform.");
        let Vi = di[22];
        Ti = di[1] + 4;
        let Hi = !1;
        if (ei.isFourCC) switch (si = di[21], si) {
          case vi:
            ni = 8, ji = 33777;
            break;
          case Si:
            ni = 16, ji = 33778;
            break;
          case Pi:
            ni = 16, ji = 33779;
            break;
          case 113:
            Hi = !0, Vi = 64;
            break;
          case 116:
            Hi = !0, Vi = 128;
            break;
          case Di: {
            Ti += 20;
            let ii = !1;
            switch (ei.dxgiFormat) {
              case 10:
                Hi = !0, Vi = 64, ii = !0;
                break;
              case 2:
                Hi = !0, Vi = 128, ii = !0;
                break;
              case 88:
                ei.isRGB = !0, ei.isFourCC = !1, Vi = 32, ii = !0
            }
            if (ii) break
          }
          default:
            return void Ri.d.Error(["Unsupported FourCC code:", (Ei = si, String.fromCharCode(255 & Ei, Ei >> 8 & 255, Ei >> 16 & 255, Ei >> 24 & 255))])
        }
        var Ei;
        const fi = Zi._ExtractLongWordOrder(di[23]),
          Ni = Zi._ExtractLongWordOrder(di[24]),
          yi = Zi._ExtractLongWordOrder(di[25]),
          Ki = Zi._ExtractLongWordOrder(di[26]);
        Hi && (ji = ii._getRGBABufferInternalSizedFormat(ei.textureType)), gi = 1, di[2] & li && !1 !== mi && (gi = Math.max(1, di[7]));
        const ci = Xi || 0,
          oi = ii.getCaps();
        for (let Ri = ci; Ri < Gi; Ri++) {
          for (Oi = di[4], ti = di[3], ri = 0; ri < gi; ++ri) {
            if (-1 === Ii || Ii === ri) {
              const Wi = -1 === Ii ? ri : 0;
              if (!ei.isCompressed && ei.isFourCC) {
                ui.format = 5, ki = Oi * ti * 4;
                let ei = null;
                if (ii._badOS || ii._badDesktopOS || !oi.textureHalfFloat && !oi.textureFloat) 128 === Vi ? (ei = Zi._GetFloatAsUIntRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi), zi && 0 == Wi && zi.push(Zi._GetFloatRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi))) : 64 === Vi && (ei = Zi._GetHalfFloatAsUIntRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi), zi && 0 == Wi && zi.push(Zi._GetHalfFloatAsFloatRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi))), ui.type = 0;
                else {
                  const ii = oi.textureFloat && (Qi && oi.textureFloatLinearFiltering || !Qi),
                    Ri = oi.textureHalfFloat && (Qi && oi.textureHalfFloatLinearFiltering || !Qi),
                    mi = (128 === Vi || 64 === Vi && !Ri) && ii ? 1 : (64 === Vi || 128 === Vi && !ii) && Ri ? 2 : 0;
                  let li, Gi = null;
                  if (128 === Vi) switch (mi) {
                    case 1:
                      li = Zi._GetFloatRGBAArrayBuffer, Gi = null;
                      break;
                    case 2:
                      li = Zi._GetFloatAsHalfFloatRGBAArrayBuffer, Gi = Zi._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      li = Zi._GetFloatAsUIntRGBAArrayBuffer, Gi = Zi._GetFloatRGBAArrayBuffer
                  } else switch (mi) {
                    case 1:
                      li = Zi._GetHalfFloatAsFloatRGBAArrayBuffer, Gi = null;
                      break;
                    case 2:
                      li = Zi._GetHalfFloatRGBAArrayBuffer, Gi = Zi._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      li = Zi._GetHalfFloatAsUIntRGBAArrayBuffer, Gi = Zi._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ui.type = mi, ei = li(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi), zi && 0 == Wi && zi.push(Gi ? Gi(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi) : ei)
                }
                ei && ii._uploadDataToTextureDirectly(ui, ei, Ri, Wi)
              } else if (ei.isRGB) ui.type = 0, 24 === Vi ? (ui.format = 4, ki = Oi * ti * 3, qi = Zi._GetRGBArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, fi, Ni, yi), ii._uploadDataToTextureDirectly(ui, qi, Ri, Wi)) : (ui.format = 5, ki = Oi * ti * 4, qi = Zi._GetRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, fi, Ni, yi, Ki), ii._uploadDataToTextureDirectly(ui, qi, Ri, Wi));
              else if (ei.isLuminance) {
                const ei = ii._getUnpackAlignement(),
                  mi = Oi;
                ki = Math.floor((Oi + ei - 1) / ei) * ei * (ti - 1) + mi, qi = Zi._GetLuminanceArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer), ui.format = 1, ui.type = 0, ii._uploadDataToTextureDirectly(ui, qi, Ri, Wi)
              } else ki = Math.max(4, Oi) / 4 * Math.max(4, ti) / 4 * ni, qi = new Uint8Array(Ui.buffer, Ui.byteOffset + Ti, ki), ui.type = 0, ii._uploadCompressedDataToTextureDirectly(ui, ji, Oi, ti, qi, Ri, Wi)
            }
            Ti += Vi ? Oi * ti * (Vi / 8) : ki, Oi *= .5, ti *= .5, Oi = Math.max(1, Oi), ti = Math.max(1, ti)
          }
          if (void 0 !== Xi) break
        }
        zi && zi.length > 0 ? ei.sphericalPolynomial = Wi.e.ConvertCubeMapToSphericalPolynomial({
          size: di[4],
          right: zi[0],
          left: zi[1],
          up: zi[2],
          down: zi[3],
          front: zi[4],
          back: zi[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : ei.sphericalPolynomial = void 0
      }
    }
    Zi.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);