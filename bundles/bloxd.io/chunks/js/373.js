export const id = 373;
export const ids = [373];
export const modules = {
  55129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => pI
    });
    var AI = eI(43470),
      XI = eI(43475),
      aI = eI(43281),
      KI = eI(43439),
      SI = eI(43461),
      fI = eI(43455),
      GI = eI(43336),
      uI = eI(43346),
      yI = eI(43549),
      TI = eI(43625),
      HI = eI(43515);

    function vI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const AI = LI.width,
        XI = LI.height;
      if (II instanceof Float32Array) {
        let LI = II.byteLength / II.BYTES_PER_ELEMENT;
        const eI = new Uint8Array(LI);
        for (; --LI >= 0;) {
          let AI = II[LI];
          AI < 0 ? AI = 0 : AI > 1 && (AI = 1), eI[LI] = 255 * AI
        }
        II = eI
      }
      const aI = document.createElement("canvas");
      aI.width = AI, aI.height = XI;
      const KI = aI.getContext("2d");
      if (!KI) return null;
      const SI = KI.createImageData(AI, XI);
      if (SI.data.set(II), KI.putImageData(SI, 0, 0), eI) {
        const II = document.createElement("canvas");
        II.width = AI, II.height = XI;
        const LI = II.getContext("2d");
        return LI ? (LI.translate(0, XI), LI.scale(1, -1), LI.drawImage(aI, 0, 0), II.toDataURL("image/png")) : null
      }
      return aI.toDataURL("image/png")
    }

    function cI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const AI = II.getInternalTexture();
      if (!AI) return null;
      const XI = II._readPixelsSync(LI, eI);
      return XI ? vI(XI, II.getSize(), AI.invertY) : null
    }
    async function JI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const AI = II.getInternalTexture();
      if (!AI) return null;
      const XI = await II.readPixels(LI, eI);
      return XI ? vI(XI, II.getSize(), AI.invertY) : null
    }
    var BI = eI(43762),
      hI = eI(43489);
    let pI = (() => {
      var II;
      let LI, eI, vI, pI, zI, dI, CI, wI, mI, UI, sI, WI, FI, lI = SI.b,
        nI = [],
        DI = [],
        OI = [],
        MI = [],
        NI = [],
        ZI = [],
        jI = [],
        QI = [],
        iI = [],
        VI = [],
        EI = [],
        xI = [],
        YI = [],
        rI = [],
        RI = [],
        qI = [],
        tI = [],
        gI = [],
        PI = [],
        bI = [],
        kI = [],
        oI = [],
        IL = [],
        LL = [],
        eL = [];
      return II = class extends lI {
        static _CreateVideoTexture(LI, eI, AI) {
          arguments.length > 5 && void 0 !== arguments[5] || II.TRILINEAR_SAMPLINGMODE;
          throw (0, GI.j)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(II) {
          this._isBlocking = II
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(LI, eI, XI, KI) {
          let SI, fI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.TRILINEAR_SAMPLINGMODE,
            GI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            yI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            TI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            HI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            vI = arguments.length > 9 ? arguments[9] : void 0,
            cI = arguments.length > 10 ? arguments[10] : void 0,
            JI = arguments.length > 11 ? arguments[11] : void 0,
            hI = arguments.length > 12 ? arguments[12] : void 0,
            pI = arguments.length > 13 ? arguments[13] : void 0;
          super(eI), this.url = ((0, AI.j)(this, nI), (0, AI.j)(this, DI, null)), this.uOffset = ((0, AI.j)(this, OI), (0, AI.j)(this, MI, 0)), this.vOffset = ((0, AI.j)(this, NI), (0, AI.j)(this, ZI, 0)), this.uScale = ((0, AI.j)(this, jI), (0, AI.j)(this, QI, 1)), this.vScale = ((0, AI.j)(this, iI), (0, AI.j)(this, VI, 1)), this.uAng = ((0, AI.j)(this, EI), (0, AI.j)(this, xI, 0)), this.vAng = ((0, AI.j)(this, YI), (0, AI.j)(this, rI, 0)), this.wAng = ((0, AI.j)(this, RI), (0, AI.j)(this, qI, 0)), this.uRotationCenter = ((0, AI.j)(this, tI), (0, AI.j)(this, gI, .5)), this.vRotationCenter = ((0, AI.j)(this, PI), (0, AI.j)(this, bI, .5)), this.wRotationCenter = ((0, AI.j)(this, kI), (0, AI.j)(this, oI, .5)), this.homogeneousRotationInUVTransform = ((0, AI.j)(this, IL), (0, AI.j)(this, LL, !1)), this.inspectableCustomProperties = ((0, AI.j)(this, eL), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new aI.e, this._isBlocking = !0, this.name = LI || "", this.url = LI;
          let zI = !1,
            dI = null,
            CI = !0;
          "object" === typeof XI && null !== XI ? (SI = XI.noMipmap ?? !1, KI = XI.invertY ?? !BI.d, fI = XI.samplingMode ?? II.TRILINEAR_SAMPLINGMODE, GI = XI.onLoad ?? null, yI = XI.onError ?? null, TI = XI.buffer ?? null, HI = XI.deleteBuffer ?? !1, vI = XI.format, cI = XI.mimeType, JI = XI.loaderOptions, hI = XI.creationFlags, zI = XI.useSRGBBuffer ?? !1, dI = XI.internalTexture ?? null, CI = XI.gammaSpace ?? CI, pI = XI.forcedExtension ?? pI) : SI = !!XI, this._gammaSpace = CI, this._noMipmap = SI, this._invertY = void 0 === KI ? !BI.d : KI, this._initialSamplingMode = fI, this._buffer = TI, this._deleteBuffer = HI, this._mimeType = cI, this._loaderOptions = JI, this._creationFlags = hI, this._useSRGBBuffer = zI, this._forcedExtension = pI, void 0 !== vI && (this._format = vI);
          const wI = this.LeI(),
            mI = this._getEngine();
          if (!mI) return;
          mI.onBeforeTextureInitObservable.notifyObservers(this);
          const UI = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), GI && GI(), !this.isBlocking && wI && wI.resetCachedMaterial()
            },
            sI = (LI, eI) => {
              this._loadingError = !0, this._errorObject = {
                message: LI,
                exception: eI
              }, yI && yI(LI, eI), II.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !dI) return this._delayedOnLoad = UI, void(this._delayedOnError = sI);
          if (this._texture = dI ?? this._getFromCache(this.url, SI, fI, this._invertY, zI, this.isCube), this._texture)
            if (this._texture.isReady) uI.d.SetImmediate((() => UI()));
            else {
              const II = this._texture.onLoadedObservable.add(UI);
              this._texture.onErrorObservable.add((LI => {
                sI(LI.message, LI.exception), this._texture?.onLoadedObservable.remove(II)
              }))
            }
          else if (wI && wI.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = UI, this._delayedOnError = sI;
          else {
            try {
              this._texture = mI.createTexture(this.url, SI, this._invertY, wI, fI, UI, sI, this._buffer, void 0, this._format, this._forcedExtension, cI, JI, hI, zI)
            } catch (WI) {
              throw sI("error loading", WI), WI
            }
            HI && (this._buffer = null)
          }
        }
        updateURL(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            eI = arguments.length > 2 ? arguments[2] : void 0,
            AI = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.LeI().markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, this._buffer = LI, this._forcedExtension = AI, this.delayLoadState = 4;
          const XI = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            XI ? XI() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), eI && eI()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const II = this.LeI();
          if (!II) return;
          let LI = this.url;
          !LI && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (LI = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(LI, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? uI.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = II.RJ().createTexture(LI, this._noMipmap, this._invertY, II, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(II, LI, eI, AI) {
          II *= this._cachedUScale, LI *= this._cachedVScale, II -= this.uRotationCenter * this._cachedUScale, LI -= this.vRotationCenter * this._cachedVScale, eI -= this.wRotationCenter, KI.l.TransformCoordinatesFromFloatsToRef(II, LI, eI, this._rowGenerationMatrix, AI), AI.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, AI.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, AI.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * II === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * II, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = KI.b.Zero(), this._rowGenerationMatrix = new KI.b, this._t0 = KI.l.Zero(), this._t1 = KI.l.Zero(), this._t2 = KI.l.Zero()), KI.b.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (KI.b.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, KI.i.Matrix[0]), KI.b.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, KI.i.Matrix[1]), KI.b.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, KI.i.Matrix[2]), KI.b.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, KI.i.Matrix[3]), KI.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(KI.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(KI.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(KI.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.UeI(this._t0), this._t2.UeI(this._t0), KI.b.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const LI = this.LeI();
          if (!LI) return this._cachedTextureMatrix;
          const eI = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && eI !== this._cachedIdentity3x2 && LI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const LI = this.LeI();
          if (!LI) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== II.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === LI.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = KI.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = KI.b.Zero());
          const eI = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case II.PLANAR_MODE:
              KI.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case II.PROJECTION_MODE: {
              KI.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const II = LI.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = II.updateFlag, II.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              KI.b.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return eI && LI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const LI = {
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
          return hI.c.Clone((() => new II(this._texture ? this._texture.url : null, this.LeI(), LI)), this)
        }
        serialize() {
          const LI = this.name;
          II.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const eI = super.serialize(II._SerializeInternalTextureUniqueId);
          if (!eI) return null;
          if (II.SerializeBuffers || II.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) eI.base64String = this._buffer, eI.name = eI.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const II = this.mimeType || "image/png";
            eI.base64String = `data:${II};base64,${(0,HI.j)(this._buffer)}`
          } else(II.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (eI.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? cI(this) : JI(this));
          return eI.invertY = this._invertY, eI.samplingMode = this.samplingMode, eI._creationFlags = this._creationFlags, eI._useSRGBBuffer = this._useSRGBBuffer, II._SerializeInternalTextureUniqueId && (eI.internalTextureUniqueId = this._texture?.uniqueId), eI.internalTextureLabel = this._texture?.label, eI.noMipmap = this._noMipmap, this.name = LI, eI
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(LI, eI, AI) {
          if (LI.customType) {
            const II = yI.d.Instantiate(LI.customType).Parse(LI, eI, AI);
            return LI.samplingMode && II.updateSamplingMode && II._samplingMode && II._samplingMode !== LI.samplingMode && II.updateSamplingMode(LI.samplingMode), II
          }
          if (LI.isCube && !LI.isRenderTarget) return II._CubeTextureParser(LI, eI, AI);
          const XI = void 0 !== LI.internalTextureUniqueId;
          if (!LI.name && !LI.isRenderTarget && !XI) return null;
          let aI;
          if (XI) {
            const II = eI.RJ().getLoadedTexturesCache();
            for (const eI of II)
              if (eI.uniqueId === LI.internalTextureUniqueId) {
                aI = eI;
                break
              }
          }
          const KI = II => {
            if (II && II._texture && (II._texture._cachedWrapU = null, II._texture._cachedWrapV = null, II._texture._cachedWrapR = null), LI.samplingMode) {
              const eI = LI.samplingMode;
              II && II.samplingMode !== eI && II.updateSamplingMode(eI)
            }
            if (II && LI.animations)
              for (let eI = 0; eI < LI.animations.length; eI++) {
                const AI = LI.animations[eI],
                  XI = (0, fI.b)("BABYLON.Animation");
                XI && II.animations.push(XI.Parse(AI))
              }
            II && II._texture && (XI && !aI && II._texture._setUniqueId(LI.internalTextureUniqueId), II._texture.label = LI.internalTextureLabel)
          };
          return hI.c.Parse((() => {
            let XI = !0;
            if (LI.noMipmap && (XI = !1), LI.mirrorPlane) {
              const AI = II._CreateMirror(LI.name, LI.renderTargetSize, eI, XI);
              return AI._waitingRenderList = LI.renderList, AI.mirrorPlane = TI.b.FromArray(LI.mirrorPlane), KI(AI), AI
            }
            if (LI.isRenderTarget && !LI.base64String) {
              let AI = null;
              if (LI.isCube) {
                if (eI.reflectionProbes)
                  for (let II = 0; II < eI.reflectionProbes.length; II++) {
                    const AI = eI.reflectionProbes[II];
                    if (AI.name === LI.name) return AI.cubeTexture
                  }
              } else AI = II._CreateRenderTargetTexture(LI.name, LI.renderTargetSize, eI, XI, LI._creationFlags ?? 0), AI._waitingRenderList = LI.renderList;
              return KI(AI), AI
            }
            if (LI.isVideo) {
              const aI = II._CreateVideoTexture(AI + (LI.url || LI.name), AI + (LI.src || LI.url), eI, XI, LI.invertY, LI.samplingMode, LI.settings || {});
              return KI(aI), aI
            } {
              let SI;
              if ("string" === typeof LI.base64String && LI.base64String && !aI) {
                const AI = {
                    buffer: LI.base64String,
                    noMipmap: !XI,
                    invertY: LI.invertY,
                    samplingMode: LI.samplingMode,
                    useSRGBBuffer: LI._useSRGBBuffer ?? !1,
                    creationFlags: LI._creationFlags ?? 0,
                    onLoad: () => {
                      KI(SI)
                    }
                  },
                  aI = LI.base64String,
                  fI = aI.startsWith("data:") ? aI.substring(5) : aI;
                SI = II.CreateFromBase64String("", fI, eI, AI), SI.name = LI.name
              } else {
                let fI;
                fI = LI.name && (LI.name.indexOf("://") > 0 || LI.name.startsWith("data:")) ? LI.name : AI + LI.name, LI.url && (LI.url.startsWith("data:") || II.UseSerializedUrlIfAny) && (fI = LI.url);
                const GI = {
                  noMipmap: !XI,
                  invertY: LI.invertY,
                  samplingMode: LI.samplingMode,
                  useSRGBBuffer: LI._useSRGBBuffer ?? !1,
                  creationFlags: LI._creationFlags ?? 0,
                  onLoad: () => {
                    KI(SI)
                  },
                  internalTexture: aI
                };
                SI = new II(fI, eI, GI)
              }
              return SI
            }
          }), LI, eI)
        }
        static CreateFromBase64String(LI, eI, AI, XI, aI) {
          let KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.TRILINEAR_SAMPLINGMODE;
          return new II("data:" + eI, AI, XI, aI, KI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, LI, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(LI, eI, AI) {
          let XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aI = arguments.length > 4 ? arguments[4] : void 0,
            KI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            SI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.TRILINEAR_SAMPLINGMODE,
            fI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            GI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            uI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            yI = arguments.length > 10 ? arguments[10] : void 0,
            TI = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== LI.substring(0, 5) && (LI = "data:" + LI), new II(LI, AI, aI, KI, SI, fI, GI, eI, XI, uI, void 0, void 0, yI, TI)
        }
      }, (() => {
        const aI = "function" === typeof Symbol && Symbol.metadata ? Object.create(lI[Symbol.metadata] ?? null) : void 0;
        LI = [(0, XI.x)()], eI = [(0, XI.x)()], vI = [(0, XI.x)()], pI = [(0, XI.x)()], zI = [(0, XI.x)()], dI = [(0, XI.x)()], CI = [(0, XI.x)()], wI = [(0, XI.x)()], mI = [(0, XI.x)()], UI = [(0, XI.x)()], sI = [(0, XI.x)()], WI = [(0, XI.x)()], FI = [(0, XI.x)()], (0, AI.f)(II, null, FI, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: II => "isBlocking" in II,
            get: II => II.isBlocking
          },
          metadata: aI
        }, null, nI), (0, AI.f)(null, null, LI, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: II => "url" in II,
            get: II => II.url,
            set: (II, LI) => {
              II.url = LI
            }
          },
          metadata: aI
        }, DI, OI), (0, AI.f)(null, null, eI, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "uOffset" in II,
            get: II => II.uOffset,
            set: (II, LI) => {
              II.uOffset = LI
            }
          },
          metadata: aI
        }, MI, NI), (0, AI.f)(null, null, vI, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "vOffset" in II,
            get: II => II.vOffset,
            set: (II, LI) => {
              II.vOffset = LI
            }
          },
          metadata: aI
        }, ZI, jI), (0, AI.f)(null, null, pI, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: II => "uScale" in II,
            get: II => II.uScale,
            set: (II, LI) => {
              II.uScale = LI
            }
          },
          metadata: aI
        }, QI, iI), (0, AI.f)(null, null, zI, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: II => "vScale" in II,
            get: II => II.vScale,
            set: (II, LI) => {
              II.vScale = LI
            }
          },
          metadata: aI
        }, VI, EI), (0, AI.f)(null, null, dI, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: II => "uAng" in II,
            get: II => II.uAng,
            set: (II, LI) => {
              II.uAng = LI
            }
          },
          metadata: aI
        }, xI, YI), (0, AI.f)(null, null, CI, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: II => "vAng" in II,
            get: II => II.vAng,
            set: (II, LI) => {
              II.vAng = LI
            }
          },
          metadata: aI
        }, rI, RI), (0, AI.f)(null, null, wI, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: II => "wAng" in II,
            get: II => II.wAng,
            set: (II, LI) => {
              II.wAng = LI
            }
          },
          metadata: aI
        }, qI, tI), (0, AI.f)(null, null, mI, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: II => "uRotationCenter" in II,
            get: II => II.uRotationCenter,
            set: (II, LI) => {
              II.uRotationCenter = LI
            }
          },
          metadata: aI
        }, gI, PI), (0, AI.f)(null, null, UI, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: II => "vRotationCenter" in II,
            get: II => II.vRotationCenter,
            set: (II, LI) => {
              II.vRotationCenter = LI
            }
          },
          metadata: aI
        }, bI, kI), (0, AI.f)(null, null, sI, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: II => "wRotationCenter" in II,
            get: II => II.wRotationCenter,
            set: (II, LI) => {
              II.wRotationCenter = LI
            }
          },
          metadata: aI
        }, oI, IL), (0, AI.f)(null, null, WI, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: II => "homogeneousRotationInUVTransform" in II,
            get: II => II.homogeneousRotationInUVTransform,
            set: (II, LI) => {
              II.homogeneousRotationInUVTransform = LI
            }
          },
          metadata: aI
        }, LL, eL), aI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aI
        })
      })(), II.SerializeBuffers = !0, II.ForceSerializeBuffers = !1, II.OnTextureLoadErrorObservable = new aI.e, II._SerializeInternalTextureUniqueId = !1, II._CubeTextureParser = (II, LI, eI) => {
        throw (0, GI.j)("CubeTexture")
      }, II._CreateMirror = (II, LI, eI, AI) => {
        throw (0, GI.j)("MirrorTexture")
      }, II._CreateRenderTargetTexture = (II, LI, eI, AI, XI) => {
        throw (0, GI.j)("RenderTargetTexture")
      }, II.NEAREST_SAMPLINGMODE = 1, II.NEAREST_NEAREST_MIPLINEAR = 8, II.BILINEAR_SAMPLINGMODE = 2, II.LINEAR_LINEAR_MIPNEAREST = 11, II.TRILINEAR_SAMPLINGMODE = 3, II.LINEAR_LINEAR_MIPLINEAR = 3, II.NEAREST_NEAREST_MIPNEAREST = 4, II.NEAREST_LINEAR_MIPNEAREST = 5, II.NEAREST_LINEAR_MIPLINEAR = 6, II.NEAREST_LINEAR = 7, II.NEAREST_NEAREST = 1, II.LINEAR_NEAREST_MIPNEAREST = 9, II.LINEAR_NEAREST_MIPLINEAR = 10, II.LINEAR_LINEAR = 2, II.LINEAR_NEAREST = 12, II.EXPLICIT_MODE = 0, II.SPHERICAL_MODE = 1, II.PLANAR_MODE = 2, II.CUBIC_MODE = 3, II.PROJECTION_MODE = 4, II.SKYBOX_MODE = 5, II.INVCUBIC_MODE = 6, II.EQUIRECTANGULAR_MODE = 7, II.FIXED_EQUIRECTANGULAR_MODE = 8, II.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, II.CLAMP_ADDRESSMODE = 0, II.WRAP_ADDRESSMODE = 1, II.MIRROR_ADDRESSMODE = 2, II.UseSerializedUrlIfAny = !1, II
    })()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);