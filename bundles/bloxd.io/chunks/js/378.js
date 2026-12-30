export const id = 378;
export const ids = [378];
export const modules = {
  55738: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => uK
    });
    var pK = iK(43941),
      aK = iK(43947),
      AK = iK(43753),
      XK = iK(43891),
      VK = iK(43933),
      rK = iK(43928),
      QK = iK(43799),
      WK = iK(43811),
      UK = iK(44042),
      vK = iK(44129),
      sK = iK(43991);

    function jK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pK = wK.width,
        aK = wK.height;
      if (KK instanceof Float32Array) {
        let wK = KK.byteLength / KK.BYTES_PER_ELEMENT;
        const iK = new Uint8Array(wK);
        for (; --wK >= 0;) {
          let pK = KK[wK];
          pK < 0 ? pK = 0 : pK > 1 && (pK = 1), iK[wK] = 255 * pK
        }
        KK = iK
      }
      const AK = document.createElement("canvas");
      AK.width = pK, AK.height = aK;
      const XK = AK.getContext("2d");
      if (!XK) return null;
      const VK = XK.createImageData(pK, aK);
      if (VK.data.set(KK), XK.putImageData(VK, 0, 0), iK) {
        const KK = document.createElement("canvas");
        KK.width = pK, KK.height = aK;
        const wK = KK.getContext("2d");
        return wK ? (wK.translate(0, aK), wK.scale(1, -1), wK.drawImage(AK, 0, 0), KK.toDataURL("image/png")) : null
      }
      return AK.toDataURL("image/png")
    }

    function tK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pK = KK.getInternalTexture();
      if (!pK) return null;
      const aK = KK._readPixelsSync(wK, iK);
      return aK ? jK(aK, KK.getSize(), pK.invertY) : null
    }
    async function RK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pK = KK.getInternalTexture();
      if (!pK) return null;
      const aK = await KK.readPixels(wK, iK);
      return aK ? jK(aK, KK.getSize(), pK.invertY) : null
    }
    var cK = iK(44277),
      PK = iK(43963);
    let uK = (() => {
      var KK;
      let wK, iK, jK, uK, YK, qK, gK, IK, LK, HK, hK, NK, bK, CK = VK.c,
        DK = [],
        JK = [],
        MK = [],
        OK = [],
        dK = [],
        fK = [],
        eK = [],
        oK = [],
        FK = [],
        ZK = [],
        xK = [],
        yK = [],
        zK = [],
        SK = [],
        mK = [],
        TK = [],
        GK = [],
        EK = [],
        kK = [],
        lK = [],
        nK = [],
        BK = [],
        Kw = [],
        ww = [],
        iw = [];
      return KK = class extends CK {
        static _CreateVideoTexture(wK, iK, pK) {
          arguments.length > 5 && void 0 !== arguments[5] || KK.TRILINEAR_SAMPLINGMODE;
          throw (0, QK.l)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(KK) {
          this._isBlocking = KK
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(wK, iK, aK, XK) {
          let VK, rK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KK.TRILINEAR_SAMPLINGMODE,
            QK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            UK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            vK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            sK = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            jK = arguments.length > 9 ? arguments[9] : void 0,
            tK = arguments.length > 10 ? arguments[10] : void 0,
            RK = arguments.length > 11 ? arguments[11] : void 0,
            PK = arguments.length > 12 ? arguments[12] : void 0,
            uK = arguments.length > 13 ? arguments[13] : void 0;
          super(iK), this.url = ((0, pK.g)(this, DK), (0, pK.g)(this, JK, null)), this.uOffset = ((0, pK.g)(this, MK), (0, pK.g)(this, OK, 0)), this.vOffset = ((0, pK.g)(this, dK), (0, pK.g)(this, fK, 0)), this.uScale = ((0, pK.g)(this, eK), (0, pK.g)(this, oK, 1)), this.vScale = ((0, pK.g)(this, FK), (0, pK.g)(this, ZK, 1)), this.uAng = ((0, pK.g)(this, xK), (0, pK.g)(this, yK, 0)), this.vAng = ((0, pK.g)(this, zK), (0, pK.g)(this, SK, 0)), this.wAng = ((0, pK.g)(this, mK), (0, pK.g)(this, TK, 0)), this.uRotationCenter = ((0, pK.g)(this, GK), (0, pK.g)(this, EK, .5)), this.vRotationCenter = ((0, pK.g)(this, kK), (0, pK.g)(this, lK, .5)), this.wRotationCenter = ((0, pK.g)(this, nK), (0, pK.g)(this, BK, .5)), this.homogeneousRotationInUVTransform = ((0, pK.g)(this, Kw), (0, pK.g)(this, ww, !1)), this.inspectableCustomProperties = ((0, pK.g)(this, iw), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new AK.c, this._isBlocking = !0, this.name = wK || "", this.url = wK;
          let YK = !1,
            qK = null,
            gK = !0;
          "object" === typeof aK && null !== aK ? (VK = aK.noMipmap ?? !1, XK = aK.invertY ?? !cK.e, rK = aK.samplingMode ?? KK.TRILINEAR_SAMPLINGMODE, QK = aK.onLoad ?? null, UK = aK.onError ?? null, vK = aK.buffer ?? null, sK = aK.deleteBuffer ?? !1, jK = aK.format, tK = aK.mimeType, RK = aK.loaderOptions, PK = aK.creationFlags, YK = aK.useSRGBBuffer ?? !1, qK = aK.internalTexture ?? null, gK = aK.gammaSpace ?? gK, uK = aK.forcedExtension ?? uK) : VK = !!aK, this._gammaSpace = gK, this._noMipmap = VK, this._invertY = void 0 === XK ? !cK.e : XK, this._initialSamplingMode = rK, this._buffer = vK, this._deleteBuffer = sK, this._mimeType = tK, this._loaderOptions = RK, this._creationFlags = PK, this._useSRGBBuffer = YK, this._forcedExtension = uK, void 0 !== jK && (this._format = jK);
          const IK = this.wiK(),
            LK = this._getEngine();
          if (!LK) return;
          LK.onBeforeTextureInitObservable.notifyObservers(this);
          const HK = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), QK && QK(), !this.isBlocking && IK && IK.resetCachedMaterial()
            },
            hK = (wK, iK) => {
              this._loadingError = !0, this._errorObject = {
                message: wK,
                exception: iK
              }, UK && UK(wK, iK), KK.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !qK) return this._delayedOnLoad = HK, void(this._delayedOnError = hK);
          if (this._texture = qK ?? this._getFromCache(this.url, VK, rK, this._invertY, YK, this.isCube), this._texture)
            if (this._texture.isReady) WK.c.SetImmediate((() => HK()));
            else {
              const KK = this._texture.onLoadedObservable.add(HK);
              this._texture.onErrorObservable.add((wK => {
                hK(wK.message, wK.exception), this._texture?.onLoadedObservable.remove(KK)
              }))
            }
          else if (IK && IK.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = HK, this._delayedOnError = hK;
          else {
            try {
              this._texture = LK.createTexture(this.url, VK, this._invertY, IK, rK, HK, hK, this._buffer, void 0, this._format, this._forcedExtension, tK, RK, PK, YK)
            } catch (NK) {
              throw hK("error loading", NK), NK
            }
            sK && (this._buffer = null)
          }
        }
        updateURL(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            iK = arguments.length > 2 ? arguments[2] : void 0,
            pK = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.wiK().markAllMaterialsAsDirty(1, (KK => KK.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = KK), this.url = KK, this._buffer = wK, this._forcedExtension = pK, this.delayLoadState = 4;
          const aK = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            aK ? aK() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), iK && iK()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const KK = this.wiK();
          if (!KK) return;
          let wK = this.url;
          !wK && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (wK = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(wK, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? WK.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = KK.RY().createTexture(wK, this._noMipmap, this._invertY, KK, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(KK, wK, iK, pK) {
          KK *= this._cachedUScale, wK *= this._cachedVScale, KK -= this.uRotationCenter * this._cachedUScale, wK -= this.vRotationCenter * this._cachedVScale, iK -= this.wRotationCenter, XK.o.TransformCoordinatesFromFloatsToRef(KK, wK, iK, this._rowGenerationMatrix, pK), pK.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, pK.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, pK.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * KK === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * KK, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = XK.e.Zero(), this._rowGenerationMatrix = new XK.e, this._t0 = XK.o.Zero(), this._t1 = XK.o.Zero(), this._t2 = XK.o.Zero()), XK.e.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (XK.e.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, XK.l.Matrix[0]), XK.e.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, XK.l.Matrix[1]), XK.e.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, XK.l.Matrix[2]), XK.e.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, XK.l.Matrix[3]), XK.l.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(XK.l.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(XK.l.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(XK.l.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), XK.e.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const wK = this.wiK();
          if (!wK) return this._cachedTextureMatrix;
          const iK = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && iK !== this._cachedIdentity3x2 && wK.markAllMaterialsAsDirty(1, (KK => KK.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const wK = this.wiK();
          if (!wK) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== KK.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === wK.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = XK.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = XK.e.Zero());
          const iK = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case KK.PLANAR_MODE:
              XK.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case KK.PROJECTION_MODE: {
              XK.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const KK = wK.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = KK.updateFlag, KK.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              XK.e.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return iK && wK.markAllMaterialsAsDirty(1, (KK => KK.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const wK = {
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
          return PK.b.Clone((() => new KK(this._texture ? this._texture.url : null, this.wiK(), wK)), this)
        }
        serialize() {
          const wK = this.name;
          KK.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const iK = super.serialize(KK._SerializeInternalTextureUniqueId);
          if (!iK) return null;
          if (KK.SerializeBuffers || KK.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) iK.base64String = this._buffer, iK.name = iK.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const KK = this.mimeType || "image/png";
            iK.base64String = `data:${KK};base64,${(0,sK.i)(this._buffer)}`
          } else(KK.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (iK.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? tK(this) : RK(this));
          return iK.invertY = this._invertY, iK.samplingMode = this.samplingMode, iK._creationFlags = this._creationFlags, iK._useSRGBBuffer = this._useSRGBBuffer, KK._SerializeInternalTextureUniqueId && (iK.internalTextureUniqueId = this._texture?.uniqueId), iK.internalTextureLabel = this._texture?.label, iK.noMipmap = this._noMipmap, this.name = wK, iK
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(wK, iK, pK) {
          if (wK.customType) {
            const KK = UK.e.Instantiate(wK.customType).Parse(wK, iK, pK);
            return wK.samplingMode && KK.updateSamplingMode && KK._samplingMode && KK._samplingMode !== wK.samplingMode && KK.updateSamplingMode(wK.samplingMode), KK
          }
          if (wK.isCube && !wK.isRenderTarget) return KK._CubeTextureParser(wK, iK, pK);
          const aK = void 0 !== wK.internalTextureUniqueId;
          if (!wK.name && !wK.isRenderTarget && !aK) return null;
          let AK;
          if (aK) {
            const KK = iK.RY().getLoadedTexturesCache();
            for (const iK of KK)
              if (iK.uniqueId === wK.internalTextureUniqueId) {
                AK = iK;
                break
              }
          }
          const XK = KK => {
            if (KK && KK._texture && (KK._texture._cachedWrapU = null, KK._texture._cachedWrapV = null, KK._texture._cachedWrapR = null), wK.samplingMode) {
              const iK = wK.samplingMode;
              KK && KK.samplingMode !== iK && KK.updateSamplingMode(iK)
            }
            if (KK && wK.animations)
              for (let iK = 0; iK < wK.animations.length; iK++) {
                const pK = wK.animations[iK],
                  aK = (0, rK.c)("BABYLON.Animation");
                aK && KK.animations.push(aK.Parse(pK))
              }
            KK && KK._texture && (aK && !AK && KK._texture._setUniqueId(wK.internalTextureUniqueId), KK._texture.label = wK.internalTextureLabel)
          };
          return PK.b.Parse((() => {
            let aK = !0;
            if (wK.noMipmap && (aK = !1), wK.mirrorPlane) {
              const pK = KK._CreateMirror(wK.name, wK.renderTargetSize, iK, aK);
              return pK._waitingRenderList = wK.renderList, pK.mirrorPlane = vK.d.FromArray(wK.mirrorPlane), XK(pK), pK
            }
            if (wK.isRenderTarget && !wK.base64String) {
              let pK = null;
              if (wK.isCube) {
                if (iK.reflectionProbes)
                  for (let KK = 0; KK < iK.reflectionProbes.length; KK++) {
                    const pK = iK.reflectionProbes[KK];
                    if (pK.name === wK.name) return pK.cubeTexture
                  }
              } else pK = KK._CreateRenderTargetTexture(wK.name, wK.renderTargetSize, iK, aK, wK._creationFlags ?? 0), pK._waitingRenderList = wK.renderList;
              return XK(pK), pK
            }
            if (wK.isVideo) {
              const AK = KK._CreateVideoTexture(pK + (wK.url || wK.name), pK + (wK.src || wK.url), iK, aK, wK.invertY, wK.samplingMode, wK.settings || {});
              return XK(AK), AK
            } {
              let VK;
              if ("string" === typeof wK.base64String && wK.base64String && !AK) {
                const pK = {
                    buffer: wK.base64String,
                    noMipmap: !aK,
                    invertY: wK.invertY,
                    samplingMode: wK.samplingMode,
                    useSRGBBuffer: wK._useSRGBBuffer ?? !1,
                    creationFlags: wK._creationFlags ?? 0,
                    onLoad: () => {
                      XK(VK)
                    }
                  },
                  AK = wK.base64String,
                  rK = AK.startsWith("data:") ? AK.substring(5) : AK;
                VK = KK.CreateFromBase64String("", rK, iK, pK), VK.name = wK.name
              } else {
                let rK;
                rK = wK.name && (wK.name.indexOf("://") > 0 || wK.name.startsWith("data:")) ? wK.name : pK + wK.name, wK.url && (wK.url.startsWith("data:") || KK.UseSerializedUrlIfAny) && (rK = wK.url);
                const QK = {
                  noMipmap: !aK,
                  invertY: wK.invertY,
                  samplingMode: wK.samplingMode,
                  useSRGBBuffer: wK._useSRGBBuffer ?? !1,
                  creationFlags: wK._creationFlags ?? 0,
                  onLoad: () => {
                    XK(VK)
                  },
                  internalTexture: AK
                };
                VK = new KK(rK, iK, QK)
              }
              return VK
            }
          }), wK, iK)
        }
        static CreateFromBase64String(wK, iK, pK, aK, AK) {
          let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KK.TRILINEAR_SAMPLINGMODE;
          return new KK("data:" + iK, pK, aK, AK, XK, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, wK, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(wK, iK, pK) {
          let aK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            AK = arguments.length > 4 ? arguments[4] : void 0,
            XK = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            VK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : KK.TRILINEAR_SAMPLINGMODE,
            rK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            QK = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            WK = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            UK = arguments.length > 10 ? arguments[10] : void 0,
            vK = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== wK.substring(0, 5) && (wK = "data:" + wK), new KK(wK, pK, AK, XK, VK, rK, QK, iK, aK, WK, void 0, void 0, UK, vK)
        }
      }, (() => {
        const AK = "function" === typeof Symbol && Symbol.metadata ? Object.create(CK[Symbol.metadata] ?? null) : void 0;
        wK = [(0, aK.F)()], iK = [(0, aK.F)()], jK = [(0, aK.F)()], uK = [(0, aK.F)()], YK = [(0, aK.F)()], qK = [(0, aK.F)()], gK = [(0, aK.F)()], IK = [(0, aK.F)()], LK = [(0, aK.F)()], HK = [(0, aK.F)()], hK = [(0, aK.F)()], NK = [(0, aK.F)()], bK = [(0, aK.F)()], (0, pK.e)(KK, null, bK, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: KK => "isBlocking" in KK,
            get: KK => KK.isBlocking
          },
          metadata: AK
        }, null, DK), (0, pK.e)(null, null, wK, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: KK => "url" in KK,
            get: KK => KK.url,
            set: (KK, wK) => {
              KK.url = wK
            }
          },
          metadata: AK
        }, JK, MK), (0, pK.e)(null, null, iK, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: KK => "uOffset" in KK,
            get: KK => KK.uOffset,
            set: (KK, wK) => {
              KK.uOffset = wK
            }
          },
          metadata: AK
        }, OK, dK), (0, pK.e)(null, null, jK, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: KK => "vOffset" in KK,
            get: KK => KK.vOffset,
            set: (KK, wK) => {
              KK.vOffset = wK
            }
          },
          metadata: AK
        }, fK, eK), (0, pK.e)(null, null, uK, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: KK => "uScale" in KK,
            get: KK => KK.uScale,
            set: (KK, wK) => {
              KK.uScale = wK
            }
          },
          metadata: AK
        }, oK, FK), (0, pK.e)(null, null, YK, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: KK => "vScale" in KK,
            get: KK => KK.vScale,
            set: (KK, wK) => {
              KK.vScale = wK
            }
          },
          metadata: AK
        }, ZK, xK), (0, pK.e)(null, null, qK, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: KK => "uAng" in KK,
            get: KK => KK.uAng,
            set: (KK, wK) => {
              KK.uAng = wK
            }
          },
          metadata: AK
        }, yK, zK), (0, pK.e)(null, null, gK, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: KK => "vAng" in KK,
            get: KK => KK.vAng,
            set: (KK, wK) => {
              KK.vAng = wK
            }
          },
          metadata: AK
        }, SK, mK), (0, pK.e)(null, null, IK, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: KK => "wAng" in KK,
            get: KK => KK.wAng,
            set: (KK, wK) => {
              KK.wAng = wK
            }
          },
          metadata: AK
        }, TK, GK), (0, pK.e)(null, null, LK, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: KK => "uRotationCenter" in KK,
            get: KK => KK.uRotationCenter,
            set: (KK, wK) => {
              KK.uRotationCenter = wK
            }
          },
          metadata: AK
        }, EK, kK), (0, pK.e)(null, null, HK, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: KK => "vRotationCenter" in KK,
            get: KK => KK.vRotationCenter,
            set: (KK, wK) => {
              KK.vRotationCenter = wK
            }
          },
          metadata: AK
        }, lK, nK), (0, pK.e)(null, null, hK, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: KK => "wRotationCenter" in KK,
            get: KK => KK.wRotationCenter,
            set: (KK, wK) => {
              KK.wRotationCenter = wK
            }
          },
          metadata: AK
        }, BK, Kw), (0, pK.e)(null, null, NK, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: KK => "homogeneousRotationInUVTransform" in KK,
            get: KK => KK.homogeneousRotationInUVTransform,
            set: (KK, wK) => {
              KK.homogeneousRotationInUVTransform = wK
            }
          },
          metadata: AK
        }, ww, iw), AK && Object.defineProperty(KK, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AK
        })
      })(), KK.SerializeBuffers = !0, KK.ForceSerializeBuffers = !1, KK.OnTextureLoadErrorObservable = new AK.c, KK._SerializeInternalTextureUniqueId = !1, KK._CubeTextureParser = (KK, wK, iK) => {
        throw (0, QK.l)("CubeTexture")
      }, KK._CreateMirror = (KK, wK, iK, pK) => {
        throw (0, QK.l)("MirrorTexture")
      }, KK._CreateRenderTargetTexture = (KK, wK, iK, pK, aK) => {
        throw (0, QK.l)("RenderTargetTexture")
      }, KK.NEAREST_SAMPLINGMODE = 1, KK.NEAREST_NEAREST_MIPLINEAR = 8, KK.BILINEAR_SAMPLINGMODE = 2, KK.LINEAR_LINEAR_MIPNEAREST = 11, KK.TRILINEAR_SAMPLINGMODE = 3, KK.LINEAR_LINEAR_MIPLINEAR = 3, KK.NEAREST_NEAREST_MIPNEAREST = 4, KK.NEAREST_LINEAR_MIPNEAREST = 5, KK.NEAREST_LINEAR_MIPLINEAR = 6, KK.NEAREST_LINEAR = 7, KK.NEAREST_NEAREST = 1, KK.LINEAR_NEAREST_MIPNEAREST = 9, KK.LINEAR_NEAREST_MIPLINEAR = 10, KK.LINEAR_LINEAR = 2, KK.LINEAR_NEAREST = 12, KK.EXPLICIT_MODE = 0, KK.SPHERICAL_MODE = 1, KK.PLANAR_MODE = 2, KK.CUBIC_MODE = 3, KK.PROJECTION_MODE = 4, KK.SKYBOX_MODE = 5, KK.INVCUBIC_MODE = 6, KK.EQUIRECTANGULAR_MODE = 7, KK.FIXED_EQUIRECTANGULAR_MODE = 8, KK.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, KK.CLAMP_ADDRESSMODE = 0, KK.WRAP_ADDRESSMODE = 1, KK.MIRROR_ADDRESSMODE = 2, KK.UseSerializedUrlIfAny = !1, KK
    })()
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);