export const id = 380;
export const ids = [380];
export const modules = {
  55942: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => bD
    });
    var cD = aD(44281),
      mD = aD(44284),
      kD = aD(44077),
      TD = aD(44245),
      vD = aD(44275),
      nD = aD(44271),
      sD = aD(44141),
      ID = aD(44153),
      uD = aD(44361),
      yD = aD(44448),
      SD = aD(44330);

    function CD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const cD = ED.width,
        mD = ED.height;
      if (DD instanceof Float32Array) {
        let ED = DD.byteLength / DD.BYTES_PER_ELEMENT;
        const aD = new Uint8Array(ED);
        for (; --ED >= 0;) {
          let cD = DD[ED];
          cD < 0 ? cD = 0 : cD > 1 && (cD = 1), aD[ED] = 255 * cD
        }
        DD = aD
      }
      const kD = document.createElement("canvas");
      kD.width = cD, kD.height = mD;
      const TD = kD.getContext("2d");
      if (!TD) return null;
      const vD = TD.createImageData(cD, mD);
      if (vD.data.set(DD), TD.putImageData(vD, 0, 0), aD) {
        const DD = document.createElement("canvas");
        DD.width = cD, DD.height = mD;
        const ED = DD.getContext("2d");
        return ED ? (ED.translate(0, mD), ED.scale(1, -1), ED.drawImage(kD, 0, 0), DD.toDataURL("image/png")) : null
      }
      return kD.toDataURL("image/png")
    }

    function FD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const cD = DD.getInternalTexture();
      if (!cD) return null;
      const mD = DD._readPixelsSync(ED, aD);
      return mD ? CD(mD, DD.getSize(), cD.invertY) : null
    }
    async function jD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const cD = DD.getInternalTexture();
      if (!cD) return null;
      const mD = await DD.readPixels(ED, aD);
      return mD ? CD(mD, DD.getSize(), cD.invertY) : null
    }
    var VD = aD(44612),
      eD = aD(44295);
    let bD = (() => {
      var DD;
      let ED, aD, CD, bD, WD, wD, MD, AD, PD, ND, GD, tD, KD, HD = vD.d,
        QD = [],
        rD = [],
        qD = [],
        BD = [],
        JD = [],
        RD = [],
        XD = [],
        oD = [],
        LD = [],
        xD = [],
        iD = [],
        zD = [],
        fD = [],
        lD = [],
        hD = [],
        YD = [],
        UD = [],
        pD = [],
        gD = [],
        ZD = [],
        OD = [],
        dD = [],
        DE = [],
        EE = [],
        aE = [];
      return DD = class extends HD {
        static _CreateVideoTexture(ED, aD, cD) {
          arguments.length > 5 && void 0 !== arguments[5] || DD.TRILINEAR_SAMPLINGMODE;
          throw (0, sD.m)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(DD) {
          this._isBlocking = DD
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(ED, aD, mD, TD) {
          let vD, nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.TRILINEAR_SAMPLINGMODE,
            sD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            yD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            SD = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            CD = arguments.length > 9 ? arguments[9] : void 0,
            FD = arguments.length > 10 ? arguments[10] : void 0,
            jD = arguments.length > 11 ? arguments[11] : void 0,
            eD = arguments.length > 12 ? arguments[12] : void 0,
            bD = arguments.length > 13 ? arguments[13] : void 0;
          super(aD), this.url = ((0, cD.j)(this, QD), (0, cD.j)(this, rD, null)), this.uOffset = ((0, cD.j)(this, qD), (0, cD.j)(this, BD, 0)), this.vOffset = ((0, cD.j)(this, JD), (0, cD.j)(this, RD, 0)), this.uScale = ((0, cD.j)(this, XD), (0, cD.j)(this, oD, 1)), this.vScale = ((0, cD.j)(this, LD), (0, cD.j)(this, xD, 1)), this.uAng = ((0, cD.j)(this, iD), (0, cD.j)(this, zD, 0)), this.vAng = ((0, cD.j)(this, fD), (0, cD.j)(this, lD, 0)), this.wAng = ((0, cD.j)(this, hD), (0, cD.j)(this, YD, 0)), this.uRotationCenter = ((0, cD.j)(this, UD), (0, cD.j)(this, pD, .5)), this.vRotationCenter = ((0, cD.j)(this, gD), (0, cD.j)(this, ZD, .5)), this.wRotationCenter = ((0, cD.j)(this, OD), (0, cD.j)(this, dD, .5)), this.homogeneousRotationInUVTransform = ((0, cD.j)(this, DE), (0, cD.j)(this, EE, !1)), this.inspectableCustomProperties = ((0, cD.j)(this, aE), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new kD.b, this._isBlocking = !0, this.name = ED || "", this.url = ED;
          let WD = !1,
            wD = null,
            MD = !0;
          "object" === typeof mD && null !== mD ? (vD = mD.noMipmap ?? !1, TD = mD.invertY ?? !VD.d, nD = mD.samplingMode ?? DD.TRILINEAR_SAMPLINGMODE, sD = mD.onLoad ?? null, uD = mD.onError ?? null, yD = mD.buffer ?? null, SD = mD.deleteBuffer ?? !1, CD = mD.format, FD = mD.mimeType, jD = mD.loaderOptions, eD = mD.creationFlags, WD = mD.useSRGBBuffer ?? !1, wD = mD.internalTexture ?? null, MD = mD.gammaSpace ?? MD, bD = mD.forcedExtension ?? bD) : vD = !!mD, this._gammaSpace = MD, this._noMipmap = vD, this._invertY = void 0 === TD ? !VD.d : TD, this._initialSamplingMode = nD, this._buffer = yD, this._deleteBuffer = SD, this._mimeType = FD, this._loaderOptions = jD, this._creationFlags = eD, this._useSRGBBuffer = WD, this._forcedExtension = bD, void 0 !== CD && (this._format = CD);
          const AD = this.ZED(),
            PD = this._getEngine();
          if (!PD) return;
          PD.onBeforeTextureInitObservable.notifyObservers(this);
          const ND = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), sD && sD(), !this.isBlocking && AD && AD.resetCachedMaterial()
            },
            GD = (ED, aD) => {
              this._loadingError = !0, this._errorObject = {
                message: ED,
                exception: aD
              }, uD && uD(ED, aD), DD.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !wD) return this._delayedOnLoad = ND, void(this._delayedOnError = GD);
          if (this._texture = wD ?? this._getFromCache(this.url, vD, nD, this._invertY, WD, this.isCube), this._texture)
            if (this._texture.isReady) ID.b.SetImmediate((() => ND()));
            else {
              const DD = this._texture.onLoadedObservable.add(ND);
              this._texture.onErrorObservable.add((ED => {
                GD(ED.message, ED.exception), this._texture?.onLoadedObservable.remove(DD)
              }))
            }
          else if (AD && AD.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ND, this._delayedOnError = GD;
          else {
            try {
              this._texture = PD.createTexture(this.url, vD, this._invertY, AD, nD, ND, GD, this._buffer, void 0, this._format, this._forcedExtension, FD, jD, eD, WD)
            } catch (tD) {
              throw GD("error loading", tD), tD
            }
            SD && (this._buffer = null)
          }
        }
        updateURL(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            aD = arguments.length > 2 ? arguments[2] : void 0,
            cD = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.ZED().markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = DD), this.url = DD, this._buffer = ED, this._forcedExtension = cD, this.delayLoadState = 4;
          const mD = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            mD ? mD() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), aD && aD()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const DD = this.ZED();
          if (!DD) return;
          let ED = this.url;
          !ED && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ED = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ED, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? ID.b.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = DD.bV().createTexture(ED, this._noMipmap, this._invertY, DD, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(DD, ED, aD, cD) {
          DD *= this._cachedUScale, ED *= this._cachedVScale, DD -= this.uRotationCenter * this._cachedUScale, ED -= this.vRotationCenter * this._cachedVScale, aD -= this.wRotationCenter, TD.p.TransformCoordinatesFromFloatsToRef(DD, ED, aD, this._rowGenerationMatrix, cD), cD.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, cD.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, cD.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * DD === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * DD, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = TD.e.Zero(), this._rowGenerationMatrix = new TD.e, this._t0 = TD.p.Zero(), this._t1 = TD.p.Zero(), this._t2 = TD.p.Zero()), TD.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (TD.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, TD.l.Matrix[0]), TD.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, TD.l.Matrix[1]), TD.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, TD.l.Matrix[2]), TD.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, TD.l.Matrix[3]), TD.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(TD.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(TD.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(TD.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), TD.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const ED = this.ZED();
          if (!ED) return this._cachedTextureMatrix;
          const aD = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && aD !== this._cachedIdentity3x2 && ED.markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const ED = this.ZED();
          if (!ED) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== DD.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === ED.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = TD.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = TD.e.Zero());
          const aD = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case DD.PLANAR_MODE:
              TD.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case DD.PROJECTION_MODE: {
              TD.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const DD = ED.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = DD.updateFlag, DD.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              TD.e.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return aD && ED.markAllMaterialsAsDirty(1, (DD => DD.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const ED = {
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
          return eD.c.Clone((() => new DD(this._texture ? this._texture.url : null, this.ZED(), ED)), this)
        }
        serialize() {
          const ED = this.name;
          DD.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const aD = super.serialize(DD._SerializeInternalTextureUniqueId);
          if (!aD) return null;
          if (DD.SerializeBuffers || DD.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) aD.base64String = this._buffer, aD.name = aD.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const DD = this.mimeType || "image/png";
            aD.base64String = `data:${DD};base64,${(0,SD.k)(this._buffer)}`
          } else(DD.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (aD.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? FD(this) : jD(this));
          return aD.invertY = this._invertY, aD.samplingMode = this.samplingMode, aD._creationFlags = this._creationFlags, aD._useSRGBBuffer = this._useSRGBBuffer, DD._SerializeInternalTextureUniqueId && (aD.internalTextureUniqueId = this._texture?.uniqueId), aD.internalTextureLabel = this._texture?.label, aD.noMipmap = this._noMipmap, this.name = ED, aD
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(ED, aD, cD) {
          if (ED.customType) {
            const DD = uD.e.Instantiate(ED.customType).Parse(ED, aD, cD);
            return ED.samplingMode && DD.updateSamplingMode && DD._samplingMode && DD._samplingMode !== ED.samplingMode && DD.updateSamplingMode(ED.samplingMode), DD
          }
          if (ED.isCube && !ED.isRenderTarget) return DD._CubeTextureParser(ED, aD, cD);
          const mD = void 0 !== ED.internalTextureUniqueId;
          if (!ED.name && !ED.isRenderTarget && !mD) return null;
          let kD;
          if (mD) {
            const DD = aD.bV().getLoadedTexturesCache();
            for (const aD of DD)
              if (aD.uniqueId === ED.internalTextureUniqueId) {
                kD = aD;
                break
              }
          }
          const TD = DD => {
            if (DD && DD._texture && (DD._texture._cachedWrapU = null, DD._texture._cachedWrapV = null, DD._texture._cachedWrapR = null), ED.samplingMode) {
              const aD = ED.samplingMode;
              DD && DD.samplingMode !== aD && DD.updateSamplingMode(aD)
            }
            if (DD && ED.animations)
              for (let aD = 0; aD < ED.animations.length; aD++) {
                const cD = ED.animations[aD],
                  mD = (0, nD.e)("BABYLON.Animation");
                mD && DD.animations.push(mD.Parse(cD))
              }
            DD && DD._texture && (mD && !kD && DD._texture._setUniqueId(ED.internalTextureUniqueId), DD._texture.label = ED.internalTextureLabel)
          };
          return eD.c.Parse((() => {
            let mD = !0;
            if (ED.noMipmap && (mD = !1), ED.mirrorPlane) {
              const cD = DD._CreateMirror(ED.name, ED.renderTargetSize, aD, mD);
              return cD._waitingRenderList = ED.renderList, cD.mirrorPlane = yD.e.FromArray(ED.mirrorPlane), TD(cD), cD
            }
            if (ED.isRenderTarget && !ED.base64String) {
              let cD = null;
              if (ED.isCube) {
                if (aD.reflectionProbes)
                  for (let DD = 0; DD < aD.reflectionProbes.length; DD++) {
                    const cD = aD.reflectionProbes[DD];
                    if (cD.name === ED.name) return cD.cubeTexture
                  }
              } else cD = DD._CreateRenderTargetTexture(ED.name, ED.renderTargetSize, aD, mD, ED._creationFlags ?? 0), cD._waitingRenderList = ED.renderList;
              return TD(cD), cD
            }
            if (ED.isVideo) {
              const kD = DD._CreateVideoTexture(cD + (ED.url || ED.name), cD + (ED.src || ED.url), aD, mD, ED.invertY, ED.samplingMode, ED.settings || {});
              return TD(kD), kD
            } {
              let vD;
              if ("string" === typeof ED.base64String && ED.base64String && !kD) {
                const cD = {
                    buffer: ED.base64String,
                    noMipmap: !mD,
                    invertY: ED.invertY,
                    samplingMode: ED.samplingMode,
                    useSRGBBuffer: ED._useSRGBBuffer ?? !1,
                    creationFlags: ED._creationFlags ?? 0,
                    onLoad: () => {
                      TD(vD)
                    }
                  },
                  kD = ED.base64String,
                  nD = kD.startsWith("data:") ? kD.substring(5) : kD;
                vD = DD.CreateFromBase64String("", nD, aD, cD), vD.name = ED.name
              } else {
                let nD;
                nD = ED.name && (ED.name.indexOf("://") > 0 || ED.name.startsWith("data:")) ? ED.name : cD + ED.name, ED.url && (ED.url.startsWith("data:") || DD.UseSerializedUrlIfAny) && (nD = ED.url);
                const sD = {
                  noMipmap: !mD,
                  invertY: ED.invertY,
                  samplingMode: ED.samplingMode,
                  useSRGBBuffer: ED._useSRGBBuffer ?? !1,
                  creationFlags: ED._creationFlags ?? 0,
                  onLoad: () => {
                    TD(vD)
                  },
                  internalTexture: kD
                };
                vD = new DD(nD, aD, sD)
              }
              return vD
            }
          }), ED, aD)
        }
        static CreateFromBase64String(ED, aD, cD, mD, kD) {
          let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD.TRILINEAR_SAMPLINGMODE;
          return new DD("data:" + aD, cD, mD, kD, TD, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ED, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(ED, aD, cD) {
          let mD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            kD = arguments.length > 4 ? arguments[4] : void 0,
            TD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : DD.TRILINEAR_SAMPLINGMODE,
            nD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            sD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            ID = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            uD = arguments.length > 10 ? arguments[10] : void 0,
            yD = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== ED.substring(0, 5) && (ED = "data:" + ED), new DD(ED, cD, kD, TD, vD, nD, sD, aD, mD, ID, void 0, void 0, uD, yD)
        }
      }, (() => {
        const kD = "function" === typeof Symbol && Symbol.metadata ? Object.create(HD[Symbol.metadata] ?? null) : void 0;
        ED = [(0, mD.u)()], aD = [(0, mD.u)()], CD = [(0, mD.u)()], bD = [(0, mD.u)()], WD = [(0, mD.u)()], wD = [(0, mD.u)()], MD = [(0, mD.u)()], AD = [(0, mD.u)()], PD = [(0, mD.u)()], ND = [(0, mD.u)()], GD = [(0, mD.u)()], tD = [(0, mD.u)()], KD = [(0, mD.u)()], (0, cD.g)(DD, null, KD, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: DD => "isBlocking" in DD,
            get: DD => DD.isBlocking
          },
          metadata: kD
        }, null, QD), (0, cD.g)(null, null, ED, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: DD => "url" in DD,
            get: DD => DD.url,
            set: (DD, ED) => {
              DD.url = ED
            }
          },
          metadata: kD
        }, rD, qD), (0, cD.g)(null, null, aD, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: DD => "uOffset" in DD,
            get: DD => DD.uOffset,
            set: (DD, ED) => {
              DD.uOffset = ED
            }
          },
          metadata: kD
        }, BD, JD), (0, cD.g)(null, null, CD, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: DD => "vOffset" in DD,
            get: DD => DD.vOffset,
            set: (DD, ED) => {
              DD.vOffset = ED
            }
          },
          metadata: kD
        }, RD, XD), (0, cD.g)(null, null, bD, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: DD => "uScale" in DD,
            get: DD => DD.uScale,
            set: (DD, ED) => {
              DD.uScale = ED
            }
          },
          metadata: kD
        }, oD, LD), (0, cD.g)(null, null, WD, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: DD => "vScale" in DD,
            get: DD => DD.vScale,
            set: (DD, ED) => {
              DD.vScale = ED
            }
          },
          metadata: kD
        }, xD, iD), (0, cD.g)(null, null, wD, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: DD => "uAng" in DD,
            get: DD => DD.uAng,
            set: (DD, ED) => {
              DD.uAng = ED
            }
          },
          metadata: kD
        }, zD, fD), (0, cD.g)(null, null, MD, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: DD => "vAng" in DD,
            get: DD => DD.vAng,
            set: (DD, ED) => {
              DD.vAng = ED
            }
          },
          metadata: kD
        }, lD, hD), (0, cD.g)(null, null, AD, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: DD => "wAng" in DD,
            get: DD => DD.wAng,
            set: (DD, ED) => {
              DD.wAng = ED
            }
          },
          metadata: kD
        }, YD, UD), (0, cD.g)(null, null, PD, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: DD => "uRotationCenter" in DD,
            get: DD => DD.uRotationCenter,
            set: (DD, ED) => {
              DD.uRotationCenter = ED
            }
          },
          metadata: kD
        }, pD, gD), (0, cD.g)(null, null, ND, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: DD => "vRotationCenter" in DD,
            get: DD => DD.vRotationCenter,
            set: (DD, ED) => {
              DD.vRotationCenter = ED
            }
          },
          metadata: kD
        }, ZD, OD), (0, cD.g)(null, null, GD, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: DD => "wRotationCenter" in DD,
            get: DD => DD.wRotationCenter,
            set: (DD, ED) => {
              DD.wRotationCenter = ED
            }
          },
          metadata: kD
        }, dD, DE), (0, cD.g)(null, null, tD, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: DD => "homogeneousRotationInUVTransform" in DD,
            get: DD => DD.homogeneousRotationInUVTransform,
            set: (DD, ED) => {
              DD.homogeneousRotationInUVTransform = ED
            }
          },
          metadata: kD
        }, EE, aE), kD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: kD
        })
      })(), DD.SerializeBuffers = !0, DD.ForceSerializeBuffers = !1, DD.OnTextureLoadErrorObservable = new kD.b, DD._SerializeInternalTextureUniqueId = !1, DD._CubeTextureParser = (DD, ED, aD) => {
        throw (0, sD.m)("CubeTexture")
      }, DD._CreateMirror = (DD, ED, aD, cD) => {
        throw (0, sD.m)("MirrorTexture")
      }, DD._CreateRenderTargetTexture = (DD, ED, aD, cD, mD) => {
        throw (0, sD.m)("RenderTargetTexture")
      }, DD.NEAREST_SAMPLINGMODE = 1, DD.NEAREST_NEAREST_MIPLINEAR = 8, DD.BILINEAR_SAMPLINGMODE = 2, DD.LINEAR_LINEAR_MIPNEAREST = 11, DD.TRILINEAR_SAMPLINGMODE = 3, DD.LINEAR_LINEAR_MIPLINEAR = 3, DD.NEAREST_NEAREST_MIPNEAREST = 4, DD.NEAREST_LINEAR_MIPNEAREST = 5, DD.NEAREST_LINEAR_MIPLINEAR = 6, DD.NEAREST_LINEAR = 7, DD.NEAREST_NEAREST = 1, DD.LINEAR_NEAREST_MIPNEAREST = 9, DD.LINEAR_NEAREST_MIPLINEAR = 10, DD.LINEAR_LINEAR = 2, DD.LINEAR_NEAREST = 12, DD.EXPLICIT_MODE = 0, DD.SPHERICAL_MODE = 1, DD.PLANAR_MODE = 2, DD.CUBIC_MODE = 3, DD.PROJECTION_MODE = 4, DD.SKYBOX_MODE = 5, DD.INVCUBIC_MODE = 6, DD.EQUIRECTANGULAR_MODE = 7, DD.FIXED_EQUIRECTANGULAR_MODE = 8, DD.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, DD.CLAMP_ADDRESSMODE = 0, DD.WRAP_ADDRESSMODE = 1, DD.MIRROR_ADDRESSMODE = 2, DD.UseSerializedUrlIfAny = !1, DD
    })()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);