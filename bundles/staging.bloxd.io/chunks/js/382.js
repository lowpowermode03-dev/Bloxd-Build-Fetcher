export const id = 382;
export const ids = [382];
export const modules = {
  55788: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => UC
    });
    var IC = zC(44250),
      wC = zC(44259),
      cC = zC(44068),
      gC = zC(44210),
      yC = zC(44243),
      kC = zC(44237),
      GC = zC(44120),
      vC = zC(44134),
      pC = zC(44357),
      nC = zC(44447),
      MC = zC(44317);

    function NC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const IC = FC.width,
        wC = FC.height;
      if (CC instanceof Float32Array) {
        let FC = CC.byteLength / CC.BYTES_PER_ELEMENT;
        const zC = new Uint8Array(FC);
        for (; --FC >= 0;) {
          let IC = CC[FC];
          IC < 0 ? IC = 0 : IC > 1 && (IC = 1), zC[FC] = 255 * IC
        }
        CC = zC
      }
      const cC = document.createElement("canvas");
      cC.width = IC, cC.height = wC;
      const gC = cC.getContext("2d");
      if (!gC) return null;
      const yC = gC.createImageData(IC, wC);
      if (yC.data.set(CC), gC.putImageData(yC, 0, 0), zC) {
        const CC = document.createElement("canvas");
        CC.width = IC, CC.height = wC;
        const FC = CC.getContext("2d");
        return FC ? (FC.translate(0, wC), FC.scale(1, -1), FC.drawImage(cC, 0, 0), CC.toDataURL("image/png")) : null
      }
      return cC.toDataURL("image/png")
    }

    function iC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const IC = CC.getInternalTexture();
      if (!IC) return null;
      const wC = CC._readPixelsSync(FC, zC);
      return wC ? NC(wC, CC.getSize(), IC.invertY) : null
    }
    async function tC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const IC = CC.getInternalTexture();
      if (!IC) return null;
      const wC = await CC.readPixels(FC, zC);
      return wC ? NC(wC, CC.getSize(), IC.invertY) : null
    }
    var JC = zC(44575),
      fC = zC(44280);
    let UC = (() => {
      var CC;
      let FC, zC, NC, UC, SC, PC, WC, VC, aC, HC, RC, OC, bC, xC = yC.b,
        ZC = [],
        EC = [],
        QC = [],
        DC = [],
        uC = [],
        qC = [],
        dC = [],
        hC = [],
        TC = [],
        BC = [],
        XC = [],
        mC = [],
        LC = [],
        lC = [],
        eC = [],
        sC = [],
        jC = [],
        KC = [],
        YC = [],
        rC = [],
        AC = [],
        oC = [],
        CF = [],
        FF = [],
        zF = [];
      return CC = class extends xC {
        static _CreateVideoTexture(FC, zC, IC) {
          arguments.length > 5 && void 0 !== arguments[5] || CC.TRILINEAR_SAMPLINGMODE;
          throw (0, GC.k)("VideoTexture")
        }
        get noMipmap() {
          return this._noMipmap
        }
        get mimeType() {
          return this._mimeType
        }
        set isBlocking(CC) {
          this._isBlocking = CC
        }
        get isBlocking() {
          return this._isBlocking
        }
        get invertY() {
          return this._invertY
        }
        constructor(FC, zC, wC, gC) {
          let yC, kC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.TRILINEAR_SAMPLINGMODE,
            GC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            pC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
            nC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            MC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
            NC = arguments.length > 9 ? arguments[9] : void 0,
            iC = arguments.length > 10 ? arguments[10] : void 0,
            tC = arguments.length > 11 ? arguments[11] : void 0,
            fC = arguments.length > 12 ? arguments[12] : void 0,
            UC = arguments.length > 13 ? arguments[13] : void 0;
          super(zC), this.url = ((0, IC.j)(this, ZC), (0, IC.j)(this, EC, null)), this.uOffset = ((0, IC.j)(this, QC), (0, IC.j)(this, DC, 0)), this.vOffset = ((0, IC.j)(this, uC), (0, IC.j)(this, qC, 0)), this.uScale = ((0, IC.j)(this, dC), (0, IC.j)(this, hC, 1)), this.vScale = ((0, IC.j)(this, TC), (0, IC.j)(this, BC, 1)), this.uAng = ((0, IC.j)(this, XC), (0, IC.j)(this, mC, 0)), this.vAng = ((0, IC.j)(this, LC), (0, IC.j)(this, lC, 0)), this.wAng = ((0, IC.j)(this, eC), (0, IC.j)(this, sC, 0)), this.uRotationCenter = ((0, IC.j)(this, jC), (0, IC.j)(this, KC, .5)), this.vRotationCenter = ((0, IC.j)(this, YC), (0, IC.j)(this, rC, .5)), this.wRotationCenter = ((0, IC.j)(this, AC), (0, IC.j)(this, oC, .5)), this.homogeneousRotationInUVTransform = ((0, IC.j)(this, CF), (0, IC.j)(this, FF, !1)), this.inspectableCustomProperties = ((0, IC.j)(this, zF), null), this._noMipmap = !1, this._invertY = !1, this._rowGenerationMatrix = null, this._cachedTextureMatrix = null, this._projectionModeMatrix = null, this._t0 = null, this._t1 = null, this._t2 = null, this._cachedUOffset = -1, this._cachedVOffset = -1, this._cachedUScale = 0, this._cachedVScale = 0, this._cachedUAng = -1, this._cachedVAng = -1, this._cachedWAng = -1, this._cachedReflectionProjectionMatrixId = -1, this._cachedURotationCenter = -1, this._cachedVRotationCenter = -1, this._cachedWRotationCenter = -1, this._cachedHomogeneousRotationInUVTransform = !1, this._cachedIdentity3x2 = !0, this._cachedReflectionTextureMatrix = null, this._cachedReflectionUOffset = -1, this._cachedReflectionVOffset = -1, this._cachedReflectionUScale = 0, this._cachedReflectionVScale = 0, this._cachedReflectionCoordinatesMode = -1, this._buffer = null, this._deleteBuffer = !1, this._format = null, this._delayedOnLoad = null, this._delayedOnError = null, this.onLoadObservable = new cC.b, this._isBlocking = !0, this.name = FC || "", this.url = FC;
          let SC = !1,
            PC = null,
            WC = !0;
          "object" === typeof wC && null !== wC ? (yC = wC.noMipmap ?? !1, gC = wC.invertY ?? !JC.e, kC = wC.samplingMode ?? CC.TRILINEAR_SAMPLINGMODE, GC = wC.onLoad ?? null, pC = wC.onError ?? null, nC = wC.buffer ?? null, MC = wC.deleteBuffer ?? !1, NC = wC.format, iC = wC.mimeType, tC = wC.loaderOptions, fC = wC.creationFlags, SC = wC.useSRGBBuffer ?? !1, PC = wC.internalTexture ?? null, WC = wC.gammaSpace ?? WC, UC = wC.forcedExtension ?? UC) : yC = !!wC, this._gammaSpace = WC, this._noMipmap = yC, this._invertY = void 0 === gC ? !JC.e : gC, this._initialSamplingMode = kC, this._buffer = nC, this._deleteBuffer = MC, this._mimeType = iC, this._loaderOptions = tC, this._creationFlags = fC, this._useSRGBBuffer = SC, this._forcedExtension = UC, void 0 !== NC && (this._format = NC);
          const VC = this.gzC(),
            aC = this._getEngine();
          if (!aC) return;
          aC.onBeforeTextureInitObservable.notifyObservers(this);
          const HC = () => {
              this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this._texture._cachedWrapV, this._texture._cachedWrapV = null), null !== this._texture._cachedWrapR && (this.wrapR = this._texture._cachedWrapR, this._texture._cachedWrapR = null)), this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), GC && GC(), !this.isBlocking && VC && VC.resetCachedMaterial()
            },
            RC = (FC, zC) => {
              this._loadingError = !0, this._errorObject = {
                message: FC,
                exception: zC
              }, pC && pC(FC, zC), CC.OnTextureLoadErrorObservable.notifyObservers(this)
            };
          if (!this.url && !PC) return this._delayedOnLoad = HC, void(this._delayedOnError = RC);
          if (this._texture = PC ?? this._getFromCache(this.url, yC, kC, this._invertY, SC, this.isCube), this._texture)
            if (this._texture.isReady) vC.d.SetImmediate((() => HC()));
            else {
              const CC = this._texture.onLoadedObservable.add(HC);
              this._texture.onErrorObservable.add((FC => {
                RC(FC.message, FC.exception), this._texture?.onLoadedObservable.remove(CC)
              }))
            }
          else if (VC && VC.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = HC, this._delayedOnError = RC;
          else {
            try {
              this._texture = aC.createTexture(this.url, yC, this._invertY, VC, kC, HC, RC, this._buffer, void 0, this._format, this._forcedExtension, iC, tC, fC, SC)
            } catch (OC) {
              throw RC("error loading", OC), OC
            }
            MC && (this._buffer = null)
          }
        }
        updateURL(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            zC = arguments.length > 2 ? arguments[2] : void 0,
            IC = arguments.length > 3 ? arguments[3] : void 0;
          this.url && (this.releaseInternalTexture(), this.gzC().markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = CC), this.url = CC, this._buffer = FC, this._forcedExtension = IC, this.delayLoadState = 4;
          const wC = this._delayedOnLoad;
          this._delayedOnLoad = () => {
            wC ? wC() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), zC && zC()
          }, this.delayLoad()
        }
        delayLoad() {
          if (4 !== this.delayLoadState) return;
          const CC = this.gzC();
          if (!CC) return;
          let FC = this.url;
          !FC && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (FC = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(FC, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayedOnLoad && (this._texture.isReady ? vC.d.SetImmediate(this._delayedOnLoad) : this._texture.onLoadedObservable.add(this._delayedOnLoad)) : (this._texture = CC.AJ().createTexture(FC, this._noMipmap, this._invertY, CC, this.samplingMode, this._delayedOnLoad, this._delayedOnError, this._buffer, null, this._format, this._forcedExtension, this._mimeType, this._loaderOptions, this._creationFlags, this._useSRGBBuffer), this._deleteBuffer && (this._buffer = null)), this._delayedOnLoad = null, this._delayedOnError = null
        }
        _prepareRowForTextureGeneration(CC, FC, zC, IC) {
          CC *= this._cachedUScale, FC *= this._cachedVScale, CC -= this.uRotationCenter * this._cachedUScale, FC -= this.vRotationCenter * this._cachedVScale, zC -= this.wRotationCenter, gC.j.TransformCoordinatesFromFloatsToRef(CC, FC, zC, this._rowGenerationMatrix, IC), IC.x += this.uRotationCenter * this._cachedUScale + this._cachedUOffset, IC.y += this.vRotationCenter * this._cachedVScale + this._cachedVOffset, IC.z += this.wRotationCenter
        }
        getTextureMatrix() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
          if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * CC === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && this.uRotationCenter === this._cachedURotationCenter && this.vRotationCenter === this._cachedVRotationCenter && this.wRotationCenter === this._cachedWRotationCenter && this.homogeneousRotationInUVTransform === this._cachedHomogeneousRotationInUVTransform) return this._cachedTextureMatrix;
          this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * CC, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this.uRotationCenter, this._cachedVRotationCenter = this.vRotationCenter, this._cachedWRotationCenter = this.wRotationCenter, this._cachedHomogeneousRotationInUVTransform = this.homogeneousRotationInUVTransform, this._cachedTextureMatrix && this._rowGenerationMatrix || (this._cachedTextureMatrix = gC.d.Zero(), this._rowGenerationMatrix = new gC.d, this._t0 = gC.j.Zero(), this._t1 = gC.j.Zero(), this._t2 = gC.j.Zero()), gC.d.RotationYawPitchRollToRef(this.vAng, this.uAng, this.wAng, this._rowGenerationMatrix), this.homogeneousRotationInUVTransform ? (gC.d.TranslationToRef(-this._cachedURotationCenter, -this._cachedVRotationCenter, -this._cachedWRotationCenter, gC.h.Matrix[0]), gC.d.TranslationToRef(this._cachedURotationCenter, this._cachedVRotationCenter, this._cachedWRotationCenter, gC.h.Matrix[1]), gC.d.ScalingToRef(this._cachedUScale, this._cachedVScale, 0, gC.h.Matrix[2]), gC.d.TranslationToRef(this._cachedUOffset, this._cachedVOffset, 0, gC.h.Matrix[3]), gC.h.Matrix[0].multiplyToRef(this._rowGenerationMatrix, this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gC.h.Matrix[1], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gC.h.Matrix[2], this._cachedTextureMatrix), this._cachedTextureMatrix.multiplyToRef(gC.h.Matrix[3], this._cachedTextureMatrix), this._cachedTextureMatrix.setRowFromFloats(2, this._cachedTextureMatrix.m[12], this._cachedTextureMatrix.m[13], this._cachedTextureMatrix.m[14], 1)) : (this._prepareRowForTextureGeneration(0, 0, 0, this._t0), this._prepareRowForTextureGeneration(1, 0, 0, this._t1), this._prepareRowForTextureGeneration(0, 1, 0, this._t2), this._t1.subtractInPlace(this._t0), this._t2.subtractInPlace(this._t0), gC.d.FromValuesToRef(this._t1.x, this._t1.y, this._t1.z, 0, this._t2.x, this._t2.y, this._t2.z, 0, this._t0.x, this._t0.y, this._t0.z, 0, 0, 0, 0, 1, this._cachedTextureMatrix));
          const FC = this.gzC();
          if (!FC) return this._cachedTextureMatrix;
          const zC = this._cachedIdentity3x2;
          return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && zC !== this._cachedIdentity3x2 && FC.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))), this._cachedTextureMatrix
        }
        getReflectionTextureMatrix() {
          const FC = this.gzC();
          if (!FC) return this._cachedReflectionTextureMatrix;
          if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
            if (this.coordinatesMode !== CC.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
            if (this._cachedReflectionProjectionMatrixId === FC.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
          }
          this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = gC.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = gC.d.Zero());
          const zC = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
          switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode) {
            case CC.PLANAR_MODE:
              gC.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = this.vOffset;
              break;
            case CC.PROJECTION_MODE: {
              gC.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
              const CC = FC.getProjectionMatrix();
              this._cachedReflectionProjectionMatrixId = CC.updateFlag, CC.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
              break
            }
            default:
              gC.d.IdentityToRef(this._cachedReflectionTextureMatrix)
          }
          return zC && FC.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))), this._cachedReflectionTextureMatrix
        }
        clone() {
          const FC = {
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
          return fC.d.Clone((() => new CC(this._texture ? this._texture.url : null, this.gzC(), FC)), this)
        }
        serialize() {
          const FC = this.name;
          CC.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
          const zC = super.serialize(CC._SerializeInternalTextureUniqueId);
          if (!zC) return null;
          if (CC.SerializeBuffers || CC.ForceSerializeBuffers)
            if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) zC.base64String = this._buffer, zC.name = zC.name.replace("data:", "");
            else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
            const CC = this.mimeType || "image/png";
            zC.base64String = `data:${CC};base64,${(0,MC.h)(this._buffer)}`
          } else(CC.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (zC.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? iC(this) : tC(this));
          return zC.invertY = this._invertY, zC.samplingMode = this.samplingMode, zC._creationFlags = this._creationFlags, zC._useSRGBBuffer = this._useSRGBBuffer, CC._SerializeInternalTextureUniqueId && (zC.internalTextureUniqueId = this._texture?.uniqueId), zC.internalTextureLabel = this._texture?.label, zC.noMipmap = this._noMipmap, this.name = FC, zC
        }
        getClassName() {
          return "Texture"
        }
        dispose() {
          super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
        }
        static Parse(FC, zC, IC) {
          if (FC.customType) {
            const CC = pC.d.Instantiate(FC.customType).Parse(FC, zC, IC);
            return FC.samplingMode && CC.updateSamplingMode && CC._samplingMode && CC._samplingMode !== FC.samplingMode && CC.updateSamplingMode(FC.samplingMode), CC
          }
          if (FC.isCube && !FC.isRenderTarget) return CC._CubeTextureParser(FC, zC, IC);
          const wC = void 0 !== FC.internalTextureUniqueId;
          if (!FC.name && !FC.isRenderTarget && !wC) return null;
          let cC;
          if (wC) {
            const CC = zC.AJ().getLoadedTexturesCache();
            for (const zC of CC)
              if (zC.uniqueId === FC.internalTextureUniqueId) {
                cC = zC;
                break
              }
          }
          const gC = CC => {
            if (CC && CC._texture && (CC._texture._cachedWrapU = null, CC._texture._cachedWrapV = null, CC._texture._cachedWrapR = null), FC.samplingMode) {
              const zC = FC.samplingMode;
              CC && CC.samplingMode !== zC && CC.updateSamplingMode(zC)
            }
            if (CC && FC.animations)
              for (let zC = 0; zC < FC.animations.length; zC++) {
                const IC = FC.animations[zC],
                  wC = (0, kC.b)("BABYLON.Animation");
                wC && CC.animations.push(wC.Parse(IC))
              }
            CC && CC._texture && (wC && !cC && CC._texture._setUniqueId(FC.internalTextureUniqueId), CC._texture.label = FC.internalTextureLabel)
          };
          return fC.d.Parse((() => {
            let wC = !0;
            if (FC.noMipmap && (wC = !1), FC.mirrorPlane) {
              const IC = CC._CreateMirror(FC.name, FC.renderTargetSize, zC, wC);
              return IC._waitingRenderList = FC.renderList, IC.mirrorPlane = nC.c.FromArray(FC.mirrorPlane), gC(IC), IC
            }
            if (FC.isRenderTarget && !FC.base64String) {
              let IC = null;
              if (FC.isCube) {
                if (zC.reflectionProbes)
                  for (let CC = 0; CC < zC.reflectionProbes.length; CC++) {
                    const IC = zC.reflectionProbes[CC];
                    if (IC.name === FC.name) return IC.cubeTexture
                  }
              } else IC = CC._CreateRenderTargetTexture(FC.name, FC.renderTargetSize, zC, wC, FC._creationFlags ?? 0), IC._waitingRenderList = FC.renderList;
              return gC(IC), IC
            }
            if (FC.isVideo) {
              const cC = CC._CreateVideoTexture(IC + (FC.url || FC.name), IC + (FC.src || FC.url), zC, wC, FC.invertY, FC.samplingMode, FC.settings || {});
              return gC(cC), cC
            } {
              let yC;
              if ("string" === typeof FC.base64String && FC.base64String && !cC) {
                const IC = {
                    buffer: FC.base64String,
                    noMipmap: !wC,
                    invertY: FC.invertY,
                    samplingMode: FC.samplingMode,
                    useSRGBBuffer: FC._useSRGBBuffer ?? !1,
                    creationFlags: FC._creationFlags ?? 0,
                    onLoad: () => {
                      gC(yC)
                    }
                  },
                  cC = FC.base64String,
                  kC = cC.startsWith("data:") ? cC.substring(5) : cC;
                yC = CC.CreateFromBase64String("", kC, zC, IC), yC.name = FC.name
              } else {
                let kC;
                kC = FC.name && (FC.name.indexOf("://") > 0 || FC.name.startsWith("data:")) ? FC.name : IC + FC.name, FC.url && (FC.url.startsWith("data:") || CC.UseSerializedUrlIfAny) && (kC = FC.url);
                const GC = {
                  noMipmap: !wC,
                  invertY: FC.invertY,
                  samplingMode: FC.samplingMode,
                  useSRGBBuffer: FC._useSRGBBuffer ?? !1,
                  creationFlags: FC._creationFlags ?? 0,
                  onLoad: () => {
                    gC(yC)
                  },
                  internalTexture: cC
                };
                yC = new CC(kC, zC, GC)
              }
              return yC
            }
          }), FC, zC)
        }
        static CreateFromBase64String(FC, zC, IC, wC, cC) {
          let gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC.TRILINEAR_SAMPLINGMODE;
          return new CC("data:" + zC, IC, wC, cC, gC, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, FC, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0, void 0, arguments.length > 9 ? arguments[9] : void 0, arguments.length > 10 ? arguments[10] : void 0)
        }
        static LoadFromDataString(FC, zC, IC) {
          let wC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            cC = arguments.length > 4 ? arguments[4] : void 0,
            gC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            yC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : CC.TRILINEAR_SAMPLINGMODE,
            kC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
            GC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
            pC = arguments.length > 10 ? arguments[10] : void 0,
            nC = arguments.length > 11 ? arguments[11] : void 0;
          return "data:" !== FC.substring(0, 5) && (FC = "data:" + FC), new CC(FC, IC, cC, gC, yC, kC, GC, zC, wC, vC, void 0, void 0, pC, nC)
        }
      }, (() => {
        const cC = "function" === typeof Symbol && Symbol.metadata ? Object.create(xC[Symbol.metadata] ?? null) : void 0;
        FC = [(0, wC.x)()], zC = [(0, wC.x)()], NC = [(0, wC.x)()], UC = [(0, wC.x)()], SC = [(0, wC.x)()], PC = [(0, wC.x)()], WC = [(0, wC.x)()], VC = [(0, wC.x)()], aC = [(0, wC.x)()], HC = [(0, wC.x)()], RC = [(0, wC.x)()], OC = [(0, wC.x)()], bC = [(0, wC.x)()], (0, IC.h)(CC, null, bC, {
          kind: "getter",
          name: "isBlocking",
          static: !1,
          private: !1,
          access: {
            has: CC => "isBlocking" in CC,
            get: CC => CC.isBlocking
          },
          metadata: cC
        }, null, ZC), (0, IC.h)(null, null, FC, {
          kind: "field",
          name: "url",
          static: !1,
          private: !1,
          access: {
            has: CC => "url" in CC,
            get: CC => CC.url,
            set: (CC, FC) => {
              CC.url = FC
            }
          },
          metadata: cC
        }, EC, QC), (0, IC.h)(null, null, zC, {
          kind: "field",
          name: "uOffset",
          static: !1,
          private: !1,
          access: {
            has: CC => "uOffset" in CC,
            get: CC => CC.uOffset,
            set: (CC, FC) => {
              CC.uOffset = FC
            }
          },
          metadata: cC
        }, DC, uC), (0, IC.h)(null, null, NC, {
          kind: "field",
          name: "vOffset",
          static: !1,
          private: !1,
          access: {
            has: CC => "vOffset" in CC,
            get: CC => CC.vOffset,
            set: (CC, FC) => {
              CC.vOffset = FC
            }
          },
          metadata: cC
        }, qC, dC), (0, IC.h)(null, null, UC, {
          kind: "field",
          name: "uScale",
          static: !1,
          private: !1,
          access: {
            has: CC => "uScale" in CC,
            get: CC => CC.uScale,
            set: (CC, FC) => {
              CC.uScale = FC
            }
          },
          metadata: cC
        }, hC, TC), (0, IC.h)(null, null, SC, {
          kind: "field",
          name: "vScale",
          static: !1,
          private: !1,
          access: {
            has: CC => "vScale" in CC,
            get: CC => CC.vScale,
            set: (CC, FC) => {
              CC.vScale = FC
            }
          },
          metadata: cC
        }, BC, XC), (0, IC.h)(null, null, PC, {
          kind: "field",
          name: "uAng",
          static: !1,
          private: !1,
          access: {
            has: CC => "uAng" in CC,
            get: CC => CC.uAng,
            set: (CC, FC) => {
              CC.uAng = FC
            }
          },
          metadata: cC
        }, mC, LC), (0, IC.h)(null, null, WC, {
          kind: "field",
          name: "vAng",
          static: !1,
          private: !1,
          access: {
            has: CC => "vAng" in CC,
            get: CC => CC.vAng,
            set: (CC, FC) => {
              CC.vAng = FC
            }
          },
          metadata: cC
        }, lC, eC), (0, IC.h)(null, null, VC, {
          kind: "field",
          name: "wAng",
          static: !1,
          private: !1,
          access: {
            has: CC => "wAng" in CC,
            get: CC => CC.wAng,
            set: (CC, FC) => {
              CC.wAng = FC
            }
          },
          metadata: cC
        }, sC, jC), (0, IC.h)(null, null, aC, {
          kind: "field",
          name: "uRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: CC => "uRotationCenter" in CC,
            get: CC => CC.uRotationCenter,
            set: (CC, FC) => {
              CC.uRotationCenter = FC
            }
          },
          metadata: cC
        }, KC, YC), (0, IC.h)(null, null, HC, {
          kind: "field",
          name: "vRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: CC => "vRotationCenter" in CC,
            get: CC => CC.vRotationCenter,
            set: (CC, FC) => {
              CC.vRotationCenter = FC
            }
          },
          metadata: cC
        }, rC, AC), (0, IC.h)(null, null, RC, {
          kind: "field",
          name: "wRotationCenter",
          static: !1,
          private: !1,
          access: {
            has: CC => "wRotationCenter" in CC,
            get: CC => CC.wRotationCenter,
            set: (CC, FC) => {
              CC.wRotationCenter = FC
            }
          },
          metadata: cC
        }, oC, CF), (0, IC.h)(null, null, OC, {
          kind: "field",
          name: "homogeneousRotationInUVTransform",
          static: !1,
          private: !1,
          access: {
            has: CC => "homogeneousRotationInUVTransform" in CC,
            get: CC => CC.homogeneousRotationInUVTransform,
            set: (CC, FC) => {
              CC.homogeneousRotationInUVTransform = FC
            }
          },
          metadata: cC
        }, FF, zF), cC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cC
        })
      })(), CC.SerializeBuffers = !0, CC.ForceSerializeBuffers = !1, CC.OnTextureLoadErrorObservable = new cC.b, CC._SerializeInternalTextureUniqueId = !1, CC._CubeTextureParser = (CC, FC, zC) => {
        throw (0, GC.k)("CubeTexture")
      }, CC._CreateMirror = (CC, FC, zC, IC) => {
        throw (0, GC.k)("MirrorTexture")
      }, CC._CreateRenderTargetTexture = (CC, FC, zC, IC, wC) => {
        throw (0, GC.k)("RenderTargetTexture")
      }, CC.NEAREST_SAMPLINGMODE = 1, CC.NEAREST_NEAREST_MIPLINEAR = 8, CC.BILINEAR_SAMPLINGMODE = 2, CC.LINEAR_LINEAR_MIPNEAREST = 11, CC.TRILINEAR_SAMPLINGMODE = 3, CC.LINEAR_LINEAR_MIPLINEAR = 3, CC.NEAREST_NEAREST_MIPNEAREST = 4, CC.NEAREST_LINEAR_MIPNEAREST = 5, CC.NEAREST_LINEAR_MIPLINEAR = 6, CC.NEAREST_LINEAR = 7, CC.NEAREST_NEAREST = 1, CC.LINEAR_NEAREST_MIPNEAREST = 9, CC.LINEAR_NEAREST_MIPLINEAR = 10, CC.LINEAR_LINEAR = 2, CC.LINEAR_NEAREST = 12, CC.EXPLICIT_MODE = 0, CC.SPHERICAL_MODE = 1, CC.PLANAR_MODE = 2, CC.CUBIC_MODE = 3, CC.PROJECTION_MODE = 4, CC.SKYBOX_MODE = 5, CC.INVCUBIC_MODE = 6, CC.EQUIRECTANGULAR_MODE = 7, CC.FIXED_EQUIRECTANGULAR_MODE = 8, CC.FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, CC.CLAMP_ADDRESSMODE = 0, CC.WRAP_ADDRESSMODE = 1, CC.MIRROR_ADDRESSMODE = 2, CC.UseSerializedUrlIfAny = !1, CC
    })()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);