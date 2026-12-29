export const id = 374;
export const ids = [373, 374];
export const modules = {
  55664: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _DDSTextureLoader: () => kh
    });
    var xh = Bh(43872),
      Vh = Bh(55654);
    class kh {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(hh, bh, Bh, kh) {
        const Oh = bh.NK();
        let vh, Zh = !1,
          Rh = 1e3;
        if (Array.isArray(hh))
          for (let xh = 0; xh < hh.length; xh++) {
            const Bh = hh[xh];
            vh = Vh.DDSTools.GetDDSInfo(Bh), bh.width = vh.width, bh.height = vh.height, Zh = (vh.isRGB || vh.isLuminance || vh.mipmapCount > 1) && bh.generateMipMaps, Oh._unpackFlipY(vh.isCompressed), Vh.DDSTools.UploadDDSLevels(Oh, bh, Bh, vh, Zh, 6, -1, xh), vh.isFourCC || 1 !== vh.mipmapCount ? Rh = vh.mipmapCount - 1 : Oh.generateMipMapsForCubemap(bh)
          } else {
            const kh = hh;
            vh = Vh.DDSTools.GetDDSInfo(kh), bh.width = vh.width, bh.height = vh.height, Bh && (vh.sphericalPolynomial = new xh.d), Zh = (vh.isRGB || vh.isLuminance || vh.mipmapCount > 1) && bh.generateMipMaps, Oh._unpackFlipY(vh.isCompressed), Vh.DDSTools.UploadDDSLevels(Oh, bh, kh, vh, Zh, 6), vh.isFourCC || 1 !== vh.mipmapCount ? Rh = vh.mipmapCount - 1 : Oh.generateMipMapsForCubemap(bh, !1)
          }
        Oh._setCubeMapTextureParams(bh, Zh, Rh), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), kh && kh({
          isDDS: !0,
          width: bh.width,
          info: vh,
          data: hh,
          texture: bh
        })
      }
      loadData(hh, bh, Bh) {
        const xh = Vh.DDSTools.GetDDSInfo(hh),
          kh = (xh.isRGB || xh.isLuminance || xh.mipmapCount > 1) && bh.generateMipMaps && Math.max(xh.width, xh.height) >> xh.mipmapCount - 1 === 1;
        Bh(xh.width, xh.height, kh, xh.isFourCC, (() => {
          Vh.DDSTools.UploadDDSLevels(bh.NK(), bh, hh, xh, kh, 1)
        }))
      }
    }
  },
  55657: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh
    });
    var xh = Bh(43880),
      Vh = Bh(43896),
      kh = Bh(43872),
      Oh = Bh(43882),
      vh = Bh(43951);
    class Zh {
      constructor(hh, bh, Bh, xh) {
        this.name = hh, this.worldAxisForNormal = bh, this.worldAxisForFileX = Bh, this.worldAxisForFileY = xh
      }
    }
    class Rh {
      static _NearestPow2Floor(hh) {
        return hh <= 1 ? 1 : 1 << Math.floor(Math.log2(hh))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(hh) {
        if (!hh.isCube) return null;
        hh.KBh()?.NK().flushFramebuffer();
        const bh = hh.getSize().width,
          Bh = hh._sphericalPolynomialTargetSize,
          xh = Bh > 0 ? this._NearestPow2Floor(Bh) : 0,
          Vh = !hh.noMipmap && !0 === hh._texture?.generateMipMaps,
          kh = xh > 0 && xh < bh && Vh,
          Oh = kh ? Math.max(0, Math.round(Math.log2(bh / xh))) : 0,
          vh = kh ? Math.max(1, Math.floor(bh / Math.pow(2, Oh))) : bh,
          Zh = hh.readPixels(0, Oh, void 0, !1),
          Rh = hh.readPixels(1, Oh, void 0, !1);
        let nh, oh;
        hh.isRenderTarget ? (nh = hh.readPixels(3, Oh, void 0, !1), oh = hh.readPixels(2, Oh, void 0, !1)) : (nh = hh.readPixels(2, Oh, void 0, !1), oh = hh.readPixels(3, Oh, void 0, !1));
        const Wh = hh.readPixels(4, Oh, void 0, !1),
          Th = hh.readPixels(5, Oh, void 0, !1),
          Hh = hh.gammaSpace,
          th = xh > 0 && xh < bh && !kh;
        return new Promise((hh => {
          Promise.all([Rh, Zh, nh, oh, Wh, Th]).then((Bh => {
            let [Vh, kh, Oh, Zh, Rh, nh] = Bh, oh = vh;
            if (th) {
              const hh = 4;
              Vh = this._DownsampleFace(Vh, bh, xh, hh), kh = this._DownsampleFace(kh, bh, xh, hh), Oh = this._DownsampleFace(Oh, bh, xh, hh), Zh = this._DownsampleFace(Zh, bh, xh, hh), Rh = this._DownsampleFace(Rh, bh, xh, hh), nh = this._DownsampleFace(nh, bh, xh, hh), oh = xh
            }
            const Wh = {
              size: oh,
              right: kh,
              left: Vh,
              up: Oh,
              down: Zh,
              front: Rh,
              back: nh,
              format: 5,
              type: Vh instanceof Float32Array ? 1 : 0,
              gammaSpace: Hh
            };
            hh(this.ConvertCubeMapToSphericalPolynomial(Wh))
          }))
        }))
      }
      static _AreaElement(hh, bh) {
        return Math.atan2(hh * bh, Math.sqrt(hh * hh + bh * bh + 1))
      }
      static _DownsampleFace(hh, bh, Bh, xh) {
        const Vh = hh instanceof Float32Array ? hh : Float32Array.from(hh),
          kh = Bh * Bh * xh,
          Oh = new Float32Array(kh),
          vh = bh / Bh,
          Zh = 1 / (vh * vh);
        for (let nh = 0; nh < Bh; nh++) {
          const hh = Math.floor(nh * vh),
            kh = Math.floor((nh + 1) * vh);
          for (let Rh = 0; Rh < Bh; Rh++) {
            const oh = Math.floor(Rh * vh),
              Wh = Math.floor((Rh + 1) * vh),
              Th = (nh * Bh + Rh) * xh;
            for (let Bh = 0; Bh < xh; Bh++) {
              let vh = 0;
              for (let Oh = hh; Oh < kh; Oh++)
                for (let hh = oh; hh < Wh; hh++) vh += Vh[(Oh * bh + hh) * xh + Bh];
              Oh[Th + Bh] = vh * Zh
            }
          }
        }
        if (hh instanceof Float32Array) return Oh;
        const Rh = new(0, hh.constructor)(kh);
        for (let nh = 0; nh < kh; nh++) Rh[nh] = Oh[nh] + .5 | 0;
        return Rh
      }
      static ConvertCubeMapToSphericalPolynomial(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bh = bh > 0 ? this._NearestPow2Floor(bh) : 0;
        if (Bh > 0 && hh.size > Bh) {
          const bh = 5 === hh.format ? 4 : 3,
            xh = ["right", "left", "up", "down", "front", "back"],
            Vh = {};
          for (const kh of xh) Vh[kh] = this._DownsampleFace(hh[kh], hh.size, Bh, bh);
          hh = {
            ...hh,
            ...Vh,
            size: Bh
          }
        }
        const xh = new kh.c;
        let Zh = 0;
        const Rh = 2 / hh.size,
          nh = Rh,
          oh = .5 * Rh,
          Wh = oh - 1;
        for (let kh = 0; kh < 6; kh++) {
          const bh = this._FileFaces[kh],
            Bh = hh[bh.name];
          let Th = Wh;
          const Hh = 5 === hh.format ? 4 : 3;
          for (let kh = 0; kh < hh.size; kh++) {
            let th = Wh;
            for (let nh = 0; nh < hh.size; nh++) {
              const Wh = bh.worldAxisForFileX.scale(th).add(bh.worldAxisForFileY.scale(Th)).add(bh.worldAxisForNormal);
              Wh.normalize();
              const fh = this._AreaElement(th - oh, Th - oh) - this._AreaElement(th - oh, Th + oh) - this._AreaElement(th + oh, Th - oh) + this._AreaElement(th + oh, Th + oh);
              let Xh = Bh[kh * hh.size * Hh + nh * Hh + 0],
                Kh = Bh[kh * hh.size * Hh + nh * Hh + 1],
                mh = Bh[kh * hh.size * Hh + nh * Hh + 2];
              isNaN(Xh) && (Xh = 0), isNaN(Kh) && (Kh = 0), isNaN(mh) && (mh = 0), 0 === hh.type && (Xh /= 255, Kh /= 255, mh /= 255), hh.gammaSpace && (Xh = Math.pow((0, Vh.c)(Xh), Oh.l), Kh = Math.pow((0, Vh.c)(Kh), Oh.l), mh = Math.pow((0, Vh.c)(mh), Oh.l));
              const wh = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const hh = Math.max(Xh, Kh, mh);
                if (hh > wh) {
                  const bh = wh / hh;
                  Xh *= bh, Kh *= bh, mh *= bh
                }
              } else Xh = (0, Vh.c)(Xh, 0, wh), Kh = (0, Vh.c)(Kh, 0, wh), mh = (0, Vh.c)(mh, 0, wh);
              const lh = new vh.d(Xh, Kh, mh);
              xh.addLight(Wh, lh, fh), Zh += fh, th += Rh
            }
            Th += nh
          }
        }
        const Th = 6 * (4 * Math.PI) / 6 / Zh;
        return xh.scaleInPlace(Th), xh.convertIncidentRadianceToIrradiance(), xh.convertIrradianceToLambertianRadiance(), kh.d.FromHarmonics(xh)
      }
    }
    Rh._FileFaces = [new Zh("right", new xh.l(1, 0, 0), new xh.l(0, 0, -1), new xh.l(0, -1, 0)), new Zh("left", new xh.l(-1, 0, 0), new xh.l(0, 0, 1), new xh.l(0, -1, 0)), new Zh("up", new xh.l(0, 1, 0), new xh.l(1, 0, 0), new xh.l(0, 0, 1)), new Zh("down", new xh.l(0, -1, 0), new xh.l(1, 0, 0), new xh.l(0, 0, -1)), new Zh("front", new xh.l(0, 0, 1), new xh.l(1, 0, 0), new xh.l(0, -1, 0)), new Zh("back", new xh.l(0, 0, -1), new xh.l(-1, 0, 0), new xh.l(0, -1, 0))], Rh.MAX_HDRI_VALUE = 4096, Rh.PRESERVE_CLAMPED_COLORS = !1
  },
  55654: (hh, bh, Bh) => {
    Bh.d(bh, {
      DDSTools: () => Hh
    });
    var xh = Bh(43896),
      Vh = Bh(43759),
      kh = Bh(55657),
      Oh = Bh(43980);
    const vh = 131072,
      Zh = 131072;

    function Rh(hh) {
      return hh.charCodeAt(0) + (hh.charCodeAt(1) << 8) + (hh.charCodeAt(2) << 16) + (hh.charCodeAt(3) << 24)
    }
    const nh = Rh("DXT1"),
      oh = Rh("DXT3"),
      Wh = Rh("DXT5"),
      Th = Rh("DX10");
    class Hh {
      static GetDDSInfo(hh) {
        const bh = new Int32Array(hh.buffer, hh.byteOffset, 31),
          Bh = new Int32Array(hh.buffer, hh.byteOffset, 35);
        let xh = 1;
        bh[2] & vh && (xh = Math.max(1, bh[7]));
        const Vh = bh[21],
          kh = Vh === Th ? Bh[32] : 0;
        let Oh = 0;
        switch (Vh) {
          case 113:
            Oh = 2;
            break;
          case 116:
            Oh = 1;
            break;
          case Th:
            if (10 === kh) {
              Oh = 2;
              break
            }
            if (2 === kh) {
              Oh = 1;
              break
            }
        }
        return {
          width: bh[4],
          height: bh[3],
          mipmapCount: xh,
          isFourCC: 4 === (4 & bh[20]),
          isRGB: 64 === (64 & bh[20]),
          isLuminance: (bh[20] & Zh) === Zh,
          isCube: 512 === (512 & bh[28]),
          isCompressed: Vh === nh || Vh === oh || Vh === Wh,
          dxgiFormat: kh,
          textureType: Oh
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(hh, bh, Bh, xh, Vh, kh) {
        const vh = new Float32Array(xh),
          Zh = new Uint16Array(Vh, Bh);
        let Rh = 0;
        for (let nh = 0; nh < bh; nh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = 4 * (bh + nh * hh);
            vh[Rh] = (0, Oh.e)(Zh[Bh]), vh[Rh + 1] = (0, Oh.e)(Zh[Bh + 1]), vh[Rh + 2] = (0, Oh.e)(Zh[Bh + 2]), Hh.StoreLODInAlphaChannel ? vh[Rh + 3] = kh : vh[Rh + 3] = (0, Oh.e)(Zh[Bh + 3]), Rh += 4
          }
        return vh
      }
      static _GetHalfFloatRGBAArrayBuffer(hh, bh, Bh, xh, Vh, kh) {
        if (Hh.StoreLODInAlphaChannel) {
          const vh = new Uint16Array(xh),
            Zh = new Uint16Array(Vh, Bh);
          let Rh = 0;
          for (let Bh = 0; Bh < bh; Bh++)
            for (let bh = 0; bh < hh; bh++) {
              const xh = 4 * (bh + Bh * hh);
              vh[Rh] = Zh[xh], vh[Rh + 1] = Zh[xh + 1], vh[Rh + 2] = Zh[xh + 2], vh[Rh + 3] = (0, Oh.j)(kh), Rh += 4
            }
          return vh
        }
        return new Uint16Array(Vh, Bh, xh)
      }
      static _GetFloatRGBAArrayBuffer(hh, bh, Bh, xh, Vh, kh) {
        if (Hh.StoreLODInAlphaChannel) {
          const Oh = new Float32Array(xh),
            vh = new Float32Array(Vh, Bh);
          let Zh = 0;
          for (let Bh = 0; Bh < bh; Bh++)
            for (let bh = 0; bh < hh; bh++) {
              const xh = 4 * (bh + Bh * hh);
              Oh[Zh] = vh[xh], Oh[Zh + 1] = vh[xh + 1], Oh[Zh + 2] = vh[xh + 2], Oh[Zh + 3] = kh, Zh += 4
            }
          return Oh
        }
        return new Float32Array(Vh, Bh, xh)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(hh, bh, Bh, xh, Vh, kh) {
        const vh = new Uint16Array(xh),
          Zh = new Float32Array(Vh, Bh);
        let Rh = 0;
        for (let nh = 0; nh < bh; nh++)
          for (let bh = 0; bh < hh; bh++) vh[Rh] = (0, Oh.j)(Zh[Rh]), vh[Rh + 1] = (0, Oh.j)(Zh[Rh + 1]), vh[Rh + 2] = (0, Oh.j)(Zh[Rh + 2]), Hh.StoreLODInAlphaChannel ? vh[Rh + 3] = (0, Oh.j)(kh) : vh[Rh + 3] = (0, Oh.j)(Zh[Rh + 3]), Rh += 4;
        return vh
      }
      static _GetFloatAsUIntRGBAArrayBuffer(hh, bh, Bh, Vh, kh, Oh) {
        const vh = new Uint8Array(Vh),
          Zh = new Float32Array(kh, Bh);
        let Rh = 0;
        for (let nh = 0; nh < bh; nh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = 4 * (bh + nh * hh);
            vh[Rh] = 255 * (0, xh.c)(Zh[Bh]), vh[Rh + 1] = 255 * (0, xh.c)(Zh[Bh + 1]), vh[Rh + 2] = 255 * (0, xh.c)(Zh[Bh + 2]), Hh.StoreLODInAlphaChannel ? vh[Rh + 3] = Oh : vh[Rh + 3] = 255 * (0, xh.c)(Zh[Bh + 3]), Rh += 4
          }
        return vh
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(hh, bh, Bh, Vh, kh, vh) {
        const Zh = new Uint8Array(Vh),
          Rh = new Uint16Array(kh, Bh);
        let nh = 0;
        for (let oh = 0; oh < bh; oh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = 4 * (bh + oh * hh);
            Zh[nh] = 255 * (0, xh.c)((0, Oh.e)(Rh[Bh])), Zh[nh + 1] = 255 * (0, xh.c)((0, Oh.e)(Rh[Bh + 1])), Zh[nh + 2] = 255 * (0, xh.c)((0, Oh.e)(Rh[Bh + 2])), Hh.StoreLODInAlphaChannel ? Zh[nh + 3] = vh : Zh[nh + 3] = 255 * (0, xh.c)((0, Oh.e)(Rh[Bh + 3])), nh += 4
          }
        return Zh
      }
      static _GetRGBAArrayBuffer(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        const Rh = new Uint8Array(xh),
          nh = new Uint8Array(Vh, Bh);
        let oh = 0;
        for (let Wh = 0; Wh < bh; Wh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = 4 * (bh + Wh * hh);
            Rh[oh] = nh[Bh + kh], Rh[oh + 1] = nh[Bh + Oh], Rh[oh + 2] = nh[Bh + vh], Rh[oh + 3] = nh[Bh + Zh], oh += 4
          }
        return Rh
      }
      static _ExtractLongWordOrder(hh) {
        return 0 === hh || 255 === hh || -16777216 === hh ? 0 : 1 + Hh._ExtractLongWordOrder(hh >> 8)
      }
      static _GetRGBArrayBuffer(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        const Zh = new Uint8Array(xh),
          Rh = new Uint8Array(Vh, Bh);
        let nh = 0;
        for (let oh = 0; oh < bh; oh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = 3 * (bh + oh * hh);
            Zh[nh] = Rh[Bh + kh], Zh[nh + 1] = Rh[Bh + Oh], Zh[nh + 2] = Rh[Bh + vh], nh += 3
          }
        return Zh
      }
      static _GetLuminanceArrayBuffer(hh, bh, Bh, xh, Vh) {
        const kh = new Uint8Array(xh),
          Oh = new Uint8Array(Vh, Bh);
        let vh = 0;
        for (let Zh = 0; Zh < bh; Zh++)
          for (let bh = 0; bh < hh; bh++) {
            const Bh = bh + Zh * hh;
            kh[vh] = Oh[Bh], vh++
          }
        return kh
      }
      static UploadDDSLevels(hh, bh, Bh, xh, Oh, Zh) {
        let Rh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          th = arguments.length > 7 ? arguments[7] : void 0,
          fh = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Xh = null;
        xh.sphericalPolynomial && (Xh = []);
        const Kh = !!hh.getCaps().s3tc;
        bh.generateMipMaps = Oh;
        const mh = new Int32Array(Bh.buffer, Bh.byteOffset, 31);
        let wh, lh, Ch, ih, Yh, Qh, Lh, ph = 0,
          dh = 0,
          Ih = 1;
        if (542327876 !== mh[0]) return void Vh.c.Error("Invalid magic number in DDS header");
        if (!xh.isFourCC && !xh.isRGB && !xh.isLuminance) return void Vh.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (xh.isCompressed && !Kh) return void Vh.c.Error("Compressed textures are not supported on this platform.");
        let Jh = mh[22];
        ih = mh[1] + 4;
        let Sh = !1;
        if (xh.isFourCC) switch (wh = mh[21], wh) {
          case nh:
            Ih = 8, dh = 33777;
            break;
          case oh:
            Ih = 16, dh = 33778;
            break;
          case Wh:
            Ih = 16, dh = 33779;
            break;
          case 113:
            Sh = !0, Jh = 64;
            break;
          case 116:
            Sh = !0, Jh = 128;
            break;
          case Th: {
            ih += 20;
            let hh = !1;
            switch (xh.dxgiFormat) {
              case 10:
                Sh = !0, Jh = 64, hh = !0;
                break;
              case 2:
                Sh = !0, Jh = 128, hh = !0;
                break;
              case 88:
                xh.isRGB = !0, xh.isFourCC = !1, Jh = 32, hh = !0
            }
            if (hh) break
          }
          default:
            return void Vh.c.Error(["Unsupported FourCC code:", (ah = wh, String.fromCharCode(255 & ah, ah >> 8 & 255, ah >> 16 & 255, ah >> 24 & 255))])
        }
        var ah;
        const Nh = Hh._ExtractLongWordOrder(mh[23]),
          gh = Hh._ExtractLongWordOrder(mh[24]),
          Fh = Hh._ExtractLongWordOrder(mh[25]),
          sh = Hh._ExtractLongWordOrder(mh[26]);
        Sh && (dh = hh._getRGBABufferInternalSizedFormat(xh.textureType)), Qh = 1, mh[2] & vh && !1 !== Oh && (Qh = Math.max(1, mh[7]));
        const qh = th || 0,
          zh = hh.getCaps();
        for (let Vh = qh; Vh < Zh; Vh++) {
          for (lh = mh[4], Ch = mh[3], Lh = 0; Lh < Qh; ++Lh) {
            if (-1 === Rh || Rh === Lh) {
              const kh = -1 === Rh ? Lh : 0;
              if (!xh.isCompressed && xh.isFourCC) {
                bh.format = 5, ph = lh * Ch * 4;
                let xh = null;
                if (hh._badOS || hh._badDesktopOS || !zh.textureHalfFloat && !zh.textureFloat) 128 === Jh ? (xh = Hh._GetFloatAsUIntRGBAArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh), Xh && 0 == kh && Xh.push(Hh._GetFloatRGBAArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh))) : 64 === Jh && (xh = Hh._GetHalfFloatAsUIntRGBAArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh), Xh && 0 == kh && Xh.push(Hh._GetHalfFloatAsFloatRGBAArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh))), bh.type = 0;
                else {
                  const hh = zh.textureFloat && (fh && zh.textureFloatLinearFiltering || !fh),
                    Vh = zh.textureHalfFloat && (fh && zh.textureHalfFloatLinearFiltering || !fh),
                    Oh = (128 === Jh || 64 === Jh && !Vh) && hh ? 1 : (64 === Jh || 128 === Jh && !hh) && Vh ? 2 : 0;
                  let vh, Zh = null;
                  if (128 === Jh) switch (Oh) {
                    case 1:
                      vh = Hh._GetFloatRGBAArrayBuffer, Zh = null;
                      break;
                    case 2:
                      vh = Hh._GetFloatAsHalfFloatRGBAArrayBuffer, Zh = Hh._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      vh = Hh._GetFloatAsUIntRGBAArrayBuffer, Zh = Hh._GetFloatRGBAArrayBuffer
                  } else switch (Oh) {
                    case 1:
                      vh = Hh._GetHalfFloatAsFloatRGBAArrayBuffer, Zh = null;
                      break;
                    case 2:
                      vh = Hh._GetHalfFloatRGBAArrayBuffer, Zh = Hh._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      vh = Hh._GetHalfFloatAsUIntRGBAArrayBuffer, Zh = Hh._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  bh.type = Oh, xh = vh(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh), Xh && 0 == kh && Xh.push(Zh ? Zh(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh) : xh)
                }
                xh && hh._uploadDataToTextureDirectly(bh, xh, Vh, kh)
              } else if (xh.isRGB) bh.type = 0, 24 === Jh ? (bh.format = 4, ph = lh * Ch * 3, Yh = Hh._GetRGBArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, Nh, gh, Fh), hh._uploadDataToTextureDirectly(bh, Yh, Vh, kh)) : (bh.format = 5, ph = lh * Ch * 4, Yh = Hh._GetRGBAArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, Nh, gh, Fh, sh), hh._uploadDataToTextureDirectly(bh, Yh, Vh, kh));
              else if (xh.isLuminance) {
                const xh = hh._getUnpackAlignement(),
                  Oh = lh;
                ph = Math.floor((lh + xh - 1) / xh) * xh * (Ch - 1) + Oh, Yh = Hh._GetLuminanceArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer), bh.format = 1, bh.type = 0, hh._uploadDataToTextureDirectly(bh, Yh, Vh, kh)
              } else ph = Math.max(4, lh) / 4 * Math.max(4, Ch) / 4 * Ih, Yh = new Uint8Array(Bh.buffer, Bh.byteOffset + ih, ph), bh.type = 0, hh._uploadCompressedDataToTextureDirectly(bh, dh, lh, Ch, Yh, Vh, kh)
            }
            ih += Jh ? lh * Ch * (Jh / 8) : ph, lh *= .5, Ch *= .5, lh = Math.max(1, lh), Ch = Math.max(1, Ch)
          }
          if (void 0 !== th) break
        }
        Xh && Xh.length > 0 ? xh.sphericalPolynomial = kh.b.ConvertCubeMapToSphericalPolynomial({
          size: mh[4],
          right: Xh[0],
          left: Xh[1],
          up: Xh[2],
          down: Xh[3],
          front: Xh[4],
          back: Xh[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : xh.sphericalPolynomial = void 0
      }
    }
    Hh.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);