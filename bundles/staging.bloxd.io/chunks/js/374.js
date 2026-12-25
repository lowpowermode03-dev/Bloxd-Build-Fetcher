export const id = 374;
export const ids = [374];
export const modules = {
  55039: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Zt
    });
    var kt = Bt(43543),
      St = Bt(43548),
      Nt = Bt(43367),
      gt = Bt(43504),
      Lt = Bt(43538),
      Yt = Bt(43531),
      Dt = Bt(43417),
      dt = Bt(43430),
      xt = Bt(43626),
      nt = Bt(43709),
      Ut = Bt(43591);

    function Mt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kt = rt.width,
        St = rt.height;
      if (tt instanceof Float32Array) {
        let rt = tt.byteLength / tt.BYTES_PER_ELEMENT;
        const Bt = new Uint8Array(rt);
        for (; --rt >= 0;) {
          let kt = tt[rt];
          kt < 0 ? kt = 0 : kt > 1 && (kt = 1), Bt[rt] = 255 * kt
        }
        tt = Bt
      }
      const Nt = document.createElement("canvas");
      Nt.width = kt, Nt.height = St;
      const gt = Nt.getContext("2d");
      if (!gt) return null;
      const Lt = gt.createImageData(kt, St);
      if (Lt.data.set(tt), gt.putImageData(Lt, 0, 0), Bt) {
        const tt = document.createElement("canvas");
        tt.width = kt, tt.height = St;
        const rt = tt.getContext("2d");
        return rt ? (rt.translate(0, St), rt.scale(1, -1), rt.drawImage(Nt, 0, 0), tt.toDataURL("image/png")) : null
      }
      return Nt.toDataURL("image/png")
    }

    function it(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kt = tt.getInternalTexture();
      if (!kt) return null;
      const St = tt._readPixelsSync(rt, Bt);
      return St ? Mt(St, tt.getSize(), kt.invertY) : null
    }
    async function Wt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kt = tt.getInternalTexture();
      if (!kt) return null;
      const St = await tt.readPixels(rt, Bt);
      return St ? Mt(St, tt.getSize(), kt.invertY) : null
    }
    var ft = Bt(43850),
      Kt = Bt(43558);
    let Zt = (() => {
      var tt;
      let rt, Bt, Mt, Zt, Xt, Qt, wt, ht, Ot, jt, Pt, ct, bt, mt = Lt.e,
        yt = [],
        Ft = [],
        pt = [],
        st = [],
        Ct = [],
        Vt = [],
        Tt = [],
        ut = [],
        Jt = [],
        At = [],
        qt = [],
        zt = [],
        lt = [],
        ot = [],
        et = [],
        Ht = [],
        vt = [],
        It = [],
        Gt = [],
        Rt = [],
        Et = [],
        tr = [],
        rr = [],
        Br = [],
        kr = [];
      return tt = class extends mt {
        static _CreateVideoTexture(rt, Bt, kt) {
          arguments.length > 5 && void 0 !== arguments[5] || tt.TRILINEAR_SAMPLINGMODE;
          throw (0, Dt.m)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(tt) {
          this._isBlocking = tt
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(rt, Bt, St, gt) {
          let Lt, Yt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.TRILINEAR_SAMPLINGMODE,
            Dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            xt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            nt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Ut = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            Mt = arguments.length > 9 ? arguments[9] : void 0,
            it = arguments.length > 10 ? arguments[10] : void 0,
            Wt = arguments.length > 11 ? arguments[11] : void 0,
            Kt = arguments.length > 12 ? arguments[12] : void 0,
            Zt = arguments.length > 13 ? arguments[13] : void 0;
          super(Bt), this.url = ((0, kt.k)(this, yt), (0, kt.k)(this, Ft, null)), this.uOffset = ((0, kt.k)(this, pt), (0, kt.k)(this, st, 0)), this.vOffset = ((0, kt.k)(this, Ct), (0, kt.k)(this, Vt, 0)), this.uScale = ((0, kt.k)(this, Tt), (0, kt.k)(this, ut, 1)), this.vScale = ((0, kt.k)(this, Jt), (0, kt.k)(this, At, 1)), this.uAng = ((0, kt.k)(this, qt), (0, kt.k)(this, zt, 0)), this.vAng = ((0, kt.k)(this, lt), (0, kt.k)(this, ot, 0)), this.wAng = ((0, kt.k)(this, et), (0, kt.k)(this, Ht, 0)), this.uRotationCenter = ((0, kt.k)(this, vt), (0, kt.k)(this, It, .5)), this.vRotationCenter = ((0, kt.k)(this, Gt), (0, kt.k)(this, Rt, .5)), this.wRotationCenter = ((0, kt.k)(this, Et), (0, kt.k)(this, tr, .5)), this.homogeneousRotationInUVTransform = ((0, kt.k)(this, rr), (0, kt.k)(this, Br, !1)), this.inspectableCustomProperties = ((0, kt.k)(this, kr), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Nt.c, this._isBlocking = !0, this.name = rt || "", this.url = rt;
          let Xt = !1,
            Qt = null,
            wt = !0;
          "object" === typeof St && null !== St ? (Lt = St.noMipmap ?? !1, gt = St.invertY ?? !ft.b, Yt = St.samplingMode ?? tt.TRILINEAR_SAMPLINGMODE, Dt = St.onLoad ?? null, xt = St.onError ?? null, nt = St.buffer ?? null, Ut = St.deleteBuffer ?? !1, Mt = St.format, it = St.mimeType, Wt = St.loaderOptions, Kt = St.creationFlags, Xt = St.useSRGBBuffer ?? !1, Qt = St.internalTexture ?? null, wt = St.gammaSpace ?? wt, Zt = St.forcedExtension ?? Zt) : Lt = !!St, this._gammaSpace = wt, this._noMipmap = Lt, this._invertY = void 0 === gt ? !ft.b : gt, this._initialSamplingMode = Yt, this._buffer = nt, this._deleteBuffer = Ut, this._mimeType = it, this._loaderOptions = Wt, this._creationFlags = Kt, this._useSRGBBuffer = Xt, this._forcedExtension = Zt, void 0 !== Mt && (this._format = Mt);
          const ht = this.ert(),
            Ot = this._getEngine();
          if (!Ot) return;
          Ot.onBeforeTextureInitObservable.notifyObservers(this);
          const jt = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Dt && Dt(), !this.isBlocking && ht && ht.resetCachedMaterial()
            },
            Pt = (rt, Bt) => {
              this._loadingError = !0, this._errorObject = {
                message: rt,
                exception: Bt
              }, xt && xt(rt, Bt), tt.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Qt) return this._delayedOnLoad = jt, void(this._delayedOnError = Pt);
          if (this._texture = Qt ?? this._getFromCache(this.url, Lt, Yt, this._invertY, Xt, this.isCube), this._texture)
            if (this._texture.isReady) dt.b.SetImmediate((() => jt()));
            else {
              const tt = this._texture.onLoadedObservable.add(jt);
              this._texture.onErrorObservable.add((rt => {
                Pt(rt.message, rt.exception), this._texture?.onLoadedObservable.remove(tt)
              }))
            }
          else if (ht && ht.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = jt, this._delayedOnError = Pt;
          else {
            try {
              this._texture = Ot.createTexture(this.url, Lt, this._invertY, ht, Yt, jt, Pt, this._buffer, void 0, this._format, this._forcedExtension, it, Wt, Kt, Xt)
            } catch (ct) {
              throw Pt("error loading", ct), ct
            }
            Ut && (this._buffer = null)
          }
        }
        updateURL(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Bt = arguments.length > 2 ? arguments[2] : void 0,
            kt = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.ert().markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, this._buffer = rt, this._forcedExtension = kt, this.delayLoadState = 4;
          const St = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            St ? St() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Bt && Bt()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const tt = this.ert();
          if (!tt) return;
          let rt = this.url;
          !rt && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (rt = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(rt, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? dt.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = tt.eW().createTexture(rt, this._noMipmap, this._invertY, tt, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(tt, rt, Bt, kt) {
          tt *= this._cachedUScale, rt *= this._cachedVScale, tt -= this.uRotationCenter * this._cachedUScale, rt -= this.vRotationCenter * this._cachedVScale, Bt -= this.wRotationCenter, gt.o.TransformCoordinatesFromFloatsToRef(tt, rt, Bt, this._rowGenerationMatrix, kt), kt.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, kt.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, kt.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * tt === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * tt, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = gt.b.Zero(), this._rowGenerationMatrix = new gt.b, this._t0 = gt.o.Zero(), this._t1 = gt.o.Zero(), this._t2 = gt.o.Zero()), gt.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (gt.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, gt.h.Matrix[0]), gt.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, gt.h.Matrix[1]), gt.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, gt.h.Matrix[2]), gt.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, gt.h.Matrix[3]), gt.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gt.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gt.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gt.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), gt.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const rt = this.ert();
          if (!rt) return this._cachedTextureMatrix;
          const Bt = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Bt !== this._cachedIdentity3x2 && rt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const rt = this.ert();
          if (!rt) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== tt.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === rt.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = gt.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = gt.b.Zero());
          const Bt = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case tt.PLANAR_MODE:
              gt.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case tt.PROJECTION_MODE: {
              gt.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const tt = rt.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = tt.updateFlag, tt.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              gt.b.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Bt && rt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const rt = {
            noMipmap: this._noMipmap,
            invertY: this._invertY,
            samplingMode: this.samplingMode,
            onLoad: void 0,
            onError: void 0,
            buffer: this._texture ? this._texture._buffer : void 0,
            deleteBuffer: this._deleteBuffer,
            format: this.textureFormat,
            mimeType: this.mimeType,
            loaderOptions: this._loaderOptions,
            creationFlags: this._creationFlags,
            useSRGBBuffer: this._useSRGBBuffer
          };
          return Kt.c.Clone((() => new tt(this._texture ? this._texture.url : null, this.ert(), rt)), this)
        }
        serialize() {
          const rt = this.name;
          tt.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Bt = super.serialize(tt._SerializeInternalTextureUniqueId);
          if (!Bt) return null;
          if (tt.SerializeBuffers || tt.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Bt.base64String = this._buffer, Bt.name = Bt.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const tt = this.mimeType || "image/png";
            Bt.base64String = `data:${tt};base64,${(0,Ut.i)(this._buffer)}`
          } else(tt.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Bt.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? it(this) : Wt(this));
          return Bt.invertY = this._invertY, Bt.samplingMode = this.samplingMode, Bt._creationFlags = this._creationFlags, Bt._useSRGBBuffer = this._useSRGBBuffer, tt._SerializeInternalTextureUniqueId && (Bt.internalTextureUniqueId = this._texture?.uniqueId), Bt.internalTextureLabel = this._texture?.label, Bt.noMipmap = this._noMipmap, this.name = rt, Bt
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(rt, Bt, kt) {
          if (rt.customType) {
            const tt = xt.e.Instantiate(rt.customType).Parse(rt, Bt, kt);
            return rt.samplingMode && tt.updateSamplingMode && tt._samplingMode && tt._samplingMode !== rt.samplingMode && tt.updateSamplingMode(rt.samplingMode), tt
          }
          if (rt.isCube && !rt.isRenderTarget) return tt._CubeTextureParser(rt, Bt, kt);
          const St = void 0 !== rt.internalTextureUniqueId;
          if (!rt.name && !rt.isRenderTarget && !St) return null;
          let Nt;
          if (St) {
            const tt = Bt.eW().getLoadedTexturesCache();
            for (const Bt of tt)
              if (Bt.uniqueId === rt.internalTextureUniqueId) {
                Nt = Bt;
                break
              }
          }
          const gt = tt => {
            if (tt && tt._texture && (tt._texture._cachedWrapU = null, tt._texture._cachedWrapV = null, tt._texture._cachedWrapR = null), rt.samplingMode) {
              const Bt = rt.samplingMode;
              tt && tt.samplingMode !== Bt && tt.updateSamplingMode(Bt)
            }
            if (tt && rt.animations)
              for (let Bt = 0; Bt < rt.animations.length; Bt++) {
                const kt = rt.animations[Bt],
                  St = (0, Yt.b)("BABYLON.Animation");
                St && tt.animations.push(St.Parse(kt))
              }
            tt && tt._texture && (St && !Nt && tt._texture._setUniqueId(rt.internalTextureUniqueId), tt._texture.label = rt.internalTextureLabel)
          };
          return Kt.c.Parse((() => {
            let St = !0;
            if (rt.noMipmap && (St = !1), rt.mirrorPlane) {
              const kt = tt._CreateMirror(rt.name, rt.renderTargetSize, Bt, St);
              return kt._waitingRenderList = rt.renderList, kt.mirrorPlane = nt.b.FromArray(rt.mirrorPlane), gt(kt), kt
            }
            if (rt.isRenderTarget && !rt.base64String) {
              let kt = null;
              if (rt.isCube) {
                if (Bt.reflectionProbes)
                  for (let tt = 0; tt < Bt.reflectionProbes.length; tt++) {
                    const kt = Bt.reflectionProbes[tt];
                    if (kt.name === rt.name) return kt.cubeTexture
                  }
              } else kt = tt._CreateRenderTargetTexture(rt.name, rt.renderTargetSize, Bt, St, rt._creationFlags ?? 0), kt._waitingRenderList = rt.renderList;
              return gt(kt), kt
            }
            if (rt.isVideo) {
              const Nt = tt._CreateVideoTexture(kt + (rt.url || rt.name), kt + (rt.src || rt.url), Bt, St, rt.invertY, rt.samplingMode, rt.settings || {});
              return gt(Nt), Nt
            } {
              let Lt;
              if ("string" === typeof rt.base64String && rt.base64String && !Nt) {
                const kt = {
                    buffer: rt.base64String,
                    noMipmap: !St,
                    invertY: rt.invertY,
                    samplingMode: rt.samplingMode,
                    useSRGBBuffer: rt._useSRGBBuffer ?? !1,
                    creationFlags: rt._creationFlags ?? 0,
                    onLoad: () => {
                      gt(Lt)
                    }
                  },
                  Nt = rt.base64String,
                  Yt = Nt.startsWith("data:") ? Nt.substring(5) : Nt;
                Lt = tt.CreateFromBase64String("", Yt, Bt, kt), Lt.name = rt.name
              } else {
                let Yt;
                Yt = rt.name && (rt.name.indexOf("://") > 0 || rt.name.startsWith("data:")) ? rt.name : kt + rt.name, rt.url && (rt.url.startsWith("data:") || tt.UseSerializedUrlIfAny) && (Yt = rt.url);
                const Dt = {
                  noMipmap: !St,
                  invertY: rt.invertY,
                  samplingMode: rt.samplingMode,
                  useSRGBBuffer: rt._useSRGBBuffer ?? !1,
                  creationFlags: rt._creationFlags ?? 0,
                  onLoad: () => {
                    gt(Lt)
                  },
                  internalTexture: Nt
                };
                Lt = new tt(Yt, Bt, Dt)
              }
              return Lt
            }
          }), rt, Bt)
        }
        static CreateFromBase64String(rt, Bt, kt, St, Nt) {
          let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.TRILINEAR_SAMPLINGMODE;
          return new tt("data:" + Bt, kt, St, Nt, gt, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, rt, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(rt, Bt, kt) {
          let St = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Nt = arguments.length > 4 ? arguments[4] : void 0,
            gt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Lt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tt.TRILINEAR_SAMPLINGMODE,
            Yt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Dt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            dt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            xt = arguments.length > 10 ? arguments[10] : void 0,
            nt = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== rt.substring(0, 5) && (rt = "data:" + rt), new tt(rt, kt, Nt, gt, Lt, Yt, Dt, Bt, St, dt, void 0, void 0, xt, nt)
        }
      }, (() => {
        const Nt = "function" === typeof Symbol && Symbol.metadata ? Object.create(mt[Symbol.metadata] ?? null) : void 0;
        rt = [(0, St.G)()], Bt = [(0, St.G)()], Mt = [(0, St.G)()], Zt = [(0, St.G)()], Xt = [(0, St.G)()], Qt = [(0, St.G)()], wt = [(0, St.G)()], ht = [(0, St.G)()], Ot = [(0, St.G)()], jt = [(0, St.G)()], Pt = [(0, St.G)()], ct = [(0, St.G)()], bt = [(0, St.G)()], (0, kt.g)(tt, null, bt, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: tt => "isBlocking" in tt,
            get: tt => tt.isBlocking
          },
          metadata: Nt
        }, null, yt), (0, kt.g)(null, null, rt, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: tt => "url" in tt,
            get: tt => tt.url,
            set: (tt, rt) => {
              tt.url = rt
            }
          },
          metadata: Nt
        }, Ft, pt), (0, kt.g)(null, null, Bt, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "uOffset" in tt,
            get: tt => tt.uOffset,
            set: (tt, rt) => {
              tt.uOffset = rt
            }
          },
          metadata: Nt
        }, st, Ct), (0, kt.g)(null, null, Mt, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "vOffset" in tt,
            get: tt => tt.vOffset,
            set: (tt, rt) => {
              tt.vOffset = rt
            }
          },
          metadata: Nt
        }, Vt, Tt), (0, kt.g)(null, null, Zt, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "uScale" in tt,
            get: tt => tt.uScale,
            set: (tt, rt) => {
              tt.uScale = rt
            }
          },
          metadata: Nt
        }, ut, Jt), (0, kt.g)(null, null, Xt, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "vScale" in tt,
            get: tt => tt.vScale,
            set: (tt, rt) => {
              tt.vScale = rt
            }
          },
          metadata: Nt
        }, At, qt), (0, kt.g)(null, null, Qt, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: tt => "uAng" in tt,
            get: tt => tt.uAng,
            set: (tt, rt) => {
              tt.uAng = rt
            }
          },
          metadata: Nt
        }, zt, lt), (0, kt.g)(null, null, wt, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: tt => "vAng" in tt,
            get: tt => tt.vAng,
            set: (tt, rt) => {
              tt.vAng = rt
            }
          },
          metadata: Nt
        }, ot, et), (0, kt.g)(null, null, ht, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: tt => "wAng" in tt,
            get: tt => tt.wAng,
            set: (tt, rt) => {
              tt.wAng = rt
            }
          },
          metadata: Nt
        }, Ht, vt), (0, kt.g)(null, null, Ot, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: tt => "uRotationCenter" in tt,
            get: tt => tt.uRotationCenter,
            set: (tt, rt) => {
              tt.uRotationCenter = rt
            }
          },
          metadata: Nt
        }, It, Gt), (0, kt.g)(null, null, jt, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: tt => "vRotationCenter" in tt,
            get: tt => tt.vRotationCenter,
            set: (tt, rt) => {
              tt.vRotationCenter = rt
            }
          },
          metadata: Nt
        }, Rt, Et), (0, kt.g)(null, null, Pt, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: tt => "wRotationCenter" in tt,
            get: tt => tt.wRotationCenter,
            set: (tt, rt) => {
              tt.wRotationCenter = rt
            }
          },
          metadata: Nt
        }, tr, rr), (0, kt.g)(null, null, ct, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: tt => "homogeneousRotationInUVTransform" in tt,
            get: tt => tt.homogeneousRotationInUVTransform,
            set: (tt, rt) => {
              tt.homogeneousRotationInUVTransform = rt
            }
          },
          metadata: Nt
        }, Br, kr), Nt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Nt
        })
      })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new Nt.c, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, rt, Bt) => {
        throw (0, Dt.m)("CubeTexture")
      }, tt._CreateMirror = (tt, rt, Bt, kt) => {
        throw (0, Dt.m)("MirrorTexture")
      }, tt._CreateRenderTargetTexture = (tt, rt, Bt, kt, St) => {
        throw (0, Dt.m)("RenderTargetTexture")
      }, tt.NEAREST_SAMPLINGMODE = 1, tt.NEAREST_NEAREST_MIPLINEAR = 8, tt.BILINEAR_SAMPLINGMODE = 2, tt.LINEAR_LINEAR_MIPNEAREST = 11, tt.TRILINEAR_SAMPLINGMODE = 3, tt.LINEAR_LINEAR_MIPLINEAR = 3, tt.NEAREST_NEAREST_MIPNEAREST = 4, tt.NEAREST_LINEAR_MIPNEAREST = 5, tt.NEAREST_LINEAR_MIPLINEAR = 6, tt.NEAREST_LINEAR = 7, tt.NEAREST_NEAREST = 1, tt.LINEAR_NEAREST_MIPNEAREST = 9, tt.LINEAR_NEAREST_MIPLINEAR = 10, tt.LINEAR_LINEAR = 2, tt.LINEAR_NEAREST = 12, tt.EXPLICIT_MODE = 0, tt.SPHERICAL_MODE = 1, tt.PLANAR_MODE = 2, tt.CUBIC_MODE = 3, tt.PROJECTION_MODE = 4, tt.SKYBOX_MODE = 5, tt.INVCUBIC_MODE = 6, tt.EQUIRECTANGULAR_MODE = 7, tt.FIXED_EQUIRECTANGULAR_MODE = 8, tt.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, tt.CLAMP_ADDRESSMODE = 0, tt.WRAP_ADDRESSMODE = 1, tt.MIRROR_ADDRESSMODE = 2, tt.UseSerializedUrlIfAny = !1, tt
    })()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);