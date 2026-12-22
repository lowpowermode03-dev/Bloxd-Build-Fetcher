export const id = 369;
export const ids = [368, 369];
export const modules = {
  54996: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _DDSTextureLoader: () => ck
    });
    var Qk = Gk(43493),
      hk = Gk(54983);
    class ck {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(kk, mk, Gk, ck) {
        const xk = mk.rU();
        let Hk, Jk = !1,
          dk = 1e3;
        if (Array.isArray(kk))
          for (let Qk = 0; Qk < kk.length; Qk++) {
            const Gk = kk[Qk];
            Hk = hk.DDSTools.GetDDSInfo(Gk), mk.width = Hk.width, mk.height = Hk.height, Jk = (Hk.isRGB || Hk.isLuminance || Hk.mipmapCount > 1) && mk.generateMipMaps, xk._unpackFlipY(Hk.isCompressed), hk.DDSTools.UploadDDSLevels(xk, mk, Gk, Hk, Jk, 6, -1, Qk), Hk.isFourCC || 1 !== Hk.mipmapCount ? dk = Hk.mipmapCount - 1 : xk.generateMipMapsForCubemap(mk)
          } else {
            const ck = kk;
            Hk = hk.DDSTools.GetDDSInfo(ck), mk.width = Hk.width, mk.height = Hk.height, Gk && (Hk.sphericalPolynomial = new Qk.d), Jk = (Hk.isRGB || Hk.isLuminance || Hk.mipmapCount > 1) && mk.generateMipMaps, xk._unpackFlipY(Hk.isCompressed), hk.DDSTools.UploadDDSLevels(xk, mk, ck, Hk, Jk, 6), Hk.isFourCC || 1 !== Hk.mipmapCount ? dk = Hk.mipmapCount - 1 : xk.generateMipMapsForCubemap(mk, !1)
          }
        xk._setCubeMapTextureParams(mk, Jk, dk), mk.isReady = !0, mk.onLoadedObservable.notifyObservers(mk), mk.onLoadedObservable.clear(), ck && ck({
          isDDS: !0,
          width: mk.width,
          info: Hk,
          data: kk,
          texture: mk
        })
      }
      loadData(kk, mk, Gk) {
        const Qk = hk.DDSTools.GetDDSInfo(kk),
          ck = (Qk.isRGB || Qk.isLuminance || Qk.mipmapCount > 1) && mk.generateMipMaps && Math.max(Qk.width, Qk.height) >> Qk.mipmapCount - 1 === 1;
        Gk(Qk.width, Qk.height, ck, Qk.isFourCC, (() => {
          hk.DDSTools.UploadDDSLevels(mk.rU(), mk, kk, Qk, ck, 1)
        }))
      }
    }
  },
  54987: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(43497),
      hk = Gk(43515),
      ck = Gk(43493),
      xk = Gk(43506),
      Hk = Gk(43579);
    class Jk {
      constructor(kk, mk, Gk, Qk) {
        this.name = kk, this.worldAxisForNormal = mk, this.worldAxisForFileX = Gk, this.worldAxisForFileY = Qk
      }
    }
    class dk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.xGk()?.rU().flushFramebuffer();
        const mk = kk.getSize().width,
          Gk = kk._sphericalPolynomialTargetSize,
          Qk = Gk > 0 ? this._NearestPow2Floor(Gk) : 0,
          hk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          ck = Qk > 0 && Qk < mk && hk,
          xk = ck ? Math.max(0, Math.round(Math.log2(mk / Qk))) : 0,
          Hk = ck ? Math.max(1, Math.floor(mk / Math.pow(2, xk))) : mk,
          Jk = kk.readPixels(0, xk, void 0, !1),
          dk = kk.readPixels(1, xk, void 0, !1);
        let Zk, jk;
        kk.isRenderTarget ? (Zk = kk.readPixels(3, xk, void 0, !1), jk = kk.readPixels(2, xk, void 0, !1)) : (Zk = kk.readPixels(2, xk, void 0, !1), jk = kk.readPixels(3, xk, void 0, !1));
        const Mk = kk.readPixels(4, xk, void 0, !1),
          nk = kk.readPixels(5, xk, void 0, !1),
          ek = kk.gammaSpace,
          Xk = Qk > 0 && Qk < mk && !ck;
        return new Promise((kk => {
          Promise.all([dk, Jk, Zk, jk, Mk, nk]).then((Gk => {
            let [hk, ck, xk, Jk, dk, Zk] = Gk, jk = Hk;
            if (Xk) {
              const kk = 4;
              hk = this._DownsampleFace(hk, mk, Qk, kk), ck = this._DownsampleFace(ck, mk, Qk, kk), xk = this._DownsampleFace(xk, mk, Qk, kk), Jk = this._DownsampleFace(Jk, mk, Qk, kk), dk = this._DownsampleFace(dk, mk, Qk, kk), Zk = this._DownsampleFace(Zk, mk, Qk, kk), jk = Qk
            }
            const Mk = {
              size: jk,
              right: ck,
              left: hk,
              up: xk,
              down: Jk,
              front: dk,
              back: Zk,
              format: 5,
              type: hk instanceof Float32Array ? 1 : 0,
              gammaSpace: ek
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(Mk))
          }))
        }))
      }
      static _AreaElement(kk, mk) {
        return Math.atan2(kk * mk, Math.sqrt(kk * kk + mk * mk + 1))
      }
      static _DownsampleFace(kk, mk, Gk, Qk) {
        const hk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          ck = Gk * Gk * Qk,
          xk = new Float32Array(ck),
          Hk = mk / Gk,
          Jk = 1 / (Hk * Hk);
        for (let Zk = 0; Zk < Gk; Zk++) {
          const kk = Math.floor(Zk * Hk),
            ck = Math.floor((Zk + 1) * Hk);
          for (let dk = 0; dk < Gk; dk++) {
            const jk = Math.floor(dk * Hk),
              Mk = Math.floor((dk + 1) * Hk),
              nk = (Zk * Gk + dk) * Qk;
            for (let Gk = 0; Gk < Qk; Gk++) {
              let Hk = 0;
              for (let xk = kk; xk < ck; xk++)
                for (let kk = jk; kk < Mk; kk++) Hk += hk[(xk * mk + kk) * Qk + Gk];
              xk[nk + Gk] = Hk * Jk
            }
          }
        }
        if (kk instanceof Float32Array) return xk;
        const dk = new(0, kk.constructor)(ck);
        for (let Zk = 0; Zk < ck; Zk++) dk[Zk] = xk[Zk] + .5 | 0;
        return dk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gk = mk > 0 ? this._NearestPow2Floor(mk) : 0;
        if (Gk > 0 && kk.size > Gk) {
          const mk = 5 === kk.format ? 4 : 3,
            Qk = ["right", "left", "up", "down", "front", "back"],
            hk = {};
          for (const ck of Qk) hk[ck] = this._DownsampleFace(kk[ck], kk.size, Gk, mk);
          kk = {
            ...kk,
            ...hk,
            size: Gk
          }
        }
        const Qk = new ck.c;
        let Jk = 0;
        const dk = 2 / kk.size,
          Zk = dk,
          jk = .5 * dk,
          Mk = jk - 1;
        for (let ck = 0; ck < 6; ck++) {
          const mk = this._FileFaces[ck],
            Gk = kk[mk.name];
          let nk = Mk;
          const ek = 5 === kk.format ? 4 : 3;
          for (let ck = 0; ck < kk.size; ck++) {
            let Xk = Mk;
            for (let Zk = 0; Zk < kk.size; Zk++) {
              const Mk = mk.worldAxisForFileX.scale(Xk).add(mk.worldAxisForFileY.scale(nk)).add(mk.worldAxisForNormal);
              Mk.normalize();
              const Uk = this._AreaElement(Xk - jk, nk - jk) - this._AreaElement(Xk - jk, nk + jk) - this._AreaElement(Xk + jk, nk - jk) + this._AreaElement(Xk + jk, nk + jk);
              let gk = Gk[ck * kk.size * ek + Zk * ek + 0],
                lk = Gk[ck * kk.size * ek + Zk * ek + 1],
                pk = Gk[ck * kk.size * ek + Zk * ek + 2];
              isNaN(gk) && (gk = 0), isNaN(lk) && (lk = 0), isNaN(pk) && (pk = 0), 0 === kk.type && (gk /= 255, lk /= 255, pk /= 255), kk.gammaSpace && (gk = Math.pow((0, hk.d)(gk), xk.i), lk = Math.pow((0, hk.d)(lk), xk.i), pk = Math.pow((0, hk.d)(pk), xk.i));
              const qk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(gk, lk, pk);
                if (kk > qk) {
                  const mk = qk / kk;
                  gk *= mk, lk *= mk, pk *= mk
                }
              } else gk = (0, hk.d)(gk, 0, qk), lk = (0, hk.d)(lk, 0, qk), pk = (0, hk.d)(pk, 0, qk);
              const Ck = new Hk.d(gk, lk, pk);
              Qk.addLight(Mk, Ck, Uk), Jk += Uk, Xk += dk
            }
            nk += Zk
          }
        }
        const nk = 6 * (4 * Math.PI) / 6 / Jk;
        return Qk.scaleInPlace(nk), Qk.convertIncidentRadianceToIrradiance(), Qk.convertIrradianceToLambertianRadiance(), ck.d.FromHarmonics(Qk)
      }
    }
    dk._FileFaces = [new Jk("right", new Qk.m(1, 0, 0), new Qk.m(0, 0, -1), new Qk.m(0, -1, 0)), new Jk("left", new Qk.m(-1, 0, 0), new Qk.m(0, 0, 1), new Qk.m(0, -1, 0)), new Jk("up", new Qk.m(0, 1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, 1)), new Jk("down", new Qk.m(0, -1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, -1)), new Jk("front", new Qk.m(0, 0, 1), new Qk.m(1, 0, 0), new Qk.m(0, -1, 0)), new Jk("back", new Qk.m(0, 0, -1), new Qk.m(-1, 0, 0), new Qk.m(0, -1, 0))], dk.MAX_HDRI_VALUE = 4096, dk.PRESERVE_CLAMPED_COLORS = !1
  },
  54983: (kk, mk, Gk) => {
    Gk.d(mk, {
      DDSTools: () => ek
    });
    var Qk = Gk(43515),
      hk = Gk(43376),
      ck = Gk(54987),
      xk = Gk(43612);
    const Hk = 131072,
      Jk = 131072;

    function dk(kk) {
      return kk.charCodeAt(0) + (kk.charCodeAt(1) << 8) + (kk.charCodeAt(2) << 16) + (kk.charCodeAt(3) << 24)
    }
    const Zk = dk("DXT1"),
      jk = dk("DXT3"),
      Mk = dk("DXT5"),
      nk = dk("DX10");
    class ek {
      static GetDDSInfo(kk) {
        const mk = new Int32Array(kk.buffer, kk.byteOffset, 31),
          Gk = new Int32Array(kk.buffer, kk.byteOffset, 35);
        let Qk = 1;
        mk[2] & Hk && (Qk = Math.max(1, mk[7]));
        const hk = mk[21],
          ck = hk === nk ? Gk[32] : 0;
        let xk = 0;
        switch (hk) {
          case 113:
            xk = 2;
            break;
          case 116:
            xk = 1;
            break;
          case nk:
            if (10 === ck) {
              xk = 2;
              break
            }
            if (2 === ck) {
              xk = 1;
              break
            }
        }
        return {
          width: mk[4],
          height: mk[3],
          mipmapCount: Qk,
          isFourCC: 4 === (4 & mk[20]),
          isRGB: 64 === (64 & mk[20]),
          isLuminance: (mk[20] & Jk) === Jk,
          isCube: 512 === (512 & mk[28]),
          isCompressed: hk === Zk || hk === jk || hk === Mk,
          dxgiFormat: ck,
          textureType: xk
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(kk, mk, Gk, Qk, hk, ck) {
        const Hk = new Float32Array(Qk),
          Jk = new Uint16Array(hk, Gk);
        let dk = 0;
        for (let Zk = 0; Zk < mk; Zk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = 4 * (mk + Zk * kk);
            Hk[dk] = (0, xk.c)(Jk[Gk]), Hk[dk + 1] = (0, xk.c)(Jk[Gk + 1]), Hk[dk + 2] = (0, xk.c)(Jk[Gk + 2]), ek.StoreLODInAlphaChannel ? Hk[dk + 3] = ck : Hk[dk + 3] = (0, xk.c)(Jk[Gk + 3]), dk += 4
          }
        return Hk
      }
      static _GetHalfFloatRGBAArrayBuffer(kk, mk, Gk, Qk, hk, ck) {
        if (ek.StoreLODInAlphaChannel) {
          const Hk = new Uint16Array(Qk),
            Jk = new Uint16Array(hk, Gk);
          let dk = 0;
          for (let Gk = 0; Gk < mk; Gk++)
            for (let mk = 0; mk < kk; mk++) {
              const Qk = 4 * (mk + Gk * kk);
              Hk[dk] = Jk[Qk], Hk[dk + 1] = Jk[Qk + 1], Hk[dk + 2] = Jk[Qk + 2], Hk[dk + 3] = (0, xk.j)(ck), dk += 4
            }
          return Hk
        }
        return new Uint16Array(hk, Gk, Qk)
      }
      static _GetFloatRGBAArrayBuffer(kk, mk, Gk, Qk, hk, ck) {
        if (ek.StoreLODInAlphaChannel) {
          const xk = new Float32Array(Qk),
            Hk = new Float32Array(hk, Gk);
          let Jk = 0;
          for (let Gk = 0; Gk < mk; Gk++)
            for (let mk = 0; mk < kk; mk++) {
              const Qk = 4 * (mk + Gk * kk);
              xk[Jk] = Hk[Qk], xk[Jk + 1] = Hk[Qk + 1], xk[Jk + 2] = Hk[Qk + 2], xk[Jk + 3] = ck, Jk += 4
            }
          return xk
        }
        return new Float32Array(hk, Gk, Qk)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(kk, mk, Gk, Qk, hk, ck) {
        const Hk = new Uint16Array(Qk),
          Jk = new Float32Array(hk, Gk);
        let dk = 0;
        for (let Zk = 0; Zk < mk; Zk++)
          for (let mk = 0; mk < kk; mk++) Hk[dk] = (0, xk.j)(Jk[dk]), Hk[dk + 1] = (0, xk.j)(Jk[dk + 1]), Hk[dk + 2] = (0, xk.j)(Jk[dk + 2]), ek.StoreLODInAlphaChannel ? Hk[dk + 3] = (0, xk.j)(ck) : Hk[dk + 3] = (0, xk.j)(Jk[dk + 3]), dk += 4;
        return Hk
      }
      static _GetFloatAsUIntRGBAArrayBuffer(kk, mk, Gk, hk, ck, xk) {
        const Hk = new Uint8Array(hk),
          Jk = new Float32Array(ck, Gk);
        let dk = 0;
        for (let Zk = 0; Zk < mk; Zk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = 4 * (mk + Zk * kk);
            Hk[dk] = 255 * (0, Qk.d)(Jk[Gk]), Hk[dk + 1] = 255 * (0, Qk.d)(Jk[Gk + 1]), Hk[dk + 2] = 255 * (0, Qk.d)(Jk[Gk + 2]), ek.StoreLODInAlphaChannel ? Hk[dk + 3] = xk : Hk[dk + 3] = 255 * (0, Qk.d)(Jk[Gk + 3]), dk += 4
          }
        return Hk
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(kk, mk, Gk, hk, ck, Hk) {
        const Jk = new Uint8Array(hk),
          dk = new Uint16Array(ck, Gk);
        let Zk = 0;
        for (let jk = 0; jk < mk; jk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = 4 * (mk + jk * kk);
            Jk[Zk] = 255 * (0, Qk.d)((0, xk.c)(dk[Gk])), Jk[Zk + 1] = 255 * (0, Qk.d)((0, xk.c)(dk[Gk + 1])), Jk[Zk + 2] = 255 * (0, Qk.d)((0, xk.c)(dk[Gk + 2])), ek.StoreLODInAlphaChannel ? Jk[Zk + 3] = Hk : Jk[Zk + 3] = 255 * (0, Qk.d)((0, xk.c)(dk[Gk + 3])), Zk += 4
          }
        return Jk
      }
      static _GetRGBAArrayBuffer(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = new Uint8Array(Qk),
          Zk = new Uint8Array(hk, Gk);
        let jk = 0;
        for (let Mk = 0; Mk < mk; Mk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = 4 * (mk + Mk * kk);
            dk[jk] = Zk[Gk + ck], dk[jk + 1] = Zk[Gk + xk], dk[jk + 2] = Zk[Gk + Hk], dk[jk + 3] = Zk[Gk + Jk], jk += 4
          }
        return dk
      }
      static _ExtractLongWordOrder(kk) {
        return 0 === kk || 255 === kk || -16777216 === kk ? 0 : 1 + ek._ExtractLongWordOrder(kk >> 8)
      }
      static _GetRGBArrayBuffer(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        const Jk = new Uint8Array(Qk),
          dk = new Uint8Array(hk, Gk);
        let Zk = 0;
        for (let jk = 0; jk < mk; jk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = 3 * (mk + jk * kk);
            Jk[Zk] = dk[Gk + ck], Jk[Zk + 1] = dk[Gk + xk], Jk[Zk + 2] = dk[Gk + Hk], Zk += 3
          }
        return Jk
      }
      static _GetLuminanceArrayBuffer(kk, mk, Gk, Qk, hk) {
        const ck = new Uint8Array(Qk),
          xk = new Uint8Array(hk, Gk);
        let Hk = 0;
        for (let Jk = 0; Jk < mk; Jk++)
          for (let mk = 0; mk < kk; mk++) {
            const Gk = mk + Jk * kk;
            ck[Hk] = xk[Gk], Hk++
          }
        return ck
      }
      static UploadDDSLevels(kk, mk, Gk, Qk, xk, Jk) {
        let dk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Xk = arguments.length > 7 ? arguments[7] : void 0,
          Uk = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          gk = null;
        Qk.sphericalPolynomial && (gk = []);
        const lk = !!kk.getCaps().s3tc;
        mk.generateMipMaps = xk;
        const pk = new Int32Array(Gk.buffer, Gk.byteOffset, 31);
        let qk, Ck, Rk, Pk, Lk, ik, Ik, Tk = 0,
          vk = 0,
          Sk = 1;
        if (542327876 !== pk[0]) return void hk.c.Error("Invalid magic number in DDS header");
        if (!Qk.isFourCC && !Qk.isRGB && !Qk.isLuminance) return void hk.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Qk.isCompressed && !lk) return void hk.c.Error("Compressed textures are not supported on this platform.");
        let uk = pk[22];
        Pk = pk[1] + 4;
        let Dk = !1;
        if (Qk.isFourCC) switch (qk = pk[21], qk) {
          case Zk:
            Sk = 8, vk = 33777;
            break;
          case jk:
            Sk = 16, vk = 33778;
            break;
          case Mk:
            Sk = 16, vk = 33779;
            break;
          case 113:
            Dk = !0, uk = 64;
            break;
          case 116:
            Dk = !0, uk = 128;
            break;
          case nk: {
            Pk += 20;
            let kk = !1;
            switch (Qk.dxgiFormat) {
              case 10:
                Dk = !0, uk = 64, kk = !0;
                break;
              case 2:
                Dk = !0, uk = 128, kk = !0;
                break;
              case 88:
                Qk.isRGB = !0, Qk.isFourCC = !1, uk = 32, kk = !0
            }
            if (kk) break
          }
          default:
            return void hk.c.Error(["Unsupported FourCC code:", (ak = qk, String.fromCharCode(255 & ak, ak >> 8 & 255, ak >> 16 & 255, ak >> 24 & 255))])
        }
        var ak;
        const wk = ek._ExtractLongWordOrder(pk[23]),
          Ek = ek._ExtractLongWordOrder(pk[24]),
          Yk = ek._ExtractLongWordOrder(pk[25]),
          Ok = ek._ExtractLongWordOrder(pk[26]);
        Dk && (vk = kk._getRGBABufferInternalSizedFormat(Qk.textureType)), ik = 1, pk[2] & Hk && !1 !== xk && (ik = Math.max(1, pk[7]));
        const Kk = Xk || 0,
          bk = kk.getCaps();
        for (let hk = Kk; hk < Jk; hk++) {
          for (Ck = pk[4], Rk = pk[3], Ik = 0; Ik < ik; ++Ik) {
            if (-1 === dk || dk === Ik) {
              const ck = -1 === dk ? Ik : 0;
              if (!Qk.isCompressed && Qk.isFourCC) {
                mk.format = 5, Tk = Ck * Rk * 4;
                let Qk = null;
                if (kk._badOS || kk._badDesktopOS || !bk.textureHalfFloat && !bk.textureFloat) 128 === uk ? (Qk = ek._GetFloatAsUIntRGBAArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck), gk && 0 == ck && gk.push(ek._GetFloatRGBAArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck))) : 64 === uk && (Qk = ek._GetHalfFloatAsUIntRGBAArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck), gk && 0 == ck && gk.push(ek._GetHalfFloatAsFloatRGBAArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck))), mk.type = 0;
                else {
                  const kk = bk.textureFloat && (Uk && bk.textureFloatLinearFiltering || !Uk),
                    hk = bk.textureHalfFloat && (Uk && bk.textureHalfFloatLinearFiltering || !Uk),
                    xk = (128 === uk || 64 === uk && !hk) && kk ? 1 : (64 === uk || 128 === uk && !kk) && hk ? 2 : 0;
                  let Hk, Jk = null;
                  if (128 === uk) switch (xk) {
                    case 1:
                      Hk = ek._GetFloatRGBAArrayBuffer, Jk = null;
                      break;
                    case 2:
                      Hk = ek._GetFloatAsHalfFloatRGBAArrayBuffer, Jk = ek._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Hk = ek._GetFloatAsUIntRGBAArrayBuffer, Jk = ek._GetFloatRGBAArrayBuffer
                  } else switch (xk) {
                    case 1:
                      Hk = ek._GetHalfFloatAsFloatRGBAArrayBuffer, Jk = null;
                      break;
                    case 2:
                      Hk = ek._GetHalfFloatRGBAArrayBuffer, Jk = ek._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Hk = ek._GetHalfFloatAsUIntRGBAArrayBuffer, Jk = ek._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  mk.type = xk, Qk = Hk(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck), gk && 0 == ck && gk.push(Jk ? Jk(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, ck) : Qk)
                }
                Qk && kk._uploadDataToTextureDirectly(mk, Qk, hk, ck)
              } else if (Qk.isRGB) mk.type = 0, 24 === uk ? (mk.format = 4, Tk = Ck * Rk * 3, Lk = ek._GetRGBArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, wk, Ek, Yk), kk._uploadDataToTextureDirectly(mk, Lk, hk, ck)) : (mk.format = 5, Tk = Ck * Rk * 4, Lk = ek._GetRGBAArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer, wk, Ek, Yk, Ok), kk._uploadDataToTextureDirectly(mk, Lk, hk, ck));
              else if (Qk.isLuminance) {
                const Qk = kk._getUnpackAlignement(),
                  xk = Ck;
                Tk = Math.floor((Ck + Qk - 1) / Qk) * Qk * (Rk - 1) + xk, Lk = ek._GetLuminanceArrayBuffer(Ck, Rk, Gk.byteOffset + Pk, Tk, Gk.buffer), mk.format = 1, mk.type = 0, kk._uploadDataToTextureDirectly(mk, Lk, hk, ck)
              } else Tk = Math.max(4, Ck) / 4 * Math.max(4, Rk) / 4 * Sk, Lk = new Uint8Array(Gk.buffer, Gk.byteOffset + Pk, Tk), mk.type = 0, kk._uploadCompressedDataToTextureDirectly(mk, vk, Ck, Rk, Lk, hk, ck)
            }
            Pk += uk ? Ck * Rk * (uk / 8) : Tk, Ck *= .5, Rk *= .5, Ck = Math.max(1, Ck), Rk = Math.max(1, Rk)
          }
          if (void 0 !== Xk) break
        }
        gk && gk.length > 0 ? Qk.sphericalPolynomial = ck.d.ConvertCubeMapToSphericalPolynomial({
          size: pk[4],
          right: gk[0],
          left: gk[1],
          up: gk[2],
          down: gk[3],
          front: gk[4],
          back: gk[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Qk.sphericalPolynomial = void 0
      }
    }
    ek.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);