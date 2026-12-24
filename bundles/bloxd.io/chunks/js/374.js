export const id = 374;
export const ids = [374];
export const modules = {
  55189: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => di
    });
    var ei = Ui(43458),
      Ri = Ui(43462),
      Wi = Ui(43262),
      mi = Ui(43414),
      li = Ui(43453),
      Gi = Ui(43444),
      Ii = Ui(43322),
      vi = Ui(43332),
      Si = Ui(43567),
      Pi = Ui(43648),
      Di = Ui(43514);

    function Zi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ei = ui.width,
        Ri = ui.height;
      if (ii instanceof Float32Array) {
        let ui = ii.byteLength / ii.BYTES_PER_ELEMENT;
        const Ui = new Uint8Array(ui);
        for (; --ui >= 0;) {
          let ei = ii[ui];
          ei < 0 ? ei = 0 : ei > 1 && (ei = 1), Ui[ui] = 255 * ei
        }
        ii = Ui
      }
      const Wi = document.createElement("canvas");
      Wi.width = ei, Wi.height = Ri;
      const mi = Wi.getContext("2d");
      if (!mi) return null;
      const li = mi.createImageData(ei, Ri);
      if (li.data.set(ii), mi.putImageData(li, 0, 0), Ui) {
        const ii = document.createElement("canvas");
        ii.width = ei, ii.height = Ri;
        const ui = ii.getContext("2d");
        return ui ? (ui.translate(0, Ri), ui.scale(1, -1), ui.drawImage(Wi, 0, 0), ii.toDataURL("image/png")) : null
      }
      return Wi.toDataURL("image/png")
    }

    function Xi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ei = ii.getInternalTexture();
      if (!ei) return null;
      const Ri = ii._readPixelsSync(ui, Ui);
      return Ri ? Zi(Ri, ii.getSize(), ei.invertY) : null
    }
    async function Qi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ei = ii.getInternalTexture();
      if (!ei) return null;
      const Ri = await ii.readPixels(ui, Ui);
      return Ri ? Zi(Ri, ii.getSize(), ei.invertY) : null
    }
    var zi = Ui(43787),
      Yi = Ui(43477);
    let di = (() => {
      var ii;
      let ui, Ui, Zi, di, si, Oi, ti, Ti, qi, gi, ri, ki, ji, ni = li.c,
        Vi = [],
        Hi = [],
        Ei = [],
        fi = [],
        Ni = [],
        yi = [],
        Ki = [],
        ci = [],
        oi = [],
        Fi = [],
        xi = [],
        ai = [],
        Ai = [],
        Mi = [],
        bi = [],
        Ji = [],
        wi = [],
        Bi = [],
        Li = [],
        Ci = [],
        iu = [],
        uu = [],
        Uu = [],
        eu = [],
        Ru = [];
      return ii = class extends ni {
        static _CreateVideoTexture(ui, Ui, ei) {
          arguments.length > 5 && void 0 !== arguments[5] || ii.TRILINEAR_SAMPLINGMODE;
          throw (0, Ii.j)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(ii) {
          this._isBlocking = ii
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(ui, Ui, Ri, mi) {
          let li, Gi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ii.TRILINEAR_SAMPLINGMODE,
            Ii = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Si = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            Pi = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Di = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            Zi = arguments.length > 9 ? arguments[9] : void 0,
            Xi = arguments.length > 10 ? arguments[10] : void 0,
            Qi = arguments.length > 11 ? arguments[11] : void 0,
            Yi = arguments.length > 12 ? arguments[12] : void 0,
            di = arguments.length > 13 ? arguments[13] : void 0;
          super(Ui), this.url = ((0, ei.h)(this, Vi), (0, ei.h)(this, Hi, null)), this.uOffset = ((0, ei.h)(this, Ei), (0, ei.h)(this, fi, 0)), this.vOffset = ((0, ei.h)(this, Ni), (0, ei.h)(this, yi, 0)), this.uScale = ((0, ei.h)(this, Ki), (0, ei.h)(this, ci, 1)), this.vScale = ((0, ei.h)(this, oi), (0, ei.h)(this, Fi, 1)), this.uAng = ((0, ei.h)(this, xi), (0, ei.h)(this, ai, 0)), this.vAng = ((0, ei.h)(this, Ai), (0, ei.h)(this, Mi, 0)), this.wAng = ((0, ei.h)(this, bi), (0, ei.h)(this, Ji, 0)), this.uRotationCenter = ((0, ei.h)(this, wi), (0, ei.h)(this, Bi, .5)), this.vRotationCenter = ((0, ei.h)(this, Li), (0, ei.h)(this, Ci, .5)), this.wRotationCenter = ((0, ei.h)(this, iu), (0, ei.h)(this, uu, .5)), this.homogeneousRotationInUVTransform = ((0, ei.h)(this, Uu), (0, ei.h)(this, eu, !1)), this.inspectableCustomProperties = ((0, ei.h)(this, Ru), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new Wi.b, this._isBlocking = !0, this.name = ui || "", this.url = ui;
          let si = !1,
            Oi = null,
            ti = !0;
          "object" === typeof Ri && null !== Ri ? (li = Ri.noMipmap ?? !1, mi = Ri.invertY ?? !zi.d, Gi = Ri.samplingMode ?? ii.TRILINEAR_SAMPLINGMODE, Ii = Ri.onLoad ?? null, Si = Ri.onError ?? null, Pi = Ri.buffer ?? null, Di = Ri.deleteBuffer ?? !1, Zi = Ri.format, Xi = Ri.mimeType, Qi = Ri.loaderOptions, Yi = Ri.creationFlags, si = Ri.useSRGBBuffer ?? !1, Oi = Ri.internalTexture ?? null, ti = Ri.gammaSpace ?? ti, di = Ri.forcedExtension ?? di) : li = !!Ri, this._gammaSpace = ti, this._noMipmap = li, this._invertY = void 0 === mi ? !zi.d : mi, this._initialSamplingMode = Gi, this._buffer = Pi, this._deleteBuffer = Di, this._mimeType = Xi, this._loaderOptions = Qi, this._creationFlags = Yi, this._useSRGBBuffer = si, this._forcedExtension = di, void 0 !== Zi && (this._format = Zi);
          const Ti = this.aui(),
            qi = this._getEngine();
          if (!qi) return;
          qi.onBeforeTextureInitObservable.notifyObservers(this);
          const gi = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ii && Ii(), !this.isBlocking && Ti && Ti.resetCachedMaterial()
            },
            ri = (ui, Ui) => {
              this._loadingError = !0, this._errorObject = {
                message: ui,
                exception: Ui
              }, Si && Si(ui, Ui), ii.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !Oi) return this._delayedOnLoad = gi, void(this._delayedOnError = ri);
          if (this._texture = Oi ?? this._getFromCache(this.url, li, Gi, this._invertY, si, this.isCube), this._texture)
            if (this._texture.isReady) vi.c.SetImmediate((() => gi()));
            else {
              const ii = this._texture.onLoadedObservable.add(gi);
              this._texture.onErrorObservable.add((ui => {
                ri(ui.message, ui.exception), this._texture?.onLoadedObservable.remove(ii)
              }))
            }
          else if (Ti && Ti.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = gi, this._delayedOnError = ri;
          else {
            try {
              this._texture = qi.createTexture(this.url, li, this._invertY, Ti, Gi, gi, ri, this._buffer, void 0, this._format, this._forcedExtension, Xi, Qi, Yi, si)
            } catch (ki) {
              throw ri("error loading", ki), ki
            }
            Di && (this._buffer = null)
          }
        }
        updateURL(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            Ui = arguments.length > 2 ? arguments[2] : void 0,
            ei = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.aui().markAllMaterialsAsDirty(1, (ii => ii.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ii), this.url = ii, this._buffer = ui, this._forcedExtension = ei, this.delayLoadState = 4;
          const Ri = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            Ri ? Ri() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ui && Ui()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const ii = this.aui();
          if (!ii) return;
          let ui = this.url;
          !ui && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ui = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ui, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? vi.c.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = ii.FX().createTexture(ui, this._noMipmap, this._invertY, ii, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(ii, ui, Ui, ei) {
          ii *= this._cachedUScale, ui *= this._cachedVScale, ii -= this.uRotationCenter * this._cachedUScale, ui -= this.vRotationCenter * this._cachedVScale, Ui -= this.wRotationCenter, mi.p.TransformCoordinatesFromFloatsToRef(ii, ui, Ui, this._rowGenerationMatrix, ei), ei.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, ei.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, ei.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ii === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ii, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = mi.d.Zero(), this._rowGenerationMatrix = new mi.d, this._t0 = mi.p.Zero(), this._t1 = mi.p.Zero(), this._t2 = mi.p.Zero()), mi.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (mi.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, mi.i.Matrix[0]), mi.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, mi.i.Matrix[1]), mi.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, mi.i.Matrix[2]), mi.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, mi.i.Matrix[3]), mi.i.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(mi.i.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(mi.i.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(mi.i.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), mi.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const ui = this.aui();
          if (!ui) return this._cachedTextureMatrix;
          const Ui = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ui !== this._cachedIdentity3x2 && ui.markAllMaterialsAsDirty(1, (ii => ii.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const ui = this.aui();
          if (!ui) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== ii.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === ui.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = mi.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = mi.d.Zero());
          const Ui = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case ii.PLANAR_MODE:
              mi.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case ii.PROJECTION_MODE: {
              mi.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const ii = ui.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = ii.updateFlag, ii.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              mi.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return Ui && ui.markAllMaterialsAsDirty(1, (ii => ii.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const ui = {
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
          return Yi.c.Clone((() => new ii(this._texture ? this._texture.url : null, this.aui(), ui)), this)
        }
        serialize() {
          const ui = this.name;
          ii.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const Ui = super.serialize(ii._SerializeInternalTextureUniqueId);
          if (!Ui) return null;
          if (ii.SerializeBuffers || ii.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ui.base64String = this._buffer, Ui.name = Ui.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const ii = this.mimeType || "image/png";
            Ui.base64String = `data:${ii};base64,${(0,Di.g)(this._buffer)}`
          } else(ii.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ui.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Xi(this) : Qi(this));
          return Ui.invertY = this._invertY, Ui.samplingMode = this.samplingMode, Ui._creationFlags = this._creationFlags, Ui._useSRGBBuffer = this._useSRGBBuffer, ii._SerializeInternalTextureUniqueId && (Ui.internalTextureUniqueId = this._texture?.uniqueId), Ui.internalTextureLabel = this._texture?.label, Ui.noMipmap = this._noMipmap, this.name = ui, Ui
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(ui, Ui, ei) {
          if (ui.customType) {
            const ii = Si.b.Instantiate(ui.customType).Parse(ui, Ui, ei);
            return ui.samplingMode && ii.updateSamplingMode && ii._samplingMode && ii._samplingMode !== ui.samplingMode && ii.updateSamplingMode(ui.samplingMode), ii
          }
          if (ui.isCube && !ui.isRenderTarget) return ii._CubeTextureParser(ui, Ui, ei);
          const Ri = void 0 !== ui.internalTextureUniqueId;
          if (!ui.name && !ui.isRenderTarget && !Ri) return null;
          let Wi;
          if (Ri) {
            const ii = Ui.FX().getLoadedTexturesCache();
            for (const Ui of ii)
              if (Ui.uniqueId === ui.internalTextureUniqueId) {
                Wi = Ui;
                break
              }
          }
          const mi = ii => {
            if (ii && ii._texture && (ii._texture._cachedWrapU = null, ii._texture._cachedWrapV = null, ii._texture._cachedWrapR = null), ui.samplingMode) {
              const Ui = ui.samplingMode;
              ii && ii.samplingMode !== Ui && ii.updateSamplingMode(Ui)
            }
            if (ii && ui.animations)
              for (let Ui = 0; Ui < ui.animations.length; Ui++) {
                const ei = ui.animations[Ui],
                  Ri = (0, Gi.c)("BABYLON.Animation");
                Ri && ii.animations.push(Ri.Parse(ei))
              }
            ii && ii._texture && (Ri && !Wi && ii._texture._setUniqueId(ui.internalTextureUniqueId), ii._texture.label = ui.internalTextureLabel)
          };
          return Yi.c.Parse((() => {
            let Ri = !0;
            if (ui.noMipmap && (Ri = !1), ui.mirrorPlane) {
              const ei = ii._CreateMirror(ui.name, ui.renderTargetSize, Ui, Ri);
              return ei._waitingRenderList = ui.renderList, ei.mirrorPlane = Pi.b.FromArray(ui.mirrorPlane), mi(ei), ei
            }
            if (ui.isRenderTarget && !ui.base64String) {
              let ei = null;
              if (ui.isCube) {
                if (Ui.reflectionProbes)
                  for (let ii = 0; ii < Ui.reflectionProbes.length; ii++) {
                    const ei = Ui.reflectionProbes[ii];
                    if (ei.name === ui.name) return ei.cubeTexture
                  }
              } else ei = ii._CreateRenderTargetTexture(ui.name, ui.renderTargetSize, Ui, Ri, ui._creationFlags ?? 0), ei._waitingRenderList = ui.renderList;
              return mi(ei), ei
            }
            if (ui.isVideo) {
              const Wi = ii._CreateVideoTexture(ei + (ui.url || ui.name), ei + (ui.src || ui.url), Ui, Ri, ui.invertY, ui.samplingMode, ui.settings || {});
              return mi(Wi), Wi
            } {
              let li;
              if ("string" === typeof ui.base64String && ui.base64String && !Wi) {
                const ei = {
                    buffer: ui.base64String,
                    noMipmap: !Ri,
                    invertY: ui.invertY,
                    samplingMode: ui.samplingMode,
                    useSRGBBuffer: ui._useSRGBBuffer ?? !1,
                    creationFlags: ui._creationFlags ?? 0,
                    onLoad: () => {
                      mi(li)
                    }
                  },
                  Wi = ui.base64String,
                  Gi = Wi.startsWith("data:") ? Wi.substring(5) : Wi;
                li = ii.CreateFromBase64String("", Gi, Ui, ei), li.name = ui.name
              } else {
                let Gi;
                Gi = ui.name && (ui.name.indexOf("://") > 0 || ui.name.startsWith("data:")) ? ui.name : ei + ui.name, ui.url && (ui.url.startsWith("data:") || ii.UseSerializedUrlIfAny) && (Gi = ui.url);
                const Ii = {
                  noMipmap: !Ri,
                  invertY: ui.invertY,
                  samplingMode: ui.samplingMode,
                  useSRGBBuffer: ui._useSRGBBuffer ?? !1,
                  creationFlags: ui._creationFlags ?? 0,
                  onLoad: () => {
                    mi(li)
                  },
                  internalTexture: Wi
                };
                li = new ii(Gi, Ui, Ii)
              }
              return li
            }
          }), ui, Ui)
        }
        static CreateFromBase64String(ui, Ui, ei, Ri, Wi) {
          let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii.TRILINEAR_SAMPLINGMODE;
          return new ii("data:" + Ui, ei, Ri, Wi, mi, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ui, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(ui, Ui, ei) {
          let Ri = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Wi = arguments.length > 4 ? arguments[4] : void 0,
            mi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            li = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ii.TRILINEAR_SAMPLINGMODE,
            Gi = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            Ii = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            vi = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            Si = arguments.length > 10 ? arguments[10] : void 0,
            Pi = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== ui.substring(0, 5) && (ui = "data:" + ui), new ii(ui, ei, Wi, mi, li, Gi, Ii, Ui, Ri, vi, void 0, void 0, Si, Pi)
        }
      }, (() => {
        const Wi = "function" === typeof Symbol && Symbol.metadata ? Object.create(ni[Symbol.metadata] ?? null) : void 0;
        ui = [(0, Ri.z)()], Ui = [(0, Ri.z)()], Zi = [(0, Ri.z)()], di = [(0, Ri.z)()], si = [(0, Ri.z)()], Oi = [(0, Ri.z)()], ti = [(0, Ri.z)()], Ti = [(0, Ri.z)()], qi = [(0, Ri.z)()], gi = [(0, Ri.z)()], ri = [(0, Ri.z)()], ki = [(0, Ri.z)()], ji = [(0, Ri.z)()], (0, ei.g)(ii, null, ji, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: ii => "isBlocking" in ii,
            get: ii => ii.isBlocking
          },
          metadata: Wi
        }, null, Vi), (0, ei.g)(null, null, ui, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: ii => "url" in ii,
            get: ii => ii.url,
            set: (ii, ui) => {
              ii.url = ui
            }
          },
          metadata: Wi
        }, Hi, Ei), (0, ei.g)(null, null, Ui, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: ii => "uOffset" in ii,
            get: ii => ii.uOffset,
            set: (ii, ui) => {
              ii.uOffset = ui
            }
          },
          metadata: Wi
        }, fi, Ni), (0, ei.g)(null, null, Zi, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: ii => "vOffset" in ii,
            get: ii => ii.vOffset,
            set: (ii, ui) => {
              ii.vOffset = ui
            }
          },
          metadata: Wi
        }, yi, Ki), (0, ei.g)(null, null, di, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: ii => "uScale" in ii,
            get: ii => ii.uScale,
            set: (ii, ui) => {
              ii.uScale = ui
            }
          },
          metadata: Wi
        }, ci, oi), (0, ei.g)(null, null, si, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: ii => "vScale" in ii,
            get: ii => ii.vScale,
            set: (ii, ui) => {
              ii.vScale = ui
            }
          },
          metadata: Wi
        }, Fi, xi), (0, ei.g)(null, null, Oi, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: ii => "uAng" in ii,
            get: ii => ii.uAng,
            set: (ii, ui) => {
              ii.uAng = ui
            }
          },
          metadata: Wi
        }, ai, Ai), (0, ei.g)(null, null, ti, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: ii => "vAng" in ii,
            get: ii => ii.vAng,
            set: (ii, ui) => {
              ii.vAng = ui
            }
          },
          metadata: Wi
        }, Mi, bi), (0, ei.g)(null, null, Ti, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: ii => "wAng" in ii,
            get: ii => ii.wAng,
            set: (ii, ui) => {
              ii.wAng = ui
            }
          },
          metadata: Wi
        }, Ji, wi), (0, ei.g)(null, null, qi, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ii => "uRotationCenter" in ii,
            get: ii => ii.uRotationCenter,
            set: (ii, ui) => {
              ii.uRotationCenter = ui
            }
          },
          metadata: Wi
        }, Bi, Li), (0, ei.g)(null, null, gi, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ii => "vRotationCenter" in ii,
            get: ii => ii.vRotationCenter,
            set: (ii, ui) => {
              ii.vRotationCenter = ui
            }
          },
          metadata: Wi
        }, Ci, iu), (0, ei.g)(null, null, ri, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: ii => "wRotationCenter" in ii,
            get: ii => ii.wRotationCenter,
            set: (ii, ui) => {
              ii.wRotationCenter = ui
            }
          },
          metadata: Wi
        }, uu, Uu), (0, ei.g)(null, null, ki, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: ii => "homogeneousRotationInUVTransform" in ii,
            get: ii => ii.homogeneousRotationInUVTransform,
            set: (ii, ui) => {
              ii.homogeneousRotationInUVTransform = ui
            }
          },
          metadata: Wi
        }, eu, Ru), Wi && Object.defineProperty(ii, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Wi
        })
      })(), ii.SerializeBuffers = !0, ii.ForceSerializeBuffers = !1, ii.OnTextureLoadErrorObservable = new Wi.b, ii._SerializeInternalTextureUniqueId = !1, ii._CubeTextureParser = (ii, ui, Ui) => {
        throw (0, Ii.j)("CubeTexture")
      }, ii._CreateMirror = (ii, ui, Ui, ei) => {
        throw (0, Ii.j)("MirrorTexture")
      }, ii._CreateRenderTargetTexture = (ii, ui, Ui, ei, Ri) => {
        throw (0, Ii.j)("RenderTargetTexture")
      }, ii.NEAREST_SAMPLINGMODE = 1, ii.NEAREST_NEAREST_MIPLINEAR = 8, ii.BILINEAR_SAMPLINGMODE = 2, ii.LINEAR_LINEAR_MIPNEAREST = 11, ii.TRILINEAR_SAMPLINGMODE = 3, ii.LINEAR_LINEAR_MIPLINEAR = 3, ii.NEAREST_NEAREST_MIPNEAREST = 4, ii.NEAREST_LINEAR_MIPNEAREST = 5, ii.NEAREST_LINEAR_MIPLINEAR = 6, ii.NEAREST_LINEAR = 7, ii.NEAREST_NEAREST = 1, ii.LINEAR_NEAREST_MIPNEAREST = 9, ii.LINEAR_NEAREST_MIPLINEAR = 10, ii.LINEAR_LINEAR = 2, ii.LINEAR_NEAREST = 12, ii.EXPLICIT_MODE = 0, ii.SPHERICAL_MODE = 1, ii.PLANAR_MODE = 2, ii.CUBIC_MODE = 3, ii.PROJECTION_MODE = 4, ii.SKYBOX_MODE = 5, ii.INVCUBIC_MODE = 6, ii.EQUIRECTANGULAR_MODE = 7, ii.FIXED_EQUIRECTANGULAR_MODE = 8, ii.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ii.CLAMP_ADDRESSMODE = 0, ii.WRAP_ADDRESSMODE = 1, ii.MIRROR_ADDRESSMODE = 2, ii.UseSerializedUrlIfAny = !1, ii
    })()
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);