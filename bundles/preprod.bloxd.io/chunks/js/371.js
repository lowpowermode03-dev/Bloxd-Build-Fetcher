export const id = 371;
export const ids = [371];
export const modules = {
  55555: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _ENVTextureLoader: () => BZ
    });
    var aZ = QZ(43920),
      sZ = QZ(43968),
      GZ = QZ(43990),
      pZ = QZ(43961),
      yZ = QZ(43814),
      rZ = QZ(44006),
      NZ = (QZ(44105), QZ(44015)),
      gZ = QZ(44115),
      IZ = QZ(43819),
      CZ = QZ(43830),
      KZ = QZ(44024),
      vZ = QZ(44045),
      uZ = QZ(43998),
      qZ = QZ(43878),
      zZ = QZ(55561);
    let hZ = (() => {
        var ZZ;
        let fZ, GZ, pZ, yZ, rZ, CZ, qZ, hZ, oZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ = [],
          MZ = [],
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
          Qf = [],
          af = [],
          sf = [];
        return ZZ = class {
          static get ForceGLSL() {
            return zZ.h.ForceGLSL
          }
          static set ForceGLSL(ZZ) {
            zZ.h.ForceGLSL = ZZ
          }
          static RegisterShaderCodeProcessing(ZZ, fZ) {
            zZ.h.RegisterShaderCodeProcessing(ZZ, fZ)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ZZ) {
            this._effectWrapper.name = ZZ
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ZZ) {
            this._effectWrapper.alphaMode = ZZ
          }
          get samples() {
            return this._samples
          }
          set samples(ZZ) {
            this._samples = Math.min(ZZ, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ZZ => {
              ZZ.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ZZ) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ZZ && (this._onActivateObserver = this.onActivateObservable.add(ZZ))
          }
          set onSizeChanged(ZZ) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ZZ)
          }
          set onApply(ZZ) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ZZ)
          }
          set onBeforeRender(ZZ) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ZZ)
          }
          set onAfterRender(ZZ) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ZZ)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ZZ) {
            this._forcedOutputTexture = ZZ
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this._camera
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.copyFromFloats(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(fZ, QZ, aZ, GZ, pZ, yZ) {
            let rZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              CZ = arguments.length > 7 ? arguments[7] : void 0,
              KZ = arguments.length > 8 ? arguments[8] : void 0,
              vZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              uZ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              qZ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              hZ = arguments.length > 12 ? arguments[12] : void 0,
              oZ = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              JZ = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              cZ = arguments.length > 15 ? arguments[15] : void 0,
              bZ = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, NZ.i)(this, eZ), null), this.uniqueId = (0, NZ.i)(this, MZ, void 0), this.width = ((0, NZ.i)(this, XZ), (0, NZ.i)(this, dZ, -1)), this.height = ((0, NZ.i)(this, EZ), (0, NZ.i)(this, tZ, -1)), this.nodeMaterialSource = ((0, NZ.i)(this, iZ), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, NZ.i)(this, HZ, void 0), this.clearColor = ((0, NZ.i)(this, PZ), (0, NZ.i)(this, UZ, void 0)), this.autoClear = ((0, NZ.i)(this, kZ), (0, NZ.i)(this, VZ, !0)), this.forceAutoClearInAlphaMode = ((0, NZ.i)(this, DZ), (0, NZ.i)(this, YZ, !1)), this.alphaConstants = ((0, NZ.i)(this, OZ), (0, NZ.i)(this, FZ, void 0)), this.animations = ((0, NZ.i)(this, TZ), []), this.enablePixelPerfectMode = (0, NZ.i)(this, RZ, !1), this.forceFullscreenViewport = ((0, NZ.i)(this, mZ), (0, NZ.i)(this, lZ, !0)), this.inspectableCustomProperties = (0, NZ.i)(this, xZ), this.scaleMode = (0, NZ.i)(this, wZ, 1), this.alwaysForcePOT = ((0, NZ.i)(this, jZ), (0, NZ.i)(this, BZ, !1)), this._samples = ((0, NZ.i)(this, Zf), (0, NZ.i)(this, ff, 1)), this.adaptScaleToCurrentViewport = ((0, NZ.i)(this, Qf), (0, NZ.i)(this, af, !1)), this.doNotSerialize = ((0, NZ.i)(this, sf), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new gZ.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new sZ.j(1, 1), this._texelSize = sZ.j.Zero(), this.onActivateObservable = new IZ.e, this.onSizeChangedObservable = new IZ.e, this.onApplyObservable = new IZ.e, this.onBeforeRenderObservable = new IZ.e, this.onAfterRenderObservable = new IZ.e, this.SfZ = new IZ.e, nZ();
            let AZ, WZ = 1,
              SZ = null;
            if (aZ && !Array.isArray(aZ)) {
              const ZZ = aZ;
              aZ = ZZ.uniforms ?? null, GZ = ZZ.samplers ?? null, WZ = ZZ.size ?? 1, yZ = ZZ.camera ?? null, rZ = ZZ.samplingMode ?? 1, CZ = ZZ.engine, KZ = ZZ.reusable, vZ = Array.isArray(ZZ.defines) ? ZZ.defines.join("\n") : ZZ.defines ?? null, uZ = ZZ.textureType ?? 0, qZ = ZZ.vertexUrl ?? "postprocess", hZ = ZZ.indexParameters, oZ = ZZ.blockCompilation ?? !1, JZ = ZZ.textureFormat ?? 5, cZ = ZZ.shaderLanguage ?? 0, SZ = ZZ.uniformBuffers ?? null, bZ = ZZ.extraInitializations, AZ = ZZ.effectWrapper
            } else pZ && (WZ = "number" === typeof pZ ? pZ : {
              width: pZ.width,
              height: pZ.height
            });
            if (this._useExistingThinPostProcess = !!AZ, this._effectWrapper = AZ ?? new zZ.h({
                name: fZ,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: QZ,
                engine: CZ || yZ?.WfZ().qJ(),
                uniforms: aZ,
                samplers: GZ,
                uniformBuffers: SZ,
                defines: vZ,
                vertexUrl: qZ,
                indexParameters: hZ,
                blockCompilation: !0,
                shaderLanguage: cZ,
                extraInitializations: void 0
              }), this.name = fZ, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != yZ ? (this._camera = yZ, this._scene = yZ.WfZ(), yZ.attachPostProcess(this), this._engine = this._scene.qJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : CZ && (this._engine = CZ, this._engine.postProcesses.push(this)), this._options = WZ, this.renderTargetSamplingMode = rZ || 1, this._reusable = KZ || !1, this._textureType = uZ, this._textureFormat = JZ, this._shaderLanguage = cZ || 0, this._samplers = GZ || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = QZ, this._vertexUrl = qZ, this._parameters = aZ || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = SZ || [], this._indexParameters = hZ, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const fZ = [];
              this._gatherImports(this._engine.isWebGPU && !ZZ.ForceGLSL, fZ), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(oZ, vZ, bZ, fZ)
            }
          }
          _gatherImports() {
            let ZZ = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ZZ.push(Promise.all([QZ.e(394).then((() => QZ(67e3)))])) : ZZ.push(Promise.all([QZ.e(395).then((() => QZ(67007)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          qJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ZZ) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ZZ, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new gZ.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              aZ = arguments.length > 3 ? arguments[3] : void 0,
              sZ = arguments.length > 4 ? arguments[4] : void 0,
              GZ = arguments.length > 5 ? arguments[5] : void 0,
              pZ = arguments.length > 6 ? arguments[6] : void 0,
              yZ = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let sZ = 0; sZ < this._textureCache.length; sZ++)
              if (this._textureCache[sZ].texture.width === ZZ.width && this._textureCache[sZ].texture.height === ZZ.height && this._textureCache[sZ].postProcessChannel === QZ && this._textureCache[sZ].texture._generateDepthBuffer === fZ.generateDepthBuffer && this._textureCache[sZ].texture.samples === fZ.samples) return this._textureCache[sZ].texture;
            const aZ = this._engine.createRenderTargetTexture(ZZ, fZ);
            return this._textureCache.push({
              texture: aZ,
              postProcessChannel: QZ,
              lastUsedRenderId: -1
            }), aZ
          }
          _flushTextureCache() {
            const ZZ = this._renderId;
            for (let fZ = this._textureCache.length - 1; fZ >= 0; fZ--)
              if (ZZ - this._textureCache[fZ].lastUsedRenderId > 100) {
                let ZZ = !1;
                for (let QZ = 0; QZ < this._textures.length; QZ++)
                  if (this._textures.data[QZ] === this._textureCache[fZ].texture) {
                    ZZ = !0;
                    break
                  } ZZ || (this._textureCache[fZ].texture.dispose(), this._textureCache.splice(fZ, 1))
              }
          }
          resize(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ZZ, this.height = fZ;
            let GZ = null;
            if (QZ)
              for (let rZ = 0; rZ < QZ._postProcesses.length; rZ++)
                if (null !== QZ._postProcesses[rZ]) {
                  GZ = QZ._postProcesses[rZ];
                  break
                } const pZ = {
                width: this.width,
                height: this.height
              },
              yZ = {
                generateMipMaps: aZ,
                generateDepthBuffer: sZ || GZ === this,
                generateStencilBuffer: (sZ || GZ === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(pZ, yZ, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(pZ, yZ, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ZZ;
            if (this._shareOutputWithPostProcess) ZZ = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ZZ = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let fZ;
              ZZ = this.inputTexture;
              for (let QZ = 0; QZ < this._textureCache.length; QZ++)
                if (this._textureCache[QZ].texture === ZZ) {
                  fZ = this._textureCache[QZ];
                  break
                } fZ && (fZ.lastUsedRenderId = this._renderId)
            }
            return ZZ
          }
          activate(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              QZ = arguments.length > 2 ? arguments[2] : void 0;
            const sZ = null === ZZ || void 0 !== ZZ.cameraRigMode ? ZZ || this._camera : null,
              GZ = sZ?.WfZ() ?? ZZ,
              pZ = GZ.qJ(),
              yZ = pZ.getCaps().maxTextureSize,
              rZ = (fZ ? fZ.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              NZ = (fZ ? fZ.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let gZ = this._options.width || rZ,
              IZ = this._options.height || NZ;
            const CZ = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let KZ = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ZZ = pZ.currentViewport;
                ZZ && (gZ *= ZZ.width, IZ *= ZZ.height)
              }(CZ || this.alwaysForcePOT) && (this._options.width || (gZ = pZ.needPOTTextures ? (0, aZ.h)(gZ, yZ, this.scaleMode) : gZ), this._options.height || (IZ = pZ.needPOTTextures ? (0, aZ.h)(IZ, yZ, this.scaleMode) : IZ)), this.width === gZ && this.height === IZ && (KZ = this._getTarget()) || this.resize(gZ, IZ, sZ, CZ, QZ), this._textures.forEach((ZZ => {
                ZZ.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ZZ, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return KZ || (KZ = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(rZ / gZ, NZ / IZ), this._engine.bindFramebuffer(KZ, 0, rZ, NZ, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(KZ, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(sZ), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : GZ.clearColor, GZ._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), KZ
          }
          get isSupported() {
            return this._effectWrapper.drawWrapper.effect.isSupported
          }
          get aspectRatio() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
          }
          isReady() {
            return this._effectWrapper.isReady()
          }
          apply() {
            if (!this._effectWrapper.isReady()) return null;
            let ZZ;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.qJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ZZ = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ZZ?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ZZ = this._textureCache.length - 1; ZZ >= 0; ZZ--) this._textureCache[ZZ].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ZZ) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ZZ.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ZZ) {
            let fZ;
            if (ZZ = ZZ || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (fZ = this._parentContainer.postProcesses.indexOf(this), fZ > -1 && this._parentContainer.postProcesses.splice(fZ, 1), this._parentContainer = null), fZ = this._engine.postProcesses.indexOf(this), -1 !== fZ && this._engine.postProcesses.splice(fZ, 1), this.SfZ.notifyObservers(), ZZ) {
              if (ZZ.detachPostProcess(this), fZ = ZZ._postProcesses.indexOf(this), 0 === fZ && ZZ._postProcesses.length > 0) {
                const ZZ = this._camera._getFirstPostProcess();
                ZZ && ZZ.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ZZ = vZ.b.Serialize(this),
              fZ = this.getCamera() || this._scene && this._scene.activeCamera;
            return ZZ.customType = "BABYLON." + this.getClassName(), ZZ.cameraId = fZ ? fZ.id : null, ZZ.reusable = this._reusable, ZZ.textureType = this._textureType, ZZ.fragmentUrl = this._fragmentUrl, ZZ.parameters = this._parameters, ZZ.samplers = this._samplers, ZZ.uniformBuffers = this._uniformBuffers, ZZ.options = this._options, ZZ.defines = this._postProcessDefines, ZZ.textureFormat = this._textureFormat, ZZ.vertexUrl = this._vertexUrl, ZZ.indexParameters = this._indexParameters, ZZ
          }
          clone() {
            const fZ = this.serialize();
            fZ._engine = this._engine, fZ.cameraId = null;
            const QZ = ZZ.Parse(fZ, this._scene, "");
            return QZ ? (QZ.onActivateObservable = this.onActivateObservable.clone(), QZ.onSizeChangedObservable = this.onSizeChangedObservable.clone(), QZ.onApplyObservable = this.onApplyObservable.clone(), QZ.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), QZ.onAfterRenderObservable = this.onAfterRenderObservable.clone(), QZ._prePassEffectConfiguration = this._prePassEffectConfiguration, QZ) : null
          }
          static Parse(ZZ, fZ, QZ) {
            const aZ = (0, uZ.e)(ZZ.customType);
            if (!aZ || !aZ._Parse) return null;
            const sZ = fZ ? fZ.getCameraById(ZZ.cameraId) : null;
            return aZ._Parse(ZZ, sZ, fZ, QZ)
          }
          static _Parse(fZ, QZ, aZ, sZ) {
            return vZ.b.Parse((() => new ZZ(fZ.name, fZ.fragmentUrl, fZ.parameters, fZ.samplers, fZ.options, QZ, fZ.renderTargetSamplingMode, fZ._engine, fZ.reusable, fZ.defines, fZ.textureType, fZ.vertexUrl, fZ.indexParameters, !1, fZ.textureFormat)), fZ, aZ, sZ)
          }
        }, (() => {
          const QZ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          fZ = [(0, KZ.B)()], GZ = [(0, KZ.B)()], pZ = [(0, KZ.B)()], yZ = [(0, KZ.B)()], rZ = [(0, KZ.B)()], CZ = [(0, KZ.o)()], qZ = [(0, KZ.B)()], hZ = [(0, KZ.B)()], oZ = [(0, KZ.B)()], JZ = [(0, KZ.B)()], cZ = [(0, KZ.B)()], bZ = [(0, KZ.B)()], AZ = [(0, KZ.B)()], WZ = [(0, KZ.B)()], SZ = [(0, KZ.B)("samples")], LZ = [(0, KZ.B)()], (0, NZ.h)(ZZ, null, GZ, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "name" in ZZ,
              get: ZZ => ZZ.name
            },
            metadata: QZ
          }, null, eZ), (0, NZ.h)(ZZ, null, oZ, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "alphaMode" in ZZ,
              get: ZZ => ZZ.alphaMode
            },
            metadata: QZ
          }, null, eZ), (0, NZ.h)(null, null, fZ, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "uniqueId" in ZZ,
              get: ZZ => ZZ.uniqueId,
              set: (ZZ, fZ) => {
                ZZ.uniqueId = fZ
              }
            },
            metadata: QZ
          }, MZ, XZ), (0, NZ.h)(null, null, pZ, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "width" in ZZ,
              get: ZZ => ZZ.width,
              set: (ZZ, fZ) => {
                ZZ.width = fZ
              }
            },
            metadata: QZ
          }, dZ, EZ), (0, NZ.h)(null, null, yZ, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "height" in ZZ,
              get: ZZ => ZZ.height,
              set: (ZZ, fZ) => {
                ZZ.height = fZ
              }
            },
            metadata: QZ
          }, tZ, iZ), (0, NZ.h)(null, null, rZ, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "renderTargetSamplingMode" in ZZ,
              get: ZZ => ZZ.renderTargetSamplingMode,
              set: (ZZ, fZ) => {
                ZZ.renderTargetSamplingMode = fZ
              }
            },
            metadata: QZ
          }, HZ, PZ), (0, NZ.h)(null, null, CZ, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "clearColor" in ZZ,
              get: ZZ => ZZ.clearColor,
              set: (ZZ, fZ) => {
                ZZ.clearColor = fZ
              }
            },
            metadata: QZ
          }, UZ, kZ), (0, NZ.h)(null, null, qZ, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "autoClear" in ZZ,
              get: ZZ => ZZ.autoClear,
              set: (ZZ, fZ) => {
                ZZ.autoClear = fZ
              }
            },
            metadata: QZ
          }, VZ, DZ), (0, NZ.h)(null, null, hZ, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "forceAutoClearInAlphaMode" in ZZ,
              get: ZZ => ZZ.forceAutoClearInAlphaMode,
              set: (ZZ, fZ) => {
                ZZ.forceAutoClearInAlphaMode = fZ
              }
            },
            metadata: QZ
          }, YZ, OZ), (0, NZ.h)(null, null, JZ, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "alphaConstants" in ZZ,
              get: ZZ => ZZ.alphaConstants,
              set: (ZZ, fZ) => {
                ZZ.alphaConstants = fZ
              }
            },
            metadata: QZ
          }, FZ, TZ), (0, NZ.h)(null, null, cZ, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "enablePixelPerfectMode" in ZZ,
              get: ZZ => ZZ.enablePixelPerfectMode,
              set: (ZZ, fZ) => {
                ZZ.enablePixelPerfectMode = fZ
              }
            },
            metadata: QZ
          }, RZ, mZ), (0, NZ.h)(null, null, bZ, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "forceFullscreenViewport" in ZZ,
              get: ZZ => ZZ.forceFullscreenViewport,
              set: (ZZ, fZ) => {
                ZZ.forceFullscreenViewport = fZ
              }
            },
            metadata: QZ
          }, lZ, xZ), (0, NZ.h)(null, null, AZ, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "scaleMode" in ZZ,
              get: ZZ => ZZ.scaleMode,
              set: (ZZ, fZ) => {
                ZZ.scaleMode = fZ
              }
            },
            metadata: QZ
          }, wZ, jZ), (0, NZ.h)(null, null, WZ, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "alwaysForcePOT" in ZZ,
              get: ZZ => ZZ.alwaysForcePOT,
              set: (ZZ, fZ) => {
                ZZ.alwaysForcePOT = fZ
              }
            },
            metadata: QZ
          }, BZ, Zf), (0, NZ.h)(null, null, SZ, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "_samples" in ZZ,
              get: ZZ => ZZ._samples,
              set: (ZZ, fZ) => {
                ZZ._samples = fZ
              }
            },
            metadata: QZ
          }, ff, Qf), (0, NZ.h)(null, null, LZ, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ZZ => "adaptScaleToCurrentViewport" in ZZ,
              get: ZZ => ZZ.adaptScaleToCurrentViewport,
              set: (ZZ, fZ) => {
                ZZ.adaptScaleToCurrentViewport = fZ
              }
            },
            metadata: QZ
          }, af, sf), QZ && Object.defineProperty(ZZ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QZ
          })
        })(), ZZ
      })(),
      oZ = !1;

    function nZ() {
      oZ || (oZ = !0, qZ.d.prototype.setTextureFromPostProcess = function(ZZ, fZ, QZ) {
        let aZ = null;
        fZ && (fZ._forcedOutputTexture ? aZ = fZ._forcedOutputTexture : fZ._textures.data[fZ._currentRenderTextureInd] && (aZ = fZ._textures.data[fZ._currentRenderTextureInd])), this._bindTexture(ZZ, aZ?.texture ?? null, QZ)
      }, qZ.d.prototype.setTextureFromPostProcessOutput = function(ZZ, fZ, QZ) {
        this._bindTexture(ZZ, fZ?._outputTexture?.texture ?? null, QZ)
      }, CZ.e.prototype.setTextureFromPostProcess = function(ZZ, fZ) {
        this._engine.setTextureFromPostProcess(this._samplers[ZZ], fZ, ZZ)
      }, CZ.e.prototype.setTextureFromPostProcessOutput = function(ZZ, fZ) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ZZ], fZ, ZZ)
      }, (0, uZ.h)("BABYLON.PostProcess", hZ))
    }
    var JZ = QZ(43838),
      cZ = QZ(55546),
      bZ = QZ(44146),
      AZ = QZ(44130),
      WZ = QZ(44155),
      SZ = QZ(43986),
      LZ = QZ(43875),
      eZ = QZ(44189);
    class MZ {
      get renderList() {
        return this._renderList
      }
      set renderList(ZZ) {
        this._renderList !== ZZ && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ZZ && (this._unObserveRenderList = (0, SZ.k)(ZZ, this._renderListHasChanged)), this._renderList = ZZ)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ZZ) {
        ZZ !== this._disableImageProcessing && (this._disableImageProcessing = ZZ, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ZZ) {
        this._disableDepthPrePass = ZZ, this._renderingManager.disableDepthPrePass = ZZ
      }
      get name() {
        return this._name
      }
      set name(ZZ) {
        if (this._name !== ZZ) {
          if (this._name = ZZ, this._sceneUBOs)
            for (let ZZ = 0; ZZ < this._sceneUBOs.length; ++ZZ) this._sceneUBOs[ZZ].name = `Scene ubo #${ZZ} for ${this.name}`;
          if (this._scene)
            for (let ZZ = 0; ZZ < this._renderPassIds.length; ++ZZ) {
              const fZ = this._renderPassIds[ZZ];
              this._engine._renderPassNames[fZ] = `${this._name}#${ZZ}`
            }
        }
      }
      get renderPassIds() {
        return this._renderPassIds
      }
      get currentRefreshId() {
        return this._currentRefreshId
      }
      getActiveMeshes() {
        return this._activeMeshes
      }
      setMaterialForRendering(ZZ, fZ) {
        let QZ;
        QZ = Array.isArray(ZZ) ? ZZ : [ZZ];
        for (let aZ = 0; aZ < QZ.length; ++aZ)
          for (let ZZ = 0; ZZ < this.options.numPasses; ++ZZ) {
            let sZ = QZ[aZ];
            QZ[aZ].isAnInstance && (sZ = QZ[aZ].sourceMesh), sZ.setMaterialForRenderPass(this._renderPassIds[ZZ], void 0 !== fZ ? Array.isArray(fZ) ? fZ[ZZ] : fZ : void 0)
          }
      }
      _freezeActiveMeshes(ZZ) {
        this._freezeActiveMeshesCancel = (0, LZ.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ZZ)
            for (let ZZ = 0; ZZ < this._activeMeshes.length; ZZ++) this._activeMeshes.data[ZZ]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ZZ, fZ) => {
          this._freezeActiveMeshesCancel = null, fZ ? (JZ.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ZZ && JZ.b.Error(ZZ)) : (JZ.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ZZ && (JZ.b.Error(ZZ), ZZ.stack && JZ.b.Error(ZZ.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ZZ = 0; ZZ < this._activeMeshes.length; ZZ++) this._activeMeshes.data[ZZ]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ZZ, fZ, QZ) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ZZ, fZ) => {
          const QZ = this._renderList ? this._renderList.length : 0;
          if (0 === fZ && QZ > 0 || 0 === QZ)
            for (const aZ of this._scene.meshes) aZ._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new IZ.e, this.onAfterRenderObservable = new IZ.e, this.onBeforeRenderingManagerRenderObservable = new IZ.e, this.onAfterRenderingManagerRenderObservable = new IZ.e, this.onInitRenderingObservable = new IZ.e, this.onFinishRenderingObservable = new IZ.e, this.onFastPathRenderObservable = new IZ.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new gZ.e(256), this._activeBoundingBoxes = new gZ.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ZZ, this._scene = fZ, this._engine = this._scene.qJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...QZ
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new WZ.d(fZ), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ZZ of this._scene.lights) ZZ.getTypeID() === eZ.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ZZ.isSupported && ZZ._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ZZ = 0; ZZ < this.options.numPasses; ++ZZ) this._engine.releaseRenderPassId(this._renderPassIds[ZZ]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ZZ = 0; ZZ < this.options.numPasses; ++ZZ) this._renderPassIds[ZZ] = this._engine.createRenderPassId(`${this.name}#${ZZ}`)
      }
      _createSceneUBO(ZZ, fZ) {
        const QZ = this._scene.qJ(),
          aZ = new AZ.e(QZ, void 0, fZ, ZZ, void 0, !1);
        return aZ.addUniform("viewProjection", 16), fZ && aZ.addUniform("viewProjectionR", 16), aZ.addUniform("view", 16), aZ.addUniform("projection", 16), aZ.addUniform("vEyePosition", 4), aZ.addUniform("inverseProjection", 16), aZ
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ZZ = this._engine._currentRenderTarget,
          fZ = !(!ZZ || !ZZ.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ZZ = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ZZ} for ${this.name}`, fZ)), this._sceneUBOIsMultiview.push(fZ)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== fZ && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, fZ), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = fZ);
        const QZ = this._sceneUBOs[this._currentSceneUBOIndex++];
        return QZ.unbindEffect(), QZ
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ZZ) {
        this._refreshRate = ZZ, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ZZ, fZ) {
        this.prepareRenderList(), this.initRender(ZZ, fZ);
        const QZ = this._checkReadiness();
        return this.finishRender(), QZ
      }
      prepareRenderList() {
        const ZZ = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let fZ = 0; fZ < this._waitingRenderList.length; fZ++) {
              const QZ = this._waitingRenderList[fZ],
                aZ = ZZ.getMeshById(QZ);
              aZ && this.renderList.push(aZ)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ZZ = this._scene.meshes;
          for (let fZ = 0; fZ < ZZ.length; fZ++) {
            const QZ = ZZ[fZ];
            this.renderListPredicate(QZ) && this.renderList.push(QZ)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ZZ, fZ) {
        const QZ = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), QZ && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(QZ.getViewMatrix(), QZ.getProjectionMatrix(!0)), this._scene._activeCamera = QZ, this._engine.setViewport(QZ.rigParent ? QZ.rigParent.viewport : QZ.viewport, ZZ, fZ)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ZZ = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ZZ.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ZZ._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ZZ.activeCamera && ZZ.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ZZ.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ZZ], this.onBeforeRenderObservable.notifyObservers(ZZ);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ZZ);
        else {
          const fZ = this._prepareRenderingManager(ZZ),
            QZ = this._scene.getOutlineRenderer?.(),
            aZ = QZ?.enabled;
          QZ && (QZ.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ZZ), this._renderingManager.render(this.customRenderFunction, fZ, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ZZ), QZ && (QZ.enabled = aZ)
        }
        fZ || this.onAfterRenderObservable.notifyObservers(ZZ), this._engine.currentRenderPassId = QZ
      }
      _checkReadiness() {
        const ZZ = this._scene,
          fZ = this._engine.currentRenderPassId;
        let QZ = !0;
        ZZ.getViewMatrix() || ZZ.updateTransformMatrix();
        const aZ = this.options.numPasses;
        for (let sZ = 0; sZ < aZ && QZ; sZ++) {
          const fZ = this.renderList ? this.renderList : ZZ.frameGraph ? ZZ.meshes : ZZ.getActiveMeshes().data,
            GZ = this.renderList || ZZ.frameGraph ? fZ.length : ZZ.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[sZ], this.onBeforeRenderObservable.notifyObservers(sZ);
          let pZ = null,
            yZ = GZ;
          this.getCustomRenderList && (pZ = this.getCustomRenderList(sZ, fZ, GZ), pZ && (yZ = pZ.length)), pZ || (pZ = fZ), this.options.doNotChangeAspectRatio || ZZ.updateTransformMatrix(!0);
          for (let ZZ = 0; ZZ < yZ && QZ; ++ZZ) {
            const fZ = pZ[ZZ];
            if (!fZ.isEnabled() || fZ.isBlocked || !fZ.isVisible || !fZ.LfZ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(fZ, this.refreshRate, !0)) {
                QZ = !1;
                continue
              }
            } else if (!fZ.isReady(!0)) {
              QZ = !1;
              continue
            }
            let aZ = fZ._edgesRenderer,
              sZ = fZ.hasThinInstances;
            if (fZ.isAnInstance) {
              const ZZ = fZ.sourceMesh;
              ZZ.edgesShareWithInstances && ZZ._edgesRenderer?.isEnabled && (aZ = ZZ._edgesRenderer, sZ = !0)
            } else fZ.hasInstances && fZ.edgesShareWithInstances && (sZ = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && aZ?.isEnabled && (aZ.isReady(sZ) || (QZ = !1))
          }
          if (this.renderParticles && ZZ.particlesEnabled) {
            const fZ = this.particleSystemList || ZZ.particleSystems;
            for (const ZZ of fZ) ZZ.isReady() || (QZ = !1)
          }
          if (this.renderSprites && ZZ.spritesEnabled) {
            const fZ = this.spriteManagerList || ZZ.spriteManagers;
            if (fZ)
              for (const aZ of fZ) ZZ.activeCamera && 0 === (aZ.layerMask & ZZ.activeCamera.layerMask) || aZ.isReady && !aZ.isReady() && (QZ = !1)
          }
          this.onAfterRenderObservable.notifyObservers(sZ), aZ > 1 && (ZZ.incrementRenderId(), ZZ.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = fZ, QZ
      }
      _prepareRenderingManager() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this._scene;
        let aZ, sZ, GZ = null;
        const pZ = this.renderList ? this.renderList : QZ.frameGraph ? QZ.meshes : QZ.getActiveMeshes().data,
          yZ = this.renderList || QZ.frameGraph ? pZ.length : QZ.getActiveMeshes().length;
        if (this.getCustomRenderList && (GZ = this.getCustomRenderList(ZZ, pZ, yZ)), GZ) aZ = GZ.length, sZ = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !fZ && !this._engine.isWebGPU) return pZ;
          this._defaultRenderListPrepared = !0, GZ = pZ, aZ = yZ, sZ = !this.renderList || this.forceLayerMaskCheck
        }
        const rZ = QZ.activeCamera,
          NZ = this.cameraForLOD ?? rZ,
          gZ = QZ.getBoundingBoxRenderer?.();
        if (QZ._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && gZ) {
            gZ.reset();
            for (let ZZ = 0; ZZ < this._activeBoundingBoxes.length; ZZ++) {
              const fZ = this._activeBoundingBoxes.data[ZZ];
              gZ.renderList.push(fZ)
            }
          }
          return GZ
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), gZ && gZ.reset(), this.renderMeshes) {
          const ZZ = QZ.getRenderId(),
            fZ = QZ.getFrameId();
          for (let pZ = 0; pZ < aZ; pZ++) {
            const aZ = GZ[pZ];
            if (aZ && !aZ.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(aZ, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!aZ.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let GZ, pZ;
              if (NZ) {
                const ZZ = aZ._internalAbstractMeshDataInfo._currentLOD.get(NZ);
                ZZ && ZZ[1] === fZ ? GZ = ZZ[0] : (GZ = QZ.customLODSelector ? QZ.customLODSelector(aZ, NZ) : aZ.getLOD(NZ), ZZ ? (ZZ[0] = GZ, ZZ[1] = fZ) : aZ._internalAbstractMeshDataInfo._currentLOD.set(NZ, [GZ, fZ]))
              } else GZ = aZ;
              if (!GZ) continue;
              if (GZ !== aZ && 0 !== GZ.billboardMode && GZ.computeWorldMatrix(), GZ._preActivateForIntermediateRendering(ZZ), pZ = !(!sZ || !rZ) && 0 === (aZ.layerMask & rZ.layerMask), aZ.isEnabled() && aZ.isVisible && aZ.LfZ && !pZ) {
                if (this._activeMeshes.push(aZ), GZ._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, GZ !== aZ && GZ._activate(ZZ, !0), this.enableBoundingBoxRendering && gZ && gZ._preActiveMesh(aZ), aZ._activate(ZZ, !0) && aZ.LfZ.length) {
                  aZ.isAnInstance ? aZ._internalAbstractMeshDataInfo._actAsRegularMesh && (GZ = aZ) : GZ._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, GZ._internalAbstractMeshDataInfo._isActiveIntermediate = !0, QZ._prepareSkeleton(GZ);
                  for (let ZZ = 0; ZZ < GZ.LfZ.length; ZZ++) {
                    const fZ = GZ.LfZ[ZZ];
                    this.enableBoundingBoxRendering && gZ && gZ._evaluateSubMesh(aZ, fZ), this._renderingManager.dispatch(fZ, GZ)
                  }
                }
                aZ._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && gZ && fZ)
          for (let IZ = 0; IZ < gZ.renderList.length; IZ++) {
            const ZZ = gZ.renderList.data[IZ];
            this._activeBoundingBoxes.push(ZZ)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ZZ = this.particleSystemList || QZ.particleSystems;
          for (let fZ = 0; fZ < ZZ.length; fZ++) {
            const QZ = ZZ[fZ],
              aZ = QZ.emitter;
            QZ.isStarted() && aZ && (!aZ.position || aZ.isEnabled()) && this._renderingManager.dispatchParticles(QZ)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return GZ
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ZZ, fZ, QZ, aZ)
      }
      setRenderingAutoClearDepthStencil(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ZZ, fZ, QZ, aZ), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ZZ = new MZ(this.name, this._scene, this.options);
        return this.renderList && (ZZ.renderList = this.renderList.slice(0)), ZZ
      }
      dispose() {
        const ZZ = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          fZ = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let QZ = 0; QZ < fZ; QZ++) {
          const fZ = ZZ[QZ];
          fZ && void 0 !== fZ.getMaterialForRenderPass(this.renderPassId) && fZ.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const QZ of this._sceneUBOs) QZ.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === MZ.REFRESHRATE_RENDER_ONCE && (this.refreshRate = MZ.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    MZ.REFRESHRATE_RENDER_ONCE = 0, MZ.REFRESHRATE_RENDER_ONEVERYFRAME = 1, MZ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var XZ = QZ(43862);
    class dZ extends cZ.b {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ZZ) {
        this._objectRenderer.renderListPredicate = ZZ
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ZZ) {
        this._objectRenderer.renderList = ZZ
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ZZ) {
        this._objectRenderer.particleSystemList = ZZ
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ZZ) {
        this._objectRenderer.getCustomRenderList = ZZ
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ZZ) {
        this._objectRenderer.renderParticles = ZZ
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ZZ) {
        this._objectRenderer.renderSprites = ZZ
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ZZ) {
        this._objectRenderer.enableBoundingBoxRendering = ZZ
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ZZ) {
        this._objectRenderer.enableOutlineRendering = ZZ
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ZZ) {
        this._objectRenderer.forceLayerMaskCheck = ZZ
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ZZ) {
        this._objectRenderer.activeCamera = ZZ
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ZZ) {
        this._objectRenderer.cameraForLOD = ZZ
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ZZ) {
        this._objectRenderer.disableImageProcessing = ZZ
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ZZ) {
        this._objectRenderer.customIsReadyFunction = ZZ
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ZZ) {
        this._objectRenderer.customRenderFunction = ZZ
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ZZ) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ZZ)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ZZ) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ZZ)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ZZ) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ZZ)
      }
      set onClear(ZZ) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ZZ)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ZZ) {
        this._objectRenderer._waitingRenderList = ZZ
      }
      get renderPassId() {
        return this._objectRenderer.renderPassId
      }
      get renderPassIds() {
        return this._objectRenderer.renderPassIds
      }
      get currentRefreshId() {
        return this._objectRenderer.currentRefreshId
      }
      setMaterialForRendering(ZZ, fZ) {
        this._objectRenderer.setMaterialForRendering(ZZ, fZ)
      }
      get isMulti() {
        return this._renderTarget?.isMulti ?? !1
      }
      get renderTargetOptions() {
        return this._renderTargetOptions
      }
      get renderTarget() {
        return this._renderTarget
      }
      _onRatioRescale() {
        this._sizeRatio && this.resize(this._initialSizeParameter)
      }
      set boundingBoxSize(ZZ) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ZZ)) return;
        this._boundingBoxSize = ZZ;
        const fZ = this.WfZ();
        fZ && fZ.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ZZ, fZ, QZ) {
        let aZ, GZ, pZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yZ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          NZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          gZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : cZ.b.TRILINEAR_SAMPLINGMODE,
          CZ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          KZ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          vZ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          uZ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          qZ = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          zZ = arguments.length > 13 ? arguments[13] : void 0,
          hZ = arguments.length > 14 ? arguments[14] : void 0,
          oZ = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          nZ = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          bZ = !0,
          AZ = !1;
        if ("object" === typeof pZ) {
          const ZZ = pZ;
          pZ = !!ZZ.generateMipMaps, yZ = ZZ.doNotChangeAspectRatio ?? !0, rZ = ZZ.type ?? 0, NZ = !!ZZ.isCube, gZ = ZZ.samplingMode ?? cZ.b.TRILINEAR_SAMPLINGMODE, CZ = ZZ.generateDepthBuffer ?? !0, KZ = !!ZZ.generateStencilBuffer, vZ = !!ZZ.isMulti, uZ = ZZ.format ?? 5, qZ = !!ZZ.delayAllocation, zZ = ZZ.samples, hZ = ZZ.creationFlags, oZ = !!ZZ.noColorAttachment, nZ = !!ZZ.useSRGBBuffer, aZ = ZZ.colorAttachment, bZ = ZZ.gammaSpace ?? bZ, GZ = ZZ.existingObjectRenderer, AZ = !!ZZ.enableClusteredLights
        }
        if (super(null, QZ, !pZ, void 0, gZ, void 0, void 0, void 0, void 0, uZ), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new IZ.e, this.onAfterUnbindObservable = new IZ.e, this.onClearObservable = new IZ.e, this.onResizeObservable = new IZ.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = sZ.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(QZ = this.WfZ())) return;
        const WZ = this.WfZ().qJ();
        this._gammaSpace = bZ, this._coordinatesMode = cZ.b.PROJECTION_MODE, this.name = ZZ, this.isRenderTarget = !0, this._initialSizeParameter = fZ, this._dontDisposeObjectRenderer = !!GZ, this._processSizeParameter(fZ), this._objectRenderer = GZ ?? new MZ(ZZ, QZ, {
          numPasses: NZ ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: yZ,
          enableClusteredLights: AZ
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ZZ = this._scene;
          if (!this._disableEngineStages)
            for (const fZ of ZZ._beforeRenderTargetClearStage) fZ.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(WZ) : this.skipInitialClear || WZ.clear(this.clearColor ?? ZZ.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ZZ.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const fZ of ZZ._beforeRenderTargetDrawStage) fZ.action(this, this._currentFaceIndex, this._currentLayer);
          WZ._debugPushGroup && WZ._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (WZ._debugPopGroup && WZ._debugPopGroup(), !this._disableEngineStages)
            for (const fZ of this._scene._afterRenderTargetDrawStage) fZ.action(this, this._currentFaceIndex, this._currentLayer);
          const ZZ = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const fZ of this._scene._afterRenderTargetPostProcessStage) fZ.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ZZ), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), WZ) : JZ.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(WZ) : this.skipInitialClear || WZ.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = WZ.onResizeObservable.add((() => {})), this._generateMipMaps = !!pZ, this._doNotChangeAspectRatio = yZ, vZ || (this._renderTargetOptions = {
          generateMipMaps: pZ,
          type: rZ,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: CZ,
          generateStencilBuffer: KZ,
          samples: zZ,
          creationFlags: hZ,
          noColorAttachment: oZ,
          useSRGBBuffer: nZ,
          colorAttachment: aZ,
          label: this.name
        }, this.samplingMode === cZ.b.NEAREST_SAMPLINGMODE && (this.wrapU = cZ.b.CLAMP_ADDRESSMODE, this.wrapV = cZ.b.CLAMP_ADDRESSMODE), qZ || (NZ ? (this._renderTarget = QZ.qJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = cZ.b.INVCUBIC_MODE, this._textureMatrix = sZ.c.Identity()) : this._renderTarget = QZ.qJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== zZ && (this.samples = zZ)))
      }
      createDepthStencilTexture() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          GZ = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ZZ, fZ, QZ, aZ, sZ, GZ)
      }
      _processSizeParameter(ZZ) {
        if (ZZ.ratio) {
          this._sizeRatio = ZZ.ratio;
          const fZ = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(fZ.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(fZ.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ZZ
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ZZ) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ZZ))
      }
      addPostProcess(ZZ) {
        if (!this._postProcessManager) {
          const ZZ = this.WfZ();
          if (!ZZ) return;
          this._postProcessManager = new bZ.b(ZZ), this._postProcesses = new Array
        }
        this._postProcesses.push(ZZ), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ZZ)
            for (const ZZ of this._postProcesses) ZZ.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ZZ) {
        if (!this._postProcesses) return;
        const fZ = this._postProcesses.indexOf(ZZ); - 1 !== fZ && (this._postProcesses.splice(fZ, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ZZ) {
        this._objectRenderer.refreshRate = ZZ
      }
      _shouldRender() {
        return this._objectRenderer.shouldRender()
      }
      getRenderSize() {
        return this.getRenderWidth()
      }
      getRenderWidth() {
        return this._size.width ? this._size.width : this._size
      }
      getRenderHeight() {
        return this._size.width ? this._size.height : this._size
      }
      getRenderLayers() {
        const ZZ = this._size.layers;
        if (ZZ) return ZZ;
        const fZ = this._size.depth;
        return fZ || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ZZ) {
        const fZ = Math.max(1, this.getRenderSize() * ZZ);
        this.resize(fZ)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ZZ) {
        const fZ = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const QZ = this.WfZ();
        QZ && (this._processSizeParameter(ZZ), this._renderTarget = fZ ? QZ.qJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : QZ.qJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ZZ, fZ)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => QZ(55564))).then((ZZ => this._dumpTools = ZZ))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ZZ = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ZZ
      }
      _render() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = this.WfZ();
        if (!QZ) return;
        void 0 !== this.useCameraPostProcesses && (ZZ = this.useCameraPostProcesses);
        const aZ = QZ.qJ();
        if (aZ._debugPushGroup && aZ._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let sZ = 0; sZ < 6; sZ++) this._renderToTarget(sZ, ZZ, fZ), QZ.incrementRenderId(), QZ.resetCachedMaterial();
          else this._renderToTarget(0, ZZ, fZ);
        else
          for (let sZ = 0; sZ < this.getRenderLayers(); sZ++) this._renderToTarget(0, ZZ, fZ, sZ), QZ.incrementRenderId(), QZ.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), aZ._debugPopGroup && aZ._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ZZ, fZ) {
        const QZ = ZZ * fZ,
          sZ = (0, aZ.q)(QZ + 16384 / (128 + QZ));
        return Math.min((0, aZ.d)(ZZ), sZ)
      }
      _bindFrameBuffer() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const QZ = this.WfZ();
        if (!QZ) return;
        const aZ = QZ.qJ();
        this._renderTarget && aZ.bindFramebuffer(this._renderTarget, this.isCube ? ZZ : void 0, void 0, void 0, this.ignoreCameraViewport, 0, fZ)
      }
      _unbindFrameBuffer(ZZ, fZ) {
        this._renderTarget && ZZ.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(fZ)
        }))
      }
      _prepareFrame(ZZ, fZ, QZ, aZ) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(fZ, QZ) : aZ && ZZ.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(fZ, QZ)
      }
      _renderToTarget(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sZ = this.WfZ();
        if (!sZ) return;
        const GZ = sZ.qJ();
        this._currentFaceIndex = ZZ, this._currentLayer = aZ, this._currentUseCameraPostProcess = fZ, this._currentDumpForDebug = QZ, this._prepareFrame(sZ, ZZ, aZ, fZ), this._objectRenderer.render(ZZ + aZ, !0), this._unbindFrameBuffer(GZ, ZZ), this._texture && this.isCube && 5 === ZZ && GZ.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ZZ, fZ, QZ, aZ)
      }
      setRenderingAutoClearDepthStencil(ZZ, fZ) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ZZ, fZ)
      }
      clone() {
        const ZZ = this.getSize(),
          fZ = new dZ(this.name, ZZ, this.WfZ(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return fZ.hasAlpha = this.hasAlpha, fZ.level = this.level, fZ.coordinatesMode = this.coordinatesMode, this.renderList && (fZ.renderList = this.renderList.slice(0)), fZ
      }
      serialize() {
        if (!this.name) return null;
        const ZZ = super.serialize();
        if (ZZ.renderTargetSize = this.getRenderSize(), ZZ.renderList = [], this.renderList)
          for (let fZ = 0; fZ < this.renderList.length; fZ++) ZZ.renderList.push(this.renderList[fZ].id);
        return ZZ
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.WfZ().qJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ZZ = this.WfZ();
        if (!ZZ) return;
        let fZ = ZZ.customRenderTargets.indexOf(this);
        fZ >= 0 && ZZ.customRenderTargets.splice(fZ, 1);
        for (const QZ of ZZ.cameras) fZ = QZ.customRenderTargets.indexOf(this), fZ >= 0 && QZ.customRenderTargets.splice(fZ, 1);
        this._renderTarget?.dispose(), this._renderTarget = null, this._texture = null, super.dispose()
      }
      _rebuild() {
        this._objectRenderer._rebuild(), this._postProcessManager && this._postProcessManager._rebuild()
      }
      freeRenderingGroups() {
        this._objectRenderer.freeRenderingGroups()
      }
      getViewCount() {
        return 1
      }
    }
    dZ.REFRESHRATE_RENDER_ONCE = MZ.REFRESHRATE_RENDER_ONCE, dZ.REFRESHRATE_RENDER_ONEVERYFRAME = MZ.REFRESHRATE_RENDER_ONEVERYFRAME, dZ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = MZ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(dZ.prototype, "noPrePassRenderer") || Object.defineProperty(dZ.prototype, "noPrePassRenderer", (0, XZ.e)("RenderTargetTexture", "noPrePassRenderer"));
    var EZ = QZ(43821);
    class tZ extends zZ.h {
      _gatherImports(ZZ, fZ) {
        ZZ ? (this._webGPUReady = !0, fZ.push(Promise.all([QZ.e(402).then((() => QZ(67065)))]))) : fZ.push(Promise.all([QZ.e(403).then((() => QZ(67074)))])), super._gatherImports(ZZ, fZ)
      }
      constructor(ZZ) {
        let fZ = arguments.length > 2 ? arguments[2] : void 0;
        const QZ = {
          name: ZZ,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || EZ.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: tZ.FragmentUrl,
          ...fZ
        };
        QZ.engine || (QZ.engine = EZ.e.LastCreatedEngine), super(QZ)
      }
    }
    tZ.FragmentUrl = "pass";
    class iZ extends zZ.h {
      _gatherImports(ZZ, fZ) {
        ZZ ? (this._webGPUReady = !0, fZ.push(Promise.all([QZ.e(404).then((() => QZ(67081)))]))) : fZ.push(Promise.all([QZ.e(405).then((() => QZ(67083)))])), super._gatherImports(ZZ, fZ)
      }
      constructor(ZZ) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ZZ,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || EZ.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: iZ.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ZZ) {
        if (!(ZZ < 0 || ZZ > 5)) switch (this._face = ZZ, this._face) {
          case 0:
            this.updateEffect("#define POSITIVEX");
            break;
          case 1:
            this.updateEffect("#define NEGATIVEX");
            break;
          case 2:
            this.updateEffect("#define POSITIVEY");
            break;
          case 3:
            this.updateEffect("#define NEGATIVEY");
            break;
          case 4:
            this.updateEffect("#define POSITIVEZ");
            break;
          case 5:
            this.updateEffect("#define NEGATIVEZ")
        }
      }
    }
    iZ.FragmentUrl = "passCube";
    (() => {
      var ZZ;
      let fZ, QZ = hZ,
        aZ = [];
      ZZ = class extends QZ {
        get face() {
          return this._effectWrapper.face
        }
        set face(ZZ) {
          this._effectWrapper.face = ZZ
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ZZ, fZ) {
          let QZ = arguments.length > 4 ? arguments[4] : void 0;
          const sZ = {
            size: "number" === typeof fZ ? fZ : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: QZ,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...fZ
          };
          super(ZZ, tZ.FragmentUrl, {
            effectWrapper: "number" !== typeof fZ && fZ.effectWrapper ? void 0 : new iZ(ZZ, QZ, sZ),
            ...sZ
          }), (0, NZ.i)(this, aZ)
        }
        static _Parse(fZ, QZ, aZ, sZ) {
          return vZ.b.Parse((() => new ZZ(fZ.name, fZ.options, QZ, fZ.renderTargetSamplingMode, fZ._engine, fZ.reusable)), fZ, aZ, sZ)
        }
      }, (() => {
        const sZ = "function" === typeof Symbol && Symbol.metadata ? Object.create(QZ[Symbol.metadata] ?? null) : void 0;
        fZ = [(0, KZ.B)()], (0, NZ.h)(ZZ, null, fZ, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ZZ => "face" in ZZ,
            get: ZZ => ZZ.face
          },
          metadata: sZ
        }, null, aZ), sZ && Object.defineProperty(ZZ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sZ
        })
      })()
    })();
    var HZ = QZ(44092);
    HZ.f, HZ.d;
    QZ(55564);
    var PZ = QZ(44086);
    const UZ = "image/png",
      kZ = [134, 22, 135, 150, 246, 214, 150, 54];

    function VZ(ZZ) {
      const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
      let QZ = 0;
      for (let pZ = 0; pZ < kZ.length; pZ++)
        if (fZ.getUint8(QZ++) !== kZ[pZ]) return JZ.b.Error("Not a babylon environment map"), null;
      let aZ, sZ = "";
      for (; aZ = fZ.getUint8(QZ++);) sZ += String.fromCharCode(aZ);
      let GZ = JSON.parse(sZ);
      return GZ = DZ(GZ), GZ.binaryDataPosition = QZ, GZ.specular && (GZ.specular.lodGenerationScale = GZ.specular.lodGenerationScale || .8), GZ
    }

    function DZ(ZZ) {
      if (ZZ.version > 2) throw new Error(`Unsupported babylon environment map version "${ZZ.version}". Latest supported version is "2".`);
      return 2 === ZZ.version ? ZZ : ZZ = {
        ...ZZ,
        version: 2,
        imageType: UZ
      }
    }

    function YZ(ZZ, fZ) {
      const QZ = (fZ = DZ(fZ)).specular;
      let aZ = Math.log2(fZ.width);
      if (aZ = Math.round(aZ) + 1, QZ.mipmaps.length !== 6 * aZ) throw new Error(`Unsupported specular mipmaps number "${QZ.mipmaps.length}"`);
      const sZ = new Array(aZ);
      for (let GZ = 0; GZ < aZ; GZ++) {
        sZ[GZ] = new Array(6);
        for (let aZ = 0; aZ < 6; aZ++) {
          const pZ = QZ.mipmaps[6 * GZ + aZ];
          sZ[GZ][aZ] = new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ.binaryDataPosition + pZ.position, pZ.length)
        }
      }
      return sZ
    }

    function OZ(ZZ, fZ) {
      fZ = DZ(fZ);
      const QZ = new Array(6),
        aZ = fZ.irradiance?.irradianceTexture;
      if (aZ) {
        if (6 !== aZ.faces.length) throw new Error(`Incorrect irradiance texture faces number "${aZ.faces.length}"`);
        for (let sZ = 0; sZ < 6; sZ++) {
          const GZ = aZ.faces[sZ];
          QZ[sZ] = new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ.binaryDataPosition + GZ.position, GZ.length)
        }
      }
      return QZ
    }

    function FZ(ZZ, fZ, QZ) {
      const aZ = (QZ = DZ(QZ)).specular;
      if (!aZ) return Promise.resolve([]);
      ZZ._lodGenerationScale = aZ.lodGenerationScale;
      const GZ = [],
        pZ = YZ(fZ, QZ);
      GZ.push(RZ(ZZ, pZ, QZ.imageType));
      const yZ = QZ.irradiance?.irradianceTexture;
      if (yZ) {
        const aZ = OZ(fZ, QZ);
        let pZ = null;
        QZ.irradiance?.irradianceTexture?.dominantDirection && (pZ = sZ.l.FromArray(QZ.irradiance.irradianceTexture.dominantDirection)), GZ.push(mZ(ZZ, aZ, yZ.size, QZ.imageType, pZ))
      }
      return Promise.all(GZ)
    }
    async function TZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ) {
      return await new Promise(((IZ, CZ) => {
        if (QZ) {
          const QZ = fZ.createTexture(null, !0, !0, null, 1, null, (ZZ => {
            CZ(ZZ)
          }), ZZ);
          aZ?.onEffectCreatedObservable.addOnce((yZ => {
            yZ.executeWhenCompiled((() => {
              aZ.externalTextureSamplerBinding = !0, aZ.onApply = aZ => {
                aZ._bindTexture("textureSampler", QZ), aZ.setFloat2("scale", 1, fZ._features.needsInvertingBitmap && ZZ instanceof ImageBitmap ? -1 : 1)
              }, fZ.scenes.length && (fZ.scenes[0].postProcessManager.directRender([aZ], NZ, !0, GZ, pZ), fZ.restoreDefaultFramebuffer(), QZ.dispose(), URL.revokeObjectURL(sZ), IZ())
            }))
          }))
        } else {
          if (fZ._uploadImageToTexture(gZ, ZZ, GZ, pZ), yZ) {
            const QZ = rZ[pZ];
            QZ && fZ._uploadImageToTexture(QZ._texture, ZZ, GZ, 0)
          }
          IZ()
        }
      }))
    }
    async function RZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UZ;
      const aZ = ZZ.qJ();
      ZZ.format = 5, ZZ.type = 0, ZZ.generateMipMaps = !0, ZZ._cachedAnisotropicFilteringLevel = null, aZ.updateTextureSamplingMode(3, ZZ), await lZ(ZZ, fZ, !0, QZ), ZZ.isReady = !0
    }
    async function mZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UZ,
        sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const GZ = ZZ.qJ(),
        pZ = new yZ.b(GZ, 5),
        NZ = new rZ.d(GZ, pZ);
      ZZ._irradianceTexture = NZ, NZ._dominantDirection = sZ, pZ.isCube = !0, pZ.format = 5, pZ.type = 0, pZ.generateMipMaps = !0, pZ._cachedAnisotropicFilteringLevel = null, pZ.generateMipMaps = !0, pZ.width = QZ, pZ.height = QZ, GZ.updateTextureSamplingMode(3, pZ), await lZ(pZ, [fZ], !1, aZ), GZ.generateMipMapsForCubemap(pZ), pZ.isReady = !0
    }
    async function lZ(ZZ, fZ, sZ) {
      let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UZ;
      if (!(0, aZ.l)(ZZ.width)) throw new Error("Texture size must be a power of two");
      const NZ = (0, GZ.f)(ZZ.width) + 1,
        gZ = ZZ.qJ();
      let IZ = !1,
        CZ = !1,
        KZ = null,
        vZ = null,
        uZ = null;
      const qZ = gZ.getCaps();
      qZ.textureLOD ? gZ._features.supportRenderAndCopyToLodForFloatTextures ? qZ.textureHalfFloatRender && qZ.textureHalfFloatLinearFiltering ? (IZ = !0, ZZ.type = 2) : qZ.textureFloatRender && qZ.textureFloatLinearFiltering && (IZ = !0, ZZ.type = 1) : IZ = !1 : (IZ = !1, CZ = sZ);
      let zZ = 0;
      if (IZ) gZ.isWebGPU ? (zZ = 1, await QZ.e(387).then((() => QZ(66993)))) : await QZ.e(381).then((() => QZ(66998))), KZ = new hZ("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, gZ, !1, void 0, ZZ.type, void 0, null, !1, void 0, zZ), ZZ._isRGBD = !1, ZZ.invertY = !1, vZ = gZ.createRenderTargetCubeTexture(ZZ.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ZZ.type,
        format: 5
      });
      else if (ZZ._isRGBD = !0, ZZ.invertY = !0, CZ) {
        const fZ = 3;
        uZ = {};
        const QZ = ZZ._lodGenerationScale,
          aZ = ZZ._lodGenerationOffset;
        for (let sZ = 0; sZ < fZ; sZ++) {
          const GZ = (NZ - 1) * QZ + aZ,
            pZ = aZ + (GZ - aZ) * (1 - sZ / (fZ - 1)),
            IZ = Math.round(Math.min(Math.max(pZ, 0), GZ)),
            CZ = new yZ.b(gZ, 2);
          CZ.isCube = !0, CZ.invertY = !0, CZ.generateMipMaps = !1, gZ.updateTextureSamplingMode(2, CZ);
          const KZ = new rZ.d(null);
          switch (KZ._isCube = !0, KZ._texture = CZ, uZ[IZ] = KZ, sZ) {
            case 0:
              ZZ._lodTextureLow = KZ;
              break;
            case 1:
              ZZ._lodTextureMid = KZ;
              break;
            case 2:
              ZZ._lodTextureHigh = KZ
          }
        }
      }
      const oZ = [];
      for (let QZ = 0; QZ < fZ.length; QZ++)
        for (let aZ = 0; aZ < 6; aZ++) {
          const sZ = fZ[QZ][aZ],
            GZ = (0, PZ.i)(sZ),
            yZ = new Blob([GZ], {
              type: pZ
            }),
            rZ = URL.createObjectURL(yZ);
          let NZ;
          if (gZ._features.forceBitmapOverHTMLImageElement) NZ = gZ.createImageBitmap(yZ, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async fZ => await TZ(fZ, gZ, IZ, KZ, rZ, aZ, QZ, CZ, uZ, vZ, ZZ)));
          else {
            const fZ = new Image;
            fZ.src = rZ, NZ = new Promise(((sZ, GZ) => {
              fZ.onload = () => {
                TZ(fZ, gZ, IZ, KZ, rZ, aZ, QZ, CZ, uZ, vZ, ZZ).then((() => sZ())).catch((ZZ => {
                  GZ(ZZ)
                }))
              }, fZ.onerror = ZZ => {
                GZ(ZZ)
              }
            }))
          }
          oZ.push(NZ)
        }
      if (await Promise.all(oZ), fZ.length < NZ) {
        let QZ;
        const aZ = Math.pow(2, NZ - 1 - fZ.length),
          sZ = aZ * aZ * 4;
        switch (ZZ.type) {
          case 0:
            QZ = new Uint8Array(sZ);
            break;
          case 2:
            QZ = new Uint16Array(sZ);
            break;
          case 1:
            QZ = new Float32Array(sZ)
        }
        for (let GZ = fZ.length; GZ < NZ; GZ++)
          for (let fZ = 0; fZ < 6; fZ++) gZ._uploadArrayBufferViewToTexture(vZ?.texture || ZZ, QZ, fZ, GZ)
      }
      if (vZ) {
        const fZ = ZZ._irradianceTexture;
        ZZ._irradianceTexture = null, gZ._releaseTexture(ZZ), vZ._swapAndDie(ZZ), ZZ._irradianceTexture = fZ
      }
      KZ && KZ.dispose(), CZ && (ZZ._lodTextureHigh && ZZ._lodTextureHigh._texture && (ZZ._lodTextureHigh._texture.isReady = !0), ZZ._lodTextureMid && ZZ._lodTextureMid._texture && (ZZ._lodTextureMid._texture.isReady = !0), ZZ._lodTextureLow && ZZ._lodTextureLow._texture && (ZZ._lodTextureLow._texture.isReady = !0))
    }

    function xZ(ZZ, fZ) {
      const QZ = (fZ = DZ(fZ)).irradiance;
      if (!QZ) return;
      const aZ = new pZ.f;
      sZ.l.FromArrayToRef(QZ.x, 0, aZ.x), sZ.l.FromArrayToRef(QZ.y, 0, aZ.y), sZ.l.FromArrayToRef(QZ.z, 0, aZ.z), sZ.l.FromArrayToRef(QZ.xx, 0, aZ.xx), sZ.l.FromArrayToRef(QZ.yy, 0, aZ.yy), sZ.l.FromArrayToRef(QZ.zz, 0, aZ.zz), sZ.l.FromArrayToRef(QZ.yz, 0, aZ.yz), sZ.l.FromArrayToRef(QZ.zx, 0, aZ.zx), sZ.l.FromArrayToRef(QZ.xy, 0, aZ.xy), ZZ._sphericalPolynomial = aZ
    }
    var wZ = QZ(55521);
    let jZ = !1;
    class BZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ZZ, fZ, QZ, aZ, sZ) {
        if (Array.isArray(ZZ)) return;
        const GZ = VZ(ZZ);
        if (GZ) {
          fZ.width = GZ.width, fZ.height = GZ.width;
          try {
            jZ || (jZ = !0, rZ.d.prototype._sphericalPolynomialTargetSize = 0, rZ.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(rZ.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = wZ.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ZZ => {
                    this._texture._sphericalPolynomial = ZZ, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ZZ) {
                this._texture && (this._texture._sphericalPolynomial = ZZ)
              },
              enumerable: !0,
              configurable: !0
            })), xZ(fZ, GZ), FZ(fZ, ZZ, GZ).then((() => {
              fZ.isReady = !0, fZ.onLoadedObservable.notifyObservers(fZ), fZ.onLoadedObservable.clear(), aZ && aZ()
            }), (ZZ => {
              sZ?.("Can not upload environment levels", ZZ)
            }))
          } catch (pZ) {
            sZ?.("Can not upload environment file", pZ)
          }
        } else sZ && sZ("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55561: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      h: () => gZ
    });
    var aZ = QZ(44138),
      sZ = QZ(44215),
      GZ = QZ(43819),
      pZ = QZ(43830),
      yZ = QZ(44264);
    const rZ = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class NZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ;
        this._fullscreenViewport = new sZ.c(0, 0, 1, 1);
        const QZ = fZ.positions ?? rZ.positions,
          GZ = fZ.indices ?? rZ.indices;
        this.engine = ZZ, this._vertexBuffers = {
          [aZ.f.PositionKind]: new aZ.f(ZZ, QZ, aZ.f.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ZZ.createIndexBuffer(GZ), this._indexBufferLength = GZ.length, this._onContextRestoredObserver = ZZ.onContextRestoredObservable.add((() => {
          this._indexBuffer = ZZ.createIndexBuffer(GZ);
          for (const ZZ in this._vertexBuffers) {
            this._vertexBuffers[ZZ]._rebuild()
          }
        }))
      }
      setViewport() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ZZ)
      }
      bindBuffers(ZZ) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ZZ)
      }
      applyEffectWrapper(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = fZ, this.engine.stencilState.stencilTest = QZ, this.engine.enableEffect(ZZ.drawWrapper), this.bindBuffers(ZZ.effect), ZZ.onApplyObservable.notifyObservers({})
      }
      saveStates() {
        this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
      }
      restoreStates() {
        this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
      }
      draw() {
        this.engine.drawElementsType(0, 0, this._indexBufferLength)
      }
      _isRenderTargetTexture(ZZ) {
        return void 0 !== ZZ.renderTarget
      }
      render(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ZZ.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const QZ = null === fZ ? null : this._isRenderTargetTexture(fZ) ? fZ.renderTarget : fZ;
        QZ && this.engine.bindFramebuffer(QZ), this.applyEffectWrapper(ZZ), this.draw(), QZ && this.engine.unBindFramebuffer(QZ), this.restoreStates()
      }
      dispose() {
        const ZZ = this._vertexBuffers[aZ.f.PositionKind];
        ZZ && (ZZ.dispose(), delete this._vertexBuffers[aZ.f.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class gZ {
      static RegisterShaderCodeProcessing(ZZ, fZ) {
        fZ ? gZ._CustomShaderCodeProcessing[ZZ ?? ""] = fZ : delete gZ._CustomShaderCodeProcessing[ZZ ?? ""]
      }
      static _GetShaderCodeProcessing(ZZ) {
        return gZ._CustomShaderCodeProcessing[ZZ] ?? gZ._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ZZ) {
        this.options.name = ZZ
      }
      isReady() {
        return this._drawWrapper.effect?.isReady() ?? !1
      }
      get drawWrapper() {
        return this._drawWrapper
      }
      get effect() {
        return this._drawWrapper.effect
      }
      set effect(ZZ) {
        this._drawWrapper.effect = ZZ
      }
      constructor(ZZ) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new GZ.e(void 0, !0), this.onApplyObservable = new GZ.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ZZ,
          name: ZZ.name || "effectWrapper",
          engine: ZZ.engine,
          uniforms: ZZ.uniforms || ZZ.uniformNames || [],
          uniformNames: void 0,
          samplers: ZZ.samplers || ZZ.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ZZ.attributeNames || ["position"],
          uniformBuffers: ZZ.uniformBuffers || [],
          defines: ZZ.defines || "",
          useShaderStore: ZZ.useShaderStore || !1,
          vertexUrl: ZZ.vertexUrl || ZZ.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ZZ.fragmentShader || "pass",
          indexParameters: ZZ.indexParameters,
          blockCompilation: ZZ.blockCompilation || !1,
          shaderLanguage: ZZ.shaderLanguage || 0,
          onCompiled: ZZ.onCompiled || void 0,
          extraInitializations: ZZ.extraInitializations || void 0,
          extraInitializationsAsync: ZZ.extraInitializationsAsync || void 0,
          useAsPostProcess: ZZ.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ZZ.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ZZ.vertexUrl || ZZ.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new yZ.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const fZ = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, fZ, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aZ = arguments.length > 2 ? arguments[2] : void 0,
          sZ = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, sZ && this._importPromises.push(...sZ);
        const GZ = this.options.engine.isWebGPU && !gZ.ForceGLSL;
        this._gatherImports(GZ, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(GZ && this._webGPUReady ? QZ.e(394).then((() => QZ(67e3))) : QZ.e(395).then((() => QZ(67007)))), void 0 !== aZ && aZ(GZ, this._importPromises), GZ && this._webGPUReady && (this.options.shaderLanguage = 1), ZZ || this.updateEffect(fZ)
      }
      updateEffect() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aZ = arguments.length > 3 ? arguments[3] : void 0,
          sZ = arguments.length > 4 ? arguments[4] : void 0,
          GZ = arguments.length > 5 ? arguments[5] : void 0,
          yZ = arguments.length > 6 ? arguments[6] : void 0,
          rZ = arguments.length > 7 ? arguments[7] : void 0;
        const NZ = gZ._GetShaderCodeProcessing(this.name);
        if (NZ?.defineCustomBindings) {
          const aZ = fZ?.slice() ?? [];
          aZ.push(...this.options.uniforms);
          const sZ = QZ?.slice() ?? [];
          sZ.push(...this.options.samplers), ZZ = NZ.defineCustomBindings(this.name, ZZ, aZ, sZ), fZ = aZ, QZ = sZ
        }
        this.options.defines = ZZ || "";
        const IZ = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let CZ;
        CZ = this.options.extraInitializationsAsync ? async () => {
          await (IZ?.()), await this.options.extraInitializationsAsync()
        }: IZ, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: yZ ?? this._shaderPath.vertex,
          fragment: rZ ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: fZ || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: QZ || this.options.samplers,
          defines: null !== ZZ ? ZZ : "",
          fallbacks: null,
          onCompiled: sZ ?? this.options.onCompiled,
          onError: GZ ?? null,
          indexParameters: aZ || this.options.indexParameters,
          processCodeAfterIncludes: NZ?.processCodeAfterIncludes ? (ZZ, fZ) => NZ.processCodeAfterIncludes(this.name, ZZ, fZ) : null,
          processFinalCode: NZ?.processFinalCode ? (ZZ, fZ) => NZ.processFinalCode(this.name, ZZ, fZ) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: CZ
        }, this.options.engine) : this._drawWrapper.effect = new pZ.e(this._shaderPath, this.options.attributeNames, fZ || this.options.uniforms, QZ || this.options.samplerNames, this.options.engine, ZZ, void 0, sZ || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, CZ), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ZZ && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), gZ._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.qJ().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    gZ.ForceGLSL = !1, gZ._CustomShaderCodeProcessing = {}
  },
  55521: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ
    });
    var aZ = QZ(43968),
      sZ = QZ(43990),
      GZ = QZ(43961),
      pZ = QZ(43977),
      yZ = QZ(44058);
    class rZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.name = ZZ, this.worldAxisForNormal = fZ, this.worldAxisForFileX = QZ, this.worldAxisForFileY = aZ
      }
    }
    class NZ {
      static _NearestPow2Floor(ZZ) {
        return ZZ <= 1 ? 1 : 1 << Math.floor(Math.log2(ZZ))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ZZ) {
        if (!ZZ.isCube) return null;
        ZZ.WfZ()?.qJ().flushFramebuffer();
        const fZ = ZZ.getSize().width,
          QZ = ZZ._sphericalPolynomialTargetSize,
          aZ = QZ > 0 ? this._NearestPow2Floor(QZ) : 0,
          sZ = !ZZ.noMipmap && !0 === ZZ._texture?.generateMipMaps,
          GZ = aZ > 0 && aZ < fZ && sZ,
          pZ = GZ ? Math.max(0, Math.round(Math.log2(fZ / aZ))) : 0,
          yZ = GZ ? Math.max(1, Math.floor(fZ / Math.pow(2, pZ))) : fZ,
          rZ = ZZ.readPixels(0, pZ, void 0, !1),
          NZ = ZZ.readPixels(1, pZ, void 0, !1);
        let gZ, IZ;
        ZZ.isRenderTarget ? (gZ = ZZ.readPixels(3, pZ, void 0, !1), IZ = ZZ.readPixels(2, pZ, void 0, !1)) : (gZ = ZZ.readPixels(2, pZ, void 0, !1), IZ = ZZ.readPixels(3, pZ, void 0, !1));
        const CZ = ZZ.readPixels(4, pZ, void 0, !1),
          KZ = ZZ.readPixels(5, pZ, void 0, !1),
          vZ = ZZ.gammaSpace,
          uZ = aZ > 0 && aZ < fZ && !GZ;
        return new Promise((ZZ => {
          Promise.all([NZ, rZ, gZ, IZ, CZ, KZ]).then((QZ => {
            let [sZ, GZ, pZ, rZ, NZ, gZ] = QZ, IZ = yZ;
            if (uZ) {
              const ZZ = 4;
              sZ = this._DownsampleFace(sZ, fZ, aZ, ZZ), GZ = this._DownsampleFace(GZ, fZ, aZ, ZZ), pZ = this._DownsampleFace(pZ, fZ, aZ, ZZ), rZ = this._DownsampleFace(rZ, fZ, aZ, ZZ), NZ = this._DownsampleFace(NZ, fZ, aZ, ZZ), gZ = this._DownsampleFace(gZ, fZ, aZ, ZZ), IZ = aZ
            }
            const CZ = {
              size: IZ,
              right: GZ,
              left: sZ,
              up: pZ,
              down: rZ,
              front: NZ,
              back: gZ,
              format: 5,
              type: sZ instanceof Float32Array ? 1 : 0,
              gammaSpace: vZ
            };
            ZZ(this.ConvertCubeMapToSphericalPolynomial(CZ))
          }))
        }))
      }
      static _AreaElement(ZZ, fZ) {
        return Math.atan2(ZZ * fZ, Math.sqrt(ZZ * ZZ + fZ * fZ + 1))
      }
      static _DownsampleFace(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ instanceof Float32Array ? ZZ : Float32Array.from(ZZ),
          GZ = QZ * QZ * aZ,
          pZ = new Float32Array(GZ),
          yZ = fZ / QZ,
          rZ = 1 / (yZ * yZ);
        for (let gZ = 0; gZ < QZ; gZ++) {
          const ZZ = Math.floor(gZ * yZ),
            GZ = Math.floor((gZ + 1) * yZ);
          for (let NZ = 0; NZ < QZ; NZ++) {
            const IZ = Math.floor(NZ * yZ),
              CZ = Math.floor((NZ + 1) * yZ),
              KZ = (gZ * QZ + NZ) * aZ;
            for (let QZ = 0; QZ < aZ; QZ++) {
              let yZ = 0;
              for (let pZ = ZZ; pZ < GZ; pZ++)
                for (let ZZ = IZ; ZZ < CZ; ZZ++) yZ += sZ[(pZ * fZ + ZZ) * aZ + QZ];
              pZ[KZ + QZ] = yZ * rZ
            }
          }
        }
        if (ZZ instanceof Float32Array) return pZ;
        const NZ = new(0, ZZ.constructor)(GZ);
        for (let gZ = 0; gZ < GZ; gZ++) NZ[gZ] = pZ[gZ] + .5 | 0;
        return NZ
      }
      static ConvertCubeMapToSphericalPolynomial(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const QZ = fZ > 0 ? this._NearestPow2Floor(fZ) : 0;
        if (QZ > 0 && ZZ.size > QZ) {
          const fZ = 5 === ZZ.format ? 4 : 3,
            aZ = ["right", "left", "up", "down", "front", "back"],
            sZ = {};
          for (const GZ of aZ) sZ[GZ] = this._DownsampleFace(ZZ[GZ], ZZ.size, QZ, fZ);
          ZZ = {
            ...ZZ,
            ...sZ,
            size: QZ
          }
        }
        const aZ = new GZ.d;
        let rZ = 0;
        const NZ = 2 / ZZ.size,
          gZ = NZ,
          IZ = .5 * NZ,
          CZ = IZ - 1;
        for (let GZ = 0; GZ < 6; GZ++) {
          const fZ = this._FileFaces[GZ],
            QZ = ZZ[fZ.name];
          let KZ = CZ;
          const vZ = 5 === ZZ.format ? 4 : 3;
          for (let GZ = 0; GZ < ZZ.size; GZ++) {
            let uZ = CZ;
            for (let gZ = 0; gZ < ZZ.size; gZ++) {
              const CZ = fZ.worldAxisForFileX.scale(uZ).add(fZ.worldAxisForFileY.scale(KZ)).add(fZ.worldAxisForNormal);
              CZ.normalize();
              const qZ = this._AreaElement(uZ - IZ, KZ - IZ) - this._AreaElement(uZ - IZ, KZ + IZ) - this._AreaElement(uZ + IZ, KZ - IZ) + this._AreaElement(uZ + IZ, KZ + IZ);
              let zZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 0],
                hZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 1],
                oZ = QZ[GZ * ZZ.size * vZ + gZ * vZ + 2];
              isNaN(zZ) && (zZ = 0), isNaN(hZ) && (hZ = 0), isNaN(oZ) && (oZ = 0), 0 === ZZ.type && (zZ /= 255, hZ /= 255, oZ /= 255), ZZ.gammaSpace && (zZ = Math.pow((0, sZ.e)(zZ), pZ.f), hZ = Math.pow((0, sZ.e)(hZ), pZ.f), oZ = Math.pow((0, sZ.e)(oZ), pZ.f));
              const nZ = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ZZ = Math.max(zZ, hZ, oZ);
                if (ZZ > nZ) {
                  const fZ = nZ / ZZ;
                  zZ *= fZ, hZ *= fZ, oZ *= fZ
                }
              } else zZ = (0, sZ.e)(zZ, 0, nZ), hZ = (0, sZ.e)(hZ, 0, nZ), oZ = (0, sZ.e)(oZ, 0, nZ);
              const JZ = new yZ.c(zZ, hZ, oZ);
              aZ.addLight(CZ, JZ, qZ), rZ += qZ, uZ += NZ
            }
            KZ += gZ
          }
        }
        const KZ = 6 * (4 * Math.PI) / 6 / rZ;
        return aZ.scaleInPlace(KZ), aZ.convertIncidentRadianceToIrradiance(), aZ.convertIrradianceToLambertianRadiance(), GZ.f.FromHarmonics(aZ)
      }
    }
    NZ._FileFaces = [new rZ("right", new aZ.l(1, 0, 0), new aZ.l(0, 0, -1), new aZ.l(0, -1, 0)), new rZ("left", new aZ.l(-1, 0, 0), new aZ.l(0, 0, 1), new aZ.l(0, -1, 0)), new rZ("up", new aZ.l(0, 1, 0), new aZ.l(1, 0, 0), new aZ.l(0, 0, 1)), new rZ("down", new aZ.l(0, -1, 0), new aZ.l(1, 0, 0), new aZ.l(0, 0, -1)), new rZ("front", new aZ.l(0, 0, 1), new aZ.l(1, 0, 0), new aZ.l(0, -1, 0)), new rZ("back", new aZ.l(0, 0, -1), new aZ.l(-1, 0, 0), new aZ.l(0, -1, 0))], NZ.MAX_HDRI_VALUE = 4096, NZ.PRESERVE_CLAMPED_COLORS = !1
  },
  55564: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      Dispose: () => hZ,
      DumpData: () => zZ,
      DumpDataAsync: () => qZ,
      DumpFramebuffer: () => uZ,
      DumpTools: () => oZ,
      EncodeImageAsync: () => vZ,
      RegisterDumpTools: () => JZ
    });
    var aZ = QZ(44015),
      sZ = QZ(55561),
      GZ = QZ(44107),
      pZ = QZ(43990),
      yZ = QZ(43821),
      rZ = QZ(43838),
      NZ = QZ(44082),
      gZ = QZ(44024);
    let IZ = null;
    async function CZ() {
      return IZ || (IZ = async function() {
        const ZZ = yZ.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ZZ instanceof OffscreenCanvas && rZ.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: fZ
        } = await Promise.resolve().then((() => QZ(43827)));
        if (!fZ.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const aZ = new fZ(ZZ, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        yZ.e.Instances.pop(), yZ.e.OnEnginesDisposedObservable.add((ZZ => {
          aZ && ZZ !== aZ && !aZ.efZ && 0 === yZ.e.Instances.length && hZ()
        })), aZ.getCaps().parallelShaderCompile = void 0;
        const GZ = new sZ.e(aZ),
          {
            passPixelShader: pZ
          } = await QZ.e(403).then((() => QZ(67074))),
          NZ = new sZ.h({
            engine: aZ,
            name: pZ.name,
            fragmentShader: pZ.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ZZ,
          dumpEngine: {
            engine: aZ,
            renderer: GZ,
            wrapper: NZ
          }
        }
      }()), await IZ
    }
    let KZ = (() => {
      var ZZ;
      let fZ, QZ = [];
      return ZZ = class {
        static async EncodeImageAsync(ZZ, fZ, QZ, aZ, sZ, pZ) {
          const yZ = await CZ(),
            rZ = yZ.dumpEngine;
          rZ.engine.setSize(fZ, QZ, !0);
          const NZ = rZ.engine.createRawTexture(ZZ, fZ, QZ, 5, !1, !sZ, 1);
          return rZ.renderer.setViewport(), rZ.renderer.applyEffectWrapper(rZ.wrapper), rZ.wrapper.effect._bindTexture("textureSampler", NZ), rZ.renderer.draw(), NZ.dispose(), await new Promise(((ZZ, fZ) => {
            GZ.e.ToBlob(yZ.canvas, (QZ => {
              QZ ? ZZ(QZ) : fZ(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), aZ, pZ)
          }))
        }
      }, (() => {
        const sZ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        fZ = [gZ.h], (0, aZ.h)(ZZ, null, fZ, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ZZ => "EncodeImageAsync" in ZZ,
            get: ZZ => ZZ.EncodeImageAsync
          },
          metadata: sZ
        }, null, QZ), sZ && Object.defineProperty(ZZ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sZ
        }), (0, aZ.i)(ZZ, QZ)
      })(), ZZ
    })();
    const vZ = KZ.EncodeImageAsync;
    async function uZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        GZ = arguments.length > 5 ? arguments[5] : void 0,
        pZ = arguments.length > 6 ? arguments[6] : void 0;
      const yZ = await QZ.readPixels(0, 0, ZZ, fZ);
      zZ(ZZ, fZ, new Uint8Array(yZ.buffer), aZ, sZ, GZ, !0, void 0, pZ)
    }
    async function qZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sZ = arguments.length > 4 ? arguments[4] : void 0,
        yZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        gZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        IZ = arguments.length > 7 ? arguments[7] : void 0;
      if (QZ instanceof Float32Array) {
        const ZZ = new Uint8Array(QZ.length);
        let fZ = QZ.length;
        for (; fZ--;) {
          const aZ = QZ[fZ];
          ZZ[fZ] = Math.round(255 * (0, pZ.e)(aZ))
        }
        QZ = ZZ
      }
      const CZ = await KZ.EncodeImageAsync(QZ, ZZ, fZ, aZ, yZ, IZ);
      void 0 !== sZ && GZ.e.DownloadBlob(CZ, sZ), CZ.type !== aZ && rZ.b.Warn(`DumpData: The requested mimeType '${aZ}' is not supported. The result has mimeType '${CZ.type}' instead.`);
      const vZ = await CZ.arrayBuffer();
      return gZ ? vZ : `data:${aZ};base64,${(0,NZ.i)(vZ)}`
    }

    function zZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== sZ || aZ || (sZ = ""), qZ(ZZ, fZ, QZ, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sZ, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ZZ => {
        aZ && aZ(ZZ)
      }))
    }

    function hZ() {
      IZ && (IZ?.then((ZZ => {
        ZZ.canvas instanceof HTMLCanvasElement && ZZ.canvas.remove(), ZZ.dumpEngine && (ZZ.dumpEngine.engine.dispose(), ZZ.dumpEngine.renderer.dispose(), ZZ.dumpEngine.wrapper.dispose())
      })), IZ = null)
    }
    const oZ = {
      DumpData: zZ,
      DumpDataAsync: qZ,
      DumpFramebuffer: uZ,
      Dispose: hZ
    };
    let nZ = !1;

    function JZ() {
      if (nZ) return;
      nZ = !0;
      GZ.e.DumpData = zZ, GZ.e.DumpDataAsync = qZ, GZ.e.DumpFramebuffer = uZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);