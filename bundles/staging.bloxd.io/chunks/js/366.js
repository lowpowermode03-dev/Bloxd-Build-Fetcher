export const id = 366;
export const ids = [366];
export const modules = {
  54449: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE
    });
    var uE = XE(43073),
      OE = XE(43078),
      pE = XE(42877),
      lE = XE(43025),
      UE = XE(43068),
      DE = XE(43063),
      qE = XE(42929),
      CE = XE(42941),
      IE = XE(43183),
      cE = XE(43258),
      LE = XE(43134);

    function ME(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const uE = mE.width,
        OE = mE.height;
      if (EE instanceof Float32Array) {
        let mE = EE.byteLength / EE.BYTES_PER_ELEMENT;
        const XE = new Uint8Array(mE);
        for (; --mE >= 0;) {
          let uE = EE[mE];
          uE < 0 ? uE = 0 : uE > 1 && (uE = 1), XE[mE] = 255 * uE
        }
        EE = XE
      }
      const pE = document.createElement("canvas");
      pE.width = uE, pE.height = OE;
      const lE = pE.getContext("2d");
      if (!lE) return null;
      const UE = lE.createImageData(uE, OE);
      if (UE.data.set(EE), lE.putImageData(UE, 0, 0), XE) {
        const EE = document.createElement("canvas");
        EE.width = uE, EE.height = OE;
        const mE = EE.getContext("2d");
        return mE ? (mE.translate(0, OE), mE.scale(1, -1), mE.drawImage(pE, 0, 0), EE.toDataURL("image/png")) : null
      }
      return pE.toDataURL("image/png")
    }

    function eE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const uE = EE.getInternalTexture();
      if (!uE) return null;
      const OE = EE._readPixelsSync(mE, XE);
      return OE ? ME(OE, EE.getSize(), uE.invertY) : null
    }
    async function AE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const uE = EE.getInternalTexture();
      if (!uE) return null;
      const OE = await EE.readPixels(mE, XE);
      return OE ? ME(OE, EE.getSize(), uE.invertY) : null
    }
    var PE = XE(43425),
      oE = XE(43094);
    let JE = (() => {
      var EE;
      let mE, XE, ME, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE = UE.e,
        sE = [],
        RE = [],
        BE = [],
        fE = [],
        KE = [],
        gE = [],
        WE = [],
        xE = [],
        NE = [],
        FE = [],
        wE = [],
        GE = [],
        vE = [],
        nE = [],
        VE = [],
        YE = [],
        kE = [],
        rE = [],
        ZE = [],
        dE = [],
        aE = [],
        tE = [],
        Em = [],
        mm = [],
        Xm = [];
      return EE = class extends iE {
        static _CreateVideoTexture(mE, XE, uE) {
          arguments.length > 5 && void 0 !== arguments[5] || EE.TRILINEAR_SAMPLINGMODE;
          throw (0, qE.n)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(EE) {
          this._isBlocking = EE
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(mE, XE, OE, lE) {
          let UE, DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.TRILINEAR_SAMPLINGMODE,
            qE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            IE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            cE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            LE = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            ME = arguments.length > 9 ? arguments[9] : void 0,
            eE = arguments.length > 10 ? arguments[10] : void 0,
            AE = arguments.length > 11 ? arguments[11] : void 0,
            oE = arguments.length > 12 ? arguments[12] : void 0,
            JE = arguments.length > 13 ? arguments[13] : void 0;
          super(XE), this.url = ((0, uE.m)(this, sE), (0, uE.m)(this, RE, null)), this.uOffset = ((0, uE.m)(this, BE), (0, uE.m)(this, fE, 0)), this.vOffset = ((0, uE.m)(this, KE), (0, uE.m)(this, gE, 0)), this.uScale = ((0, uE.m)(this, WE), (0, uE.m)(this, xE, 1)), this.vScale = ((0, uE.m)(this, NE), (0, uE.m)(this, FE, 1)), this.uAng = ((0, uE.m)(this, wE), (0, uE.m)(this, GE, 0)), this.vAng = ((0, uE.m)(this, vE), (0, uE.m)(this, nE, 0)), this.wAng = ((0, uE.m)(this, VE), (0, uE.m)(this, YE, 0)), this.uRotationCenter = ((0, uE.m)(this, kE), (0, uE.m)(this, rE, .5)), this.vRotationCenter = ((0, uE.m)(this, ZE), (0, uE.m)(this, dE, .5)), this.wRotationCenter = ((0, uE.m)(this, aE), (0, uE.m)(this, tE, .5)), this.homogeneousRotationInUVTransform = ((0, uE.m)(this, Em), (0, uE.m)(this, mm, !1)), this.inspectableCustomProperties = ((0, uE.m)(this, Xm), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new pE.c, this._isBlocking = !0, this.name = mE || "", this.url = mE;
          let TE = !1,
            yE = null,
            bE = !0;
          "object" === typeof OE && null !== OE ? (UE = OE.noMipmap ?? !1, lE = OE.invertY ?? !PE.e, DE = OE.samplingMode ?? EE.TRILINEAR_SAMPLINGMODE, qE = OE.onLoad ?? null, IE = OE.onError ?? null, cE = OE.buffer ?? null, LE = OE.deleteBuffer ?? !1, ME = OE.format, eE = OE.mimeType, AE = OE.loaderOptions, oE = OE.creationFlags, TE = OE.useSRGBBuffer ?? !1, yE = OE.internalTexture ?? null, bE = OE.gammaSpace ?? bE, JE = OE.forcedExtension ?? JE) : UE = !!OE, this._gammaSpace = bE, this._noMipmap = UE, this._invertY = void 0 === lE ? !PE.e : lE, this._initialSamplingMode = DE, this._buffer = cE, this._deleteBuffer = LE, this._mimeType = eE, this._loaderOptions = AE, this._creationFlags = oE, this._useSRGBBuffer = TE, this._forcedExtension = JE, void 0 !== ME && (this._format = ME);
          const HE = this.hXE(),
            hE = this._getEngine();
          if (!hE) return;
          hE.onBeforeTextureInitObservable.notifyObservers(this);
          const jE = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), qE && qE(), !this.isBlocking && HE && HE.resetCachedMaterial()
            },
            zE = (mE, XE) => {
              this._loadingError = !0, this._errorObject = {
                message: mE,
                exception: XE
              }, IE && IE(mE, XE), EE.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !yE) return this._delayedOnLoad = jE, void(this._delayedOnError = zE);
          if (this._texture = yE ?? this._getFromCache(this.url, UE, DE, this._invertY, TE, this.isCube), this._texture)
            if (this._texture.isReady) CE.d.SetImmediate((() => jE()));
            else {
              const EE = this._texture.onLoadedObservable.add(jE);
              this._texture.onErrorObservable.add((mE => {
                zE(mE.message, mE.exception), this._texture?.onLoadedObservable.remove(EE)
              }))
            }
          else if (HE && HE.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = jE, this._delayedOnError = zE;
          else {
            try {
              this._texture = hE.createTexture(this.url, UE, this._invertY, HE, DE, jE, zE, this._buffer, void 0, this._format, this._forcedExtension, eE, AE, oE, TE)
            } catch (QE) {
              throw zE("error loading", QE), QE
            }
            LE && (this._buffer = null)
          }
        }
        updateURL(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            XE = arguments.length > 2 ? arguments[2] : void 0,
            uE = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.hXE().markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = EE), this.url = EE, this._buffer = mE, this._forcedExtension = uE, this.delayLoadState = 4;
          const OE = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            OE ? OE() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), XE && XE()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const EE = this.hXE();
          if (!EE) return;
          let mE = this.url;
          !mE && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (mE = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(mE, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? CE.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = EE.LJ().createTexture(mE, this._noMipmap, this._invertY, EE, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(EE, mE, XE, uE) {
          EE *= this._cachedUScale, mE *= this._cachedVScale, EE -= this.uRotationCenter * this._cachedUScale, mE -= this.vRotationCenter * this._cachedVScale, XE -= this.wRotationCenter, lE.s.TransformCoordinatesFromFloatsToRef(EE, mE, XE, this._rowGenerationMatrix, uE), uE.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, uE.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, uE.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * EE === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * EE, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = lE.c.Zero(), this._rowGenerationMatrix = new lE.c, this._t0 = lE.s.Zero(), this._t1 = lE.s.Zero(), this._t2 = lE.s.Zero()), lE.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (lE.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, lE.l.Matrix[0]), lE.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, lE.l.Matrix[1]), lE.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, lE.l.Matrix[2]), lE.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, lE.l.Matrix[3]), lE.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(lE.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(lE.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(lE.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.rXE(this._t0), this._t2.rXE(this._t0), lE.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const mE = this.hXE();
          if (!mE) return this._cachedTextureMatrix;
          const XE = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && XE !== this._cachedIdentity3x2 && mE.markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const mE = this.hXE();
          if (!mE) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== EE.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === mE.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = lE.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = lE.c.Zero());
          const XE = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case EE.PLANAR_MODE:
              lE.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case EE.PROJECTION_MODE: {
              lE.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const EE = mE.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = EE.updateFlag, EE.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              lE.c.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return XE && mE.markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const mE = {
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
          return oE.c.Clone((() => new EE(this._texture ? this._texture.url : null, this.hXE(), mE)), this)
        }
        serialize() {
          const mE = this.name;
          EE.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const XE = super.serialize(EE._SerializeInternalTextureUniqueId);
          if (!XE) return null;
          if (EE.SerializeBuffers || EE.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) XE.base64String = this._buffer, XE.name = XE.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const EE = this.mimeType || "image/png";
            XE.base64String = `data:${EE};base64,${(0,LE.h)(this._buffer)}`
          } else(EE.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (XE.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? eE(this) : AE(this));
          return XE.invertY = this._invertY, XE.samplingMode = this.samplingMode, XE._creationFlags = this._creationFlags, XE._useSRGBBuffer = this._useSRGBBuffer, EE._SerializeInternalTextureUniqueId && (XE.internalTextureUniqueId = this._texture?.uniqueId), XE.internalTextureLabel = this._texture?.label, XE.noMipmap = this._noMipmap, this.name = mE, XE
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(mE, XE, uE) {
          if (mE.customType) {
            const EE = IE.e.Instantiate(mE.customType).Parse(mE, XE, uE);
            return mE.samplingMode && EE.updateSamplingMode && EE._samplingMode && EE._samplingMode !== mE.samplingMode && EE.updateSamplingMode(mE.samplingMode), EE
          }
          if (mE.isCube && !mE.isRenderTarget) return EE._CubeTextureParser(mE, XE, uE);
          const OE = void 0 !== mE.internalTextureUniqueId;
          if (!mE.name && !mE.isRenderTarget && !OE) return null;
          let pE;
          if (OE) {
            const EE = XE.LJ().getLoadedTexturesCache();
            for (const XE of EE)
              if (XE.uniqueId === mE.internalTextureUniqueId) {
                pE = XE;
                break
              }
          }
          const lE = EE => {
            if (EE && EE._texture && (EE._texture._cachedWrapU = null, EE._texture._cachedWrapV = null, EE._texture._cachedWrapR = null), mE.samplingMode) {
              const XE = mE.samplingMode;
              EE && EE.samplingMode !== XE && EE.updateSamplingMode(XE)
            }
            if (EE && mE.animations)
              for (let XE = 0; XE < mE.animations.length; XE++) {
                const uE = mE.animations[XE],
                  OE = (0, DE.c)("BABYLON.Animation");
                OE && EE.animations.push(OE.Parse(uE))
              }
            EE && EE._texture && (OE && !pE && EE._texture._setUniqueId(mE.internalTextureUniqueId), EE._texture.label = mE.internalTextureLabel)
          };
          return oE.c.Parse((() => {
            let OE = !0;
            if (mE.noMipmap && (OE = !1), mE.mirrorPlane) {
              const uE = EE._CreateMirror(mE.name, mE.renderTargetSize, XE, OE);
              return uE._waitingRenderList = mE.renderList, uE.mirrorPlane = cE.c.FromArray(mE.mirrorPlane), lE(uE), uE
            }
            if (mE.isRenderTarget && !mE.base64String) {
              let uE = null;
              if (mE.isCube) {
                if (XE.reflectionProbes)
                  for (let EE = 0; EE < XE.reflectionProbes.length; EE++) {
                    const uE = XE.reflectionProbes[EE];
                    if (uE.name === mE.name) return uE.cubeTexture
                  }
              } else uE = EE._CreateRenderTargetTexture(mE.name, mE.renderTargetSize, XE, OE, mE._creationFlags ?? 0), uE._waitingRenderList = mE.renderList;
              return lE(uE), uE
            }
            if (mE.isVideo) {
              const pE = EE._CreateVideoTexture(uE + (mE.url || mE.name), uE + (mE.src || mE.url), XE, OE, mE.invertY, mE.samplingMode, mE.settings || {});
              return lE(pE), pE
            } {
              let UE;
              if ("string" === typeof mE.base64String && mE.base64String && !pE) {
                const uE = {
                    buffer: mE.base64String,
                    noMipmap: !OE,
                    invertY: mE.invertY,
                    samplingMode: mE.samplingMode,
                    useSRGBBuffer: mE._useSRGBBuffer ?? !1,
                    creationFlags: mE._creationFlags ?? 0,
                    onLoad: () => {
                      lE(UE)
                    }
                  },
                  pE = mE.base64String,
                  DE = pE.startsWith("data:") ? pE.substring(5) : pE;
                UE = EE.CreateFromBase64String("", DE, XE, uE), UE.name = mE.name
              } else {
                let DE;
                DE = mE.name && (mE.name.indexOf("://") > 0 || mE.name.startsWith("data:")) ? mE.name : uE + mE.name, mE.url && (mE.url.startsWith("data:") || EE.UseSerializedUrlIfAny) && (DE = mE.url);
                const qE = {
                  noMipmap: !OE,
                  invertY: mE.invertY,
                  samplingMode: mE.samplingMode,
                  useSRGBBuffer: mE._useSRGBBuffer ?? !1,
                  creationFlags: mE._creationFlags ?? 0,
                  onLoad: () => {
                    lE(UE)
                  },
                  internalTexture: pE
                };
                UE = new EE(DE, XE, qE)
              }
              return UE
            }
          }), mE, XE)
        }
        static CreateFromBase64String(mE, XE, uE, OE, pE) {
          let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE.TRILINEAR_SAMPLINGMODE;
          return new EE("data:" + XE, uE, OE, pE, lE, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, mE, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(mE, XE, uE) {
          let OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            pE = arguments.length > 4 ? arguments[4] : void 0,
            lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            UE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : EE.TRILINEAR_SAMPLINGMODE,
            DE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            qE = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            CE = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            IE = arguments.length > 10 ? arguments[10] : void 0,
            cE = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== mE.substring(0, 5) && (mE = "data:" + mE), new EE(mE, uE, pE, lE, UE, DE, qE, XE, OE, CE, void 0, void 0, IE, cE)
        }
      }, (() => {
        const pE = "function" === typeof Symbol && Symbol.metadata ? Object.create(iE[Symbol.metadata] ?? null) : void 0;
        mE = [(0, OE.F)()], XE = [(0, OE.F)()], ME = [(0, OE.F)()], JE = [(0, OE.F)()], TE = [(0, OE.F)()], yE = [(0, OE.F)()], bE = [(0, OE.F)()], HE = [(0, OE.F)()], hE = [(0, OE.F)()], jE = [(0, OE.F)()], zE = [(0, OE.F)()], QE = [(0, OE.F)()], SE = [(0, OE.F)()], (0, uE.j)(EE, null, SE, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: EE => "isBlocking" in EE,
            get: EE => EE.isBlocking
          },
          metadata: pE
        }, null, sE), (0, uE.j)(null, null, mE, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: EE => "url" in EE,
            get: EE => EE.url,
            set: (EE, mE) => {
              EE.url = mE
            }
          },
          metadata: pE
        }, RE, BE), (0, uE.j)(null, null, XE, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: EE => "uOffset" in EE,
            get: EE => EE.uOffset,
            set: (EE, mE) => {
              EE.uOffset = mE
            }
          },
          metadata: pE
        }, fE, KE), (0, uE.j)(null, null, ME, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: EE => "vOffset" in EE,
            get: EE => EE.vOffset,
            set: (EE, mE) => {
              EE.vOffset = mE
            }
          },
          metadata: pE
        }, gE, WE), (0, uE.j)(null, null, JE, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: EE => "uScale" in EE,
            get: EE => EE.uScale,
            set: (EE, mE) => {
              EE.uScale = mE
            }
          },
          metadata: pE
        }, xE, NE), (0, uE.j)(null, null, TE, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: EE => "vScale" in EE,
            get: EE => EE.vScale,
            set: (EE, mE) => {
              EE.vScale = mE
            }
          },
          metadata: pE
        }, FE, wE), (0, uE.j)(null, null, yE, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: EE => "uAng" in EE,
            get: EE => EE.uAng,
            set: (EE, mE) => {
              EE.uAng = mE
            }
          },
          metadata: pE
        }, GE, vE), (0, uE.j)(null, null, bE, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: EE => "vAng" in EE,
            get: EE => EE.vAng,
            set: (EE, mE) => {
              EE.vAng = mE
            }
          },
          metadata: pE
        }, nE, VE), (0, uE.j)(null, null, HE, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: EE => "wAng" in EE,
            get: EE => EE.wAng,
            set: (EE, mE) => {
              EE.wAng = mE
            }
          },
          metadata: pE
        }, YE, kE), (0, uE.j)(null, null, hE, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: EE => "uRotationCenter" in EE,
            get: EE => EE.uRotationCenter,
            set: (EE, mE) => {
              EE.uRotationCenter = mE
            }
          },
          metadata: pE
        }, rE, ZE), (0, uE.j)(null, null, jE, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: EE => "vRotationCenter" in EE,
            get: EE => EE.vRotationCenter,
            set: (EE, mE) => {
              EE.vRotationCenter = mE
            }
          },
          metadata: pE
        }, dE, aE), (0, uE.j)(null, null, zE, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: EE => "wRotationCenter" in EE,
            get: EE => EE.wRotationCenter,
            set: (EE, mE) => {
              EE.wRotationCenter = mE
            }
          },
          metadata: pE
        }, tE, Em), (0, uE.j)(null, null, QE, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: EE => "homogeneousRotationInUVTransform" in EE,
            get: EE => EE.homogeneousRotationInUVTransform,
            set: (EE, mE) => {
              EE.homogeneousRotationInUVTransform = mE
            }
          },
          metadata: pE
        }, mm, Xm), pE && Object.defineProperty(EE, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pE
        })
      })(), EE.SerializeBuffers = !0, EE.ForceSerializeBuffers = !1, EE.OnTextureLoadErrorObservable = new pE.c, EE._SerializeInternalTextureUniqueId = !1, EE._CubeTextureParser = (EE, mE, XE) => {
        throw (0, qE.n)("CubeTexture")
      }, EE._CreateMirror = (EE, mE, XE, uE) => {
        throw (0, qE.n)("MirrorTexture")
      }, EE._CreateRenderTargetTexture = (EE, mE, XE, uE, OE) => {
        throw (0, qE.n)("RenderTargetTexture")
      }, EE.NEAREST_SAMPLINGMODE = 1, EE.NEAREST_NEAREST_MIPLINEAR = 8, EE.BILINEAR_SAMPLINGMODE = 2, EE.LINEAR_LINEAR_MIPNEAREST = 11, EE.TRILINEAR_SAMPLINGMODE = 3, EE.LINEAR_LINEAR_MIPLINEAR = 3, EE.NEAREST_NEAREST_MIPNEAREST = 4, EE.NEAREST_LINEAR_MIPNEAREST = 5, EE.NEAREST_LINEAR_MIPLINEAR = 6, EE.NEAREST_LINEAR = 7, EE.NEAREST_NEAREST = 1, EE.LINEAR_NEAREST_MIPNEAREST = 9, EE.LINEAR_NEAREST_MIPLINEAR = 10, EE.LINEAR_LINEAR = 2, EE.LINEAR_NEAREST = 12, EE.EXPLICIT_MODE = 0, EE.SPHERICAL_MODE = 1, EE.PLANAR_MODE = 2, EE.CUBIC_MODE = 3, EE.PROJECTION_MODE = 4, EE.SKYBOX_MODE = 5, EE.INVCUBIC_MODE = 6, EE.EQUIRECTANGULAR_MODE = 7, EE.FIXED_EQUIRECTANGULAR_MODE = 8, EE.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, EE.CLAMP_ADDRESSMODE = 0, EE.WRAP_ADDRESSMODE = 1, EE.MIRROR_ADDRESSMODE = 2, EE.UseSerializedUrlIfAny = !1, EE
    })()
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);