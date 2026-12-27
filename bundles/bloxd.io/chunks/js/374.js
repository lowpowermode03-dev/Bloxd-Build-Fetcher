export const id = 374;
export const ids = [374];
export const modules = {
  55546: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => oZ
    });
    var aZ = QZ(44015),
      sZ = QZ(44024),
      GZ = QZ(43819),
      pZ = QZ(43968),
      yZ = QZ(44006),
      rZ = QZ(43998),
      NZ = QZ(43862),
      gZ = QZ(43875),
      IZ = QZ(44113),
      CZ = QZ(44186),
      KZ = QZ(44082);

    function vZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aZ = fZ.width,
        sZ = fZ.height;
      if (ZZ instanceof Float32Array) {
        let fZ = ZZ.byteLength / ZZ.BYTES_PER_ELEMENT;
        const QZ = new Uint8Array(fZ);
        for (; --fZ >= 0;) {
          let aZ = ZZ[fZ];
          aZ < 0 ? aZ = 0 : aZ > 1 && (aZ = 1), QZ[fZ] = 255 * aZ
        }
        ZZ = QZ
      }
      const GZ = document.createElement("canvas");
      GZ.width = aZ, GZ.height = sZ;
      const pZ = GZ.getContext("2d");
      if (!pZ) return null;
      const yZ = pZ.createImageData(aZ, sZ);
      if (yZ.data.set(ZZ), pZ.putImageData(yZ, 0, 0), QZ) {
        const ZZ = document.createElement("canvas");
        ZZ.width = aZ, ZZ.height = sZ;
        const fZ = ZZ.getContext("2d");
        return fZ ? (fZ.translate(0, sZ), fZ.scale(1, -1), fZ.drawImage(GZ, 0, 0), ZZ.toDataURL("image/png")) : null
      }
      return GZ.toDataURL("image/png")
    }

    function uZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const aZ = ZZ.getInternalTexture();
      if (!aZ) return null;
      const sZ = ZZ._readPixelsSync(fZ, QZ);
      return sZ ? vZ(sZ, ZZ.getSize(), aZ.invertY) : null
    }
    async function qZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const aZ = ZZ.getInternalTexture();
      if (!aZ) return null;
      const sZ = await ZZ.readPixels(fZ, QZ);
      return sZ ? vZ(sZ, ZZ.getSize(), aZ.invertY) : null
    }
    var zZ = QZ(44346),
      hZ = QZ(44045);
    let oZ = (() => {
      var ZZ;
      let fZ, QZ, vZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ = yZ.d,
        XZ = [],
        dZ = [],
        EZ = [],
        tZ = [],
        iZ = [],
        HZ = [],
        PZ = [],
        UZ = [],
        kZ = [],
        VZ = [],
        DZ = [],
        YZ = [],
        OZ = [],
        FZ = [],
        TZ = [],
        RZ = [],
        mZ = [],
        lZ = [],
        xZ = [],
        wZ = [],
        jZ = [],
        BZ = [],
        Zf = [],
        ff = [],
        Qf = [];
      return ZZ = class extends MZ {
        static _CreateVideoTexture(fZ, QZ, aZ) {
          arguments.length > 5 && void 0 !== arguments[5] || ZZ.TRILINEAR_SAMPLINGMODE;
          throw (0, NZ.i)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(ZZ) {
          this._isBlocking = ZZ
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(fZ, QZ, sZ, pZ) {
          let yZ, rZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.TRILINEAR_SAMPLINGMODE,
            NZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            IZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            CZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            KZ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            vZ = arguments.length > 9 ? arguments[9] : void 0,
            uZ = arguments.length > 10 ? arguments[10] : void 0,
            qZ = arguments.length > 11 ? arguments[11] : void 0,
            hZ = arguments.length > 12 ? arguments[12] : void 0,
            oZ = arguments.length > 13 ? arguments[13] : void 0;
          super(QZ), this.url = ((0, aZ.i)(this, XZ), (0, aZ.i)(this, dZ, null)), this.uOffset = ((0, aZ.i)(this, EZ), (0, aZ.i)(this, tZ, 0)), this.vOffset = ((0, aZ.i)(this, iZ), (0, aZ.i)(this, HZ, 0)), this.uScale = ((0, aZ.i)(this, PZ), (0, aZ.i)(this, UZ, 1)), this.vScale = ((0, aZ.i)(this, kZ), (0, aZ.i)(this, VZ, 1)), this.uAng = ((0, aZ.i)(this, DZ), (0, aZ.i)(this, YZ, 0)), this.vAng = ((0, aZ.i)(this, OZ), (0, aZ.i)(this, FZ, 0)), this.wAng = ((0, aZ.i)(this, TZ), (0, aZ.i)(this, RZ, 0)), this.uRotationCenter = ((0, aZ.i)(this, mZ), (0, aZ.i)(this, lZ, .5)), this.vRotationCenter = ((0, aZ.i)(this, xZ), (0, aZ.i)(this, wZ, .5)), this.wRotationCenter = ((0, aZ.i)(this, jZ), (0, aZ.i)(this, BZ, .5)), this.homogeneousRotationInUVTransform = ((0, aZ.i)(this, Zf), (0, aZ.i)(this, ff, !1)), this.inspectableCustomProperties = ((0, aZ.i)(this, Qf), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new GZ.e, this._isBlocking = !0, this.name = fZ || "", this.url = fZ;
          let nZ = !1,
            JZ = null,
            cZ = !0;
          "object" === typeof sZ && null !== sZ ? (yZ = sZ.noMipmap ?? !1, pZ = sZ.invertY ?? !zZ.c, rZ = sZ.samplingMode ?? ZZ.TRILINEAR_SAMPLINGMODE, NZ = sZ.onLoad ?? null, IZ = sZ.onError ?? null, CZ = sZ.buffer ?? null, KZ = sZ.deleteBuffer ?? !1, vZ = sZ.format, uZ = sZ.mimeType, qZ = sZ.loaderOptions, hZ = sZ.creationFlags, nZ = sZ.useSRGBBuffer ?? !1, JZ = sZ.internalTexture ?? null, cZ = sZ.gammaSpace ?? cZ, oZ = sZ.forcedExtension ?? oZ) : yZ = !!sZ, this._gammaSpace = cZ, this._noMipmap = yZ, this._invertY = void 0 === pZ ? !zZ.c : pZ, this._initialSamplingMode = rZ, this._buffer = CZ, this._deleteBuffer = KZ, this._mimeType = uZ, this._loaderOptions = qZ, this._creationFlags = hZ, this._useSRGBBuffer = nZ, this._forcedExtension = oZ, void 0 !== vZ && (this._format = vZ);
          const bZ = this.WfZ(),
            AZ = this._getEngine();
          if (!AZ) return;
          AZ.onBeforeTextureInitObservable.notifyObservers(this);
          const WZ = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), NZ && NZ(), !this.isBlocking && bZ && bZ.resetCachedMaterial()
            },
            SZ = (fZ, QZ) => {
              this._loadingError = !0, this._errorObject = {
                message: fZ,
                exception: QZ
              }, IZ && IZ(fZ, QZ), ZZ.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !JZ) return this._delayedOnLoad = WZ, void(this._delayedOnError = SZ);
          if (this._texture = JZ ?? this._getFromCache(this.url, yZ, rZ, this._invertY, nZ, this.isCube), this._texture)
            if (this._texture.isReady) gZ.c.SetImmediate((() => WZ()));
            else {
              const ZZ = this._texture.onLoadedObservable.add(WZ);
              this._texture.onErrorObservable.add((fZ => {
                SZ(fZ.message, fZ.exception), this._texture?.onLoadedObservable.remove(ZZ)
              }))
            }
          else if (bZ && bZ.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = WZ, this._delayedOnError = SZ;
          else {
            try {
              this._texture = AZ.createTexture(this.url, yZ, this._invertY, bZ, rZ, WZ, SZ, this._buffer, void 0, this._format, this._forcedExtension, uZ, qZ, hZ, nZ)
            } catch (LZ) {
              throw SZ("error loading", LZ), LZ
            }
            KZ && (this._buffer = null)
          }
        }
        updateURL(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            QZ = arguments.length > 2 ? arguments[2] : void 0,
            aZ = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.WfZ().markAllMaterialsAsDirty(1, (ZZ => ZZ.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ZZ), this.url = ZZ, this._buffer = fZ, this._forcedExtension = aZ, this.delayLoadState = 4;
          const sZ = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            sZ ? sZ() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), QZ && QZ()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const ZZ = this.WfZ();
          if (!ZZ) return;
          let fZ = this.url;
          !fZ && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (fZ = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(fZ, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? gZ.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ZZ.qJ().createTexture(fZ, this._noMipmap, this._invertY, ZZ, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(ZZ, fZ, QZ, aZ) {
          ZZ *= this._cachedUScale, fZ *= this._cachedVScale, ZZ -= this.uRotationCenter * this._cachedUScale, fZ -= this.vRotationCenter * this._cachedVScale, QZ -= this.wRotationCenter, pZ.l.TransformCoordinatesFromFloatsToRef(ZZ, fZ, QZ, this._rowGenerationMatrix, aZ), aZ.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, aZ.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, aZ.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ZZ === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ZZ, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = pZ.c.Zero(), this._rowGenerationMatrix = new pZ.c, this._t0 = pZ.l.Zero(), this._t1 = pZ.l.Zero(), this._t2 = pZ.l.Zero()), pZ.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (pZ.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, pZ.h.Matrix[0]), pZ.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, pZ.h.Matrix[1]), pZ.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, pZ.h.Matrix[2]), pZ.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, pZ.h.Matrix[3]), pZ.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pZ.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pZ.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(pZ.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), pZ.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const fZ = this.WfZ();
          if (!fZ) return this._cachedTextureMatrix;
          const QZ = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && QZ !== this._cachedIdentity3x2 && fZ.markAllMaterialsAsDirty(1, (ZZ => ZZ.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const fZ = this.WfZ();
          if (!fZ) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== ZZ.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === fZ.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = pZ.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = pZ.c.Zero());
          const QZ = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case ZZ.PLANAR_MODE:
              pZ.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case ZZ.PROJECTION_MODE: {
              pZ.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const ZZ = fZ.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = ZZ.updateFlag, ZZ.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              pZ.c.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return QZ && fZ.markAllMaterialsAsDirty(1, (ZZ => ZZ.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const fZ = {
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
          return hZ.b.Clone((() => new ZZ(this._texture ? this._texture.url : null, this.WfZ(), fZ)), this)
        }
        serialize() {
          const fZ = this.name;
          ZZ.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const QZ = super.serialize(ZZ._SerializeInternalTextureUniqueId);
          if (!QZ) return null;
          if (ZZ.SerializeBuffers || ZZ.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) QZ.base64String = this._buffer, QZ.name = QZ.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const ZZ = this.mimeType || "image/png";
            QZ.base64String = `data:${ZZ};base64,${(0,KZ.i)(this._buffer)}`
          } else(ZZ.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (QZ.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? uZ(this) : qZ(this));
          return QZ.invertY = this._invertY, QZ.samplingMode = this.samplingMode, QZ._creationFlags = this._creationFlags, QZ._useSRGBBuffer = this._useSRGBBuffer, ZZ._SerializeInternalTextureUniqueId && (QZ.internalTextureUniqueId = this._texture?.uniqueId), QZ.internalTextureLabel = this._texture?.label, QZ.noMipmap = this._noMipmap, this.name = fZ, QZ
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(fZ, QZ, aZ) {
          if (fZ.customType) {
            const ZZ = IZ.e.Instantiate(fZ.customType).Parse(fZ, QZ, aZ);
            return fZ.samplingMode && ZZ.updateSamplingMode && ZZ._samplingMode && ZZ._samplingMode !== fZ.samplingMode && ZZ.updateSamplingMode(fZ.samplingMode), ZZ
          }
          if (fZ.isCube && !fZ.isRenderTarget) return ZZ._CubeTextureParser(fZ, QZ, aZ);
          const sZ = void 0 !== fZ.internalTextureUniqueId;
          if (!fZ.name && !fZ.isRenderTarget && !sZ) return null;
          let GZ;
          if (sZ) {
            const ZZ = QZ.qJ().getLoadedTexturesCache();
            for (const QZ of ZZ)
              if (QZ.uniqueId === fZ.internalTextureUniqueId) {
                GZ = QZ;
                break
              }
          }
          const pZ = ZZ => {
            if (ZZ && ZZ._texture && (ZZ._texture._cachedWrapU = null, ZZ._texture._cachedWrapV = null, ZZ._texture._cachedWrapR = null), fZ.samplingMode) {
              const QZ = fZ.samplingMode;
              ZZ && ZZ.samplingMode !== QZ && ZZ.updateSamplingMode(QZ)
            }
            if (ZZ && fZ.animations)
              for (let QZ = 0; QZ < fZ.animations.length; QZ++) {
                const aZ = fZ.animations[QZ],
                  sZ = (0, rZ.e)("BABYLON.Animation");
                sZ && ZZ.animations.push(sZ.Parse(aZ))
              }
            ZZ && ZZ._texture && (sZ && !GZ && ZZ._texture._setUniqueId(fZ.internalTextureUniqueId), ZZ._texture.label = fZ.internalTextureLabel)
          };
          return hZ.b.Parse((() => {
            let sZ = !0;
            if (fZ.noMipmap && (sZ = !1), fZ.mirrorPlane) {
              const aZ = ZZ._CreateMirror(fZ.name, fZ.renderTargetSize, QZ, sZ);
              return aZ._waitingRenderList = fZ.renderList, aZ.mirrorPlane = CZ.b.FromArray(fZ.mirrorPlane), pZ(aZ), aZ
            }
            if (fZ.isRenderTarget && !fZ.base64String) {
              let aZ = null;
              if (fZ.isCube) {
                if (QZ.reflectionProbes)
                  for (let ZZ = 0; ZZ < QZ.reflectionProbes.length; ZZ++) {
                    const aZ = QZ.reflectionProbes[ZZ];
                    if (aZ.name === fZ.name) return aZ.cubeTexture
                  }
              } else aZ = ZZ._CreateRenderTargetTexture(fZ.name, fZ.renderTargetSize, QZ, sZ, fZ._creationFlags ?? 0), aZ._waitingRenderList = fZ.renderList;
              return pZ(aZ), aZ
            }
            if (fZ.isVideo) {
              const GZ = ZZ._CreateVideoTexture(aZ + (fZ.url || fZ.name), aZ + (fZ.src || fZ.url), QZ, sZ, fZ.invertY, fZ.samplingMode, fZ.settings || {});
              return pZ(GZ), GZ
            } {
              let yZ;
              if ("string" === typeof fZ.base64String && fZ.base64String && !GZ) {
                const aZ = {
                    buffer: fZ.base64String,
                    noMipmap: !sZ,
                    invertY: fZ.invertY,
                    samplingMode: fZ.samplingMode,
                    useSRGBBuffer: fZ._useSRGBBuffer ?? !1,
                    creationFlags: fZ._creationFlags ?? 0,
                    onLoad: () => {
                      pZ(yZ)
                    }
                  },
                  GZ = fZ.base64String,
                  rZ = GZ.startsWith("data:") ? GZ.substring(5) : GZ;
                yZ = ZZ.CreateFromBase64String("", rZ, QZ, aZ), yZ.name = fZ.name
              } else {
                let rZ;
                rZ = fZ.name && (fZ.name.indexOf("://") > 0 || fZ.name.startsWith("data:")) ? fZ.name : aZ + fZ.name, fZ.url && (fZ.url.startsWith("data:") || ZZ.UseSerializedUrlIfAny) && (rZ = fZ.url);
                const NZ = {
                  noMipmap: !sZ,
                  invertY: fZ.invertY,
                  samplingMode: fZ.samplingMode,
                  useSRGBBuffer: fZ._useSRGBBuffer ?? !1,
                  creationFlags: fZ._creationFlags ?? 0,
                  onLoad: () => {
                    pZ(yZ)
                  },
                  internalTexture: GZ
                };
                yZ = new ZZ(rZ, QZ, NZ)
              }
              return yZ
            }
          }), fZ, QZ)
        }
        static CreateFromBase64String(fZ, QZ, aZ, sZ, GZ) {
          let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ.TRILINEAR_SAMPLINGMODE;
          return new ZZ("data:" + QZ, aZ, sZ, GZ, pZ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, fZ, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(fZ, QZ, aZ) {
          let sZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            GZ = arguments.length > 4 ? arguments[4] : void 0,
            pZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            yZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ZZ.TRILINEAR_SAMPLINGMODE,
            rZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            NZ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            gZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            IZ = arguments.length > 10 ? arguments[10] : void 0,
            CZ = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== fZ.substring(0, 5) && (fZ = "data:" + fZ), new ZZ(fZ, aZ, GZ, pZ, yZ, rZ, NZ, QZ, sZ, gZ, void 0, void 0, IZ, CZ)
        }
      }, (() => {
        const GZ = "function" === typeof Symbol && Symbol.metadata ? Object.create(MZ[Symbol.metadata] ?? null) : void 0;
        fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], oZ = [(0, sZ.B)()], nZ = [(0, sZ.B)()], JZ = [(0, sZ.B)()], cZ = [(0, sZ.B)()], bZ = [(0, sZ.B)()], AZ = [(0, sZ.B)()], WZ = [(0, sZ.B)()], SZ = [(0, sZ.B)()], LZ = [(0, sZ.B)()], eZ = [(0, sZ.B)()], (0, aZ.h)(ZZ, null, eZ, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "isBlocking" in ZZ,
            get: ZZ => ZZ.isBlocking
          },
          metadata: GZ
        }, null, XZ), (0, aZ.h)(null, null, fZ, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "url" in ZZ,
            get: ZZ => ZZ.url,
            set: (ZZ, fZ) => {
              ZZ.url = fZ
            }
          },
          metadata: GZ
        }, dZ, EZ), (0, aZ.h)(null, null, QZ, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "uOffset" in ZZ,
            get: ZZ => ZZ.uOffset,
            set: (ZZ, fZ) => {
              ZZ.uOffset = fZ
            }
          },
          metadata: GZ
        }, tZ, iZ), (0, aZ.h)(null, null, vZ, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "vOffset" in ZZ,
            get: ZZ => ZZ.vOffset,
            set: (ZZ, fZ) => {
              ZZ.vOffset = fZ
            }
          },
          metadata: GZ
        }, HZ, PZ), (0, aZ.h)(null, null, oZ, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "uScale" in ZZ,
            get: ZZ => ZZ.uScale,
            set: (ZZ, fZ) => {
              ZZ.uScale = fZ
            }
          },
          metadata: GZ
        }, UZ, kZ), (0, aZ.h)(null, null, nZ, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "vScale" in ZZ,
            get: ZZ => ZZ.vScale,
            set: (ZZ, fZ) => {
              ZZ.vScale = fZ
            }
          },
          metadata: GZ
        }, VZ, DZ), (0, aZ.h)(null, null, JZ, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "uAng" in ZZ,
            get: ZZ => ZZ.uAng,
            set: (ZZ, fZ) => {
              ZZ.uAng = fZ
            }
          },
          metadata: GZ
        }, YZ, OZ), (0, aZ.h)(null, null, cZ, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "vAng" in ZZ,
            get: ZZ => ZZ.vAng,
            set: (ZZ, fZ) => {
              ZZ.vAng = fZ
            }
          },
          metadata: GZ
        }, FZ, TZ), (0, aZ.h)(null, null, bZ, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "wAng" in ZZ,
            get: ZZ => ZZ.wAng,
            set: (ZZ, fZ) => {
              ZZ.wAng = fZ
            }
          },
          metadata: GZ
        }, RZ, mZ), (0, aZ.h)(null, null, AZ, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "uRotationCenter" in ZZ,
            get: ZZ => ZZ.uRotationCenter,
            set: (ZZ, fZ) => {
              ZZ.uRotationCenter = fZ
            }
          },
          metadata: GZ
        }, lZ, xZ), (0, aZ.h)(null, null, WZ, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "vRotationCenter" in ZZ,
            get: ZZ => ZZ.vRotationCenter,
            set: (ZZ, fZ) => {
              ZZ.vRotationCenter = fZ
            }
          },
          metadata: GZ
        }, wZ, jZ), (0, aZ.h)(null, null, SZ, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "wRotationCenter" in ZZ,
            get: ZZ => ZZ.wRotationCenter,
            set: (ZZ, fZ) => {
              ZZ.wRotationCenter = fZ
            }
          },
          metadata: GZ
        }, BZ, Zf), (0, aZ.h)(null, null, LZ, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "homogeneousRotationInUVTransform" in ZZ,
            get: ZZ => ZZ.homogeneousRotationInUVTransform,
            set: (ZZ, fZ) => {
              ZZ.homogeneousRotationInUVTransform = fZ
            }
          },
          metadata: GZ
        }, ff, Qf), GZ && Object.defineProperty(ZZ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: GZ
        })
      })(), ZZ.SerializeBuffers = !0, ZZ.ForceSerializeBuffers = !1, ZZ.OnTextureLoadErrorObservable = new GZ.e, ZZ._SerializeInternalTextureUniqueId = !1, ZZ._CubeTextureParser = (ZZ, fZ, QZ) => {
        throw (0, NZ.i)("CubeTexture")
      }, ZZ._CreateMirror = (ZZ, fZ, QZ, aZ) => {
        throw (0, NZ.i)("MirrorTexture")
      }, ZZ._CreateRenderTargetTexture = (ZZ, fZ, QZ, aZ, sZ) => {
        throw (0, NZ.i)("RenderTargetTexture")
      }, ZZ.NEAREST_SAMPLINGMODE = 1, ZZ.NEAREST_NEAREST_MIPLINEAR = 8, ZZ.BILINEAR_SAMPLINGMODE = 2, ZZ.LINEAR_LINEAR_MIPNEAREST = 11, ZZ.TRILINEAR_SAMPLINGMODE = 3, ZZ.LINEAR_LINEAR_MIPLINEAR = 3, ZZ.NEAREST_NEAREST_MIPNEAREST = 4, ZZ.NEAREST_LINEAR_MIPNEAREST = 5, ZZ.NEAREST_LINEAR_MIPLINEAR = 6, ZZ.NEAREST_LINEAR = 7, ZZ.NEAREST_NEAREST = 1, ZZ.LINEAR_NEAREST_MIPNEAREST = 9, ZZ.LINEAR_NEAREST_MIPLINEAR = 10, ZZ.LINEAR_LINEAR = 2, ZZ.LINEAR_NEAREST = 12, ZZ.EXPLICIT_MODE = 0, ZZ.SPHERICAL_MODE = 1, ZZ.PLANAR_MODE = 2, ZZ.CUBIC_MODE = 3, ZZ.PROJECTION_MODE = 4, ZZ.SKYBOX_MODE = 5, ZZ.INVCUBIC_MODE = 6, ZZ.EQUIRECTANGULAR_MODE = 7, ZZ.FIXED_EQUIRECTANGULAR_MODE = 8, ZZ.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ZZ.CLAMP_ADDRESSMODE = 0, ZZ.WRAP_ADDRESSMODE = 1, ZZ.MIRROR_ADDRESSMODE = 2, ZZ.UseSerializedUrlIfAny = !1, ZZ
    })()
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);