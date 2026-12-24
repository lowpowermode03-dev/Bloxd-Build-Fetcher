export const id = 371;
export const ids = [371];
export const modules = {
  55197: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _ENVTextureLoader: () => uu
    });
    var ei = Ui(43375),
      Ri = Ui(43414),
      Wi = Ui(43429),
      mi = Ui(43405),
      li = Ui(43258),
      Gi = Ui(43453),
      Ii = (Ui(43543), Ui(43458)),
      vi = Ui(43575),
      Si = Ui(43262),
      Pi = Ui(43282),
      Di = Ui(43462),
      Zi = Ui(43477),
      Xi = Ui(43444),
      Qi = Ui(43334),
      zi = Ui(55202);
    let Yi = (() => {
        var ii;
        let ui, Wi, mi, li, Gi, Pi, Qi, Yi, di, Oi, ti, Ti, qi, gi, ri, ki, ji = [],
          ni = [],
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
          Ru = [],
          Wu = [],
          mu = [];
        return ii = class {
          static get ForceGLSL() {
            return zi.f.ForceGLSL
          }
          static set ForceGLSL(ii) {
            zi.f.ForceGLSL = ii
          }
          static RegisterShaderCodeProcessing(ii, ui) {
            zi.f.RegisterShaderCodeProcessing(ii, ui)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ii) {
            this._effectWrapper.name = ii
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ii) {
            this._effectWrapper.alphaMode = ii
          }
          get samples() {
            return this._samples
          }
          set samples(ii) {
            this._samples = Math.min(ii, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ii => {
              ii.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ii) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ii && (this._onActivateObserver = this.onActivateObservable.add(ii))
          }
          set onSizeChanged(ii) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ii)
          }
          set onApply(ii) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ii)
          }
          set onBeforeRender(ii) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ii)
          }
          set onAfterRender(ii) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ii)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ii) {
            this._forcedOutputTexture = ii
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
          constructor(ui, Ui, ei, Wi, mi, li) {
            let Gi = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Pi = arguments.length > 7 ? arguments[7] : void 0,
              Di = arguments.length > 8 ? arguments[8] : void 0,
              Zi = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Xi = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Qi = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Yi = arguments.length > 12 ? arguments[12] : void 0,
              di = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Oi = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              ti = arguments.length > 15 ? arguments[15] : void 0,
              Ti = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Ii.h)(this, ji), null), this.uniqueId = (0, Ii.h)(this, ni, void 0), this.width = ((0, Ii.h)(this, Vi), (0, Ii.h)(this, Hi, -1)), this.height = ((0, Ii.h)(this, Ei), (0, Ii.h)(this, fi, -1)), this.nodeMaterialSource = ((0, Ii.h)(this, Ni), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Ii.h)(this, yi, void 0), this.clearColor = ((0, Ii.h)(this, Ki), (0, Ii.h)(this, ci, void 0)), this.autoClear = ((0, Ii.h)(this, oi), (0, Ii.h)(this, Fi, !0)), this.forceAutoClearInAlphaMode = ((0, Ii.h)(this, xi), (0, Ii.h)(this, ai, !1)), this.alphaConstants = ((0, Ii.h)(this, Ai), (0, Ii.h)(this, Mi, void 0)), this.animations = ((0, Ii.h)(this, bi), []), this.enablePixelPerfectMode = (0, Ii.h)(this, Ji, !1), this.forceFullscreenViewport = ((0, Ii.h)(this, wi), (0, Ii.h)(this, Bi, !0)), this.inspectableCustomProperties = (0, Ii.h)(this, Li), this.scaleMode = (0, Ii.h)(this, Ci, 1), this.alwaysForcePOT = ((0, Ii.h)(this, iu), (0, Ii.h)(this, uu, !1)), this._samples = ((0, Ii.h)(this, Uu), (0, Ii.h)(this, eu, 1)), this.adaptScaleToCurrentViewport = ((0, Ii.h)(this, Ru), (0, Ii.h)(this, Wu, !1)), this.doNotSerialize = ((0, Ii.h)(this, mu), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new vi.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Ri.l(1, 1), this._texelSize = Ri.l.Zero(), this.onActivateObservable = new Si.b, this.onSizeChangedObservable = new Si.b, this.onApplyObservable = new Si.b, this.onBeforeRenderObservable = new Si.b, this.onAfterRenderObservable = new Si.b, this.Aui = new Si.b, si();
            let qi, gi = 1,
              ri = null;
            if (ei && !Array.isArray(ei)) {
              const ii = ei;
              ei = ii.uniforms ?? null, Wi = ii.samplers ?? null, gi = ii.size ?? 1, li = ii.camera ?? null, Gi = ii.samplingMode ?? 1, Pi = ii.engine, Di = ii.reusable, Zi = Array.isArray(ii.defines) ? ii.defines.join("\n") : ii.defines ?? null, Xi = ii.textureType ?? 0, Qi = ii.vertexUrl ?? "postprocess", Yi = ii.indexParameters, di = ii.blockCompilation ?? !1, Oi = ii.textureFormat ?? 5, ti = ii.shaderLanguage ?? 0, ri = ii.uniformBuffers ?? null, Ti = ii.extraInitializations, qi = ii.effectWrapper
            } else mi && (gi = "number" === typeof mi ? mi : {
              width: mi.width,
              height: mi.height
            });
            if (this._useExistingThinPostProcess = !!qi, this._effectWrapper = qi ?? new zi.f({
                name: ui,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Ui,
                engine: Pi || li?.aui().FX(),
                uniforms: ei,
                samplers: Wi,
                uniformBuffers: ri,
                defines: Zi,
                vertexUrl: Qi,
                indexParameters: Yi,
                blockCompilation: !0,
                shaderLanguage: ti,
                extraInitializations: void 0
              }), this.name = ui, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != li ? (this._camera = li, this._scene = li.aui(), li.attachPostProcess(this), this._engine = this._scene.FX(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Pi && (this._engine = Pi, this._engine.postProcesses.push(this)), this._options = gi, this.renderTargetSamplingMode = Gi || 1, this._reusable = Di || !1, this._textureType = Xi, this._textureFormat = Oi, this._shaderLanguage = ti || 0, this._samplers = Wi || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Ui, this._vertexUrl = Qi, this._parameters = ei || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = ri || [], this._indexParameters = Yi, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ui = [];
              this._gatherImports(this._engine.isWebGPU && !ii.ForceGLSL, ui), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(di, Zi, Ti, ui)
            }
          }
          _gatherImports() {
            let ii = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ii.push(Promise.all([Ui.e(394).then((() => Ui(66264)))])) : ii.push(Promise.all([Ui.e(395).then((() => Ui(66269)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          FX() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ii) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ii, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new vi.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ei = arguments.length > 3 ? arguments[3] : void 0,
              Ri = arguments.length > 4 ? arguments[4] : void 0,
              Wi = arguments.length > 5 ? arguments[5] : void 0,
              mi = arguments.length > 6 ? arguments[6] : void 0,
              li = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ii, ui, Ui, ei, Ri, Wi, mi, li), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Ri = 0; Ri < this._textureCache.length; Ri++)
              if (this._textureCache[Ri].texture.width === ii.width && this._textureCache[Ri].texture.height === ii.height && this._textureCache[Ri].postProcessChannel === Ui && this._textureCache[Ri].texture._generateDepthBuffer === ui.generateDepthBuffer && this._textureCache[Ri].texture.samples === ui.samples) return this._textureCache[Ri].texture;
            const ei = this._engine.createRenderTargetTexture(ii, ui);
            return this._textureCache.push({
              texture: ei,
              postProcessChannel: Ui,
              lastUsedRenderId: -1
            }), ei
          }
          _flushTextureCache() {
            const ii = this._renderId;
            for (let ui = this._textureCache.length - 1; ui >= 0; ui--)
              if (ii - this._textureCache[ui].lastUsedRenderId > 100) {
                let ii = !1;
                for (let Ui = 0; Ui < this._textures.length; Ui++)
                  if (this._textures.data[Ui] === this._textureCache[ui].texture) {
                    ii = !0;
                    break
                  } ii || (this._textureCache[ui].texture.dispose(), this._textureCache.splice(ui, 1))
              }
          }
          resize(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ii, this.height = ui;
            let Wi = null;
            if (Ui)
              for (let Gi = 0; Gi < Ui._postProcesses.length; Gi++)
                if (null !== Ui._postProcesses[Gi]) {
                  Wi = Ui._postProcesses[Gi];
                  break
                } const mi = {
                width: this.width,
                height: this.height
              },
              li = {
                generateMipMaps: ei,
                generateDepthBuffer: Ri || Wi === this,
                generateStencilBuffer: (Ri || Wi === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(mi, li, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(mi, li, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ii;
            if (this._shareOutputWithPostProcess) ii = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ii = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ui;
              ii = this.inputTexture;
              for (let Ui = 0; Ui < this._textureCache.length; Ui++)
                if (this._textureCache[Ui].texture === ii) {
                  ui = this._textureCache[Ui];
                  break
                } ui && (ui.lastUsedRenderId = this._renderId)
            }
            return ii
          }
          activate(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ui = arguments.length > 2 ? arguments[2] : void 0;
            const Ri = null === ii || void 0 !== ii.cameraRigMode ? ii || this._camera : null,
              Wi = Ri?.aui() ?? ii,
              mi = Wi.FX(),
              li = mi.getCaps().maxTextureSize,
              Gi = (ui ? ui.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Ii = (ui ? ui.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let vi = this._options.width || Gi,
              Si = this._options.height || Ii;
            const Pi = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Di = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ii = mi.currentViewport;
                ii && (vi *= ii.width, Si *= ii.height)
              }(Pi || this.alwaysForcePOT) && (this._options.width || (vi = mi.needPOTTextures ? (0, ei.e)(vi, li, this.scaleMode) : vi), this._options.height || (Si = mi.needPOTTextures ? (0, ei.e)(Si, li, this.scaleMode) : Si)), this.width === vi && this.height === Si && (Di = this._getTarget()) || this.resize(vi, Si, Ri, Pi, Ui), this._textures.forEach((ii => {
                ii.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ii, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Di || (Di = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Gi / vi, Ii / Si), this._engine.bindFramebuffer(Di, 0, Gi, Ii, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(Di, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Ri), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Wi.clearColor, Wi._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Di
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
            let ii;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.FX().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ii = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ii?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ii = this._textureCache.length - 1; ii >= 0; ii--) this._textureCache[ii].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ii) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ii.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ii) {
            let ui;
            if (ii = ii || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ui = this._parentContainer.postProcesses.indexOf(this), ui > -1 && this._parentContainer.postProcesses.splice(ui, 1), this._parentContainer = null), ui = this._engine.postProcesses.indexOf(this), -1 !== ui && this._engine.postProcesses.splice(ui, 1), this.Aui.notifyObservers(), ii) {
              if (ii.detachPostProcess(this), ui = ii._postProcesses.indexOf(this), 0 === ui && ii._postProcesses.length > 0) {
                const ii = this._camera._getFirstPostProcess();
                ii && ii.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ii = Zi.c.Serialize(this),
              ui = this.getCamera() || this._scene && this._scene.activeCamera;
            return ii.customType = "BABYLON." + this.getClassName(), ii.cameraId = ui ? ui.id : null, ii.reusable = this._reusable, ii.textureType = this._textureType, ii.fragmentUrl = this._fragmentUrl, ii.parameters = this._parameters, ii.samplers = this._samplers, ii.uniformBuffers = this._uniformBuffers, ii.options = this._options, ii.defines = this._postProcessDefines, ii.textureFormat = this._textureFormat, ii.vertexUrl = this._vertexUrl, ii.indexParameters = this._indexParameters, ii
          }
          clone() {
            const ui = this.serialize();
            ui._engine = this._engine, ui.cameraId = null;
            const Ui = ii.Parse(ui, this._scene, "");
            return Ui ? (Ui.onActivateObservable = this.onActivateObservable.clone(), Ui.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Ui.onApplyObservable = this.onApplyObservable.clone(), Ui.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Ui.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Ui._prePassEffectConfiguration = this._prePassEffectConfiguration, Ui) : null
          }
          static Parse(ii, ui, Ui) {
            const ei = (0, Xi.c)(ii.customType);
            if (!ei || !ei._Parse) return null;
            const Ri = ui ? ui.getCameraById(ii.cameraId) : null;
            return ei._Parse(ii, Ri, ui, Ui)
          }
          static _Parse(ui, Ui, ei, Ri) {
            return Zi.c.Parse((() => new ii(ui.name, ui.fragmentUrl, ui.parameters, ui.samplers, ui.options, Ui, ui.renderTargetSamplingMode, ui._engine, ui.reusable, ui.defines, ui.textureType, ui.vertexUrl, ui.indexParameters, !1, ui.textureFormat)), ui, ei, Ri)
          }
        }, (() => {
          const Ui = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ui = [(0, Di.z)()], Wi = [(0, Di.z)()], mi = [(0, Di.z)()], li = [(0, Di.z)()], Gi = [(0, Di.z)()], Pi = [(0, Di.m)()], Qi = [(0, Di.z)()], Yi = [(0, Di.z)()], di = [(0, Di.z)()], Oi = [(0, Di.z)()], ti = [(0, Di.z)()], Ti = [(0, Di.z)()], qi = [(0, Di.z)()], gi = [(0, Di.z)()], ri = [(0, Di.z)("samples")], ki = [(0, Di.z)()], (0, Ii.g)(ii, null, Wi, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ii => "name" in ii,
              get: ii => ii.name
            },
            metadata: Ui
          }, null, ji), (0, Ii.g)(ii, null, di, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ii => "alphaMode" in ii,
              get: ii => ii.alphaMode
            },
            metadata: Ui
          }, null, ji), (0, Ii.g)(null, null, ui, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ii => "uniqueId" in ii,
              get: ii => ii.uniqueId,
              set: (ii, ui) => {
                ii.uniqueId = ui
              }
            },
            metadata: Ui
          }, ni, Vi), (0, Ii.g)(null, null, mi, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ii => "width" in ii,
              get: ii => ii.width,
              set: (ii, ui) => {
                ii.width = ui
              }
            },
            metadata: Ui
          }, Hi, Ei), (0, Ii.g)(null, null, li, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ii => "height" in ii,
              get: ii => ii.height,
              set: (ii, ui) => {
                ii.height = ui
              }
            },
            metadata: Ui
          }, fi, Ni), (0, Ii.g)(null, null, Gi, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ii => "renderTargetSamplingMode" in ii,
              get: ii => ii.renderTargetSamplingMode,
              set: (ii, ui) => {
                ii.renderTargetSamplingMode = ui
              }
            },
            metadata: Ui
          }, yi, Ki), (0, Ii.g)(null, null, Pi, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ii => "clearColor" in ii,
              get: ii => ii.clearColor,
              set: (ii, ui) => {
                ii.clearColor = ui
              }
            },
            metadata: Ui
          }, ci, oi), (0, Ii.g)(null, null, Qi, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ii => "autoClear" in ii,
              get: ii => ii.autoClear,
              set: (ii, ui) => {
                ii.autoClear = ui
              }
            },
            metadata: Ui
          }, Fi, xi), (0, Ii.g)(null, null, Yi, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ii => "forceAutoClearInAlphaMode" in ii,
              get: ii => ii.forceAutoClearInAlphaMode,
              set: (ii, ui) => {
                ii.forceAutoClearInAlphaMode = ui
              }
            },
            metadata: Ui
          }, ai, Ai), (0, Ii.g)(null, null, Oi, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ii => "alphaConstants" in ii,
              get: ii => ii.alphaConstants,
              set: (ii, ui) => {
                ii.alphaConstants = ui
              }
            },
            metadata: Ui
          }, Mi, bi), (0, Ii.g)(null, null, ti, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ii => "enablePixelPerfectMode" in ii,
              get: ii => ii.enablePixelPerfectMode,
              set: (ii, ui) => {
                ii.enablePixelPerfectMode = ui
              }
            },
            metadata: Ui
          }, Ji, wi), (0, Ii.g)(null, null, Ti, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ii => "forceFullscreenViewport" in ii,
              get: ii => ii.forceFullscreenViewport,
              set: (ii, ui) => {
                ii.forceFullscreenViewport = ui
              }
            },
            metadata: Ui
          }, Bi, Li), (0, Ii.g)(null, null, qi, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ii => "scaleMode" in ii,
              get: ii => ii.scaleMode,
              set: (ii, ui) => {
                ii.scaleMode = ui
              }
            },
            metadata: Ui
          }, Ci, iu), (0, Ii.g)(null, null, gi, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ii => "alwaysForcePOT" in ii,
              get: ii => ii.alwaysForcePOT,
              set: (ii, ui) => {
                ii.alwaysForcePOT = ui
              }
            },
            metadata: Ui
          }, uu, Uu), (0, Ii.g)(null, null, ri, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ii => "_samples" in ii,
              get: ii => ii._samples,
              set: (ii, ui) => {
                ii._samples = ui
              }
            },
            metadata: Ui
          }, eu, Ru), (0, Ii.g)(null, null, ki, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ii => "adaptScaleToCurrentViewport" in ii,
              get: ii => ii.adaptScaleToCurrentViewport,
              set: (ii, ui) => {
                ii.adaptScaleToCurrentViewport = ui
              }
            },
            metadata: Ui
          }, Wu, mu), Ui && Object.defineProperty(ii, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ui
          })
        })(), ii
      })(),
      di = !1;

    function si() {
      di || (di = !0, Qi.e.prototype.setTextureFromPostProcess = function(ii, ui, Ui) {
        let ei = null;
        ui && (ui._forcedOutputTexture ? ei = ui._forcedOutputTexture : ui._textures.data[ui._currentRenderTextureInd] && (ei = ui._textures.data[ui._currentRenderTextureInd])), this._bindTexture(ii, ei?.texture ?? null, Ui)
      }, Qi.e.prototype.setTextureFromPostProcessOutput = function(ii, ui, Ui) {
        this._bindTexture(ii, ui?._outputTexture?.texture ?? null, Ui)
      }, Pi.d.prototype.setTextureFromPostProcess = function(ii, ui) {
        this._engine.setTextureFromPostProcess(this._samplers[ii], ui, ii)
      }, Pi.d.prototype.setTextureFromPostProcessOutput = function(ii, ui) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ii], ui, ii)
      }, (0, Xi.e)("BABYLON.PostProcess", Yi))
    }
    var Oi = Ui(43288),
      ti = Ui(55189),
      Ti = Ui(43601),
      qi = Ui(43587),
      gi = Ui(43616),
      ri = Ui(43425),
      ki = Ui(43332),
      ji = Ui(43657);
    class ni {
      get renderList() {
        return this._renderList
      }
      set renderList(ii) {
        this._renderList !== ii && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ii && (this._unObserveRenderList = (0, ri.i)(ii, this._renderListHasChanged)), this._renderList = ii)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ii) {
        ii !== this._disableImageProcessing && (this._disableImageProcessing = ii, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ii) {
        this._disableDepthPrePass = ii, this._renderingManager.disableDepthPrePass = ii
      }
      get name() {
        return this._name
      }
      set name(ii) {
        if (this._name !== ii) {
          if (this._name = ii, this._sceneUBOs)
            for (let ii = 0; ii < this._sceneUBOs.length; ++ii) this._sceneUBOs[ii].name = `Scene ubo #${ii} for ${this.name}`;
          if (this._scene)
            for (let ii = 0; ii < this._renderPassIds.length; ++ii) {
              const ui = this._renderPassIds[ii];
              this._engine._renderPassNames[ui] = `${this._name}#${ii}`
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
      setMaterialForRendering(ii, ui) {
        let Ui;
        Ui = Array.isArray(ii) ? ii : [ii];
        for (let ei = 0; ei < Ui.length; ++ei)
          for (let ii = 0; ii < this.options.numPasses; ++ii) {
            let Ri = Ui[ei];
            Ui[ei].isAnInstance && (Ri = Ui[ei].sourceMesh), Ri.setMaterialForRenderPass(this._renderPassIds[ii], void 0 !== ui ? Array.isArray(ui) ? ui[ii] : ui : void 0)
          }
      }
      _freezeActiveMeshes(ii) {
        this._freezeActiveMeshesCancel = (0, ki.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ii)
            for (let ii = 0; ii < this._activeMeshes.length; ii++) this._activeMeshes.data[ii]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ii, ui) => {
          this._freezeActiveMeshesCancel = null, ui ? (Oi.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ii && Oi.d.Error(ii)) : (Oi.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ii && (Oi.d.Error(ii), ii.stack && Oi.d.Error(ii.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ii = 0; ii < this._activeMeshes.length; ii++) this._activeMeshes.data[ii]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ii, ui, Ui) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ii, ui) => {
          const Ui = this._renderList ? this._renderList.length : 0;
          if (0 === ui && Ui > 0 || 0 === Ui)
            for (const ei of this._scene.meshes) ei._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Si.b, this.onAfterRenderObservable = new Si.b, this.onBeforeRenderingManagerRenderObservable = new Si.b, this.onAfterRenderingManagerRenderObservable = new Si.b, this.onInitRenderingObservable = new Si.b, this.onFinishRenderingObservable = new Si.b, this.onFastPathRenderObservable = new Si.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new vi.f(256), this._activeBoundingBoxes = new vi.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ii, this._scene = ui, this._engine = this._scene.FX(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Ui
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new gi.d(ui), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ii of this._scene.lights) ii.getTypeID() === ji.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ii.isSupported && ii._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ii = 0; ii < this.options.numPasses; ++ii) this._engine.releaseRenderPassId(this._renderPassIds[ii]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ii = 0; ii < this.options.numPasses; ++ii) this._renderPassIds[ii] = this._engine.createRenderPassId(`${this.name}#${ii}`)
      }
      _createSceneUBO(ii, ui) {
        const Ui = this._scene.FX(),
          ei = new qi.c(Ui, void 0, ui, ii, void 0, !1);
        return ei.addUniform("viewProjection", 16), ui && ei.addUniform("viewProjectionR", 16), ei.addUniform("view", 16), ei.addUniform("projection", 16), ei.addUniform("vEyePosition", 4), ei.addUniform("inverseProjection", 16), ei
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ii = this._engine._currentRenderTarget,
          ui = !(!ii || !ii.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ii = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ii} for ${this.name}`, ui)), this._sceneUBOIsMultiview.push(ui)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ui && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ui), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ui);
        const Ui = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Ui.unbindEffect(), Ui
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ii) {
        this._refreshRate = ii, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ii, ui) {
        this.prepareRenderList(), this.initRender(ii, ui);
        const Ui = this._checkReadiness();
        return this.finishRender(), Ui
      }
      prepareRenderList() {
        const ii = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ui = 0; ui < this._waitingRenderList.length; ui++) {
              const Ui = this._waitingRenderList[ui],
                ei = ii.getMeshById(Ui);
              ei && this.renderList.push(ei)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ii = this._scene.meshes;
          for (let ui = 0; ui < ii.length; ui++) {
            const Ui = ii[ui];
            this.renderListPredicate(Ui) && this.renderList.push(Ui)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ii, ui) {
        const Ui = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Ui && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Ui.getViewMatrix(), Ui.getProjectionMatrix(!0)), this._scene._activeCamera = Ui, this._engine.setViewport(Ui.rigParent ? Ui.rigParent.viewport : Ui.viewport, ii, ui)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ii = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ii.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ii._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ii.activeCamera && ii.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ii.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ii], this.onBeforeRenderObservable.notifyObservers(ii);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ii);
        else {
          const ui = this._prepareRenderingManager(ii),
            Ui = this._scene.getOutlineRenderer?.(),
            ei = Ui?.enabled;
          Ui && (Ui.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ii), this._renderingManager.render(this.customRenderFunction, ui, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ii), Ui && (Ui.enabled = ei)
        }
        ui || this.onAfterRenderObservable.notifyObservers(ii), this._engine.currentRenderPassId = Ui
      }
      _checkReadiness() {
        const ii = this._scene,
          ui = this._engine.currentRenderPassId;
        let Ui = !0;
        ii.getViewMatrix() || ii.updateTransformMatrix();
        const ei = this.options.numPasses;
        for (let Ri = 0; Ri < ei && Ui; Ri++) {
          const ui = this.renderList ? this.renderList : ii.frameGraph ? ii.meshes : ii.getActiveMeshes().data,
            Wi = this.renderList || ii.frameGraph ? ui.length : ii.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Ri], this.onBeforeRenderObservable.notifyObservers(Ri);
          let mi = null,
            li = Wi;
          this.getCustomRenderList && (mi = this.getCustomRenderList(Ri, ui, Wi), mi && (li = mi.length)), mi || (mi = ui), this.options.doNotChangeAspectRatio || ii.updateTransformMatrix(!0);
          for (let ii = 0; ii < li && Ui; ++ii) {
            const ui = mi[ii];
            if (!ui.isEnabled() || ui.isBlocked || !ui.isVisible || !ui.Mui) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ui, this.refreshRate, !0)) {
                Ui = !1;
                continue
              }
            } else if (!ui.isReady(!0)) {
              Ui = !1;
              continue
            }
            let ei = ui._edgesRenderer,
              Ri = ui.hasThinInstances;
            if (ui.isAnInstance) {
              const ii = ui.sourceMesh;
              ii.edgesShareWithInstances && ii._edgesRenderer?.isEnabled && (ei = ii._edgesRenderer, Ri = !0)
            } else ui.hasInstances && ui.edgesShareWithInstances && (Ri = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && ei?.isEnabled && (ei.isReady(Ri) || (Ui = !1))
          }
          if (this.renderParticles && ii.particlesEnabled) {
            const ui = this.particleSystemList || ii.particleSystems;
            for (const ii of ui) ii.isReady() || (Ui = !1)
          }
          if (this.renderSprites && ii.spritesEnabled) {
            const ui = this.spriteManagerList || ii.spriteManagers;
            if (ui)
              for (const ei of ui) ii.activeCamera && 0 === (ei.layerMask & ii.activeCamera.layerMask) || ei.isReady && !ei.isReady() && (Ui = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Ri), ei > 1 && (ii.incrementRenderId(), ii.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ui, Ui
      }
      _prepareRenderingManager() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this._scene;
        let ei, Ri, Wi = null;
        const mi = this.renderList ? this.renderList : Ui.frameGraph ? Ui.meshes : Ui.getActiveMeshes().data,
          li = this.renderList || Ui.frameGraph ? mi.length : Ui.getActiveMeshes().length;
        if (this.getCustomRenderList && (Wi = this.getCustomRenderList(ii, mi, li)), Wi) ei = Wi.length, Ri = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ui && !this._engine.isWebGPU) return mi;
          this._defaultRenderListPrepared = !0, Wi = mi, ei = li, Ri = !this.renderList || this.forceLayerMaskCheck
        }
        const Gi = Ui.activeCamera,
          Ii = this.cameraForLOD ?? Gi,
          vi = Ui.getBoundingBoxRenderer?.();
        if (Ui._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && vi) {
            vi.reset();
            for (let ii = 0; ii < this._activeBoundingBoxes.length; ii++) {
              const ui = this._activeBoundingBoxes.data[ii];
              vi.renderList.push(ui)
            }
          }
          return Wi
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), vi && vi.reset(), this.renderMeshes) {
          const ii = Ui.getRenderId(),
            ui = Ui.getFrameId();
          for (let mi = 0; mi < ei; mi++) {
            const ei = Wi[mi];
            if (ei && !ei.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(ei, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!ei.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Wi, mi;
              if (Ii) {
                const ii = ei._internalAbstractMeshDataInfo._currentLOD.get(Ii);
                ii && ii[1] === ui ? Wi = ii[0] : (Wi = Ui.customLODSelector ? Ui.customLODSelector(ei, Ii) : ei.getLOD(Ii), ii ? (ii[0] = Wi, ii[1] = ui) : ei._internalAbstractMeshDataInfo._currentLOD.set(Ii, [Wi, ui]))
              } else Wi = ei;
              if (!Wi) continue;
              if (Wi !== ei && 0 !== Wi.billboardMode && Wi.computeWorldMatrix(), Wi._preActivateForIntermediateRendering(ii), mi = !(!Ri || !Gi) && 0 === (ei.layerMask & Gi.layerMask), ei.isEnabled() && ei.isVisible && ei.Mui && !mi) {
                if (this._activeMeshes.push(ei), Wi._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Wi !== ei && Wi._activate(ii, !0), this.enableBoundingBoxRendering && vi && vi._preActiveMesh(ei), ei._activate(ii, !0) && ei.Mui.length) {
                  ei.isAnInstance ? ei._internalAbstractMeshDataInfo._actAsRegularMesh && (Wi = ei) : Wi._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Wi._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Ui._prepareSkeleton(Wi);
                  for (let ii = 0; ii < Wi.Mui.length; ii++) {
                    const ui = Wi.Mui[ii];
                    this.enableBoundingBoxRendering && vi && vi._evaluateSubMesh(ei, ui), this._renderingManager.dispatch(ui, Wi)
                  }
                }
                ei._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && vi && ui)
          for (let Si = 0; Si < vi.renderList.length; Si++) {
            const ii = vi.renderList.data[Si];
            this._activeBoundingBoxes.push(ii)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ii = this.particleSystemList || Ui.particleSystems;
          for (let ui = 0; ui < ii.length; ui++) {
            const Ui = ii[ui],
              ei = Ui.emitter;
            Ui.isStarted() && ei && (!ei.position || ei.isEnabled()) && this._renderingManager.dispatchParticles(Ui)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Wi
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ii, ui, Ui, ei)
      }
      setRenderingAutoClearDepthStencil(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ii, ui, Ui, ei), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ii = new ni(this.name, this._scene, this.options);
        return this.renderList && (ii.renderList = this.renderList.slice(0)), ii
      }
      dispose() {
        const ii = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ui = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Ui = 0; Ui < ui; Ui++) {
          const ui = ii[Ui];
          ui && void 0 !== ui.getMaterialForRenderPass(this.renderPassId) && ui.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Ui of this._sceneUBOs) Ui.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === ni.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ni.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    ni.REFRESHRATE_RENDER_ONCE = 0, ni.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ni.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Vi = Ui(43322);
    class Hi extends ti.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ii) {
        this._objectRenderer.renderListPredicate = ii
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ii) {
        this._objectRenderer.renderList = ii
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ii) {
        this._objectRenderer.particleSystemList = ii
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ii) {
        this._objectRenderer.getCustomRenderList = ii
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ii) {
        this._objectRenderer.renderParticles = ii
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ii) {
        this._objectRenderer.renderSprites = ii
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ii) {
        this._objectRenderer.enableBoundingBoxRendering = ii
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ii) {
        this._objectRenderer.enableOutlineRendering = ii
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ii) {
        this._objectRenderer.forceLayerMaskCheck = ii
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ii) {
        this._objectRenderer.activeCamera = ii
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ii) {
        this._objectRenderer.cameraForLOD = ii
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ii) {
        this._objectRenderer.disableImageProcessing = ii
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ii) {
        this._objectRenderer.customIsReadyFunction = ii
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ii) {
        this._objectRenderer.customRenderFunction = ii
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ii) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ii)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ii) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ii)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ii) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ii)
      }
      set onClear(ii) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ii)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ii) {
        this._objectRenderer._waitingRenderList = ii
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
      setMaterialForRendering(ii, ui) {
        this._objectRenderer.setMaterialForRendering(ii, ui)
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
      set boundingBoxSize(ii) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ii)) return;
        this._boundingBoxSize = ii;
        const ui = this.aui();
        ui && ui.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ii, ui, Ui) {
        let ei, Wi, mi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          li = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Gi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ii = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vi = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ti.e.TRILINEAR_SAMPLINGMODE,
          Pi = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Di = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Zi = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Xi = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Qi = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          zi = arguments.length > 13 ? arguments[13] : void 0,
          Yi = arguments.length > 14 ? arguments[14] : void 0,
          di = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          si = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Ti = !0,
          qi = !1;
        if ("object" === typeof mi) {
          const ii = mi;
          mi = !!ii.generateMipMaps, li = ii.doNotChangeAspectRatio ?? !0, Gi = ii.type ?? 0, Ii = !!ii.isCube, vi = ii.samplingMode ?? ti.e.TRILINEAR_SAMPLINGMODE, Pi = ii.generateDepthBuffer ?? !0, Di = !!ii.generateStencilBuffer, Zi = !!ii.isMulti, Xi = ii.format ?? 5, Qi = !!ii.delayAllocation, zi = ii.samples, Yi = ii.creationFlags, di = !!ii.noColorAttachment, si = !!ii.useSRGBBuffer, ei = ii.colorAttachment, Ti = ii.gammaSpace ?? Ti, Wi = ii.existingObjectRenderer, qi = !!ii.enableClusteredLights
        }
        if (super(null, Ui, !mi, void 0, vi, void 0, void 0, void 0, void 0, Xi), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Si.b, this.onAfterUnbindObservable = new Si.b, this.onClearObservable = new Si.b, this.onResizeObservable = new Si.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Ri.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Ui = this.aui())) return;
        const gi = this.aui().FX();
        this._gammaSpace = Ti, this._coordinatesMode = ti.e.PROJECTION_MODE, this.name = ii, this.isRenderTarget = !0, this._initialSizeParameter = ui, this._dontDisposeObjectRenderer = !!Wi, this._processSizeParameter(ui), this._objectRenderer = Wi ?? new ni(ii, Ui, {
          numPasses: Ii ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: li,
          enableClusteredLights: qi
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ii = this._scene;
          if (!this._disableEngineStages)
            for (const ui of ii._beforeRenderTargetClearStage) ui.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(gi) : this.skipInitialClear || gi.clear(this.clearColor ?? ii.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ii.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ui of ii._beforeRenderTargetDrawStage) ui.action(this, this._currentFaceIndex, this._currentLayer);
          gi._debugPushGroup && gi._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (gi._debugPopGroup && gi._debugPopGroup(), !this._disableEngineStages)
            for (const ui of this._scene._afterRenderTargetDrawStage) ui.action(this, this._currentFaceIndex, this._currentLayer);
          const ii = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ui of this._scene._afterRenderTargetPostProcessStage) ui.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ii), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), gi) : Oi.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(gi) : this.skipInitialClear || gi.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = gi.onResizeObservable.add((() => {})), this._generateMipMaps = !!mi, this._doNotChangeAspectRatio = li, Zi || (this._renderTargetOptions = {
          generateMipMaps: mi,
          type: Gi,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Pi,
          generateStencilBuffer: Di,
          samples: zi,
          creationFlags: Yi,
          noColorAttachment: di,
          useSRGBBuffer: si,
          colorAttachment: ei,
          label: this.name
        }, this.samplingMode === ti.e.NEAREST_SAMPLINGMODE && (this.wrapU = ti.e.CLAMP_ADDRESSMODE, this.wrapV = ti.e.CLAMP_ADDRESSMODE), Qi || (Ii ? (this._renderTarget = Ui.FX().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = ti.e.INVCUBIC_MODE, this._textureMatrix = Ri.d.Identity()) : this._renderTarget = Ui.FX().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== zi && (this.samples = zi)))
      }
      createDepthStencilTexture() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Wi = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ii, ui, Ui, ei, Ri, Wi)
      }
      _processSizeParameter(ii) {
        if (ii.ratio) {
          this._sizeRatio = ii.ratio;
          const ui = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ui.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ui.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ii
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ii) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ii))
      }
      addPostProcess(ii) {
        if (!this._postProcessManager) {
          const ii = this.aui();
          if (!ii) return;
          this._postProcessManager = new Ti.c(ii), this._postProcesses = new Array
        }
        this._postProcesses.push(ii), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ii)
            for (const ii of this._postProcesses) ii.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ii) {
        if (!this._postProcesses) return;
        const ui = this._postProcesses.indexOf(ii); - 1 !== ui && (this._postProcesses.splice(ui, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ii) {
        this._objectRenderer.refreshRate = ii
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
        const ii = this._size.layers;
        if (ii) return ii;
        const ui = this._size.depth;
        return ui || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ii) {
        const ui = Math.max(1, this.getRenderSize() * ii);
        this.resize(ui)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ii) {
        const ui = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Ui = this.aui();
        Ui && (this._processSizeParameter(ii), this._renderTarget = ui ? Ui.FX().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Ui.FX().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ii, ui)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Ui(55206))).then((ii => this._dumpTools = ii))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ii = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ii
      }
      _render() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = this.aui();
        if (!Ui) return;
        void 0 !== this.useCameraPostProcesses && (ii = this.useCameraPostProcesses);
        const ei = Ui.FX();
        if (ei._debugPushGroup && ei._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Ri = 0; Ri < 6; Ri++) this._renderToTarget(Ri, ii, ui), Ui.incrementRenderId(), Ui.resetCachedMaterial();
          else this._renderToTarget(0, ii, ui);
        else
          for (let Ri = 0; Ri < this.getRenderLayers(); Ri++) this._renderToTarget(0, ii, ui, Ri), Ui.incrementRenderId(), Ui.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ei._debugPopGroup && ei._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ii, ui) {
        const Ui = ii * ui,
          Ri = (0, ei.o)(Ui + 16384 / (128 + Ui));
        return Math.min((0, ei.d)(ii), Ri)
      }
      _bindFrameBuffer() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ui = this.aui();
        if (!Ui) return;
        const ei = Ui.FX();
        this._renderTarget && ei.bindFramebuffer(this._renderTarget, this.isCube ? ii : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ui)
      }
      _unbindFrameBuffer(ii, ui) {
        this._renderTarget && ii.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ui)
        }))
      }
      _prepareFrame(ii, ui, Ui, ei) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ui, Ui) : ei && ii.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ui, Ui)
      }
      _renderToTarget(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Ri = this.aui();
        if (!Ri) return;
        const Wi = Ri.FX();
        this._currentFaceIndex = ii, this._currentLayer = ei, this._currentUseCameraPostProcess = ui, this._currentDumpForDebug = Ui, this._prepareFrame(Ri, ii, ei, ui), this._objectRenderer.render(ii + ei, !0), this._unbindFrameBuffer(Wi, ii), this._texture && this.isCube && 5 === ii && Wi.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ii, ui, Ui, ei)
      }
      setRenderingAutoClearDepthStencil(ii, ui) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ii, ui)
      }
      clone() {
        const ii = this.getSize(),
          ui = new Hi(this.name, ii, this.aui(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ui.hasAlpha = this.hasAlpha, ui.level = this.level, ui.coordinatesMode = this.coordinatesMode, this.renderList && (ui.renderList = this.renderList.slice(0)), ui
      }
      serialize() {
        if (!this.name) return null;
        const ii = super.serialize();
        if (ii.renderTargetSize = this.getRenderSize(), ii.renderList = [], this.renderList)
          for (let ui = 0; ui < this.renderList.length; ui++) ii.renderList.push(this.renderList[ui].id);
        return ii
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.aui().FX().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ii = this.aui();
        if (!ii) return;
        let ui = ii.customRenderTargets.indexOf(this);
        ui >= 0 && ii.customRenderTargets.splice(ui, 1);
        for (const Ui of ii.cameras) ui = Ui.customRenderTargets.indexOf(this), ui >= 0 && Ui.customRenderTargets.splice(ui, 1);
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
    Hi.REFRESHRATE_RENDER_ONCE = ni.REFRESHRATE_RENDER_ONCE, Hi.REFRESHRATE_RENDER_ONEVERYFRAME = ni.REFRESHRATE_RENDER_ONEVERYFRAME, Hi.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ni.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Hi.prototype, "noPrePassRenderer") || Object.defineProperty(Hi.prototype, "noPrePassRenderer", (0, Vi.f)("RenderTargetTexture", "noPrePassRenderer"));
    var Ei = Ui(43266);
    class fi extends zi.f {
      _gatherImports(ii, ui) {
        ii ? (this._webGPUReady = !0, ui.push(Promise.all([Ui.e(402).then((() => Ui(66321)))]))) : ui.push(Promise.all([Ui.e(403).then((() => Ui(66327)))])), super._gatherImports(ii, ui)
      }
      constructor(ii) {
        let ui = arguments.length > 2 ? arguments[2] : void 0;
        const Ui = {
          name: ii,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Ei.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: fi.FragmentUrl,
          ...ui
        };
        Ui.engine || (Ui.engine = Ei.d.LastCreatedEngine), super(Ui)
      }
    }
    fi.FragmentUrl = "pass";
    class Ni extends zi.f {
      _gatherImports(ii, ui) {
        ii ? (this._webGPUReady = !0, ui.push(Promise.all([Ui.e(404).then((() => Ui(66336)))]))) : ui.push(Promise.all([Ui.e(405).then((() => Ui(66342)))])), super._gatherImports(ii, ui)
      }
      constructor(ii) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ii,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Ei.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ni.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ii) {
        if (!(ii < 0 || ii > 5)) switch (this._face = ii, this._face) {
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
    Ni.FragmentUrl = "passCube";
    (() => {
      var ii;
      let ui, Ui = Yi,
        ei = [];
      ii = class extends Ui {
        get face() {
          return this._effectWrapper.face
        }
        set face(ii) {
          this._effectWrapper.face = ii
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ii, ui) {
          let Ui = arguments.length > 4 ? arguments[4] : void 0;
          const Ri = {
            size: "number" === typeof ui ? ui : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Ui,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ui
          };
          super(ii, fi.FragmentUrl, {
            effectWrapper: "number" !== typeof ui && ui.effectWrapper ? void 0 : new Ni(ii, Ui, Ri),
            ...Ri
          }), (0, Ii.h)(this, ei)
        }
        static _Parse(ui, Ui, ei, Ri) {
          return Zi.c.Parse((() => new ii(ui.name, ui.options, Ui, ui.renderTargetSamplingMode, ui._engine, ui.reusable)), ui, ei, Ri)
        }
      }, (() => {
        const Ri = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ui[Symbol.metadata] ?? null) : void 0;
        ui = [(0, Di.z)()], (0, Ii.g)(ii, null, ui, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ii => "face" in ii,
            get: ii => ii.face
          },
          metadata: Ri
        }, null, ei), Ri && Object.defineProperty(ii, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ri
        })
      })()
    })();
    var yi = Ui(43527);
    yi.f, yi.d;
    Ui(55206);
    var Ki = Ui(43521);
    const ci = "image/png",
      oi = [134, 22, 135, 150, 246, 214, 150, 54];

    function Fi(ii) {
      const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
      let Ui = 0;
      for (let mi = 0; mi < oi.length; mi++)
        if (ui.getUint8(Ui++) !== oi[mi]) return Oi.d.Error("Not a babylon environment map"), null;
      let ei, Ri = "";
      for (; ei = ui.getUint8(Ui++);) Ri += String.fromCharCode(ei);
      let Wi = JSON.parse(Ri);
      return Wi = xi(Wi), Wi.binaryDataPosition = Ui, Wi.specular && (Wi.specular.lodGenerationScale = Wi.specular.lodGenerationScale || .8), Wi
    }

    function xi(ii) {
      if (ii.version > 2) throw new Error(`Unsupported babylon environment map version "${ii.version}". Latest supported version is "2".`);
      return 2 === ii.version ? ii : ii = {
        ...ii,
        version: 2,
        imageType: ci
      }
    }

    function ai(ii, ui) {
      const Ui = (ui = xi(ui)).specular;
      let ei = Math.log2(ui.width);
      if (ei = Math.round(ei) + 1, Ui.mipmaps.length !== 6 * ei) throw new Error(`Unsupported specular mipmaps number "${Ui.mipmaps.length}"`);
      const Ri = new Array(ei);
      for (let Wi = 0; Wi < ei; Wi++) {
        Ri[Wi] = new Array(6);
        for (let ei = 0; ei < 6; ei++) {
          const mi = Ui.mipmaps[6 * Wi + ei];
          Ri[Wi][ei] = new Uint8Array(ii.buffer, ii.byteOffset + ui.binaryDataPosition + mi.position, mi.length)
        }
      }
      return Ri
    }

    function Ai(ii, ui) {
      ui = xi(ui);
      const Ui = new Array(6),
        ei = ui.irradiance?.irradianceTexture;
      if (ei) {
        if (6 !== ei.faces.length) throw new Error(`Incorrect irradiance texture faces number "${ei.faces.length}"`);
        for (let Ri = 0; Ri < 6; Ri++) {
          const Wi = ei.faces[Ri];
          Ui[Ri] = new Uint8Array(ii.buffer, ii.byteOffset + ui.binaryDataPosition + Wi.position, Wi.length)
        }
      }
      return Ui
    }

    function Mi(ii, ui, Ui) {
      const ei = (Ui = xi(Ui)).specular;
      if (!ei) return Promise.resolve([]);
      ii._lodGenerationScale = ei.lodGenerationScale;
      const Wi = [],
        mi = ai(ui, Ui);
      Wi.push(Ji(ii, mi, Ui.imageType));
      const li = Ui.irradiance?.irradianceTexture;
      if (li) {
        const ei = Ai(ui, Ui);
        let mi = null;
        Ui.irradiance?.irradianceTexture?.dominantDirection && (mi = Ri.p.FromArray(Ui.irradiance.irradianceTexture.dominantDirection)), Wi.push(wi(ii, ei, li.size, Ui.imageType, mi))
      }
      return Promise.all(Wi)
    }
    async function bi(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
      return await new Promise(((Si, Pi) => {
        if (Ui) {
          const Ui = ui.createTexture(null, !0, !0, null, 1, null, (ii => {
            Pi(ii)
          }), ii);
          ei?.onEffectCreatedObservable.addOnce((li => {
            li.executeWhenCompiled((() => {
              ei.externalTextureSamplerBinding = !0, ei.onApply = ei => {
                ei._bindTexture("textureSampler", Ui), ei.setFloat2("scale", 1, ui._features.needsInvertingBitmap && ii instanceof ImageBitmap ? -1 : 1)
              }, ui.scenes.length && (ui.scenes[0].postProcessManager.directRender([ei], Ii, !0, Wi, mi), ui.restoreDefaultFramebuffer(), Ui.dispose(), URL.revokeObjectURL(Ri), Si())
            }))
          }))
        } else {
          if (ui._uploadImageToTexture(vi, ii, Wi, mi), li) {
            const Ui = Gi[mi];
            Ui && ui._uploadImageToTexture(Ui._texture, ii, Wi, 0)
          }
          Si()
        }
      }))
    }
    async function Ji(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ci;
      const ei = ii.FX();
      ii.format = 5, ii.type = 0, ii.generateMipMaps = !0, ii._cachedAnisotropicFilteringLevel = null, ei.updateTextureSamplingMode(3, ii), await Bi(ii, ui, !0, Ui), ii.isReady = !0
    }
    async function wi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ci,
        Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Wi = ii.FX(),
        mi = new li.d(Wi, 5),
        Ii = new Gi.c(Wi, mi);
      ii._irradianceTexture = Ii, Ii._dominantDirection = Ri, mi.isCube = !0, mi.format = 5, mi.type = 0, mi.generateMipMaps = !0, mi._cachedAnisotropicFilteringLevel = null, mi.generateMipMaps = !0, mi.width = Ui, mi.height = Ui, Wi.updateTextureSamplingMode(3, mi), await Bi(mi, [ui], !1, ei), Wi.generateMipMapsForCubemap(mi), mi.isReady = !0
    }
    async function Bi(ii, ui, Ri) {
      let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ci;
      if (!(0, ei.i)(ii.width)) throw new Error("Texture size must be a power of two");
      const Ii = (0, Wi.e)(ii.width) + 1,
        vi = ii.FX();
      let Si = !1,
        Pi = !1,
        Di = null,
        Zi = null,
        Xi = null;
      const Qi = vi.getCaps();
      Qi.textureLOD ? vi._features.supportRenderAndCopyToLodForFloatTextures ? Qi.textureHalfFloatRender && Qi.textureHalfFloatLinearFiltering ? (Si = !0, ii.type = 2) : Qi.textureFloatRender && Qi.textureFloatLinearFiltering && (Si = !0, ii.type = 1) : Si = !1 : (Si = !1, Pi = Ri);
      let zi = 0;
      if (Si) vi.isWebGPU ? (zi = 1, await Ui.e(387).then((() => Ui(66255)))) : await Ui.e(381).then((() => Ui(66260))), Di = new Yi("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, vi, !1, void 0, ii.type, void 0, null, !1, void 0, zi), ii._isRGBD = !1, ii.invertY = !1, Zi = vi.createRenderTargetCubeTexture(ii.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ii.type,
        format: 5
      });
      else if (ii._isRGBD = !0, ii.invertY = !0, Pi) {
        const ui = 3;
        Xi = {};
        const Ui = ii._lodGenerationScale,
          ei = ii._lodGenerationOffset;
        for (let Ri = 0; Ri < ui; Ri++) {
          const Wi = (Ii - 1) * Ui + ei,
            mi = ei + (Wi - ei) * (1 - Ri / (ui - 1)),
            Si = Math.round(Math.min(Math.max(mi, 0), Wi)),
            Pi = new li.d(vi, 2);
          Pi.isCube = !0, Pi.invertY = !0, Pi.generateMipMaps = !1, vi.updateTextureSamplingMode(2, Pi);
          const Di = new Gi.c(null);
          switch (Di._isCube = !0, Di._texture = Pi, Xi[Si] = Di, Ri) {
            case 0:
              ii._lodTextureLow = Di;
              break;
            case 1:
              ii._lodTextureMid = Di;
              break;
            case 2:
              ii._lodTextureHigh = Di
          }
        }
      }
      const di = [];
      for (let Ui = 0; Ui < ui.length; Ui++)
        for (let ei = 0; ei < 6; ei++) {
          const Ri = ui[Ui][ei],
            Wi = (0, Ki.k)(Ri),
            li = new Blob([Wi], {
              type: mi
            }),
            Gi = URL.createObjectURL(li);
          let Ii;
          if (vi._features.forceBitmapOverHTMLImageElement) Ii = vi.createImageBitmap(li, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ui => await bi(ui, vi, Si, Di, Gi, ei, Ui, Pi, Xi, Zi, ii)));
          else {
            const ui = new Image;
            ui.src = Gi, Ii = new Promise(((Ri, Wi) => {
              ui.onload = () => {
                bi(ui, vi, Si, Di, Gi, ei, Ui, Pi, Xi, Zi, ii).then((() => Ri())).catch((ii => {
                  Wi(ii)
                }))
              }, ui.onerror = ii => {
                Wi(ii)
              }
            }))
          }
          di.push(Ii)
        }
      if (await Promise.all(di), ui.length < Ii) {
        let Ui;
        const ei = Math.pow(2, Ii - 1 - ui.length),
          Ri = ei * ei * 4;
        switch (ii.type) {
          case 0:
            Ui = new Uint8Array(Ri);
            break;
          case 2:
            Ui = new Uint16Array(Ri);
            break;
          case 1:
            Ui = new Float32Array(Ri)
        }
        for (let Wi = ui.length; Wi < Ii; Wi++)
          for (let ui = 0; ui < 6; ui++) vi._uploadArrayBufferViewToTexture(Zi?.texture || ii, Ui, ui, Wi)
      }
      if (Zi) {
        const ui = ii._irradianceTexture;
        ii._irradianceTexture = null, vi._releaseTexture(ii), Zi._swapAndDie(ii), ii._irradianceTexture = ui
      }
      Di && Di.dispose(), Pi && (ii._lodTextureHigh && ii._lodTextureHigh._texture && (ii._lodTextureHigh._texture.isReady = !0), ii._lodTextureMid && ii._lodTextureMid._texture && (ii._lodTextureMid._texture.isReady = !0), ii._lodTextureLow && ii._lodTextureLow._texture && (ii._lodTextureLow._texture.isReady = !0))
    }

    function Li(ii, ui) {
      const Ui = (ui = xi(ui)).irradiance;
      if (!Ui) return;
      const ei = new mi.g;
      Ri.p.FromArrayToRef(Ui.x, 0, ei.x), Ri.p.FromArrayToRef(Ui.y, 0, ei.y), Ri.p.FromArrayToRef(Ui.z, 0, ei.z), Ri.p.FromArrayToRef(Ui.xx, 0, ei.xx), Ri.p.FromArrayToRef(Ui.yy, 0, ei.yy), Ri.p.FromArrayToRef(Ui.zz, 0, ei.zz), Ri.p.FromArrayToRef(Ui.yz, 0, ei.yz), Ri.p.FromArrayToRef(Ui.zx, 0, ei.zx), Ri.p.FromArrayToRef(Ui.xy, 0, ei.xy), ii._sphericalPolynomial = ei
    }
    var Ci = Ui(55166);
    let iu = !1;
    class uu {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ii, ui, Ui, ei, Ri) {
        if (Array.isArray(ii)) return;
        const Wi = Fi(ii);
        if (Wi) {
          ui.width = Wi.width, ui.height = Wi.width;
          try {
            iu || (iu = !0, Gi.c.prototype._sphericalPolynomialTargetSize = 0, Gi.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Gi.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ci.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ii => {
                    this._texture._sphericalPolynomial = ii, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ii) {
                this._texture && (this._texture._sphericalPolynomial = ii)
              },
              enumerable: !0,
              configurable: !0
            })), Li(ui, Wi), Mi(ui, ii, Wi).then((() => {
              ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), ei && ei()
            }), (ii => {
              Ri?.("Can not upload environment levels", ii)
            }))
          } catch (mi) {
            Ri?.("Can not upload environment file", mi)
          }
        } else Ri && Ri("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55202: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      f: () => vi
    });
    var ei = Ui(43592),
      Ri = Ui(43675),
      Wi = Ui(43262),
      mi = Ui(43282),
      li = Ui(43707);
    const Gi = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Ii {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gi;
        this._fullscreenViewport = new Ri.d(0, 0, 1, 1);
        const Ui = ui.positions ?? Gi.positions,
          Wi = ui.indices ?? Gi.indices;
        this.engine = ii, this._vertexBuffers = {
          [ei.g.PositionKind]: new ei.g(ii, Ui, ei.g.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ii.createIndexBuffer(Wi), this._indexBufferLength = Wi.length, this._onContextRestoredObserver = ii.onContextRestoredObservable.add((() => {
          this._indexBuffer = ii.createIndexBuffer(Wi);
          for (const ii in this._vertexBuffers) {
            this._vertexBuffers[ii]._rebuild()
          }
        }))
      }
      setViewport() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ii)
      }
      bindBuffers(ii) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ii)
      }
      applyEffectWrapper(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ui, this.engine.stencilState.stencilTest = Ui, this.engine.enableEffect(ii.drawWrapper), this.bindBuffers(ii.effect), ii.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ii) {
        return void 0 !== ii.renderTarget
      }
      render(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ii.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Ui = null === ui ? null : this._isRenderTargetTexture(ui) ? ui.renderTarget : ui;
        Ui && this.engine.bindFramebuffer(Ui), this.applyEffectWrapper(ii), this.draw(), Ui && this.engine.unBindFramebuffer(Ui), this.restoreStates()
      }
      dispose() {
        const ii = this._vertexBuffers[ei.g.PositionKind];
        ii && (ii.dispose(), delete this._vertexBuffers[ei.g.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class vi {
      static RegisterShaderCodeProcessing(ii, ui) {
        ui ? vi._CustomShaderCodeProcessing[ii ?? ""] = ui : delete vi._CustomShaderCodeProcessing[ii ?? ""]
      }
      static _GetShaderCodeProcessing(ii) {
        return vi._CustomShaderCodeProcessing[ii] ?? vi._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ii) {
        this.options.name = ii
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
      set effect(ii) {
        this._drawWrapper.effect = ii
      }
      constructor(ii) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Wi.b(void 0, !0), this.onApplyObservable = new Wi.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ii,
          name: ii.name || "effectWrapper",
          engine: ii.engine,
          uniforms: ii.uniforms || ii.uniformNames || [],
          uniformNames: void 0,
          samplers: ii.samplers || ii.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ii.attributeNames || ["position"],
          uniformBuffers: ii.uniformBuffers || [],
          defines: ii.defines || "",
          useShaderStore: ii.useShaderStore || !1,
          vertexUrl: ii.vertexUrl || ii.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ii.fragmentShader || "pass",
          indexParameters: ii.indexParameters,
          blockCompilation: ii.blockCompilation || !1,
          shaderLanguage: ii.shaderLanguage || 0,
          onCompiled: ii.onCompiled || void 0,
          extraInitializations: ii.extraInitializations || void 0,
          extraInitializationsAsync: ii.extraInitializationsAsync || void 0,
          useAsPostProcess: ii.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ii.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ii.vertexUrl || ii.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new li.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ui = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ui, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ei = arguments.length > 2 ? arguments[2] : void 0,
          Ri = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Ri && this._importPromises.push(...Ri);
        const Wi = this.options.engine.isWebGPU && !vi.ForceGLSL;
        this._gatherImports(Wi, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Wi && this._webGPUReady ? Ui.e(394).then((() => Ui(66264))) : Ui.e(395).then((() => Ui(66269)))), void 0 !== ei && ei(Wi, this._importPromises), Wi && this._webGPUReady && (this.options.shaderLanguage = 1), ii || this.updateEffect(ui)
      }
      updateEffect() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ei = arguments.length > 3 ? arguments[3] : void 0,
          Ri = arguments.length > 4 ? arguments[4] : void 0,
          Wi = arguments.length > 5 ? arguments[5] : void 0,
          li = arguments.length > 6 ? arguments[6] : void 0,
          Gi = arguments.length > 7 ? arguments[7] : void 0;
        const Ii = vi._GetShaderCodeProcessing(this.name);
        if (Ii?.defineCustomBindings) {
          const ei = ui?.slice() ?? [];
          ei.push(...this.options.uniforms);
          const Ri = Ui?.slice() ?? [];
          Ri.push(...this.options.samplers), ii = Ii.defineCustomBindings(this.name, ii, ei, Ri), ui = ei, Ui = Ri
        }
        this.options.defines = ii || "";
        const Si = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Pi;
        Pi = this.options.extraInitializationsAsync ? async () => {
          await (Si?.()), await this.options.extraInitializationsAsync()
        }: Si, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: li ?? this._shaderPath.vertex,
          fragment: Gi ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ui || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Ui || this.options.samplers,
          defines: null !== ii ? ii : "",
          fallbacks: null,
          onCompiled: Ri ?? this.options.onCompiled,
          onError: Wi ?? null,
          indexParameters: ei || this.options.indexParameters,
          processCodeAfterIncludes: Ii?.processCodeAfterIncludes ? (ii, ui) => Ii.processCodeAfterIncludes(this.name, ii, ui) : null,
          processFinalCode: Ii?.processFinalCode ? (ii, ui) => Ii.processFinalCode(this.name, ii, ui) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Pi
        }, this.options.engine) : this._drawWrapper.effect = new mi.d(this._shaderPath, this.options.attributeNames, ui || this.options.uniforms, Ui || this.options.samplerNames, this.options.engine, ii, void 0, Ri || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Pi), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ii && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), vi._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.FX().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    vi.ForceGLSL = !1, vi._CustomShaderCodeProcessing = {}
  },
  55166: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii
    });
    var ei = Ui(43414),
      Ri = Ui(43429),
      Wi = Ui(43405),
      mi = Ui(43423),
      li = Ui(43489);
    class Gi {
      constructor(ii, ui, Ui, ei) {
        this.name = ii, this.worldAxisForNormal = ui, this.worldAxisForFileX = Ui, this.worldAxisForFileY = ei
      }
    }
    class Ii {
      static _NearestPow2Floor(ii) {
        return ii <= 1 ? 1 : 1 << Math.floor(Math.log2(ii))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ii) {
        if (!ii.isCube) return null;
        ii.aui()?.FX().flushFramebuffer();
        const ui = ii.getSize().width,
          Ui = ii._sphericalPolynomialTargetSize,
          ei = Ui > 0 ? this._NearestPow2Floor(Ui) : 0,
          Ri = !ii.noMipmap && !0 === ii._texture?.generateMipMaps,
          Wi = ei > 0 && ei < ui && Ri,
          mi = Wi ? Math.max(0, Math.round(Math.log2(ui / ei))) : 0,
          li = Wi ? Math.max(1, Math.floor(ui / Math.pow(2, mi))) : ui,
          Gi = ii.readPixels(0, mi, void 0, !1),
          Ii = ii.readPixels(1, mi, void 0, !1);
        let vi, Si;
        ii.isRenderTarget ? (vi = ii.readPixels(3, mi, void 0, !1), Si = ii.readPixels(2, mi, void 0, !1)) : (vi = ii.readPixels(2, mi, void 0, !1), Si = ii.readPixels(3, mi, void 0, !1));
        const Pi = ii.readPixels(4, mi, void 0, !1),
          Di = ii.readPixels(5, mi, void 0, !1),
          Zi = ii.gammaSpace,
          Xi = ei > 0 && ei < ui && !Wi;
        return new Promise((ii => {
          Promise.all([Ii, Gi, vi, Si, Pi, Di]).then((Ui => {
            let [Ri, Wi, mi, Gi, Ii, vi] = Ui, Si = li;
            if (Xi) {
              const ii = 4;
              Ri = this._DownsampleFace(Ri, ui, ei, ii), Wi = this._DownsampleFace(Wi, ui, ei, ii), mi = this._DownsampleFace(mi, ui, ei, ii), Gi = this._DownsampleFace(Gi, ui, ei, ii), Ii = this._DownsampleFace(Ii, ui, ei, ii), vi = this._DownsampleFace(vi, ui, ei, ii), Si = ei
            }
            const Pi = {
              size: Si,
              right: Wi,
              left: Ri,
              up: mi,
              down: Gi,
              front: Ii,
              back: vi,
              format: 5,
              type: Ri instanceof Float32Array ? 1 : 0,
              gammaSpace: Zi
            };
            ii(this.ConvertCubeMapToSphericalPolynomial(Pi))
          }))
        }))
      }
      static _AreaElement(ii, ui) {
        return Math.atan2(ii * ui, Math.sqrt(ii * ii + ui * ui + 1))
      }
      static _DownsampleFace(ii, ui, Ui, ei) {
        const Ri = ii instanceof Float32Array ? ii : Float32Array.from(ii),
          Wi = Ui * Ui * ei,
          mi = new Float32Array(Wi),
          li = ui / Ui,
          Gi = 1 / (li * li);
        for (let vi = 0; vi < Ui; vi++) {
          const ii = Math.floor(vi * li),
            Wi = Math.floor((vi + 1) * li);
          for (let Ii = 0; Ii < Ui; Ii++) {
            const Si = Math.floor(Ii * li),
              Pi = Math.floor((Ii + 1) * li),
              Di = (vi * Ui + Ii) * ei;
            for (let Ui = 0; Ui < ei; Ui++) {
              let li = 0;
              for (let mi = ii; mi < Wi; mi++)
                for (let ii = Si; ii < Pi; ii++) li += Ri[(mi * ui + ii) * ei + Ui];
              mi[Di + Ui] = li * Gi
            }
          }
        }
        if (ii instanceof Float32Array) return mi;
        const Ii = new(0, ii.constructor)(Wi);
        for (let vi = 0; vi < Wi; vi++) Ii[vi] = mi[vi] + .5 | 0;
        return Ii
      }
      static ConvertCubeMapToSphericalPolynomial(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ui = ui > 0 ? this._NearestPow2Floor(ui) : 0;
        if (Ui > 0 && ii.size > Ui) {
          const ui = 5 === ii.format ? 4 : 3,
            ei = ["right", "left", "up", "down", "front", "back"],
            Ri = {};
          for (const Wi of ei) Ri[Wi] = this._DownsampleFace(ii[Wi], ii.size, Ui, ui);
          ii = {
            ...ii,
            ...Ri,
            size: Ui
          }
        }
        const ei = new Wi.e;
        let Gi = 0;
        const Ii = 2 / ii.size,
          vi = Ii,
          Si = .5 * Ii,
          Pi = Si - 1;
        for (let Wi = 0; Wi < 6; Wi++) {
          const ui = this._FileFaces[Wi],
            Ui = ii[ui.name];
          let Di = Pi;
          const Zi = 5 === ii.format ? 4 : 3;
          for (let Wi = 0; Wi < ii.size; Wi++) {
            let Xi = Pi;
            for (let vi = 0; vi < ii.size; vi++) {
              const Pi = ui.worldAxisForFileX.scale(Xi).add(ui.worldAxisForFileY.scale(Di)).add(ui.worldAxisForNormal);
              Pi.normalize();
              const Qi = this._AreaElement(Xi - Si, Di - Si) - this._AreaElement(Xi - Si, Di + Si) - this._AreaElement(Xi + Si, Di - Si) + this._AreaElement(Xi + Si, Di + Si);
              let zi = Ui[Wi * ii.size * Zi + vi * Zi + 0],
                Yi = Ui[Wi * ii.size * Zi + vi * Zi + 1],
                di = Ui[Wi * ii.size * Zi + vi * Zi + 2];
              isNaN(zi) && (zi = 0), isNaN(Yi) && (Yi = 0), isNaN(di) && (di = 0), 0 === ii.type && (zi /= 255, Yi /= 255, di /= 255), ii.gammaSpace && (zi = Math.pow((0, Ri.d)(zi), mi.i), Yi = Math.pow((0, Ri.d)(Yi), mi.i), di = Math.pow((0, Ri.d)(di), mi.i));
              const si = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ii = Math.max(zi, Yi, di);
                if (ii > si) {
                  const ui = si / ii;
                  zi *= ui, Yi *= ui, di *= ui
                }
              } else zi = (0, Ri.d)(zi, 0, si), Yi = (0, Ri.d)(Yi, 0, si), di = (0, Ri.d)(di, 0, si);
              const Oi = new li.b(zi, Yi, di);
              ei.addLight(Pi, Oi, Qi), Gi += Qi, Xi += Ii
            }
            Di += vi
          }
        }
        const Di = 6 * (4 * Math.PI) / 6 / Gi;
        return ei.scaleInPlace(Di), ei.convertIncidentRadianceToIrradiance(), ei.convertIrradianceToLambertianRadiance(), Wi.g.FromHarmonics(ei)
      }
    }
    Ii._FileFaces = [new Gi("right", new ei.p(1, 0, 0), new ei.p(0, 0, -1), new ei.p(0, -1, 0)), new Gi("left", new ei.p(-1, 0, 0), new ei.p(0, 0, 1), new ei.p(0, -1, 0)), new Gi("up", new ei.p(0, 1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, 1)), new Gi("down", new ei.p(0, -1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, -1)), new Gi("front", new ei.p(0, 0, 1), new ei.p(1, 0, 0), new ei.p(0, -1, 0)), new Gi("back", new ei.p(0, 0, -1), new ei.p(-1, 0, 0), new ei.p(0, -1, 0))], Ii.MAX_HDRI_VALUE = 4096, Ii.PRESERVE_CLAMPED_COLORS = !1
  },
  55206: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      Dispose: () => Yi,
      DumpData: () => zi,
      DumpDataAsync: () => Qi,
      DumpFramebuffer: () => Xi,
      DumpTools: () => di,
      EncodeImageAsync: () => Zi,
      RegisterDumpTools: () => Oi
    });
    var ei = Ui(43458),
      Ri = Ui(55202),
      Wi = Ui(43552),
      mi = Ui(43429),
      li = Ui(43266),
      Gi = Ui(43288),
      Ii = Ui(43514),
      vi = Ui(43462);
    let Si = null;
    async function Pi() {
      return Si || (Si = async function() {
        const ii = li.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ii instanceof OffscreenCanvas && Gi.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ui
        } = await Promise.resolve().then((() => Ui(43275)));
        if (!ui.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const ei = new ui(ii, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        li.d.Instances.pop(), li.d.OnEnginesDisposedObservable.add((ii => {
          ei && ii !== ei && !ei.Jui && 0 === li.d.Instances.length && Yi()
        })), ei.getCaps().parallelShaderCompile = void 0;
        const Wi = new Ri.b(ei),
          {
            passPixelShader: mi
          } = await Ui.e(403).then((() => Ui(66327))),
          Ii = new Ri.f({
            engine: ei,
            name: mi.name,
            fragmentShader: mi.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ii,
          dumpEngine: {
            engine: ei,
            renderer: Wi,
            wrapper: Ii
          }
        }
      }()), await Si
    }
    let Di = (() => {
      var ii;
      let ui, Ui = [];
      return ii = class {
        static async EncodeImageAsync(ii, ui, Ui, ei, Ri, mi) {
          const li = await Pi(),
            Gi = li.dumpEngine;
          Gi.engine.setSize(ui, Ui, !0);
          const Ii = Gi.engine.createRawTexture(ii, ui, Ui, 5, !1, !Ri, 1);
          return Gi.renderer.setViewport(), Gi.renderer.applyEffectWrapper(Gi.wrapper), Gi.wrapper.effect._bindTexture("textureSampler", Ii), Gi.renderer.draw(), Ii.dispose(), await new Promise(((ii, ui) => {
            Wi.f.ToBlob(li.canvas, (Ui => {
              Ui ? ii(Ui) : ui(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), ei, mi)
          }))
        }
      }, (() => {
        const Ri = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ui = [vi.g], (0, ei.g)(ii, null, ui, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ii => "EncodeImageAsync" in ii,
            get: ii => ii.EncodeImageAsync
          },
          metadata: Ri
        }, null, Ui), Ri && Object.defineProperty(ii, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ri
        }), (0, ei.h)(ii, Ui)
      })(), ii
    })();
    const Zi = Di.EncodeImageAsync;
    async function Xi(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Wi = arguments.length > 5 ? arguments[5] : void 0,
        mi = arguments.length > 6 ? arguments[6] : void 0;
      const li = await Ui.readPixels(0, 0, ii, ui);
      zi(ii, ui, new Uint8Array(li.buffer), ei, Ri, Wi, !0, void 0, mi)
    }
    async function Qi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Ri = arguments.length > 4 ? arguments[4] : void 0,
        li = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        vi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Si = arguments.length > 7 ? arguments[7] : void 0;
      if (Ui instanceof Float32Array) {
        const ii = new Uint8Array(Ui.length);
        let ui = Ui.length;
        for (; ui--;) {
          const ei = Ui[ui];
          ii[ui] = Math.round(255 * (0, mi.d)(ei))
        }
        Ui = ii
      }
      const Pi = await Di.EncodeImageAsync(Ui, ii, ui, ei, li, Si);
      void 0 !== Ri && Wi.f.DownloadBlob(Pi, Ri), Pi.type !== ei && Gi.d.Warn(`DumpData: The requested mimeType '${ei}' is not supported. The result has mimeType '${Pi.type}' instead.`);
      const Zi = await Pi.arrayBuffer();
      return vi ? Zi : `data:${ei};base64,${(0,Ii.g)(Zi)}`
    }

    function zi(ii, ui, Ui, ei) {
      let Ri = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Ri || ei || (Ri = ""), Qi(ii, ui, Ui, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Ri, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ii => {
        ei && ei(ii)
      }))
    }

    function Yi() {
      Si && (Si?.then((ii => {
        ii.canvas instanceof HTMLCanvasElement && ii.canvas.remove(), ii.dumpEngine && (ii.dumpEngine.engine.dispose(), ii.dumpEngine.renderer.dispose(), ii.dumpEngine.wrapper.dispose())
      })), Si = null)
    }
    const di = {
      DumpData: zi,
      DumpDataAsync: Qi,
      DumpFramebuffer: Xi,
      Dispose: Yi
    };
    let si = !1;

    function Oi() {
      if (si) return;
      si = !0;
      Wi.f.DumpData = zi, Wi.f.DumpDataAsync = Qi, Wi.f.DumpFramebuffer = Xi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);