export const id = 370;
export const ids = [370];
export const modules = {
  55137: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _ENVTextureLoader: () => oI
    });
    var AI = eI(43394),
      XI = eI(43439),
      aI = eI(43450),
      KI = eI(43433),
      SI = eI(43275),
      fI = eI(43461),
      GI = (eI(43538), eI(43470)),
      uI = eI(43554),
      yI = eI(43281),
      TI = eI(43301),
      HI = eI(43475),
      vI = eI(43489),
      cI = eI(43455),
      JI = eI(43351),
      BI = eI(55141);
    let hI = (() => {
        var II;
        let LI, aI, KI, SI, fI, TI, JI, hI, pI, dI, CI, wI, mI, UI, sI, WI, FI = [],
          lI = [],
          nI = [],
          DI = [],
          OI = [],
          MI = [],
          NI = [],
          ZI = [],
          jI = [],
          QI = [],
          iI = [],
          VI = [],
          EI = [],
          xI = [],
          YI = [],
          rI = [],
          RI = [],
          qI = [],
          tI = [],
          gI = [],
          PI = [],
          bI = [],
          kI = [],
          oI = [],
          IL = [],
          LL = [],
          eL = [],
          AL = [],
          XL = [];
        return II = class {
          static get ForceGLSL() {
            return BI.h.ForceGLSL
          }
          static set ForceGLSL(II) {
            BI.h.ForceGLSL = II
          }
          static RegisterShaderCodeProcessing(II, LI) {
            BI.h.RegisterShaderCodeProcessing(II, LI)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(II) {
            this._effectWrapper.name = II
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(II) {
            this._effectWrapper.alphaMode = II
          }
          get samples() {
            return this._samples
          }
          set samples(II) {
            this._samples = Math.min(II, this._engine.getCaps().maxMSAASamples), this._textures.forEach((II => {
              II.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(II) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), II && (this._onActivateObserver = this.onActivateObservable.add(II))
          }
          set onSizeChanged(II) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(II)
          }
          set onApply(II) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(II)
          }
          set onBeforeRender(II) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
          }
          set onAfterRender(II) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(II) {
            this._forcedOutputTexture = II
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.eeI
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.AeI(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(LI, eI, AI, aI, KI, SI) {
            let fI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              TI = arguments.length > 7 ? arguments[7] : void 0,
              HI = arguments.length > 8 ? arguments[8] : void 0,
              vI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              cI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              JI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              hI = arguments.length > 12 ? arguments[12] : void 0,
              pI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              dI = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              CI = arguments.length > 15 ? arguments[15] : void 0,
              wI = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, GI.j)(this, FI), null), this.uniqueId = (0, GI.j)(this, lI, void 0), this.width = ((0, GI.j)(this, nI), (0, GI.j)(this, DI, -1)), this.height = ((0, GI.j)(this, OI), (0, GI.j)(this, MI, -1)), this.nodeMaterialSource = ((0, GI.j)(this, NI), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, GI.j)(this, ZI, void 0), this.clearColor = ((0, GI.j)(this, jI), (0, GI.j)(this, QI, void 0)), this.autoClear = ((0, GI.j)(this, iI), (0, GI.j)(this, VI, !0)), this.forceAutoClearInAlphaMode = ((0, GI.j)(this, EI), (0, GI.j)(this, xI, !1)), this.alphaConstants = ((0, GI.j)(this, YI), (0, GI.j)(this, rI, void 0)), this.animations = ((0, GI.j)(this, RI), []), this.enablePixelPerfectMode = (0, GI.j)(this, qI, !1), this.forceFullscreenViewport = ((0, GI.j)(this, tI), (0, GI.j)(this, gI, !0)), this.inspectableCustomProperties = (0, GI.j)(this, PI), this.scaleMode = (0, GI.j)(this, bI, 1), this.alwaysForcePOT = ((0, GI.j)(this, kI), (0, GI.j)(this, oI, !1)), this._samples = ((0, GI.j)(this, IL), (0, GI.j)(this, LL, 1)), this.adaptScaleToCurrentViewport = ((0, GI.j)(this, eL), (0, GI.j)(this, AL, !1)), this.doNotSerialize = ((0, GI.j)(this, XL), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new uI.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new XI.j(1, 1), this._texelSize = XI.j.Zero(), this.onActivateObservable = new yI.e, this.onSizeChangedObservable = new yI.e, this.onApplyObservable = new yI.e, this.onBeforeRenderObservable = new yI.e, this.onAfterRenderObservable = new yI.e, this.XeI = new yI.e, zI();
            let mI, UI = 1,
              sI = null;
            if (AI && !Array.isArray(AI)) {
              const II = AI;
              AI = II.uniforms ?? null, aI = II.samplers ?? null, UI = II.size ?? 1, SI = II.camera ?? null, fI = II.samplingMode ?? 1, TI = II.engine, HI = II.reusable, vI = Array.isArray(II.defines) ? II.defines.join("\n") : II.defines ?? null, cI = II.textureType ?? 0, JI = II.vertexUrl ?? "postprocess", hI = II.indexParameters, pI = II.blockCompilation ?? !1, dI = II.textureFormat ?? 5, CI = II.shaderLanguage ?? 0, sI = II.uniformBuffers ?? null, wI = II.extraInitializations, mI = II.effectWrapper
            } else KI && (UI = "number" === typeof KI ? KI : {
              width: KI.width,
              height: KI.height
            });
            if (this._useExistingThinPostProcess = !!mI, this._effectWrapper = mI ?? new BI.h({
                name: LI,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: eI,
                engine: TI || SI?.LeI().RJ(),
                uniforms: AI,
                samplers: aI,
                uniformBuffers: sI,
                defines: vI,
                vertexUrl: JI,
                indexParameters: hI,
                blockCompilation: !0,
                shaderLanguage: CI,
                extraInitializations: void 0
              }), this.name = LI, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != SI ? (this.eeI = SI, this._scene = SI.LeI(), SI.attachPostProcess(this), this._engine = this._scene.RJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : TI && (this._engine = TI, this._engine.postProcesses.push(this)), this._options = UI, this.renderTargetSamplingMode = fI || 1, this._reusable = HI || !1, this._textureType = cI, this._textureFormat = dI, this._shaderLanguage = CI || 0, this._samplers = aI || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = eI, this._vertexUrl = JI, this._parameters = AI || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = sI || [], this._indexParameters = hI, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const LI = [];
              this._gatherImports(this._engine.isWebGPU && !II.ForceGLSL, LI), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(pI, vI, wI, LI)
            }
          }
          _gatherImports() {
            let II = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? II.push(Promise.all([eI.e(393).then((() => eI(66358)))])) : II.push(Promise.all([eI.e(394).then((() => eI(66363)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          RJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(II) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = II, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new uI.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AI = arguments.length > 3 ? arguments[3] : void 0,
              XI = arguments.length > 4 ? arguments[4] : void 0,
              aI = arguments.length > 5 ? arguments[5] : void 0,
              KI = arguments.length > 6 ? arguments[6] : void 0,
              SI = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(II, LI, eI, AI, XI, aI, KI, SI), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let XI = 0; XI < this._textureCache.length; XI++)
              if (this._textureCache[XI].texture.width === II.width && this._textureCache[XI].texture.height === II.height && this._textureCache[XI].postProcessChannel === eI && this._textureCache[XI].texture._generateDepthBuffer === LI.generateDepthBuffer && this._textureCache[XI].texture.samples === LI.samples) return this._textureCache[XI].texture;
            const AI = this._engine.createRenderTargetTexture(II, LI);
            return this._textureCache.push({
              texture: AI,
              postProcessChannel: eI,
              lastUsedRenderId: -1
            }), AI
          }
          _flushTextureCache() {
            const II = this._renderId;
            for (let LI = this._textureCache.length - 1; LI >= 0; LI--)
              if (II - this._textureCache[LI].lastUsedRenderId > 100) {
                let II = !1;
                for (let eI = 0; eI < this._textures.length; eI++)
                  if (this._textures.data[eI] === this._textureCache[LI].texture) {
                    II = !0;
                    break
                  } II || (this._textureCache[LI].texture.dispose(), this._textureCache.splice(LI, 1))
              }
          }
          resize(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = II, this.height = LI;
            let aI = null;
            if (eI)
              for (let fI = 0; fI < eI._postProcesses.length; fI++)
                if (null !== eI._postProcesses[fI]) {
                  aI = eI._postProcesses[fI];
                  break
                } const KI = {
                width: this.width,
                height: this.height
              },
              SI = {
                generateMipMaps: AI,
                generateDepthBuffer: XI || aI === this,
                generateStencilBuffer: (XI || aI === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(KI, SI, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(KI, SI, 1)), this._texelSize.AeI(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let II;
            if (this._shareOutputWithPostProcess) II = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) II = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let LI;
              II = this.inputTexture;
              for (let eI = 0; eI < this._textureCache.length; eI++)
                if (this._textureCache[eI].texture === II) {
                  LI = this._textureCache[eI];
                  break
                } LI && (LI.lastUsedRenderId = this._renderId)
            }
            return II
          }
          activate(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eI = arguments.length > 2 ? arguments[2] : void 0;
            const XI = null === II || void 0 !== II.cameraRigMode ? II || this.eeI : null,
              aI = XI?.LeI() ?? II,
              KI = aI.RJ(),
              SI = KI.getCaps().maxTextureSize,
              fI = (LI ? LI.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              GI = (LI ? LI.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let uI = this._options.width || fI,
              yI = this._options.height || GI;
            const TI = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let HI = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const II = KI.currentViewport;
                II && (uI *= II.width, yI *= II.height)
              }(TI || this.alwaysForcePOT) && (this._options.width || (uI = KI.needPOTTextures ? (0, AI.f)(uI, SI, this.scaleMode) : uI), this._options.height || (yI = KI.needPOTTextures ? (0, AI.f)(yI, SI, this.scaleMode) : yI)), this.width === uI && this.height === yI && (HI = this._getTarget()) || this.resize(uI, yI, XI, TI, eI), this._textures.forEach((II => {
                II.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(II, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return HI || (HI = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.AeI(fI / uI, GI / yI), this._engine.bindFramebuffer(HI, 0, fI, GI, this.forceFullscreenViewport)) : (this._scaleRatio.AeI(1, 1), this._engine.bindFramebuffer(HI, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(XI), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : aI.clearColor, aI._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), HI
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
            let II;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.RJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), II = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", II?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let II = this._textureCache.length - 1; II >= 0; II--) this._textureCache[II].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(II) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = II.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(II) {
            let LI;
            if (II = II || this.eeI, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (LI = this._parentContainer.postProcesses.indexOf(this), LI > -1 && this._parentContainer.postProcesses.splice(LI, 1), this._parentContainer = null), LI = this._engine.postProcesses.indexOf(this), -1 !== LI && this._engine.postProcesses.splice(LI, 1), this.XeI.notifyObservers(), II) {
              if (II.detachPostProcess(this), LI = II._postProcesses.indexOf(this), 0 === LI && II._postProcesses.length > 0) {
                const II = this.eeI._getFirstPostProcess();
                II && II.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const II = vI.c.Serialize(this),
              LI = this.getCamera() || this._scene && this._scene.activeCamera;
            return II.customType = "BABYLON." + this.getClassName(), II.cameraId = LI ? LI.id : null, II.reusable = this._reusable, II.textureType = this._textureType, II.fragmentUrl = this._fragmentUrl, II.parameters = this._parameters, II.samplers = this._samplers, II.uniformBuffers = this._uniformBuffers, II.options = this._options, II.defines = this._postProcessDefines, II.textureFormat = this._textureFormat, II.vertexUrl = this._vertexUrl, II.indexParameters = this._indexParameters, II
          }
          clone() {
            const LI = this.serialize();
            LI._engine = this._engine, LI.cameraId = null;
            const eI = II.Parse(LI, this._scene, "");
            return eI ? (eI.onActivateObservable = this.onActivateObservable.clone(), eI.onSizeChangedObservable = this.onSizeChangedObservable.clone(), eI.onApplyObservable = this.onApplyObservable.clone(), eI.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), eI.onAfterRenderObservable = this.onAfterRenderObservable.clone(), eI._prePassEffectConfiguration = this._prePassEffectConfiguration, eI) : null
          }
          static Parse(II, LI, eI) {
            const AI = (0, cI.b)(II.customType);
            if (!AI || !AI._Parse) return null;
            const XI = LI ? LI.getCameraById(II.cameraId) : null;
            return AI._Parse(II, XI, LI, eI)
          }
          static _Parse(LI, eI, AI, XI) {
            return vI.c.Parse((() => new II(LI.name, LI.fragmentUrl, LI.parameters, LI.samplers, LI.options, eI, LI.renderTargetSamplingMode, LI._engine, LI.reusable, LI.defines, LI.textureType, LI.vertexUrl, LI.indexParameters, !1, LI.textureFormat)), LI, AI, XI)
          }
        }, (() => {
          const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          LI = [(0, HI.x)()], aI = [(0, HI.x)()], KI = [(0, HI.x)()], SI = [(0, HI.x)()], fI = [(0, HI.x)()], TI = [(0, HI.i)()], JI = [(0, HI.x)()], hI = [(0, HI.x)()], pI = [(0, HI.x)()], dI = [(0, HI.x)()], CI = [(0, HI.x)()], wI = [(0, HI.x)()], mI = [(0, HI.x)()], UI = [(0, HI.x)()], sI = [(0, HI.x)("samples")], WI = [(0, HI.x)()], (0, GI.f)(II, null, aI, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name
            },
            metadata: eI
          }, null, FI), (0, GI.f)(II, null, pI, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaMode" in II,
              get: II => II.alphaMode
            },
            metadata: eI
          }, null, FI), (0, GI.f)(null, null, LI, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: II => "uniqueId" in II,
              get: II => II.uniqueId,
              set: (II, LI) => {
                II.uniqueId = LI
              }
            },
            metadata: eI
          }, lI, nI), (0, GI.f)(null, null, KI, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: II => "width" in II,
              get: II => II.width,
              set: (II, LI) => {
                II.width = LI
              }
            },
            metadata: eI
          }, DI, OI), (0, GI.f)(null, null, SI, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: II => "height" in II,
              get: II => II.height,
              set: (II, LI) => {
                II.height = LI
              }
            },
            metadata: eI
          }, MI, NI), (0, GI.f)(null, null, fI, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: II => "renderTargetSamplingMode" in II,
              get: II => II.renderTargetSamplingMode,
              set: (II, LI) => {
                II.renderTargetSamplingMode = LI
              }
            },
            metadata: eI
          }, ZI, jI), (0, GI.f)(null, null, TI, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: II => "clearColor" in II,
              get: II => II.clearColor,
              set: (II, LI) => {
                II.clearColor = LI
              }
            },
            metadata: eI
          }, QI, iI), (0, GI.f)(null, null, JI, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: II => "autoClear" in II,
              get: II => II.autoClear,
              set: (II, LI) => {
                II.autoClear = LI
              }
            },
            metadata: eI
          }, VI, EI), (0, GI.f)(null, null, hI, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "forceAutoClearInAlphaMode" in II,
              get: II => II.forceAutoClearInAlphaMode,
              set: (II, LI) => {
                II.forceAutoClearInAlphaMode = LI
              }
            },
            metadata: eI
          }, xI, YI), (0, GI.f)(null, null, dI, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaConstants" in II,
              get: II => II.alphaConstants,
              set: (II, LI) => {
                II.alphaConstants = LI
              }
            },
            metadata: eI
          }, rI, RI), (0, GI.f)(null, null, CI, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: II => "enablePixelPerfectMode" in II,
              get: II => II.enablePixelPerfectMode,
              set: (II, LI) => {
                II.enablePixelPerfectMode = LI
              }
            },
            metadata: eI
          }, qI, tI), (0, GI.f)(null, null, wI, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "forceFullscreenViewport" in II,
              get: II => II.forceFullscreenViewport,
              set: (II, LI) => {
                II.forceFullscreenViewport = LI
              }
            },
            metadata: eI
          }, gI, PI), (0, GI.f)(null, null, mI, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: II => "scaleMode" in II,
              get: II => II.scaleMode,
              set: (II, LI) => {
                II.scaleMode = LI
              }
            },
            metadata: eI
          }, bI, kI), (0, GI.f)(null, null, UI, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: II => "alwaysForcePOT" in II,
              get: II => II.alwaysForcePOT,
              set: (II, LI) => {
                II.alwaysForcePOT = LI
              }
            },
            metadata: eI
          }, oI, IL), (0, GI.f)(null, null, sI, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: II => "_samples" in II,
              get: II => II._samples,
              set: (II, LI) => {
                II._samples = LI
              }
            },
            metadata: eI
          }, LL, eL), (0, GI.f)(null, null, WI, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "adaptScaleToCurrentViewport" in II,
              get: II => II.adaptScaleToCurrentViewport,
              set: (II, LI) => {
                II.adaptScaleToCurrentViewport = LI
              }
            },
            metadata: eI
          }, AL, XL), eI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eI
          })
        })(), II
      })(),
      pI = !1;

    function zI() {
      pI || (pI = !0, JI.e.prototype.setTextureFromPostProcess = function(II, LI, eI) {
        let AI = null;
        LI && (LI._forcedOutputTexture ? AI = LI._forcedOutputTexture : LI._textures.data[LI._currentRenderTextureInd] && (AI = LI._textures.data[LI._currentRenderTextureInd])), this._bindTexture(II, AI?.texture ?? null, eI)
      }, JI.e.prototype.setTextureFromPostProcessOutput = function(II, LI, eI) {
        this._bindTexture(II, LI?._outputTexture?.texture ?? null, eI)
      }, TI.c.prototype.setTextureFromPostProcess = function(II, LI) {
        this._engine.setTextureFromPostProcess(this._samplers[II], LI, II)
      }, TI.c.prototype.setTextureFromPostProcessOutput = function(II, LI) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[II], LI, II)
      }, (0, cI.c)("BABYLON.PostProcess", hI))
    }
    var dI = eI(43305),
      CI = eI(55129),
      wI = eI(43580),
      mI = eI(43565),
      UI = eI(43589),
      sI = eI(43447),
      WI = eI(43346),
      FI = eI(43629);
    class lI {
      get renderList() {
        return this._renderList
      }
      set renderList(II) {
        this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, sI.g)(II, this._renderListHasChanged)), this._renderList = II)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(II) {
        II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(II) {
        this._disableDepthPrePass = II, this._renderingManager.disableDepthPrePass = II
      }
      get name() {
        return this._name
      }
      set name(II) {
        if (this._name !== II) {
          if (this._name = II, this._sceneUBOs)
            for (let II = 0; II < this._sceneUBOs.length; ++II) this._sceneUBOs[II].name = `Scene ubo #${II} for ${this.name}`;
          if (this._scene)
            for (let II = 0; II < this._renderPassIds.length; ++II) {
              const LI = this._renderPassIds[II];
              this._engine._renderPassNames[LI] = `${this._name}#${II}`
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
      setMaterialForRendering(II, LI) {
        let eI;
        eI = Array.isArray(II) ? II : [II];
        for (let AI = 0; AI < eI.length; ++AI)
          for (let II = 0; II < this.options.numPasses; ++II) {
            let XI = eI[AI];
            eI[AI].aeI && (XI = eI[AI].KeI), XI.setMaterialForRenderPass(this._renderPassIds[II], void 0 !== LI ? Array.isArray(LI) ? LI[II] : LI : void 0)
          }
      }
      _freezeActiveMeshes(II) {
        this._freezeActiveMeshesCancel = (0, WI.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, II)
            for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((II, LI) => {
          this._freezeActiveMeshesCancel = null, LI ? (dI.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), II && dI.b.Error(II)) : (dI.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), II && (dI.b.Error(II), II.stack && dI.b.Error(II.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._unFreeze();
        this._isFrozen = !1
      }
      constructor(II, LI, eI) {
        this._unObserveRenderList = null, this._renderListHasChanged = (II, LI) => {
          const eI = this._renderList ? this._renderList.length : 0;
          if (0 === LI && eI > 0 || 0 === eI)
            for (const AI of this._scene.meshes) AI._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new yI.e, this.onAfterRenderObservable = new yI.e, this.onBeforeRenderingManagerRenderObservable = new yI.e, this.onAfterRenderingManagerRenderObservable = new yI.e, this.onInitRenderingObservable = new yI.e, this.onFinishRenderingObservable = new yI.e, this.onFastPathRenderObservable = new yI.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new uI.f(256), this._activeBoundingBoxes = new uI.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = II, this._scene = LI, this._engine = this._scene.RJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...eI
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new UI.d(LI), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const II of this._scene.lights) II.getTypeID() === FI.c.LIGHTTYPEID_CLUSTERED_CONTAINER && II.isSupported && II._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let II = 0; II < this.options.numPasses; ++II) this._engine.releaseRenderPassId(this._renderPassIds[II]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let II = 0; II < this.options.numPasses; ++II) this._renderPassIds[II] = this._engine.createRenderPassId(`${this.name}#${II}`)
      }
      _createSceneUBO(II, LI) {
        const eI = this._scene.RJ(),
          AI = new mI.e(eI, void 0, LI, II, void 0, !1);
        return AI.addUniform("viewProjection", 16), LI && AI.addUniform("viewProjectionR", 16), AI.addUniform("view", 16), AI.addUniform("projection", 16), AI.addUniform("vEyePosition", 4), AI.addUniform("inverseProjection", 16), AI
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const II = this._engine._currentRenderTarget,
          LI = !(!II || !II.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const II = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${II} for ${this.name}`, LI)), this._sceneUBOIsMultiview.push(LI)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== LI && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, LI), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = LI);
        const eI = this._sceneUBOs[this._currentSceneUBOIndex++];
        return eI.unbindEffect(), eI
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(II) {
        this._refreshRate = II, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(II, LI) {
        this.prepareRenderList(), this.initRender(II, LI);
        const eI = this._checkReadiness();
        return this.finishRender(), eI
      }
      prepareRenderList() {
        const II = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let LI = 0; LI < this._waitingRenderList.length; LI++) {
              const eI = this._waitingRenderList[LI],
                AI = II.getMeshById(eI);
              AI && this.renderList.push(AI)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const II = this._scene.meshes;
          for (let LI = 0; LI < II.length; LI++) {
            const eI = II[LI];
            this.renderListPredicate(eI) && this.renderList.push(eI)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(II, LI) {
        const eI = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), eI && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(eI.getViewMatrix(), eI.getProjectionMatrix(!0)), this._scene._activeCamera = eI, this._engine.setViewport(eI.rigParent ? eI.rigParent.viewport : eI.viewport, II, LI)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const II = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (II.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), II._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== II.activeCamera && II.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), II.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[II], this.onBeforeRenderObservable.notifyObservers(II);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(II);
        else {
          const LI = this._prepareRenderingManager(II),
            eI = this._scene.getOutlineRenderer?.(),
            AI = eI?.enabled;
          eI && (eI.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(II), this._renderingManager.render(this.customRenderFunction, LI, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(II), eI && (eI.enabled = AI)
        }
        LI || this.onAfterRenderObservable.notifyObservers(II), this._engine.currentRenderPassId = eI
      }
      _checkReadiness() {
        const II = this._scene,
          LI = this._engine.currentRenderPassId;
        let eI = !0;
        II.getViewMatrix() || II.updateTransformMatrix();
        const AI = this.options.numPasses;
        for (let XI = 0; XI < AI && eI; XI++) {
          const LI = this.renderList ? this.renderList : II.frameGraph ? II.meshes : II.getActiveMeshes().data,
            aI = this.renderList || II.frameGraph ? LI.length : II.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[XI], this.onBeforeRenderObservable.notifyObservers(XI);
          let KI = null,
            SI = aI;
          this.getCustomRenderList && (KI = this.getCustomRenderList(XI, LI, aI), KI && (SI = KI.length)), KI || (KI = LI), this.options.doNotChangeAspectRatio || II.updateTransformMatrix(!0);
          for (let II = 0; II < SI && eI; ++II) {
            const LI = KI[II];
            if (!LI.isEnabled() || LI.isBlocked || !LI.isVisible || !LI.SeI) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(LI, this.refreshRate, !0)) {
                eI = !1;
                continue
              }
            } else if (!LI.isReady(!0)) {
              eI = !1;
              continue
            }
            let AI = LI._edgesRenderer,
              XI = LI.hasThinInstances;
            if (LI.aeI) {
              const II = LI.KeI;
              II.edgesShareWithInstances && II._edgesRenderer?.isEnabled && (AI = II._edgesRenderer, XI = !0)
            } else LI.feI && LI.edgesShareWithInstances && (XI = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && AI?.isEnabled && (AI.isReady(XI) || (eI = !1))
          }
          if (this.renderParticles && II.particlesEnabled) {
            const LI = this.particleSystemList || II.GeI;
            for (const II of LI) II.isReady() || (eI = !1)
          }
          if (this.renderSprites && II.spritesEnabled) {
            const LI = this.spriteManagerList || II.spriteManagers;
            if (LI)
              for (const AI of LI) II.activeCamera && 0 === (AI.layerMask & II.activeCamera.layerMask) || AI.isReady && !AI.isReady() && (eI = !1)
          }
          this.onAfterRenderObservable.notifyObservers(XI), AI > 1 && (II.incrementRenderId(), II.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = LI, eI
      }
      _prepareRenderingManager() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this._scene;
        let AI, XI, aI = null;
        const KI = this.renderList ? this.renderList : eI.frameGraph ? eI.meshes : eI.getActiveMeshes().data,
          SI = this.renderList || eI.frameGraph ? KI.length : eI.getActiveMeshes().length;
        if (this.getCustomRenderList && (aI = this.getCustomRenderList(II, KI, SI)), aI) AI = aI.length, XI = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !LI && !this._engine.isWebGPU) return KI;
          this._defaultRenderListPrepared = !0, aI = KI, AI = SI, XI = !this.renderList || this.forceLayerMaskCheck
        }
        const fI = eI.activeCamera,
          GI = this.cameraForLOD ?? fI,
          uI = eI.getBoundingBoxRenderer?.();
        if (eI._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && uI) {
            uI.reset();
            for (let II = 0; II < this._activeBoundingBoxes.length; II++) {
              const LI = this._activeBoundingBoxes.data[II];
              uI.renderList.push(LI)
            }
          }
          return aI
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), uI && uI.reset(), this.renderMeshes) {
          const II = eI.getRenderId(),
            LI = eI.getFrameId();
          for (let KI = 0; KI < AI; KI++) {
            const AI = aI[KI];
            if (AI && !AI.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(AI, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!AI.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let aI, KI;
              if (GI) {
                const II = AI._internalAbstractMeshDataInfo._currentLOD.get(GI);
                II && II[1] === LI ? aI = II[0] : (aI = eI.customLODSelector ? eI.customLODSelector(AI, GI) : AI.getLOD(GI), II ? (II[0] = aI, II[1] = LI) : AI._internalAbstractMeshDataInfo._currentLOD.set(GI, [aI, LI]))
              } else aI = AI;
              if (!aI) continue;
              if (aI !== AI && 0 !== aI.billboardMode && aI.computeWorldMatrix(), aI._preActivateForIntermediateRendering(II), KI = !(!XI || !fI) && 0 === (AI.layerMask & fI.layerMask), AI.isEnabled() && AI.isVisible && AI.SeI && !KI) {
                if (this._activeMeshes.push(AI), aI._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, aI !== AI && aI._activate(II, !0), this.enableBoundingBoxRendering && uI && uI._preActiveMesh(AI), AI._activate(II, !0) && AI.SeI.length) {
                  AI.aeI ? AI._internalAbstractMeshDataInfo._actAsRegularMesh && (aI = AI) : aI._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, aI._internalAbstractMeshDataInfo._isActiveIntermediate = !0, eI._prepareSkeleton(aI);
                  for (let II = 0; II < aI.SeI.length; II++) {
                    const LI = aI.SeI[II];
                    this.enableBoundingBoxRendering && uI && uI._evaluateSubMesh(AI, LI), this._renderingManager.dispatch(LI, aI)
                  }
                }
                AI._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && uI && LI)
          for (let yI = 0; yI < uI.renderList.length; yI++) {
            const II = uI.renderList.data[yI];
            this._activeBoundingBoxes.push(II)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const II = this.particleSystemList || eI.GeI;
          for (let LI = 0; LI < II.length; LI++) {
            const eI = II[LI],
              AI = eI.emitter;
            eI.isStarted() && AI && (!AI.position || AI.isEnabled()) && this._renderingManager.dispatchParticles(eI)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return aI
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(II, LI, eI, AI)
      }
      setRenderingAutoClearDepthStencil(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(II, LI, eI, AI), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const II = new lI(this.name, this._scene, this.options);
        return this.renderList && (II.renderList = this.renderList.slice(0)), II
      }
      dispose() {
        const II = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          LI = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let eI = 0; eI < LI; eI++) {
          const LI = II[eI];
          LI && void 0 !== LI.getMaterialForRenderPass(this.renderPassId) && LI.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const eI of this._sceneUBOs) eI.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === lI.REFRESHRATE_RENDER_ONCE && (this.refreshRate = lI.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    lI.REFRESHRATE_RENDER_ONCE = 0, lI.REFRESHRATE_RENDER_ONEVERYFRAME = 1, lI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var nI = eI(43336);
    class DI extends CI.b {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(II) {
        this._objectRenderer.renderListPredicate = II
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(II) {
        this._objectRenderer.renderList = II
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(II) {
        this._objectRenderer.particleSystemList = II
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(II) {
        this._objectRenderer.getCustomRenderList = II
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(II) {
        this._objectRenderer.renderParticles = II
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(II) {
        this._objectRenderer.renderSprites = II
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(II) {
        this._objectRenderer.enableBoundingBoxRendering = II
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(II) {
        this._objectRenderer.enableOutlineRendering = II
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(II) {
        this._objectRenderer.forceLayerMaskCheck = II
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(II) {
        this._objectRenderer.activeCamera = II
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(II) {
        this._objectRenderer.cameraForLOD = II
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(II) {
        this._objectRenderer.disableImageProcessing = II
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(II) {
        this._objectRenderer.customIsReadyFunction = II
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(II) {
        this._objectRenderer.customRenderFunction = II
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(II) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(II)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(II) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(II) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
      }
      set onClear(II) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(II)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(II) {
        this._objectRenderer._waitingRenderList = II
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
      setMaterialForRendering(II, LI) {
        this._objectRenderer.setMaterialForRendering(II, LI)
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
      set boundingBoxSize(II) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(II)) return;
        this._boundingBoxSize = II;
        const LI = this.LeI();
        LI && LI.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(II, LI, eI) {
        let AI, aI, KI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          SI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          GI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          uI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : CI.b.TRILINEAR_SAMPLINGMODE,
          TI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          HI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          vI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          cI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          JI = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          BI = arguments.length > 13 ? arguments[13] : void 0,
          hI = arguments.length > 14 ? arguments[14] : void 0,
          pI = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          zI = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          wI = !0,
          mI = !1;
        if ("object" === typeof KI) {
          const II = KI;
          KI = !!II.generateMipMaps, SI = II.doNotChangeAspectRatio ?? !0, fI = II.type ?? 0, GI = !!II.isCube, uI = II.samplingMode ?? CI.b.TRILINEAR_SAMPLINGMODE, TI = II.generateDepthBuffer ?? !0, HI = !!II.generateStencilBuffer, vI = !!II.isMulti, cI = II.format ?? 5, JI = !!II.delayAllocation, BI = II.samples, hI = II.creationFlags, pI = !!II.noColorAttachment, zI = !!II.useSRGBBuffer, AI = II.colorAttachment, wI = II.gammaSpace ?? wI, aI = II.existingObjectRenderer, mI = !!II.enableClusteredLights
        }
        if (super(null, eI, !KI, void 0, uI, void 0, void 0, void 0, void 0, cI), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new yI.e, this.onAfterUnbindObservable = new yI.e, this.onClearObservable = new yI.e, this.onResizeObservable = new yI.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = XI.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(eI = this.LeI())) return;
        const UI = this.LeI().RJ();
        this._gammaSpace = wI, this._coordinatesMode = CI.b.PROJECTION_MODE, this.name = II, this.isRenderTarget = !0, this._initialSizeParameter = LI, this._dontDisposeObjectRenderer = !!aI, this._processSizeParameter(LI), this._objectRenderer = aI ?? new lI(II, eI, {
          numPasses: GI ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: SI,
          enableClusteredLights: mI
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const II = this._scene;
          if (!this._disableEngineStages)
            for (const LI of II._beforeRenderTargetClearStage) LI.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(UI) : this.skipInitialClear || UI.clear(this.clearColor ?? II.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || II.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const LI of II._beforeRenderTargetDrawStage) LI.action(this, this._currentFaceIndex, this._currentLayer);
          UI._debugPushGroup && UI._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (UI._debugPopGroup && UI._debugPopGroup(), !this._disableEngineStages)
            for (const LI of this._scene._afterRenderTargetDrawStage) LI.action(this, this._currentFaceIndex, this._currentLayer);
          const II = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const LI of this._scene._afterRenderTargetPostProcessStage) LI.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = II), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), UI) : dI.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(UI) : this.skipInitialClear || UI.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = UI.onResizeObservable.add((() => {})), this._generateMipMaps = !!KI, this._doNotChangeAspectRatio = SI, vI || (this._renderTargetOptions = {
          generateMipMaps: KI,
          type: fI,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: TI,
          generateStencilBuffer: HI,
          samples: BI,
          creationFlags: hI,
          noColorAttachment: pI,
          useSRGBBuffer: zI,
          colorAttachment: AI,
          label: this.name
        }, this.samplingMode === CI.b.NEAREST_SAMPLINGMODE && (this.wrapU = CI.b.CLAMP_ADDRESSMODE, this.wrapV = CI.b.CLAMP_ADDRESSMODE), JI || (GI ? (this._renderTarget = eI.RJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = CI.b.INVCUBIC_MODE, this._textureMatrix = XI.b.Identity()) : this._renderTarget = eI.RJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== BI && (this.samples = BI)))
      }
      createDepthStencilTexture() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          aI = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(II, LI, eI, AI, XI, aI)
      }
      _processSizeParameter(II) {
        if (II.ratio) {
          this._sizeRatio = II.ratio;
          const LI = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(LI.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(LI.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = II
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(II) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(II))
      }
      addPostProcess(II) {
        if (!this._postProcessManager) {
          const II = this.LeI();
          if (!II) return;
          this._postProcessManager = new wI.b(II), this._postProcesses = new Array
        }
        this._postProcesses.push(II), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (II)
            for (const II of this._postProcesses) II.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(II) {
        if (!this._postProcesses) return;
        const LI = this._postProcesses.indexOf(II); - 1 !== LI && (this._postProcesses.splice(LI, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(II) {
        this._objectRenderer.refreshRate = II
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
        const II = this._size.layers;
        if (II) return II;
        const LI = this._size.depth;
        return LI || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(II) {
        const LI = Math.max(1, this.getRenderSize() * II);
        this.resize(LI)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(II) {
        const LI = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const eI = this.LeI();
        eI && (this._processSizeParameter(II), this._renderTarget = LI ? eI.RJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : eI.RJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(II, LI)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => eI(55146))).then((II => this._dumpTools = II))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const II = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), II
      }
      _render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = this.LeI();
        if (!eI) return;
        void 0 !== this.useCameraPostProcesses && (II = this.useCameraPostProcesses);
        const AI = eI.RJ();
        if (AI._debugPushGroup && AI._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let XI = 0; XI < 6; XI++) this._renderToTarget(XI, II, LI), eI.incrementRenderId(), eI.resetCachedMaterial();
          else this._renderToTarget(0, II, LI);
        else
          for (let XI = 0; XI < this.getRenderLayers(); XI++) this._renderToTarget(0, II, LI, XI), eI.incrementRenderId(), eI.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), AI._debugPopGroup && AI._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(II, LI) {
        const eI = II * LI,
          XI = (0, AI.m)(eI + 16384 / (128 + eI));
        return Math.min((0, AI.c)(II), XI)
      }
      _bindFrameBuffer() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eI = this.LeI();
        if (!eI) return;
        const AI = eI.RJ();
        this._renderTarget && AI.bindFramebuffer(this._renderTarget, this.isCube ? II : void 0, void 0, void 0, this.ignoreCameraViewport, 0, LI)
      }
      _unbindFrameBuffer(II, LI) {
        this._renderTarget && II.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(LI)
        }))
      }
      _prepareFrame(II, LI, eI, AI) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(LI, eI) : AI && II.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(LI, eI)
      }
      _renderToTarget(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const XI = this.LeI();
        if (!XI) return;
        const aI = XI.RJ();
        this._currentFaceIndex = II, this._currentLayer = AI, this._currentUseCameraPostProcess = LI, this._currentDumpForDebug = eI, this._prepareFrame(XI, II, AI, LI), this._objectRenderer.render(II + AI, !0), this._unbindFrameBuffer(aI, II), this._texture && this.isCube && 5 === II && aI.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(II, LI, eI, AI)
      }
      setRenderingAutoClearDepthStencil(II, LI) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(II, LI)
      }
      clone() {
        const II = this.getSize(),
          LI = new DI(this.name, II, this.LeI(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return LI.hasAlpha = this.hasAlpha, LI.level = this.level, LI.coordinatesMode = this.coordinatesMode, this.renderList && (LI.renderList = this.renderList.slice(0)), LI
      }
      serialize() {
        if (!this.name) return null;
        const II = super.serialize();
        if (II.renderTargetSize = this.getRenderSize(), II.renderList = [], this.renderList)
          for (let LI = 0; LI < this.renderList.length; LI++) II.renderList.push(this.renderList[LI].id);
        return II
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.LeI().RJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const II = this.LeI();
        if (!II) return;
        let LI = II.customRenderTargets.indexOf(this);
        LI >= 0 && II.customRenderTargets.splice(LI, 1);
        for (const eI of II.cameras) LI = eI.customRenderTargets.indexOf(this), LI >= 0 && eI.customRenderTargets.splice(LI, 1);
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
    DI.REFRESHRATE_RENDER_ONCE = lI.REFRESHRATE_RENDER_ONCE, DI.REFRESHRATE_RENDER_ONEVERYFRAME = lI.REFRESHRATE_RENDER_ONEVERYFRAME, DI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = lI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(DI.prototype, "noPrePassRenderer") || Object.defineProperty(DI.prototype, "noPrePassRenderer", (0, nI.f)("RenderTargetTexture", "noPrePassRenderer"));
    var OI = eI(43284);
    class MI extends BI.h {
      _gatherImports(II, LI) {
        II ? (this._webGPUReady = !0, LI.push(Promise.all([eI.e(401).then((() => eI(66414)))]))) : LI.push(Promise.all([eI.e(402).then((() => eI(66422)))])), super._gatherImports(II, LI)
      }
      constructor(II) {
        let LI = arguments.length > 2 ? arguments[2] : void 0;
        const eI = {
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || OI.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: MI.FragmentUrl,
          ...LI
        };
        eI.engine || (eI.engine = OI.e.LastCreatedEngine), super(eI)
      }
    }
    MI.FragmentUrl = "pass";
    class NI extends BI.h {
      _gatherImports(II, LI) {
        II ? (this._webGPUReady = !0, LI.push(Promise.all([eI.e(403).then((() => eI(66430)))]))) : LI.push(Promise.all([eI.e(404).then((() => eI(66434)))])), super._gatherImports(II, LI)
      }
      constructor(II) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || OI.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: NI.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(II) {
        if (!(II < 0 || II > 5)) switch (this._face = II, this._face) {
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
    NI.FragmentUrl = "passCube";
    (() => {
      var II;
      let LI, eI = hI,
        AI = [];
      II = class extends eI {
        get face() {
          return this._effectWrapper.face
        }
        set face(II) {
          this._effectWrapper.face = II
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(II, LI) {
          let eI = arguments.length > 4 ? arguments[4] : void 0;
          const XI = {
            size: "number" === typeof LI ? LI : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: eI,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...LI
          };
          super(II, MI.FragmentUrl, {
            effectWrapper: "number" !== typeof LI && LI.effectWrapper ? void 0 : new NI(II, eI, XI),
            ...XI
          }), (0, GI.j)(this, AI)
        }
        static _Parse(LI, eI, AI, XI) {
          return vI.c.Parse((() => new II(LI.name, LI.options, eI, LI.renderTargetSamplingMode, LI._engine, LI.reusable)), LI, AI, XI)
        }
      }, (() => {
        const XI = "function" === typeof Symbol && Symbol.metadata ? Object.create(eI[Symbol.metadata] ?? null) : void 0;
        LI = [(0, HI.x)()], (0, GI.f)(II, null, LI, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: II => "face" in II,
            get: II => II.face
          },
          metadata: XI
        }, null, AI), XI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XI
        })
      })()
    })();
    var ZI = eI(43527);
    ZI.h, ZI.b;
    eI(55146);
    var jI = eI(43522);
    const QI = "image/png",
      iI = [134, 22, 135, 150, 246, 214, 150, 54];

    function VI(II) {
      const LI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let eI = 0;
      for (let KI = 0; KI < iI.length; KI++)
        if (LI.getUint8(eI++) !== iI[KI]) return dI.b.Error("Not a babylon environment map"), null;
      let AI, XI = "";
      for (; AI = LI.getUint8(eI++);) XI += String.fromCharCode(AI);
      let aI = JSON.parse(XI);
      return aI = EI(aI), aI.binaryDataPosition = eI, aI.specular && (aI.specular.lodGenerationScale = aI.specular.lodGenerationScale || .8), aI
    }

    function EI(II) {
      if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
      return 2 === II.version ? II : II = {
        ...II,
        version: 2,
        imageType: QI
      }
    }

    function xI(II, LI) {
      const eI = (LI = EI(LI)).specular;
      let AI = Math.log2(LI.width);
      if (AI = Math.round(AI) + 1, eI.mipmaps.length !== 6 * AI) throw new Error(`Unsupported specular mipmaps number "${eI.mipmaps.length}"`);
      const XI = new Array(AI);
      for (let aI = 0; aI < AI; aI++) {
        XI[aI] = new Array(6);
        for (let AI = 0; AI < 6; AI++) {
          const KI = eI.mipmaps[6 * aI + AI];
          XI[aI][AI] = new Uint8Array(II.buffer, II.byteOffset + LI.binaryDataPosition + KI.position, KI.length)
        }
      }
      return XI
    }

    function YI(II, LI) {
      LI = EI(LI);
      const eI = new Array(6),
        AI = LI.irradiance?.irradianceTexture;
      if (AI) {
        if (6 !== AI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${AI.faces.length}"`);
        for (let XI = 0; XI < 6; XI++) {
          const aI = AI.faces[XI];
          eI[XI] = new Uint8Array(II.buffer, II.byteOffset + LI.binaryDataPosition + aI.position, aI.length)
        }
      }
      return eI
    }

    function rI(II, LI, eI) {
      const AI = (eI = EI(eI)).specular;
      if (!AI) return Promise.resolve([]);
      II._lodGenerationScale = AI.lodGenerationScale;
      const aI = [],
        KI = xI(LI, eI);
      aI.push(qI(II, KI, eI.imageType));
      const SI = eI.irradiance?.irradianceTexture;
      if (SI) {
        const AI = YI(LI, eI);
        let KI = null;
        eI.irradiance?.irradianceTexture?.dominantDirection && (KI = XI.l.FromArray(eI.irradiance.irradianceTexture.dominantDirection)), aI.push(tI(II, AI, SI.size, eI.imageType, KI))
      }
      return Promise.all(aI)
    }
    async function RI(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
      return await new Promise(((yI, TI) => {
        if (eI) {
          const eI = LI.createTexture(null, !0, !0, null, 1, null, (II => {
            TI(II)
          }), II);
          AI?.onEffectCreatedObservable.addOnce((SI => {
            SI.executeWhenCompiled((() => {
              AI.externalTextureSamplerBinding = !0, AI.onApply = AI => {
                AI._bindTexture("textureSampler", eI), AI.setFloat2("scale", 1, LI._features.needsInvertingBitmap && II instanceof ImageBitmap ? -1 : 1)
              }, LI.scenes.length && (LI.scenes[0].postProcessManager.directRender([AI], GI, !0, aI, KI), LI.restoreDefaultFramebuffer(), eI.dispose(), URL.revokeObjectURL(XI), yI())
            }))
          }))
        } else {
          if (LI._uploadImageToTexture(uI, II, aI, KI), SI) {
            const eI = fI[KI];
            eI && LI._uploadImageToTexture(eI._texture, II, aI, 0)
          }
          yI()
        }
      }))
    }
    async function qI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI;
      const AI = II.RJ();
      II.format = 5, II.type = 0, II.generateMipMaps = !0, II._cachedAnisotropicFilteringLevel = null, AI.updateTextureSamplingMode(3, II), await gI(II, LI, !0, eI), II.isReady = !0
    }
    async function tI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QI,
        XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const aI = II.RJ(),
        KI = new SI.b(aI, 5),
        GI = new fI.b(aI, KI);
      II._irradianceTexture = GI, GI._dominantDirection = XI, KI.isCube = !0, KI.format = 5, KI.type = 0, KI.generateMipMaps = !0, KI._cachedAnisotropicFilteringLevel = null, KI.generateMipMaps = !0, KI.width = eI, KI.height = eI, aI.updateTextureSamplingMode(3, KI), await gI(KI, [LI], !1, AI), aI.generateMipMapsForCubemap(KI), KI.isReady = !0
    }
    async function gI(II, LI, XI) {
      let KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QI;
      if (!(0, AI.h)(II.width)) throw new Error("Texture size must be a power of two");
      const GI = (0, aI.h)(II.width) + 1,
        uI = II.RJ();
      let yI = !1,
        TI = !1,
        HI = null,
        vI = null,
        cI = null;
      const JI = uI.getCaps();
      JI.textureLOD ? uI._features.supportRenderAndCopyToLodForFloatTextures ? JI.textureHalfFloatRender && JI.textureHalfFloatLinearFiltering ? (yI = !0, II.type = 2) : JI.textureFloatRender && JI.textureFloatLinearFiltering && (yI = !0, II.type = 1) : yI = !1 : (yI = !1, TI = XI);
      let BI = 0;
      if (yI) uI.isWebGPU ? (BI = 1, await eI.e(386).then((() => eI(66345)))) : await eI.e(380).then((() => eI(66349))), HI = new hI("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, uI, !1, void 0, II.type, void 0, null, !1, void 0, BI), II._isRGBD = !1, II.invertY = !1, vI = uI.createRenderTargetCubeTexture(II.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: II.type,
        format: 5
      });
      else if (II._isRGBD = !0, II.invertY = !0, TI) {
        const LI = 3;
        cI = {};
        const eI = II._lodGenerationScale,
          AI = II._lodGenerationOffset;
        for (let XI = 0; XI < LI; XI++) {
          const aI = (GI - 1) * eI + AI,
            KI = AI + (aI - AI) * (1 - XI / (LI - 1)),
            yI = Math.round(Math.min(Math.max(KI, 0), aI)),
            TI = new SI.b(uI, 2);
          TI.isCube = !0, TI.invertY = !0, TI.generateMipMaps = !1, uI.updateTextureSamplingMode(2, TI);
          const HI = new fI.b(null);
          switch (HI._isCube = !0, HI._texture = TI, cI[yI] = HI, XI) {
            case 0:
              II._lodTextureLow = HI;
              break;
            case 1:
              II._lodTextureMid = HI;
              break;
            case 2:
              II._lodTextureHigh = HI
          }
        }
      }
      const pI = [];
      for (let eI = 0; eI < LI.length; eI++)
        for (let AI = 0; AI < 6; AI++) {
          const XI = LI[eI][AI],
            aI = (0, jI.j)(XI),
            SI = new Blob([aI], {
              type: KI
            }),
            fI = URL.createObjectURL(SI);
          let GI;
          if (uI._features.forceBitmapOverHTMLImageElement) GI = uI.createImageBitmap(SI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async LI => await RI(LI, uI, yI, HI, fI, AI, eI, TI, cI, vI, II)));
          else {
            const LI = new Image;
            LI.src = fI, GI = new Promise(((XI, aI) => {
              LI.onload = () => {
                RI(LI, uI, yI, HI, fI, AI, eI, TI, cI, vI, II).then((() => XI())).catch((II => {
                  aI(II)
                }))
              }, LI.onerror = II => {
                aI(II)
              }
            }))
          }
          pI.push(GI)
        }
      if (await Promise.all(pI), LI.length < GI) {
        let eI;
        const AI = Math.pow(2, GI - 1 - LI.length),
          XI = AI * AI * 4;
        switch (II.type) {
          case 0:
            eI = new Uint8Array(XI);
            break;
          case 2:
            eI = new Uint16Array(XI);
            break;
          case 1:
            eI = new Float32Array(XI)
        }
        for (let aI = LI.length; aI < GI; aI++)
          for (let LI = 0; LI < 6; LI++) uI._uploadArrayBufferViewToTexture(vI?.texture || II, eI, LI, aI)
      }
      if (vI) {
        const LI = II._irradianceTexture;
        II._irradianceTexture = null, uI._releaseTexture(II), vI._swapAndDie(II), II._irradianceTexture = LI
      }
      HI && HI.dispose(), TI && (II._lodTextureHigh && II._lodTextureHigh._texture && (II._lodTextureHigh._texture.isReady = !0), II._lodTextureMid && II._lodTextureMid._texture && (II._lodTextureMid._texture.isReady = !0), II._lodTextureLow && II._lodTextureLow._texture && (II._lodTextureLow._texture.isReady = !0))
    }

    function PI(II, LI) {
      const eI = (LI = EI(LI)).irradiance;
      if (!eI) return;
      const AI = new KI.e;
      XI.l.FromArrayToRef(eI.x, 0, AI.x), XI.l.FromArrayToRef(eI.y, 0, AI.y), XI.l.FromArrayToRef(eI.z, 0, AI.z), XI.l.FromArrayToRef(eI.xx, 0, AI.xx), XI.l.FromArrayToRef(eI.yy, 0, AI.yy), XI.l.FromArrayToRef(eI.zz, 0, AI.zz), XI.l.FromArrayToRef(eI.yz, 0, AI.yz), XI.l.FromArrayToRef(eI.zx, 0, AI.zx), XI.l.FromArrayToRef(eI.xy, 0, AI.xy), II._sphericalPolynomial = AI
    }
    var bI = eI(55100);
    let kI = !1;
    class oI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, LI, eI, AI, XI) {
        if (Array.isArray(II)) return;
        const aI = VI(II);
        if (aI) {
          LI.width = aI.width, LI.height = aI.width;
          try {
            kI || (kI = !0, fI.b.prototype._sphericalPolynomialTargetSize = 0, fI.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(fI.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = bI.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((II => {
                    this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(II) {
                this._texture && (this._texture._sphericalPolynomial = II)
              },
              enumerable: !0,
              configurable: !0
            })), PI(LI, aI), rI(LI, II, aI).then((() => {
              LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), AI && AI()
            }), (II => {
              XI?.("Can not upload environment levels", II)
            }))
          } catch (KI) {
            XI?.("Can not upload environment file", KI)
          }
        } else XI && XI("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55141: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      h: () => uI
    });
    var AI = eI(43577),
      XI = eI(43650),
      aI = eI(43281),
      KI = eI(43301),
      SI = eI(43689);
    const fI = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class GI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fI;
        this._fullscreenViewport = new XI.d(0, 0, 1, 1);
        const eI = LI.positions ?? fI.positions,
          aI = LI.indices ?? fI.indices;
        this.engine = II, this._vertexBuffers = {
          [AI.j.PositionKind]: new AI.j(II, eI, AI.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = II.createIndexBuffer(aI), this._indexBufferLength = aI.length, this._onContextRestoredObserver = II.ueI.add((() => {
          this._indexBuffer = II.createIndexBuffer(aI);
          for (const II in this._vertexBuffers) {
            this._vertexBuffers[II]._rebuild()
          }
        }))
      }
      setViewport() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(II)
      }
      bindBuffers(II) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, II)
      }
      applyEffectWrapper(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = LI, this.engine.stencilState.stencilTest = eI, this.engine.enableEffect(II.drawWrapper), this.bindBuffers(II.effect), II.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(II) {
        return void 0 !== II.renderTarget
      }
      render(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!II.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const eI = null === LI ? null : this._isRenderTargetTexture(LI) ? LI.renderTarget : LI;
        eI && this.engine.bindFramebuffer(eI), this.applyEffectWrapper(II), this.draw(), eI && this.engine.unBindFramebuffer(eI), this.restoreStates()
      }
      dispose() {
        const II = this._vertexBuffers[AI.j.PositionKind];
        II && (II.dispose(), delete this._vertexBuffers[AI.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.ueI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class uI {
      static RegisterShaderCodeProcessing(II, LI) {
        LI ? uI._CustomShaderCodeProcessing[II ?? ""] = LI : delete uI._CustomShaderCodeProcessing[II ?? ""]
      }
      static _GetShaderCodeProcessing(II) {
        return uI._CustomShaderCodeProcessing[II] ?? uI._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(II) {
        this.options.name = II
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
      set effect(II) {
        this._drawWrapper.effect = II
      }
      constructor(II) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new aI.e(void 0, !0), this.onApplyObservable = new aI.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...II,
          name: II.name || "effectWrapper",
          engine: II.engine,
          uniforms: II.uniforms || II.uniformNames || [],
          uniformNames: void 0,
          samplers: II.samplers || II.samplerNames || [],
          samplerNames: void 0,
          attributeNames: II.attributeNames || ["position"],
          uniformBuffers: II.uniformBuffers || [],
          defines: II.defines || "",
          useShaderStore: II.useShaderStore || !1,
          vertexUrl: II.vertexUrl || II.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: II.fragmentShader || "pass",
          indexParameters: II.indexParameters,
          blockCompilation: II.blockCompilation || !1,
          shaderLanguage: II.shaderLanguage || 0,
          onCompiled: II.onCompiled || void 0,
          extraInitializations: II.extraInitializations || void 0,
          extraInitializationsAsync: II.extraInitializationsAsync || void 0,
          useAsPostProcess: II.useAsPostProcess ?? !1,
          allowEmptySourceTexture: II.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), II.vertexUrl || II.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.ueI.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new SI.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const LI = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, LI, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          AI = arguments.length > 2 ? arguments[2] : void 0,
          XI = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, XI && this._importPromises.push(...XI);
        const aI = this.options.engine.isWebGPU && !uI.ForceGLSL;
        this._gatherImports(aI, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(aI && this._webGPUReady ? eI.e(393).then((() => eI(66358))) : eI.e(394).then((() => eI(66363)))), void 0 !== AI && AI(aI, this._importPromises), aI && this._webGPUReady && (this.options.shaderLanguage = 1), II || this.updateEffect(LI)
      }
      updateEffect() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AI = arguments.length > 3 ? arguments[3] : void 0,
          XI = arguments.length > 4 ? arguments[4] : void 0,
          aI = arguments.length > 5 ? arguments[5] : void 0,
          SI = arguments.length > 6 ? arguments[6] : void 0,
          fI = arguments.length > 7 ? arguments[7] : void 0;
        const GI = uI._GetShaderCodeProcessing(this.name);
        if (GI?.defineCustomBindings) {
          const AI = LI?.slice() ?? [];
          AI.push(...this.options.uniforms);
          const XI = eI?.slice() ?? [];
          XI.push(...this.options.samplers), II = GI.defineCustomBindings(this.name, II, AI, XI), LI = AI, eI = XI
        }
        this.options.defines = II || "";
        const yI = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let TI;
        TI = this.options.extraInitializationsAsync ? async () => {
          await (yI?.()), await this.options.extraInitializationsAsync()
        }: yI, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: SI ?? this._shaderPath.vertex,
          fragment: fI ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: LI || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: eI || this.options.samplers,
          defines: null !== II ? II : "",
          fallbacks: null,
          onCompiled: XI ?? this.options.onCompiled,
          onError: aI ?? null,
          indexParameters: AI || this.options.indexParameters,
          processCodeAfterIncludes: GI?.processCodeAfterIncludes ? (II, LI) => GI.processCodeAfterIncludes(this.name, II, LI) : null,
          processFinalCode: GI?.processFinalCode ? (II, LI) => GI.processFinalCode(this.name, II, LI) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: TI
        }, this.options.engine) : this._drawWrapper.effect = new KI.c(this._shaderPath, this.options.attributeNames, LI || this.options.uniforms, eI || this.options.samplerNames, this.options.engine, II, void 0, XI || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, TI), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !II && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), uI._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.RJ().ueI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    uI.ForceGLSL = !1, uI._CustomShaderCodeProcessing = {}
  },
  55100: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI
    });
    var AI = eI(43439),
      XI = eI(43450),
      aI = eI(43433),
      KI = eI(43445),
      SI = eI(43498);
    class fI {
      constructor(II, LI, eI, AI) {
        this.name = II, this.worldAxisForNormal = LI, this.worldAxisForFileX = eI, this.worldAxisForFileY = AI
      }
    }
    class GI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.LeI()?.RJ().flushFramebuffer();
        const LI = II.getSize().width,
          eI = II._sphericalPolynomialTargetSize,
          AI = eI > 0 ? this._NearestPow2Floor(eI) : 0,
          XI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          aI = AI > 0 && AI < LI && XI,
          KI = aI ? Math.max(0, Math.round(Math.log2(LI / AI))) : 0,
          SI = aI ? Math.max(1, Math.floor(LI / Math.pow(2, KI))) : LI,
          fI = II.readPixels(0, KI, void 0, !1),
          GI = II.readPixels(1, KI, void 0, !1);
        let uI, yI;
        II.isRenderTarget ? (uI = II.readPixels(3, KI, void 0, !1), yI = II.readPixels(2, KI, void 0, !1)) : (uI = II.readPixels(2, KI, void 0, !1), yI = II.readPixels(3, KI, void 0, !1));
        const TI = II.readPixels(4, KI, void 0, !1),
          HI = II.readPixels(5, KI, void 0, !1),
          vI = II.gammaSpace,
          cI = AI > 0 && AI < LI && !aI;
        return new Promise((II => {
          Promise.all([GI, fI, uI, yI, TI, HI]).then((eI => {
            let [XI, aI, KI, fI, GI, uI] = eI, yI = SI;
            if (cI) {
              const II = 4;
              XI = this._DownsampleFace(XI, LI, AI, II), aI = this._DownsampleFace(aI, LI, AI, II), KI = this._DownsampleFace(KI, LI, AI, II), fI = this._DownsampleFace(fI, LI, AI, II), GI = this._DownsampleFace(GI, LI, AI, II), uI = this._DownsampleFace(uI, LI, AI, II), yI = AI
            }
            const TI = {
              size: yI,
              right: aI,
              left: XI,
              up: KI,
              down: fI,
              front: GI,
              back: uI,
              format: 5,
              type: XI instanceof Float32Array ? 1 : 0,
              gammaSpace: vI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(TI))
          }))
        }))
      }
      static _AreaElement(II, LI) {
        return Math.atan2(II * LI, Math.sqrt(II * II + LI * LI + 1))
      }
      static _DownsampleFace(II, LI, eI, AI) {
        const XI = II instanceof Float32Array ? II : Float32Array.from(II),
          aI = eI * eI * AI,
          KI = new Float32Array(aI),
          SI = LI / eI,
          fI = 1 / (SI * SI);
        for (let uI = 0; uI < eI; uI++) {
          const II = Math.floor(uI * SI),
            aI = Math.floor((uI + 1) * SI);
          for (let GI = 0; GI < eI; GI++) {
            const yI = Math.floor(GI * SI),
              TI = Math.floor((GI + 1) * SI),
              HI = (uI * eI + GI) * AI;
            for (let eI = 0; eI < AI; eI++) {
              let SI = 0;
              for (let KI = II; KI < aI; KI++)
                for (let II = yI; II < TI; II++) SI += XI[(KI * LI + II) * AI + eI];
              KI[HI + eI] = SI * fI
            }
          }
        }
        if (II instanceof Float32Array) return KI;
        const GI = new(0, II.constructor)(aI);
        for (let uI = 0; uI < aI; uI++) GI[uI] = KI[uI] + .5 | 0;
        return GI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eI = LI > 0 ? this._NearestPow2Floor(LI) : 0;
        if (eI > 0 && II.size > eI) {
          const LI = 5 === II.format ? 4 : 3,
            AI = ["right", "left", "up", "down", "front", "back"],
            XI = {};
          for (const aI of AI) XI[aI] = this._DownsampleFace(II[aI], II.size, eI, LI);
          II = {
            ...II,
            ...XI,
            size: eI
          }
        }
        const AI = new aI.c;
        let fI = 0;
        const GI = 2 / II.size,
          uI = GI,
          yI = .5 * GI,
          TI = yI - 1;
        for (let aI = 0; aI < 6; aI++) {
          const LI = this._FileFaces[aI],
            eI = II[LI.name];
          let HI = TI;
          const vI = 5 === II.format ? 4 : 3;
          for (let aI = 0; aI < II.size; aI++) {
            let cI = TI;
            for (let uI = 0; uI < II.size; uI++) {
              const TI = LI.worldAxisForFileX.scale(cI).add(LI.worldAxisForFileY.scale(HI)).add(LI.worldAxisForNormal);
              TI.normalize();
              const JI = this._AreaElement(cI - yI, HI - yI) - this._AreaElement(cI - yI, HI + yI) - this._AreaElement(cI + yI, HI - yI) + this._AreaElement(cI + yI, HI + yI);
              let BI = eI[aI * II.size * vI + uI * vI + 0],
                hI = eI[aI * II.size * vI + uI * vI + 1],
                pI = eI[aI * II.size * vI + uI * vI + 2];
              isNaN(BI) && (BI = 0), isNaN(hI) && (hI = 0), isNaN(pI) && (pI = 0), 0 === II.type && (BI /= 255, hI /= 255, pI /= 255), II.gammaSpace && (BI = Math.pow((0, XI.e)(BI), KI.h), hI = Math.pow((0, XI.e)(hI), KI.h), pI = Math.pow((0, XI.e)(pI), KI.h));
              const zI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(BI, hI, pI);
                if (II > zI) {
                  const LI = zI / II;
                  BI *= LI, hI *= LI, pI *= LI
                }
              } else BI = (0, XI.e)(BI, 0, zI), hI = (0, XI.e)(hI, 0, zI), pI = (0, XI.e)(pI, 0, zI);
              const dI = new SI.b(BI, hI, pI);
              AI.addLight(TI, dI, JI), fI += JI, cI += GI
            }
            HI += uI
          }
        }
        const HI = 6 * (4 * Math.PI) / 6 / fI;
        return AI.scaleInPlace(HI), AI.convertIncidentRadianceToIrradiance(), AI.convertIrradianceToLambertianRadiance(), aI.e.FromHarmonics(AI)
      }
    }
    GI._FileFaces = [new fI("right", new AI.l(1, 0, 0), new AI.l(0, 0, -1), new AI.l(0, -1, 0)), new fI("left", new AI.l(-1, 0, 0), new AI.l(0, 0, 1), new AI.l(0, -1, 0)), new fI("up", new AI.l(0, 1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, 1)), new fI("down", new AI.l(0, -1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, -1)), new fI("front", new AI.l(0, 0, 1), new AI.l(1, 0, 0), new AI.l(0, -1, 0)), new fI("back", new AI.l(0, 0, -1), new AI.l(-1, 0, 0), new AI.l(0, -1, 0))], GI.MAX_HDRI_VALUE = 4096, GI.PRESERVE_CLAMPED_COLORS = !1
  },
  55146: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Dispose: () => hI,
      DumpData: () => BI,
      DumpDataAsync: () => JI,
      DumpFramebuffer: () => cI,
      DumpTools: () => pI,
      EncodeImageAsync: () => vI,
      RegisterDumpTools: () => dI
    });
    var AI = eI(43470),
      XI = eI(55141),
      aI = eI(43543),
      KI = eI(43450),
      SI = eI(43284),
      fI = eI(43305),
      GI = eI(43515),
      uI = eI(43475);
    let yI = null;
    async function TI() {
      return yI || (yI = async function() {
        const II = SI.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        II instanceof OffscreenCanvas && fI.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: LI
        } = await Promise.resolve().then((() => eI(43293)));
        if (!LI.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const AI = new LI(II, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        SI.e.Instances.pop(), SI.e.OnEnginesDisposedObservable.add((II => {
          AI && II !== AI && !AI.yeI && 0 === SI.e.Instances.length && hI()
        })), AI.getCaps().parallelShaderCompile = void 0;
        const aI = new XI.e(AI),
          {
            passPixelShader: KI
          } = await eI.e(402).then((() => eI(66422))),
          GI = new XI.h({
            engine: AI,
            name: KI.name,
            fragmentShader: KI.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: II,
          dumpEngine: {
            engine: AI,
            renderer: aI,
            wrapper: GI
          }
        }
      }()), await yI
    }
    let HI = (() => {
      var II;
      let LI, eI = [];
      return II = class {
        static async EncodeImageAsync(II, LI, eI, AI, XI, KI) {
          const SI = await TI(),
            fI = SI.dumpEngine;
          fI.engine.setSize(LI, eI, !0);
          const GI = fI.engine.createRawTexture(II, LI, eI, 5, !1, !XI, 1);
          return fI.renderer.setViewport(), fI.renderer.applyEffectWrapper(fI.wrapper), fI.wrapper.effect._bindTexture("textureSampler", GI), fI.renderer.draw(), GI.dispose(), await new Promise(((II, LI) => {
            aI.i.ToBlob(SI.canvas, (eI => {
              eI ? II(eI) : LI(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), AI, KI)
          }))
        }
      }, (() => {
        const XI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        LI = [uI.e], (0, AI.f)(II, null, LI, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: II => "EncodeImageAsync" in II,
            get: II => II.EncodeImageAsync
          },
          metadata: XI
        }, null, eI), XI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XI
        }), (0, AI.j)(II, eI)
      })(), II
    })();
    const vI = HI.EncodeImageAsync;
    async function cI(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        aI = arguments.length > 5 ? arguments[5] : void 0,
        KI = arguments.length > 6 ? arguments[6] : void 0;
      const SI = await eI.readPixels(0, 0, II, LI);
      BI(II, LI, new Uint8Array(SI.buffer), AI, XI, aI, !0, void 0, KI)
    }
    async function JI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        XI = arguments.length > 4 ? arguments[4] : void 0,
        SI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        yI = arguments.length > 7 ? arguments[7] : void 0;
      if (eI instanceof Float32Array) {
        const II = new Uint8Array(eI.length);
        let LI = eI.length;
        for (; LI--;) {
          const AI = eI[LI];
          II[LI] = Math.round(255 * (0, KI.e)(AI))
        }
        eI = II
      }
      const TI = await HI.EncodeImageAsync(eI, II, LI, AI, SI, yI);
      void 0 !== XI && aI.i.DownloadBlob(TI, XI), TI.type !== AI && fI.b.Warn(`DumpData: The requested mimeType '${AI}' is not supported. The result has mimeType '${TI.type}' instead.`);
      const vI = await TI.arrayBuffer();
      return uI ? vI : `data:${AI};base64,${(0,GI.j)(vI)}`
    }

    function BI(II, LI, eI, AI) {
      let XI = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== XI || AI || (XI = ""), JI(II, LI, eI, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", XI, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((II => {
        AI && AI(II)
      }))
    }

    function hI() {
      yI && (yI?.then((II => {
        II.canvas instanceof HTMLCanvasElement && II.canvas.remove(), II.dumpEngine && (II.dumpEngine.engine.dispose(), II.dumpEngine.renderer.dispose(), II.dumpEngine.wrapper.dispose())
      })), yI = null)
    }
    const pI = {
      DumpData: BI,
      DumpDataAsync: JI,
      DumpFramebuffer: cI,
      Dispose: hI
    };
    let zI = !1;

    function dI() {
      if (zI) return;
      zI = !0;
      aI.i.DumpData = BI, aI.i.DumpDataAsync = JI, aI.i.DumpFramebuffer = cI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);