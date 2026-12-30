export const id = 376;
export const ids = [375, 376];
export const modules = {
  55514: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _DDSTextureLoader: () => Om
    });
    var am = Qm(43868),
      Xm = Qm(55500);
    class Om {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(mm, xm, Qm, Om) {
        const nm = xm.mD();
        let gm, Ym = !1,
          cm = 1e3;
        if (Array.isArray(mm))
          for (let am = 0; am < mm.length; am++) {
            const Qm = mm[am];
            gm = Xm.DDSTools.GetDDSInfo(Qm), xm.width = gm.width, xm.height = gm.height, Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, Qm, gm, Ym, 6, -1, am), gm.isFourCC || 1 !== gm.mipmapCount ? cm = gm.mipmapCount - 1 : nm.generateMipMapsForCubemap(xm)
          } else {
            const Om = mm;
            gm = Xm.DDSTools.GetDDSInfo(Om), xm.width = gm.width, xm.height = gm.height, Qm && (gm.sphericalPolynomial = new am.h), Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, Om, gm, Ym, 6), gm.isFourCC || 1 !== gm.mipmapCount ? cm = gm.mipmapCount - 1 : nm.generateMipMapsForCubemap(xm, !1)
          }
        nm._setCubeMapTextureParams(xm, Ym, cm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), Om && Om({
          isDDS: !0,
          width: xm.width,
          info: gm,
          data: mm,
          texture: xm
        })
      }
      loadData(mm, xm, Qm) {
        const am = Xm.DDSTools.GetDDSInfo(mm),
          Om = (am.isRGB || am.isLuminance || am.mipmapCount > 1) && xm.generateMipMaps && Math.max(am.width, am.height) >> am.mipmapCount - 1 === 1;
        Qm(am.width, am.height, Om, am.isFourCC, (() => {
          Xm.DDSTools.UploadDDSLevels(xm.mD(), xm, mm, am, Om, 1)
        }))
      }
    }
  },
  55502: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(43874),
      Xm = Qm(43891),
      Om = Qm(43868),
      nm = Qm(43881),
      gm = Qm(43950);
    class Ym {
      constructor(mm, xm, Qm, am) {
        this.name = mm, this.worldAxisForNormal = xm, this.worldAxisForFileX = Qm, this.worldAxisForFileY = am
      }
    }
    class cm {
      static _NearestPow2Floor(mm) {
        return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(mm) {
        if (!mm.isCube) return null;
        mm.Vxm()?.mD().flushFramebuffer();
        const xm = mm.getSize().width,
          Qm = mm._sphericalPolynomialTargetSize,
          am = Qm > 0 ? this._NearestPow2Floor(Qm) : 0,
          Xm = !mm.noMipmap && !0 === mm._texture?.generateMipMaps,
          Om = am > 0 && am < xm && Xm,
          nm = Om ? Math.max(0, Math.round(Math.log2(xm / am))) : 0,
          gm = Om ? Math.max(1, Math.floor(xm / Math.pow(2, nm))) : xm,
          Ym = mm.readPixels(0, nm, void 0, !1),
          cm = mm.readPixels(1, nm, void 0, !1);
        let Km, ym;
        mm.isRenderTarget ? (Km = mm.readPixels(3, nm, void 0, !1), ym = mm.readPixels(2, nm, void 0, !1)) : (Km = mm.readPixels(2, nm, void 0, !1), ym = mm.readPixels(3, nm, void 0, !1));
        const em = mm.readPixels(4, nm, void 0, !1),
          Fm = mm.readPixels(5, nm, void 0, !1),
          bm = mm.gammaSpace,
          Vm = am > 0 && am < xm && !Om;
        return new Promise((mm => {
          Promise.all([cm, Ym, Km, ym, em, Fm]).then((Qm => {
            let [Xm, Om, nm, Ym, cm, Km] = Qm, ym = gm;
            if (Vm) {
              const mm = 4;
              Xm = this._DownsampleFace(Xm, xm, am, mm), Om = this._DownsampleFace(Om, xm, am, mm), nm = this._DownsampleFace(nm, xm, am, mm), Ym = this._DownsampleFace(Ym, xm, am, mm), cm = this._DownsampleFace(cm, xm, am, mm), Km = this._DownsampleFace(Km, xm, am, mm), ym = am
            }
            const em = {
              size: ym,
              right: Om,
              left: Xm,
              up: nm,
              down: Ym,
              front: cm,
              back: Km,
              format: 5,
              type: Xm instanceof Float32Array ? 1 : 0,
              gammaSpace: bm
            };
            mm(this.ConvertCubeMapToSphericalPolynomial(em))
          }))
        }))
      }
      static _AreaElement(mm, xm) {
        return Math.atan2(mm * xm, Math.sqrt(mm * mm + xm * xm + 1))
      }
      static _DownsampleFace(mm, xm, Qm, am) {
        const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
          Om = Qm * Qm * am,
          nm = new Float32Array(Om),
          gm = xm / Qm,
          Ym = 1 / (gm * gm);
        for (let Km = 0; Km < Qm; Km++) {
          const mm = Math.floor(Km * gm),
            Om = Math.floor((Km + 1) * gm);
          for (let cm = 0; cm < Qm; cm++) {
            const ym = Math.floor(cm * gm),
              em = Math.floor((cm + 1) * gm),
              Fm = (Km * Qm + cm) * am;
            for (let Qm = 0; Qm < am; Qm++) {
              let gm = 0;
              for (let nm = mm; nm < Om; nm++)
                for (let mm = ym; mm < em; mm++) gm += Xm[(nm * xm + mm) * am + Qm];
              nm[Fm + Qm] = gm * Ym
            }
          }
        }
        if (mm instanceof Float32Array) return nm;
        const cm = new(0, mm.constructor)(Om);
        for (let Km = 0; Km < Om; Km++) cm[Km] = nm[Km] + .5 | 0;
        return cm
      }
      static ConvertCubeMapToSphericalPolynomial(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qm = xm > 0 ? this._NearestPow2Floor(xm) : 0;
        if (Qm > 0 && mm.size > Qm) {
          const xm = 5 === mm.format ? 4 : 3,
            am = ["right", "left", "up", "down", "front", "back"],
            Xm = {};
          for (const Om of am) Xm[Om] = this._DownsampleFace(mm[Om], mm.size, Qm, xm);
          mm = {
            ...mm,
            ...Xm,
            size: Qm
          }
        }
        const am = new Om.e;
        let Ym = 0;
        const cm = 2 / mm.size,
          Km = cm,
          ym = .5 * cm,
          em = ym - 1;
        for (let Om = 0; Om < 6; Om++) {
          const xm = this._FileFaces[Om],
            Qm = mm[xm.name];
          let Fm = em;
          const bm = 5 === mm.format ? 4 : 3;
          for (let Om = 0; Om < mm.size; Om++) {
            let Vm = em;
            for (let Km = 0; Km < mm.size; Km++) {
              const em = xm.worldAxisForFileX.scale(Vm).add(xm.worldAxisForFileY.scale(Fm)).add(xm.worldAxisForNormal);
              em.normalize();
              const Dm = this._AreaElement(Vm - ym, Fm - ym) - this._AreaElement(Vm - ym, Fm + ym) - this._AreaElement(Vm + ym, Fm - ym) + this._AreaElement(Vm + ym, Fm + ym);
              let um = Qm[Om * mm.size * bm + Km * bm + 0],
                Pm = Qm[Om * mm.size * bm + Km * bm + 1],
                tm = Qm[Om * mm.size * bm + Km * bm + 2];
              isNaN(um) && (um = 0), isNaN(Pm) && (Pm = 0), isNaN(tm) && (tm = 0), 0 === mm.type && (um /= 255, Pm /= 255, tm /= 255), mm.gammaSpace && (um = Math.pow((0, Xm.c)(um), nm.h), Pm = Math.pow((0, Xm.c)(Pm), nm.h), tm = Math.pow((0, Xm.c)(tm), nm.h));
              const Jm = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const mm = Math.max(um, Pm, tm);
                if (mm > Jm) {
                  const xm = Jm / mm;
                  um *= xm, Pm *= xm, tm *= xm
                }
              } else um = (0, Xm.c)(um, 0, Jm), Pm = (0, Xm.c)(Pm, 0, Jm), tm = (0, Xm.c)(tm, 0, Jm);
              const Am = new gm.e(um, Pm, tm);
              am.addLight(em, Am, Dm), Ym += Dm, Vm += cm
            }
            Fm += Km
          }
        }
        const Fm = 6 * (4 * Math.PI) / 6 / Ym;
        return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
      }
    }
    cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), new am.n(1, 0, 0), new am.n(0, 0, -1)), new Ym("front", new am.n(0, 0, 1), new am.n(1, 0, 0), new am.n(0, -1, 0)), new Ym("back", new am.n(0, 0, -1), new am.n(-1, 0, 0), new am.n(0, -1, 0))], cm.MAX_HDRI_VALUE = 4096, cm.PRESERVE_CLAMPED_COLORS = !1
  },
  55500: (mm, xm, Qm) => {
    Qm.d(xm, {
      DDSTools: () => bm
    });
    var am = Qm(43891),
      Xm = Qm(43756),
      Om = Qm(55502),
      nm = Qm(43987);
    const gm = 131072,
      Ym = 131072;

    function cm(mm) {
      return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
    }
    const Km = cm("DXT1"),
      ym = cm("DXT3"),
      em = cm("DXT5"),
      Fm = cm("DX10");
    class bm {
      static GetDDSInfo(mm) {
        const xm = new Int32Array(mm.buffer, mm.byteOffset, 31),
          Qm = new Int32Array(mm.buffer, mm.byteOffset, 35);
        let am = 1;
        xm[2] & gm && (am = Math.max(1, xm[7]));
        const Xm = xm[21],
          Om = Xm === Fm ? Qm[32] : 0;
        let nm = 0;
        switch (Xm) {
          case 113:
            nm = 2;
            break;
          case 116:
            nm = 1;
            break;
          case Fm:
            if (10 === Om) {
              nm = 2;
              break
            }
            if (2 === Om) {
              nm = 1;
              break
            }
        }
        return {
          width: xm[4],
          height: xm[3],
          mipmapCount: am,
          isFourCC: 4 === (4 & xm[20]),
          isRGB: 64 === (64 & xm[20]),
          isLuminance: (xm[20] & Ym) === Ym,
          isCube: 512 === (512 & xm[28]),
          isCompressed: Xm === Km || Xm === ym || Xm === em,
          dxgiFormat: Om,
          textureType: nm
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
        const gm = new Float32Array(am),
          Ym = new Uint16Array(Xm, Qm);
        let cm = 0;
        for (let Km = 0; Km < xm; Km++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = 4 * (xm + Km * mm);
            gm[cm] = (0, nm.e)(Ym[Qm]), gm[cm + 1] = (0, nm.e)(Ym[Qm + 1]), gm[cm + 2] = (0, nm.e)(Ym[Qm + 2]), bm.StoreLODInAlphaChannel ? gm[cm + 3] = Om : gm[cm + 3] = (0, nm.e)(Ym[Qm + 3]), cm += 4
          }
        return gm
      }
      static _GetHalfFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
        if (bm.StoreLODInAlphaChannel) {
          const gm = new Uint16Array(am),
            Ym = new Uint16Array(Xm, Qm);
          let cm = 0;
          for (let Qm = 0; Qm < xm; Qm++)
            for (let xm = 0; xm < mm; xm++) {
              const am = 4 * (xm + Qm * mm);
              gm[cm] = Ym[am], gm[cm + 1] = Ym[am + 1], gm[cm + 2] = Ym[am + 2], gm[cm + 3] = (0, nm.h)(Om), cm += 4
            }
          return gm
        }
        return new Uint16Array(Xm, Qm, am)
      }
      static _GetFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
        if (bm.StoreLODInAlphaChannel) {
          const nm = new Float32Array(am),
            gm = new Float32Array(Xm, Qm);
          let Ym = 0;
          for (let Qm = 0; Qm < xm; Qm++)
            for (let xm = 0; xm < mm; xm++) {
              const am = 4 * (xm + Qm * mm);
              nm[Ym] = gm[am], nm[Ym + 1] = gm[am + 1], nm[Ym + 2] = gm[am + 2], nm[Ym + 3] = Om, Ym += 4
            }
          return nm
        }
        return new Float32Array(Xm, Qm, am)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
        const gm = new Uint16Array(am),
          Ym = new Float32Array(Xm, Qm);
        let cm = 0;
        for (let Km = 0; Km < xm; Km++)
          for (let xm = 0; xm < mm; xm++) gm[cm] = (0, nm.h)(Ym[cm]), gm[cm + 1] = (0, nm.h)(Ym[cm + 1]), gm[cm + 2] = (0, nm.h)(Ym[cm + 2]), bm.StoreLODInAlphaChannel ? gm[cm + 3] = (0, nm.h)(Om) : gm[cm + 3] = (0, nm.h)(Ym[cm + 3]), cm += 4;
        return gm
      }
      static _GetFloatAsUIntRGBAArrayBuffer(mm, xm, Qm, Xm, Om, nm) {
        const gm = new Uint8Array(Xm),
          Ym = new Float32Array(Om, Qm);
        let cm = 0;
        for (let Km = 0; Km < xm; Km++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = 4 * (xm + Km * mm);
            gm[cm] = 255 * (0, am.c)(Ym[Qm]), gm[cm + 1] = 255 * (0, am.c)(Ym[Qm + 1]), gm[cm + 2] = 255 * (0, am.c)(Ym[Qm + 2]), bm.StoreLODInAlphaChannel ? gm[cm + 3] = nm : gm[cm + 3] = 255 * (0, am.c)(Ym[Qm + 3]), cm += 4
          }
        return gm
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(mm, xm, Qm, Xm, Om, gm) {
        const Ym = new Uint8Array(Xm),
          cm = new Uint16Array(Om, Qm);
        let Km = 0;
        for (let ym = 0; ym < xm; ym++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = 4 * (xm + ym * mm);
            Ym[Km] = 255 * (0, am.c)((0, nm.e)(cm[Qm])), Ym[Km + 1] = 255 * (0, am.c)((0, nm.e)(cm[Qm + 1])), Ym[Km + 2] = 255 * (0, am.c)((0, nm.e)(cm[Qm + 2])), bm.StoreLODInAlphaChannel ? Ym[Km + 3] = gm : Ym[Km + 3] = 255 * (0, am.c)((0, nm.e)(cm[Qm + 3])), Km += 4
          }
        return Ym
      }
      static _GetRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        const cm = new Uint8Array(am),
          Km = new Uint8Array(Xm, Qm);
        let ym = 0;
        for (let em = 0; em < xm; em++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = 4 * (xm + em * mm);
            cm[ym] = Km[Qm + Om], cm[ym + 1] = Km[Qm + nm], cm[ym + 2] = Km[Qm + gm], cm[ym + 3] = Km[Qm + Ym], ym += 4
          }
        return cm
      }
      static _ExtractLongWordOrder(mm) {
        return 0 === mm || 255 === mm || -16777216 === mm ? 0 : 1 + bm._ExtractLongWordOrder(mm >> 8)
      }
      static _GetRGBArrayBuffer(mm, xm, Qm, am, Xm, Om, nm, gm) {
        const Ym = new Uint8Array(am),
          cm = new Uint8Array(Xm, Qm);
        let Km = 0;
        for (let ym = 0; ym < xm; ym++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = 3 * (xm + ym * mm);
            Ym[Km] = cm[Qm + Om], Ym[Km + 1] = cm[Qm + nm], Ym[Km + 2] = cm[Qm + gm], Km += 3
          }
        return Ym
      }
      static _GetLuminanceArrayBuffer(mm, xm, Qm, am, Xm) {
        const Om = new Uint8Array(am),
          nm = new Uint8Array(Xm, Qm);
        let gm = 0;
        for (let Ym = 0; Ym < xm; Ym++)
          for (let xm = 0; xm < mm; xm++) {
            const Qm = xm + Ym * mm;
            Om[gm] = nm[Qm], gm++
          }
        return Om
      }
      static UploadDDSLevels(mm, xm, Qm, am, nm, Ym) {
        let cm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Vm = arguments.length > 7 ? arguments[7] : void 0,
          Dm = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          um = null;
        am.sphericalPolynomial && (um = []);
        const Pm = !!mm.getCaps().s3tc;
        xm.generateMipMaps = nm;
        const tm = new Int32Array(Qm.buffer, Qm.byteOffset, 31);
        let Jm, Am, Zm, km, om, Sm, Tm, rm = 0,
          dm = 0,
          sm = 1;
        if (542327876 !== tm[0]) return void Xm.c.Error("Invalid magic number in DDS header");
        if (!am.isFourCC && !am.isRGB && !am.isLuminance) return void Xm.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (am.isCompressed && !Pm) return void Xm.c.Error("Compressed textures are not supported on this platform.");
        let Gm = tm[22];
        km = tm[1] + 4;
        let fm = !1;
        if (am.isFourCC) switch (Jm = tm[21], Jm) {
          case Km:
            sm = 8, dm = 33777;
            break;
          case ym:
            sm = 16, dm = 33778;
            break;
          case em:
            sm = 16, dm = 33779;
            break;
          case 113:
            fm = !0, Gm = 64;
            break;
          case 116:
            fm = !0, Gm = 128;
            break;
          case Fm: {
            km += 20;
            let mm = !1;
            switch (am.dxgiFormat) {
              case 10:
                fm = !0, Gm = 64, mm = !0;
                break;
              case 2:
                fm = !0, Gm = 128, mm = !0;
                break;
              case 88:
                am.isRGB = !0, am.isFourCC = !1, Gm = 32, mm = !0
            }
            if (mm) break
          }
          default:
            return void Xm.c.Error(["Unsupported FourCC code:", (hm = Jm, String.fromCharCode(255 & hm, hm >> 8 & 255, hm >> 16 & 255, hm >> 24 & 255))])
        }
        var hm;
        const Um = bm._ExtractLongWordOrder(tm[23]),
          Nm = bm._ExtractLongWordOrder(tm[24]),
          wm = bm._ExtractLongWordOrder(tm[25]),
          Im = bm._ExtractLongWordOrder(tm[26]);
        fm && (dm = mm._getRGBABufferInternalSizedFormat(am.textureType)), Sm = 1, tm[2] & gm && !1 !== nm && (Sm = Math.max(1, tm[7]));
        const Em = Vm || 0,
          Bm = mm.getCaps();
        for (let Xm = Em; Xm < Ym; Xm++) {
          for (Am = tm[4], Zm = tm[3], Tm = 0; Tm < Sm; ++Tm) {
            if (-1 === cm || cm === Tm) {
              const Om = -1 === cm ? Tm : 0;
              if (!am.isCompressed && am.isFourCC) {
                xm.format = 5, rm = Am * Zm * 4;
                let am = null;
                if (mm._badOS || mm._badDesktopOS || !Bm.textureHalfFloat && !Bm.textureFloat) 128 === Gm ? (am = bm._GetFloatAsUIntRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om), um && 0 == Om && um.push(bm._GetFloatRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om))) : 64 === Gm && (am = bm._GetHalfFloatAsUIntRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om), um && 0 == Om && um.push(bm._GetHalfFloatAsFloatRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om))), xm.type = 0;
                else {
                  const mm = Bm.textureFloat && (Dm && Bm.textureFloatLinearFiltering || !Dm),
                    Xm = Bm.textureHalfFloat && (Dm && Bm.textureHalfFloatLinearFiltering || !Dm),
                    nm = (128 === Gm || 64 === Gm && !Xm) && mm ? 1 : (64 === Gm || 128 === Gm && !mm) && Xm ? 2 : 0;
                  let gm, Ym = null;
                  if (128 === Gm) switch (nm) {
                    case 1:
                      gm = bm._GetFloatRGBAArrayBuffer, Ym = null;
                      break;
                    case 2:
                      gm = bm._GetFloatAsHalfFloatRGBAArrayBuffer, Ym = bm._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gm = bm._GetFloatAsUIntRGBAArrayBuffer, Ym = bm._GetFloatRGBAArrayBuffer
                  } else switch (nm) {
                    case 1:
                      gm = bm._GetHalfFloatAsFloatRGBAArrayBuffer, Ym = null;
                      break;
                    case 2:
                      gm = bm._GetHalfFloatRGBAArrayBuffer, Ym = bm._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gm = bm._GetHalfFloatAsUIntRGBAArrayBuffer, Ym = bm._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  xm.type = nm, am = gm(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om), um && 0 == Om && um.push(Ym ? Ym(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om) : am)
                }
                am && mm._uploadDataToTextureDirectly(xm, am, Xm, Om)
              } else if (am.isRGB) xm.type = 0, 24 === Gm ? (xm.format = 4, rm = Am * Zm * 3, om = bm._GetRGBArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Um, Nm, wm), mm._uploadDataToTextureDirectly(xm, om, Xm, Om)) : (xm.format = 5, rm = Am * Zm * 4, om = bm._GetRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Um, Nm, wm, Im), mm._uploadDataToTextureDirectly(xm, om, Xm, Om));
              else if (am.isLuminance) {
                const am = mm._getUnpackAlignement(),
                  nm = Am;
                rm = Math.floor((Am + am - 1) / am) * am * (Zm - 1) + nm, om = bm._GetLuminanceArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer), xm.format = 1, xm.type = 0, mm._uploadDataToTextureDirectly(xm, om, Xm, Om)
              } else rm = Math.max(4, Am) / 4 * Math.max(4, Zm) / 4 * sm, om = new Uint8Array(Qm.buffer, Qm.byteOffset + km, rm), xm.type = 0, mm._uploadCompressedDataToTextureDirectly(xm, dm, Am, Zm, om, Xm, Om)
            }
            km += Gm ? Am * Zm * (Gm / 8) : rm, Am *= .5, Zm *= .5, Am = Math.max(1, Am), Zm = Math.max(1, Zm)
          }
          if (void 0 !== Vm) break
        }
        um && um.length > 0 ? am.sphericalPolynomial = Om.e.ConvertCubeMapToSphericalPolynomial({
          size: tm[4],
          right: um[0],
          left: um[1],
          up: um[2],
          down: um[3],
          front: um[4],
          back: um[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : am.sphericalPolynomial = void 0
      }
    }
    bm.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);