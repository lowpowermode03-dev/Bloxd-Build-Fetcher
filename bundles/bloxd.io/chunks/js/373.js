export const id = 373;
export const ids = [373];
export const modules = {
  55039: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => QF
    });
    var EF = yF(43605),
      VF = yF(43611),
      UF = yF(43408),
      ZF = yF(43564),
      pF = yF(43602),
      uF = yF(43595),
      HF = yF(43465),
      NF = yF(43477),
      rF = yF(43688),
      AF = yF(43782),
      CF = yF(43657);

    function JF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EF = LF.width,
        VF = LF.height;
      if (FF instanceof Float32Array) {
        let LF = FF.byteLength / FF.BYTES_PER_ELEMENT;
        const yF = new Uint8Array(LF);
        for (; --LF >= 0;) {
          let EF = FF[LF];
          EF < 0 ? EF = 0 : EF > 1 && (EF = 1), yF[LF] = 255 * EF
        }
        FF = yF
      }
      const UF = document.createElement("canvas");
      UF.width = EF, UF.height = VF;
      const ZF = UF.getContext("2d");
      if (!ZF) return null;
      const pF = ZF.createImageData(EF, VF);
      if (pF.data.set(FF), ZF.putImageData(pF, 0, 0), yF) {
        const FF = document.createElement("canvas");
        FF.width = EF, FF.height = VF;
        const LF = FF.getContext("2d");
        return LF ? (LF.translate(0, VF), LF.scale(1, -1), LF.drawImage(UF, 0, 0), FF.toDataURL("image/png")) : null
      }
      return UF.toDataURL("image/png")
    }

    function GF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const EF = FF.getInternalTexture();
      if (!EF) return null;
      const VF = FF._readPixelsSync(LF, yF);
      return VF ? JF(VF, FF.getSize(), EF.invertY) : null
    }
    async function eF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const EF = FF.getInternalTexture();
      if (!EF) return null;
      const VF = await FF.readPixels(LF, yF);
      return VF ? JF(VF, FF.getSize(), EF.invertY) : null
    }
    var bF = yF(43923),
      vF = yF(43628);
    let QF = (() => {
      var FF;
      let LF, yF, JF, QF, MF, wF, aF, RF, qF, gF, fF, tF, XF, kF = pF.b,
        PF = [],
        nF = [],
        IF = [],
        DF = [],
        WF = [],
        KF = [],
        cF = [],
        mF = [],
        hF = [],
        zF = [],
        BF = [],
        oF = [],
        sF = [],
        SF = [],
        lF = [],
        OF = [],
        jF = [],
        YF = [],
        xF = [],
        TF = [],
        iF = [],
        dF = [],
        FL = [],
        LL = [],
        yL = [];
      return FF = class extends kF {
        static _CreateVideoTexture(LF, yF, EF) {
          arguments.length > 5 && void 0 !== arguments[5] || FF.TRILINEAR_SAMPLINGMODE;
          throw (0, HF.i)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(FF) {
          this._isBlocking = FF
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(LF, yF, VF, ZF) {
          let pF, uF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.TRILINEAR_SAMPLINGMODE,
            HF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            rF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            AF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            CF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            JF = arguments.length > 9 ? arguments[9] : void 0,
            GF = arguments.length > 10 ? arguments[10] : void 0,
            eF = arguments.length > 11 ? arguments[11] : void 0,
            vF = arguments.length > 12 ? arguments[12] : void 0,
            QF = arguments.length > 13 ? arguments[13] : void 0;
          super(yF), this.url = ((0, EF.m)(this, PF), (0, EF.m)(this, nF, null)), this.uOffset = ((0, EF.m)(this, IF), (0, EF.m)(this, DF, 0)), this.vOffset = ((0, EF.m)(this, WF), (0, EF.m)(this, KF, 0)), this.uScale = ((0, EF.m)(this, cF), (0, EF.m)(this, mF, 1)), this.vScale = ((0, EF.m)(this, hF), (0, EF.m)(this, zF, 1)), this.uAng = ((0, EF.m)(this, BF), (0, EF.m)(this, oF, 0)), this.vAng = ((0, EF.m)(this, sF), (0, EF.m)(this, SF, 0)), this.wAng = ((0, EF.m)(this, lF), (0, EF.m)(this, OF, 0)), this.uRotationCenter = ((0, EF.m)(this, jF), (0, EF.m)(this, YF, .5)), this.vRotationCenter = ((0, EF.m)(this, xF), (0, EF.m)(this, TF, .5)), this.wRotationCenter = ((0, EF.m)(this, iF), (0, EF.m)(this, dF, .5)), this.homogeneousRotationInUVTransform = ((0, EF.m)(this, FL), (0, EF.m)(this, LL, !1)), this.inspectableCustomProperties = ((0, EF.m)(this, yL), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new UF.d, this._isBlocking = !0, this.name = LF || "", this.url = LF;
          let MF = !1,
            wF = null,
            aF = !0;
          "object" === typeof VF && null !== VF ? (pF = VF.noMipmap ?? !1, ZF = VF.invertY ?? !bF.e, uF = VF.samplingMode ?? FF.TRILINEAR_SAMPLINGMODE, HF = VF.onLoad ?? null, rF = VF.onError ?? null, AF = VF.buffer ?? null, CF = VF.deleteBuffer ?? !1, JF = VF.format, GF = VF.mimeType, eF = VF.loaderOptions, vF = VF.creationFlags, MF = VF.useSRGBBuffer ?? !1, wF = VF.internalTexture ?? null, aF = VF.gammaSpace ?? aF, QF = VF.forcedExtension ?? QF) : pF = !!VF, this._gammaSpace = aF, this._noMipmap = pF, this._invertY = void 0 === ZF ? !bF.e : ZF, this._initialSamplingMode = uF, this._buffer = AF, this._deleteBuffer = CF, this._mimeType = GF, this._loaderOptions = eF, this._creationFlags = vF, this._useSRGBBuffer = MF, this._forcedExtension = QF, void 0 !== JF && (this._format = JF);
          const RF = this.WyF(),
            qF = this._getEngine();
          if (!qF) return;
          qF.onBeforeTextureInitObservable.notifyObservers(this);
          const gF = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), HF && HF(), !this.isBlocking && RF && RF.resetCachedMaterial()
            },
            fF = (LF, yF) => {
              this._loadingError = !0, this._errorObject = {
                message: LF,
                exception: yF
              }, rF && rF(LF, yF), FF.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !wF) return this._delayedOnLoad = gF, void(this._delayedOnError = fF);
          if (this._texture = wF ?? this._getFromCache(this.url, pF, uF, this._invertY, MF, this.isCube), this._texture)
            if (this._texture.isReady) NF.e.SetImmediate((() => gF()));
            else {
              const FF = this._texture.onLoadedObservable.add(gF);
              this._texture.onErrorObservable.add((LF => {
                fF(LF.message, LF.exception), this._texture?.onLoadedObservable.remove(FF)
              }))
            }
          else if (RF && RF.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = gF, this._delayedOnError = fF;
          else {
            try {
              this._texture = qF.createTexture(this.url, pF, this._invertY, RF, uF, gF, fF, this._buffer, void 0, this._format, this._forcedExtension, GF, eF, vF, MF)
            } catch (tF) {
              throw fF("error loading", tF), tF
            }
            CF && (this._buffer = null)
          }
        }
        updateURL(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            yF = arguments.length > 2 ? arguments[2] : void 0,
            EF = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.WyF().markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, this._buffer = LF, this._forcedExtension = EF, this.delayLoadState = 4;
          const VF = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            VF ? VF() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), yF && yF()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const FF = this.WyF();
          if (!FF) return;
          let LF = this.url;
          !LF && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (LF = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(LF, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? NF.e.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = FF.pG().createTexture(LF, this._noMipmap, this._invertY, FF, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(FF, LF, yF, EF) {
          FF *= this._cachedUScale, LF *= this._cachedVScale, FF -= this.uRotationCenter * this._cachedUScale, LF -= this.vRotationCenter * this._cachedVScale, yF -= this.wRotationCenter, ZF.t.TransformCoordinatesFromFloatsToRef(FF, LF, yF, this._rowGenerationMatrix, EF), EF.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, EF.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, EF.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * FF === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * FF, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = ZF.d.Zero(), this._rowGenerationMatrix = new ZF.d, this._t0 = ZF.t.Zero(), this._t1 = ZF.t.Zero(), this._t2 = ZF.t.Zero()), ZF.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (ZF.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, ZF.o.Matrix[0]), ZF.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, ZF.o.Matrix[1]), ZF.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, ZF.o.Matrix[2]), ZF.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, ZF.o.Matrix[3]), ZF.o.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(ZF.o.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(ZF.o.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(ZF.o.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.uEF(this._t0), this._t2.uEF(this._t0), ZF.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const LF = this.WyF();
          if (!LF) return this._cachedTextureMatrix;
          const yF = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && yF !== this._cachedIdentity3x2 && LF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const LF = this.WyF();
          if (!LF) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== FF.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === LF.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = ZF.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = ZF.d.Zero());
          const yF = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case FF.PLANAR_MODE:
              ZF.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case FF.PROJECTION_MODE: {
              ZF.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const FF = LF.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = FF.updateFlag, FF.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              ZF.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return yF && LF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const LF = {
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
          return vF.c.Clone((() => new FF(this._texture ? this._texture.url : null, this.WyF(), LF)), this)
        }
        serialize() {
          const LF = this.name;
          FF.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const yF = super.serialize(FF._SerializeInternalTextureUniqueId);
          if (!yF) return null;
          if (FF.SerializeBuffers || FF.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) yF.base64String = this._buffer, yF.name = yF.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const FF = this.mimeType || "image/png";
            yF.base64String = `data:${FF};base64,${(0,CF.k)(this._buffer)}`
          } else(FF.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (yF.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? GF(this) : eF(this));
          return yF.invertY = this._invertY, yF.samplingMode = this.samplingMode, yF._creationFlags = this._creationFlags, yF._useSRGBBuffer = this._useSRGBBuffer, FF._SerializeInternalTextureUniqueId && (yF.internalTextureUniqueId = this._texture?.uniqueId), yF.internalTextureLabel = this._texture?.label, yF.noMipmap = this._noMipmap, this.name = LF, yF
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(LF, yF, EF) {
          if (LF.customType) {
            const FF = rF.b.Instantiate(LF.customType).Parse(LF, yF, EF);
            return LF.samplingMode && FF.updateSamplingMode && FF._samplingMode && FF._samplingMode !== LF.samplingMode && FF.updateSamplingMode(LF.samplingMode), FF
          }
          if (LF.isCube && !LF.isRenderTarget) return FF._CubeTextureParser(LF, yF, EF);
          const VF = void 0 !== LF.internalTextureUniqueId;
          if (!LF.name && !LF.isRenderTarget && !VF) return null;
          let UF;
          if (VF) {
            const FF = yF.pG().getLoadedTexturesCache();
            for (const yF of FF)
              if (yF.uniqueId === LF.internalTextureUniqueId) {
                UF = yF;
                break
              }
          }
          const ZF = FF => {
            if (FF && FF._texture && (FF._texture._cachedWrapU = null, FF._texture._cachedWrapV = null, FF._texture._cachedWrapR = null), LF.samplingMode) {
              const yF = LF.samplingMode;
              FF && FF.samplingMode !== yF && FF.updateSamplingMode(yF)
            }
            if (FF && LF.animations)
              for (let yF = 0; yF < LF.animations.length; yF++) {
                const EF = LF.animations[yF],
                  VF = (0, uF.d)("BABYLON.Animation");
                VF && FF.animations.push(VF.Parse(EF))
              }
            FF && FF._texture && (VF && !UF && FF._texture._setUniqueId(LF.internalTextureUniqueId), FF._texture.label = LF.internalTextureLabel)
          };
          return vF.c.Parse((() => {
            let VF = !0;
            if (LF.noMipmap && (VF = !1), LF.mirrorPlane) {
              const EF = FF._CreateMirror(LF.name, LF.renderTargetSize, yF, VF);
              return EF._waitingRenderList = LF.renderList, EF.mirrorPlane = AF.b.FromArray(LF.mirrorPlane), ZF(EF), EF
            }
            if (LF.isRenderTarget && !LF.base64String) {
              let EF = null;
              if (LF.isCube) {
                if (yF.reflectionProbes)
                  for (let FF = 0; FF < yF.reflectionProbes.length; FF++) {
                    const EF = yF.reflectionProbes[FF];
                    if (EF.name === LF.name) return EF.cubeTexture
                  }
              } else EF = FF._CreateRenderTargetTexture(LF.name, LF.renderTargetSize, yF, VF, LF._creationFlags ?? 0), EF._waitingRenderList = LF.renderList;
              return ZF(EF), EF
            }
            if (LF.isVideo) {
              const UF = FF._CreateVideoTexture(EF + (LF.url || LF.name), EF + (LF.src || LF.url), yF, VF, LF.invertY, LF.samplingMode, LF.settings || {});
              return ZF(UF), UF
            } {
              let pF;
              if ("string" === typeof LF.base64String && LF.base64String && !UF) {
                const EF = {
                    buffer: LF.base64String,
                    noMipmap: !VF,
                    invertY: LF.invertY,
                    samplingMode: LF.samplingMode,
                    useSRGBBuffer: LF._useSRGBBuffer ?? !1,
                    creationFlags: LF._creationFlags ?? 0,
                    onLoad: () => {
                      ZF(pF)
                    }
                  },
                  UF = LF.base64String,
                  uF = UF.startsWith("data:") ? UF.substring(5) : UF;
                pF = FF.CreateFromBase64String("", uF, yF, EF), pF.name = LF.name
              } else {
                let uF;
                uF = LF.name && (LF.name.indexOf("://") > 0 || LF.name.startsWith("data:")) ? LF.name : EF + LF.name, LF.url && (LF.url.startsWith("data:") || FF.UseSerializedUrlIfAny) && (uF = LF.url);
                const HF = {
                  noMipmap: !VF,
                  invertY: LF.invertY,
                  samplingMode: LF.samplingMode,
                  useSRGBBuffer: LF._useSRGBBuffer ?? !1,
                  creationFlags: LF._creationFlags ?? 0,
                  onLoad: () => {
                    ZF(pF)
                  },
                  internalTexture: UF
                };
                pF = new FF(uF, yF, HF)
              }
              return pF
            }
          }), LF, yF)
        }
        static CreateFromBase64String(LF, yF, EF, VF, UF) {
          let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.TRILINEAR_SAMPLINGMODE;
          return new FF("data:" + yF, EF, VF, UF, ZF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, LF, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(LF, yF, EF) {
          let VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            UF = arguments.length > 4 ? arguments[4] : void 0,
            ZF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            pF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.TRILINEAR_SAMPLINGMODE,
            uF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            HF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            NF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            rF = arguments.length > 10 ? arguments[10] : void 0,
            AF = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== LF.substring(0, 5) && (LF = "data:" + LF), new FF(LF, EF, UF, ZF, pF, uF, HF, yF, VF, NF, void 0, void 0, rF, AF)
        }
      }, (() => {
        const UF = "function" === typeof Symbol && Symbol.metadata ? Object.create(kF[Symbol.metadata] ?? null) : void 0;
        LF = [(0, VF.w)()], yF = [(0, VF.w)()], JF = [(0, VF.w)()], QF = [(0, VF.w)()], MF = [(0, VF.w)()], wF = [(0, VF.w)()], aF = [(0, VF.w)()], RF = [(0, VF.w)()], qF = [(0, VF.w)()], gF = [(0, VF.w)()], fF = [(0, VF.w)()], tF = [(0, VF.w)()], XF = [(0, VF.w)()], (0, EF.l)(FF, null, XF, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: FF => "isBlocking" in FF,
            get: FF => FF.isBlocking
          },
          metadata: UF
        }, null, PF), (0, EF.l)(null, null, LF, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: FF => "url" in FF,
            get: FF => FF.url,
            set: (FF, LF) => {
              FF.url = LF
            }
          },
          metadata: UF
        }, nF, IF), (0, EF.l)(null, null, yF, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "uOffset" in FF,
            get: FF => FF.uOffset,
            set: (FF, LF) => {
              FF.uOffset = LF
            }
          },
          metadata: UF
        }, DF, WF), (0, EF.l)(null, null, JF, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "vOffset" in FF,
            get: FF => FF.vOffset,
            set: (FF, LF) => {
              FF.vOffset = LF
            }
          },
          metadata: UF
        }, KF, cF), (0, EF.l)(null, null, QF, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "uScale" in FF,
            get: FF => FF.uScale,
            set: (FF, LF) => {
              FF.uScale = LF
            }
          },
          metadata: UF
        }, mF, hF), (0, EF.l)(null, null, MF, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "vScale" in FF,
            get: FF => FF.vScale,
            set: (FF, LF) => {
              FF.vScale = LF
            }
          },
          metadata: UF
        }, zF, BF), (0, EF.l)(null, null, wF, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: FF => "uAng" in FF,
            get: FF => FF.uAng,
            set: (FF, LF) => {
              FF.uAng = LF
            }
          },
          metadata: UF
        }, oF, sF), (0, EF.l)(null, null, aF, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: FF => "vAng" in FF,
            get: FF => FF.vAng,
            set: (FF, LF) => {
              FF.vAng = LF
            }
          },
          metadata: UF
        }, SF, lF), (0, EF.l)(null, null, RF, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: FF => "wAng" in FF,
            get: FF => FF.wAng,
            set: (FF, LF) => {
              FF.wAng = LF
            }
          },
          metadata: UF
        }, OF, jF), (0, EF.l)(null, null, qF, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: FF => "uRotationCenter" in FF,
            get: FF => FF.uRotationCenter,
            set: (FF, LF) => {
              FF.uRotationCenter = LF
            }
          },
          metadata: UF
        }, YF, xF), (0, EF.l)(null, null, gF, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: FF => "vRotationCenter" in FF,
            get: FF => FF.vRotationCenter,
            set: (FF, LF) => {
              FF.vRotationCenter = LF
            }
          },
          metadata: UF
        }, TF, iF), (0, EF.l)(null, null, fF, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: FF => "wRotationCenter" in FF,
            get: FF => FF.wRotationCenter,
            set: (FF, LF) => {
              FF.wRotationCenter = LF
            }
          },
          metadata: UF
        }, dF, FL), (0, EF.l)(null, null, tF, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: FF => "homogeneousRotationInUVTransform" in FF,
            get: FF => FF.homogeneousRotationInUVTransform,
            set: (FF, LF) => {
              FF.homogeneousRotationInUVTransform = LF
            }
          },
          metadata: UF
        }, LL, yL), UF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: UF
        })
      })(), FF.SerializeBuffers = !0, FF.ForceSerializeBuffers = !1, FF.OnTextureLoadErrorObservable = new UF.d, FF._SerializeInternalTextureUniqueId = !1, FF._CubeTextureParser = (FF, LF, yF) => {
        throw (0, HF.i)("CubeTexture")
      }, FF._CreateMirror = (FF, LF, yF, EF) => {
        throw (0, HF.i)("MirrorTexture")
      }, FF._CreateRenderTargetTexture = (FF, LF, yF, EF, VF) => {
        throw (0, HF.i)("RenderTargetTexture")
      }, FF.NEAREST_SAMPLINGMODE = 1, FF.NEAREST_NEAREST_MIPLINEAR = 8, FF.BILINEAR_SAMPLINGMODE = 2, FF.LINEAR_LINEAR_MIPNEAREST = 11, FF.TRILINEAR_SAMPLINGMODE = 3, FF.LINEAR_LINEAR_MIPLINEAR = 3, FF.NEAREST_NEAREST_MIPNEAREST = 4, FF.NEAREST_LINEAR_MIPNEAREST = 5, FF.NEAREST_LINEAR_MIPLINEAR = 6, FF.NEAREST_LINEAR = 7, FF.NEAREST_NEAREST = 1, FF.LINEAR_NEAREST_MIPNEAREST = 9, FF.LINEAR_NEAREST_MIPLINEAR = 10, FF.LINEAR_LINEAR = 2, FF.LINEAR_NEAREST = 12, FF.EXPLICIT_MODE = 0, FF.SPHERICAL_MODE = 1, FF.PLANAR_MODE = 2, FF.CUBIC_MODE = 3, FF.PROJECTION_MODE = 4, FF.SKYBOX_MODE = 5, FF.INVCUBIC_MODE = 6, FF.EQUIRECTANGULAR_MODE = 7, FF.FIXED_EQUIRECTANGULAR_MODE = 8, FF.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, FF.CLAMP_ADDRESSMODE = 0, FF.WRAP_ADDRESSMODE = 1, FF.MIRROR_ADDRESSMODE = 2, FF.UseSerializedUrlIfAny = !1, FF
    })()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);