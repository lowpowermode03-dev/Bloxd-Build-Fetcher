export const id = 380;
export const ids = [380];
export const modules = {
  55524: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => tm
    });
    var am = Qm(43914),
      Xm = Qm(43921),
      Om = Qm(43736),
      nm = Qm(43874),
      gm = Qm(43912),
      Ym = Qm(43903),
      cm = Qm(43785),
      Km = Qm(43791),
      ym = Qm(44011),
      em = Qm(44094),
      Fm = Qm(43977);

    function bm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const am = xm.width,
        Xm = xm.height;
      if (mm instanceof Float32Array) {
        let xm = mm.byteLength / mm.BYTES_PER_ELEMENT;
        const Qm = new Uint8Array(xm);
        for (; --xm >= 0;) {
          let am = mm[xm];
          am < 0 ? am = 0 : am > 1 && (am = 1), Qm[xm] = 255 * am
        }
        mm = Qm
      }
      const Om = document.createElement("canvas");
      Om.width = am, Om.height = Xm;
      const nm = Om.getContext("2d");
      if (!nm) return null;
      const gm = nm.createImageData(am, Xm);
      if (gm.data.set(mm), nm.putImageData(gm, 0, 0), Qm) {
        const mm = document.createElement("canvas");
        mm.width = am, mm.height = Xm;
        const xm = mm.getContext("2d");
        return xm ? (xm.translate(0, Xm), xm.scale(1, -1), xm.drawImage(Om, 0, 0), mm.toDataURL("image/png")) : null
      }
      return Om.toDataURL("image/png")
    }

    function Vm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const am = mm.getInternalTexture();
      if (!am) return null;
      const Xm = mm._readPixelsSync(xm, Qm);
      return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
    }
    async function Dm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const am = mm.getInternalTexture();
      if (!am) return null;
      const Xm = await mm.readPixels(xm, Qm);
      return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
    }
    var um = Qm(44243),
      Pm = Qm(43934);
    let tm = (() => {
      var mm;
      let xm, Qm, bm, tm, Jm, Am, Zm, km, om, Sm, Tm, rm, dm, sm = gm.d,
        Gm = [],
        fm = [],
        hm = [],
        Um = [],
        Nm = [],
        wm = [],
        Im = [],
        Em = [],
        Bm = [],
        pm = [],
        lm = [],
        Mm = [],
        im = [],
        Wm = [],
        jm = [],
        qm = [],
        zm = [],
        Lm = [],
        Cm = [],
        Rm = [],
        Hm = [],
        mx = [],
        xx = [],
        Qx = [],
        ax = [];
      return mm = class extends sm {
        static _CreateVideoTexture(xm, Qm, am) {
          arguments.length > 5 && void 0 !== arguments[5] || mm.TRILINEAR_SAMPLINGMODE;
          throw (0, cm.j)("VideoTexture")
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
        constructor(xm, Qm, Xm, nm) {
          let gm, Ym = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.TRILINEAR_SAMPLINGMODE,
            cm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            ym = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            em = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Fm = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            bm = arguments.length > 9 ? arguments[9] : void 0,
            Vm = arguments.length > 10 ? arguments[10] : void 0,
            Dm = arguments.length > 11 ? arguments[11] : void 0,
            Pm = arguments.length > 12 ? arguments[12] : void 0,
            tm = arguments.length > 13 ? arguments[13] : void 0;
          super(Qm), this.url = ((0, am.j)(this, Gm), (0, am.j)(this, fm, null)), this.uOffset = ((0, am.j)(this, hm), (0, am.j)(this, Um, 0)), this.vOffset = ((0, am.j)(this, Nm), (0, am.j)(this, wm, 0)), this.uScale = ((0, am.j)(this, Im), (0, am.j)(this, Em, 1)), this.vScale = ((0, am.j)(this, Bm), (0, am.j)(this, pm, 1)), this.uAng = ((0, am.j)(this, lm), (0, am.j)(this, Mm, 0)), this.vAng = ((0, am.j)(this, im), (0, am.j)(this, Wm, 0)), this.wAng = ((0, am.j)(this, jm), (0, am.j)(this, qm, 0)), this.uRotationCenter = ((0, am.j)(this, zm), (0, am.j)(this, Lm, .5)), this.vRotationCenter = ((0, am.j)(this, Cm), (0, am.j)(this, Rm, .5)), this.wRotationCenter = ((0, am.j)(this, Hm), (0, am.j)(this, mx, .5)), this.homogeneousRotationInUVTransform = ((0, am.j)(this, xx), (0, am.j)(this, Qx, !1)), this.inspectableCustomProperties = ((0, am.j)(this, ax), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Om.b, this._isBlocking = !0, this.name = xm || "", this.url = xm;
          let Jm = !1,
            Am = null,
            Zm = !0;
          "object" === typeof Xm && null !== Xm ? (gm = Xm.noMipmap ?? !1, nm = Xm.invertY ?? !um.c, Ym = Xm.samplingMode ?? mm.TRILINEAR_SAMPLINGMODE, cm = Xm.onLoad ?? null, ym = Xm.onError ?? null, em = Xm.buffer ?? null, Fm = Xm.deleteBuffer ?? !1, bm = Xm.format, Vm = Xm.mimeType, Dm = Xm.loaderOptions, Pm = Xm.creationFlags, Jm = Xm.useSRGBBuffer ?? !1, Am = Xm.internalTexture ?? null, Zm = Xm.gammaSpace ?? Zm, tm = Xm.forcedExtension ?? tm) : gm = !!Xm, this._gammaSpace = Zm, this._noMipmap = gm, this._invertY = void 0 === nm ? !um.c : nm, this._initialSamplingMode = Ym, this._buffer = em, this._deleteBuffer = Fm, this._mimeType = Vm, this._loaderOptions = Dm, this._creationFlags = Pm, this._useSRGBBuffer = Jm, this._forcedExtension = tm, void 0 !== bm && (this._format = bm);
          const km = this.Vxm(),
            om = this._getEngine();
          if (!om) return;
          om.onBeforeTextureInitObservable.notifyObservers(this);
          const Sm = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), cm && cm(), !this.isBlocking && km && km.resetCachedMaterial()
            },
            Tm = (xm, Qm) => {
              this._loadingError = !0, this._errorObject = {
                message: xm,
                exception: Qm
              }, ym && ym(xm, Qm), mm.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Am) return this._delayedOnLoad = Sm, void(this._delayedOnError = Tm);
          if (this._texture = Am ?? this._getFromCache(this.url, gm, Ym, this._invertY, Jm, this.isCube), this._texture)
            if (this._texture.isReady) Km.b.SetImmediate((() => Sm()));
            else {
              const mm = this._texture.onLoadedObservable.add(Sm);
              this._texture.onErrorObservable.add((xm => {
                Tm(xm.message, xm.exception), this._texture?.onLoadedObservable.remove(mm)
              }))
            }
          else if (km && km.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Sm, this._delayedOnError = Tm;
          else {
            try {
              this._texture = om.createTexture(this.url, gm, this._invertY, km, Ym, Sm, Tm, this._buffer, void 0, this._format, this._forcedExtension, Vm, Dm, Pm, Jm)
            } catch (rm) {
              throw Tm("error loading", rm), rm
            }
            Fm && (this._buffer = null)
          }
        }
        updateURL(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Qm = arguments.length > 2 ? arguments[2] : void 0,
            am = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.Vxm().markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = mm), this.url = mm, this._buffer = xm, this._forcedExtension = am, this.delayLoadState = 4;
          const Xm = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            Xm ? Xm() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Qm && Qm()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const mm = this.Vxm();
          if (!mm) return;
          let xm = this.url;
          !xm && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (xm = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(xm, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Km.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = mm.mD().createTexture(xm, this._noMipmap, this._invertY, mm, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(mm, xm, Qm, am) {
          mm *= this._cachedUScale, xm *= this._cachedVScale, mm -= this.uRotationCenter * this._cachedUScale, xm -= this.vRotationCenter * this._cachedVScale, Qm -= this.wRotationCenter, nm.n.TransformCoordinatesFromFloatsToRef(mm, xm, Qm, this._rowGenerationMatrix, am), am.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, am.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, am.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * mm === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * mm, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = nm.b.Zero(), this._rowGenerationMatrix = new nm.b, this._t0 = nm.n.Zero(), this._t1 = nm.n.Zero(), this._t2 = nm.n.Zero()), nm.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (nm.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, nm.l.Matrix[0]), nm.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, nm.l.Matrix[1]), nm.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, nm.l.Matrix[2]), nm.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, nm.l.Matrix[3]), nm.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nm.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nm.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(nm.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), nm.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const xm = this.Vxm();
          if (!xm) return this._cachedTextureMatrix;
          const Qm = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Qm !== this._cachedIdentity3x2 && xm.markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const xm = this.Vxm();
          if (!xm) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== mm.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === xm.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = nm.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = nm.b.Zero());
          const Qm = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case mm.PLANAR_MODE:
              nm.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case mm.PROJECTION_MODE: {
              nm.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const mm = xm.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = mm.updateFlag, mm.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              nm.b.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Qm && xm.markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const xm = {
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
          return Pm.d.Clone((() => new mm(this._texture ? this._texture.url : null, this.Vxm(), xm)), this)
        }
        serialize() {
          const xm = this.name;
          mm.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Qm = super.serialize(mm._SerializeInternalTextureUniqueId);
          if (!Qm) return null;
          if (mm.SerializeBuffers || mm.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Qm.base64String = this._buffer, Qm.name = Qm.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const mm = this.mimeType || "image/png";
            Qm.base64String = `data:${mm};base64,${(0,Fm.g)(this._buffer)}`
          } else(mm.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Qm.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Vm(this) : Dm(this));
          return Qm.invertY = this._invertY, Qm.samplingMode = this.samplingMode, Qm._creationFlags = this._creationFlags, Qm._useSRGBBuffer = this._useSRGBBuffer, mm._SerializeInternalTextureUniqueId && (Qm.internalTextureUniqueId = this._texture?.uniqueId), Qm.internalTextureLabel = this._texture?.label, Qm.noMipmap = this._noMipmap, this.name = xm, Qm
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(xm, Qm, am) {
          if (xm.customType) {
            const mm = ym.c.Instantiate(xm.customType).Parse(xm, Qm, am);
            return xm.samplingMode && mm.updateSamplingMode && mm._samplingMode && mm._samplingMode !== xm.samplingMode && mm.updateSamplingMode(xm.samplingMode), mm
          }
          if (xm.isCube && !xm.isRenderTarget) return mm._CubeTextureParser(xm, Qm, am);
          const Xm = void 0 !== xm.internalTextureUniqueId;
          if (!xm.name && !xm.isRenderTarget && !Xm) return null;
          let Om;
          if (Xm) {
            const mm = Qm.mD().getLoadedTexturesCache();
            for (const Qm of mm)
              if (Qm.uniqueId === xm.internalTextureUniqueId) {
                Om = Qm;
                break
              }
          }
          const nm = mm => {
            if (mm && mm._texture && (mm._texture._cachedWrapU = null, mm._texture._cachedWrapV = null, mm._texture._cachedWrapR = null), xm.samplingMode) {
              const Qm = xm.samplingMode;
              mm && mm.samplingMode !== Qm && mm.updateSamplingMode(Qm)
            }
            if (mm && xm.animations)
              for (let Qm = 0; Qm < xm.animations.length; Qm++) {
                const am = xm.animations[Qm],
                  Xm = (0, Ym.e)("BABYLON.Animation");
                Xm && mm.animations.push(Xm.Parse(am))
              }
            mm && mm._texture && (Xm && !Om && mm._texture._setUniqueId(xm.internalTextureUniqueId), mm._texture.label = xm.internalTextureLabel)
          };
          return Pm.d.Parse((() => {
            let Xm = !0;
            if (xm.noMipmap && (Xm = !1), xm.mirrorPlane) {
              const am = mm._CreateMirror(xm.name, xm.renderTargetSize, Qm, Xm);
              return am._waitingRenderList = xm.renderList, am.mirrorPlane = em.b.FromArray(xm.mirrorPlane), nm(am), am
            }
            if (xm.isRenderTarget && !xm.base64String) {
              let am = null;
              if (xm.isCube) {
                if (Qm.reflectionProbes)
                  for (let mm = 0; mm < Qm.reflectionProbes.length; mm++) {
                    const am = Qm.reflectionProbes[mm];
                    if (am.name === xm.name) return am.cubeTexture
                  }
              } else am = mm._CreateRenderTargetTexture(xm.name, xm.renderTargetSize, Qm, Xm, xm._creationFlags ?? 0), am._waitingRenderList = xm.renderList;
              return nm(am), am
            }
            if (xm.isVideo) {
              const Om = mm._CreateVideoTexture(am + (xm.url || xm.name), am + (xm.src || xm.url), Qm, Xm, xm.invertY, xm.samplingMode, xm.settings || {});
              return nm(Om), Om
            } {
              let gm;
              if ("string" === typeof xm.base64String && xm.base64String && !Om) {
                const am = {
                    buffer: xm.base64String,
                    noMipmap: !Xm,
                    invertY: xm.invertY,
                    samplingMode: xm.samplingMode,
                    useSRGBBuffer: xm._useSRGBBuffer ?? !1,
                    creationFlags: xm._creationFlags ?? 0,
                    onLoad: () => {
                      nm(gm)
                    }
                  },
                  Om = xm.base64String,
                  Ym = Om.startsWith("data:") ? Om.substring(5) : Om;
                gm = mm.CreateFromBase64String("", Ym, Qm, am), gm.name = xm.name
              } else {
                let Ym;
                Ym = xm.name && (xm.name.indexOf("://") > 0 || xm.name.startsWith("data:")) ? xm.name : am + xm.name, xm.url && (xm.url.startsWith("data:") || mm.UseSerializedUrlIfAny) && (Ym = xm.url);
                const cm = {
                  noMipmap: !Xm,
                  invertY: xm.invertY,
                  samplingMode: xm.samplingMode,
                  useSRGBBuffer: xm._useSRGBBuffer ?? !1,
                  creationFlags: xm._creationFlags ?? 0,
                  onLoad: () => {
                    nm(gm)
                  },
                  internalTexture: Om
                };
                gm = new mm(Ym, Qm, cm)
              }
              return gm
            }
          }), xm, Qm)
        }
        static CreateFromBase64String(xm, Qm, am, Xm, Om) {
          let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.TRILINEAR_SAMPLINGMODE;
          return new mm("data:" + Qm, am, Xm, Om, nm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, xm, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(xm, Qm, am) {
          let Xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Om = arguments.length > 4 ? arguments[4] : void 0,
            nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mm.TRILINEAR_SAMPLINGMODE,
            Ym = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            cm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Km = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            ym = arguments.length > 10 ? arguments[10] : void 0,
            em = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== xm.substring(0, 5) && (xm = "data:" + xm), new mm(xm, am, Om, nm, gm, Ym, cm, Qm, Xm, Km, void 0, void 0, ym, em)
        }
      }, (() => {
        const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(sm[Symbol.metadata] ?? null) : void 0;
        xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], bm = [(0, Xm.D)()], tm = [(0, Xm.D)()], Jm = [(0, Xm.D)()], Am = [(0, Xm.D)()], Zm = [(0, Xm.D)()], km = [(0, Xm.D)()], om = [(0, Xm.D)()], Sm = [(0, Xm.D)()], Tm = [(0, Xm.D)()], rm = [(0, Xm.D)()], dm = [(0, Xm.D)()], (0, am.i)(mm, null, dm, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: mm => "isBlocking" in mm,
            get: mm => mm.isBlocking
          },
          metadata: Om
        }, null, Gm), (0, am.i)(null, null, xm, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: mm => "url" in mm,
            get: mm => mm.url,
            set: (mm, xm) => {
              mm.url = xm
            }
          },
          metadata: Om
        }, fm, hm), (0, am.i)(null, null, Qm, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: mm => "uOffset" in mm,
            get: mm => mm.uOffset,
            set: (mm, xm) => {
              mm.uOffset = xm
            }
          },
          metadata: Om
        }, Um, Nm), (0, am.i)(null, null, bm, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: mm => "vOffset" in mm,
            get: mm => mm.vOffset,
            set: (mm, xm) => {
              mm.vOffset = xm
            }
          },
          metadata: Om
        }, wm, Im), (0, am.i)(null, null, tm, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: mm => "uScale" in mm,
            get: mm => mm.uScale,
            set: (mm, xm) => {
              mm.uScale = xm
            }
          },
          metadata: Om
        }, Em, Bm), (0, am.i)(null, null, Jm, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: mm => "vScale" in mm,
            get: mm => mm.vScale,
            set: (mm, xm) => {
              mm.vScale = xm
            }
          },
          metadata: Om
        }, pm, lm), (0, am.i)(null, null, Am, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "uAng" in mm,
            get: mm => mm.uAng,
            set: (mm, xm) => {
              mm.uAng = xm
            }
          },
          metadata: Om
        }, Mm, im), (0, am.i)(null, null, Zm, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "vAng" in mm,
            get: mm => mm.vAng,
            set: (mm, xm) => {
              mm.vAng = xm
            }
          },
          metadata: Om
        }, Wm, jm), (0, am.i)(null, null, km, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: mm => "wAng" in mm,
            get: mm => mm.wAng,
            set: (mm, xm) => {
              mm.wAng = xm
            }
          },
          metadata: Om
        }, qm, zm), (0, am.i)(null, null, om, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "uRotationCenter" in mm,
            get: mm => mm.uRotationCenter,
            set: (mm, xm) => {
              mm.uRotationCenter = xm
            }
          },
          metadata: Om
        }, Lm, Cm), (0, am.i)(null, null, Sm, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "vRotationCenter" in mm,
            get: mm => mm.vRotationCenter,
            set: (mm, xm) => {
              mm.vRotationCenter = xm
            }
          },
          metadata: Om
        }, Rm, Hm), (0, am.i)(null, null, Tm, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: mm => "wRotationCenter" in mm,
            get: mm => mm.wRotationCenter,
            set: (mm, xm) => {
              mm.wRotationCenter = xm
            }
          },
          metadata: Om
        }, mx, xx), (0, am.i)(null, null, rm, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: mm => "homogeneousRotationInUVTransform" in mm,
            get: mm => mm.homogeneousRotationInUVTransform,
            set: (mm, xm) => {
              mm.homogeneousRotationInUVTransform = xm
            }
          },
          metadata: Om
        }, Qx, ax), Om && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Om
        })
      })(), mm.SerializeBuffers = !0, mm.ForceSerializeBuffers = !1, mm.OnTextureLoadErrorObservable = new Om.b, mm._SerializeInternalTextureUniqueId = !1, mm._CubeTextureParser = (mm, xm, Qm) => {
        throw (0, cm.j)("CubeTexture")
      }, mm._CreateMirror = (mm, xm, Qm, am) => {
        throw (0, cm.j)("MirrorTexture")
      }, mm._CreateRenderTargetTexture = (mm, xm, Qm, am, Xm) => {
        throw (0, cm.j)("RenderTargetTexture")
      }, mm.NEAREST_SAMPLINGMODE = 1, mm.NEAREST_NEAREST_MIPLINEAR = 8, mm.BILINEAR_SAMPLINGMODE = 2, mm.LINEAR_LINEAR_MIPNEAREST = 11, mm.TRILINEAR_SAMPLINGMODE = 3, mm.LINEAR_LINEAR_MIPLINEAR = 3, mm.NEAREST_NEAREST_MIPNEAREST = 4, mm.NEAREST_LINEAR_MIPNEAREST = 5, mm.NEAREST_LINEAR_MIPLINEAR = 6, mm.NEAREST_LINEAR = 7, mm.NEAREST_NEAREST = 1, mm.LINEAR_NEAREST_MIPNEAREST = 9, mm.LINEAR_NEAREST_MIPLINEAR = 10, mm.LINEAR_LINEAR = 2, mm.LINEAR_NEAREST = 12, mm.EXPLICIT_MODE = 0, mm.SPHERICAL_MODE = 1, mm.PLANAR_MODE = 2, mm.CUBIC_MODE = 3, mm.PROJECTION_MODE = 4, mm.SKYBOX_MODE = 5, mm.INVCUBIC_MODE = 6, mm.EQUIRECTANGULAR_MODE = 7, mm.FIXED_EQUIRECTANGULAR_MODE = 8, mm.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, mm.CLAMP_ADDRESSMODE = 0, mm.WRAP_ADDRESSMODE = 1, mm.MIRROR_ADDRESSMODE = 2, mm.UseSerializedUrlIfAny = !1, mm
    })()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);