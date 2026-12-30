export const id = 374;
export const ids = [373, 374];
export const modules = {
  55790: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _DDSTextureLoader: () => Am
    });
    var dm = Um(44219),
      xm = Um(55782);
    class Am {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(mm, Hm, Um, Am) {
        const Dm = Hm.JR();
        let Bm, Pm = !1,
          Lm = 1e3;
        if (Array.isArray(mm))
          for (let dm = 0; dm < mm.length; dm++) {
            const Um = mm[dm];
            Bm = xm.DDSTools.GetDDSInfo(Um), Hm.width = Bm.width, Hm.height = Bm.height, Pm = (Bm.isRGB || Bm.isLuminance || Bm.mipmapCount > 1) && Hm.generateMipMaps, Dm._unpackFlipY(Bm.isCompressed), xm.DDSTools.UploadDDSLevels(Dm, Hm, Um, Bm, Pm, 6, -1, dm), Bm.isFourCC || 1 !== Bm.mipmapCount ? Lm = Bm.mipmapCount - 1 : Dm.generateMipMapsForCubemap(Hm)
          } else {
            const Am = mm;
            Bm = xm.DDSTools.GetDDSInfo(Am), Hm.width = Bm.width, Hm.height = Bm.height, Um && (Bm.sphericalPolynomial = new dm.f), Pm = (Bm.isRGB || Bm.isLuminance || Bm.mipmapCount > 1) && Hm.generateMipMaps, Dm._unpackFlipY(Bm.isCompressed), xm.DDSTools.UploadDDSLevels(Dm, Hm, Am, Bm, Pm, 6), Bm.isFourCC || 1 !== Bm.mipmapCount ? Lm = Bm.mipmapCount - 1 : Dm.generateMipMapsForCubemap(Hm, !1)
          }
        Dm._setCubeMapTextureParams(Hm, Pm, Lm), Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), Am && Am({
          isDDS: !0,
          width: Hm.width,
          info: Bm,
          data: mm,
          texture: Hm
        })
      }
      loadData(mm, Hm, Um) {
        const dm = xm.DDSTools.GetDDSInfo(mm),
          Am = (dm.isRGB || dm.isLuminance || dm.mipmapCount > 1) && Hm.generateMipMaps && Math.max(dm.width, dm.height) >> dm.mipmapCount - 1 === 1;
        Um(dm.width, dm.height, Am, dm.isFourCC, (() => {
          xm.DDSTools.UploadDDSLevels(Hm.JR(), Hm, mm, dm, Am, 1)
        }))
      }
    }
  },
  55784: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm
    });
    var dm = Um(44226),
      xm = Um(44246),
      Am = Um(44219),
      Dm = Um(44234),
      Bm = Um(44287);
    class Pm {
      constructor(mm, Hm, Um, dm) {
        this.name = mm, this.worldAxisForNormal = Hm, this.worldAxisForFileX = Um, this.worldAxisForFileY = dm
      }
    }
    class Lm {
      static _NearestPow2Floor(mm) {
        return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(mm) {
        if (!mm.isCube) return null;
        mm.xUm()?.JR().flushFramebuffer();
        const Hm = mm.getSize().width,
          Um = mm._sphericalPolynomialTargetSize,
          dm = Um > 0 ? this._NearestPow2Floor(Um) : 0,
          xm = !mm.noMipmap && !0 === mm._texture?.generateMipMaps,
          Am = dm > 0 && dm < Hm && xm,
          Dm = Am ? Math.max(0, Math.round(Math.log2(Hm / dm))) : 0,
          Bm = Am ? Math.max(1, Math.floor(Hm / Math.pow(2, Dm))) : Hm,
          Pm = mm.readPixels(0, Dm, void 0, !1),
          Lm = mm.readPixels(1, Dm, void 0, !1);
        let Fm, hm;
        mm.isRenderTarget ? (Fm = mm.readPixels(3, Dm, void 0, !1), hm = mm.readPixels(2, Dm, void 0, !1)) : (Fm = mm.readPixels(2, Dm, void 0, !1), hm = mm.readPixels(3, Dm, void 0, !1));
        const bm = mm.readPixels(4, Dm, void 0, !1),
          am = mm.readPixels(5, Dm, void 0, !1),
          km = mm.gammaSpace,
          Rm = dm > 0 && dm < Hm && !Am;
        return new Promise((mm => {
          Promise.all([Lm, Pm, Fm, hm, bm, am]).then((Um => {
            let [xm, Am, Dm, Pm, Lm, Fm] = Um, hm = Bm;
            if (Rm) {
              const mm = 4;
              xm = this._DownsampleFace(xm, Hm, dm, mm), Am = this._DownsampleFace(Am, Hm, dm, mm), Dm = this._DownsampleFace(Dm, Hm, dm, mm), Pm = this._DownsampleFace(Pm, Hm, dm, mm), Lm = this._DownsampleFace(Lm, Hm, dm, mm), Fm = this._DownsampleFace(Fm, Hm, dm, mm), hm = dm
            }
            const bm = {
              size: hm,
              right: Am,
              left: xm,
              up: Dm,
              down: Pm,
              front: Lm,
              back: Fm,
              format: 5,
              type: xm instanceof Float32Array ? 1 : 0,
              gammaSpace: km
            };
            mm(this.ConvertCubeMapToSphericalPolynomial(bm))
          }))
        }))
      }
      static _AreaElement(mm, Hm) {
        return Math.atan2(mm * Hm, Math.sqrt(mm * mm + Hm * Hm + 1))
      }
      static _DownsampleFace(mm, Hm, Um, dm) {
        const xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
          Am = Um * Um * dm,
          Dm = new Float32Array(Am),
          Bm = Hm / Um,
          Pm = 1 / (Bm * Bm);
        for (let Fm = 0; Fm < Um; Fm++) {
          const mm = Math.floor(Fm * Bm),
            Am = Math.floor((Fm + 1) * Bm);
          for (let Lm = 0; Lm < Um; Lm++) {
            const hm = Math.floor(Lm * Bm),
              bm = Math.floor((Lm + 1) * Bm),
              am = (Fm * Um + Lm) * dm;
            for (let Um = 0; Um < dm; Um++) {
              let Bm = 0;
              for (let Dm = mm; Dm < Am; Dm++)
                for (let mm = hm; mm < bm; mm++) Bm += xm[(Dm * Hm + mm) * dm + Um];
              Dm[am + Um] = Bm * Pm
            }
          }
        }
        if (mm instanceof Float32Array) return Dm;
        const Lm = new(0, mm.constructor)(Am);
        for (let Fm = 0; Fm < Am; Fm++) Lm[Fm] = Dm[Fm] + .5 | 0;
        return Lm
      }
      static ConvertCubeMapToSphericalPolynomial(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Um = Hm > 0 ? this._NearestPow2Floor(Hm) : 0;
        if (Um > 0 && mm.size > Um) {
          const Hm = 5 === mm.format ? 4 : 3,
            dm = ["right", "left", "up", "down", "front", "back"],
            xm = {};
          for (const Am of dm) xm[Am] = this._DownsampleFace(mm[Am], mm.size, Um, Hm);
          mm = {
            ...mm,
            ...xm,
            size: Um
          }
        }
        const dm = new Am.d;
        let Pm = 0;
        const Lm = 2 / mm.size,
          Fm = Lm,
          hm = .5 * Lm,
          bm = hm - 1;
        for (let Am = 0; Am < 6; Am++) {
          const Hm = this._FileFaces[Am],
            Um = mm[Hm.name];
          let am = bm;
          const km = 5 === mm.format ? 4 : 3;
          for (let Am = 0; Am < mm.size; Am++) {
            let Rm = bm;
            for (let Fm = 0; Fm < mm.size; Fm++) {
              const bm = Hm.worldAxisForFileX.scale(Rm).add(Hm.worldAxisForFileY.scale(am)).add(Hm.worldAxisForNormal);
              bm.normalize();
              const lm = this._AreaElement(Rm - hm, am - hm) - this._AreaElement(Rm - hm, am + hm) - this._AreaElement(Rm + hm, am - hm) + this._AreaElement(Rm + hm, am + hm);
              let Im = Um[Am * mm.size * km + Fm * km + 0],
                Nm = Um[Am * mm.size * km + Fm * km + 1],
                sm = Um[Am * mm.size * km + Fm * km + 2];
              isNaN(Im) && (Im = 0), isNaN(Nm) && (Nm = 0), isNaN(sm) && (sm = 0), 0 === mm.type && (Im /= 255, Nm /= 255, sm /= 255), mm.gammaSpace && (Im = Math.pow((0, xm.c)(Im), Dm.j), Nm = Math.pow((0, xm.c)(Nm), Dm.j), sm = Math.pow((0, xm.c)(sm), Dm.j));
              const pm = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const mm = Math.max(Im, Nm, sm);
                if (mm > pm) {
                  const Hm = pm / mm;
                  Im *= Hm, Nm *= Hm, sm *= Hm
                }
              } else Im = (0, xm.c)(Im, 0, pm), Nm = (0, xm.c)(Nm, 0, pm), sm = (0, xm.c)(sm, 0, pm);
              const Mm = new Bm.c(Im, Nm, sm);
              dm.addLight(bm, Mm, lm), Pm += lm, Rm += Lm
            }
            am += Fm
          }
        }
        const am = 6 * (4 * Math.PI) / 6 / Pm;
        return dm.scaleInPlace(am), dm.convertIncidentRadianceToIrradiance(), dm.convertIrradianceToLambertianRadiance(), Am.f.FromHarmonics(dm)
      }
    }
    Lm._FileFaces = [new Pm("right", new dm.m(1, 0, 0), new dm.m(0, 0, -1), new dm.m(0, -1, 0)), new Pm("left", new dm.m(-1, 0, 0), new dm.m(0, 0, 1), new dm.m(0, -1, 0)), new Pm("up", new dm.m(0, 1, 0), new dm.m(1, 0, 0), new dm.m(0, 0, 1)), new Pm("down", new dm.m(0, -1, 0), new dm.m(1, 0, 0), new dm.m(0, 0, -1)), new Pm("front", new dm.m(0, 0, 1), new dm.m(1, 0, 0), new dm.m(0, -1, 0)), new Pm("back", new dm.m(0, 0, -1), new dm.m(-1, 0, 0), new dm.m(0, -1, 0))], Lm.MAX_HDRI_VALUE = 4096, Lm.PRESERVE_CLAMPED_COLORS = !1
  },
  55782: (mm, Hm, Um) => {
    Um.d(Hm, {
      DDSTools: () => km
    });
    var dm = Um(44246),
      xm = Um(44114),
      Am = Um(55784),
      Dm = Um(44311);
    const Bm = 131072,
      Pm = 131072;

    function Lm(mm) {
      return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
    }
    const Fm = Lm("DXT1"),
      hm = Lm("DXT3"),
      bm = Lm("DXT5"),
      am = Lm("DX10");
    class km {
      static GetDDSInfo(mm) {
        const Hm = new Int32Array(mm.buffer, mm.byteOffset, 31),
          Um = new Int32Array(mm.buffer, mm.byteOffset, 35);
        let dm = 1;
        Hm[2] & Bm && (dm = Math.max(1, Hm[7]));
        const xm = Hm[21],
          Am = xm === am ? Um[32] : 0;
        let Dm = 0;
        switch (xm) {
          case 113:
            Dm = 2;
            break;
          case 116:
            Dm = 1;
            break;
          case am:
            if (10 === Am) {
              Dm = 2;
              break
            }
            if (2 === Am) {
              Dm = 1;
              break
            }
        }
        return {
          width: Hm[4],
          height: Hm[3],
          mipmapCount: dm,
          isFourCC: 4 === (4 & Hm[20]),
          isRGB: 64 === (64 & Hm[20]),
          isLuminance: (Hm[20] & Pm) === Pm,
          isCube: 512 === (512 & Hm[28]),
          isCompressed: xm === Fm || xm === hm || xm === bm,
          dxgiFormat: Am,
          textureType: Dm
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(mm, Hm, Um, dm, xm, Am) {
        const Bm = new Float32Array(dm),
          Pm = new Uint16Array(xm, Um);
        let Lm = 0;
        for (let Fm = 0; Fm < Hm; Fm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = 4 * (Hm + Fm * mm);
            Bm[Lm] = (0, Dm.d)(Pm[Um]), Bm[Lm + 1] = (0, Dm.d)(Pm[Um + 1]), Bm[Lm + 2] = (0, Dm.d)(Pm[Um + 2]), km.StoreLODInAlphaChannel ? Bm[Lm + 3] = Am : Bm[Lm + 3] = (0, Dm.d)(Pm[Um + 3]), Lm += 4
          }
        return Bm
      }
      static _GetHalfFloatRGBAArrayBuffer(mm, Hm, Um, dm, xm, Am) {
        if (km.StoreLODInAlphaChannel) {
          const Bm = new Uint16Array(dm),
            Pm = new Uint16Array(xm, Um);
          let Lm = 0;
          for (let Um = 0; Um < Hm; Um++)
            for (let Hm = 0; Hm < mm; Hm++) {
              const dm = 4 * (Hm + Um * mm);
              Bm[Lm] = Pm[dm], Bm[Lm + 1] = Pm[dm + 1], Bm[Lm + 2] = Pm[dm + 2], Bm[Lm + 3] = (0, Dm.g)(Am), Lm += 4
            }
          return Bm
        }
        return new Uint16Array(xm, Um, dm)
      }
      static _GetFloatRGBAArrayBuffer(mm, Hm, Um, dm, xm, Am) {
        if (km.StoreLODInAlphaChannel) {
          const Dm = new Float32Array(dm),
            Bm = new Float32Array(xm, Um);
          let Pm = 0;
          for (let Um = 0; Um < Hm; Um++)
            for (let Hm = 0; Hm < mm; Hm++) {
              const dm = 4 * (Hm + Um * mm);
              Dm[Pm] = Bm[dm], Dm[Pm + 1] = Bm[dm + 1], Dm[Pm + 2] = Bm[dm + 2], Dm[Pm + 3] = Am, Pm += 4
            }
          return Dm
        }
        return new Float32Array(xm, Um, dm)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(mm, Hm, Um, dm, xm, Am) {
        const Bm = new Uint16Array(dm),
          Pm = new Float32Array(xm, Um);
        let Lm = 0;
        for (let Fm = 0; Fm < Hm; Fm++)
          for (let Hm = 0; Hm < mm; Hm++) Bm[Lm] = (0, Dm.g)(Pm[Lm]), Bm[Lm + 1] = (0, Dm.g)(Pm[Lm + 1]), Bm[Lm + 2] = (0, Dm.g)(Pm[Lm + 2]), km.StoreLODInAlphaChannel ? Bm[Lm + 3] = (0, Dm.g)(Am) : Bm[Lm + 3] = (0, Dm.g)(Pm[Lm + 3]), Lm += 4;
        return Bm
      }
      static _GetFloatAsUIntRGBAArrayBuffer(mm, Hm, Um, xm, Am, Dm) {
        const Bm = new Uint8Array(xm),
          Pm = new Float32Array(Am, Um);
        let Lm = 0;
        for (let Fm = 0; Fm < Hm; Fm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = 4 * (Hm + Fm * mm);
            Bm[Lm] = 255 * (0, dm.c)(Pm[Um]), Bm[Lm + 1] = 255 * (0, dm.c)(Pm[Um + 1]), Bm[Lm + 2] = 255 * (0, dm.c)(Pm[Um + 2]), km.StoreLODInAlphaChannel ? Bm[Lm + 3] = Dm : Bm[Lm + 3] = 255 * (0, dm.c)(Pm[Um + 3]), Lm += 4
          }
        return Bm
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(mm, Hm, Um, xm, Am, Bm) {
        const Pm = new Uint8Array(xm),
          Lm = new Uint16Array(Am, Um);
        let Fm = 0;
        for (let hm = 0; hm < Hm; hm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = 4 * (Hm + hm * mm);
            Pm[Fm] = 255 * (0, dm.c)((0, Dm.d)(Lm[Um])), Pm[Fm + 1] = 255 * (0, dm.c)((0, Dm.d)(Lm[Um + 1])), Pm[Fm + 2] = 255 * (0, dm.c)((0, Dm.d)(Lm[Um + 2])), km.StoreLODInAlphaChannel ? Pm[Fm + 3] = Bm : Pm[Fm + 3] = 255 * (0, dm.c)((0, Dm.d)(Lm[Um + 3])), Fm += 4
          }
        return Pm
      }
      static _GetRGBAArrayBuffer(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        const Lm = new Uint8Array(dm),
          Fm = new Uint8Array(xm, Um);
        let hm = 0;
        for (let bm = 0; bm < Hm; bm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = 4 * (Hm + bm * mm);
            Lm[hm] = Fm[Um + Am], Lm[hm + 1] = Fm[Um + Dm], Lm[hm + 2] = Fm[Um + Bm], Lm[hm + 3] = Fm[Um + Pm], hm += 4
          }
        return Lm
      }
      static _ExtractLongWordOrder(mm) {
        return 0 === mm || 255 === mm || -16777216 === mm ? 0 : 1 + km._ExtractLongWordOrder(mm >> 8)
      }
      static _GetRGBArrayBuffer(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        const Pm = new Uint8Array(dm),
          Lm = new Uint8Array(xm, Um);
        let Fm = 0;
        for (let hm = 0; hm < Hm; hm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = 3 * (Hm + hm * mm);
            Pm[Fm] = Lm[Um + Am], Pm[Fm + 1] = Lm[Um + Dm], Pm[Fm + 2] = Lm[Um + Bm], Fm += 3
          }
        return Pm
      }
      static _GetLuminanceArrayBuffer(mm, Hm, Um, dm, xm) {
        const Am = new Uint8Array(dm),
          Dm = new Uint8Array(xm, Um);
        let Bm = 0;
        for (let Pm = 0; Pm < Hm; Pm++)
          for (let Hm = 0; Hm < mm; Hm++) {
            const Um = Hm + Pm * mm;
            Am[Bm] = Dm[Um], Bm++
          }
        return Am
      }
      static UploadDDSLevels(mm, Hm, Um, dm, Dm, Pm) {
        let Lm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Rm = arguments.length > 7 ? arguments[7] : void 0,
          lm = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Im = null;
        dm.sphericalPolynomial && (Im = []);
        const Nm = !!mm.getCaps().s3tc;
        Hm.generateMipMaps = Dm;
        const sm = new Int32Array(Um.buffer, Um.byteOffset, 31);
        let pm, Mm, Km, Qm, qm, cm, Xm, tm = 0,
          jm = 0,
          Zm = 1;
        if (542327876 !== sm[0]) return void xm.c.Error("Invalid magic number in DDS header");
        if (!dm.isFourCC && !dm.isRGB && !dm.isLuminance) return void xm.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (dm.isCompressed && !Nm) return void xm.c.Error("Compressed textures are not supported on this platform.");
        let Cm = sm[22];
        Qm = sm[1] + 4;
        let nm = !1;
        if (dm.isFourCC) switch (pm = sm[21], pm) {
          case Fm:
            Zm = 8, jm = 33777;
            break;
          case hm:
            Zm = 16, jm = 33778;
            break;
          case bm:
            Zm = 16, jm = 33779;
            break;
          case 113:
            nm = !0, Cm = 64;
            break;
          case 116:
            nm = !0, Cm = 128;
            break;
          case am: {
            Qm += 20;
            let mm = !1;
            switch (dm.dxgiFormat) {
              case 10:
                nm = !0, Cm = 64, mm = !0;
                break;
              case 2:
                nm = !0, Cm = 128, mm = !0;
                break;
              case 88:
                dm.isRGB = !0, dm.isFourCC = !1, Cm = 32, mm = !0
            }
            if (mm) break
          }
          default:
            return void xm.c.Error(["Unsupported FourCC code:", (om = pm, String.fromCharCode(255 & om, om >> 8 & 255, om >> 16 & 255, om >> 24 & 255))])
        }
        var om;
        const zm = km._ExtractLongWordOrder(sm[23]),
          Jm = km._ExtractLongWordOrder(sm[24]),
          um = km._ExtractLongWordOrder(sm[25]),
          Tm = km._ExtractLongWordOrder(sm[26]);
        nm && (jm = mm._getRGBABufferInternalSizedFormat(dm.textureType)), cm = 1, sm[2] & Bm && !1 !== Dm && (cm = Math.max(1, sm[7]));
        const em = Rm || 0,
          Sm = mm.getCaps();
        for (let xm = em; xm < Pm; xm++) {
          for (Mm = sm[4], Km = sm[3], Xm = 0; Xm < cm; ++Xm) {
            if (-1 === Lm || Lm === Xm) {
              const Am = -1 === Lm ? Xm : 0;
              if (!dm.isCompressed && dm.isFourCC) {
                Hm.format = 5, tm = Mm * Km * 4;
                let dm = null;
                if (mm._badOS || mm._badDesktopOS || !Sm.textureHalfFloat && !Sm.textureFloat) 128 === Cm ? (dm = km._GetFloatAsUIntRGBAArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am), Im && 0 == Am && Im.push(km._GetFloatRGBAArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am))) : 64 === Cm && (dm = km._GetHalfFloatAsUIntRGBAArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am), Im && 0 == Am && Im.push(km._GetHalfFloatAsFloatRGBAArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am))), Hm.type = 0;
                else {
                  const mm = Sm.textureFloat && (lm && Sm.textureFloatLinearFiltering || !lm),
                    xm = Sm.textureHalfFloat && (lm && Sm.textureHalfFloatLinearFiltering || !lm),
                    Dm = (128 === Cm || 64 === Cm && !xm) && mm ? 1 : (64 === Cm || 128 === Cm && !mm) && xm ? 2 : 0;
                  let Bm, Pm = null;
                  if (128 === Cm) switch (Dm) {
                    case 1:
                      Bm = km._GetFloatRGBAArrayBuffer, Pm = null;
                      break;
                    case 2:
                      Bm = km._GetFloatAsHalfFloatRGBAArrayBuffer, Pm = km._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Bm = km._GetFloatAsUIntRGBAArrayBuffer, Pm = km._GetFloatRGBAArrayBuffer
                  } else switch (Dm) {
                    case 1:
                      Bm = km._GetHalfFloatAsFloatRGBAArrayBuffer, Pm = null;
                      break;
                    case 2:
                      Bm = km._GetHalfFloatRGBAArrayBuffer, Pm = km._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Bm = km._GetHalfFloatAsUIntRGBAArrayBuffer, Pm = km._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Hm.type = Dm, dm = Bm(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am), Im && 0 == Am && Im.push(Pm ? Pm(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, Am) : dm)
                }
                dm && mm._uploadDataToTextureDirectly(Hm, dm, xm, Am)
              } else if (dm.isRGB) Hm.type = 0, 24 === Cm ? (Hm.format = 4, tm = Mm * Km * 3, qm = km._GetRGBArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, zm, Jm, um), mm._uploadDataToTextureDirectly(Hm, qm, xm, Am)) : (Hm.format = 5, tm = Mm * Km * 4, qm = km._GetRGBAArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer, zm, Jm, um, Tm), mm._uploadDataToTextureDirectly(Hm, qm, xm, Am));
              else if (dm.isLuminance) {
                const dm = mm._getUnpackAlignement(),
                  Dm = Mm;
                tm = Math.floor((Mm + dm - 1) / dm) * dm * (Km - 1) + Dm, qm = km._GetLuminanceArrayBuffer(Mm, Km, Um.byteOffset + Qm, tm, Um.buffer), Hm.format = 1, Hm.type = 0, mm._uploadDataToTextureDirectly(Hm, qm, xm, Am)
              } else tm = Math.max(4, Mm) / 4 * Math.max(4, Km) / 4 * Zm, qm = new Uint8Array(Um.buffer, Um.byteOffset + Qm, tm), Hm.type = 0, mm._uploadCompressedDataToTextureDirectly(Hm, jm, Mm, Km, qm, xm, Am)
            }
            Qm += Cm ? Mm * Km * (Cm / 8) : tm, Mm *= .5, Km *= .5, Mm = Math.max(1, Mm), Km = Math.max(1, Km)
          }
          if (void 0 !== Rm) break
        }
        Im && Im.length > 0 ? dm.sphericalPolynomial = Am.b.ConvertCubeMapToSphericalPolynomial({
          size: sm[4],
          right: Im[0],
          left: Im[1],
          up: Im[2],
          down: Im[3],
          front: Im[4],
          back: Im[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : dm.sphericalPolynomial = void 0
      }
    }
    km.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);