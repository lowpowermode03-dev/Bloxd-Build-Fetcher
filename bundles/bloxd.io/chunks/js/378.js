export const id = 378;
export const ids = [378];
export const modules = {
  55679: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => mh
    });
    var xh = Bh(43917),
      Vh = Bh(43923),
      kh = Bh(43744),
      Oh = Bh(43880),
      vh = Bh(43910),
      Zh = Bh(43903),
      Rh = Bh(43788),
      nh = Bh(43799),
      oh = Bh(44012),
      Wh = Bh(44086),
      Th = Bh(43972);

    function Hh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xh = bh.width,
        Vh = bh.height;
      if (hh instanceof Float32Array) {
        let bh = hh.byteLength / hh.BYTES_PER_ELEMENT;
        const Bh = new Uint8Array(bh);
        for (; --bh >= 0;) {
          let xh = hh[bh];
          xh < 0 ? xh = 0 : xh > 1 && (xh = 1), Bh[bh] = 255 * xh
        }
        hh = Bh
      }
      const kh = document.createElement("canvas");
      kh.width = xh, kh.height = Vh;
      const Oh = kh.getContext("2d");
      if (!Oh) return null;
      const vh = Oh.createImageData(xh, Vh);
      if (vh.data.set(hh), Oh.putImageData(vh, 0, 0), Bh) {
        const hh = document.createElement("canvas");
        hh.width = xh, hh.height = Vh;
        const bh = hh.getContext("2d");
        return bh ? (bh.translate(0, Vh), bh.scale(1, -1), bh.drawImage(kh, 0, 0), hh.toDataURL("image/png")) : null
      }
      return kh.toDataURL("image/png")
    }

    function th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const xh = hh.getInternalTexture();
      if (!xh) return null;
      const Vh = hh._readPixelsSync(bh, Bh);
      return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
    }
    async function fh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const xh = hh.getInternalTexture();
      if (!xh) return null;
      const Vh = await hh.readPixels(bh, Bh);
      return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
    }
    var Xh = Bh(44246),
      Kh = Bh(43936);
    let mh = (() => {
      var hh;
      let bh, Bh, Hh, mh, wh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih = vh.c,
        Jh = [],
        Sh = [],
        ah = [],
        Nh = [],
        gh = [],
        Fh = [],
        sh = [],
        qh = [],
        zh = [],
        ch = [],
        Dh = [],
        jh = [],
        eh = [],
        Gh = [],
        yh = [],
        Ph = [],
        rh = [],
        Uh = [],
        Ah = [],
        Mh = [],
        Eh = [],
        uh = [],
        hb = [],
        bb = [],
        Bb = [];
      return hh = class extends Ih {
        static _CreateVideoTexture(bh, Bh, xh) {
          arguments.length > 5 && void 0 !== arguments[5] || hh.TRILINEAR_SAMPLINGMODE;
          throw (0, Rh.m)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(hh) {
          this._isBlocking = hh
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(bh, Bh, Vh, Oh) {
          let vh, Zh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hh.TRILINEAR_SAMPLINGMODE,
            Rh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            Wh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Th = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            Hh = arguments.length > 9 ? arguments[9] : void 0,
            th = arguments.length > 10 ? arguments[10] : void 0,
            fh = arguments.length > 11 ? arguments[11] : void 0,
            Kh = arguments.length > 12 ? arguments[12] : void 0,
            mh = arguments.length > 13 ? arguments[13] : void 0;
          super(Bh), this.url = ((0, xh.j)(this, Jh), (0, xh.j)(this, Sh, null)), this.uOffset = ((0, xh.j)(this, ah), (0, xh.j)(this, Nh, 0)), this.vOffset = ((0, xh.j)(this, gh), (0, xh.j)(this, Fh, 0)), this.uScale = ((0, xh.j)(this, sh), (0, xh.j)(this, qh, 1)), this.vScale = ((0, xh.j)(this, zh), (0, xh.j)(this, ch, 1)), this.uAng = ((0, xh.j)(this, Dh), (0, xh.j)(this, jh, 0)), this.vAng = ((0, xh.j)(this, eh), (0, xh.j)(this, Gh, 0)), this.wAng = ((0, xh.j)(this, yh), (0, xh.j)(this, Ph, 0)), this.uRotationCenter = ((0, xh.j)(this, rh), (0, xh.j)(this, Uh, .5)), this.vRotationCenter = ((0, xh.j)(this, Ah), (0, xh.j)(this, Mh, .5)), this.wRotationCenter = ((0, xh.j)(this, Eh), (0, xh.j)(this, uh, .5)), this.homogeneousRotationInUVTransform = ((0, xh.j)(this, hb), (0, xh.j)(this, bb, !1)), this.inspectableCustomProperties = ((0, xh.j)(this, Bb), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new kh.c, this._isBlocking = !0, this.name = bh || "", this.url = bh;
          let wh = !1,
            lh = null,
            Ch = !0;
          "object" === typeof Vh && null !== Vh ? (vh = Vh.noMipmap ?? !1, Oh = Vh.invertY ?? !Xh.d, Zh = Vh.samplingMode ?? hh.TRILINEAR_SAMPLINGMODE, Rh = Vh.onLoad ?? null, oh = Vh.onError ?? null, Wh = Vh.buffer ?? null, Th = Vh.deleteBuffer ?? !1, Hh = Vh.format, th = Vh.mimeType, fh = Vh.loaderOptions, Kh = Vh.creationFlags, wh = Vh.useSRGBBuffer ?? !1, lh = Vh.internalTexture ?? null, Ch = Vh.gammaSpace ?? Ch, mh = Vh.forcedExtension ?? mh) : vh = !!Vh, this._gammaSpace = Ch, this._noMipmap = vh, this._invertY = void 0 === Oh ? !Xh.d : Oh, this._initialSamplingMode = Zh, this._buffer = Wh, this._deleteBuffer = Th, this._mimeType = th, this._loaderOptions = fh, this._creationFlags = Kh, this._useSRGBBuffer = wh, this._forcedExtension = mh, void 0 !== Hh && (this._format = Hh);
          const ih = this.KBh(),
            Yh = this._getEngine();
          if (!Yh) return;
          Yh.onBeforeTextureInitObservable.notifyObservers(this);
          const Qh = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Rh && Rh(), !this.isBlocking && ih && ih.resetCachedMaterial()
            },
            Lh = (bh, Bh) => {
              this._loadingError = !0, this._errorObject = {
                message: bh,
                exception: Bh
              }, oh && oh(bh, Bh), hh.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !lh) return this._delayedOnLoad = Qh, void(this._delayedOnError = Lh);
          if (this._texture = lh ?? this._getFromCache(this.url, vh, Zh, this._invertY, wh, this.isCube), this._texture)
            if (this._texture.isReady) nh.d.SetImmediate((() => Qh()));
            else {
              const hh = this._texture.onLoadedObservable.add(Qh);
              this._texture.onErrorObservable.add((bh => {
                Lh(bh.message, bh.exception), this._texture?.onLoadedObservable.remove(hh)
              }))
            }
          else if (ih && ih.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Qh, this._delayedOnError = Lh;
          else {
            try {
              this._texture = Yh.createTexture(this.url, vh, this._invertY, ih, Zh, Qh, Lh, this._buffer, void 0, this._format, this._forcedExtension, th, fh, Kh, wh)
            } catch (ph) {
              throw Lh("error loading", ph), ph
            }
            Th && (this._buffer = null)
          }
        }
        updateURL(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Bh = arguments.length > 2 ? arguments[2] : void 0,
            xh = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.KBh().markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = hh), this.url = hh, this._buffer = bh, this._forcedExtension = xh, this.delayLoadState = 4;
          const Vh = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            Vh ? Vh() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Bh && Bh()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const hh = this.KBh();
          if (!hh) return;
          let bh = this.url;
          !bh && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (bh = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(bh, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? nh.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = hh.NK().createTexture(bh, this._noMipmap, this._invertY, hh, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(hh, bh, Bh, xh) {
          hh *= this._cachedUScale, bh *= this._cachedVScale, hh -= this.uRotationCenter * this._cachedUScale, bh -= this.vRotationCenter * this._cachedVScale, Bh -= this.wRotationCenter, Oh.l.TransformCoordinatesFromFloatsToRef(hh, bh, Bh, this._rowGenerationMatrix, xh), xh.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, xh.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, xh.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * hh === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * hh, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = Oh.d.Zero(), this._rowGenerationMatrix = new Oh.d, this._t0 = Oh.l.Zero(), this._t1 = Oh.l.Zero(), this._t2 = Oh.l.Zero()), Oh.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (Oh.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, Oh.i.Matrix[0]), Oh.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, Oh.i.Matrix[1]), Oh.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, Oh.i.Matrix[2]), Oh.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, Oh.i.Matrix[3]), Oh.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Oh.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Oh.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(Oh.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), Oh.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const bh = this.KBh();
          if (!bh) return this._cachedTextureMatrix;
          const Bh = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Bh !== this._cachedIdentity3x2 && bh.markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const bh = this.KBh();
          if (!bh) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== hh.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === bh.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Oh.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Oh.d.Zero());
          const Bh = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case hh.PLANAR_MODE:
              Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case hh.PROJECTION_MODE: {
              Oh.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const hh = bh.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = hh.updateFlag, hh.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Bh && bh.markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const bh = {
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
          return Kh.d.Clone((() => new hh(this._texture ? this._texture.url : null, this.KBh(), bh)), this)
        }
        serialize() {
          const bh = this.name;
          hh.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Bh = super.serialize(hh._SerializeInternalTextureUniqueId);
          if (!Bh) return null;
          if (hh.SerializeBuffers || hh.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Bh.base64String = this._buffer, Bh.name = Bh.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const hh = this.mimeType || "image/png";
            Bh.base64String = `data:${hh};base64,${(0,Th.f)(this._buffer)}`
          } else(hh.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Bh.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? th(this) : fh(this));
          return Bh.invertY = this._invertY, Bh.samplingMode = this.samplingMode, Bh._creationFlags = this._creationFlags, Bh._useSRGBBuffer = this._useSRGBBuffer, hh._SerializeInternalTextureUniqueId && (Bh.internalTextureUniqueId = this._texture?.uniqueId), Bh.internalTextureLabel = this._texture?.label, Bh.noMipmap = this._noMipmap, this.name = bh, Bh
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(bh, Bh, xh) {
          if (bh.customType) {
            const hh = oh.b.Instantiate(bh.customType).Parse(bh, Bh, xh);
            return bh.samplingMode && hh.updateSamplingMode && hh._samplingMode && hh._samplingMode !== bh.samplingMode && hh.updateSamplingMode(bh.samplingMode), hh
          }
          if (bh.isCube && !bh.isRenderTarget) return hh._CubeTextureParser(bh, Bh, xh);
          const Vh = void 0 !== bh.internalTextureUniqueId;
          if (!bh.name && !bh.isRenderTarget && !Vh) return null;
          let kh;
          if (Vh) {
            const hh = Bh.NK().getLoadedTexturesCache();
            for (const Bh of hh)
              if (Bh.uniqueId === bh.internalTextureUniqueId) {
                kh = Bh;
                break
              }
          }
          const Oh = hh => {
            if (hh && hh._texture && (hh._texture._cachedWrapU = null, hh._texture._cachedWrapV = null, hh._texture._cachedWrapR = null), bh.samplingMode) {
              const Bh = bh.samplingMode;
              hh && hh.samplingMode !== Bh && hh.updateSamplingMode(Bh)
            }
            if (hh && bh.animations)
              for (let Bh = 0; Bh < bh.animations.length; Bh++) {
                const xh = bh.animations[Bh],
                  Vh = (0, Zh.d)("BABYLON.Animation");
                Vh && hh.animations.push(Vh.Parse(xh))
              }
            hh && hh._texture && (Vh && !kh && hh._texture._setUniqueId(bh.internalTextureUniqueId), hh._texture.label = bh.internalTextureLabel)
          };
          return Kh.d.Parse((() => {
            let Vh = !0;
            if (bh.noMipmap && (Vh = !1), bh.mirrorPlane) {
              const xh = hh._CreateMirror(bh.name, bh.renderTargetSize, Bh, Vh);
              return xh._waitingRenderList = bh.renderList, xh.mirrorPlane = Wh.d.FromArray(bh.mirrorPlane), Oh(xh), xh
            }
            if (bh.isRenderTarget && !bh.base64String) {
              let xh = null;
              if (bh.isCube) {
                if (Bh.reflectionProbes)
                  for (let hh = 0; hh < Bh.reflectionProbes.length; hh++) {
                    const xh = Bh.reflectionProbes[hh];
                    if (xh.name === bh.name) return xh.cubeTexture
                  }
              } else xh = hh._CreateRenderTargetTexture(bh.name, bh.renderTargetSize, Bh, Vh, bh._creationFlags ?? 0), xh._waitingRenderList = bh.renderList;
              return Oh(xh), xh
            }
            if (bh.isVideo) {
              const kh = hh._CreateVideoTexture(xh + (bh.url || bh.name), xh + (bh.src || bh.url), Bh, Vh, bh.invertY, bh.samplingMode, bh.settings || {});
              return Oh(kh), kh
            } {
              let vh;
              if ("string" === typeof bh.base64String && bh.base64String && !kh) {
                const xh = {
                    buffer: bh.base64String,
                    noMipmap: !Vh,
                    invertY: bh.invertY,
                    samplingMode: bh.samplingMode,
                    useSRGBBuffer: bh._useSRGBBuffer ?? !1,
                    creationFlags: bh._creationFlags ?? 0,
                    onLoad: () => {
                      Oh(vh)
                    }
                  },
                  kh = bh.base64String,
                  Zh = kh.startsWith("data:") ? kh.substring(5) : kh;
                vh = hh.CreateFromBase64String("", Zh, Bh, xh), vh.name = bh.name
              } else {
                let Zh;
                Zh = bh.name && (bh.name.indexOf("://") > 0 || bh.name.startsWith("data:")) ? bh.name : xh + bh.name, bh.url && (bh.url.startsWith("data:") || hh.UseSerializedUrlIfAny) && (Zh = bh.url);
                const Rh = {
                  noMipmap: !Vh,
                  invertY: bh.invertY,
                  samplingMode: bh.samplingMode,
                  useSRGBBuffer: bh._useSRGBBuffer ?? !1,
                  creationFlags: bh._creationFlags ?? 0,
                  onLoad: () => {
                    Oh(vh)
                  },
                  internalTexture: kh
                };
                vh = new hh(Zh, Bh, Rh)
              }
              return vh
            }
          }), bh, Bh)
        }
        static CreateFromBase64String(bh, Bh, xh, Vh, kh) {
          let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh.TRILINEAR_SAMPLINGMODE;
          return new hh("data:" + Bh, xh, Vh, kh, Oh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, bh, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(bh, Bh, xh) {
          let Vh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            kh = arguments.length > 4 ? arguments[4] : void 0,
            Oh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : hh.TRILINEAR_SAMPLINGMODE,
            Zh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Rh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            nh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            oh = arguments.length > 10 ? arguments[10] : void 0,
            Wh = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== bh.substring(0, 5) && (bh = "data:" + bh), new hh(bh, xh, kh, Oh, vh, Zh, Rh, Bh, Vh, nh, void 0, void 0, oh, Wh)
        }
      }, (() => {
        const kh = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ih[Symbol.metadata] ?? null) : void 0;
        bh = [(0, Vh.A)()], Bh = [(0, Vh.A)()], Hh = [(0, Vh.A)()], mh = [(0, Vh.A)()], wh = [(0, Vh.A)()], lh = [(0, Vh.A)()], Ch = [(0, Vh.A)()], ih = [(0, Vh.A)()], Yh = [(0, Vh.A)()], Qh = [(0, Vh.A)()], Lh = [(0, Vh.A)()], ph = [(0, Vh.A)()], dh = [(0, Vh.A)()], (0, xh.h)(hh, null, dh, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: hh => "isBlocking" in hh,
            get: hh => hh.isBlocking
          },
          metadata: kh
        }, null, Jh), (0, xh.h)(null, null, bh, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: hh => "url" in hh,
            get: hh => hh.url,
            set: (hh, bh) => {
              hh.url = bh
            }
          },
          metadata: kh
        }, Sh, ah), (0, xh.h)(null, null, Bh, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: hh => "uOffset" in hh,
            get: hh => hh.uOffset,
            set: (hh, bh) => {
              hh.uOffset = bh
            }
          },
          metadata: kh
        }, Nh, gh), (0, xh.h)(null, null, Hh, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: hh => "vOffset" in hh,
            get: hh => hh.vOffset,
            set: (hh, bh) => {
              hh.vOffset = bh
            }
          },
          metadata: kh
        }, Fh, sh), (0, xh.h)(null, null, mh, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: hh => "uScale" in hh,
            get: hh => hh.uScale,
            set: (hh, bh) => {
              hh.uScale = bh
            }
          },
          metadata: kh
        }, qh, zh), (0, xh.h)(null, null, wh, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: hh => "vScale" in hh,
            get: hh => hh.vScale,
            set: (hh, bh) => {
              hh.vScale = bh
            }
          },
          metadata: kh
        }, ch, Dh), (0, xh.h)(null, null, lh, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: hh => "uAng" in hh,
            get: hh => hh.uAng,
            set: (hh, bh) => {
              hh.uAng = bh
            }
          },
          metadata: kh
        }, jh, eh), (0, xh.h)(null, null, Ch, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: hh => "vAng" in hh,
            get: hh => hh.vAng,
            set: (hh, bh) => {
              hh.vAng = bh
            }
          },
          metadata: kh
        }, Gh, yh), (0, xh.h)(null, null, ih, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: hh => "wAng" in hh,
            get: hh => hh.wAng,
            set: (hh, bh) => {
              hh.wAng = bh
            }
          },
          metadata: kh
        }, Ph, rh), (0, xh.h)(null, null, Yh, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: hh => "uRotationCenter" in hh,
            get: hh => hh.uRotationCenter,
            set: (hh, bh) => {
              hh.uRotationCenter = bh
            }
          },
          metadata: kh
        }, Uh, Ah), (0, xh.h)(null, null, Qh, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: hh => "vRotationCenter" in hh,
            get: hh => hh.vRotationCenter,
            set: (hh, bh) => {
              hh.vRotationCenter = bh
            }
          },
          metadata: kh
        }, Mh, Eh), (0, xh.h)(null, null, Lh, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: hh => "wRotationCenter" in hh,
            get: hh => hh.wRotationCenter,
            set: (hh, bh) => {
              hh.wRotationCenter = bh
            }
          },
          metadata: kh
        }, uh, hb), (0, xh.h)(null, null, ph, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: hh => "homogeneousRotationInUVTransform" in hh,
            get: hh => hh.homogeneousRotationInUVTransform,
            set: (hh, bh) => {
              hh.homogeneousRotationInUVTransform = bh
            }
          },
          metadata: kh
        }, bb, Bb), kh && Object.defineProperty(hh, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: kh
        })
      })(), hh.SerializeBuffers = !0, hh.ForceSerializeBuffers = !1, hh.OnTextureLoadErrorObservable = new kh.c, hh._SerializeInternalTextureUniqueId = !1, hh._CubeTextureParser = (hh, bh, Bh) => {
        throw (0, Rh.m)("CubeTexture")
      }, hh._CreateMirror = (hh, bh, Bh, xh) => {
        throw (0, Rh.m)("MirrorTexture")
      }, hh._CreateRenderTargetTexture = (hh, bh, Bh, xh, Vh) => {
        throw (0, Rh.m)("RenderTargetTexture")
      }, hh.NEAREST_SAMPLINGMODE = 1, hh.NEAREST_NEAREST_MIPLINEAR = 8, hh.BILINEAR_SAMPLINGMODE = 2, hh.LINEAR_LINEAR_MIPNEAREST = 11, hh.TRILINEAR_SAMPLINGMODE = 3, hh.LINEAR_LINEAR_MIPLINEAR = 3, hh.NEAREST_NEAREST_MIPNEAREST = 4, hh.NEAREST_LINEAR_MIPNEAREST = 5, hh.NEAREST_LINEAR_MIPLINEAR = 6, hh.NEAREST_LINEAR = 7, hh.NEAREST_NEAREST = 1, hh.LINEAR_NEAREST_MIPNEAREST = 9, hh.LINEAR_NEAREST_MIPLINEAR = 10, hh.LINEAR_LINEAR = 2, hh.LINEAR_NEAREST = 12, hh.EXPLICIT_MODE = 0, hh.SPHERICAL_MODE = 1, hh.PLANAR_MODE = 2, hh.CUBIC_MODE = 3, hh.PROJECTION_MODE = 4, hh.SKYBOX_MODE = 5, hh.INVCUBIC_MODE = 6, hh.EQUIRECTANGULAR_MODE = 7, hh.FIXED_EQUIRECTANGULAR_MODE = 8, hh.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, hh.CLAMP_ADDRESSMODE = 0, hh.WRAP_ADDRESSMODE = 1, hh.MIRROR_ADDRESSMODE = 2, hh.UseSerializedUrlIfAny = !1, hh
    })()
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);