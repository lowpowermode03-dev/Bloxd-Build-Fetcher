export const id = 382;
export const ids = [382];
export const modules = {
  56211: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => rU
    });
    var EU = aU(44491),
      cU = aU(44496),
      XU = aU(44295),
      dU = aU(44459),
      HU = aU(44488),
      sU = aU(44486),
      hU = aU(44350),
      DU = aU(44362),
      vU = aU(44581),
      AU = aU(44660),
      nU = aU(44544);

    function MU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = pU.width,
        cU = pU.height;
      if (UU instanceof Float32Array) {
        let pU = UU.byteLength / UU.BYTES_PER_ELEMENT;
        const aU = new Uint8Array(pU);
        for (; --pU >= 0;) {
          let EU = UU[pU];
          EU < 0 ? EU = 0 : EU > 1 && (EU = 1), aU[pU] = 255 * EU
        }
        UU = aU
      }
      const XU = document.createElement("canvas");
      XU.width = EU, XU.height = cU;
      const dU = XU.getContext("2d");
      if (!dU) return null;
      const HU = dU.createImageData(EU, cU);
      if (HU.data.set(UU), dU.putImageData(HU, 0, 0), aU) {
        const UU = document.createElement("canvas");
        UU.width = EU, UU.height = cU;
        const pU = UU.getContext("2d");
        return pU ? (pU.translate(0, cU), pU.scale(1, -1), pU.drawImage(XU, 0, 0), UU.toDataURL("image/png")) : null
      }
      return XU.toDataURL("image/png")
    }

    function KU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const EU = UU.getInternalTexture();
      if (!EU) return null;
      const cU = UU._readPixelsSync(pU, aU);
      return cU ? MU(cU, UU.getSize(), EU.invertY) : null
    }
    async function VU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const EU = UU.getInternalTexture();
      if (!EU) return null;
      const cU = await UU.readPixels(pU, aU);
      return cU ? MU(cU, UU.getSize(), EU.invertY) : null
    }
    var bU = aU(44797),
      CU = aU(44509);
    let rU = (() => {
      var UU;
      let pU, aU, MU, rU, TU, fU, WU, qU, lU, RU, FU, PU, IU, ZU = HU.b,
        xU = [],
        zU = [],
        BU = [],
        uU = [],
        YU = [],
        NU = [],
        LU = [],
        GU = [],
        SU = [],
        iU = [],
        jU = [],
        eU = [],
        QU = [],
        tU = [],
        JU = [],
        yU = [],
        kU = [],
        oU = [],
        gU = [],
        mU = [],
        wU = [],
        OU = [],
        Up = [],
        pp = [],
        ap = [];
      return UU = class extends ZU {
        static _CreateVideoTexture(pU, aU, EU) {
          arguments.length > 5 && void 0 !== arguments[5] || UU.TRILINEAR_SAMPLINGMODE;
          throw (0, hU.g)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(UU) {
          this._isBlocking = UU
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(pU, aU, cU, dU) {
          let HU, sU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.TRILINEAR_SAMPLINGMODE,
            hU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            vU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            AU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            nU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            MU = arguments.length > 9 ? arguments[9] : void 0,
            KU = arguments.length > 10 ? arguments[10] : void 0,
            VU = arguments.length > 11 ? arguments[11] : void 0,
            CU = arguments.length > 12 ? arguments[12] : void 0,
            rU = arguments.length > 13 ? arguments[13] : void 0;
          super(aU), this.url = ((0, EU.j)(this, xU), (0, EU.j)(this, zU, null)), this.uOffset = ((0, EU.j)(this, BU), (0, EU.j)(this, uU, 0)), this.vOffset = ((0, EU.j)(this, YU), (0, EU.j)(this, NU, 0)), this.uScale = ((0, EU.j)(this, LU), (0, EU.j)(this, GU, 1)), this.vScale = ((0, EU.j)(this, SU), (0, EU.j)(this, iU, 1)), this.uAng = ((0, EU.j)(this, jU), (0, EU.j)(this, eU, 0)), this.vAng = ((0, EU.j)(this, QU), (0, EU.j)(this, tU, 0)), this.wAng = ((0, EU.j)(this, JU), (0, EU.j)(this, yU, 0)), this.uRotationCenter = ((0, EU.j)(this, kU), (0, EU.j)(this, oU, .5)), this.vRotationCenter = ((0, EU.j)(this, gU), (0, EU.j)(this, mU, .5)), this.wRotationCenter = ((0, EU.j)(this, wU), (0, EU.j)(this, OU, .5)), this.homogeneousRotationInUVTransform = ((0, EU.j)(this, Up), (0, EU.j)(this, pp, !1)), this.inspectableCustomProperties = ((0, EU.j)(this, ap), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new XU.d, this._isBlocking = !0, this.name = pU || "", this.url = pU;
          let TU = !1,
            fU = null,
            WU = !0;
          "object" === typeof cU && null !== cU ? (HU = cU.noMipmap ?? !1, dU = cU.invertY ?? !bU.c, sU = cU.samplingMode ?? UU.TRILINEAR_SAMPLINGMODE, hU = cU.onLoad ?? null, vU = cU.onError ?? null, AU = cU.buffer ?? null, nU = cU.deleteBuffer ?? !1, MU = cU.format, KU = cU.mimeType, VU = cU.loaderOptions, CU = cU.creationFlags, TU = cU.useSRGBBuffer ?? !1, fU = cU.internalTexture ?? null, WU = cU.gammaSpace ?? WU, rU = cU.forcedExtension ?? rU) : HU = !!cU, this._gammaSpace = WU, this._noMipmap = HU, this._invertY = void 0 === dU ? !bU.c : dU, this._initialSamplingMode = sU, this._buffer = AU, this._deleteBuffer = nU, this._mimeType = KU, this._loaderOptions = VU, this._creationFlags = CU, this._useSRGBBuffer = TU, this._forcedExtension = rU, void 0 !== MU && (this._format = MU);
          const qU = this.CpU(),
            lU = this._getEngine();
          if (!lU) return;
          lU.onBeforeTextureInitObservable.notifyObservers(this);
          const RU = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), hU && hU(), !this.isBlocking && qU && qU.resetCachedMaterial()
            },
            FU = (pU, aU) => {
              this._loadingError = !0, this._errorObject = {
                message: pU,
                exception: aU
              }, vU && vU(pU, aU), UU.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !fU) return this._delayedOnLoad = RU, void(this._delayedOnError = FU);
          if (this._texture = fU ?? this._getFromCache(this.url, HU, sU, this._invertY, TU, this.isCube), this._texture)
            if (this._texture.isReady) DU.c.SetImmediate((() => RU()));
            else {
              const UU = this._texture.onLoadedObservable.add(RU);
              this._texture.onErrorObservable.add((pU => {
                FU(pU.message, pU.exception), this._texture?.onLoadedObservable.remove(UU)
              }))
            }
          else if (qU && qU.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = RU, this._delayedOnError = FU;
          else {
            try {
              this._texture = lU.createTexture(this.url, HU, this._invertY, qU, sU, RU, FU, this._buffer, void 0, this._format, this._forcedExtension, KU, VU, CU, TU)
            } catch (PU) {
              throw FU("error loading", PU), PU
            }
            nU && (this._buffer = null)
          }
        }
        updateURL(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            aU = arguments.length > 2 ? arguments[2] : void 0,
            EU = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.CpU().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = pU, this._forcedExtension = EU, this.delayLoadState = 4;
          const cU = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            cU ? cU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), aU && aU()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const UU = this.CpU();
          if (!UU) return;
          let pU = this.url;
          !pU && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (pU = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(pU, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? DU.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = UU.KV().createTexture(pU, this._noMipmap, this._invertY, UU, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(UU, pU, aU, EU) {
          UU *= this._cachedUScale, pU *= this._cachedVScale, UU -= this.uRotationCenter * this._cachedUScale, pU -= this.vRotationCenter * this._cachedVScale, aU -= this.wRotationCenter, dU.t.TransformCoordinatesFromFloatsToRef(UU, pU, aU, this._rowGenerationMatrix, EU), EU.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, EU.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, EU.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * UU === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * UU, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = dU.e.Zero(), this._rowGenerationMatrix = new dU.e, this._t0 = dU.t.Zero(), this._t1 = dU.t.Zero(), this._t2 = dU.t.Zero()), dU.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (dU.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, dU.m.Matrix[0]), dU.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, dU.m.Matrix[1]), dU.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, dU.m.Matrix[2]), dU.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, dU.m.Matrix[3]), dU.m.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(dU.m.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(dU.m.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(dU.m.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), dU.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const pU = this.CpU();
          if (!pU) return this._cachedTextureMatrix;
          const aU = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && aU !== this._cachedIdentity3x2 && pU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const pU = this.CpU();
          if (!pU) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== UU.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === pU.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = dU.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = dU.e.Zero());
          const aU = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case UU.PLANAR_MODE:
              dU.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case UU.PROJECTION_MODE: {
              dU.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const UU = pU.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = UU.updateFlag, UU.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              dU.e.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return aU && pU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const pU = {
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
          return CU.c.Clone((() => new UU(this._texture ? this._texture.url : null, this.CpU(), pU)), this)
        }
        serialize() {
          const pU = this.name;
          UU.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const aU = super.serialize(UU._SerializeInternalTextureUniqueId);
          if (!aU) return null;
          if (UU.SerializeBuffers || UU.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) aU.base64String = this._buffer, aU.name = aU.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const UU = this.mimeType || "image/png";
            aU.base64String = `data:${UU};base64,${(0,nU.i)(this._buffer)}`
          } else(UU.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (aU.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? KU(this) : VU(this));
          return aU.invertY = this._invertY, aU.samplingMode = this.samplingMode, aU._creationFlags = this._creationFlags, aU._useSRGBBuffer = this._useSRGBBuffer, UU._SerializeInternalTextureUniqueId && (aU.internalTextureUniqueId = this._texture?.uniqueId), aU.internalTextureLabel = this._texture?.label, aU.noMipmap = this._noMipmap, this.name = pU, aU
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(pU, aU, EU) {
          if (pU.customType) {
            const UU = vU.e.Instantiate(pU.customType).Parse(pU, aU, EU);
            return pU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== pU.samplingMode && UU.updateSamplingMode(pU.samplingMode), UU
          }
          if (pU.isCube && !pU.isRenderTarget) return UU._CubeTextureParser(pU, aU, EU);
          const cU = void 0 !== pU.internalTextureUniqueId;
          if (!pU.name && !pU.isRenderTarget && !cU) return null;
          let XU;
          if (cU) {
            const UU = aU.KV().getLoadedTexturesCache();
            for (const aU of UU)
              if (aU.uniqueId === pU.internalTextureUniqueId) {
                XU = aU;
                break
              }
          }
          const dU = UU => {
            if (UU && UU._texture && (UU._texture._cachedWrapU = null, UU._texture._cachedWrapV = null, UU._texture._cachedWrapR = null), pU.samplingMode) {
              const aU = pU.samplingMode;
              UU && UU.samplingMode !== aU && UU.updateSamplingMode(aU)
            }
            if (UU && pU.animations)
              for (let aU = 0; aU < pU.animations.length; aU++) {
                const EU = pU.animations[aU],
                  cU = (0, sU.c)("BABYLON.Animation");
                cU && UU.animations.push(cU.Parse(EU))
              }
            UU && UU._texture && (cU && !XU && UU._texture._setUniqueId(pU.internalTextureUniqueId), UU._texture.label = pU.internalTextureLabel)
          };
          return CU.c.Parse((() => {
            let cU = !0;
            if (pU.noMipmap && (cU = !1), pU.mirrorPlane) {
              const EU = UU._CreateMirror(pU.name, pU.renderTargetSize, aU, cU);
              return EU._waitingRenderList = pU.renderList, EU.mirrorPlane = AU.b.FromArray(pU.mirrorPlane), dU(EU), EU
            }
            if (pU.isRenderTarget && !pU.base64String) {
              let EU = null;
              if (pU.isCube) {
                if (aU.reflectionProbes)
                  for (let UU = 0; UU < aU.reflectionProbes.length; UU++) {
                    const EU = aU.reflectionProbes[UU];
                    if (EU.name === pU.name) return EU.cubeTexture
                  }
              } else EU = UU._CreateRenderTargetTexture(pU.name, pU.renderTargetSize, aU, cU, pU._creationFlags ?? 0), EU._waitingRenderList = pU.renderList;
              return dU(EU), EU
            }
            if (pU.isVideo) {
              const XU = UU._CreateVideoTexture(EU + (pU.url || pU.name), EU + (pU.src || pU.url), aU, cU, pU.invertY, pU.samplingMode, pU.settings || {});
              return dU(XU), XU
            } {
              let HU;
              if ("string" === typeof pU.base64String && pU.base64String && !XU) {
                const EU = {
                    buffer: pU.base64String,
                    noMipmap: !cU,
                    invertY: pU.invertY,
                    samplingMode: pU.samplingMode,
                    useSRGBBuffer: pU._useSRGBBuffer ?? !1,
                    creationFlags: pU._creationFlags ?? 0,
                    onLoad: () => {
                      dU(HU)
                    }
                  },
                  XU = pU.base64String,
                  sU = XU.startsWith("data:") ? XU.substring(5) : XU;
                HU = UU.CreateFromBase64String("", sU, aU, EU), HU.name = pU.name
              } else {
                let sU;
                sU = pU.name && (pU.name.indexOf("://") > 0 || pU.name.startsWith("data:")) ? pU.name : EU + pU.name, pU.url && (pU.url.startsWith("data:") || UU.UseSerializedUrlIfAny) && (sU = pU.url);
                const hU = {
                  noMipmap: !cU,
                  invertY: pU.invertY,
                  samplingMode: pU.samplingMode,
                  useSRGBBuffer: pU._useSRGBBuffer ?? !1,
                  creationFlags: pU._creationFlags ?? 0,
                  onLoad: () => {
                    dU(HU)
                  },
                  internalTexture: XU
                };
                HU = new UU(sU, aU, hU)
              }
              return HU
            }
          }), pU, aU)
        }
        static CreateFromBase64String(pU, aU, EU, cU, XU) {
          let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
          return new UU("data:" + aU, EU, cU, XU, dU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, pU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(pU, aU, EU) {
          let cU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            XU = arguments.length > 4 ? arguments[4] : void 0,
            dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
            sU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            hU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            DU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            vU = arguments.length > 10 ? arguments[10] : void 0,
            AU = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== pU.substring(0, 5) && (pU = "data:" + pU), new UU(pU, EU, XU, dU, HU, sU, hU, aU, cU, DU, void 0, void 0, vU, AU)
        }
      }, (() => {
        const XU = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZU[Symbol.metadata] ?? null) : void 0;
        pU = [(0, cU.H)()], aU = [(0, cU.H)()], MU = [(0, cU.H)()], rU = [(0, cU.H)()], TU = [(0, cU.H)()], fU = [(0, cU.H)()], WU = [(0, cU.H)()], qU = [(0, cU.H)()], lU = [(0, cU.H)()], RU = [(0, cU.H)()], FU = [(0, cU.H)()], PU = [(0, cU.H)()], IU = [(0, cU.H)()], (0, EU.h)(UU, null, IU, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: UU => "isBlocking" in UU,
            get: UU => UU.isBlocking
          },
          metadata: XU
        }, null, xU), (0, EU.h)(null, null, pU, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: UU => "url" in UU,
            get: UU => UU.url,
            set: (UU, pU) => {
              UU.url = pU
            }
          },
          metadata: XU
        }, zU, BU), (0, EU.h)(null, null, aU, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "uOffset" in UU,
            get: UU => UU.uOffset,
            set: (UU, pU) => {
              UU.uOffset = pU
            }
          },
          metadata: XU
        }, uU, YU), (0, EU.h)(null, null, MU, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "vOffset" in UU,
            get: UU => UU.vOffset,
            set: (UU, pU) => {
              UU.vOffset = pU
            }
          },
          metadata: XU
        }, NU, LU), (0, EU.h)(null, null, rU, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: UU => "uScale" in UU,
            get: UU => UU.uScale,
            set: (UU, pU) => {
              UU.uScale = pU
            }
          },
          metadata: XU
        }, GU, SU), (0, EU.h)(null, null, TU, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: UU => "vScale" in UU,
            get: UU => UU.vScale,
            set: (UU, pU) => {
              UU.vScale = pU
            }
          },
          metadata: XU
        }, iU, jU), (0, EU.h)(null, null, fU, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: UU => "uAng" in UU,
            get: UU => UU.uAng,
            set: (UU, pU) => {
              UU.uAng = pU
            }
          },
          metadata: XU
        }, eU, QU), (0, EU.h)(null, null, WU, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: UU => "vAng" in UU,
            get: UU => UU.vAng,
            set: (UU, pU) => {
              UU.vAng = pU
            }
          },
          metadata: XU
        }, tU, JU), (0, EU.h)(null, null, qU, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: UU => "wAng" in UU,
            get: UU => UU.wAng,
            set: (UU, pU) => {
              UU.wAng = pU
            }
          },
          metadata: XU
        }, yU, kU), (0, EU.h)(null, null, lU, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: UU => "uRotationCenter" in UU,
            get: UU => UU.uRotationCenter,
            set: (UU, pU) => {
              UU.uRotationCenter = pU
            }
          },
          metadata: XU
        }, oU, gU), (0, EU.h)(null, null, RU, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: UU => "vRotationCenter" in UU,
            get: UU => UU.vRotationCenter,
            set: (UU, pU) => {
              UU.vRotationCenter = pU
            }
          },
          metadata: XU
        }, mU, wU), (0, EU.h)(null, null, FU, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: UU => "wRotationCenter" in UU,
            get: UU => UU.wRotationCenter,
            set: (UU, pU) => {
              UU.wRotationCenter = pU
            }
          },
          metadata: XU
        }, OU, Up), (0, EU.h)(null, null, PU, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: UU => "homogeneousRotationInUVTransform" in UU,
            get: UU => UU.homogeneousRotationInUVTransform,
            set: (UU, pU) => {
              UU.homogeneousRotationInUVTransform = pU
            }
          },
          metadata: XU
        }, pp, ap), XU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XU
        })
      })(), UU.SerializeBuffers = !0, UU.ForceSerializeBuffers = !1, UU.OnTextureLoadErrorObservable = new XU.d, UU._SerializeInternalTextureUniqueId = !1, UU._CubeTextureParser = (UU, pU, aU) => {
        throw (0, hU.g)("CubeTexture")
      }, UU._CreateMirror = (UU, pU, aU, EU) => {
        throw (0, hU.g)("MirrorTexture")
      }, UU._CreateRenderTargetTexture = (UU, pU, aU, EU, cU) => {
        throw (0, hU.g)("RenderTargetTexture")
      }, UU.NEAREST_SAMPLINGMODE = 1, UU.NEAREST_NEAREST_MIPLINEAR = 8, UU.BILINEAR_SAMPLINGMODE = 2, UU.LINEAR_LINEAR_MIPNEAREST = 11, UU.TRILINEAR_SAMPLINGMODE = 3, UU.LINEAR_LINEAR_MIPLINEAR = 3, UU.NEAREST_NEAREST_MIPNEAREST = 4, UU.NEAREST_LINEAR_MIPNEAREST = 5, UU.NEAREST_LINEAR_MIPLINEAR = 6, UU.NEAREST_LINEAR = 7, UU.NEAREST_NEAREST = 1, UU.LINEAR_NEAREST_MIPNEAREST = 9, UU.LINEAR_NEAREST_MIPLINEAR = 10, UU.LINEAR_LINEAR = 2, UU.LINEAR_NEAREST = 12, UU.EXPLICIT_MODE = 0, UU.SPHERICAL_MODE = 1, UU.PLANAR_MODE = 2, UU.CUBIC_MODE = 3, UU.PROJECTION_MODE = 4, UU.SKYBOX_MODE = 5, UU.INVCUBIC_MODE = 6, UU.EQUIRECTANGULAR_MODE = 7, UU.FIXED_EQUIRECTANGULAR_MODE = 8, UU.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, UU.CLAMP_ADDRESSMODE = 0, UU.WRAP_ADDRESSMODE = 1, UU.MIRROR_ADDRESSMODE = 2, UU.UseSerializedUrlIfAny = !1, UU
    })()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);