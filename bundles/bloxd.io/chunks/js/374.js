export const id = 374;
export const ids = [373, 374];
export const modules = {
  55574: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _DDSTextureLoader: () => ow
    });
    var sw = xw(43917),
      Kw = xw(55555);
    class ow {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ww, dw, xw, ow) {
        const vw = dw.RY();
        let Ow, Ww = !1,
          Sw = 1e3;
        if (Array.isArray(ww))
          for (let sw = 0; sw < ww.length; sw++) {
            const xw = ww[sw];
            Ow = Kw.DDSTools.GetDDSInfo(xw), dw.width = Ow.width, dw.height = Ow.height, Ww = (Ow.isRGB || Ow.isLuminance || Ow.mipmapCount > 1) && dw.generateMipMaps, vw._unpackFlipY(Ow.isCompressed), Kw.DDSTools.UploadDDSLevels(vw, dw, xw, Ow, Ww, 6, -1, sw), Ow.isFourCC || 1 !== Ow.mipmapCount ? Sw = Ow.mipmapCount - 1 : vw.generateMipMapsForCubemap(dw)
          } else {
            const ow = ww;
            Ow = Kw.DDSTools.GetDDSInfo(ow), dw.width = Ow.width, dw.height = Ow.height, xw && (Ow.sphericalPolynomial = new sw.f), Ww = (Ow.isRGB || Ow.isLuminance || Ow.mipmapCount > 1) && dw.generateMipMaps, vw._unpackFlipY(Ow.isCompressed), Kw.DDSTools.UploadDDSLevels(vw, dw, ow, Ow, Ww, 6), Ow.isFourCC || 1 !== Ow.mipmapCount ? Sw = Ow.mipmapCount - 1 : vw.generateMipMapsForCubemap(dw, !1)
          }
        vw._setCubeMapTextureParams(dw, Ww, Sw), dw.isReady = !0, dw.onLoadedObservable.notifyObservers(dw), dw.onLoadedObservable.clear(), ow && ow({
          isDDS: !0,
          width: dw.width,
          info: Ow,
          data: ww,
          texture: dw
        })
      }
      loadData(ww, dw, xw) {
        const sw = Kw.DDSTools.GetDDSInfo(ww),
          ow = (sw.isRGB || sw.isLuminance || sw.mipmapCount > 1) && dw.generateMipMaps && Math.max(sw.width, sw.height) >> sw.mipmapCount - 1 === 1;
        xw(sw.width, sw.height, ow, sw.isFourCC, (() => {
          Kw.DDSTools.UploadDDSLevels(dw.RY(), dw, ww, sw, ow, 1)
        }))
      }
    }
  },
  55560: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw
    });
    var sw = xw(43924),
      Kw = xw(43944),
      ow = xw(43917),
      vw = xw(43933),
      Ow = xw(44008);
    class Ww {
      constructor(ww, dw, xw, sw) {
        this.name = ww, this.worldAxisForNormal = dw, this.worldAxisForFileX = xw, this.worldAxisForFileY = sw
      }
    }
    class Sw {
      static _NearestPow2Floor(ww) {
        return ww <= 1 ? 1 : 1 << Math.floor(Math.log2(ww))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ww) {
        if (!ww.isCube) return null;
        ww.Dxw()?.RY().flushFramebuffer();
        const dw = ww.getSize().width,
          xw = ww._sphericalPolynomialTargetSize,
          sw = xw > 0 ? this._NearestPow2Floor(xw) : 0,
          Kw = !ww.noMipmap && !0 === ww._texture?.generateMipMaps,
          ow = sw > 0 && sw < dw && Kw,
          vw = ow ? Math.max(0, Math.round(Math.log2(dw / sw))) : 0,
          Ow = ow ? Math.max(1, Math.floor(dw / Math.pow(2, vw))) : dw,
          Ww = ww.readPixels(0, vw, void 0, !1),
          Sw = ww.readPixels(1, vw, void 0, !1);
        let Cw, Hw;
        ww.isRenderTarget ? (Cw = ww.readPixels(3, vw, void 0, !1), Hw = ww.readPixels(2, vw, void 0, !1)) : (Cw = ww.readPixels(2, vw, void 0, !1), Hw = ww.readPixels(3, vw, void 0, !1));
        const bw = ww.readPixels(4, vw, void 0, !1),
          mw = ww.readPixels(5, vw, void 0, !1),
          Dw = ww.gammaSpace,
          Yw = sw > 0 && sw < dw && !ow;
        return new Promise((ww => {
          Promise.all([Sw, Ww, Cw, Hw, bw, mw]).then((xw => {
            let [Kw, ow, vw, Ww, Sw, Cw] = xw, Hw = Ow;
            if (Yw) {
              const ww = 4;
              Kw = this._DownsampleFace(Kw, dw, sw, ww), ow = this._DownsampleFace(ow, dw, sw, ww), vw = this._DownsampleFace(vw, dw, sw, ww), Ww = this._DownsampleFace(Ww, dw, sw, ww), Sw = this._DownsampleFace(Sw, dw, sw, ww), Cw = this._DownsampleFace(Cw, dw, sw, ww), Hw = sw
            }
            const bw = {
              size: Hw,
              right: ow,
              left: Kw,
              up: vw,
              down: Ww,
              front: Sw,
              back: Cw,
              format: 5,
              type: Kw instanceof Float32Array ? 1 : 0,
              gammaSpace: Dw
            };
            ww(this.ConvertCubeMapToSphericalPolynomial(bw))
          }))
        }))
      }
      static _AreaElement(ww, dw) {
        return Math.atan2(ww * dw, Math.sqrt(ww * ww + dw * dw + 1))
      }
      static _DownsampleFace(ww, dw, xw, sw) {
        const Kw = ww instanceof Float32Array ? ww : Float32Array.from(ww),
          ow = xw * xw * sw,
          vw = new Float32Array(ow),
          Ow = dw / xw,
          Ww = 1 / (Ow * Ow);
        for (let Cw = 0; Cw < xw; Cw++) {
          const ww = Math.floor(Cw * Ow),
            ow = Math.floor((Cw + 1) * Ow);
          for (let Sw = 0; Sw < xw; Sw++) {
            const Hw = Math.floor(Sw * Ow),
              bw = Math.floor((Sw + 1) * Ow),
              mw = (Cw * xw + Sw) * sw;
            for (let xw = 0; xw < sw; xw++) {
              let Ow = 0;
              for (let vw = ww; vw < ow; vw++)
                for (let ww = Hw; ww < bw; ww++) Ow += Kw[(vw * dw + ww) * sw + xw];
              vw[mw + xw] = Ow * Ww
            }
          }
        }
        if (ww instanceof Float32Array) return vw;
        const Sw = new(0, ww.constructor)(ow);
        for (let Cw = 0; Cw < ow; Cw++) Sw[Cw] = vw[Cw] + .5 | 0;
        return Sw
      }
      static ConvertCubeMapToSphericalPolynomial(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xw = dw > 0 ? this._NearestPow2Floor(dw) : 0;
        if (xw > 0 && ww.size > xw) {
          const dw = 5 === ww.format ? 4 : 3,
            sw = ["right", "left", "up", "down", "front", "back"],
            Kw = {};
          for (const ow of sw) Kw[ow] = this._DownsampleFace(ww[ow], ww.size, xw, dw);
          ww = {
            ...ww,
            ...Kw,
            size: xw
          }
        }
        const sw = new ow.c;
        let Ww = 0;
        const Sw = 2 / ww.size,
          Cw = Sw,
          Hw = .5 * Sw,
          bw = Hw - 1;
        for (let ow = 0; ow < 6; ow++) {
          const dw = this._FileFaces[ow],
            xw = ww[dw.name];
          let mw = bw;
          const Dw = 5 === ww.format ? 4 : 3;
          for (let ow = 0; ow < ww.size; ow++) {
            let Yw = bw;
            for (let Cw = 0; Cw < ww.size; Cw++) {
              const bw = dw.worldAxisForFileX.scale(Yw).add(dw.worldAxisForFileY.scale(mw)).add(dw.worldAxisForNormal);
              bw.normalize();
              const tw = this._AreaElement(Yw - Hw, mw - Hw) - this._AreaElement(Yw - Hw, mw + Hw) - this._AreaElement(Yw + Hw, mw - Hw) + this._AreaElement(Yw + Hw, mw + Hw);
              let Mw = xw[ow * ww.size * Dw + Cw * Dw + 0],
                nw = xw[ow * ww.size * Dw + Cw * Dw + 1],
                Vw = xw[ow * ww.size * Dw + Cw * Dw + 2];
              isNaN(Mw) && (Mw = 0), isNaN(nw) && (nw = 0), isNaN(Vw) && (Vw = 0), 0 === ww.type && (Mw /= 255, nw /= 255, Vw /= 255), ww.gammaSpace && (Mw = Math.pow((0, Kw.e)(Mw), vw.h), nw = Math.pow((0, Kw.e)(nw), vw.h), Vw = Math.pow((0, Kw.e)(Vw), vw.h));
              const Iw = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ww = Math.max(Mw, nw, Vw);
                if (ww > Iw) {
                  const dw = Iw / ww;
                  Mw *= dw, nw *= dw, Vw *= dw
                }
              } else Mw = (0, Kw.e)(Mw, 0, Iw), nw = (0, Kw.e)(nw, 0, Iw), Vw = (0, Kw.e)(Vw, 0, Iw);
              const Nw = new Ow.e(Mw, nw, Vw);
              sw.addLight(bw, Nw, tw), Ww += tw, Yw += Sw
            }
            mw += Cw
          }
        }
        const mw = 6 * (4 * Math.PI) / 6 / Ww;
        return sw.scaleInPlace(mw), sw.convertIncidentRadianceToIrradiance(), sw.convertIrradianceToLambertianRadiance(), ow.f.FromHarmonics(sw)
      }
    }
    Sw._FileFaces = [new Ww("right", new sw.q(1, 0, 0), new sw.q(0, 0, -1), new sw.q(0, -1, 0)), new Ww("left", new sw.q(-1, 0, 0), new sw.q(0, 0, 1), new sw.q(0, -1, 0)), new Ww("up", new sw.q(0, 1, 0), new sw.q(1, 0, 0), new sw.q(0, 0, 1)), new Ww("down", new sw.q(0, -1, 0), new sw.q(1, 0, 0), new sw.q(0, 0, -1)), new Ww("front", new sw.q(0, 0, 1), new sw.q(1, 0, 0), new sw.q(0, -1, 0)), new Ww("back", new sw.q(0, 0, -1), new sw.q(-1, 0, 0), new sw.q(0, -1, 0))], Sw.MAX_HDRI_VALUE = 4096, Sw.PRESERVE_CLAMPED_COLORS = !1
  },
  55555: (ww, dw, xw) => {
    xw.d(dw, {
      DDSTools: () => Dw
    });
    var sw = xw(43944),
      Kw = xw(43799),
      ow = xw(55560),
      vw = xw(44035);
    const Ow = 131072,
      Ww = 131072;

    function Sw(ww) {
      return ww.charCodeAt(0) + (ww.charCodeAt(1) << 8) + (ww.charCodeAt(2) << 16) + (ww.charCodeAt(3) << 24)
    }
    const Cw = Sw("DXT1"),
      Hw = Sw("DXT3"),
      bw = Sw("DXT5"),
      mw = Sw("DX10");
    class Dw {
      static GetDDSInfo(ww) {
        const dw = new Int32Array(ww.buffer, ww.byteOffset, 31),
          xw = new Int32Array(ww.buffer, ww.byteOffset, 35);
        let sw = 1;
        dw[2] & Ow && (sw = Math.max(1, dw[7]));
        const Kw = dw[21],
          ow = Kw === mw ? xw[32] : 0;
        let vw = 0;
        switch (Kw) {
          case 113:
            vw = 2;
            break;
          case 116:
            vw = 1;
            break;
          case mw:
            if (10 === ow) {
              vw = 2;
              break
            }
            if (2 === ow) {
              vw = 1;
              break
            }
        }
        return {
          width: dw[4],
          height: dw[3],
          mipmapCount: sw,
          isFourCC: 4 === (4 & dw[20]),
          isRGB: 64 === (64 & dw[20]),
          isLuminance: (dw[20] & Ww) === Ww,
          isCube: 512 === (512 & dw[28]),
          isCompressed: Kw === Cw || Kw === Hw || Kw === bw,
          dxgiFormat: ow,
          textureType: vw
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ww, dw, xw, sw, Kw, ow) {
        const Ow = new Float32Array(sw),
          Ww = new Uint16Array(Kw, xw);
        let Sw = 0;
        for (let Cw = 0; Cw < dw; Cw++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = 4 * (dw + Cw * ww);
            Ow[Sw] = (0, vw.d)(Ww[xw]), Ow[Sw + 1] = (0, vw.d)(Ww[xw + 1]), Ow[Sw + 2] = (0, vw.d)(Ww[xw + 2]), Dw.StoreLODInAlphaChannel ? Ow[Sw + 3] = ow : Ow[Sw + 3] = (0, vw.d)(Ww[xw + 3]), Sw += 4
          }
        return Ow
      }
      static _GetHalfFloatRGBAArrayBuffer(ww, dw, xw, sw, Kw, ow) {
        if (Dw.StoreLODInAlphaChannel) {
          const Ow = new Uint16Array(sw),
            Ww = new Uint16Array(Kw, xw);
          let Sw = 0;
          for (let xw = 0; xw < dw; xw++)
            for (let dw = 0; dw < ww; dw++) {
              const sw = 4 * (dw + xw * ww);
              Ow[Sw] = Ww[sw], Ow[Sw + 1] = Ww[sw + 1], Ow[Sw + 2] = Ww[sw + 2], Ow[Sw + 3] = (0, vw.h)(ow), Sw += 4
            }
          return Ow
        }
        return new Uint16Array(Kw, xw, sw)
      }
      static _GetFloatRGBAArrayBuffer(ww, dw, xw, sw, Kw, ow) {
        if (Dw.StoreLODInAlphaChannel) {
          const vw = new Float32Array(sw),
            Ow = new Float32Array(Kw, xw);
          let Ww = 0;
          for (let xw = 0; xw < dw; xw++)
            for (let dw = 0; dw < ww; dw++) {
              const sw = 4 * (dw + xw * ww);
              vw[Ww] = Ow[sw], vw[Ww + 1] = Ow[sw + 1], vw[Ww + 2] = Ow[sw + 2], vw[Ww + 3] = ow, Ww += 4
            }
          return vw
        }
        return new Float32Array(Kw, xw, sw)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ww, dw, xw, sw, Kw, ow) {
        const Ow = new Uint16Array(sw),
          Ww = new Float32Array(Kw, xw);
        let Sw = 0;
        for (let Cw = 0; Cw < dw; Cw++)
          for (let dw = 0; dw < ww; dw++) Ow[Sw] = (0, vw.h)(Ww[Sw]), Ow[Sw + 1] = (0, vw.h)(Ww[Sw + 1]), Ow[Sw + 2] = (0, vw.h)(Ww[Sw + 2]), Dw.StoreLODInAlphaChannel ? Ow[Sw + 3] = (0, vw.h)(ow) : Ow[Sw + 3] = (0, vw.h)(Ww[Sw + 3]), Sw += 4;
        return Ow
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ww, dw, xw, Kw, ow, vw) {
        const Ow = new Uint8Array(Kw),
          Ww = new Float32Array(ow, xw);
        let Sw = 0;
        for (let Cw = 0; Cw < dw; Cw++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = 4 * (dw + Cw * ww);
            Ow[Sw] = 255 * (0, sw.e)(Ww[xw]), Ow[Sw + 1] = 255 * (0, sw.e)(Ww[xw + 1]), Ow[Sw + 2] = 255 * (0, sw.e)(Ww[xw + 2]), Dw.StoreLODInAlphaChannel ? Ow[Sw + 3] = vw : Ow[Sw + 3] = 255 * (0, sw.e)(Ww[xw + 3]), Sw += 4
          }
        return Ow
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ww, dw, xw, Kw, ow, Ow) {
        const Ww = new Uint8Array(Kw),
          Sw = new Uint16Array(ow, xw);
        let Cw = 0;
        for (let Hw = 0; Hw < dw; Hw++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = 4 * (dw + Hw * ww);
            Ww[Cw] = 255 * (0, sw.e)((0, vw.d)(Sw[xw])), Ww[Cw + 1] = 255 * (0, sw.e)((0, vw.d)(Sw[xw + 1])), Ww[Cw + 2] = 255 * (0, sw.e)((0, vw.d)(Sw[xw + 2])), Dw.StoreLODInAlphaChannel ? Ww[Cw + 3] = Ow : Ww[Cw + 3] = 255 * (0, sw.e)((0, vw.d)(Sw[xw + 3])), Cw += 4
          }
        return Ww
      }
      static _GetRGBAArrayBuffer(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        const Sw = new Uint8Array(sw),
          Cw = new Uint8Array(Kw, xw);
        let Hw = 0;
        for (let bw = 0; bw < dw; bw++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = 4 * (dw + bw * ww);
            Sw[Hw] = Cw[xw + ow], Sw[Hw + 1] = Cw[xw + vw], Sw[Hw + 2] = Cw[xw + Ow], Sw[Hw + 3] = Cw[xw + Ww], Hw += 4
          }
        return Sw
      }
      static _ExtractLongWordOrder(ww) {
        return 0 === ww || 255 === ww || -16777216 === ww ? 0 : 1 + Dw._ExtractLongWordOrder(ww >> 8)
      }
      static _GetRGBArrayBuffer(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        const Ww = new Uint8Array(sw),
          Sw = new Uint8Array(Kw, xw);
        let Cw = 0;
        for (let Hw = 0; Hw < dw; Hw++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = 3 * (dw + Hw * ww);
            Ww[Cw] = Sw[xw + ow], Ww[Cw + 1] = Sw[xw + vw], Ww[Cw + 2] = Sw[xw + Ow], Cw += 3
          }
        return Ww
      }
      static _GetLuminanceArrayBuffer(ww, dw, xw, sw, Kw) {
        const ow = new Uint8Array(sw),
          vw = new Uint8Array(Kw, xw);
        let Ow = 0;
        for (let Ww = 0; Ww < dw; Ww++)
          for (let dw = 0; dw < ww; dw++) {
            const xw = dw + Ww * ww;
            ow[Ow] = vw[xw], Ow++
          }
        return ow
      }
      static UploadDDSLevels(ww, dw, xw, sw, vw, Ww) {
        let Sw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Yw = arguments.length > 7 ? arguments[7] : void 0,
          tw = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Mw = null;
        sw.sphericalPolynomial && (Mw = []);
        const nw = !!ww.getCaps().s3tc;
        dw.generateMipMaps = vw;
        const Vw = new Int32Array(xw.buffer, xw.byteOffset, 31);
        let Iw, Nw, Pw, yw, Ew, fw, Jw, pw = 0,
          Tw = 0,
          Uw = 1;
        if (542327876 !== Vw[0]) return void Kw.d.Error("Invalid magic number in DDS header");
        if (!sw.isFourCC && !sw.isRGB && !sw.isLuminance) return void Kw.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (sw.isCompressed && !nw) return void Kw.d.Error("Compressed textures are not supported on this platform.");
        let iw = Vw[22];
        yw = Vw[1] + 4;
        let aw = !1;
        if (sw.isFourCC) switch (Iw = Vw[21], Iw) {
          case Cw:
            Uw = 8, Tw = 33777;
            break;
          case Hw:
            Uw = 16, Tw = 33778;
            break;
          case bw:
            Uw = 16, Tw = 33779;
            break;
          case 113:
            aw = !0, iw = 64;
            break;
          case 116:
            aw = !0, iw = 128;
            break;
          case mw: {
            yw += 20;
            let ww = !1;
            switch (sw.dxgiFormat) {
              case 10:
                aw = !0, iw = 64, ww = !0;
                break;
              case 2:
                aw = !0, iw = 128, ww = !0;
                break;
              case 88:
                sw.isRGB = !0, sw.isFourCC = !1, iw = 32, ww = !0
            }
            if (ww) break
          }
          default:
            return void Kw.d.Error(["Unsupported FourCC code:", (Aw = Iw, String.fromCharCode(255 & Aw, Aw >> 8 & 255, Aw >> 16 & 255, Aw >> 24 & 255))])
        }
        var Aw;
        const jw = Dw._ExtractLongWordOrder(Vw[23]),
          hw = Dw._ExtractLongWordOrder(Vw[24]),
          qw = Dw._ExtractLongWordOrder(Vw[25]),
          uw = Dw._ExtractLongWordOrder(Vw[26]);
        aw && (Tw = ww._getRGBABufferInternalSizedFormat(sw.textureType)), fw = 1, Vw[2] & Ow && !1 !== vw && (fw = Math.max(1, Vw[7]));
        const rw = Yw || 0,
          lw = ww.getCaps();
        for (let Kw = rw; Kw < Ww; Kw++) {
          for (Nw = Vw[4], Pw = Vw[3], Jw = 0; Jw < fw; ++Jw) {
            if (-1 === Sw || Sw === Jw) {
              const ow = -1 === Sw ? Jw : 0;
              if (!sw.isCompressed && sw.isFourCC) {
                dw.format = 5, pw = Nw * Pw * 4;
                let sw = null;
                if (ww._badOS || ww._badDesktopOS || !lw.textureHalfFloat && !lw.textureFloat) 128 === iw ? (sw = Dw._GetFloatAsUIntRGBAArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow), Mw && 0 == ow && Mw.push(Dw._GetFloatRGBAArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow))) : 64 === iw && (sw = Dw._GetHalfFloatAsUIntRGBAArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow), Mw && 0 == ow && Mw.push(Dw._GetHalfFloatAsFloatRGBAArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow))), dw.type = 0;
                else {
                  const ww = lw.textureFloat && (tw && lw.textureFloatLinearFiltering || !tw),
                    Kw = lw.textureHalfFloat && (tw && lw.textureHalfFloatLinearFiltering || !tw),
                    vw = (128 === iw || 64 === iw && !Kw) && ww ? 1 : (64 === iw || 128 === iw && !ww) && Kw ? 2 : 0;
                  let Ow, Ww = null;
                  if (128 === iw) switch (vw) {
                    case 1:
                      Ow = Dw._GetFloatRGBAArrayBuffer, Ww = null;
                      break;
                    case 2:
                      Ow = Dw._GetFloatAsHalfFloatRGBAArrayBuffer, Ww = Dw._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ow = Dw._GetFloatAsUIntRGBAArrayBuffer, Ww = Dw._GetFloatRGBAArrayBuffer
                  } else switch (vw) {
                    case 1:
                      Ow = Dw._GetHalfFloatAsFloatRGBAArrayBuffer, Ww = null;
                      break;
                    case 2:
                      Ow = Dw._GetHalfFloatRGBAArrayBuffer, Ww = Dw._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ow = Dw._GetHalfFloatAsUIntRGBAArrayBuffer, Ww = Dw._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  dw.type = vw, sw = Ow(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow), Mw && 0 == ow && Mw.push(Ww ? Ww(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, ow) : sw)
                }
                sw && ww._uploadDataToTextureDirectly(dw, sw, Kw, ow)
              } else if (sw.isRGB) dw.type = 0, 24 === iw ? (dw.format = 4, pw = Nw * Pw * 3, Ew = Dw._GetRGBArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, jw, hw, qw), ww._uploadDataToTextureDirectly(dw, Ew, Kw, ow)) : (dw.format = 5, pw = Nw * Pw * 4, Ew = Dw._GetRGBAArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer, jw, hw, qw, uw), ww._uploadDataToTextureDirectly(dw, Ew, Kw, ow));
              else if (sw.isLuminance) {
                const sw = ww._getUnpackAlignement(),
                  vw = Nw;
                pw = Math.floor((Nw + sw - 1) / sw) * sw * (Pw - 1) + vw, Ew = Dw._GetLuminanceArrayBuffer(Nw, Pw, xw.byteOffset + yw, pw, xw.buffer), dw.format = 1, dw.type = 0, ww._uploadDataToTextureDirectly(dw, Ew, Kw, ow)
              } else pw = Math.max(4, Nw) / 4 * Math.max(4, Pw) / 4 * Uw, Ew = new Uint8Array(xw.buffer, xw.byteOffset + yw, pw), dw.type = 0, ww._uploadCompressedDataToTextureDirectly(dw, Tw, Nw, Pw, Ew, Kw, ow)
            }
            yw += iw ? Nw * Pw * (iw / 8) : pw, Nw *= .5, Pw *= .5, Nw = Math.max(1, Nw), Pw = Math.max(1, Pw)
          }
          if (void 0 !== Yw) break
        }
        Mw && Mw.length > 0 ? sw.sphericalPolynomial = ow.c.ConvertCubeMapToSphericalPolynomial({
          size: Vw[4],
          right: Mw[0],
          left: Mw[1],
          up: Mw[2],
          down: Mw[3],
          front: Mw[4],
          back: Mw[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : sw.sphericalPolynomial = void 0
      }
    }
    Dw.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);