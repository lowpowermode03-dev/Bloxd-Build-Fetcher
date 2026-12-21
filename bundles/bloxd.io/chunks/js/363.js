export const id = 363;
export const ids = [363];
export const modules = {
  54454: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _ENVTextureLoader: () => tE
    });
    var uE = XE(42989),
      OE = XE(43025),
      pE = XE(43048),
      lE = XE(43020),
      UE = XE(42868),
      DE = XE(43068),
      qE = (XE(43160), XE(43073)),
      CE = XE(43187),
      IE = XE(42877),
      cE = XE(42896),
      LE = XE(43078),
      ME = XE(43094),
      eE = XE(43063),
      AE = XE(42947),
      PE = XE(54463);
    let oE = (() => {
        var EE;
        let mE, pE, lE, UE, DE, cE, AE, oE, JE, yE, bE, HE, hE, jE, zE, QE, SE = [],
          iE = [],
          sE = [],
          RE = [],
          BE = [],
          fE = [],
          KE = [],
          gE = [],
          WE = [],
          xE = [],
          NE = [],
          FE = [],
          wE = [],
          GE = [],
          vE = [],
          nE = [],
          VE = [],
          YE = [],
          kE = [],
          rE = [],
          ZE = [],
          dE = [],
          aE = [],
          tE = [],
          Em = [],
          mm = [],
          Xm = [],
          um = [],
          Om = [];
        return EE = class {
          static get ForceGLSL() {
            return PE.d.ForceGLSL
          }
          static set ForceGLSL(EE) {
            PE.d.ForceGLSL = EE
          }
          static RegisterShaderCodeProcessing(EE, mE) {
            PE.d.RegisterShaderCodeProcessing(EE, mE)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(EE) {
            this._effectWrapper.name = EE
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(EE) {
            this._effectWrapper.alphaMode = EE
          }
          get samples() {
            return this._samples
          }
          set samples(EE) {
            this._samples = Math.min(EE, this._engine.getCaps().maxMSAASamples), this._textures.forEach((EE => {
              EE.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(EE) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), EE && (this._onActivateObserver = this.onActivateObservable.add(EE))
          }
          set onSizeChanged(EE) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(EE)
          }
          set onApply(EE) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(EE)
          }
          set onBeforeRender(EE) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(EE)
          }
          set onAfterRender(EE) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(EE)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(EE) {
            this._forcedOutputTexture = EE
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.jXE
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.zXE(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(mE, XE, uE, pE, lE, UE) {
            let DE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              cE = arguments.length > 7 ? arguments[7] : void 0,
              LE = arguments.length > 8 ? arguments[8] : void 0,
              ME = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              eE = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              AE = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              oE = arguments.length > 12 ? arguments[12] : void 0,
              JE = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              yE = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              bE = arguments.length > 15 ? arguments[15] : void 0,
              HE = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, qE.m)(this, SE), null), this.uniqueId = (0, qE.m)(this, iE, void 0), this.width = ((0, qE.m)(this, sE), (0, qE.m)(this, RE, -1)), this.height = ((0, qE.m)(this, BE), (0, qE.m)(this, fE, -1)), this.nodeMaterialSource = ((0, qE.m)(this, KE), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, qE.m)(this, gE, void 0), this.clearColor = ((0, qE.m)(this, WE), (0, qE.m)(this, xE, void 0)), this.autoClear = ((0, qE.m)(this, NE), (0, qE.m)(this, FE, !0)), this.forceAutoClearInAlphaMode = ((0, qE.m)(this, wE), (0, qE.m)(this, GE, !1)), this.alphaConstants = ((0, qE.m)(this, vE), (0, qE.m)(this, nE, void 0)), this.animations = ((0, qE.m)(this, VE), []), this.enablePixelPerfectMode = (0, qE.m)(this, YE, !1), this.forceFullscreenViewport = ((0, qE.m)(this, kE), (0, qE.m)(this, rE, !0)), this.inspectableCustomProperties = (0, qE.m)(this, ZE), this.scaleMode = (0, qE.m)(this, dE, 1), this.alwaysForcePOT = ((0, qE.m)(this, aE), (0, qE.m)(this, tE, !1)), this._samples = ((0, qE.m)(this, Em), (0, qE.m)(this, mm, 1)), this.adaptScaleToCurrentViewport = ((0, qE.m)(this, Xm), (0, qE.m)(this, um, !1)), this.doNotSerialize = ((0, qE.m)(this, Om), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new CE.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new OE.o(1, 1), this._texelSize = OE.o.Zero(), this.onActivateObservable = new IE.c, this.onSizeChangedObservable = new IE.c, this.onApplyObservable = new IE.c, this.onBeforeRenderObservable = new IE.c, this.onAfterRenderObservable = new IE.c, this.SXE = new IE.c, TE();
            let hE, jE = 1,
              zE = null;
            if (uE && !Array.isArray(uE)) {
              const EE = uE;
              uE = EE.uniforms ?? null, pE = EE.samplers ?? null, jE = EE.size ?? 1, UE = EE.camera ?? null, DE = EE.samplingMode ?? 1, cE = EE.engine, LE = EE.reusable, ME = Array.isArray(EE.defines) ? EE.defines.join("\n") : EE.defines ?? null, eE = EE.textureType ?? 0, AE = EE.vertexUrl ?? "postprocess", oE = EE.indexParameters, JE = EE.blockCompilation ?? !1, yE = EE.textureFormat ?? 5, bE = EE.shaderLanguage ?? 0, zE = EE.uniformBuffers ?? null, HE = EE.extraInitializations, hE = EE.effectWrapper
            } else lE && (jE = "number" === typeof lE ? lE : {
              width: lE.width,
              height: lE.height
            });
            if (this._useExistingThinPostProcess = !!hE, this._effectWrapper = hE ?? new PE.d({
                name: mE,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: XE,
                engine: cE || UE?.hXE().LJ(),
                uniforms: uE,
                samplers: pE,
                uniformBuffers: zE,
                defines: ME,
                vertexUrl: AE,
                indexParameters: oE,
                blockCompilation: !0,
                shaderLanguage: bE,
                extraInitializations: void 0
              }), this.name = mE, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != UE ? (this.jXE = UE, this._scene = UE.hXE(), UE.attachPostProcess(this), this._engine = this._scene.LJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : cE && (this._engine = cE, this._engine.postProcesses.push(this)), this._options = jE, this.renderTargetSamplingMode = DE || 1, this._reusable = LE || !1, this._textureType = eE, this._textureFormat = yE, this._shaderLanguage = bE || 0, this._samplers = pE || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = XE, this._vertexUrl = AE, this._parameters = uE || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = zE || [], this._indexParameters = oE, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const mE = [];
              this._gatherImports(this._engine.isWebGPU && !EE.ForceGLSL, mE), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(JE, ME, HE, mE)
            }
          }
          _gatherImports() {
            let EE = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? EE.push(Promise.all([XE.e(386).then((() => XE(65366)))])) : EE.push(Promise.all([XE.e(387).then((() => XE(65373)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          LJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(EE) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = EE, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new CE.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              uE = arguments.length > 3 ? arguments[3] : void 0,
              OE = arguments.length > 4 ? arguments[4] : void 0,
              pE = arguments.length > 5 ? arguments[5] : void 0,
              lE = arguments.length > 6 ? arguments[6] : void 0,
              UE = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(EE, mE, XE, uE, OE, pE, lE, UE), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let OE = 0; OE < this._textureCache.length; OE++)
              if (this._textureCache[OE].texture.width === EE.width && this._textureCache[OE].texture.height === EE.height && this._textureCache[OE].postProcessChannel === XE && this._textureCache[OE].texture._generateDepthBuffer === mE.generateDepthBuffer && this._textureCache[OE].texture.samples === mE.samples) return this._textureCache[OE].texture;
            const uE = this._engine.createRenderTargetTexture(EE, mE);
            return this._textureCache.push({
              texture: uE,
              postProcessChannel: XE,
              lastUsedRenderId: -1
            }), uE
          }
          _flushTextureCache() {
            const EE = this._renderId;
            for (let mE = this._textureCache.length - 1; mE >= 0; mE--)
              if (EE - this._textureCache[mE].lastUsedRenderId > 100) {
                let EE = !1;
                for (let XE = 0; XE < this._textures.length; XE++)
                  if (this._textures.data[XE] === this._textureCache[mE].texture) {
                    EE = !0;
                    break
                  } EE || (this._textureCache[mE].texture.dispose(), this._textureCache.splice(mE, 1))
              }
          }
          resize(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = EE, this.height = mE;
            let pE = null;
            if (XE)
              for (let DE = 0; DE < XE._postProcesses.length; DE++)
                if (null !== XE._postProcesses[DE]) {
                  pE = XE._postProcesses[DE];
                  break
                } const lE = {
                width: this.width,
                height: this.height
              },
              UE = {
                generateMipMaps: uE,
                generateDepthBuffer: OE || pE === this,
                generateStencilBuffer: (OE || pE === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(lE, UE, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(lE, UE, 1)), this._texelSize.zXE(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let EE;
            if (this._shareOutputWithPostProcess) EE = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) EE = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let mE;
              EE = this.inputTexture;
              for (let XE = 0; XE < this._textureCache.length; XE++)
                if (this._textureCache[XE].texture === EE) {
                  mE = this._textureCache[XE];
                  break
                } mE && (mE.lastUsedRenderId = this._renderId)
            }
            return EE
          }
          activate(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              XE = arguments.length > 2 ? arguments[2] : void 0;
            const OE = null === EE || void 0 !== EE.cameraRigMode ? EE || this.jXE : null,
              pE = OE?.hXE() ?? EE,
              lE = pE.LJ(),
              UE = lE.getCaps().maxTextureSize,
              DE = (mE ? mE.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              qE = (mE ? mE.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let CE = this._options.width || DE,
              IE = this._options.height || qE;
            const cE = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let LE = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const EE = lE.currentViewport;
                EE && (CE *= EE.width, IE *= EE.height)
              }(cE || this.alwaysForcePOT) && (this._options.width || (CE = lE.needPOTTextures ? (0, uE.e)(CE, UE, this.scaleMode) : CE), this._options.height || (IE = lE.needPOTTextures ? (0, uE.e)(IE, UE, this.scaleMode) : IE)), this.width === CE && this.height === IE && (LE = this._getTarget()) || this.resize(CE, IE, OE, cE, XE), this._textures.forEach((EE => {
                EE.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(EE, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return LE || (LE = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.zXE(DE / CE, qE / IE), this._engine.bindFramebuffer(LE, 0, DE, qE, this.forceFullscreenViewport)) : (this._scaleRatio.zXE(1, 1), this._engine.bindFramebuffer(LE, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(OE), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : pE.clearColor, pE._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), LE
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
            let EE;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.LJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), EE = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", EE?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let EE = this._textureCache.length - 1; EE >= 0; EE--) this._textureCache[EE].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(EE) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = EE.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(EE) {
            let mE;
            if (EE = EE || this.jXE, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (mE = this._parentContainer.postProcesses.indexOf(this), mE > -1 && this._parentContainer.postProcesses.splice(mE, 1), this._parentContainer = null), mE = this._engine.postProcesses.indexOf(this), -1 !== mE && this._engine.postProcesses.splice(mE, 1), this.SXE.notifyObservers(), EE) {
              if (EE.detachPostProcess(this), mE = EE._postProcesses.indexOf(this), 0 === mE && EE._postProcesses.length > 0) {
                const EE = this.jXE._getFirstPostProcess();
                EE && EE.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const EE = ME.c.Serialize(this),
              mE = this.getCamera() || this._scene && this._scene.activeCamera;
            return EE.customType = "BABYLON." + this.getClassName(), EE.cameraId = mE ? mE.id : null, EE.reusable = this._reusable, EE.textureType = this._textureType, EE.fragmentUrl = this._fragmentUrl, EE.parameters = this._parameters, EE.samplers = this._samplers, EE.uniformBuffers = this._uniformBuffers, EE.options = this._options, EE.defines = this._postProcessDefines, EE.textureFormat = this._textureFormat, EE.vertexUrl = this._vertexUrl, EE.indexParameters = this._indexParameters, EE
          }
          clone() {
            const mE = this.serialize();
            mE._engine = this._engine, mE.cameraId = null;
            const XE = EE.Parse(mE, this._scene, "");
            return XE ? (XE.onActivateObservable = this.onActivateObservable.clone(), XE.onSizeChangedObservable = this.onSizeChangedObservable.clone(), XE.onApplyObservable = this.onApplyObservable.clone(), XE.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), XE.onAfterRenderObservable = this.onAfterRenderObservable.clone(), XE._prePassEffectConfiguration = this._prePassEffectConfiguration, XE) : null
          }
          static Parse(EE, mE, XE) {
            const uE = (0, eE.c)(EE.customType);
            if (!uE || !uE._Parse) return null;
            const OE = mE ? mE.getCameraById(EE.cameraId) : null;
            return uE._Parse(EE, OE, mE, XE)
          }
          static _Parse(mE, XE, uE, OE) {
            return ME.c.Parse((() => new EE(mE.name, mE.fragmentUrl, mE.parameters, mE.samplers, mE.options, XE, mE.renderTargetSamplingMode, mE._engine, mE.reusable, mE.defines, mE.textureType, mE.vertexUrl, mE.indexParameters, !1, mE.textureFormat)), mE, uE, OE)
          }
        }, (() => {
          const XE = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          mE = [(0, LE.F)()], pE = [(0, LE.F)()], lE = [(0, LE.F)()], UE = [(0, LE.F)()], DE = [(0, LE.F)()], cE = [(0, LE.q)()], AE = [(0, LE.F)()], oE = [(0, LE.F)()], JE = [(0, LE.F)()], yE = [(0, LE.F)()], bE = [(0, LE.F)()], HE = [(0, LE.F)()], hE = [(0, LE.F)()], jE = [(0, LE.F)()], zE = [(0, LE.F)("samples")], QE = [(0, LE.F)()], (0, qE.j)(EE, null, pE, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: EE => "name" in EE,
              get: EE => EE.name
            },
            metadata: XE
          }, null, SE), (0, qE.j)(EE, null, JE, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: EE => "alphaMode" in EE,
              get: EE => EE.alphaMode
            },
            metadata: XE
          }, null, SE), (0, qE.j)(null, null, mE, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: EE => "uniqueId" in EE,
              get: EE => EE.uniqueId,
              set: (EE, mE) => {
                EE.uniqueId = mE
              }
            },
            metadata: XE
          }, iE, sE), (0, qE.j)(null, null, lE, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: EE => "width" in EE,
              get: EE => EE.width,
              set: (EE, mE) => {
                EE.width = mE
              }
            },
            metadata: XE
          }, RE, BE), (0, qE.j)(null, null, UE, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: EE => "height" in EE,
              get: EE => EE.height,
              set: (EE, mE) => {
                EE.height = mE
              }
            },
            metadata: XE
          }, fE, KE), (0, qE.j)(null, null, DE, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: EE => "renderTargetSamplingMode" in EE,
              get: EE => EE.renderTargetSamplingMode,
              set: (EE, mE) => {
                EE.renderTargetSamplingMode = mE
              }
            },
            metadata: XE
          }, gE, WE), (0, qE.j)(null, null, cE, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: EE => "clearColor" in EE,
              get: EE => EE.clearColor,
              set: (EE, mE) => {
                EE.clearColor = mE
              }
            },
            metadata: XE
          }, xE, NE), (0, qE.j)(null, null, AE, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: EE => "autoClear" in EE,
              get: EE => EE.autoClear,
              set: (EE, mE) => {
                EE.autoClear = mE
              }
            },
            metadata: XE
          }, FE, wE), (0, qE.j)(null, null, oE, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: EE => "forceAutoClearInAlphaMode" in EE,
              get: EE => EE.forceAutoClearInAlphaMode,
              set: (EE, mE) => {
                EE.forceAutoClearInAlphaMode = mE
              }
            },
            metadata: XE
          }, GE, vE), (0, qE.j)(null, null, yE, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: EE => "alphaConstants" in EE,
              get: EE => EE.alphaConstants,
              set: (EE, mE) => {
                EE.alphaConstants = mE
              }
            },
            metadata: XE
          }, nE, VE), (0, qE.j)(null, null, bE, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: EE => "enablePixelPerfectMode" in EE,
              get: EE => EE.enablePixelPerfectMode,
              set: (EE, mE) => {
                EE.enablePixelPerfectMode = mE
              }
            },
            metadata: XE
          }, YE, kE), (0, qE.j)(null, null, HE, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: EE => "forceFullscreenViewport" in EE,
              get: EE => EE.forceFullscreenViewport,
              set: (EE, mE) => {
                EE.forceFullscreenViewport = mE
              }
            },
            metadata: XE
          }, rE, ZE), (0, qE.j)(null, null, hE, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: EE => "scaleMode" in EE,
              get: EE => EE.scaleMode,
              set: (EE, mE) => {
                EE.scaleMode = mE
              }
            },
            metadata: XE
          }, dE, aE), (0, qE.j)(null, null, jE, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: EE => "alwaysForcePOT" in EE,
              get: EE => EE.alwaysForcePOT,
              set: (EE, mE) => {
                EE.alwaysForcePOT = mE
              }
            },
            metadata: XE
          }, tE, Em), (0, qE.j)(null, null, zE, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: EE => "_samples" in EE,
              get: EE => EE._samples,
              set: (EE, mE) => {
                EE._samples = mE
              }
            },
            metadata: XE
          }, mm, Xm), (0, qE.j)(null, null, QE, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: EE => "adaptScaleToCurrentViewport" in EE,
              get: EE => EE.adaptScaleToCurrentViewport,
              set: (EE, mE) => {
                EE.adaptScaleToCurrentViewport = mE
              }
            },
            metadata: XE
          }, um, Om), XE && Object.defineProperty(EE, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: XE
          })
        })(), EE
      })(),
      JE = !1;

    function TE() {
      JE || (JE = !0, AE.c.prototype.setTextureFromPostProcess = function(EE, mE, XE) {
        let uE = null;
        mE && (mE._forcedOutputTexture ? uE = mE._forcedOutputTexture : mE._textures.data[mE._currentRenderTextureInd] && (uE = mE._textures.data[mE._currentRenderTextureInd])), this._bindTexture(EE, uE?.texture ?? null, XE)
      }, AE.c.prototype.setTextureFromPostProcessOutput = function(EE, mE, XE) {
        this._bindTexture(EE, mE?._outputTexture?.texture ?? null, XE)
      }, cE.e.prototype.setTextureFromPostProcess = function(EE, mE) {
        this._engine.setTextureFromPostProcess(this._samplers[EE], mE, EE)
      }, cE.e.prototype.setTextureFromPostProcessOutput = function(EE, mE) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[EE], mE, EE)
      }, (0, eE.d)("BABYLON.PostProcess", oE))
    }
    var yE = XE(42898),
      bE = XE(54449),
      HE = XE(43216),
      hE = XE(43200),
      jE = XE(43228),
      zE = XE(43043),
      QE = XE(42941),
      SE = XE(43266);
    class iE {
      get renderList() {
        return this._renderList
      }
      set renderList(EE) {
        this._renderList !== EE && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), EE && (this._unObserveRenderList = (0, zE.k)(EE, this._renderListHasChanged)), this._renderList = EE)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(EE) {
        EE !== this._disableImageProcessing && (this._disableImageProcessing = EE, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(EE) {
        this._disableDepthPrePass = EE, this._renderingManager.disableDepthPrePass = EE
      }
      get name() {
        return this._name
      }
      set name(EE) {
        if (this._name !== EE) {
          if (this._name = EE, this._sceneUBOs)
            for (let EE = 0; EE < this._sceneUBOs.length; ++EE) this._sceneUBOs[EE].name = `Scene ubo #${EE} for ${this.name}`;
          if (this._scene)
            for (let EE = 0; EE < this._renderPassIds.length; ++EE) {
              const mE = this._renderPassIds[EE];
              this._engine._renderPassNames[mE] = `${this._name}#${EE}`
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
      setMaterialForRendering(EE, mE) {
        let XE;
        XE = Array.isArray(EE) ? EE : [EE];
        for (let uE = 0; uE < XE.length; ++uE)
          for (let EE = 0; EE < this.options.numPasses; ++EE) {
            let OE = XE[uE];
            XE[uE].iXE && (OE = XE[uE].sXE), OE.setMaterialForRenderPass(this._renderPassIds[EE], void 0 !== mE ? Array.isArray(mE) ? mE[EE] : mE : void 0)
          }
      }
      _freezeActiveMeshes(EE) {
        this._freezeActiveMeshesCancel = (0, QE.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, EE)
            for (let EE = 0; EE < this._activeMeshes.length; EE++) this._activeMeshes.data[EE]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((EE, mE) => {
          this._freezeActiveMeshesCancel = null, mE ? (yE.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), EE && yE.d.Error(EE)) : (yE.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), EE && (yE.d.Error(EE), EE.stack && yE.d.Error(EE.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let EE = 0; EE < this._activeMeshes.length; EE++) this._activeMeshes.data[EE]._unFreeze();
        this._isFrozen = !1
      }
      constructor(EE, mE, XE) {
        this._unObserveRenderList = null, this._renderListHasChanged = (EE, mE) => {
          const XE = this._renderList ? this._renderList.length : 0;
          if (0 === mE && XE > 0 || 0 === XE)
            for (const uE of this._scene.meshes) uE._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new IE.c, this.onAfterRenderObservable = new IE.c, this.onBeforeRenderingManagerRenderObservable = new IE.c, this.onAfterRenderingManagerRenderObservable = new IE.c, this.onInitRenderingObservable = new IE.c, this.onFinishRenderingObservable = new IE.c, this.onFastPathRenderObservable = new IE.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new CE.h(256), this._activeBoundingBoxes = new CE.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = EE, this._scene = mE, this._engine = this._scene.LJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...XE
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new jE.b(mE), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const EE of this._scene.lights) EE.getTypeID() === SE.e.LIGHTTYPEID_CLUSTERED_CONTAINER && EE.isSupported && EE._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let EE = 0; EE < this.options.numPasses; ++EE) this._engine.releaseRenderPassId(this._renderPassIds[EE]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let EE = 0; EE < this.options.numPasses; ++EE) this._renderPassIds[EE] = this._engine.createRenderPassId(`${this.name}#${EE}`)
      }
      _createSceneUBO(EE, mE) {
        const XE = this._scene.LJ(),
          uE = new hE.c(XE, void 0, mE, EE, void 0, !1);
        return uE.addUniform("viewProjection", 16), mE && uE.addUniform("viewProjectionR", 16), uE.addUniform("view", 16), uE.addUniform("projection", 16), uE.addUniform("vEyePosition", 4), uE.addUniform("inverseProjection", 16), uE
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const EE = this._engine._currentRenderTarget,
          mE = !(!EE || !EE.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const EE = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${EE} for ${this.name}`, mE)), this._sceneUBOIsMultiview.push(mE)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== mE && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, mE), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = mE);
        const XE = this._sceneUBOs[this._currentSceneUBOIndex++];
        return XE.unbindEffect(), XE
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(EE) {
        this._refreshRate = EE, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(EE, mE) {
        this.prepareRenderList(), this.initRender(EE, mE);
        const XE = this._checkReadiness();
        return this.finishRender(), XE
      }
      prepareRenderList() {
        const EE = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let mE = 0; mE < this._waitingRenderList.length; mE++) {
              const XE = this._waitingRenderList[mE],
                uE = EE.getMeshById(XE);
              uE && this.renderList.push(uE)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const EE = this._scene.meshes;
          for (let mE = 0; mE < EE.length; mE++) {
            const XE = EE[mE];
            this.renderListPredicate(XE) && this.renderList.push(XE)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(EE, mE) {
        const XE = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), XE && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(XE.getViewMatrix(), XE.getProjectionMatrix(!0)), this._scene._activeCamera = XE, this._engine.setViewport(XE.rigParent ? XE.rigParent.viewport : XE.viewport, EE, mE)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const EE = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (EE.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), EE._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== EE.activeCamera && EE.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), EE.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[EE], this.onBeforeRenderObservable.notifyObservers(EE);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(EE);
        else {
          const mE = this._prepareRenderingManager(EE),
            XE = this._scene.getOutlineRenderer?.(),
            uE = XE?.enabled;
          XE && (XE.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(EE), this._renderingManager.render(this.customRenderFunction, mE, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(EE), XE && (XE.enabled = uE)
        }
        mE || this.onAfterRenderObservable.notifyObservers(EE), this._engine.currentRenderPassId = XE
      }
      _checkReadiness() {
        const EE = this._scene,
          mE = this._engine.currentRenderPassId;
        let XE = !0;
        EE.getViewMatrix() || EE.updateTransformMatrix();
        const uE = this.options.numPasses;
        for (let OE = 0; OE < uE && XE; OE++) {
          const mE = this.renderList ? this.renderList : EE.frameGraph ? EE.meshes : EE.getActiveMeshes().data,
            pE = this.renderList || EE.frameGraph ? mE.length : EE.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[OE], this.onBeforeRenderObservable.notifyObservers(OE);
          let lE = null,
            UE = pE;
          this.getCustomRenderList && (lE = this.getCustomRenderList(OE, mE, pE), lE && (UE = lE.length)), lE || (lE = mE), this.options.doNotChangeAspectRatio || EE.updateTransformMatrix(!0);
          for (let EE = 0; EE < UE && XE; ++EE) {
            const mE = lE[EE];
            if (!mE.isEnabled() || mE.isBlocked || !mE.isVisible || !mE.cW) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(mE, this.refreshRate, !0)) {
                XE = !1;
                continue
              }
            } else if (!mE.isReady(!0)) {
              XE = !1;
              continue
            }
            let uE = mE._edgesRenderer,
              OE = mE.hasThinInstances;
            if (mE.iXE) {
              const EE = mE.sXE;
              EE.edgesShareWithInstances && EE._edgesRenderer?.isEnabled && (uE = EE._edgesRenderer, OE = !0)
            } else mE.RXE && mE.edgesShareWithInstances && (OE = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && uE?.isEnabled && (uE.isReady(OE) || (XE = !1))
          }
          if (this.renderParticles && EE.particlesEnabled) {
            const mE = this.particleSystemList || EE.eW;
            for (const EE of mE) EE.isReady() || (XE = !1)
          }
          if (this.renderSprites && EE.spritesEnabled) {
            const mE = this.spriteManagerList || EE.spriteManagers;
            if (mE)
              for (const uE of mE) EE.activeCamera && 0 === (uE.layerMask & EE.activeCamera.layerMask) || uE.isReady && !uE.isReady() && (XE = !1)
          }
          this.onAfterRenderObservable.notifyObservers(OE), uE > 1 && (EE.incrementRenderId(), EE.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = mE, XE
      }
      _prepareRenderingManager() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this._scene;
        let uE, OE, pE = null;
        const lE = this.renderList ? this.renderList : XE.frameGraph ? XE.meshes : XE.getActiveMeshes().data,
          UE = this.renderList || XE.frameGraph ? lE.length : XE.getActiveMeshes().length;
        if (this.getCustomRenderList && (pE = this.getCustomRenderList(EE, lE, UE)), pE) uE = pE.length, OE = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !mE && !this._engine.isWebGPU) return lE;
          this._defaultRenderListPrepared = !0, pE = lE, uE = UE, OE = !this.renderList || this.forceLayerMaskCheck
        }
        const DE = XE.activeCamera,
          qE = this.cameraForLOD ?? DE,
          CE = XE.getBoundingBoxRenderer?.();
        if (XE._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && CE) {
            CE.reset();
            for (let EE = 0; EE < this._activeBoundingBoxes.length; EE++) {
              const mE = this._activeBoundingBoxes.data[EE];
              CE.renderList.push(mE)
            }
          }
          return pE
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), CE && CE.reset(), this.renderMeshes) {
          const EE = XE.getRenderId(),
            mE = XE.getFrameId();
          for (let lE = 0; lE < uE; lE++) {
            const uE = pE[lE];
            if (uE && !uE.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(uE, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!uE.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let pE, lE;
              if (qE) {
                const EE = uE._internalAbstractMeshDataInfo._currentLOD.get(qE);
                EE && EE[1] === mE ? pE = EE[0] : (pE = XE.customLODSelector ? XE.customLODSelector(uE, qE) : uE.getLOD(qE), EE ? (EE[0] = pE, EE[1] = mE) : uE._internalAbstractMeshDataInfo._currentLOD.set(qE, [pE, mE]))
              } else pE = uE;
              if (!pE) continue;
              if (pE !== uE && 0 !== pE.billboardMode && pE.computeWorldMatrix(), pE._preActivateForIntermediateRendering(EE), lE = !(!OE || !DE) && 0 === (uE.layerMask & DE.layerMask), uE.isEnabled() && uE.isVisible && uE.cW && !lE) {
                if (this._activeMeshes.push(uE), pE._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, pE !== uE && pE._activate(EE, !0), this.enableBoundingBoxRendering && CE && CE._preActiveMesh(uE), uE._activate(EE, !0) && uE.cW.length) {
                  uE.iXE ? uE._internalAbstractMeshDataInfo._actAsRegularMesh && (pE = uE) : pE._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, pE._internalAbstractMeshDataInfo._isActiveIntermediate = !0, XE._prepareSkeleton(pE);
                  for (let EE = 0; EE < pE.cW.length; EE++) {
                    const mE = pE.cW[EE];
                    this.enableBoundingBoxRendering && CE && CE._evaluateSubMesh(uE, mE), this._renderingManager.dispatch(mE, pE)
                  }
                }
                uE._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && CE && mE)
          for (let IE = 0; IE < CE.renderList.length; IE++) {
            const EE = CE.renderList.data[IE];
            this._activeBoundingBoxes.push(EE)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const EE = this.particleSystemList || XE.eW;
          for (let mE = 0; mE < EE.length; mE++) {
            const XE = EE[mE],
              uE = XE.emitter;
            XE.isStarted() && uE && (!uE.position || uE.isEnabled()) && this._renderingManager.dispatchParticles(XE)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return pE
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(EE, mE, XE, uE)
      }
      setRenderingAutoClearDepthStencil(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(EE, mE, XE, uE), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const EE = new iE(this.name, this._scene, this.options);
        return this.renderList && (EE.renderList = this.renderList.slice(0)), EE
      }
      dispose() {
        const EE = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          mE = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let XE = 0; XE < mE; XE++) {
          const mE = EE[XE];
          mE && void 0 !== mE.getMaterialForRenderPass(this.renderPassId) && mE.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const XE of this._sceneUBOs) XE.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === iE.REFRESHRATE_RENDER_ONCE && (this.refreshRate = iE.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    iE.REFRESHRATE_RENDER_ONCE = 0, iE.REFRESHRATE_RENDER_ONEVERYFRAME = 1, iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var sE = XE(42929);
    class RE extends bE.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(EE) {
        this._objectRenderer.renderListPredicate = EE
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(EE) {
        this._objectRenderer.renderList = EE
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(EE) {
        this._objectRenderer.particleSystemList = EE
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(EE) {
        this._objectRenderer.getCustomRenderList = EE
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(EE) {
        this._objectRenderer.renderParticles = EE
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(EE) {
        this._objectRenderer.renderSprites = EE
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(EE) {
        this._objectRenderer.enableBoundingBoxRendering = EE
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(EE) {
        this._objectRenderer.enableOutlineRendering = EE
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(EE) {
        this._objectRenderer.forceLayerMaskCheck = EE
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(EE) {
        this._objectRenderer.activeCamera = EE
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(EE) {
        this._objectRenderer.cameraForLOD = EE
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(EE) {
        this._objectRenderer.disableImageProcessing = EE
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(EE) {
        this._objectRenderer.customIsReadyFunction = EE
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(EE) {
        this._objectRenderer.customRenderFunction = EE
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(EE) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(EE)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(EE) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(EE)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(EE) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(EE)
      }
      set onClear(EE) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(EE)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(EE) {
        this._objectRenderer._waitingRenderList = EE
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
      setMaterialForRendering(EE, mE) {
        this._objectRenderer.setMaterialForRendering(EE, mE)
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
      set boundingBoxSize(EE) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(EE)) return;
        this._boundingBoxSize = EE;
        const mE = this.hXE();
        mE && mE.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(EE, mE, XE) {
        let uE, pE, lE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          UE = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          DE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          qE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          CE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : bE.e.TRILINEAR_SAMPLINGMODE,
          cE = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          LE = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ME = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          eE = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          AE = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          PE = arguments.length > 13 ? arguments[13] : void 0,
          oE = arguments.length > 14 ? arguments[14] : void 0,
          JE = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          TE = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          HE = !0,
          hE = !1;
        if ("object" === typeof lE) {
          const EE = lE;
          lE = !!EE.generateMipMaps, UE = EE.doNotChangeAspectRatio ?? !0, DE = EE.type ?? 0, qE = !!EE.isCube, CE = EE.samplingMode ?? bE.e.TRILINEAR_SAMPLINGMODE, cE = EE.generateDepthBuffer ?? !0, LE = !!EE.generateStencilBuffer, ME = !!EE.isMulti, eE = EE.format ?? 5, AE = !!EE.delayAllocation, PE = EE.samples, oE = EE.creationFlags, JE = !!EE.noColorAttachment, TE = !!EE.useSRGBBuffer, uE = EE.colorAttachment, HE = EE.gammaSpace ?? HE, pE = EE.existingObjectRenderer, hE = !!EE.enableClusteredLights
        }
        if (super(null, XE, !lE, void 0, CE, void 0, void 0, void 0, void 0, eE), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new IE.c, this.onAfterUnbindObservable = new IE.c, this.onClearObservable = new IE.c, this.onResizeObservable = new IE.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = OE.s.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(XE = this.hXE())) return;
        const jE = this.hXE().LJ();
        this._gammaSpace = HE, this._coordinatesMode = bE.e.PROJECTION_MODE, this.name = EE, this.isRenderTarget = !0, this._initialSizeParameter = mE, this._dontDisposeObjectRenderer = !!pE, this._processSizeParameter(mE), this._objectRenderer = pE ?? new iE(EE, XE, {
          numPasses: qE ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: UE,
          enableClusteredLights: hE
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const EE = this._scene;
          if (!this._disableEngineStages)
            for (const mE of EE._beforeRenderTargetClearStage) mE.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(jE) : this.skipInitialClear || jE.clear(this.clearColor ?? EE.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || EE.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const mE of EE._beforeRenderTargetDrawStage) mE.action(this, this._currentFaceIndex, this._currentLayer);
          jE._debugPushGroup && jE._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (jE._debugPopGroup && jE._debugPopGroup(), !this._disableEngineStages)
            for (const mE of this._scene._afterRenderTargetDrawStage) mE.action(this, this._currentFaceIndex, this._currentLayer);
          const EE = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const mE of this._scene._afterRenderTargetPostProcessStage) mE.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = EE), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), jE) : yE.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(jE) : this.skipInitialClear || jE.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = jE.onResizeObservable.add((() => {})), this._generateMipMaps = !!lE, this._doNotChangeAspectRatio = UE, ME || (this._renderTargetOptions = {
          generateMipMaps: lE,
          type: DE,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: cE,
          generateStencilBuffer: LE,
          samples: PE,
          creationFlags: oE,
          noColorAttachment: JE,
          useSRGBBuffer: TE,
          colorAttachment: uE,
          label: this.name
        }, this.samplingMode === bE.e.NEAREST_SAMPLINGMODE && (this.wrapU = bE.e.CLAMP_ADDRESSMODE, this.wrapV = bE.e.CLAMP_ADDRESSMODE), AE || (qE ? (this._renderTarget = XE.LJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = bE.e.INVCUBIC_MODE, this._textureMatrix = OE.c.Identity()) : this._renderTarget = XE.LJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== PE && (this.samples = PE)))
      }
      createDepthStencilTexture() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          pE = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(EE, mE, XE, uE, OE, pE)
      }
      _processSizeParameter(EE) {
        if (EE.ratio) {
          this._sizeRatio = EE.ratio;
          const mE = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(mE.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(mE.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = EE
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(EE) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(EE))
      }
      addPostProcess(EE) {
        if (!this._postProcessManager) {
          const EE = this.hXE();
          if (!EE) return;
          this._postProcessManager = new HE.b(EE), this._postProcesses = new Array
        }
        this._postProcesses.push(EE), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (EE)
            for (const EE of this._postProcesses) EE.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(EE) {
        if (!this._postProcesses) return;
        const mE = this._postProcesses.indexOf(EE); - 1 !== mE && (this._postProcesses.splice(mE, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(EE) {
        this._objectRenderer.refreshRate = EE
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
        const EE = this._size.layers;
        if (EE) return EE;
        const mE = this._size.depth;
        return mE || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(EE) {
        const mE = Math.max(1, this.getRenderSize() * EE);
        this.resize(mE)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(EE) {
        const mE = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const XE = this.hXE();
        XE && (this._processSizeParameter(EE), this._renderTarget = mE ? XE.LJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : XE.LJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(EE, mE)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => XE(54467))).then((EE => this._dumpTools = EE))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const EE = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), EE
      }
      _render() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = this.hXE();
        if (!XE) return;
        void 0 !== this.useCameraPostProcesses && (EE = this.useCameraPostProcesses);
        const uE = XE.LJ();
        if (uE._debugPushGroup && uE._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let OE = 0; OE < 6; OE++) this._renderToTarget(OE, EE, mE), XE.incrementRenderId(), XE.resetCachedMaterial();
          else this._renderToTarget(0, EE, mE);
        else
          for (let OE = 0; OE < this.getRenderLayers(); OE++) this._renderToTarget(0, EE, mE, OE), XE.incrementRenderId(), XE.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), uE._debugPopGroup && uE._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(EE, mE) {
        const XE = EE * mE,
          OE = (0, uE.o)(XE + 16384 / (128 + XE));
        return Math.min((0, uE.d)(EE), OE)
      }
      _bindFrameBuffer() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const XE = this.hXE();
        if (!XE) return;
        const uE = XE.LJ();
        this._renderTarget && uE.bindFramebuffer(this._renderTarget, this.isCube ? EE : void 0, void 0, void 0, this.ignoreCameraViewport, 0, mE)
      }
      _unbindFrameBuffer(EE, mE) {
        this._renderTarget && EE.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(mE)
        }))
      }
      _prepareFrame(EE, mE, XE, uE) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(mE, XE) : uE && EE.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(mE, XE)
      }
      _renderToTarget(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const OE = this.hXE();
        if (!OE) return;
        const pE = OE.LJ();
        this._currentFaceIndex = EE, this._currentLayer = uE, this._currentUseCameraPostProcess = mE, this._currentDumpForDebug = XE, this._prepareFrame(OE, EE, uE, mE), this._objectRenderer.render(EE + uE, !0), this._unbindFrameBuffer(pE, EE), this._texture && this.isCube && 5 === EE && pE.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(EE, mE, XE, uE)
      }
      setRenderingAutoClearDepthStencil(EE, mE) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(EE, mE)
      }
      clone() {
        const EE = this.getSize(),
          mE = new RE(this.name, EE, this.hXE(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return mE.hasAlpha = this.hasAlpha, mE.level = this.level, mE.coordinatesMode = this.coordinatesMode, this.renderList && (mE.renderList = this.renderList.slice(0)), mE
      }
      serialize() {
        if (!this.name) return null;
        const EE = super.serialize();
        if (EE.renderTargetSize = this.getRenderSize(), EE.renderList = [], this.renderList)
          for (let mE = 0; mE < this.renderList.length; mE++) EE.renderList.push(this.renderList[mE].id);
        return EE
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.hXE().LJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const EE = this.hXE();
        if (!EE) return;
        let mE = EE.customRenderTargets.indexOf(this);
        mE >= 0 && EE.customRenderTargets.splice(mE, 1);
        for (const XE of EE.cameras) mE = XE.customRenderTargets.indexOf(this), mE >= 0 && XE.customRenderTargets.splice(mE, 1);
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
    RE.REFRESHRATE_RENDER_ONCE = iE.REFRESHRATE_RENDER_ONCE, RE.REFRESHRATE_RENDER_ONEVERYFRAME = iE.REFRESHRATE_RENDER_ONEVERYFRAME, RE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(RE.prototype, "noPrePassRenderer") || Object.defineProperty(RE.prototype, "noPrePassRenderer", (0, sE.f)("RenderTargetTexture", "noPrePassRenderer"));
    var BE = XE(42884);
    class fE extends PE.d {
      _gatherImports(EE, mE) {
        EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(394).then((() => XE(65431)))]))) : mE.push(Promise.all([XE.e(395).then((() => XE(65435)))])), super._gatherImports(EE, mE)
      }
      constructor(EE) {
        let mE = arguments.length > 2 ? arguments[2] : void 0;
        const XE = {
          name: EE,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: fE.FragmentUrl,
          ...mE
        };
        XE.engine || (XE.engine = BE.b.LastCreatedEngine), super(XE)
      }
    }
    fE.FragmentUrl = "pass";
    class KE extends PE.d {
      _gatherImports(EE, mE) {
        EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(396).then((() => XE(65439)))]))) : mE.push(Promise.all([XE.e(397).then((() => XE(65442)))])), super._gatherImports(EE, mE)
      }
      constructor(EE) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: EE,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: KE.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(EE) {
        if (!(EE < 0 || EE > 5)) switch (this._face = EE, this._face) {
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
    KE.FragmentUrl = "passCube";
    (() => {
      var EE;
      let mE, XE = oE,
        uE = [];
      EE = class extends XE {
        get face() {
          return this._effectWrapper.face
        }
        set face(EE) {
          this._effectWrapper.face = EE
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(EE, mE) {
          let XE = arguments.length > 4 ? arguments[4] : void 0;
          const OE = {
            size: "number" === typeof mE ? mE : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: XE,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...mE
          };
          super(EE, fE.FragmentUrl, {
            effectWrapper: "number" !== typeof mE && mE.effectWrapper ? void 0 : new KE(EE, XE, OE),
            ...OE
          }), (0, qE.m)(this, uE)
        }
        static _Parse(mE, XE, uE, OE) {
          return ME.c.Parse((() => new EE(mE.name, mE.options, XE, mE.renderTargetSamplingMode, mE._engine, mE.reusable)), mE, uE, OE)
        }
      }, (() => {
        const OE = "function" === typeof Symbol && Symbol.metadata ? Object.create(XE[Symbol.metadata] ?? null) : void 0;
        mE = [(0, LE.F)()], (0, qE.j)(EE, null, mE, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: EE => "face" in EE,
            get: EE => EE.face
          },
          metadata: OE
        }, null, uE), OE && Object.defineProperty(EE, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OE
        })
      })()
    })();
    var gE = XE(43145);
    gE.f, gE.b;
    XE(54467);
    var WE = XE(43142);
    const xE = "image/png",
      NE = [134, 22, 135, 150, 246, 214, 150, 54];

    function FE(EE) {
      const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
      let XE = 0;
      for (let lE = 0; lE < NE.length; lE++)
        if (mE.getUint8(XE++) !== NE[lE]) return yE.d.Error("Not a babylon environment map"), null;
      let uE, OE = "";
      for (; uE = mE.getUint8(XE++);) OE += String.fromCharCode(uE);
      let pE = JSON.parse(OE);
      return pE = wE(pE), pE.binaryDataPosition = XE, pE.specular && (pE.specular.lodGenerationScale = pE.specular.lodGenerationScale || .8), pE
    }

    function wE(EE) {
      if (EE.version > 2) throw new Error(`Unsupported babylon environment map version "${EE.version}". Latest supported version is "2".`);
      return 2 === EE.version ? EE : EE = {
        ...EE,
        version: 2,
        imageType: xE
      }
    }

    function GE(EE, mE) {
      const XE = (mE = wE(mE)).specular;
      let uE = Math.log2(mE.width);
      if (uE = Math.round(uE) + 1, XE.mipmaps.length !== 6 * uE) throw new Error(`Unsupported specular mipmaps number "${XE.mipmaps.length}"`);
      const OE = new Array(uE);
      for (let pE = 0; pE < uE; pE++) {
        OE[pE] = new Array(6);
        for (let uE = 0; uE < 6; uE++) {
          const lE = XE.mipmaps[6 * pE + uE];
          OE[pE][uE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + lE.position, lE.length)
        }
      }
      return OE
    }

    function vE(EE, mE) {
      mE = wE(mE);
      const XE = new Array(6),
        uE = mE.irradiance?.irradianceTexture;
      if (uE) {
        if (6 !== uE.faces.length) throw new Error(`Incorrect irradiance texture faces number "${uE.faces.length}"`);
        for (let OE = 0; OE < 6; OE++) {
          const pE = uE.faces[OE];
          XE[OE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + pE.position, pE.length)
        }
      }
      return XE
    }

    function nE(EE, mE, XE) {
      const uE = (XE = wE(XE)).specular;
      if (!uE) return Promise.resolve([]);
      EE._lodGenerationScale = uE.lodGenerationScale;
      const pE = [],
        lE = GE(mE, XE);
      pE.push(YE(EE, lE, XE.imageType));
      const UE = XE.irradiance?.irradianceTexture;
      if (UE) {
        const uE = vE(mE, XE);
        let lE = null;
        XE.irradiance?.irradianceTexture?.dominantDirection && (lE = OE.s.FromArray(XE.irradiance.irradianceTexture.dominantDirection)), pE.push(kE(EE, uE, UE.size, XE.imageType, lE))
      }
      return Promise.all(pE)
    }
    async function VE(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
      return await new Promise(((IE, cE) => {
        if (XE) {
          const XE = mE.createTexture(null, !0, !0, null, 1, null, (EE => {
            cE(EE)
          }), EE);
          uE?.onEffectCreatedObservable.addOnce((UE => {
            UE.executeWhenCompiled((() => {
              uE.externalTextureSamplerBinding = !0, uE.onApply = uE => {
                uE._bindTexture("textureSampler", XE), uE.setFloat2("scale", 1, mE._features.needsInvertingBitmap && EE instanceof ImageBitmap ? -1 : 1)
              }, mE.scenes.length && (mE.scenes[0].postProcessManager.directRender([uE], qE, !0, pE, lE), mE.restoreDefaultFramebuffer(), XE.dispose(), URL.revokeObjectURL(OE), IE())
            }))
          }))
        } else {
          if (mE._uploadImageToTexture(CE, EE, pE, lE), UE) {
            const XE = DE[lE];
            XE && mE._uploadImageToTexture(XE._texture, EE, pE, 0)
          }
          IE()
        }
      }))
    }
    async function YE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xE;
      const uE = EE.LJ();
      EE.format = 5, EE.type = 0, EE.generateMipMaps = !0, EE._cachedAnisotropicFilteringLevel = null, uE.updateTextureSamplingMode(3, EE), await rE(EE, mE, !0, XE), EE.isReady = !0
    }
    async function kE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE,
        OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const pE = EE.LJ(),
        lE = new UE.c(pE, 5),
        qE = new DE.e(pE, lE);
      EE._irradianceTexture = qE, qE._dominantDirection = OE, lE.isCube = !0, lE.format = 5, lE.type = 0, lE.generateMipMaps = !0, lE._cachedAnisotropicFilteringLevel = null, lE.generateMipMaps = !0, lE.width = XE, lE.height = XE, pE.updateTextureSamplingMode(3, lE), await rE(lE, [mE], !1, uE), pE.generateMipMapsForCubemap(lE), lE.isReady = !0
    }
    async function rE(EE, mE, OE) {
      let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE;
      if (!(0, uE.h)(EE.width)) throw new Error("Texture size must be a power of two");
      const qE = (0, pE.d)(EE.width) + 1,
        CE = EE.LJ();
      let IE = !1,
        cE = !1,
        LE = null,
        ME = null,
        eE = null;
      const AE = CE.getCaps();
      AE.textureLOD ? CE._features.supportRenderAndCopyToLodForFloatTextures ? AE.textureHalfFloatRender && AE.textureHalfFloatLinearFiltering ? (IE = !0, EE.type = 2) : AE.textureFloatRender && AE.textureFloatLinearFiltering && (IE = !0, EE.type = 1) : IE = !1 : (IE = !1, cE = OE);
      let PE = 0;
      if (IE) CE.isWebGPU ? (PE = 1, await XE.e(379).then((() => XE(65351)))) : await XE.e(373).then((() => XE(65358))), LE = new oE("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, CE, !1, void 0, EE.type, void 0, null, !1, void 0, PE), EE._isRGBD = !1, EE.invertY = !1, ME = CE.createRenderTargetCubeTexture(EE.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: EE.type,
        format: 5
      });
      else if (EE._isRGBD = !0, EE.invertY = !0, cE) {
        const mE = 3;
        eE = {};
        const XE = EE._lodGenerationScale,
          uE = EE._lodGenerationOffset;
        for (let OE = 0; OE < mE; OE++) {
          const pE = (qE - 1) * XE + uE,
            lE = uE + (pE - uE) * (1 - OE / (mE - 1)),
            IE = Math.round(Math.min(Math.max(lE, 0), pE)),
            cE = new UE.c(CE, 2);
          cE.isCube = !0, cE.invertY = !0, cE.generateMipMaps = !1, CE.updateTextureSamplingMode(2, cE);
          const LE = new DE.e(null);
          switch (LE._isCube = !0, LE._texture = cE, eE[IE] = LE, OE) {
            case 0:
              EE._lodTextureLow = LE;
              break;
            case 1:
              EE._lodTextureMid = LE;
              break;
            case 2:
              EE._lodTextureHigh = LE
          }
        }
      }
      const JE = [];
      for (let XE = 0; XE < mE.length; XE++)
        for (let uE = 0; uE < 6; uE++) {
          const OE = mE[XE][uE],
            pE = (0, WE.d)(OE),
            UE = new Blob([pE], {
              type: lE
            }),
            DE = URL.createObjectURL(UE);
          let qE;
          if (CE._features.forceBitmapOverHTMLImageElement) qE = CE.createImageBitmap(UE, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async mE => await VE(mE, CE, IE, LE, DE, uE, XE, cE, eE, ME, EE)));
          else {
            const mE = new Image;
            mE.src = DE, qE = new Promise(((OE, pE) => {
              mE.onload = () => {
                VE(mE, CE, IE, LE, DE, uE, XE, cE, eE, ME, EE).then((() => OE())).catch((EE => {
                  pE(EE)
                }))
              }, mE.onerror = EE => {
                pE(EE)
              }
            }))
          }
          JE.push(qE)
        }
      if (await Promise.all(JE), mE.length < qE) {
        let XE;
        const uE = Math.pow(2, qE - 1 - mE.length),
          OE = uE * uE * 4;
        switch (EE.type) {
          case 0:
            XE = new Uint8Array(OE);
            break;
          case 2:
            XE = new Uint16Array(OE);
            break;
          case 1:
            XE = new Float32Array(OE)
        }
        for (let pE = mE.length; pE < qE; pE++)
          for (let mE = 0; mE < 6; mE++) CE._uploadArrayBufferViewToTexture(ME?.texture || EE, XE, mE, pE)
      }
      if (ME) {
        const mE = EE._irradianceTexture;
        EE._irradianceTexture = null, CE._releaseTexture(EE), ME._swapAndDie(EE), EE._irradianceTexture = mE
      }
      LE && LE.dispose(), cE && (EE._lodTextureHigh && EE._lodTextureHigh._texture && (EE._lodTextureHigh._texture.isReady = !0), EE._lodTextureMid && EE._lodTextureMid._texture && (EE._lodTextureMid._texture.isReady = !0), EE._lodTextureLow && EE._lodTextureLow._texture && (EE._lodTextureLow._texture.isReady = !0))
    }

    function ZE(EE, mE) {
      const XE = (mE = wE(mE)).irradiance;
      if (!XE) return;
      const uE = new lE.h;
      OE.s.FromArrayToRef(XE.x, 0, uE.x), OE.s.FromArrayToRef(XE.y, 0, uE.y), OE.s.FromArrayToRef(XE.z, 0, uE.z), OE.s.FromArrayToRef(XE.xx, 0, uE.xx), OE.s.FromArrayToRef(XE.yy, 0, uE.yy), OE.s.FromArrayToRef(XE.zz, 0, uE.zz), OE.s.FromArrayToRef(XE.yz, 0, uE.yz), OE.s.FromArrayToRef(XE.zx, 0, uE.zx), OE.s.FromArrayToRef(XE.xy, 0, uE.xy), EE._sphericalPolynomial = uE
    }
    var dE = XE(54424);
    let aE = !1;
    class tE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(EE, mE, XE, uE, OE) {
        if (Array.isArray(EE)) return;
        const pE = FE(EE);
        if (pE) {
          mE.width = pE.width, mE.height = pE.width;
          try {
            aE || (aE = !0, DE.e.prototype._sphericalPolynomialTargetSize = 0, DE.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(DE.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = dE.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((EE => {
                    this._texture._sphericalPolynomial = EE, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(EE) {
                this._texture && (this._texture._sphericalPolynomial = EE)
              },
              enumerable: !0,
              configurable: !0
            })), ZE(mE, pE), nE(mE, EE, pE).then((() => {
              mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), uE && uE()
            }), (EE => {
              OE?.("Can not upload environment levels", EE)
            }))
          } catch (lE) {
            OE?.("Can not upload environment file", lE)
          }
        } else OE && OE("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54463: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      d: () => CE
    });
    var uE = XE(43213),
      OE = XE(43288),
      pE = XE(42877),
      lE = XE(42896),
      UE = XE(43333);
    const DE = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class qE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE;
        this._fullscreenViewport = new OE.b(0, 0, 1, 1);
        const XE = mE.positions ?? DE.positions,
          pE = mE.indices ?? DE.indices;
        this.engine = EE, this._vertexBuffers = {
          [uE.i.PositionKind]: new uE.i(EE, XE, uE.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = EE.createIndexBuffer(pE), this._indexBufferLength = pE.length, this._onContextRestoredObserver = EE.fXE.add((() => {
          this._indexBuffer = EE.createIndexBuffer(pE);
          for (const EE in this._vertexBuffers) {
            this._vertexBuffers[EE]._rebuild()
          }
        }))
      }
      setViewport() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(EE)
      }
      bindBuffers(EE) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, EE)
      }
      applyEffectWrapper(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = mE, this.engine.stencilState.stencilTest = XE, this.engine.enableEffect(EE.drawWrapper), this.bindBuffers(EE.effect), EE.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(EE) {
        return void 0 !== EE.renderTarget
      }
      render(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!EE.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const XE = null === mE ? null : this._isRenderTargetTexture(mE) ? mE.renderTarget : mE;
        XE && this.engine.bindFramebuffer(XE), this.applyEffectWrapper(EE), this.draw(), XE && this.engine.unBindFramebuffer(XE), this.restoreStates()
      }
      dispose() {
        const EE = this._vertexBuffers[uE.i.PositionKind];
        EE && (EE.dispose(), delete this._vertexBuffers[uE.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.fXE.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class CE {
      static RegisterShaderCodeProcessing(EE, mE) {
        mE ? CE._CustomShaderCodeProcessing[EE ?? ""] = mE : delete CE._CustomShaderCodeProcessing[EE ?? ""]
      }
      static _GetShaderCodeProcessing(EE) {
        return CE._CustomShaderCodeProcessing[EE] ?? CE._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(EE) {
        this.options.name = EE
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
      set effect(EE) {
        this._drawWrapper.effect = EE
      }
      constructor(EE) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new pE.c(void 0, !0), this.onApplyObservable = new pE.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...EE,
          name: EE.name || "effectWrapper",
          engine: EE.engine,
          uniforms: EE.uniforms || EE.uniformNames || [],
          uniformNames: void 0,
          samplers: EE.samplers || EE.samplerNames || [],
          samplerNames: void 0,
          attributeNames: EE.attributeNames || ["position"],
          uniformBuffers: EE.uniformBuffers || [],
          defines: EE.defines || "",
          useShaderStore: EE.useShaderStore || !1,
          vertexUrl: EE.vertexUrl || EE.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: EE.fragmentShader || "pass",
          indexParameters: EE.indexParameters,
          blockCompilation: EE.blockCompilation || !1,
          shaderLanguage: EE.shaderLanguage || 0,
          onCompiled: EE.onCompiled || void 0,
          extraInitializations: EE.extraInitializations || void 0,
          extraInitializationsAsync: EE.extraInitializationsAsync || void 0,
          useAsPostProcess: EE.useAsPostProcess ?? !1,
          allowEmptySourceTexture: EE.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), EE.vertexUrl || EE.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.fXE.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new UE.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const mE = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, mE, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          uE = arguments.length > 2 ? arguments[2] : void 0,
          OE = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, OE && this._importPromises.push(...OE);
        const pE = this.options.engine.isWebGPU && !CE.ForceGLSL;
        this._gatherImports(pE, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(pE && this._webGPUReady ? XE.e(386).then((() => XE(65366))) : XE.e(387).then((() => XE(65373)))), void 0 !== uE && uE(pE, this._importPromises), pE && this._webGPUReady && (this.options.shaderLanguage = 1), EE || this.updateEffect(mE)
      }
      updateEffect() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          uE = arguments.length > 3 ? arguments[3] : void 0,
          OE = arguments.length > 4 ? arguments[4] : void 0,
          pE = arguments.length > 5 ? arguments[5] : void 0,
          UE = arguments.length > 6 ? arguments[6] : void 0,
          DE = arguments.length > 7 ? arguments[7] : void 0;
        const qE = CE._GetShaderCodeProcessing(this.name);
        if (qE?.defineCustomBindings) {
          const uE = mE?.slice() ?? [];
          uE.push(...this.options.uniforms);
          const OE = XE?.slice() ?? [];
          OE.push(...this.options.samplers), EE = qE.defineCustomBindings(this.name, EE, uE, OE), mE = uE, XE = OE
        }
        this.options.defines = EE || "";
        const IE = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let cE;
        cE = this.options.extraInitializationsAsync ? async () => {
          await (IE?.()), await this.options.extraInitializationsAsync()
        }: IE, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: UE ?? this._shaderPath.vertex,
          fragment: DE ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: mE || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: XE || this.options.samplers,
          defines: null !== EE ? EE : "",
          fallbacks: null,
          onCompiled: OE ?? this.options.onCompiled,
          onError: pE ?? null,
          indexParameters: uE || this.options.indexParameters,
          processCodeAfterIncludes: qE?.processCodeAfterIncludes ? (EE, mE) => qE.processCodeAfterIncludes(this.name, EE, mE) : null,
          processFinalCode: qE?.processFinalCode ? (EE, mE) => qE.processFinalCode(this.name, EE, mE) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: cE
        }, this.options.engine) : this._drawWrapper.effect = new lE.e(this._shaderPath, this.options.attributeNames, mE || this.options.uniforms, XE || this.options.samplerNames, this.options.engine, EE, void 0, OE || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, cE), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !EE && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), CE._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.LJ().fXE.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    CE.ForceGLSL = !1, CE._CustomShaderCodeProcessing = {}
  },
  54424: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE
    });
    var uE = XE(43025),
      OE = XE(43048),
      pE = XE(43020),
      lE = XE(43034),
      UE = XE(43110);
    class DE {
      constructor(EE, mE, XE, uE) {
        this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
      }
    }
    class qE {
      static _NearestPow2Floor(EE) {
        return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(EE) {
        if (!EE.isCube) return null;
        EE.hXE()?.LJ().flushFramebuffer();
        const mE = EE.getSize().width,
          XE = EE._sphericalPolynomialTargetSize,
          uE = XE > 0 ? this._NearestPow2Floor(XE) : 0,
          OE = !EE.noMipmap && !0 === EE._texture?.generateMipMaps,
          pE = uE > 0 && uE < mE && OE,
          lE = pE ? Math.max(0, Math.round(Math.log2(mE / uE))) : 0,
          UE = pE ? Math.max(1, Math.floor(mE / Math.pow(2, lE))) : mE,
          DE = EE.readPixels(0, lE, void 0, !1),
          qE = EE.readPixels(1, lE, void 0, !1);
        let CE, IE;
        EE.isRenderTarget ? (CE = EE.readPixels(3, lE, void 0, !1), IE = EE.readPixels(2, lE, void 0, !1)) : (CE = EE.readPixels(2, lE, void 0, !1), IE = EE.readPixels(3, lE, void 0, !1));
        const cE = EE.readPixels(4, lE, void 0, !1),
          LE = EE.readPixels(5, lE, void 0, !1),
          ME = EE.gammaSpace,
          eE = uE > 0 && uE < mE && !pE;
        return new Promise((EE => {
          Promise.all([qE, DE, CE, IE, cE, LE]).then((XE => {
            let [OE, pE, lE, DE, qE, CE] = XE, IE = UE;
            if (eE) {
              const EE = 4;
              OE = this._DownsampleFace(OE, mE, uE, EE), pE = this._DownsampleFace(pE, mE, uE, EE), lE = this._DownsampleFace(lE, mE, uE, EE), DE = this._DownsampleFace(DE, mE, uE, EE), qE = this._DownsampleFace(qE, mE, uE, EE), CE = this._DownsampleFace(CE, mE, uE, EE), IE = uE
            }
            const cE = {
              size: IE,
              right: pE,
              left: OE,
              up: lE,
              down: DE,
              front: qE,
              back: CE,
              format: 5,
              type: OE instanceof Float32Array ? 1 : 0,
              gammaSpace: ME
            };
            EE(this.ConvertCubeMapToSphericalPolynomial(cE))
          }))
        }))
      }
      static _AreaElement(EE, mE) {
        return Math.atan2(EE * mE, Math.sqrt(EE * EE + mE * mE + 1))
      }
      static _DownsampleFace(EE, mE, XE, uE) {
        const OE = EE instanceof Float32Array ? EE : Float32Array.from(EE),
          pE = XE * XE * uE,
          lE = new Float32Array(pE),
          UE = mE / XE,
          DE = 1 / (UE * UE);
        for (let CE = 0; CE < XE; CE++) {
          const EE = Math.floor(CE * UE),
            pE = Math.floor((CE + 1) * UE);
          for (let qE = 0; qE < XE; qE++) {
            const IE = Math.floor(qE * UE),
              cE = Math.floor((qE + 1) * UE),
              LE = (CE * XE + qE) * uE;
            for (let XE = 0; XE < uE; XE++) {
              let UE = 0;
              for (let lE = EE; lE < pE; lE++)
                for (let EE = IE; EE < cE; EE++) UE += OE[(lE * mE + EE) * uE + XE];
              lE[LE + XE] = UE * DE
            }
          }
        }
        if (EE instanceof Float32Array) return lE;
        const qE = new(0, EE.constructor)(pE);
        for (let CE = 0; CE < pE; CE++) qE[CE] = lE[CE] + .5 | 0;
        return qE
      }
      static ConvertCubeMapToSphericalPolynomial(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
        if (XE > 0 && EE.size > XE) {
          const mE = 5 === EE.format ? 4 : 3,
            uE = ["right", "left", "up", "down", "front", "back"],
            OE = {};
          for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
          EE = {
            ...EE,
            ...OE,
            size: XE
          }
        }
        const uE = new pE.d;
        let DE = 0;
        const qE = 2 / EE.size,
          CE = qE,
          IE = .5 * qE,
          cE = IE - 1;
        for (let pE = 0; pE < 6; pE++) {
          const mE = this._FileFaces[pE],
            XE = EE[mE.name];
          let LE = cE;
          const ME = 5 === EE.format ? 4 : 3;
          for (let pE = 0; pE < EE.size; pE++) {
            let eE = cE;
            for (let CE = 0; CE < EE.size; CE++) {
              const cE = mE.worldAxisForFileX.scale(eE).add(mE.worldAxisForFileY.scale(LE)).add(mE.worldAxisForNormal);
              cE.normalize();
              const AE = this._AreaElement(eE - IE, LE - IE) - this._AreaElement(eE - IE, LE + IE) - this._AreaElement(eE + IE, LE - IE) + this._AreaElement(eE + IE, LE + IE);
              let PE = XE[pE * EE.size * ME + CE * ME + 0],
                oE = XE[pE * EE.size * ME + CE * ME + 1],
                JE = XE[pE * EE.size * ME + CE * ME + 2];
              isNaN(PE) && (PE = 0), isNaN(oE) && (oE = 0), isNaN(JE) && (JE = 0), 0 === EE.type && (PE /= 255, oE /= 255, JE /= 255), EE.gammaSpace && (PE = Math.pow((0, OE.c)(PE), lE.h), oE = Math.pow((0, OE.c)(oE), lE.h), JE = Math.pow((0, OE.c)(JE), lE.h));
              const TE = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const EE = Math.max(PE, oE, JE);
                if (EE > TE) {
                  const mE = TE / EE;
                  PE *= mE, oE *= mE, JE *= mE
                }
              } else PE = (0, OE.c)(PE, 0, TE), oE = (0, OE.c)(oE, 0, TE), JE = (0, OE.c)(JE, 0, TE);
              const yE = new UE.c(PE, oE, JE);
              uE.addLight(cE, yE, AE), DE += AE, eE += qE
            }
            LE += CE
          }
        }
        const LE = 6 * (4 * Math.PI) / 6 / DE;
        return uE.scaleInPlace(LE), uE.convertIncidentRadianceToIrradiance(), uE.convertIrradianceToLambertianRadiance(), pE.h.FromHarmonics(uE)
      }
    }
    qE._FileFaces = [new DE("right", new uE.s(1, 0, 0), new uE.s(0, 0, -1), new uE.s(0, -1, 0)), new DE("left", new uE.s(-1, 0, 0), new uE.s(0, 0, 1), new uE.s(0, -1, 0)), new DE("up", new uE.s(0, 1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, 1)), new DE("down", new uE.s(0, -1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, -1)), new DE("front", new uE.s(0, 0, 1), new uE.s(1, 0, 0), new uE.s(0, -1, 0)), new DE("back", new uE.s(0, 0, -1), new uE.s(-1, 0, 0), new uE.s(0, -1, 0))], qE.MAX_HDRI_VALUE = 4096, qE.PRESERVE_CLAMPED_COLORS = !1
  },
  54467: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      Dispose: () => oE,
      DumpData: () => PE,
      DumpDataAsync: () => AE,
      DumpFramebuffer: () => eE,
      DumpTools: () => JE,
      EncodeImageAsync: () => ME,
      RegisterDumpTools: () => yE
    });
    var uE = XE(43073),
      OE = XE(54463),
      pE = XE(43166),
      lE = XE(43048),
      UE = XE(42884),
      DE = XE(42898),
      qE = XE(43134),
      CE = XE(43078);
    let IE = null;
    async function cE() {
      return IE || (IE = async function() {
        const EE = UE.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        EE instanceof OffscreenCanvas && DE.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: mE
        } = await Promise.resolve().then((() => XE(42892)));
        if (!mE.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const uE = new mE(EE, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        UE.b.Instances.pop(), UE.b.OnEnginesDisposedObservable.add((EE => {
          uE && EE !== uE && !uE.KXE && 0 === UE.b.Instances.length && oE()
        })), uE.getCaps().parallelShaderCompile = void 0;
        const pE = new OE.b(uE),
          {
            passPixelShader: lE
          } = await XE.e(395).then((() => XE(65435))),
          qE = new OE.d({
            engine: uE,
            name: lE.name,
            fragmentShader: lE.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: EE,
          dumpEngine: {
            engine: uE,
            renderer: pE,
            wrapper: qE
          }
        }
      }()), await IE
    }
    let LE = (() => {
      var EE;
      let mE, XE = [];
      return EE = class {
        static async EncodeImageAsync(EE, mE, XE, uE, OE, lE) {
          const UE = await cE(),
            DE = UE.dumpEngine;
          DE.engine.setSize(mE, XE, !0);
          const qE = DE.engine.createRawTexture(EE, mE, XE, 5, !1, !OE, 1);
          return DE.renderer.setViewport(), DE.renderer.applyEffectWrapper(DE.wrapper), DE.wrapper.effect._bindTexture("textureSampler", qE), DE.renderer.draw(), qE.dispose(), await new Promise(((EE, mE) => {
            pE.g.ToBlob(UE.canvas, (XE => {
              XE ? EE(XE) : mE(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), uE, lE)
          }))
        }
      }, (() => {
        const OE = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        mE = [CE.g], (0, uE.j)(EE, null, mE, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: EE => "EncodeImageAsync" in EE,
            get: EE => EE.EncodeImageAsync
          },
          metadata: OE
        }, null, XE), OE && Object.defineProperty(EE, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OE
        }), (0, uE.m)(EE, XE)
      })(), EE
    })();
    const ME = LE.EncodeImageAsync;
    async function eE(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        pE = arguments.length > 5 ? arguments[5] : void 0,
        lE = arguments.length > 6 ? arguments[6] : void 0;
      const UE = await XE.readPixels(0, 0, EE, mE);
      PE(EE, mE, new Uint8Array(UE.buffer), uE, OE, pE, !0, void 0, lE)
    }
    async function AE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        OE = arguments.length > 4 ? arguments[4] : void 0,
        UE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        CE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        IE = arguments.length > 7 ? arguments[7] : void 0;
      if (XE instanceof Float32Array) {
        const EE = new Uint8Array(XE.length);
        let mE = XE.length;
        for (; mE--;) {
          const uE = XE[mE];
          EE[mE] = Math.round(255 * (0, lE.c)(uE))
        }
        XE = EE
      }
      const cE = await LE.EncodeImageAsync(XE, EE, mE, uE, UE, IE);
      void 0 !== OE && pE.g.DownloadBlob(cE, OE), cE.type !== uE && DE.d.Warn(`DumpData: The requested mimeType '${uE}' is not supported. The result has mimeType '${cE.type}' instead.`);
      const ME = await cE.arrayBuffer();
      return CE ? ME : `data:${uE};base64,${(0,qE.h)(ME)}`
    }

    function PE(EE, mE, XE, uE) {
      let OE = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== OE || uE || (OE = ""), AE(EE, mE, XE, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", OE, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((EE => {
        uE && uE(EE)
      }))
    }

    function oE() {
      IE && (IE?.then((EE => {
        EE.canvas instanceof HTMLCanvasElement && EE.canvas.remove(), EE.dumpEngine && (EE.dumpEngine.engine.dispose(), EE.dumpEngine.renderer.dispose(), EE.dumpEngine.wrapper.dispose())
      })), IE = null)
    }
    const JE = {
      DumpData: PE,
      DumpDataAsync: AE,
      DumpFramebuffer: eE,
      Dispose: oE
    };
    let TE = !1;

    function yE() {
      if (TE) return;
      TE = !0;
      pE.g.DumpData = PE, pE.g.DumpDataAsync = AE, pE.g.DumpFramebuffer = eE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);