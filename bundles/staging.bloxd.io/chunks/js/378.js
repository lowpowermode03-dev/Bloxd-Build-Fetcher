export const id = 378;
export const ids = [378];
export const modules = {
  55591: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Vw
    });
    var sw = xw(43968),
      Kw = xw(43976),
      ow = xw(43778),
      vw = xw(43924),
      Ow = xw(43964),
      Ww = xw(43959),
      Sw = xw(43831),
      Cw = xw(43844),
      Hw = xw(44055),
      bw = xw(44144),
      mw = xw(44029);

    function Dw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sw = dw.width,
        Kw = dw.height;
      if (ww instanceof Float32Array) {
        let dw = ww.byteLength / ww.BYTES_PER_ELEMENT;
        const xw = new Uint8Array(dw);
        for (; --dw >= 0;) {
          let sw = ww[dw];
          sw < 0 ? sw = 0 : sw > 1 && (sw = 1), xw[dw] = 255 * sw
        }
        ww = xw
      }
      const ow = document.createElement("canvas");
      ow.width = sw, ow.height = Kw;
      const vw = ow.getContext("2d");
      if (!vw) return null;
      const Ow = vw.createImageData(sw, Kw);
      if (Ow.data.set(ww), vw.putImageData(Ow, 0, 0), xw) {
        const ww = document.createElement("canvas");
        ww.width = sw, ww.height = Kw;
        const dw = ww.getContext("2d");
        return dw ? (dw.translate(0, Kw), dw.scale(1, -1), dw.drawImage(ow, 0, 0), ww.toDataURL("image/png")) : null
      }
      return ow.toDataURL("image/png")
    }

    function Yw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const sw = ww.getInternalTexture();
      if (!sw) return null;
      const Kw = ww._readPixelsSync(dw, xw);
      return Kw ? Dw(Kw, ww.getSize(), sw.invertY) : null
    }
    async function tw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const sw = ww.getInternalTexture();
      if (!sw) return null;
      const Kw = await ww.readPixels(dw, xw);
      return Kw ? Dw(Kw, ww.getSize(), sw.invertY) : null
    }
    var Mw = xw(44306),
      nw = xw(43997);
    let Vw = (() => {
      var ww;
      let dw, xw, Dw, Vw, Iw, Nw, Pw, yw, Ew, fw, Jw, pw, Tw, Uw = Ow.d,
        iw = [],
        aw = [],
        Aw = [],
        jw = [],
        hw = [],
        qw = [],
        uw = [],
        rw = [],
        lw = [],
        kw = [],
        Qw = [],
        Rw = [],
        zw = [],
        ew = [],
        Gw = [],
        Fw = [],
        Zw = [],
        Xw = [],
        Bw = [],
        Lw = [],
        gw = [],
        wd = [],
        dd = [],
        xd = [],
        sd = [];
      return ww = class extends Uw {
        static _CreateVideoTexture(dw, xw, sw) {
          arguments.length > 5 && void 0 !== arguments[5] || ww.TRILINEAR_SAMPLINGMODE;
          throw (0, Sw.h)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(ww) {
          this._isBlocking = ww
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(dw, xw, Kw, vw) {
          let Ow, Ww = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.TRILINEAR_SAMPLINGMODE,
            Sw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Hw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            bw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            mw = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            Dw = arguments.length > 9 ? arguments[9] : void 0,
            Yw = arguments.length > 10 ? arguments[10] : void 0,
            tw = arguments.length > 11 ? arguments[11] : void 0,
            nw = arguments.length > 12 ? arguments[12] : void 0,
            Vw = arguments.length > 13 ? arguments[13] : void 0;
          super(xw), this.url = ((0, sw.j)(this, iw), (0, sw.j)(this, aw, null)), this.uOffset = ((0, sw.j)(this, Aw), (0, sw.j)(this, jw, 0)), this.vOffset = ((0, sw.j)(this, hw), (0, sw.j)(this, qw, 0)), this.uScale = ((0, sw.j)(this, uw), (0, sw.j)(this, rw, 1)), this.vScale = ((0, sw.j)(this, lw), (0, sw.j)(this, kw, 1)), this.uAng = ((0, sw.j)(this, Qw), (0, sw.j)(this, Rw, 0)), this.vAng = ((0, sw.j)(this, zw), (0, sw.j)(this, ew, 0)), this.wAng = ((0, sw.j)(this, Gw), (0, sw.j)(this, Fw, 0)), this.uRotationCenter = ((0, sw.j)(this, Zw), (0, sw.j)(this, Xw, .5)), this.vRotationCenter = ((0, sw.j)(this, Bw), (0, sw.j)(this, Lw, .5)), this.wRotationCenter = ((0, sw.j)(this, gw), (0, sw.j)(this, wd, .5)), this.homogeneousRotationInUVTransform = ((0, sw.j)(this, dd), (0, sw.j)(this, xd, !1)), this.inspectableCustomProperties = ((0, sw.j)(this, sd), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new ow.d, this._isBlocking = !0, this.name = dw || "", this.url = dw;
          let Iw = !1,
            Nw = null,
            Pw = !0;
          "object" === typeof Kw && null !== Kw ? (Ow = Kw.noMipmap ?? !1, vw = Kw.invertY ?? !Mw.d, Ww = Kw.samplingMode ?? ww.TRILINEAR_SAMPLINGMODE, Sw = Kw.onLoad ?? null, Hw = Kw.onError ?? null, bw = Kw.buffer ?? null, mw = Kw.deleteBuffer ?? !1, Dw = Kw.format, Yw = Kw.mimeType, tw = Kw.loaderOptions, nw = Kw.creationFlags, Iw = Kw.useSRGBBuffer ?? !1, Nw = Kw.internalTexture ?? null, Pw = Kw.gammaSpace ?? Pw, Vw = Kw.forcedExtension ?? Vw) : Ow = !!Kw, this._gammaSpace = Pw, this._noMipmap = Ow, this._invertY = void 0 === vw ? !Mw.d : vw, this._initialSamplingMode = Ww, this._buffer = bw, this._deleteBuffer = mw, this._mimeType = Yw, this._loaderOptions = tw, this._creationFlags = nw, this._useSRGBBuffer = Iw, this._forcedExtension = Vw, void 0 !== Dw && (this._format = Dw);
          const yw = this.Dxw(),
            Ew = this._getEngine();
          if (!Ew) return;
          Ew.onBeforeTextureInitObservable.notifyObservers(this);
          const fw = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Sw && Sw(), !this.isBlocking && yw && yw.resetCachedMaterial()
            },
            Jw = (dw, xw) => {
              this._loadingError = !0, this._errorObject = {
                message: dw,
                exception: xw
              }, Hw && Hw(dw, xw), ww.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Nw) return this._delayedOnLoad = fw, void(this._delayedOnError = Jw);
          if (this._texture = Nw ?? this._getFromCache(this.url, Ow, Ww, this._invertY, Iw, this.isCube), this._texture)
            if (this._texture.isReady) Cw.d.SetImmediate((() => fw()));
            else {
              const ww = this._texture.onLoadedObservable.add(fw);
              this._texture.onErrorObservable.add((dw => {
                Jw(dw.message, dw.exception), this._texture?.onLoadedObservable.remove(ww)
              }))
            }
          else if (yw && yw.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = fw, this._delayedOnError = Jw;
          else {
            try {
              this._texture = Ew.createTexture(this.url, Ow, this._invertY, yw, Ww, fw, Jw, this._buffer, void 0, this._format, this._forcedExtension, Yw, tw, nw, Iw)
            } catch (pw) {
              throw Jw("error loading", pw), pw
            }
            mw && (this._buffer = null)
          }
        }
        updateURL(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            xw = arguments.length > 2 ? arguments[2] : void 0,
            sw = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.Dxw().markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ww), this.url = ww, this._buffer = dw, this._forcedExtension = sw, this.delayLoadState = 4;
          const Kw = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            Kw ? Kw() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), xw && xw()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const ww = this.Dxw();
          if (!ww) return;
          let dw = this.url;
          !dw && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (dw = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(dw, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? Cw.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ww.RY().createTexture(dw, this._noMipmap, this._invertY, ww, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(ww, dw, xw, sw) {
          ww *= this._cachedUScale, dw *= this._cachedVScale, ww -= this.uRotationCenter * this._cachedUScale, dw -= this.vRotationCenter * this._cachedVScale, xw -= this.wRotationCenter, vw.q.TransformCoordinatesFromFloatsToRef(ww, dw, xw, this._rowGenerationMatrix, sw), sw.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, sw.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, sw.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ww === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ww, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = vw.c.Zero(), this._rowGenerationMatrix = new vw.c, this._t0 = vw.q.Zero(), this._t1 = vw.q.Zero(), this._t2 = vw.q.Zero()), vw.c.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (vw.c.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, vw.k.Matrix[0]), vw.c.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, vw.k.Matrix[1]), vw.c.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, vw.k.Matrix[2]), vw.c.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, vw.k.Matrix[3]), vw.k.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(vw.k.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(vw.k.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(vw.k.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), vw.c.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const dw = this.Dxw();
          if (!dw) return this._cachedTextureMatrix;
          const xw = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && xw !== this._cachedIdentity3x2 && dw.markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const dw = this.Dxw();
          if (!dw) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== ww.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === dw.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = vw.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = vw.c.Zero());
          const xw = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case ww.PLANAR_MODE:
              vw.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case ww.PROJECTION_MODE: {
              vw.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const ww = dw.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = ww.updateFlag, ww.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              vw.c.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return xw && dw.markAllMaterialsAsDirty(1, (ww => ww.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const dw = {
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
          return nw.e.Clone((() => new ww(this._texture ? this._texture.url : null, this.Dxw(), dw)), this)
        }
        serialize() {
          const dw = this.name;
          ww.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const xw = super.serialize(ww._SerializeInternalTextureUniqueId);
          if (!xw) return null;
          if (ww.SerializeBuffers || ww.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) xw.base64String = this._buffer, xw.name = xw.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const ww = this.mimeType || "image/png";
            xw.base64String = `data:${ww};base64,${(0,mw.g)(this._buffer)}`
          } else(ww.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (xw.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Yw(this) : tw(this));
          return xw.invertY = this._invertY, xw.samplingMode = this.samplingMode, xw._creationFlags = this._creationFlags, xw._useSRGBBuffer = this._useSRGBBuffer, ww._SerializeInternalTextureUniqueId && (xw.internalTextureUniqueId = this._texture?.uniqueId), xw.internalTextureLabel = this._texture?.label, xw.noMipmap = this._noMipmap, this.name = dw, xw
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(dw, xw, sw) {
          if (dw.customType) {
            const ww = Hw.b.Instantiate(dw.customType).Parse(dw, xw, sw);
            return dw.samplingMode && ww.updateSamplingMode && ww._samplingMode && ww._samplingMode !== dw.samplingMode && ww.updateSamplingMode(dw.samplingMode), ww
          }
          if (dw.isCube && !dw.isRenderTarget) return ww._CubeTextureParser(dw, xw, sw);
          const Kw = void 0 !== dw.internalTextureUniqueId;
          if (!dw.name && !dw.isRenderTarget && !Kw) return null;
          let ow;
          if (Kw) {
            const ww = xw.RY().getLoadedTexturesCache();
            for (const xw of ww)
              if (xw.uniqueId === dw.internalTextureUniqueId) {
                ow = xw;
                break
              }
          }
          const vw = ww => {
            if (ww && ww._texture && (ww._texture._cachedWrapU = null, ww._texture._cachedWrapV = null, ww._texture._cachedWrapR = null), dw.samplingMode) {
              const xw = dw.samplingMode;
              ww && ww.samplingMode !== xw && ww.updateSamplingMode(xw)
            }
            if (ww && dw.animations)
              for (let xw = 0; xw < dw.animations.length; xw++) {
                const sw = dw.animations[xw],
                  Kw = (0, Ww.d)("BABYLON.Animation");
                Kw && ww.animations.push(Kw.Parse(sw))
              }
            ww && ww._texture && (Kw && !ow && ww._texture._setUniqueId(dw.internalTextureUniqueId), ww._texture.label = dw.internalTextureLabel)
          };
          return nw.e.Parse((() => {
            let Kw = !0;
            if (dw.noMipmap && (Kw = !1), dw.mirrorPlane) {
              const sw = ww._CreateMirror(dw.name, dw.renderTargetSize, xw, Kw);
              return sw._waitingRenderList = dw.renderList, sw.mirrorPlane = bw.e.FromArray(dw.mirrorPlane), vw(sw), sw
            }
            if (dw.isRenderTarget && !dw.base64String) {
              let sw = null;
              if (dw.isCube) {
                if (xw.reflectionProbes)
                  for (let ww = 0; ww < xw.reflectionProbes.length; ww++) {
                    const sw = xw.reflectionProbes[ww];
                    if (sw.name === dw.name) return sw.cubeTexture
                  }
              } else sw = ww._CreateRenderTargetTexture(dw.name, dw.renderTargetSize, xw, Kw, dw._creationFlags ?? 0), sw._waitingRenderList = dw.renderList;
              return vw(sw), sw
            }
            if (dw.isVideo) {
              const ow = ww._CreateVideoTexture(sw + (dw.url || dw.name), sw + (dw.src || dw.url), xw, Kw, dw.invertY, dw.samplingMode, dw.settings || {});
              return vw(ow), ow
            } {
              let Ow;
              if ("string" === typeof dw.base64String && dw.base64String && !ow) {
                const sw = {
                    buffer: dw.base64String,
                    noMipmap: !Kw,
                    invertY: dw.invertY,
                    samplingMode: dw.samplingMode,
                    useSRGBBuffer: dw._useSRGBBuffer ?? !1,
                    creationFlags: dw._creationFlags ?? 0,
                    onLoad: () => {
                      vw(Ow)
                    }
                  },
                  ow = dw.base64String,
                  Ww = ow.startsWith("data:") ? ow.substring(5) : ow;
                Ow = ww.CreateFromBase64String("", Ww, xw, sw), Ow.name = dw.name
              } else {
                let Ww;
                Ww = dw.name && (dw.name.indexOf("://") > 0 || dw.name.startsWith("data:")) ? dw.name : sw + dw.name, dw.url && (dw.url.startsWith("data:") || ww.UseSerializedUrlIfAny) && (Ww = dw.url);
                const Sw = {
                  noMipmap: !Kw,
                  invertY: dw.invertY,
                  samplingMode: dw.samplingMode,
                  useSRGBBuffer: dw._useSRGBBuffer ?? !1,
                  creationFlags: dw._creationFlags ?? 0,
                  onLoad: () => {
                    vw(Ow)
                  },
                  internalTexture: ow
                };
                Ow = new ww(Ww, xw, Sw)
              }
              return Ow
            }
          }), dw, xw)
        }
        static CreateFromBase64String(dw, xw, sw, Kw, ow) {
          let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww.TRILINEAR_SAMPLINGMODE;
          return new ww("data:" + xw, sw, Kw, ow, vw, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, dw, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(dw, xw, sw) {
          let Kw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ow = arguments.length > 4 ? arguments[4] : void 0,
            vw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ww.TRILINEAR_SAMPLINGMODE,
            Ww = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Sw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Cw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            Hw = arguments.length > 10 ? arguments[10] : void 0,
            bw = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== dw.substring(0, 5) && (dw = "data:" + dw), new ww(dw, sw, ow, vw, Ow, Ww, Sw, xw, Kw, Cw, void 0, void 0, Hw, bw)
        }
      }, (() => {
        const ow = "function" === typeof Symbol && Symbol.metadata ? Object.create(Uw[Symbol.metadata] ?? null) : void 0;
        dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], Dw = [(0, Kw.z)()], Vw = [(0, Kw.z)()], Iw = [(0, Kw.z)()], Nw = [(0, Kw.z)()], Pw = [(0, Kw.z)()], yw = [(0, Kw.z)()], Ew = [(0, Kw.z)()], fw = [(0, Kw.z)()], Jw = [(0, Kw.z)()], pw = [(0, Kw.z)()], Tw = [(0, Kw.z)()], (0, sw.h)(ww, null, Tw, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: ww => "isBlocking" in ww,
            get: ww => ww.isBlocking
          },
          metadata: ow
        }, null, iw), (0, sw.h)(null, null, dw, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: ww => "url" in ww,
            get: ww => ww.url,
            set: (ww, dw) => {
              ww.url = dw
            }
          },
          metadata: ow
        }, aw, Aw), (0, sw.h)(null, null, xw, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: ww => "uOffset" in ww,
            get: ww => ww.uOffset,
            set: (ww, dw) => {
              ww.uOffset = dw
            }
          },
          metadata: ow
        }, jw, hw), (0, sw.h)(null, null, Dw, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: ww => "vOffset" in ww,
            get: ww => ww.vOffset,
            set: (ww, dw) => {
              ww.vOffset = dw
            }
          },
          metadata: ow
        }, qw, uw), (0, sw.h)(null, null, Vw, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: ww => "uScale" in ww,
            get: ww => ww.uScale,
            set: (ww, dw) => {
              ww.uScale = dw
            }
          },
          metadata: ow
        }, rw, lw), (0, sw.h)(null, null, Iw, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: ww => "vScale" in ww,
            get: ww => ww.vScale,
            set: (ww, dw) => {
              ww.vScale = dw
            }
          },
          metadata: ow
        }, kw, Qw), (0, sw.h)(null, null, Nw, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: ww => "uAng" in ww,
            get: ww => ww.uAng,
            set: (ww, dw) => {
              ww.uAng = dw
            }
          },
          metadata: ow
        }, Rw, zw), (0, sw.h)(null, null, Pw, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: ww => "vAng" in ww,
            get: ww => ww.vAng,
            set: (ww, dw) => {
              ww.vAng = dw
            }
          },
          metadata: ow
        }, ew, Gw), (0, sw.h)(null, null, yw, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: ww => "wAng" in ww,
            get: ww => ww.wAng,
            set: (ww, dw) => {
              ww.wAng = dw
            }
          },
          metadata: ow
        }, Fw, Zw), (0, sw.h)(null, null, Ew, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ww => "uRotationCenter" in ww,
            get: ww => ww.uRotationCenter,
            set: (ww, dw) => {
              ww.uRotationCenter = dw
            }
          },
          metadata: ow
        }, Xw, Bw), (0, sw.h)(null, null, fw, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ww => "vRotationCenter" in ww,
            get: ww => ww.vRotationCenter,
            set: (ww, dw) => {
              ww.vRotationCenter = dw
            }
          },
          metadata: ow
        }, Lw, gw), (0, sw.h)(null, null, Jw, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ww => "wRotationCenter" in ww,
            get: ww => ww.wRotationCenter,
            set: (ww, dw) => {
              ww.wRotationCenter = dw
            }
          },
          metadata: ow
        }, wd, dd), (0, sw.h)(null, null, pw, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: ww => "homogeneousRotationInUVTransform" in ww,
            get: ww => ww.homogeneousRotationInUVTransform,
            set: (ww, dw) => {
              ww.homogeneousRotationInUVTransform = dw
            }
          },
          metadata: ow
        }, xd, sd), ow && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ow
        })
      })(), ww.SerializeBuffers = !0, ww.ForceSerializeBuffers = !1, ww.OnTextureLoadErrorObservable = new ow.d, ww._SerializeInternalTextureUniqueId = !1, ww._CubeTextureParser = (ww, dw, xw) => {
        throw (0, Sw.h)("CubeTexture")
      }, ww._CreateMirror = (ww, dw, xw, sw) => {
        throw (0, Sw.h)("MirrorTexture")
      }, ww._CreateRenderTargetTexture = (ww, dw, xw, sw, Kw) => {
        throw (0, Sw.h)("RenderTargetTexture")
      }, ww.NEAREST_SAMPLINGMODE = 1, ww.NEAREST_NEAREST_MIPLINEAR = 8, ww.BILINEAR_SAMPLINGMODE = 2, ww.LINEAR_LINEAR_MIPNEAREST = 11, ww.TRILINEAR_SAMPLINGMODE = 3, ww.LINEAR_LINEAR_MIPLINEAR = 3, ww.NEAREST_NEAREST_MIPNEAREST = 4, ww.NEAREST_LINEAR_MIPNEAREST = 5, ww.NEAREST_LINEAR_MIPLINEAR = 6, ww.NEAREST_LINEAR = 7, ww.NEAREST_NEAREST = 1, ww.LINEAR_NEAREST_MIPNEAREST = 9, ww.LINEAR_NEAREST_MIPLINEAR = 10, ww.LINEAR_LINEAR = 2, ww.LINEAR_NEAREST = 12, ww.EXPLICIT_MODE = 0, ww.SPHERICAL_MODE = 1, ww.PLANAR_MODE = 2, ww.CUBIC_MODE = 3, ww.PROJECTION_MODE = 4, ww.SKYBOX_MODE = 5, ww.INVCUBIC_MODE = 6, ww.EQUIRECTANGULAR_MODE = 7, ww.FIXED_EQUIRECTANGULAR_MODE = 8, ww.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ww.CLAMP_ADDRESSMODE = 0, ww.WRAP_ADDRESSMODE = 1, ww.MIRROR_ADDRESSMODE = 2, ww.UseSerializedUrlIfAny = !1, ww
    })()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);