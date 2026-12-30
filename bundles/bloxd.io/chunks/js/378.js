export const id = 378;
export const ids = [378];
export const modules = {
  55804: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => sm
    });
    var dm = Um(44259),
      xm = Um(44264),
      Am = Um(44085),
      Dm = Um(44226),
      Bm = Um(44255),
      Pm = Um(44252),
      Lm = Um(44136),
      Fm = Um(44148),
      hm = Um(44342),
      bm = Um(44442),
      am = Um(44299);

    function km(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dm = Hm.width,
        xm = Hm.height;
      if (mm instanceof Float32Array) {
        let Hm = mm.byteLength / mm.BYTES_PER_ELEMENT;
        const Um = new Uint8Array(Hm);
        for (; --Hm >= 0;) {
          let dm = mm[Hm];
          dm < 0 ? dm = 0 : dm > 1 && (dm = 1), Um[Hm] = 255 * dm
        }
        mm = Um
      }
      const Am = document.createElement("canvas");
      Am.width = dm, Am.height = xm;
      const Dm = Am.getContext("2d");
      if (!Dm) return null;
      const Bm = Dm.createImageData(dm, xm);
      if (Bm.data.set(mm), Dm.putImageData(Bm, 0, 0), Um) {
        const mm = document.createElement("canvas");
        mm.width = dm, mm.height = xm;
        const Hm = mm.getContext("2d");
        return Hm ? (Hm.translate(0, xm), Hm.scale(1, -1), Hm.drawImage(Am, 0, 0), mm.toDataURL("image/png")) : null
      }
      return Am.toDataURL("image/png")
    }

    function Rm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dm = mm.getInternalTexture();
      if (!dm) return null;
      const xm = mm._readPixelsSync(Hm, Um);
      return xm ? km(xm, mm.getSize(), dm.invertY) : null
    }
    async function lm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dm = mm.getInternalTexture();
      if (!dm) return null;
      const xm = await mm.readPixels(Hm, Um);
      return xm ? km(xm, mm.getSize(), dm.invertY) : null
    }
    var Im = Um(44593),
      Nm = Um(44282);
    let sm = (() => {
      var mm;
      let Hm, Um, km, sm, pm, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm = Bm.e,
        Cm = [],
        nm = [],
        om = [],
        zm = [],
        Jm = [],
        um = [],
        Tm = [],
        em = [],
        Sm = [],
        rm = [],
        gm = [],
        ym = [],
        Em = [],
        Vm = [],
        Wm = [],
        Om = [],
        fm = [],
        Gm = [],
        wm = [],
        Ym = [],
        im = [],
        mH = [],
        HH = [],
        UH = [],
        dH = [];
      return mm = class extends Zm {
        static _CreateVideoTexture(Hm, Um, dm) {
          arguments.length > 5 && void 0 !== arguments[5] || mm.TRILINEAR_SAMPLINGMODE;
          throw (0, Lm.j)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(mm) {
          this._isBlocking = mm
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(Hm, Um, xm, Dm) {
          let Bm, Pm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.TRILINEAR_SAMPLINGMODE,
            Lm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            hm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            am = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            km = arguments.length > 9 ? arguments[9] : void 0,
            Rm = arguments.length > 10 ? arguments[10] : void 0,
            lm = arguments.length > 11 ? arguments[11] : void 0,
            Nm = arguments.length > 12 ? arguments[12] : void 0,
            sm = arguments.length > 13 ? arguments[13] : void 0;
          super(Um), this.url = ((0, dm.i)(this, Cm), (0, dm.i)(this, nm, null)), this.uOffset = ((0, dm.i)(this, om), (0, dm.i)(this, zm, 0)), this.vOffset = ((0, dm.i)(this, Jm), (0, dm.i)(this, um, 0)), this.uScale = ((0, dm.i)(this, Tm), (0, dm.i)(this, em, 1)), this.vScale = ((0, dm.i)(this, Sm), (0, dm.i)(this, rm, 1)), this.uAng = ((0, dm.i)(this, gm), (0, dm.i)(this, ym, 0)), this.vAng = ((0, dm.i)(this, Em), (0, dm.i)(this, Vm, 0)), this.wAng = ((0, dm.i)(this, Wm), (0, dm.i)(this, Om, 0)), this.uRotationCenter = ((0, dm.i)(this, fm), (0, dm.i)(this, Gm, .5)), this.vRotationCenter = ((0, dm.i)(this, wm), (0, dm.i)(this, Ym, .5)), this.wRotationCenter = ((0, dm.i)(this, im), (0, dm.i)(this, mH, .5)), this.homogeneousRotationInUVTransform = ((0, dm.i)(this, HH), (0, dm.i)(this, UH, !1)), this.inspectableCustomProperties = ((0, dm.i)(this, dH), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Am.c, this._isBlocking = !0, this.name = Hm || "", this.url = Hm;
          let pm = !1,
            Mm = null,
            Km = !0;
          "object" === typeof xm && null !== xm ? (Bm = xm.noMipmap ?? !1, Dm = xm.invertY ?? !Im.c, Pm = xm.samplingMode ?? mm.TRILINEAR_SAMPLINGMODE, Lm = xm.onLoad ?? null, hm = xm.onError ?? null, bm = xm.buffer ?? null, am = xm.deleteBuffer ?? !1, km = xm.format, Rm = xm.mimeType, lm = xm.loaderOptions, Nm = xm.creationFlags, pm = xm.useSRGBBuffer ?? !1, Mm = xm.internalTexture ?? null, Km = xm.gammaSpace ?? Km, sm = xm.forcedExtension ?? sm) : Bm = !!xm, this._gammaSpace = Km, this._noMipmap = Bm, this._invertY = void 0 === Dm ? !Im.c : Dm, this._initialSamplingMode = Pm, this._buffer = bm, this._deleteBuffer = am, this._mimeType = Rm, this._loaderOptions = lm, this._creationFlags = Nm, this._useSRGBBuffer = pm, this._forcedExtension = sm, void 0 !== km && (this._format = km);
          const Qm = this.xUm(),
            qm = this._getEngine();
          if (!qm) return;
          qm.onBeforeTextureInitObservable.notifyObservers(this);
          const cm = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Lm && Lm(), !this.isBlocking && Qm && Qm.resetCachedMaterial()
            },
            Xm = (Hm, Um) => {
              this._loadingError = !0, this._errorObject = {
                message: Hm,
                exception: Um
              }, hm && hm(Hm, Um), mm.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Mm) return this._delayedOnLoad = cm, void(this._delayedOnError = Xm);
          if (this._texture = Mm ?? this._getFromCache(this.url, Bm, Pm, this._invertY, pm, this.isCube), this._texture)
            if (this._texture.isReady) Fm.b.SetImmediate((() => cm()));
            else {
              const mm = this._texture.onLoadedObservable.add(cm);
              this._texture.onErrorObservable.add((Hm => {
                Xm(Hm.message, Hm.exception), this._texture?.onLoadedObservable.remove(mm)
              }))
            }
          else if (Qm && Qm.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = cm, this._delayedOnError = Xm;
          else {
            try {
              this._texture = qm.createTexture(this.url, Bm, this._invertY, Qm, Pm, cm, Xm, this._buffer, void 0, this._format, this._forcedExtension, Rm, lm, Nm, pm)
            } catch (tm) {
              throw Xm("error loading", tm), tm
            }
            am && (this._buffer = null)
          }
        }
        updateURL(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Um = arguments.length > 2 ? arguments[2] : void 0,
            dm = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.xUm().markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = mm), this.url = mm, this._buffer = Hm, this._forcedExtension = dm, this.delayLoadState = 4;
          const xm = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            xm ? xm() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Um && Um()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const mm = this.xUm();
          if (!mm) return;
          let Hm = this.url;
          !Hm && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Hm = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Hm, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Fm.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = mm.JR().createTexture(Hm, this._noMipmap, this._invertY, mm, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(mm, Hm, Um, dm) {
          mm *= this._cachedUScale, Hm *= this._cachedVScale, mm -= this.uRotationCenter * this._cachedUScale, Hm -= this.vRotationCenter * this._cachedVScale, Um -= this.wRotationCenter, Dm.m.TransformCoordinatesFromFloatsToRef(mm, Hm, Um, this._rowGenerationMatrix, dm), dm.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, dm.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, dm.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * mm === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * mm, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Dm.c.Zero(), this._rowGenerationMatrix = new Dm.c, this._t0 = Dm.m.Zero(), this._t1 = Dm.m.Zero(), this._t2 = Dm.m.Zero()), Dm.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Dm.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Dm.g.Matrix[0]), Dm.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Dm.g.Matrix[1]), Dm.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Dm.g.Matrix[2]), Dm.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Dm.g.Matrix[3]), Dm.g.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Dm.g.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Dm.g.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Dm.g.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), Dm.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const Hm = this.xUm();
          if (!Hm) return this._cachedTextureMatrix;
          const Um = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Um !== this._cachedIdentity3x2 && Hm.markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const Hm = this.xUm();
          if (!Hm) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== mm.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === Hm.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Dm.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Dm.c.Zero());
          const Um = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case mm.PLANAR_MODE:
              Dm.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case mm.PROJECTION_MODE: {
              Dm.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const mm = Hm.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = mm.updateFlag, mm.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              Dm.c.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Um && Hm.markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const Hm = {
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
          return Nm.b.Clone((() => new mm(this._texture ? this._texture.url : null, this.xUm(), Hm)), this)
        }
        serialize() {
          const Hm = this.name;
          mm.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Um = super.serialize(mm._SerializeInternalTextureUniqueId);
          if (!Um) return null;
          if (mm.SerializeBuffers || mm.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Um.base64String = this._buffer, Um.name = Um.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const mm = this.mimeType || "image/png";
            Um.base64String = `data:${mm};base64,${(0,am.i)(this._buffer)}`
          } else(mm.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Um.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Rm(this) : lm(this));
          return Um.invertY = this._invertY, Um.samplingMode = this.samplingMode, Um._creationFlags = this._creationFlags, Um._useSRGBBuffer = this._useSRGBBuffer, mm._SerializeInternalTextureUniqueId && (Um.internalTextureUniqueId = this._texture?.uniqueId), Um.internalTextureLabel = this._texture?.label, Um.noMipmap = this._noMipmap, this.name = Hm, Um
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(Hm, Um, dm) {
          if (Hm.customType) {
            const mm = hm.e.Instantiate(Hm.customType).Parse(Hm, Um, dm);
            return Hm.samplingMode && mm.updateSamplingMode && mm._samplingMode && mm._samplingMode !== Hm.samplingMode && mm.updateSamplingMode(Hm.samplingMode), mm
          }
          if (Hm.isCube && !Hm.isRenderTarget) return mm._CubeTextureParser(Hm, Um, dm);
          const xm = void 0 !== Hm.internalTextureUniqueId;
          if (!Hm.name && !Hm.isRenderTarget && !xm) return null;
          let Am;
          if (xm) {
            const mm = Um.JR().getLoadedTexturesCache();
            for (const Um of mm)
              if (Um.uniqueId === Hm.internalTextureUniqueId) {
                Am = Um;
                break
              }
          }
          const Dm = mm => {
            if (mm && mm._texture && (mm._texture._cachedWrapU = null, mm._texture._cachedWrapV = null, mm._texture._cachedWrapR = null), Hm.samplingMode) {
              const Um = Hm.samplingMode;
              mm && mm.samplingMode !== Um && mm.updateSamplingMode(Um)
            }
            if (mm && Hm.animations)
              for (let Um = 0; Um < Hm.animations.length; Um++) {
                const dm = Hm.animations[Um],
                  xm = (0, Pm.c)("BABYLON.Animation");
                xm && mm.animations.push(xm.Parse(dm))
              }
            mm && mm._texture && (xm && !Am && mm._texture._setUniqueId(Hm.internalTextureUniqueId), mm._texture.label = Hm.internalTextureLabel)
          };
          return Nm.b.Parse((() => {
            let xm = !0;
            if (Hm.noMipmap && (xm = !1), Hm.mirrorPlane) {
              const dm = mm._CreateMirror(Hm.name, Hm.renderTargetSize, Um, xm);
              return dm._waitingRenderList = Hm.renderList, dm.mirrorPlane = bm.e.FromArray(Hm.mirrorPlane), Dm(dm), dm
            }
            if (Hm.isRenderTarget && !Hm.base64String) {
              let dm = null;
              if (Hm.isCube) {
                if (Um.reflectionProbes)
                  for (let mm = 0; mm < Um.reflectionProbes.length; mm++) {
                    const dm = Um.reflectionProbes[mm];
                    if (dm.name === Hm.name) return dm.cubeTexture
                  }
              } else dm = mm._CreateRenderTargetTexture(Hm.name, Hm.renderTargetSize, Um, xm, Hm._creationFlags ?? 0), dm._waitingRenderList = Hm.renderList;
              return Dm(dm), dm
            }
            if (Hm.isVideo) {
              const Am = mm._CreateVideoTexture(dm + (Hm.url || Hm.name), dm + (Hm.src || Hm.url), Um, xm, Hm.invertY, Hm.samplingMode, Hm.settings || {});
              return Dm(Am), Am
            } {
              let Bm;
              if ("string" === typeof Hm.base64String && Hm.base64String && !Am) {
                const dm = {
                    buffer: Hm.base64String,
                    noMipmap: !xm,
                    invertY: Hm.invertY,
                    samplingMode: Hm.samplingMode,
                    useSRGBBuffer: Hm._useSRGBBuffer ?? !1,
                    creationFlags: Hm._creationFlags ?? 0,
                    onLoad: () => {
                      Dm(Bm)
                    }
                  },
                  Am = Hm.base64String,
                  Pm = Am.startsWith("data:") ? Am.substring(5) : Am;
                Bm = mm.CreateFromBase64String("", Pm, Um, dm), Bm.name = Hm.name
              } else {
                let Pm;
                Pm = Hm.name && (Hm.name.indexOf("://") > 0 || Hm.name.startsWith("data:")) ? Hm.name : dm + Hm.name, Hm.url && (Hm.url.startsWith("data:") || mm.UseSerializedUrlIfAny) && (Pm = Hm.url);
                const Lm = {
                  noMipmap: !xm,
                  invertY: Hm.invertY,
                  samplingMode: Hm.samplingMode,
                  useSRGBBuffer: Hm._useSRGBBuffer ?? !1,
                  creationFlags: Hm._creationFlags ?? 0,
                  onLoad: () => {
                    Dm(Bm)
                  },
                  internalTexture: Am
                };
                Bm = new mm(Pm, Um, Lm)
              }
              return Bm
            }
          }), Hm, Um)
        }
        static CreateFromBase64String(Hm, Um, dm, xm, Am) {
          let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.TRILINEAR_SAMPLINGMODE;
          return new mm("data:" + Um, dm, xm, Am, Dm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Hm, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(Hm, Um, dm) {
          let xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Am = arguments.length > 4 ? arguments[4] : void 0,
            Dm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mm.TRILINEAR_SAMPLINGMODE,
            Pm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Lm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Fm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            hm = arguments.length > 10 ? arguments[10] : void 0,
            bm = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== Hm.substring(0, 5) && (Hm = "data:" + Hm), new mm(Hm, dm, Am, Dm, Bm, Pm, Lm, Um, xm, Fm, void 0, void 0, hm, bm)
        }
      }, (() => {
        const Am = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zm[Symbol.metadata] ?? null) : void 0;
        Hm = [(0, xm.G)()], Um = [(0, xm.G)()], km = [(0, xm.G)()], sm = [(0, xm.G)()], pm = [(0, xm.G)()], Mm = [(0, xm.G)()], Km = [(0, xm.G)()], Qm = [(0, xm.G)()], qm = [(0, xm.G)()], cm = [(0, xm.G)()], Xm = [(0, xm.G)()], tm = [(0, xm.G)()], jm = [(0, xm.G)()], (0, dm.h)(mm, null, jm, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: mm => "isBlocking" in mm,
            get: mm => mm.isBlocking
          },
          metadata: Am
        }, null, Cm), (0, dm.h)(null, null, Hm, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: mm => "url" in mm,
            get: mm => mm.url,
            set: (mm, Hm) => {
              mm.url = Hm
            }
          },
          metadata: Am
        }, nm, om), (0, dm.h)(null, null, Um, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: mm => "uOffset" in mm,
            get: mm => mm.uOffset,
            set: (mm, Hm) => {
              mm.uOffset = Hm
            }
          },
          metadata: Am
        }, zm, Jm), (0, dm.h)(null, null, km, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: mm => "vOffset" in mm,
            get: mm => mm.vOffset,
            set: (mm, Hm) => {
              mm.vOffset = Hm
            }
          },
          metadata: Am
        }, um, Tm), (0, dm.h)(null, null, sm, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: mm => "uScale" in mm,
            get: mm => mm.uScale,
            set: (mm, Hm) => {
              mm.uScale = Hm
            }
          },
          metadata: Am
        }, em, Sm), (0, dm.h)(null, null, pm, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: mm => "vScale" in mm,
            get: mm => mm.vScale,
            set: (mm, Hm) => {
              mm.vScale = Hm
            }
          },
          metadata: Am
        }, rm, gm), (0, dm.h)(null, null, Mm, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "uAng" in mm,
            get: mm => mm.uAng,
            set: (mm, Hm) => {
              mm.uAng = Hm
            }
          },
          metadata: Am
        }, ym, Em), (0, dm.h)(null, null, Km, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "vAng" in mm,
            get: mm => mm.vAng,
            set: (mm, Hm) => {
              mm.vAng = Hm
            }
          },
          metadata: Am
        }, Vm, Wm), (0, dm.h)(null, null, Qm, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "wAng" in mm,
            get: mm => mm.wAng,
            set: (mm, Hm) => {
              mm.wAng = Hm
            }
          },
          metadata: Am
        }, Om, fm), (0, dm.h)(null, null, qm, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "uRotationCenter" in mm,
            get: mm => mm.uRotationCenter,
            set: (mm, Hm) => {
              mm.uRotationCenter = Hm
            }
          },
          metadata: Am
        }, Gm, wm), (0, dm.h)(null, null, cm, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "vRotationCenter" in mm,
            get: mm => mm.vRotationCenter,
            set: (mm, Hm) => {
              mm.vRotationCenter = Hm
            }
          },
          metadata: Am
        }, Ym, im), (0, dm.h)(null, null, Xm, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "wRotationCenter" in mm,
            get: mm => mm.wRotationCenter,
            set: (mm, Hm) => {
              mm.wRotationCenter = Hm
            }
          },
          metadata: Am
        }, mH, HH), (0, dm.h)(null, null, tm, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: mm => "homogeneousRotationInUVTransform" in mm,
            get: mm => mm.homogeneousRotationInUVTransform,
            set: (mm, Hm) => {
              mm.homogeneousRotationInUVTransform = Hm
            }
          },
          metadata: Am
        }, UH, dH), Am && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Am
        })
      })(), mm.SerializeBuffers = !0, mm.ForceSerializeBuffers = !1, mm.OnTextureLoadErrorObservable = new Am.c, mm._SerializeInternalTextureUniqueId = !1, mm._CubeTextureParser = (mm, Hm, Um) => {
        throw (0, Lm.j)("CubeTexture")
      }, mm._CreateMirror = (mm, Hm, Um, dm) => {
        throw (0, Lm.j)("MirrorTexture")
      }, mm._CreateRenderTargetTexture = (mm, Hm, Um, dm, xm) => {
        throw (0, Lm.j)("RenderTargetTexture")
      }, mm.NEAREST_SAMPLINGMODE = 1, mm.NEAREST_NEAREST_MIPLINEAR = 8, mm.BILINEAR_SAMPLINGMODE = 2, mm.LINEAR_LINEAR_MIPNEAREST = 11, mm.TRILINEAR_SAMPLINGMODE = 3, mm.LINEAR_LINEAR_MIPLINEAR = 3, mm.NEAREST_NEAREST_MIPNEAREST = 4, mm.NEAREST_LINEAR_MIPNEAREST = 5, mm.NEAREST_LINEAR_MIPLINEAR = 6, mm.NEAREST_LINEAR = 7, mm.NEAREST_NEAREST = 1, mm.LINEAR_NEAREST_MIPNEAREST = 9, mm.LINEAR_NEAREST_MIPLINEAR = 10, mm.LINEAR_LINEAR = 2, mm.LINEAR_NEAREST = 12, mm.EXPLICIT_MODE = 0, mm.SPHERICAL_MODE = 1, mm.PLANAR_MODE = 2, mm.CUBIC_MODE = 3, mm.PROJECTION_MODE = 4, mm.SKYBOX_MODE = 5, mm.INVCUBIC_MODE = 6, mm.EQUIRECTANGULAR_MODE = 7, mm.FIXED_EQUIRECTANGULAR_MODE = 8, mm.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, mm.CLAMP_ADDRESSMODE = 0, mm.WRAP_ADDRESSMODE = 1, mm.MIRROR_ADDRESSMODE = 2, mm.UseSerializedUrlIfAny = !1, mm
    })()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);