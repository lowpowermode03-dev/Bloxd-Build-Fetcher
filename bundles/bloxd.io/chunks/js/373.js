export const id = 373;
export const ids = [373];
export const modules = {
  55e3: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => pk
    });
    var Qk = Gk(43536),
      hk = Gk(43545),
      ck = Gk(43349),
      xk = Gk(43497),
      Hk = Gk(43529),
      Jk = Gk(43524),
      dk = Gk(43401),
      Zk = Gk(43411),
      jk = Gk(43637),
      Mk = Gk(43697),
      nk = Gk(43603);

    function ek(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Qk = mk.width,
        hk = mk.height;
      if (kk instanceof Float32Array) {
        let mk = kk.byteLength / kk.BYTES_PER_ELEMENT;
        const Gk = new Uint8Array(mk);
        for (; --mk >= 0;) {
          let Qk = kk[mk];
          Qk < 0 ? Qk = 0 : Qk > 1 && (Qk = 1), Gk[mk] = 255 * Qk
        }
        kk = Gk
      }
      const ck = document.createElement("canvas");
      ck.width = Qk, ck.height = hk;
      const xk = ck.getContext("2d");
      if (!xk) return null;
      const Hk = xk.createImageData(Qk, hk);
      if (Hk.data.set(kk), xk.putImageData(Hk, 0, 0), Gk) {
        const kk = document.createElement("canvas");
        kk.width = Qk, kk.height = hk;
        const mk = kk.getContext("2d");
        return mk ? (mk.translate(0, hk), mk.scale(1, -1), mk.drawImage(ck, 0, 0), kk.toDataURL("image/png")) : null
      }
      return ck.toDataURL("image/png")
    }

    function Xk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Qk = kk.getInternalTexture();
      if (!Qk) return null;
      const hk = kk._readPixelsSync(mk, Gk);
      return hk ? ek(hk, kk.getSize(), Qk.invertY) : null
    }
    async function Uk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Qk = kk.getInternalTexture();
      if (!Qk) return null;
      const hk = await kk.readPixels(mk, Gk);
      return hk ? ek(hk, kk.getSize(), Qk.invertY) : null
    }
    var gk = Gk(43847),
      lk = Gk(43569);
    let pk = (() => {
      var kk;
      let mk, Gk, ek, pk, qk, Ck, Rk, Pk, Lk, ik, Ik, Tk, vk, Sk = Hk.e,
        uk = [],
        Dk = [],
        ak = [],
        wk = [],
        Ek = [],
        Yk = [],
        Ok = [],
        Kk = [],
        bk = [],
        tk = [],
        Bk = [],
        Nk = [],
        Wk = [],
        Vk = [],
        zk = [],
        Ak = [],
        yk = [],
        Fk = [],
        fk = [],
        rk = [],
        sk = [],
        km = [],
        mm = [],
        Gm = [],
        Qm = [];
      return kk = class extends Sk {
        static _CreateVideoTexture(mk, Gk, Qk) {
          arguments.length > 5 && void 0 !== arguments[5] || kk.TRILINEAR_SAMPLINGMODE;
          throw (0, dk.k)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(kk) {
          this._isBlocking = kk
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(mk, Gk, hk, xk) {
          let Hk, Jk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.TRILINEAR_SAMPLINGMODE,
            dk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            jk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            Mk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            nk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            ek = arguments.length > 9 ? arguments[9] : void 0,
            Xk = arguments.length > 10 ? arguments[10] : void 0,
            Uk = arguments.length > 11 ? arguments[11] : void 0,
            lk = arguments.length > 12 ? arguments[12] : void 0,
            pk = arguments.length > 13 ? arguments[13] : void 0;
          super(Gk), this.url = ((0, Qk.l)(this, uk), (0, Qk.l)(this, Dk, null)), this.uOffset = ((0, Qk.l)(this, ak), (0, Qk.l)(this, wk, 0)), this.vOffset = ((0, Qk.l)(this, Ek), (0, Qk.l)(this, Yk, 0)), this.uScale = ((0, Qk.l)(this, Ok), (0, Qk.l)(this, Kk, 1)), this.vScale = ((0, Qk.l)(this, bk), (0, Qk.l)(this, tk, 1)), this.uAng = ((0, Qk.l)(this, Bk), (0, Qk.l)(this, Nk, 0)), this.vAng = ((0, Qk.l)(this, Wk), (0, Qk.l)(this, Vk, 0)), this.wAng = ((0, Qk.l)(this, zk), (0, Qk.l)(this, Ak, 0)), this.uRotationCenter = ((0, Qk.l)(this, yk), (0, Qk.l)(this, Fk, .5)), this.vRotationCenter = ((0, Qk.l)(this, fk), (0, Qk.l)(this, rk, .5)), this.wRotationCenter = ((0, Qk.l)(this, sk), (0, Qk.l)(this, km, .5)), this.homogeneousRotationInUVTransform = ((0, Qk.l)(this, mm), (0, Qk.l)(this, Gm, !1)), this.inspectableCustomProperties = ((0, Qk.l)(this, Qm), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new ck.b, this._isBlocking = !0, this.name = mk || "", this.url = mk;
          let qk = !1,
            Ck = null,
            Rk = !0;
          "object" === typeof hk && null !== hk ? (Hk = hk.noMipmap ?? !1, xk = hk.invertY ?? !gk.e, Jk = hk.samplingMode ?? kk.TRILINEAR_SAMPLINGMODE, dk = hk.onLoad ?? null, jk = hk.onError ?? null, Mk = hk.buffer ?? null, nk = hk.deleteBuffer ?? !1, ek = hk.format, Xk = hk.mimeType, Uk = hk.loaderOptions, lk = hk.creationFlags, qk = hk.useSRGBBuffer ?? !1, Ck = hk.internalTexture ?? null, Rk = hk.gammaSpace ?? Rk, pk = hk.forcedExtension ?? pk) : Hk = !!hk, this._gammaSpace = Rk, this._noMipmap = Hk, this._invertY = void 0 === xk ? !gk.e : xk, this._initialSamplingMode = Jk, this._buffer = Mk, this._deleteBuffer = nk, this._mimeType = Xk, this._loaderOptions = Uk, this._creationFlags = lk, this._useSRGBBuffer = qk, this._forcedExtension = pk, void 0 !== ek && (this._format = ek);
          const Pk = this.xGk(),
            Lk = this._getEngine();
          if (!Lk) return;
          Lk.onBeforeTextureInitObservable.notifyObservers(this);
          const ik = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), dk && dk(), !this.isBlocking && Pk && Pk.resetCachedMaterial()
            },
            Ik = (mk, Gk) => {
              this._loadingError = !0, this._errorObject = {
                message: mk,
                exception: Gk
              }, jk && jk(mk, Gk), kk.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Ck) return this._delayedOnLoad = ik, void(this._delayedOnError = Ik);
          if (this._texture = Ck ?? this._getFromCache(this.url, Hk, Jk, this._invertY, qk, this.isCube), this._texture)
            if (this._texture.isReady) Zk.c.SetImmediate((() => ik()));
            else {
              const kk = this._texture.onLoadedObservable.add(ik);
              this._texture.onErrorObservable.add((mk => {
                Ik(mk.message, mk.exception), this._texture?.onLoadedObservable.remove(kk)
              }))
            }
          else if (Pk && Pk.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ik, this._delayedOnError = Ik;
          else {
            try {
              this._texture = Lk.createTexture(this.url, Hk, this._invertY, Pk, Jk, ik, Ik, this._buffer, void 0, this._format, this._forcedExtension, Xk, Uk, lk, qk)
            } catch (Tk) {
              throw Ik("error loading", Tk), Tk
            }
            nk && (this._buffer = null)
          }
        }
        updateURL(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Gk = arguments.length > 2 ? arguments[2] : void 0,
            Qk = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.xGk().markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = kk), this.url = kk, this._buffer = mk, this._forcedExtension = Qk, this.delayLoadState = 4;
          const hk = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            hk ? hk() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Gk && Gk()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const kk = this.xGk();
          if (!kk) return;
          let mk = this.url;
          !mk && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (mk = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(mk, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Zk.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = kk.rU().createTexture(mk, this._noMipmap, this._invertY, kk, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(kk, mk, Gk, Qk) {
          kk *= this._cachedUScale, mk *= this._cachedVScale, kk -= this.uRotationCenter * this._cachedUScale, mk -= this.vRotationCenter * this._cachedVScale, Gk -= this.wRotationCenter, xk.m.TransformCoordinatesFromFloatsToRef(kk, mk, Gk, this._rowGenerationMatrix, Qk), Qk.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, Qk.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, Qk.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * kk === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * kk, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = xk.d.Zero(), this._rowGenerationMatrix = new xk.d, this._t0 = xk.m.Zero(), this._t1 = xk.m.Zero(), this._t2 = xk.m.Zero()), xk.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (xk.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, xk.i.Matrix[0]), xk.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, xk.i.Matrix[1]), xk.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, xk.i.Matrix[2]), xk.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, xk.i.Matrix[3]), xk.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xk.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xk.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(xk.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.uGk(this._t0), this._t2.uGk(this._t0), xk.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const mk = this.xGk();
          if (!mk) return this._cachedTextureMatrix;
          const Gk = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Gk !== this._cachedIdentity3x2 && mk.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const mk = this.xGk();
          if (!mk) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== kk.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === mk.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = xk.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = xk.d.Zero());
          const Gk = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case kk.PLANAR_MODE:
              xk.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case kk.PROJECTION_MODE: {
              xk.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const kk = mk.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = kk.updateFlag, kk.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              xk.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Gk && mk.markAllMaterialsAsDirty(1, (kk => kk.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const mk = {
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
          return lk.c.Clone((() => new kk(this._texture ? this._texture.url : null, this.xGk(), mk)), this)
        }
        serialize() {
          const mk = this.name;
          kk.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Gk = super.serialize(kk._SerializeInternalTextureUniqueId);
          if (!Gk) return null;
          if (kk.SerializeBuffers || kk.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Gk.base64String = this._buffer, Gk.name = Gk.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const kk = this.mimeType || "image/png";
            Gk.base64String = `data:${kk};base64,${(0,nk.g)(this._buffer)}`
          } else(kk.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Gk.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Xk(this) : Uk(this));
          return Gk.invertY = this._invertY, Gk.samplingMode = this.samplingMode, Gk._creationFlags = this._creationFlags, Gk._useSRGBBuffer = this._useSRGBBuffer, kk._SerializeInternalTextureUniqueId && (Gk.internalTextureUniqueId = this._texture?.uniqueId), Gk.internalTextureLabel = this._texture?.label, Gk.noMipmap = this._noMipmap, this.name = mk, Gk
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(mk, Gk, Qk) {
          if (mk.customType) {
            const kk = jk.c.Instantiate(mk.customType).Parse(mk, Gk, Qk);
            return mk.samplingMode && kk.updateSamplingMode && kk._samplingMode && kk._samplingMode !== mk.samplingMode && kk.updateSamplingMode(mk.samplingMode), kk
          }
          if (mk.isCube && !mk.isRenderTarget) return kk._CubeTextureParser(mk, Gk, Qk);
          const hk = void 0 !== mk.internalTextureUniqueId;
          if (!mk.name && !mk.isRenderTarget && !hk) return null;
          let ck;
          if (hk) {
            const kk = Gk.rU().getLoadedTexturesCache();
            for (const Gk of kk)
              if (Gk.uniqueId === mk.internalTextureUniqueId) {
                ck = Gk;
                break
              }
          }
          const xk = kk => {
            if (kk && kk._texture && (kk._texture._cachedWrapU = null, kk._texture._cachedWrapV = null, kk._texture._cachedWrapR = null), mk.samplingMode) {
              const Gk = mk.samplingMode;
              kk && kk.samplingMode !== Gk && kk.updateSamplingMode(Gk)
            }
            if (kk && mk.animations)
              for (let Gk = 0; Gk < mk.animations.length; Gk++) {
                const Qk = mk.animations[Gk],
                  hk = (0, Jk.e)("BABYLON.Animation");
                hk && kk.animations.push(hk.Parse(Qk))
              }
            kk && kk._texture && (hk && !ck && kk._texture._setUniqueId(mk.internalTextureUniqueId), kk._texture.label = mk.internalTextureLabel)
          };
          return lk.c.Parse((() => {
            let hk = !0;
            if (mk.noMipmap && (hk = !1), mk.mirrorPlane) {
              const Qk = kk._CreateMirror(mk.name, mk.renderTargetSize, Gk, hk);
              return Qk._waitingRenderList = mk.renderList, Qk.mirrorPlane = Mk.e.FromArray(mk.mirrorPlane), xk(Qk), Qk
            }
            if (mk.isRenderTarget && !mk.base64String) {
              let Qk = null;
              if (mk.isCube) {
                if (Gk.reflectionProbes)
                  for (let kk = 0; kk < Gk.reflectionProbes.length; kk++) {
                    const Qk = Gk.reflectionProbes[kk];
                    if (Qk.name === mk.name) return Qk.cubeTexture
                  }
              } else Qk = kk._CreateRenderTargetTexture(mk.name, mk.renderTargetSize, Gk, hk, mk._creationFlags ?? 0), Qk._waitingRenderList = mk.renderList;
              return xk(Qk), Qk
            }
            if (mk.isVideo) {
              const ck = kk._CreateVideoTexture(Qk + (mk.url || mk.name), Qk + (mk.src || mk.url), Gk, hk, mk.invertY, mk.samplingMode, mk.settings || {});
              return xk(ck), ck
            } {
              let Hk;
              if ("string" === typeof mk.base64String && mk.base64String && !ck) {
                const Qk = {
                    buffer: mk.base64String,
                    noMipmap: !hk,
                    invertY: mk.invertY,
                    samplingMode: mk.samplingMode,
                    useSRGBBuffer: mk._useSRGBBuffer ?? !1,
                    creationFlags: mk._creationFlags ?? 0,
                    onLoad: () => {
                      xk(Hk)
                    }
                  },
                  ck = mk.base64String,
                  Jk = ck.startsWith("data:") ? ck.substring(5) : ck;
                Hk = kk.CreateFromBase64String("", Jk, Gk, Qk), Hk.name = mk.name
              } else {
                let Jk;
                Jk = mk.name && (mk.name.indexOf("://") > 0 || mk.name.startsWith("data:")) ? mk.name : Qk + mk.name, mk.url && (mk.url.startsWith("data:") || kk.UseSerializedUrlIfAny) && (Jk = mk.url);
                const dk = {
                  noMipmap: !hk,
                  invertY: mk.invertY,
                  samplingMode: mk.samplingMode,
                  useSRGBBuffer: mk._useSRGBBuffer ?? !1,
                  creationFlags: mk._creationFlags ?? 0,
                  onLoad: () => {
                    xk(Hk)
                  },
                  internalTexture: ck
                };
                Hk = new kk(Jk, Gk, dk)
              }
              return Hk
            }
          }), mk, Gk)
        }
        static CreateFromBase64String(mk, Gk, Qk, hk, ck) {
          let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.TRILINEAR_SAMPLINGMODE;
          return new kk("data:" + Gk, Qk, hk, ck, xk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, mk, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(mk, Gk, Qk) {
          let hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ck = arguments.length > 4 ? arguments[4] : void 0,
            xk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Hk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kk.TRILINEAR_SAMPLINGMODE,
            Jk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            dk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Zk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            jk = arguments.length > 10 ? arguments[10] : void 0,
            Mk = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== mk.substring(0, 5) && (mk = "data:" + mk), new kk(mk, Qk, ck, xk, Hk, Jk, dk, Gk, hk, Zk, void 0, void 0, jk, Mk)
        }
      }, (() => {
        const ck = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sk[Symbol.metadata] ?? null) : void 0;
        mk = [(0, hk.G)()], Gk = [(0, hk.G)()], ek = [(0, hk.G)()], pk = [(0, hk.G)()], qk = [(0, hk.G)()], Ck = [(0, hk.G)()], Rk = [(0, hk.G)()], Pk = [(0, hk.G)()], Lk = [(0, hk.G)()], ik = [(0, hk.G)()], Ik = [(0, hk.G)()], Tk = [(0, hk.G)()], vk = [(0, hk.G)()], (0, Qk.h)(kk, null, vk, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: kk => "isBlocking" in kk,
            get: kk => kk.isBlocking
          },
          metadata: ck
        }, null, uk), (0, Qk.h)(null, null, mk, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: kk => "url" in kk,
            get: kk => kk.url,
            set: (kk, mk) => {
              kk.url = mk
            }
          },
          metadata: ck
        }, Dk, ak), (0, Qk.h)(null, null, Gk, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: kk => "uOffset" in kk,
            get: kk => kk.uOffset,
            set: (kk, mk) => {
              kk.uOffset = mk
            }
          },
          metadata: ck
        }, wk, Ek), (0, Qk.h)(null, null, ek, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: kk => "vOffset" in kk,
            get: kk => kk.vOffset,
            set: (kk, mk) => {
              kk.vOffset = mk
            }
          },
          metadata: ck
        }, Yk, Ok), (0, Qk.h)(null, null, pk, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: kk => "uScale" in kk,
            get: kk => kk.uScale,
            set: (kk, mk) => {
              kk.uScale = mk
            }
          },
          metadata: ck
        }, Kk, bk), (0, Qk.h)(null, null, qk, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: kk => "vScale" in kk,
            get: kk => kk.vScale,
            set: (kk, mk) => {
              kk.vScale = mk
            }
          },
          metadata: ck
        }, tk, Bk), (0, Qk.h)(null, null, Ck, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "uAng" in kk,
            get: kk => kk.uAng,
            set: (kk, mk) => {
              kk.uAng = mk
            }
          },
          metadata: ck
        }, Nk, Wk), (0, Qk.h)(null, null, Rk, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "vAng" in kk,
            get: kk => kk.vAng,
            set: (kk, mk) => {
              kk.vAng = mk
            }
          },
          metadata: ck
        }, Vk, zk), (0, Qk.h)(null, null, Pk, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: kk => "wAng" in kk,
            get: kk => kk.wAng,
            set: (kk, mk) => {
              kk.wAng = mk
            }
          },
          metadata: ck
        }, Ak, yk), (0, Qk.h)(null, null, Lk, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "uRotationCenter" in kk,
            get: kk => kk.uRotationCenter,
            set: (kk, mk) => {
              kk.uRotationCenter = mk
            }
          },
          metadata: ck
        }, Fk, fk), (0, Qk.h)(null, null, ik, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "vRotationCenter" in kk,
            get: kk => kk.vRotationCenter,
            set: (kk, mk) => {
              kk.vRotationCenter = mk
            }
          },
          metadata: ck
        }, rk, sk), (0, Qk.h)(null, null, Ik, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: kk => "wRotationCenter" in kk,
            get: kk => kk.wRotationCenter,
            set: (kk, mk) => {
              kk.wRotationCenter = mk
            }
          },
          metadata: ck
        }, km, mm), (0, Qk.h)(null, null, Tk, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: kk => "homogeneousRotationInUVTransform" in kk,
            get: kk => kk.homogeneousRotationInUVTransform,
            set: (kk, mk) => {
              kk.homogeneousRotationInUVTransform = mk
            }
          },
          metadata: ck
        }, Gm, Qm), ck && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ck
        })
      })(), kk.SerializeBuffers = !0, kk.ForceSerializeBuffers = !1, kk.OnTextureLoadErrorObservable = new ck.b, kk._SerializeInternalTextureUniqueId = !1, kk._CubeTextureParser = (kk, mk, Gk) => {
        throw (0, dk.k)("CubeTexture")
      }, kk._CreateMirror = (kk, mk, Gk, Qk) => {
        throw (0, dk.k)("MirrorTexture")
      }, kk._CreateRenderTargetTexture = (kk, mk, Gk, Qk, hk) => {
        throw (0, dk.k)("RenderTargetTexture")
      }, kk.NEAREST_SAMPLINGMODE = 1, kk.NEAREST_NEAREST_MIPLINEAR = 8, kk.BILINEAR_SAMPLINGMODE = 2, kk.LINEAR_LINEAR_MIPNEAREST = 11, kk.TRILINEAR_SAMPLINGMODE = 3, kk.LINEAR_LINEAR_MIPLINEAR = 3, kk.NEAREST_NEAREST_MIPNEAREST = 4, kk.NEAREST_LINEAR_MIPNEAREST = 5, kk.NEAREST_LINEAR_MIPLINEAR = 6, kk.NEAREST_LINEAR = 7, kk.NEAREST_NEAREST = 1, kk.LINEAR_NEAREST_MIPNEAREST = 9, kk.LINEAR_NEAREST_MIPLINEAR = 10, kk.LINEAR_LINEAR = 2, kk.LINEAR_NEAREST = 12, kk.EXPLICIT_MODE = 0, kk.SPHERICAL_MODE = 1, kk.PLANAR_MODE = 2, kk.CUBIC_MODE = 3, kk.PROJECTION_MODE = 4, kk.SKYBOX_MODE = 5, kk.INVCUBIC_MODE = 6, kk.EQUIRECTANGULAR_MODE = 7, kk.FIXED_EQUIRECTANGULAR_MODE = 8, kk.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, kk.CLAMP_ADDRESSMODE = 0, kk.WRAP_ADDRESSMODE = 1, kk.MIRROR_ADDRESSMODE = 2, kk.UseSerializedUrlIfAny = !1, kk
    })()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);