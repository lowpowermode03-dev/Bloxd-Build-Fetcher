export const id = 372;
export const ids = [372];
export const modules = {
  54860: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => wV
    });
    var kV = FV(43514),
      iV = FV(43523),
      lV = FV(43319),
      fV = FV(43467),
      KV = FV(43505),
      yV = FV(43500),
      IV = FV(43380),
      dV = FV(43386),
      XV = FV(43605),
      MV = FV(43674),
      LV = FV(43568);

    function jV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kV = GV.width,
        iV = GV.height;
      if (VV instanceof Float32Array) {
        let GV = VV.byteLength / VV.BYTES_PER_ELEMENT;
        const FV = new Uint8Array(GV);
        for (; --GV >= 0;) {
          let kV = VV[GV];
          kV < 0 ? kV = 0 : kV > 1 && (kV = 1), FV[GV] = 255 * kV
        }
        VV = FV
      }
      const lV = document.createElement("canvas");
      lV.width = kV, lV.height = iV;
      const fV = lV.getContext("2d");
      if (!fV) return null;
      const KV = fV.createImageData(kV, iV);
      if (KV.data.set(VV), fV.putImageData(KV, 0, 0), FV) {
        const VV = document.createElement("canvas");
        VV.width = kV, VV.height = iV;
        const GV = VV.getContext("2d");
        return GV ? (GV.translate(0, iV), GV.scale(1, -1), GV.drawImage(lV, 0, 0), VV.toDataURL("image/png")) : null
      }
      return lV.toDataURL("image/png")
    }

    function RV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kV = VV.getInternalTexture();
      if (!kV) return null;
      const iV = VV._readPixelsSync(GV, FV);
      return iV ? jV(iV, VV.getSize(), kV.invertY) : null
    }
    async function eV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const kV = VV.getInternalTexture();
      if (!kV) return null;
      const iV = await VV.readPixels(GV, FV);
      return iV ? jV(iV, VV.getSize(), kV.invertY) : null
    }
    var gV = FV(43809),
      YV = FV(43541);
    let wV = (() => {
      var VV;
      let GV, FV, jV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, BV = KV.d,
        mV = [],
        DV = [],
        CV = [],
        UV = [],
        JV = [],
        EV = [],
        uV = [],
        rV = [],
        ZV = [],
        WV = [],
        vV = [],
        SV = [],
        PV = [],
        HV = [],
        nV = [],
        xV = [],
        sV = [],
        NV = [],
        zV = [],
        bV = [],
        hV = [],
        QV = [],
        VG = [],
        GG = [],
        FG = [];
      return VV = class extends BV {
        static _CreateVideoTexture(GV, FV, kV) {
          arguments.length > 5 && void 0 !== arguments[5] || VV.TRILINEAR_SAMPLINGMODE;
          throw (0, IV.l)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(VV) {
          this._isBlocking = VV
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(GV, FV, iV, fV) {
          let KV, yV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.TRILINEAR_SAMPLINGMODE,
            IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            XV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            MV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            LV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            jV = arguments.length > 9 ? arguments[9] : void 0,
            RV = arguments.length > 10 ? arguments[10] : void 0,
            eV = arguments.length > 11 ? arguments[11] : void 0,
            YV = arguments.length > 12 ? arguments[12] : void 0,
            wV = arguments.length > 13 ? arguments[13] : void 0;
          super(FV), this.url = ((0, kV.n)(this, mV), (0, kV.n)(this, DV, null)), this.uOffset = ((0, kV.n)(this, CV), (0, kV.n)(this, UV, 0)), this.vOffset = ((0, kV.n)(this, JV), (0, kV.n)(this, EV, 0)), this.uScale = ((0, kV.n)(this, uV), (0, kV.n)(this, rV, 1)), this.vScale = ((0, kV.n)(this, ZV), (0, kV.n)(this, WV, 1)), this.uAng = ((0, kV.n)(this, vV), (0, kV.n)(this, SV, 0)), this.vAng = ((0, kV.n)(this, PV), (0, kV.n)(this, HV, 0)), this.wAng = ((0, kV.n)(this, nV), (0, kV.n)(this, xV, 0)), this.uRotationCenter = ((0, kV.n)(this, sV), (0, kV.n)(this, NV, .5)), this.vRotationCenter = ((0, kV.n)(this, zV), (0, kV.n)(this, bV, .5)), this.wRotationCenter = ((0, kV.n)(this, hV), (0, kV.n)(this, QV, .5)), this.homogeneousRotationInUVTransform = ((0, kV.n)(this, VG), (0, kV.n)(this, GG, !1)), this.inspectableCustomProperties = ((0, kV.n)(this, FG), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new lV.d, this._isBlocking = !0, this.name = GV || "", this.url = GV;
          let oV = !1,
            OV = null,
            tV = !0;
          "object" === typeof iV && null !== iV ? (KV = iV.noMipmap ?? !1, fV = iV.invertY ?? !gV.c, yV = iV.samplingMode ?? VV.TRILINEAR_SAMPLINGMODE, IV = iV.onLoad ?? null, XV = iV.onError ?? null, MV = iV.buffer ?? null, LV = iV.deleteBuffer ?? !1, jV = iV.format, RV = iV.mimeType, eV = iV.loaderOptions, YV = iV.creationFlags, oV = iV.useSRGBBuffer ?? !1, OV = iV.internalTexture ?? null, tV = iV.gammaSpace ?? tV, wV = iV.forcedExtension ?? wV) : KV = !!iV, this._gammaSpace = tV, this._noMipmap = KV, this._invertY = void 0 === fV ? !gV.c : fV, this._initialSamplingMode = yV, this._buffer = MV, this._deleteBuffer = LV, this._mimeType = RV, this._loaderOptions = eV, this._creationFlags = YV, this._useSRGBBuffer = oV, this._forcedExtension = wV, void 0 !== jV && (this._format = jV);
          const qV = this.IFV(),
            AV = this._getEngine();
          if (!AV) return;
          AV.onBeforeTextureInitObservable.notifyObservers(this);
          const TV = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), IV && IV(), !this.isBlocking && qV && qV.resetCachedMaterial()
            },
            cV = (GV, FV) => {
              this._loadingError = !0, this._errorObject = {
                message: GV,
                exception: FV
              }, XV && XV(GV, FV), VV.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !OV) return this._delayedOnLoad = TV, void(this._delayedOnError = cV);
          if (this._texture = OV ?? this._getFromCache(this.url, KV, yV, this._invertY, oV, this.isCube), this._texture)
            if (this._texture.isReady) dV.e.SetImmediate((() => TV()));
            else {
              const VV = this._texture.onLoadedObservable.add(TV);
              this._texture.onErrorObservable.add((GV => {
                cV(GV.message, GV.exception), this._texture?.onLoadedObservable.remove(VV)
              }))
            }
          else if (qV && qV.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = TV, this._delayedOnError = cV;
          else {
            try {
              this._texture = AV.createTexture(this.url, KV, this._invertY, qV, yV, TV, cV, this._buffer, void 0, this._format, this._forcedExtension, RV, eV, YV, oV)
            } catch (pV) {
              throw cV("error loading", pV), pV
            }
            LV && (this._buffer = null)
          }
        }
        updateURL(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            FV = arguments.length > 2 ? arguments[2] : void 0,
            kV = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.IFV().markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, this._buffer = GV, this._forcedExtension = kV, this.delayLoadState = 4;
          const iV = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            iV ? iV() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FV && FV()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const VV = this.IFV();
          if (!VV) return;
          let GV = this.url;
          !GV && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (GV = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(GV, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? dV.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = VV.JR().createTexture(GV, this._noMipmap, this._invertY, VV, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(VV, GV, FV, kV) {
          VV *= this._cachedUScale, GV *= this._cachedVScale, VV -= this.uRotationCenter * this._cachedUScale, GV -= this.vRotationCenter * this._cachedVScale, FV -= this.wRotationCenter, fV.q.TransformCoordinatesFromFloatsToRef(VV, GV, FV, this._rowGenerationMatrix, kV), kV.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, kV.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, kV.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * VV === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * VV, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = fV.b.Zero(), this._rowGenerationMatrix = new fV.b, this._t0 = fV.q.Zero(), this._t1 = fV.q.Zero(), this._t2 = fV.q.Zero()), fV.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (fV.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, fV.k.Matrix[0]), fV.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, fV.k.Matrix[1]), fV.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, fV.k.Matrix[2]), fV.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, fV.k.Matrix[3]), fV.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(fV.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(fV.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(fV.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.DFV(this._t0), this._t2.DFV(this._t0), fV.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const GV = this.IFV();
          if (!GV) return this._cachedTextureMatrix;
          const FV = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && FV !== this._cachedIdentity3x2 && GV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const GV = this.IFV();
          if (!GV) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== VV.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === GV.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = fV.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = fV.b.Zero());
          const FV = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case VV.PLANAR_MODE:
              fV.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case VV.PROJECTION_MODE: {
              fV.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const VV = GV.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = VV.updateFlag, VV.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              fV.b.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return FV && GV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const GV = {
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
          return YV.b.Clone((() => new VV(this._texture ? this._texture.url : null, this.IFV(), GV)), this)
        }
        serialize() {
          const GV = this.name;
          VV.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const FV = super.serialize(VV._SerializeInternalTextureUniqueId);
          if (!FV) return null;
          if (VV.SerializeBuffers || VV.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) FV.base64String = this._buffer, FV.name = FV.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const VV = this.mimeType || "image/png";
            FV.base64String = `data:${VV};base64,${(0,LV.j)(this._buffer)}`
          } else(VV.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (FV.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? RV(this) : eV(this));
          return FV.invertY = this._invertY, FV.samplingMode = this.samplingMode, FV._creationFlags = this._creationFlags, FV._useSRGBBuffer = this._useSRGBBuffer, VV._SerializeInternalTextureUniqueId && (FV.internalTextureUniqueId = this._texture?.uniqueId), FV.internalTextureLabel = this._texture?.label, FV.noMipmap = this._noMipmap, this.name = GV, FV
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(GV, FV, kV) {
          if (GV.customType) {
            const VV = XV.b.Instantiate(GV.customType).Parse(GV, FV, kV);
            return GV.samplingMode && VV.updateSamplingMode && VV._samplingMode && VV._samplingMode !== GV.samplingMode && VV.updateSamplingMode(GV.samplingMode), VV
          }
          if (GV.isCube && !GV.isRenderTarget) return VV._CubeTextureParser(GV, FV, kV);
          const iV = void 0 !== GV.internalTextureUniqueId;
          if (!GV.name && !GV.isRenderTarget && !iV) return null;
          let lV;
          if (iV) {
            const VV = FV.JR().getLoadedTexturesCache();
            for (const FV of VV)
              if (FV.uniqueId === GV.internalTextureUniqueId) {
                lV = FV;
                break
              }
          }
          const fV = VV => {
            if (VV && VV._texture && (VV._texture._cachedWrapU = null, VV._texture._cachedWrapV = null, VV._texture._cachedWrapR = null), GV.samplingMode) {
              const FV = GV.samplingMode;
              VV && VV.samplingMode !== FV && VV.updateSamplingMode(FV)
            }
            if (VV && GV.animations)
              for (let FV = 0; FV < GV.animations.length; FV++) {
                const kV = GV.animations[FV],
                  iV = (0, yV.c)("BABYLON.Animation");
                iV && VV.animations.push(iV.Parse(kV))
              }
            VV && VV._texture && (iV && !lV && VV._texture._setUniqueId(GV.internalTextureUniqueId), VV._texture.label = GV.internalTextureLabel)
          };
          return YV.b.Parse((() => {
            let iV = !0;
            if (GV.noMipmap && (iV = !1), GV.mirrorPlane) {
              const kV = VV._CreateMirror(GV.name, GV.renderTargetSize, FV, iV);
              return kV._waitingRenderList = GV.renderList, kV.mirrorPlane = MV.c.FromArray(GV.mirrorPlane), fV(kV), kV
            }
            if (GV.isRenderTarget && !GV.base64String) {
              let kV = null;
              if (GV.isCube) {
                if (FV.reflectionProbes)
                  for (let VV = 0; VV < FV.reflectionProbes.length; VV++) {
                    const kV = FV.reflectionProbes[VV];
                    if (kV.name === GV.name) return kV.cubeTexture
                  }
              } else kV = VV._CreateRenderTargetTexture(GV.name, GV.renderTargetSize, FV, iV, GV._creationFlags ?? 0), kV._waitingRenderList = GV.renderList;
              return fV(kV), kV
            }
            if (GV.isVideo) {
              const lV = VV._CreateVideoTexture(kV + (GV.url || GV.name), kV + (GV.src || GV.url), FV, iV, GV.invertY, GV.samplingMode, GV.settings || {});
              return fV(lV), lV
            } {
              let KV;
              if ("string" === typeof GV.base64String && GV.base64String && !lV) {
                const kV = {
                    buffer: GV.base64String,
                    noMipmap: !iV,
                    invertY: GV.invertY,
                    samplingMode: GV.samplingMode,
                    useSRGBBuffer: GV._useSRGBBuffer ?? !1,
                    creationFlags: GV._creationFlags ?? 0,
                    onLoad: () => {
                      fV(KV)
                    }
                  },
                  lV = GV.base64String,
                  yV = lV.startsWith("data:") ? lV.substring(5) : lV;
                KV = VV.CreateFromBase64String("", yV, FV, kV), KV.name = GV.name
              } else {
                let yV;
                yV = GV.name && (GV.name.indexOf("://") > 0 || GV.name.startsWith("data:")) ? GV.name : kV + GV.name, GV.url && (GV.url.startsWith("data:") || VV.UseSerializedUrlIfAny) && (yV = GV.url);
                const IV = {
                  noMipmap: !iV,
                  invertY: GV.invertY,
                  samplingMode: GV.samplingMode,
                  useSRGBBuffer: GV._useSRGBBuffer ?? !1,
                  creationFlags: GV._creationFlags ?? 0,
                  onLoad: () => {
                    fV(KV)
                  },
                  internalTexture: lV
                };
                KV = new VV(yV, FV, IV)
              }
              return KV
            }
          }), GV, FV)
        }
        static CreateFromBase64String(GV, FV, kV, iV, lV) {
          let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.TRILINEAR_SAMPLINGMODE;
          return new VV("data:" + FV, kV, iV, lV, fV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, GV, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(GV, FV, kV) {
          let iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            lV = arguments.length > 4 ? arguments[4] : void 0,
            fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : VV.TRILINEAR_SAMPLINGMODE,
            yV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            IV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            dV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            XV = arguments.length > 10 ? arguments[10] : void 0,
            MV = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== GV.substring(0, 5) && (GV = "data:" + GV), new VV(GV, kV, lV, fV, KV, yV, IV, FV, iV, dV, void 0, void 0, XV, MV)
        }
      }, (() => {
        const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(BV[Symbol.metadata] ?? null) : void 0;
        GV = [(0, iV.B)()], FV = [(0, iV.B)()], jV = [(0, iV.B)()], wV = [(0, iV.B)()], oV = [(0, iV.B)()], OV = [(0, iV.B)()], tV = [(0, iV.B)()], qV = [(0, iV.B)()], AV = [(0, iV.B)()], TV = [(0, iV.B)()], cV = [(0, iV.B)()], pV = [(0, iV.B)()], aV = [(0, iV.B)()], (0, kV.k)(VV, null, aV, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: VV => "isBlocking" in VV,
            get: VV => VV.isBlocking
          },
          metadata: lV
        }, null, mV), (0, kV.k)(null, null, GV, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: VV => "url" in VV,
            get: VV => VV.url,
            set: (VV, GV) => {
              VV.url = GV
            }
          },
          metadata: lV
        }, DV, CV), (0, kV.k)(null, null, FV, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: VV => "uOffset" in VV,
            get: VV => VV.uOffset,
            set: (VV, GV) => {
              VV.uOffset = GV
            }
          },
          metadata: lV
        }, UV, JV), (0, kV.k)(null, null, jV, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: VV => "vOffset" in VV,
            get: VV => VV.vOffset,
            set: (VV, GV) => {
              VV.vOffset = GV
            }
          },
          metadata: lV
        }, EV, uV), (0, kV.k)(null, null, wV, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: VV => "uScale" in VV,
            get: VV => VV.uScale,
            set: (VV, GV) => {
              VV.uScale = GV
            }
          },
          metadata: lV
        }, rV, ZV), (0, kV.k)(null, null, oV, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: VV => "vScale" in VV,
            get: VV => VV.vScale,
            set: (VV, GV) => {
              VV.vScale = GV
            }
          },
          metadata: lV
        }, WV, vV), (0, kV.k)(null, null, OV, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: VV => "uAng" in VV,
            get: VV => VV.uAng,
            set: (VV, GV) => {
              VV.uAng = GV
            }
          },
          metadata: lV
        }, SV, PV), (0, kV.k)(null, null, tV, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: VV => "vAng" in VV,
            get: VV => VV.vAng,
            set: (VV, GV) => {
              VV.vAng = GV
            }
          },
          metadata: lV
        }, HV, nV), (0, kV.k)(null, null, qV, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: VV => "wAng" in VV,
            get: VV => VV.wAng,
            set: (VV, GV) => {
              VV.wAng = GV
            }
          },
          metadata: lV
        }, xV, sV), (0, kV.k)(null, null, AV, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: VV => "uRotationCenter" in VV,
            get: VV => VV.uRotationCenter,
            set: (VV, GV) => {
              VV.uRotationCenter = GV
            }
          },
          metadata: lV
        }, NV, zV), (0, kV.k)(null, null, TV, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: VV => "vRotationCenter" in VV,
            get: VV => VV.vRotationCenter,
            set: (VV, GV) => {
              VV.vRotationCenter = GV
            }
          },
          metadata: lV
        }, bV, hV), (0, kV.k)(null, null, cV, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: VV => "wRotationCenter" in VV,
            get: VV => VV.wRotationCenter,
            set: (VV, GV) => {
              VV.wRotationCenter = GV
            }
          },
          metadata: lV
        }, QV, VG), (0, kV.k)(null, null, pV, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: VV => "homogeneousRotationInUVTransform" in VV,
            get: VV => VV.homogeneousRotationInUVTransform,
            set: (VV, GV) => {
              VV.homogeneousRotationInUVTransform = GV
            }
          },
          metadata: lV
        }, GG, FG), lV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: lV
        })
      })(), VV.SerializeBuffers = !0, VV.ForceSerializeBuffers = !1, VV.OnTextureLoadErrorObservable = new lV.d, VV._SerializeInternalTextureUniqueId = !1, VV._CubeTextureParser = (VV, GV, FV) => {
        throw (0, IV.l)("CubeTexture")
      }, VV._CreateMirror = (VV, GV, FV, kV) => {
        throw (0, IV.l)("MirrorTexture")
      }, VV._CreateRenderTargetTexture = (VV, GV, FV, kV, iV) => {
        throw (0, IV.l)("RenderTargetTexture")
      }, VV.NEAREST_SAMPLINGMODE = 1, VV.NEAREST_NEAREST_MIPLINEAR = 8, VV.BILINEAR_SAMPLINGMODE = 2, VV.LINEAR_LINEAR_MIPNEAREST = 11, VV.TRILINEAR_SAMPLINGMODE = 3, VV.LINEAR_LINEAR_MIPLINEAR = 3, VV.NEAREST_NEAREST_MIPNEAREST = 4, VV.NEAREST_LINEAR_MIPNEAREST = 5, VV.NEAREST_LINEAR_MIPLINEAR = 6, VV.NEAREST_LINEAR = 7, VV.NEAREST_NEAREST = 1, VV.LINEAR_NEAREST_MIPNEAREST = 9, VV.LINEAR_NEAREST_MIPLINEAR = 10, VV.LINEAR_LINEAR = 2, VV.LINEAR_NEAREST = 12, VV.EXPLICIT_MODE = 0, VV.SPHERICAL_MODE = 1, VV.PLANAR_MODE = 2, VV.CUBIC_MODE = 3, VV.PROJECTION_MODE = 4, VV.SKYBOX_MODE = 5, VV.INVCUBIC_MODE = 6, VV.EQUIRECTANGULAR_MODE = 7, VV.FIXED_EQUIRECTANGULAR_MODE = 8, VV.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, VV.CLAMP_ADDRESSMODE = 0, VV.WRAP_ADDRESSMODE = 1, VV.MIRROR_ADDRESSMODE = 2, VV.UseSerializedUrlIfAny = !1, VV
    })()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);