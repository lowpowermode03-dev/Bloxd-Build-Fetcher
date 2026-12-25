export const id = 370;
export const ids = [369, 370];
export const modules = {
  55032: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _DDSTextureLoader: () => Nt
    });
    var kt = Bt(43495),
      St = Bt(55019);
    class Nt {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(tt, rt, Bt, Nt) {
        const gt = rt.eW();
        let Lt, Yt = !1,
          Dt = 1e3;
        if (Array.isArray(tt))
          for (let kt = 0; kt < tt.length; kt++) {
            const Bt = tt[kt];
            Lt = St.DDSTools.GetDDSInfo(Bt), rt.width = Lt.width, rt.height = Lt.height, Yt = (Lt.isRGB || Lt.isLuminance || Lt.mipmapCount > 1) && rt.generateMipMaps, gt._unpackFlipY(Lt.isCompressed), St.DDSTools.UploadDDSLevels(gt, rt, Bt, Lt, Yt, 6, -1, kt), Lt.isFourCC || 1 !== Lt.mipmapCount ? Dt = Lt.mipmapCount - 1 : gt.generateMipMapsForCubemap(rt)
          } else {
            const Nt = tt;
            Lt = St.DDSTools.GetDDSInfo(Nt), rt.width = Lt.width, rt.height = Lt.height, Bt && (Lt.sphericalPolynomial = new kt.h), Yt = (Lt.isRGB || Lt.isLuminance || Lt.mipmapCount > 1) && rt.generateMipMaps, gt._unpackFlipY(Lt.isCompressed), St.DDSTools.UploadDDSLevels(gt, rt, Nt, Lt, Yt, 6), Lt.isFourCC || 1 !== Lt.mipmapCount ? Dt = Lt.mipmapCount - 1 : gt.generateMipMapsForCubemap(rt, !1)
          }
        gt._setCubeMapTextureParams(rt, Yt, Dt), rt.isReady = !0, rt.onLoadedObservable.notifyObservers(rt), rt.onLoadedObservable.clear(), Nt && Nt({
          isDDS: !0,
          width: rt.width,
          info: Lt,
          data: tt,
          texture: rt
        })
      }
      loadData(tt, rt, Bt) {
        const kt = St.DDSTools.GetDDSInfo(tt),
          Nt = (kt.isRGB || kt.isLuminance || kt.mipmapCount > 1) && rt.generateMipMaps && Math.max(kt.width, kt.height) >> kt.mipmapCount - 1 === 1;
        Bt(kt.width, kt.height, Nt, kt.isFourCC, (() => {
          St.DDSTools.UploadDDSLevels(rt.eW(), rt, tt, kt, Nt, 1)
        }))
      }
    }
  },
  55022: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt
    });
    var kt = Bt(43504),
      St = Bt(43519),
      Nt = Bt(43495),
      gt = Bt(43508),
      Lt = Bt(43572);
    class Yt {
      constructor(tt, rt, Bt, kt) {
        this.name = tt, this.worldAxisForNormal = rt, this.worldAxisForFileX = Bt, this.worldAxisForFileY = kt
      }
    }
    class Dt {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.ert()?.eW().flushFramebuffer();
        const rt = tt.getSize().width,
          Bt = tt._sphericalPolynomialTargetSize,
          kt = Bt > 0 ? this._NearestPow2Floor(Bt) : 0,
          St = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          Nt = kt > 0 && kt < rt && St,
          gt = Nt ? Math.max(0, Math.round(Math.log2(rt / kt))) : 0,
          Lt = Nt ? Math.max(1, Math.floor(rt / Math.pow(2, gt))) : rt,
          Yt = tt.readPixels(0, gt, void 0, !1),
          Dt = tt.readPixels(1, gt, void 0, !1);
        let dt, xt;
        tt.isRenderTarget ? (dt = tt.readPixels(3, gt, void 0, !1), xt = tt.readPixels(2, gt, void 0, !1)) : (dt = tt.readPixels(2, gt, void 0, !1), xt = tt.readPixels(3, gt, void 0, !1));
        const nt = tt.readPixels(4, gt, void 0, !1),
          Ut = tt.readPixels(5, gt, void 0, !1),
          Mt = tt.gammaSpace,
          it = kt > 0 && kt < rt && !Nt;
        return new Promise((tt => {
          Promise.all([Dt, Yt, dt, xt, nt, Ut]).then((Bt => {
            let [St, Nt, gt, Yt, Dt, dt] = Bt, xt = Lt;
            if (it) {
              const tt = 4;
              St = this._DownsampleFace(St, rt, kt, tt), Nt = this._DownsampleFace(Nt, rt, kt, tt), gt = this._DownsampleFace(gt, rt, kt, tt), Yt = this._DownsampleFace(Yt, rt, kt, tt), Dt = this._DownsampleFace(Dt, rt, kt, tt), dt = this._DownsampleFace(dt, rt, kt, tt), xt = kt
            }
            const nt = {
              size: xt,
              right: Nt,
              left: St,
              up: gt,
              down: Yt,
              front: Dt,
              back: dt,
              format: 5,
              type: St instanceof Float32Array ? 1 : 0,
              gammaSpace: Mt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(nt))
          }))
        }))
      }
      static _AreaElement(tt, rt) {
        return Math.atan2(tt * rt, Math.sqrt(tt * tt + rt * rt + 1))
      }
      static _DownsampleFace(tt, rt, Bt, kt) {
        const St = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          Nt = Bt * Bt * kt,
          gt = new Float32Array(Nt),
          Lt = rt / Bt,
          Yt = 1 / (Lt * Lt);
        for (let dt = 0; dt < Bt; dt++) {
          const tt = Math.floor(dt * Lt),
            Nt = Math.floor((dt + 1) * Lt);
          for (let Dt = 0; Dt < Bt; Dt++) {
            const xt = Math.floor(Dt * Lt),
              nt = Math.floor((Dt + 1) * Lt),
              Ut = (dt * Bt + Dt) * kt;
            for (let Bt = 0; Bt < kt; Bt++) {
              let Lt = 0;
              for (let gt = tt; gt < Nt; gt++)
                for (let tt = xt; tt < nt; tt++) Lt += St[(gt * rt + tt) * kt + Bt];
              gt[Ut + Bt] = Lt * Yt
            }
          }
        }
        if (tt instanceof Float32Array) return gt;
        const Dt = new(0, tt.constructor)(Nt);
        for (let dt = 0; dt < Nt; dt++) Dt[dt] = gt[dt] + .5 | 0;
        return Dt
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bt = rt > 0 ? this._NearestPow2Floor(rt) : 0;
        if (Bt > 0 && tt.size > Bt) {
          const rt = 5 === tt.format ? 4 : 3,
            kt = ["right", "left", "up", "down", "front", "back"],
            St = {};
          for (const Nt of kt) St[Nt] = this._DownsampleFace(tt[Nt], tt.size, Bt, rt);
          tt = {
            ...tt,
            ...St,
            size: Bt
          }
        }
        const kt = new Nt.d;
        let Yt = 0;
        const Dt = 2 / tt.size,
          dt = Dt,
          xt = .5 * Dt,
          nt = xt - 1;
        for (let Nt = 0; Nt < 6; Nt++) {
          const rt = this._FileFaces[Nt],
            Bt = tt[rt.name];
          let Ut = nt;
          const Mt = 5 === tt.format ? 4 : 3;
          for (let Nt = 0; Nt < tt.size; Nt++) {
            let it = nt;
            for (let dt = 0; dt < tt.size; dt++) {
              const nt = rt.worldAxisForFileX.scale(it).add(rt.worldAxisForFileY.scale(Ut)).add(rt.worldAxisForNormal);
              nt.normalize();
              const Wt = this._AreaElement(it - xt, Ut - xt) - this._AreaElement(it - xt, Ut + xt) - this._AreaElement(it + xt, Ut - xt) + this._AreaElement(it + xt, Ut + xt);
              let ft = Bt[Nt * tt.size * Mt + dt * Mt + 0],
                Kt = Bt[Nt * tt.size * Mt + dt * Mt + 1],
                Zt = Bt[Nt * tt.size * Mt + dt * Mt + 2];
              isNaN(ft) && (ft = 0), isNaN(Kt) && (Kt = 0), isNaN(Zt) && (Zt = 0), 0 === tt.type && (ft /= 255, Kt /= 255, Zt /= 255), tt.gammaSpace && (ft = Math.pow((0, St.e)(ft), gt.g), Kt = Math.pow((0, St.e)(Kt), gt.g), Zt = Math.pow((0, St.e)(Zt), gt.g));
              const Xt = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(ft, Kt, Zt);
                if (tt > Xt) {
                  const rt = Xt / tt;
                  ft *= rt, Kt *= rt, Zt *= rt
                }
              } else ft = (0, St.e)(ft, 0, Xt), Kt = (0, St.e)(Kt, 0, Xt), Zt = (0, St.e)(Zt, 0, Xt);
              const Qt = new Lt.c(ft, Kt, Zt);
              kt.addLight(nt, Qt, Wt), Yt += Wt, it += Dt
            }
            Ut += dt
          }
        }
        const Ut = 6 * (4 * Math.PI) / 6 / Yt;
        return kt.scaleInPlace(Ut), kt.convertIncidentRadianceToIrradiance(), kt.convertIrradianceToLambertianRadiance(), Nt.h.FromHarmonics(kt)
      }
    }
    Dt._FileFaces = [new Yt("right", new kt.o(1, 0, 0), new kt.o(0, 0, -1), new kt.o(0, -1, 0)), new Yt("left", new kt.o(-1, 0, 0), new kt.o(0, 0, 1), new kt.o(0, -1, 0)), new Yt("up", new kt.o(0, 1, 0), new kt.o(1, 0, 0), new kt.o(0, 0, 1)), new Yt("down", new kt.o(0, -1, 0), new kt.o(1, 0, 0), new kt.o(0, 0, -1)), new Yt("front", new kt.o(0, 0, 1), new kt.o(1, 0, 0), new kt.o(0, -1, 0)), new Yt("back", new kt.o(0, 0, -1), new kt.o(-1, 0, 0), new kt.o(0, -1, 0))], Dt.MAX_HDRI_VALUE = 4096, Dt.PRESERVE_CLAMPED_COLORS = !1
  },
  55019: (tt, rt, Bt) => {
    Bt.d(rt, {
      DDSTools: () => Mt
    });
    var kt = Bt(43519),
      St = Bt(43394),
      Nt = Bt(55022),
      gt = Bt(43603);
    const Lt = 131072,
      Yt = 131072;

    function Dt(tt) {
      return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
    }
    const dt = Dt("DXT1"),
      xt = Dt("DXT3"),
      nt = Dt("DXT5"),
      Ut = Dt("DX10");
    class Mt {
      static GetDDSInfo(tt) {
        const rt = new Int32Array(tt.buffer, tt.byteOffset, 31),
          Bt = new Int32Array(tt.buffer, tt.byteOffset, 35);
        let kt = 1;
        rt[2] & Lt && (kt = Math.max(1, rt[7]));
        const St = rt[21],
          Nt = St === Ut ? Bt[32] : 0;
        let gt = 0;
        switch (St) {
          case 113:
            gt = 2;
            break;
          case 116:
            gt = 1;
            break;
          case Ut:
            if (10 === Nt) {
              gt = 2;
              break
            }
            if (2 === Nt) {
              gt = 1;
              break
            }
        }
        return {
          width: rt[4],
          height: rt[3],
          mipmapCount: kt,
          isFourCC: 4 === (4 & rt[20]),
          isRGB: 64 === (64 & rt[20]),
          isLuminance: (rt[20] & Yt) === Yt,
          isCube: 512 === (512 & rt[28]),
          isCompressed: St === dt || St === xt || St === nt,
          dxgiFormat: Nt,
          textureType: gt
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(tt, rt, Bt, kt, St, Nt) {
        const Lt = new Float32Array(kt),
          Yt = new Uint16Array(St, Bt);
        let Dt = 0;
        for (let dt = 0; dt < rt; dt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = 4 * (rt + dt * tt);
            Lt[Dt] = (0, gt.b)(Yt[Bt]), Lt[Dt + 1] = (0, gt.b)(Yt[Bt + 1]), Lt[Dt + 2] = (0, gt.b)(Yt[Bt + 2]), Mt.StoreLODInAlphaChannel ? Lt[Dt + 3] = Nt : Lt[Dt + 3] = (0, gt.b)(Yt[Bt + 3]), Dt += 4
          }
        return Lt
      }
      static _GetHalfFloatRGBAArrayBuffer(tt, rt, Bt, kt, St, Nt) {
        if (Mt.StoreLODInAlphaChannel) {
          const Lt = new Uint16Array(kt),
            Yt = new Uint16Array(St, Bt);
          let Dt = 0;
          for (let Bt = 0; Bt < rt; Bt++)
            for (let rt = 0; rt < tt; rt++) {
              const kt = 4 * (rt + Bt * tt);
              Lt[Dt] = Yt[kt], Lt[Dt + 1] = Yt[kt + 1], Lt[Dt + 2] = Yt[kt + 2], Lt[Dt + 3] = (0, gt.h)(Nt), Dt += 4
            }
          return Lt
        }
        return new Uint16Array(St, Bt, kt)
      }
      static _GetFloatRGBAArrayBuffer(tt, rt, Bt, kt, St, Nt) {
        if (Mt.StoreLODInAlphaChannel) {
          const gt = new Float32Array(kt),
            Lt = new Float32Array(St, Bt);
          let Yt = 0;
          for (let Bt = 0; Bt < rt; Bt++)
            for (let rt = 0; rt < tt; rt++) {
              const kt = 4 * (rt + Bt * tt);
              gt[Yt] = Lt[kt], gt[Yt + 1] = Lt[kt + 1], gt[Yt + 2] = Lt[kt + 2], gt[Yt + 3] = Nt, Yt += 4
            }
          return gt
        }
        return new Float32Array(St, Bt, kt)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(tt, rt, Bt, kt, St, Nt) {
        const Lt = new Uint16Array(kt),
          Yt = new Float32Array(St, Bt);
        let Dt = 0;
        for (let dt = 0; dt < rt; dt++)
          for (let rt = 0; rt < tt; rt++) Lt[Dt] = (0, gt.h)(Yt[Dt]), Lt[Dt + 1] = (0, gt.h)(Yt[Dt + 1]), Lt[Dt + 2] = (0, gt.h)(Yt[Dt + 2]), Mt.StoreLODInAlphaChannel ? Lt[Dt + 3] = (0, gt.h)(Nt) : Lt[Dt + 3] = (0, gt.h)(Yt[Dt + 3]), Dt += 4;
        return Lt
      }
      static _GetFloatAsUIntRGBAArrayBuffer(tt, rt, Bt, St, Nt, gt) {
        const Lt = new Uint8Array(St),
          Yt = new Float32Array(Nt, Bt);
        let Dt = 0;
        for (let dt = 0; dt < rt; dt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = 4 * (rt + dt * tt);
            Lt[Dt] = 255 * (0, kt.e)(Yt[Bt]), Lt[Dt + 1] = 255 * (0, kt.e)(Yt[Bt + 1]), Lt[Dt + 2] = 255 * (0, kt.e)(Yt[Bt + 2]), Mt.StoreLODInAlphaChannel ? Lt[Dt + 3] = gt : Lt[Dt + 3] = 255 * (0, kt.e)(Yt[Bt + 3]), Dt += 4
          }
        return Lt
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(tt, rt, Bt, St, Nt, Lt) {
        const Yt = new Uint8Array(St),
          Dt = new Uint16Array(Nt, Bt);
        let dt = 0;
        for (let xt = 0; xt < rt; xt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = 4 * (rt + xt * tt);
            Yt[dt] = 255 * (0, kt.e)((0, gt.b)(Dt[Bt])), Yt[dt + 1] = 255 * (0, kt.e)((0, gt.b)(Dt[Bt + 1])), Yt[dt + 2] = 255 * (0, kt.e)((0, gt.b)(Dt[Bt + 2])), Mt.StoreLODInAlphaChannel ? Yt[dt + 3] = Lt : Yt[dt + 3] = 255 * (0, kt.e)((0, gt.b)(Dt[Bt + 3])), dt += 4
          }
        return Yt
      }
      static _GetRGBAArrayBuffer(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = new Uint8Array(kt),
          dt = new Uint8Array(St, Bt);
        let xt = 0;
        for (let nt = 0; nt < rt; nt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = 4 * (rt + nt * tt);
            Dt[xt] = dt[Bt + Nt], Dt[xt + 1] = dt[Bt + gt], Dt[xt + 2] = dt[Bt + Lt], Dt[xt + 3] = dt[Bt + Yt], xt += 4
          }
        return Dt
      }
      static _ExtractLongWordOrder(tt) {
        return 0 === tt || 255 === tt || -16777216 === tt ? 0 : 1 + Mt._ExtractLongWordOrder(tt >> 8)
      }
      static _GetRGBArrayBuffer(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        const Yt = new Uint8Array(kt),
          Dt = new Uint8Array(St, Bt);
        let dt = 0;
        for (let xt = 0; xt < rt; xt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = 3 * (rt + xt * tt);
            Yt[dt] = Dt[Bt + Nt], Yt[dt + 1] = Dt[Bt + gt], Yt[dt + 2] = Dt[Bt + Lt], dt += 3
          }
        return Yt
      }
      static _GetLuminanceArrayBuffer(tt, rt, Bt, kt, St) {
        const Nt = new Uint8Array(kt),
          gt = new Uint8Array(St, Bt);
        let Lt = 0;
        for (let Yt = 0; Yt < rt; Yt++)
          for (let rt = 0; rt < tt; rt++) {
            const Bt = rt + Yt * tt;
            Nt[Lt] = gt[Bt], Lt++
          }
        return Nt
      }
      static UploadDDSLevels(tt, rt, Bt, kt, gt, Yt) {
        let Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          it = arguments.length > 7 ? arguments[7] : void 0,
          Wt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ft = null;
        kt.sphericalPolynomial && (ft = []);
        const Kt = !!tt.getCaps().s3tc;
        rt.generateMipMaps = gt;
        const Zt = new Int32Array(Bt.buffer, Bt.byteOffset, 31);
        let Xt, Qt, wt, ht, Ot, jt, Pt, ct = 0,
          bt = 0,
          mt = 1;
        if (542327876 !== Zt[0]) return void St.d.Error("Invalid magic number in DDS header");
        if (!kt.isFourCC && !kt.isRGB && !kt.isLuminance) return void St.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (kt.isCompressed && !Kt) return void St.d.Error("Compressed textures are not supported on this platform.");
        let yt = Zt[22];
        ht = Zt[1] + 4;
        let Ft = !1;
        if (kt.isFourCC) switch (Xt = Zt[21], Xt) {
          case dt:
            mt = 8, bt = 33777;
            break;
          case xt:
            mt = 16, bt = 33778;
            break;
          case nt:
            mt = 16, bt = 33779;
            break;
          case 113:
            Ft = !0, yt = 64;
            break;
          case 116:
            Ft = !0, yt = 128;
            break;
          case Ut: {
            ht += 20;
            let tt = !1;
            switch (kt.dxgiFormat) {
              case 10:
                Ft = !0, yt = 64, tt = !0;
                break;
              case 2:
                Ft = !0, yt = 128, tt = !0;
                break;
              case 88:
                kt.isRGB = !0, kt.isFourCC = !1, yt = 32, tt = !0
            }
            if (tt) break
          }
          default:
            return void St.d.Error(["Unsupported FourCC code:", (pt = Xt, String.fromCharCode(255 & pt, pt >> 8 & 255, pt >> 16 & 255, pt >> 24 & 255))])
        }
        var pt;
        const st = Mt._ExtractLongWordOrder(Zt[23]),
          Ct = Mt._ExtractLongWordOrder(Zt[24]),
          Vt = Mt._ExtractLongWordOrder(Zt[25]),
          Tt = Mt._ExtractLongWordOrder(Zt[26]);
        Ft && (bt = tt._getRGBABufferInternalSizedFormat(kt.textureType)), jt = 1, Zt[2] & Lt && !1 !== gt && (jt = Math.max(1, Zt[7]));
        const ut = it || 0,
          Jt = tt.getCaps();
        for (let St = ut; St < Yt; St++) {
          for (Qt = Zt[4], wt = Zt[3], Pt = 0; Pt < jt; ++Pt) {
            if (-1 === Dt || Dt === Pt) {
              const Nt = -1 === Dt ? Pt : 0;
              if (!kt.isCompressed && kt.isFourCC) {
                rt.format = 5, ct = Qt * wt * 4;
                let kt = null;
                if (tt._badOS || tt._badDesktopOS || !Jt.textureHalfFloat && !Jt.textureFloat) 128 === yt ? (kt = Mt._GetFloatAsUIntRGBAArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt), ft && 0 == Nt && ft.push(Mt._GetFloatRGBAArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt))) : 64 === yt && (kt = Mt._GetHalfFloatAsUIntRGBAArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt), ft && 0 == Nt && ft.push(Mt._GetHalfFloatAsFloatRGBAArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt))), rt.type = 0;
                else {
                  const tt = Jt.textureFloat && (Wt && Jt.textureFloatLinearFiltering || !Wt),
                    St = Jt.textureHalfFloat && (Wt && Jt.textureHalfFloatLinearFiltering || !Wt),
                    gt = (128 === yt || 64 === yt && !St) && tt ? 1 : (64 === yt || 128 === yt && !tt) && St ? 2 : 0;
                  let Lt, Yt = null;
                  if (128 === yt) switch (gt) {
                    case 1:
                      Lt = Mt._GetFloatRGBAArrayBuffer, Yt = null;
                      break;
                    case 2:
                      Lt = Mt._GetFloatAsHalfFloatRGBAArrayBuffer, Yt = Mt._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Lt = Mt._GetFloatAsUIntRGBAArrayBuffer, Yt = Mt._GetFloatRGBAArrayBuffer
                  } else switch (gt) {
                    case 1:
                      Lt = Mt._GetHalfFloatAsFloatRGBAArrayBuffer, Yt = null;
                      break;
                    case 2:
                      Lt = Mt._GetHalfFloatRGBAArrayBuffer, Yt = Mt._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Lt = Mt._GetHalfFloatAsUIntRGBAArrayBuffer, Yt = Mt._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  rt.type = gt, kt = Lt(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt), ft && 0 == Nt && ft.push(Yt ? Yt(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, Nt) : kt)
                }
                kt && tt._uploadDataToTextureDirectly(rt, kt, St, Nt)
              } else if (kt.isRGB) rt.type = 0, 24 === yt ? (rt.format = 4, ct = Qt * wt * 3, Ot = Mt._GetRGBArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, st, Ct, Vt), tt._uploadDataToTextureDirectly(rt, Ot, St, Nt)) : (rt.format = 5, ct = Qt * wt * 4, Ot = Mt._GetRGBAArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer, st, Ct, Vt, Tt), tt._uploadDataToTextureDirectly(rt, Ot, St, Nt));
              else if (kt.isLuminance) {
                const kt = tt._getUnpackAlignement(),
                  gt = Qt;
                ct = Math.floor((Qt + kt - 1) / kt) * kt * (wt - 1) + gt, Ot = Mt._GetLuminanceArrayBuffer(Qt, wt, Bt.byteOffset + ht, ct, Bt.buffer), rt.format = 1, rt.type = 0, tt._uploadDataToTextureDirectly(rt, Ot, St, Nt)
              } else ct = Math.max(4, Qt) / 4 * Math.max(4, wt) / 4 * mt, Ot = new Uint8Array(Bt.buffer, Bt.byteOffset + ht, ct), rt.type = 0, tt._uploadCompressedDataToTextureDirectly(rt, bt, Qt, wt, Ot, St, Nt)
            }
            ht += yt ? Qt * wt * (yt / 8) : ct, Qt *= .5, wt *= .5, Qt = Math.max(1, Qt), wt = Math.max(1, wt)
          }
          if (void 0 !== it) break
        }
        ft && ft.length > 0 ? kt.sphericalPolynomial = Nt.b.ConvertCubeMapToSphericalPolynomial({
          size: Zt[4],
          right: ft[0],
          left: ft[1],
          up: ft[2],
          down: ft[3],
          front: ft[4],
          back: ft[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : kt.sphericalPolynomial = void 0
      }
    }
    Mt.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);