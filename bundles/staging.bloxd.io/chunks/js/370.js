export const id = 370;
export const ids = [370];
export const modules = {
  55041: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _ENVTextureLoader: () => dF
    });
    var EF = yF(43525),
      VF = yF(43564),
      UF = yF(43583),
      ZF = yF(43555),
      pF = yF(43403),
      uF = yF(43602),
      HF = (yF(43671), yF(43605)),
      NF = yF(43691),
      rF = yF(43408),
      AF = yF(43423),
      CF = yF(43611),
      JF = yF(43628),
      GF = yF(43595),
      eF = yF(43485),
      bF = yF(55047);
    let vF = (() => {
        var FF;
        let LF, UF, ZF, pF, uF, AF, eF, vF, QF, wF, aF, RF, qF, gF, fF, tF, XF = [],
          kF = [],
          PF = [],
          nF = [],
          IF = [],
          DF = [],
          WF = [],
          KF = [],
          cF = [],
          mF = [],
          hF = [],
          zF = [],
          BF = [],
          oF = [],
          sF = [],
          SF = [],
          lF = [],
          OF = [],
          jF = [],
          YF = [],
          xF = [],
          TF = [],
          iF = [],
          dF = [],
          FL = [],
          LL = [],
          yL = [],
          EL = [],
          VL = [];
        return FF = class {
          static get ForceGLSL() {
            return bF.f.ForceGLSL
          }
          static set ForceGLSL(FF) {
            bF.f.ForceGLSL = FF
          }
          static RegisterShaderCodeProcessing(FF, LF) {
            bF.f.RegisterShaderCodeProcessing(FF, LF)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(FF) {
            this._effectWrapper.name = FF
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(FF) {
            this._effectWrapper.alphaMode = FF
          }
          get samples() {
            return this._samples
          }
          set samples(FF) {
            this._samples = Math.min(FF, this._engine.getCaps().maxMSAASamples), this._textures.forEach((FF => {
              FF.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(FF) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), FF && (this._onActivateObserver = this.onActivateObservable.add(FF))
          }
          set onSizeChanged(FF) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(FF)
          }
          set onApply(FF) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(FF)
          }
          set onBeforeRender(FF) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF)
          }
          set onAfterRender(FF) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(FF) {
            this._forcedOutputTexture = FF
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.KyF
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.cyF(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(LF, yF, EF, UF, ZF, pF) {
            let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              AF = arguments.length > 7 ? arguments[7] : void 0,
              CF = arguments.length > 8 ? arguments[8] : void 0,
              JF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              GF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              eF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              vF = arguments.length > 12 ? arguments[12] : void 0,
              QF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              wF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              aF = arguments.length > 15 ? arguments[15] : void 0,
              RF = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, HF.m)(this, XF), null), this.uniqueId = (0, HF.m)(this, kF, void 0), this.width = ((0, HF.m)(this, PF), (0, HF.m)(this, nF, -1)), this.height = ((0, HF.m)(this, IF), (0, HF.m)(this, DF, -1)), this.nodeMaterialSource = ((0, HF.m)(this, WF), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, HF.m)(this, KF, void 0), this.clearColor = ((0, HF.m)(this, cF), (0, HF.m)(this, mF, void 0)), this.autoClear = ((0, HF.m)(this, hF), (0, HF.m)(this, zF, !0)), this.forceAutoClearInAlphaMode = ((0, HF.m)(this, BF), (0, HF.m)(this, oF, !1)), this.alphaConstants = ((0, HF.m)(this, sF), (0, HF.m)(this, SF, void 0)), this.animations = ((0, HF.m)(this, lF), []), this.enablePixelPerfectMode = (0, HF.m)(this, OF, !1), this.forceFullscreenViewport = ((0, HF.m)(this, jF), (0, HF.m)(this, YF, !0)), this.inspectableCustomProperties = (0, HF.m)(this, xF), this.scaleMode = (0, HF.m)(this, TF, 1), this.alwaysForcePOT = ((0, HF.m)(this, iF), (0, HF.m)(this, dF, !1)), this._samples = ((0, HF.m)(this, FL), (0, HF.m)(this, LL, 1)), this.adaptScaleToCurrentViewport = ((0, HF.m)(this, yL), (0, HF.m)(this, EL, !1)), this.doNotSerialize = ((0, HF.m)(this, VL), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new NF.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new VF.p(1, 1), this._texelSize = VF.p.Zero(), this.onActivateObservable = new rF.d, this.onSizeChangedObservable = new rF.d, this.onApplyObservable = new rF.d, this.onBeforeRenderObservable = new rF.d, this.onAfterRenderObservable = new rF.d, this.myF = new rF.d, MF();
            let qF, gF = 1,
              fF = null;
            if (EF && !Array.isArray(EF)) {
              const FF = EF;
              EF = FF.uniforms ?? null, UF = FF.samplers ?? null, gF = FF.size ?? 1, pF = FF.camera ?? null, uF = FF.samplingMode ?? 1, AF = FF.engine, CF = FF.reusable, JF = Array.isArray(FF.defines) ? FF.defines.join("\n") : FF.defines ?? null, GF = FF.textureType ?? 0, eF = FF.vertexUrl ?? "postprocess", vF = FF.indexParameters, QF = FF.blockCompilation ?? !1, wF = FF.textureFormat ?? 5, aF = FF.shaderLanguage ?? 0, fF = FF.uniformBuffers ?? null, RF = FF.extraInitializations, qF = FF.effectWrapper
            } else ZF && (gF = "number" === typeof ZF ? ZF : {
              width: ZF.width,
              height: ZF.height
            });
            if (this._useExistingThinPostProcess = !!qF, this._effectWrapper = qF ?? new bF.f({
                name: LF,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: yF,
                engine: AF || pF?.WyF().pG(),
                uniforms: EF,
                samplers: UF,
                uniformBuffers: fF,
                defines: JF,
                vertexUrl: eF,
                indexParameters: vF,
                blockCompilation: !0,
                shaderLanguage: aF,
                extraInitializations: void 0
              }), this.name = LF, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != pF ? (this.KyF = pF, this._scene = pF.WyF(), pF.attachPostProcess(this), this._engine = this._scene.pG(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : AF && (this._engine = AF, this._engine.postProcesses.push(this)), this._options = gF, this.renderTargetSamplingMode = uF || 1, this._reusable = CF || !1, this._textureType = GF, this._textureFormat = wF, this._shaderLanguage = aF || 0, this._samplers = UF || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = yF, this._vertexUrl = eF, this._parameters = EF || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = fF || [], this._indexParameters = vF, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const LF = [];
              this._gatherImports(this._engine.isWebGPU && !FF.ForceGLSL, LF), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(QF, JF, RF, LF)
            }
          }
          _gatherImports() {
            let FF = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? FF.push(Promise.all([yF.e(393).then((() => yF(66240)))])) : FF.push(Promise.all([yF.e(394).then((() => yF(66249)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          pG() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(FF) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = FF, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new NF.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              EF = arguments.length > 3 ? arguments[3] : void 0,
              VF = arguments.length > 4 ? arguments[4] : void 0,
              UF = arguments.length > 5 ? arguments[5] : void 0,
              ZF = arguments.length > 6 ? arguments[6] : void 0,
              pF = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(FF, LF, yF, EF, VF, UF, ZF, pF), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let VF = 0; VF < this._textureCache.length; VF++)
              if (this._textureCache[VF].texture.width === FF.width && this._textureCache[VF].texture.height === FF.height && this._textureCache[VF].postProcessChannel === yF && this._textureCache[VF].texture._generateDepthBuffer === LF.generateDepthBuffer && this._textureCache[VF].texture.samples === LF.samples) return this._textureCache[VF].texture;
            const EF = this._engine.createRenderTargetTexture(FF, LF);
            return this._textureCache.push({
              texture: EF,
              postProcessChannel: yF,
              lastUsedRenderId: -1
            }), EF
          }
          _flushTextureCache() {
            const FF = this._renderId;
            for (let LF = this._textureCache.length - 1; LF >= 0; LF--)
              if (FF - this._textureCache[LF].lastUsedRenderId > 100) {
                let FF = !1;
                for (let yF = 0; yF < this._textures.length; yF++)
                  if (this._textures.data[yF] === this._textureCache[LF].texture) {
                    FF = !0;
                    break
                  } FF || (this._textureCache[LF].texture.dispose(), this._textureCache.splice(LF, 1))
              }
          }
          resize(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = FF, this.height = LF;
            let UF = null;
            if (yF)
              for (let uF = 0; uF < yF._postProcesses.length; uF++)
                if (null !== yF._postProcesses[uF]) {
                  UF = yF._postProcesses[uF];
                  break
                } const ZF = {
                width: this.width,
                height: this.height
              },
              pF = {
                generateMipMaps: EF,
                generateDepthBuffer: VF || UF === this,
                generateStencilBuffer: (VF || UF === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(ZF, pF, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(ZF, pF, 1)), this._texelSize.cyF(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let FF;
            if (this._shareOutputWithPostProcess) FF = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) FF = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let LF;
              FF = this.inputTexture;
              for (let yF = 0; yF < this._textureCache.length; yF++)
                if (this._textureCache[yF].texture === FF) {
                  LF = this._textureCache[yF];
                  break
                } LF && (LF.lastUsedRenderId = this._renderId)
            }
            return FF
          }
          activate(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              yF = arguments.length > 2 ? arguments[2] : void 0;
            const VF = null === FF || void 0 !== FF.cameraRigMode ? FF || this.KyF : null,
              UF = VF?.WyF() ?? FF,
              ZF = UF.pG(),
              pF = ZF.getCaps().maxTextureSize,
              uF = (LF ? LF.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              HF = (LF ? LF.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let NF = this._options.width || uF,
              rF = this._options.height || HF;
            const AF = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let CF = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const FF = ZF.currentViewport;
                FF && (NF *= FF.width, rF *= FF.height)
              }(AF || this.alwaysForcePOT) && (this._options.width || (NF = ZF.needPOTTextures ? (0, EF.g)(NF, pF, this.scaleMode) : NF), this._options.height || (rF = ZF.needPOTTextures ? (0, EF.g)(rF, pF, this.scaleMode) : rF)), this.width === NF && this.height === rF && (CF = this._getTarget()) || this.resize(NF, rF, VF, AF, yF), this._textures.forEach((FF => {
                FF.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(FF, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return CF || (CF = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.cyF(uF / NF, HF / rF), this._engine.bindFramebuffer(CF, 0, uF, HF, this.forceFullscreenViewport)) : (this._scaleRatio.cyF(1, 1), this._engine.bindFramebuffer(CF, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(VF), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : UF.clearColor, UF._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), CF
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
            let FF;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.pG().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), FF = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", FF?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let FF = this._textureCache.length - 1; FF >= 0; FF--) this._textureCache[FF].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(FF) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = FF.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(FF) {
            let LF;
            if (FF = FF || this.KyF, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (LF = this._parentContainer.postProcesses.indexOf(this), LF > -1 && this._parentContainer.postProcesses.splice(LF, 1), this._parentContainer = null), LF = this._engine.postProcesses.indexOf(this), -1 !== LF && this._engine.postProcesses.splice(LF, 1), this.myF.notifyObservers(), FF) {
              if (FF.detachPostProcess(this), LF = FF._postProcesses.indexOf(this), 0 === LF && FF._postProcesses.length > 0) {
                const FF = this.KyF._getFirstPostProcess();
                FF && FF.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const FF = JF.c.Serialize(this),
              LF = this.getCamera() || this._scene && this._scene.activeCamera;
            return FF.customType = "BABYLON." + this.getClassName(), FF.cameraId = LF ? LF.id : null, FF.reusable = this._reusable, FF.textureType = this._textureType, FF.fragmentUrl = this._fragmentUrl, FF.parameters = this._parameters, FF.samplers = this._samplers, FF.uniformBuffers = this._uniformBuffers, FF.options = this._options, FF.defines = this._postProcessDefines, FF.textureFormat = this._textureFormat, FF.vertexUrl = this._vertexUrl, FF.indexParameters = this._indexParameters, FF
          }
          clone() {
            const LF = this.serialize();
            LF._engine = this._engine, LF.cameraId = null;
            const yF = FF.Parse(LF, this._scene, "");
            return yF ? (yF.onActivateObservable = this.onActivateObservable.clone(), yF.onSizeChangedObservable = this.onSizeChangedObservable.clone(), yF.onApplyObservable = this.onApplyObservable.clone(), yF.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), yF.onAfterRenderObservable = this.onAfterRenderObservable.clone(), yF._prePassEffectConfiguration = this._prePassEffectConfiguration, yF) : null
          }
          static Parse(FF, LF, yF) {
            const EF = (0, GF.d)(FF.customType);
            if (!EF || !EF._Parse) return null;
            const VF = LF ? LF.getCameraById(FF.cameraId) : null;
            return EF._Parse(FF, VF, LF, yF)
          }
          static _Parse(LF, yF, EF, VF) {
            return JF.c.Parse((() => new FF(LF.name, LF.fragmentUrl, LF.parameters, LF.samplers, LF.options, yF, LF.renderTargetSamplingMode, LF._engine, LF.reusable, LF.defines, LF.textureType, LF.vertexUrl, LF.indexParameters, !1, LF.textureFormat)), LF, EF, VF)
          }
        }, (() => {
          const yF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          LF = [(0, CF.w)()], UF = [(0, CF.w)()], ZF = [(0, CF.w)()], pF = [(0, CF.w)()], uF = [(0, CF.w)()], AF = [(0, CF.l)()], eF = [(0, CF.w)()], vF = [(0, CF.w)()], QF = [(0, CF.w)()], wF = [(0, CF.w)()], aF = [(0, CF.w)()], RF = [(0, CF.w)()], qF = [(0, CF.w)()], gF = [(0, CF.w)()], fF = [(0, CF.w)("samples")], tF = [(0, CF.w)()], (0, HF.l)(FF, null, UF, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name
            },
            metadata: yF
          }, null, XF), (0, HF.l)(FF, null, QF, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaMode" in FF,
              get: FF => FF.alphaMode
            },
            metadata: yF
          }, null, XF), (0, HF.l)(null, null, LF, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: FF => "uniqueId" in FF,
              get: FF => FF.uniqueId,
              set: (FF, LF) => {
                FF.uniqueId = LF
              }
            },
            metadata: yF
          }, kF, PF), (0, HF.l)(null, null, ZF, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: FF => "width" in FF,
              get: FF => FF.width,
              set: (FF, LF) => {
                FF.width = LF
              }
            },
            metadata: yF
          }, nF, IF), (0, HF.l)(null, null, pF, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: FF => "height" in FF,
              get: FF => FF.height,
              set: (FF, LF) => {
                FF.height = LF
              }
            },
            metadata: yF
          }, DF, WF), (0, HF.l)(null, null, uF, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "renderTargetSamplingMode" in FF,
              get: FF => FF.renderTargetSamplingMode,
              set: (FF, LF) => {
                FF.renderTargetSamplingMode = LF
              }
            },
            metadata: yF
          }, KF, cF), (0, HF.l)(null, null, AF, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "clearColor" in FF,
              get: FF => FF.clearColor,
              set: (FF, LF) => {
                FF.clearColor = LF
              }
            },
            metadata: yF
          }, mF, hF), (0, HF.l)(null, null, eF, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoClear" in FF,
              get: FF => FF.autoClear,
              set: (FF, LF) => {
                FF.autoClear = LF
              }
            },
            metadata: yF
          }, zF, BF), (0, HF.l)(null, null, vF, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceAutoClearInAlphaMode" in FF,
              get: FF => FF.forceAutoClearInAlphaMode,
              set: (FF, LF) => {
                FF.forceAutoClearInAlphaMode = LF
              }
            },
            metadata: yF
          }, oF, sF), (0, HF.l)(null, null, wF, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaConstants" in FF,
              get: FF => FF.alphaConstants,
              set: (FF, LF) => {
                FF.alphaConstants = LF
              }
            },
            metadata: yF
          }, SF, lF), (0, HF.l)(null, null, aF, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "enablePixelPerfectMode" in FF,
              get: FF => FF.enablePixelPerfectMode,
              set: (FF, LF) => {
                FF.enablePixelPerfectMode = LF
              }
            },
            metadata: yF
          }, OF, jF), (0, HF.l)(null, null, RF, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceFullscreenViewport" in FF,
              get: FF => FF.forceFullscreenViewport,
              set: (FF, LF) => {
                FF.forceFullscreenViewport = LF
              }
            },
            metadata: yF
          }, YF, xF), (0, HF.l)(null, null, qF, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "scaleMode" in FF,
              get: FF => FF.scaleMode,
              set: (FF, LF) => {
                FF.scaleMode = LF
              }
            },
            metadata: yF
          }, TF, iF), (0, HF.l)(null, null, gF, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: FF => "alwaysForcePOT" in FF,
              get: FF => FF.alwaysForcePOT,
              set: (FF, LF) => {
                FF.alwaysForcePOT = LF
              }
            },
            metadata: yF
          }, dF, FL), (0, HF.l)(null, null, fF, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: FF => "_samples" in FF,
              get: FF => FF._samples,
              set: (FF, LF) => {
                FF._samples = LF
              }
            },
            metadata: yF
          }, LL, yL), (0, HF.l)(null, null, tF, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: FF => "adaptScaleToCurrentViewport" in FF,
              get: FF => FF.adaptScaleToCurrentViewport,
              set: (FF, LF) => {
                FF.adaptScaleToCurrentViewport = LF
              }
            },
            metadata: yF
          }, EL, VL), yF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: yF
          })
        })(), FF
      })(),
      QF = !1;

    function MF() {
      QF || (QF = !0, eF.c.prototype.setTextureFromPostProcess = function(FF, LF, yF) {
        let EF = null;
        LF && (LF._forcedOutputTexture ? EF = LF._forcedOutputTexture : LF._textures.data[LF._currentRenderTextureInd] && (EF = LF._textures.data[LF._currentRenderTextureInd])), this._bindTexture(FF, EF?.texture ?? null, yF)
      }, eF.c.prototype.setTextureFromPostProcessOutput = function(FF, LF, yF) {
        this._bindTexture(FF, LF?._outputTexture?.texture ?? null, yF)
      }, AF.e.prototype.setTextureFromPostProcess = function(FF, LF) {
        this._engine.setTextureFromPostProcess(this._samplers[FF], LF, FF)
      }, AF.e.prototype.setTextureFromPostProcessOutput = function(FF, LF) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[FF], LF, FF)
      }, (0, GF.f)("BABYLON.PostProcess", vF))
    }
    var wF = yF(43426),
      aF = yF(55039),
      RF = yF(43729),
      qF = yF(43705),
      gF = yF(43737),
      fF = yF(43578),
      tF = yF(43477),
      XF = yF(43789);
    class kF {
      get renderList() {
        return this._renderList
      }
      set renderList(FF) {
        this._renderList !== FF && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), FF && (this._unObserveRenderList = (0, fF.g)(FF, this._renderListHasChanged)), this._renderList = FF)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(FF) {
        FF !== this._disableImageProcessing && (this._disableImageProcessing = FF, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(FF) {
        this._disableDepthPrePass = FF, this._renderingManager.disableDepthPrePass = FF
      }
      get name() {
        return this._name
      }
      set name(FF) {
        if (this._name !== FF) {
          if (this._name = FF, this._sceneUBOs)
            for (let FF = 0; FF < this._sceneUBOs.length; ++FF) this._sceneUBOs[FF].name = `Scene ubo #${FF} for ${this.name}`;
          if (this._scene)
            for (let FF = 0; FF < this._renderPassIds.length; ++FF) {
              const LF = this._renderPassIds[FF];
              this._engine._renderPassNames[LF] = `${this._name}#${FF}`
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
      setMaterialForRendering(FF, LF) {
        let yF;
        yF = Array.isArray(FF) ? FF : [FF];
        for (let EF = 0; EF < yF.length; ++EF)
          for (let FF = 0; FF < this.options.numPasses; ++FF) {
            let VF = yF[EF];
            yF[EF].hyF && (VF = yF[EF].zyF), VF.setMaterialForRenderPass(this._renderPassIds[FF], void 0 !== LF ? Array.isArray(LF) ? LF[FF] : LF : void 0)
          }
      }
      _freezeActiveMeshes(FF) {
        this._freezeActiveMeshesCancel = (0, tF.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, FF)
            for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((FF, LF) => {
          this._freezeActiveMeshesCancel = null, LF ? (wF.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), FF && wF.b.Error(FF)) : (wF.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), FF && (wF.b.Error(FF), FF.stack && wF.b.Error(FF.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._unFreeze();
        this._isFrozen = !1
      }
      constructor(FF, LF, yF) {
        this._unObserveRenderList = null, this._renderListHasChanged = (FF, LF) => {
          const yF = this._renderList ? this._renderList.length : 0;
          if (0 === LF && yF > 0 || 0 === yF)
            for (const EF of this._scene.meshes) EF._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new rF.d, this.onAfterRenderObservable = new rF.d, this.onBeforeRenderingManagerRenderObservable = new rF.d, this.onAfterRenderingManagerRenderObservable = new rF.d, this.onInitRenderingObservable = new rF.d, this.onFinishRenderingObservable = new rF.d, this.onFastPathRenderObservable = new rF.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new NF.d(256), this._activeBoundingBoxes = new NF.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = FF, this._scene = LF, this._engine = this._scene.pG(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...yF
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new gF.c(LF), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const FF of this._scene.lights) FF.getTypeID() === XF.e.LIGHTTYPEID_CLUSTERED_CONTAINER && FF.isSupported && FF._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let FF = 0; FF < this.options.numPasses; ++FF) this._engine.releaseRenderPassId(this._renderPassIds[FF]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let FF = 0; FF < this.options.numPasses; ++FF) this._renderPassIds[FF] = this._engine.createRenderPassId(`${this.name}#${FF}`)
      }
      _createSceneUBO(FF, LF) {
        const yF = this._scene.pG(),
          EF = new qF.b(yF, void 0, LF, FF, void 0, !1);
        return EF.addUniform("viewProjection", 16), LF && EF.addUniform("viewProjectionR", 16), EF.addUniform("view", 16), EF.addUniform("projection", 16), EF.addUniform("vEyePosition", 4), EF.addUniform("inverseProjection", 16), EF
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const FF = this._engine._currentRenderTarget,
          LF = !(!FF || !FF.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const FF = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${FF} for ${this.name}`, LF)), this._sceneUBOIsMultiview.push(LF)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== LF && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, LF), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = LF);
        const yF = this._sceneUBOs[this._currentSceneUBOIndex++];
        return yF.unbindEffect(), yF
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(FF) {
        this._refreshRate = FF, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(FF, LF) {
        this.prepareRenderList(), this.initRender(FF, LF);
        const yF = this._checkReadiness();
        return this.finishRender(), yF
      }
      prepareRenderList() {
        const FF = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let LF = 0; LF < this._waitingRenderList.length; LF++) {
              const yF = this._waitingRenderList[LF],
                EF = FF.getMeshById(yF);
              EF && this.renderList.push(EF)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const FF = this._scene.meshes;
          for (let LF = 0; LF < FF.length; LF++) {
            const yF = FF[LF];
            this.renderListPredicate(yF) && this.renderList.push(yF)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(FF, LF) {
        const yF = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), yF && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(yF.getViewMatrix(), yF.getProjectionMatrix(!0)), this._scene._activeCamera = yF, this._engine.setViewport(yF.rigParent ? yF.rigParent.viewport : yF.viewport, FF, LF)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const FF = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (FF.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), FF._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== FF.activeCamera && FF.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), FF.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[FF], this.onBeforeRenderObservable.notifyObservers(FF);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(FF);
        else {
          const LF = this._prepareRenderingManager(FF),
            yF = this._scene.getOutlineRenderer?.(),
            EF = yF?.enabled;
          yF && (yF.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(FF), this._renderingManager.render(this.customRenderFunction, LF, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(FF), yF && (yF.enabled = EF)
        }
        LF || this.onAfterRenderObservable.notifyObservers(FF), this._engine.currentRenderPassId = yF
      }
      _checkReadiness() {
        const FF = this._scene,
          LF = this._engine.currentRenderPassId;
        let yF = !0;
        FF.getViewMatrix() || FF.updateTransformMatrix();
        const EF = this.options.numPasses;
        for (let VF = 0; VF < EF && yF; VF++) {
          const LF = this.renderList ? this.renderList : FF.frameGraph ? FF.meshes : FF.getActiveMeshes().data,
            UF = this.renderList || FF.frameGraph ? LF.length : FF.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[VF], this.onBeforeRenderObservable.notifyObservers(VF);
          let ZF = null,
            pF = UF;
          this.getCustomRenderList && (ZF = this.getCustomRenderList(VF, LF, UF), ZF && (pF = ZF.length)), ZF || (ZF = LF), this.options.doNotChangeAspectRatio || FF.updateTransformMatrix(!0);
          for (let FF = 0; FF < pF && yF; ++FF) {
            const LF = ZF[FF];
            if (!LF.isEnabled() || LF.isBlocked || !LF.isVisible || !LF.ByF) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(LF, this.refreshRate, !0)) {
                yF = !1;
                continue
              }
            } else if (!LF.isReady(!0)) {
              yF = !1;
              continue
            }
            let EF = LF._edgesRenderer,
              VF = LF.hasThinInstances;
            if (LF.hyF) {
              const FF = LF.zyF;
              FF.edgesShareWithInstances && FF._edgesRenderer?.isEnabled && (EF = FF._edgesRenderer, VF = !0)
            } else LF.oyF && LF.edgesShareWithInstances && (VF = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && EF?.isEnabled && (EF.isReady(VF) || (yF = !1))
          }
          if (this.renderParticles && FF.particlesEnabled) {
            const LF = this.particleSystemList || FF.syF;
            for (const FF of LF) FF.isReady() || (yF = !1)
          }
          if (this.renderSprites && FF.spritesEnabled) {
            const LF = this.spriteManagerList || FF.spriteManagers;
            if (LF)
              for (const EF of LF) FF.activeCamera && 0 === (EF.layerMask & FF.activeCamera.layerMask) || EF.isReady && !EF.isReady() && (yF = !1)
          }
          this.onAfterRenderObservable.notifyObservers(VF), EF > 1 && (FF.incrementRenderId(), FF.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = LF, yF
      }
      _prepareRenderingManager() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this._scene;
        let EF, VF, UF = null;
        const ZF = this.renderList ? this.renderList : yF.frameGraph ? yF.meshes : yF.getActiveMeshes().data,
          pF = this.renderList || yF.frameGraph ? ZF.length : yF.getActiveMeshes().length;
        if (this.getCustomRenderList && (UF = this.getCustomRenderList(FF, ZF, pF)), UF) EF = UF.length, VF = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !LF && !this._engine.isWebGPU) return ZF;
          this._defaultRenderListPrepared = !0, UF = ZF, EF = pF, VF = !this.renderList || this.forceLayerMaskCheck
        }
        const uF = yF.activeCamera,
          HF = this.cameraForLOD ?? uF,
          NF = yF.getBoundingBoxRenderer?.();
        if (yF._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && NF) {
            NF.reset();
            for (let FF = 0; FF < this._activeBoundingBoxes.length; FF++) {
              const LF = this._activeBoundingBoxes.data[FF];
              NF.renderList.push(LF)
            }
          }
          return UF
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), NF && NF.reset(), this.renderMeshes) {
          const FF = yF.getRenderId(),
            LF = yF.getFrameId();
          for (let ZF = 0; ZF < EF; ZF++) {
            const EF = UF[ZF];
            if (EF && !EF.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(EF, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!EF.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let UF, ZF;
              if (HF) {
                const FF = EF._internalAbstractMeshDataInfo._currentLOD.get(HF);
                FF && FF[1] === LF ? UF = FF[0] : (UF = yF.customLODSelector ? yF.customLODSelector(EF, HF) : EF.getLOD(HF), FF ? (FF[0] = UF, FF[1] = LF) : EF._internalAbstractMeshDataInfo._currentLOD.set(HF, [UF, LF]))
              } else UF = EF;
              if (!UF) continue;
              if (UF !== EF && 0 !== UF.billboardMode && UF.computeWorldMatrix(), UF._preActivateForIntermediateRendering(FF), ZF = !(!VF || !uF) && 0 === (EF.layerMask & uF.layerMask), EF.isEnabled() && EF.isVisible && EF.ByF && !ZF) {
                if (this._activeMeshes.push(EF), UF._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, UF !== EF && UF._activate(FF, !0), this.enableBoundingBoxRendering && NF && NF._preActiveMesh(EF), EF._activate(FF, !0) && EF.ByF.length) {
                  EF.hyF ? EF._internalAbstractMeshDataInfo._actAsRegularMesh && (UF = EF) : UF._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, UF._internalAbstractMeshDataInfo._isActiveIntermediate = !0, yF._prepareSkeleton(UF);
                  for (let FF = 0; FF < UF.ByF.length; FF++) {
                    const LF = UF.ByF[FF];
                    this.enableBoundingBoxRendering && NF && NF._evaluateSubMesh(EF, LF), this._renderingManager.dispatch(LF, UF)
                  }
                }
                EF._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && NF && LF)
          for (let rF = 0; rF < NF.renderList.length; rF++) {
            const FF = NF.renderList.data[rF];
            this._activeBoundingBoxes.push(FF)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const FF = this.particleSystemList || yF.syF;
          for (let LF = 0; LF < FF.length; LF++) {
            const yF = FF[LF],
              EF = yF.emitter;
            yF.isStarted() && EF && (!EF.position || EF.isEnabled()) && this._renderingManager.dispatchParticles(yF)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return UF
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(FF, LF, yF, EF)
      }
      setRenderingAutoClearDepthStencil(FF, LF) {
        let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(FF, LF, yF, EF), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const FF = new kF(this.name, this._scene, this.options);
        return this.renderList && (FF.renderList = this.renderList.slice(0)), FF
      }
      dispose() {
        const FF = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          LF = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let yF = 0; yF < LF; yF++) {
          const LF = FF[yF];
          LF && void 0 !== LF.getMaterialForRenderPass(this.renderPassId) && LF.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const yF of this._sceneUBOs) yF.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === kF.REFRESHRATE_RENDER_ONCE && (this.refreshRate = kF.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    kF.REFRESHRATE_RENDER_ONCE = 0, kF.REFRESHRATE_RENDER_ONEVERYFRAME = 1, kF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var PF = yF(43465);
    class nF extends aF.c {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(FF) {
        this._objectRenderer.renderListPredicate = FF
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(FF) {
        this._objectRenderer.renderList = FF
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(FF) {
        this._objectRenderer.particleSystemList = FF
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(FF) {
        this._objectRenderer.getCustomRenderList = FF
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(FF) {
        this._objectRenderer.renderParticles = FF
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(FF) {
        this._objectRenderer.renderSprites = FF
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(FF) {
        this._objectRenderer.enableBoundingBoxRendering = FF
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(FF) {
        this._objectRenderer.enableOutlineRendering = FF
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(FF) {
        this._objectRenderer.forceLayerMaskCheck = FF
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(FF) {
        this._objectRenderer.activeCamera = FF
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(FF) {
        this._objectRenderer.cameraForLOD = FF
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(FF) {
        this._objectRenderer.disableImageProcessing = FF
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(FF) {
        this._objectRenderer.customIsReadyFunction = FF
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(FF) {
        this._objectRenderer.customRenderFunction = FF
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(FF) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(FF)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(FF) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(FF) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF)
      }
      set onClear(FF) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(FF)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(FF) {
        this._objectRenderer._waitingRenderList = FF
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
      setMaterialForRendering(FF, LF) {
        this._objectRenderer.setMaterialForRendering(FF, LF)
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
      set boundingBoxSize(FF) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(FF)) return;
        this._boundingBoxSize = FF;
        const LF = this.WyF();
        LF && LF.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(FF, LF, yF) {
        let EF, UF, ZF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          HF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          NF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : aF.c.TRILINEAR_SAMPLINGMODE,
          AF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          CF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          JF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          GF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          eF = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          bF = arguments.length > 13 ? arguments[13] : void 0,
          vF = arguments.length > 14 ? arguments[14] : void 0,
          QF = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          MF = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          RF = !0,
          qF = !1;
        if ("object" === typeof ZF) {
          const FF = ZF;
          ZF = !!FF.generateMipMaps, pF = FF.doNotChangeAspectRatio ?? !0, uF = FF.type ?? 0, HF = !!FF.isCube, NF = FF.samplingMode ?? aF.c.TRILINEAR_SAMPLINGMODE, AF = FF.generateDepthBuffer ?? !0, CF = !!FF.generateStencilBuffer, JF = !!FF.isMulti, GF = FF.format ?? 5, eF = !!FF.delayAllocation, bF = FF.samples, vF = FF.creationFlags, QF = !!FF.noColorAttachment, MF = !!FF.useSRGBBuffer, EF = FF.colorAttachment, RF = FF.gammaSpace ?? RF, UF = FF.existingObjectRenderer, qF = !!FF.enableClusteredLights
        }
        if (super(null, yF, !ZF, void 0, NF, void 0, void 0, void 0, void 0, GF), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new rF.d, this.onAfterUnbindObservable = new rF.d, this.onClearObservable = new rF.d, this.onResizeObservable = new rF.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = VF.t.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(yF = this.WyF())) return;
        const gF = this.WyF().pG();
        this._gammaSpace = RF, this._coordinatesMode = aF.c.PROJECTION_MODE, this.name = FF, this.isRenderTarget = !0, this._initialSizeParameter = LF, this._dontDisposeObjectRenderer = !!UF, this._processSizeParameter(LF), this._objectRenderer = UF ?? new kF(FF, yF, {
          numPasses: HF ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: pF,
          enableClusteredLights: qF
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const FF = this._scene;
          if (!this._disableEngineStages)
            for (const LF of FF._beforeRenderTargetClearStage) LF.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(gF) : this.skipInitialClear || gF.clear(this.clearColor ?? FF.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || FF.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const LF of FF._beforeRenderTargetDrawStage) LF.action(this, this._currentFaceIndex, this._currentLayer);
          gF._debugPushGroup && gF._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (gF._debugPopGroup && gF._debugPopGroup(), !this._disableEngineStages)
            for (const LF of this._scene._afterRenderTargetDrawStage) LF.action(this, this._currentFaceIndex, this._currentLayer);
          const FF = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const LF of this._scene._afterRenderTargetPostProcessStage) LF.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = FF), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), gF) : wF.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(gF) : this.skipInitialClear || gF.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = gF.onResizeObservable.add((() => {})), this._generateMipMaps = !!ZF, this._doNotChangeAspectRatio = pF, JF || (this._renderTargetOptions = {
          generateMipMaps: ZF,
          type: uF,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: AF,
          generateStencilBuffer: CF,
          samples: bF,
          creationFlags: vF,
          noColorAttachment: QF,
          useSRGBBuffer: MF,
          colorAttachment: EF,
          label: this.name
        }, this.samplingMode === aF.c.NEAREST_SAMPLINGMODE && (this.wrapU = aF.c.CLAMP_ADDRESSMODE, this.wrapV = aF.c.CLAMP_ADDRESSMODE), eF || (HF ? (this._renderTarget = yF.pG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = aF.c.INVCUBIC_MODE, this._textureMatrix = VF.d.Identity()) : this._renderTarget = yF.pG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== bF && (this.samples = bF)))
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          UF = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(FF, LF, yF, EF, VF, UF)
      }
      _processSizeParameter(FF) {
        if (FF.ratio) {
          this._sizeRatio = FF.ratio;
          const LF = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(LF.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(LF.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = FF
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(FF) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(FF))
      }
      addPostProcess(FF) {
        if (!this._postProcessManager) {
          const FF = this.WyF();
          if (!FF) return;
          this._postProcessManager = new RF.c(FF), this._postProcesses = new Array
        }
        this._postProcesses.push(FF), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (FF)
            for (const FF of this._postProcesses) FF.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(FF) {
        if (!this._postProcesses) return;
        const LF = this._postProcesses.indexOf(FF); - 1 !== LF && (this._postProcesses.splice(LF, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(FF) {
        this._objectRenderer.refreshRate = FF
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
        const FF = this._size.layers;
        if (FF) return FF;
        const LF = this._size.depth;
        return LF || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(FF) {
        const LF = Math.max(1, this.getRenderSize() * FF);
        this.resize(LF)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(FF) {
        const LF = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const yF = this.WyF();
        yF && (this._processSizeParameter(FF), this._renderTarget = LF ? yF.pG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : yF.pG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(FF, LF)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => yF(55053))).then((FF => this._dumpTools = FF))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const FF = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), FF
      }
      _render() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = this.WyF();
        if (!yF) return;
        void 0 !== this.useCameraPostProcesses && (FF = this.useCameraPostProcesses);
        const EF = yF.pG();
        if (EF._debugPushGroup && EF._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let VF = 0; VF < 6; VF++) this._renderToTarget(VF, FF, LF), yF.incrementRenderId(), yF.resetCachedMaterial();
          else this._renderToTarget(0, FF, LF);
        else
          for (let VF = 0; VF < this.getRenderLayers(); VF++) this._renderToTarget(0, FF, LF, VF), yF.incrementRenderId(), yF.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), EF._debugPopGroup && EF._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(FF, LF) {
        const yF = FF * LF,
          VF = (0, EF.k)(yF + 16384 / (128 + yF));
        return Math.min((0, EF.e)(FF), VF)
      }
      _bindFrameBuffer() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const yF = this.WyF();
        if (!yF) return;
        const EF = yF.pG();
        this._renderTarget && EF.bindFramebuffer(this._renderTarget, this.isCube ? FF : void 0, void 0, void 0, this.ignoreCameraViewport, 0, LF)
      }
      _unbindFrameBuffer(FF, LF) {
        this._renderTarget && FF.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(LF)
        }))
      }
      _prepareFrame(FF, LF, yF, EF) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(LF, yF) : EF && FF.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(LF, yF)
      }
      _renderToTarget(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const VF = this.WyF();
        if (!VF) return;
        const UF = VF.pG();
        this._currentFaceIndex = FF, this._currentLayer = EF, this._currentUseCameraPostProcess = LF, this._currentDumpForDebug = yF, this._prepareFrame(VF, FF, EF, LF), this._objectRenderer.render(FF + EF, !0), this._unbindFrameBuffer(UF, FF), this._texture && this.isCube && 5 === FF && UF.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(FF, LF, yF, EF)
      }
      setRenderingAutoClearDepthStencil(FF, LF) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(FF, LF)
      }
      clone() {
        const FF = this.getSize(),
          LF = new nF(this.name, FF, this.WyF(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return LF.hasAlpha = this.hasAlpha, LF.level = this.level, LF.coordinatesMode = this.coordinatesMode, this.renderList && (LF.renderList = this.renderList.slice(0)), LF
      }
      serialize() {
        if (!this.name) return null;
        const FF = super.serialize();
        if (FF.renderTargetSize = this.getRenderSize(), FF.renderList = [], this.renderList)
          for (let LF = 0; LF < this.renderList.length; LF++) FF.renderList.push(this.renderList[LF].id);
        return FF
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.WyF().pG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const FF = this.WyF();
        if (!FF) return;
        let LF = FF.customRenderTargets.indexOf(this);
        LF >= 0 && FF.customRenderTargets.splice(LF, 1);
        for (const yF of FF.cameras) LF = yF.customRenderTargets.indexOf(this), LF >= 0 && yF.customRenderTargets.splice(LF, 1);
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
    nF.REFRESHRATE_RENDER_ONCE = kF.REFRESHRATE_RENDER_ONCE, nF.REFRESHRATE_RENDER_ONEVERYFRAME = kF.REFRESHRATE_RENDER_ONEVERYFRAME, nF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = kF.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(nF.prototype, "noPrePassRenderer") || Object.defineProperty(nF.prototype, "noPrePassRenderer", (0, PF.d)("RenderTargetTexture", "noPrePassRenderer"));
    var IF = yF(43413);
    class DF extends bF.f {
      _gatherImports(FF, LF) {
        FF ? (this._webGPUReady = !0, LF.push(Promise.all([yF.e(401).then((() => yF(66296)))]))) : LF.push(Promise.all([yF.e(402).then((() => yF(66301)))])), super._gatherImports(FF, LF)
      }
      constructor(FF) {
        let LF = arguments.length > 2 ? arguments[2] : void 0;
        const yF = {
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || IF.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: DF.FragmentUrl,
          ...LF
        };
        yF.engine || (yF.engine = IF.c.LastCreatedEngine), super(yF)
      }
    }
    DF.FragmentUrl = "pass";
    class WF extends bF.f {
      _gatherImports(FF, LF) {
        FF ? (this._webGPUReady = !0, LF.push(Promise.all([yF.e(403).then((() => yF(66306)))]))) : LF.push(Promise.all([yF.e(404).then((() => yF(66315)))])), super._gatherImports(FF, LF)
      }
      constructor(FF) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: FF,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || IF.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: WF.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(FF) {
        if (!(FF < 0 || FF > 5)) switch (this._face = FF, this._face) {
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
    WF.FragmentUrl = "passCube";
    (() => {
      var FF;
      let LF, yF = vF,
        EF = [];
      FF = class extends yF {
        get face() {
          return this._effectWrapper.face
        }
        set face(FF) {
          this._effectWrapper.face = FF
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(FF, LF) {
          let yF = arguments.length > 4 ? arguments[4] : void 0;
          const VF = {
            size: "number" === typeof LF ? LF : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: yF,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...LF
          };
          super(FF, DF.FragmentUrl, {
            effectWrapper: "number" !== typeof LF && LF.effectWrapper ? void 0 : new WF(FF, yF, VF),
            ...VF
          }), (0, HF.m)(this, EF)
        }
        static _Parse(LF, yF, EF, VF) {
          return JF.c.Parse((() => new FF(LF.name, LF.options, yF, LF.renderTargetSamplingMode, LF._engine, LF.reusable)), LF, EF, VF)
        }
      }, (() => {
        const VF = "function" === typeof Symbol && Symbol.metadata ? Object.create(yF[Symbol.metadata] ?? null) : void 0;
        LF = [(0, CF.w)()], (0, HF.l)(FF, null, LF, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: FF => "face" in FF,
            get: FF => FF.face
          },
          metadata: VF
        }, null, EF), VF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VF
        })
      })()
    })();
    var KF = yF(43665);
    KF.h, KF.c;
    yF(55053);
    var cF = yF(43662);
    const mF = "image/png",
      hF = [134, 22, 135, 150, 246, 214, 150, 54];

    function zF(FF) {
      const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let yF = 0;
      for (let ZF = 0; ZF < hF.length; ZF++)
        if (LF.getUint8(yF++) !== hF[ZF]) return wF.b.Error("Not a babylon environment map"), null;
      let EF, VF = "";
      for (; EF = LF.getUint8(yF++);) VF += String.fromCharCode(EF);
      let UF = JSON.parse(VF);
      return UF = BF(UF), UF.binaryDataPosition = yF, UF.specular && (UF.specular.lodGenerationScale = UF.specular.lodGenerationScale || .8), UF
    }

    function BF(FF) {
      if (FF.version > 2) throw new Error(`Unsupported babylon environment map version "${FF.version}". Latest supported version is "2".`);
      return 2 === FF.version ? FF : FF = {
        ...FF,
        version: 2,
        imageType: mF
      }
    }

    function oF(FF, LF) {
      const yF = (LF = BF(LF)).specular;
      let EF = Math.log2(LF.width);
      if (EF = Math.round(EF) + 1, yF.mipmaps.length !== 6 * EF) throw new Error(`Unsupported specular mipmaps number "${yF.mipmaps.length}"`);
      const VF = new Array(EF);
      for (let UF = 0; UF < EF; UF++) {
        VF[UF] = new Array(6);
        for (let EF = 0; EF < 6; EF++) {
          const ZF = yF.mipmaps[6 * UF + EF];
          VF[UF][EF] = new Uint8Array(FF.buffer, FF.byteOffset + LF.binaryDataPosition + ZF.position, ZF.length)
        }
      }
      return VF
    }

    function sF(FF, LF) {
      LF = BF(LF);
      const yF = new Array(6),
        EF = LF.irradiance?.irradianceTexture;
      if (EF) {
        if (6 !== EF.faces.length) throw new Error(`Incorrect irradiance texture faces number "${EF.faces.length}"`);
        for (let VF = 0; VF < 6; VF++) {
          const UF = EF.faces[VF];
          yF[VF] = new Uint8Array(FF.buffer, FF.byteOffset + LF.binaryDataPosition + UF.position, UF.length)
        }
      }
      return yF
    }

    function SF(FF, LF, yF) {
      const EF = (yF = BF(yF)).specular;
      if (!EF) return Promise.resolve([]);
      FF._lodGenerationScale = EF.lodGenerationScale;
      const UF = [],
        ZF = oF(LF, yF);
      UF.push(OF(FF, ZF, yF.imageType));
      const pF = yF.irradiance?.irradianceTexture;
      if (pF) {
        const EF = sF(LF, yF);
        let ZF = null;
        yF.irradiance?.irradianceTexture?.dominantDirection && (ZF = VF.t.FromArray(yF.irradiance.irradianceTexture.dominantDirection)), UF.push(jF(FF, EF, pF.size, yF.imageType, ZF))
      }
      return Promise.all(UF)
    }
    async function lF(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF) {
      return await new Promise(((rF, AF) => {
        if (yF) {
          const yF = LF.createTexture(null, !0, !0, null, 1, null, (FF => {
            AF(FF)
          }), FF);
          EF?.onEffectCreatedObservable.addOnce((pF => {
            pF.executeWhenCompiled((() => {
              EF.externalTextureSamplerBinding = !0, EF.onApply = EF => {
                EF._bindTexture("textureSampler", yF), EF.setFloat2("scale", 1, LF._features.needsInvertingBitmap && FF instanceof ImageBitmap ? -1 : 1)
              }, LF.scenes.length && (LF.scenes[0].postProcessManager.directRender([EF], HF, !0, UF, ZF), LF.restoreDefaultFramebuffer(), yF.dispose(), URL.revokeObjectURL(VF), rF())
            }))
          }))
        } else {
          if (LF._uploadImageToTexture(NF, FF, UF, ZF), pF) {
            const yF = uF[ZF];
            yF && LF._uploadImageToTexture(yF._texture, FF, UF, 0)
          }
          rF()
        }
      }))
    }
    async function OF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mF;
      const EF = FF.pG();
      FF.format = 5, FF.type = 0, FF.generateMipMaps = !0, FF._cachedAnisotropicFilteringLevel = null, EF.updateTextureSamplingMode(3, FF), await YF(FF, LF, !0, yF), FF.isReady = !0
    }
    async function jF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mF,
        VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const UF = FF.pG(),
        ZF = new pF.c(UF, 5),
        HF = new uF.b(UF, ZF);
      FF._irradianceTexture = HF, HF._dominantDirection = VF, ZF.isCube = !0, ZF.format = 5, ZF.type = 0, ZF.generateMipMaps = !0, ZF._cachedAnisotropicFilteringLevel = null, ZF.generateMipMaps = !0, ZF.width = yF, ZF.height = yF, UF.updateTextureSamplingMode(3, ZF), await YF(ZF, [LF], !1, EF), UF.generateMipMapsForCubemap(ZF), ZF.isReady = !0
    }
    async function YF(FF, LF, VF) {
      let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mF;
      if (!(0, EF.h)(FF.width)) throw new Error("Texture size must be a power of two");
      const HF = (0, UF.f)(FF.width) + 1,
        NF = FF.pG();
      let rF = !1,
        AF = !1,
        CF = null,
        JF = null,
        GF = null;
      const eF = NF.getCaps();
      eF.textureLOD ? NF._features.supportRenderAndCopyToLodForFloatTextures ? eF.textureHalfFloatRender && eF.textureHalfFloatLinearFiltering ? (rF = !0, FF.type = 2) : eF.textureFloatRender && eF.textureFloatLinearFiltering && (rF = !0, FF.type = 1) : rF = !1 : (rF = !1, AF = VF);
      let bF = 0;
      if (rF) NF.isWebGPU ? (bF = 1, await yF.e(386).then((() => yF(66227)))) : await yF.e(380).then((() => yF(66235))), CF = new vF("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, NF, !1, void 0, FF.type, void 0, null, !1, void 0, bF), FF._isRGBD = !1, FF.invertY = !1, JF = NF.createRenderTargetCubeTexture(FF.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: FF.type,
        format: 5
      });
      else if (FF._isRGBD = !0, FF.invertY = !0, AF) {
        const LF = 3;
        GF = {};
        const yF = FF._lodGenerationScale,
          EF = FF._lodGenerationOffset;
        for (let VF = 0; VF < LF; VF++) {
          const UF = (HF - 1) * yF + EF,
            ZF = EF + (UF - EF) * (1 - VF / (LF - 1)),
            rF = Math.round(Math.min(Math.max(ZF, 0), UF)),
            AF = new pF.c(NF, 2);
          AF.isCube = !0, AF.invertY = !0, AF.generateMipMaps = !1, NF.updateTextureSamplingMode(2, AF);
          const CF = new uF.b(null);
          switch (CF._isCube = !0, CF._texture = AF, GF[rF] = CF, VF) {
            case 0:
              FF._lodTextureLow = CF;
              break;
            case 1:
              FF._lodTextureMid = CF;
              break;
            case 2:
              FF._lodTextureHigh = CF
          }
        }
      }
      const QF = [];
      for (let yF = 0; yF < LF.length; yF++)
        for (let EF = 0; EF < 6; EF++) {
          const VF = LF[yF][EF],
            UF = (0, cF.i)(VF),
            pF = new Blob([UF], {
              type: ZF
            }),
            uF = URL.createObjectURL(pF);
          let HF;
          if (NF._features.forceBitmapOverHTMLImageElement) HF = NF.createImageBitmap(pF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async LF => await lF(LF, NF, rF, CF, uF, EF, yF, AF, GF, JF, FF)));
          else {
            const LF = new Image;
            LF.src = uF, HF = new Promise(((VF, UF) => {
              LF.onload = () => {
                lF(LF, NF, rF, CF, uF, EF, yF, AF, GF, JF, FF).then((() => VF())).catch((FF => {
                  UF(FF)
                }))
              }, LF.onerror = FF => {
                UF(FF)
              }
            }))
          }
          QF.push(HF)
        }
      if (await Promise.all(QF), LF.length < HF) {
        let yF;
        const EF = Math.pow(2, HF - 1 - LF.length),
          VF = EF * EF * 4;
        switch (FF.type) {
          case 0:
            yF = new Uint8Array(VF);
            break;
          case 2:
            yF = new Uint16Array(VF);
            break;
          case 1:
            yF = new Float32Array(VF)
        }
        for (let UF = LF.length; UF < HF; UF++)
          for (let LF = 0; LF < 6; LF++) NF._uploadArrayBufferViewToTexture(JF?.texture || FF, yF, LF, UF)
      }
      if (JF) {
        const LF = FF._irradianceTexture;
        FF._irradianceTexture = null, NF._releaseTexture(FF), JF._swapAndDie(FF), FF._irradianceTexture = LF
      }
      CF && CF.dispose(), AF && (FF._lodTextureHigh && FF._lodTextureHigh._texture && (FF._lodTextureHigh._texture.isReady = !0), FF._lodTextureMid && FF._lodTextureMid._texture && (FF._lodTextureMid._texture.isReady = !0), FF._lodTextureLow && FF._lodTextureLow._texture && (FF._lodTextureLow._texture.isReady = !0))
    }

    function xF(FF, LF) {
      const yF = (LF = BF(LF)).irradiance;
      if (!yF) return;
      const EF = new ZF.d;
      VF.t.FromArrayToRef(yF.x, 0, EF.x), VF.t.FromArrayToRef(yF.y, 0, EF.y), VF.t.FromArrayToRef(yF.z, 0, EF.z), VF.t.FromArrayToRef(yF.xx, 0, EF.xx), VF.t.FromArrayToRef(yF.yy, 0, EF.yy), VF.t.FromArrayToRef(yF.zz, 0, EF.zz), VF.t.FromArrayToRef(yF.yz, 0, EF.yz), VF.t.FromArrayToRef(yF.zx, 0, EF.zx), VF.t.FromArrayToRef(yF.xy, 0, EF.xy), FF._sphericalPolynomial = EF
    }
    var TF = yF(55011);
    let iF = !1;
    class dF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, LF, yF, EF, VF) {
        if (Array.isArray(FF)) return;
        const UF = zF(FF);
        if (UF) {
          LF.width = UF.width, LF.height = UF.width;
          try {
            iF || (iF = !0, uF.b.prototype._sphericalPolynomialTargetSize = 0, uF.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(uF.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = TF.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((FF => {
                    this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(FF) {
                this._texture && (this._texture._sphericalPolynomial = FF)
              },
              enumerable: !0,
              configurable: !0
            })), xF(LF, UF), SF(LF, FF, UF).then((() => {
              LF.isReady = !0, LF.onLoadedObservable.notifyObservers(LF), LF.onLoadedObservable.clear(), EF && EF()
            }), (FF => {
              VF?.("Can not upload environment levels", FF)
            }))
          } catch (ZF) {
            VF?.("Can not upload environment file", ZF)
          }
        } else VF && VF("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55047: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      f: () => NF
    });
    var EF = yF(43723),
      VF = yF(43806),
      UF = yF(43408),
      ZF = yF(43423),
      pF = yF(43846);
    const uF = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class HF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF;
        this._fullscreenViewport = new VF.e(0, 0, 1, 1);
        const yF = LF.positions ?? uF.positions,
          UF = LF.indices ?? uF.indices;
        this.engine = FF, this._vertexBuffers = {
          [EF.g.PositionKind]: new EF.g(FF, yF, EF.g.PositionKind, !1, !1, 2)
        }, this._indexBuffer = FF.createIndexBuffer(UF), this._indexBufferLength = UF.length, this._onContextRestoredObserver = FF.SyF.add((() => {
          this._indexBuffer = FF.createIndexBuffer(UF);
          for (const FF in this._vertexBuffers) {
            this._vertexBuffers[FF]._rebuild()
          }
        }))
      }
      setViewport() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(FF)
      }
      bindBuffers(FF) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, FF)
      }
      applyEffectWrapper(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = LF, this.engine.stencilState.stencilTest = yF, this.engine.enableEffect(FF.drawWrapper), this.bindBuffers(FF.effect), FF.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(FF) {
        return void 0 !== FF.renderTarget
      }
      render(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!FF.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const yF = null === LF ? null : this._isRenderTargetTexture(LF) ? LF.renderTarget : LF;
        yF && this.engine.bindFramebuffer(yF), this.applyEffectWrapper(FF), this.draw(), yF && this.engine.unBindFramebuffer(yF), this.restoreStates()
      }
      dispose() {
        const FF = this._vertexBuffers[EF.g.PositionKind];
        FF && (FF.dispose(), delete this._vertexBuffers[EF.g.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.SyF.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class NF {
      static RegisterShaderCodeProcessing(FF, LF) {
        LF ? NF._CustomShaderCodeProcessing[FF ?? ""] = LF : delete NF._CustomShaderCodeProcessing[FF ?? ""]
      }
      static _GetShaderCodeProcessing(FF) {
        return NF._CustomShaderCodeProcessing[FF] ?? NF._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(FF) {
        this.options.name = FF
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
      set effect(FF) {
        this._drawWrapper.effect = FF
      }
      constructor(FF) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new UF.d(void 0, !0), this.onApplyObservable = new UF.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...FF,
          name: FF.name || "effectWrapper",
          engine: FF.engine,
          uniforms: FF.uniforms || FF.uniformNames || [],
          uniformNames: void 0,
          samplers: FF.samplers || FF.samplerNames || [],
          samplerNames: void 0,
          attributeNames: FF.attributeNames || ["position"],
          uniformBuffers: FF.uniformBuffers || [],
          defines: FF.defines || "",
          useShaderStore: FF.useShaderStore || !1,
          vertexUrl: FF.vertexUrl || FF.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: FF.fragmentShader || "pass",
          indexParameters: FF.indexParameters,
          blockCompilation: FF.blockCompilation || !1,
          shaderLanguage: FF.shaderLanguage || 0,
          onCompiled: FF.onCompiled || void 0,
          extraInitializations: FF.extraInitializations || void 0,
          extraInitializationsAsync: FF.extraInitializationsAsync || void 0,
          useAsPostProcess: FF.useAsPostProcess ?? !1,
          allowEmptySourceTexture: FF.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), FF.vertexUrl || FF.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.SyF.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new pF.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const LF = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, LF, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EF = arguments.length > 2 ? arguments[2] : void 0,
          VF = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, VF && this._importPromises.push(...VF);
        const UF = this.options.engine.isWebGPU && !NF.ForceGLSL;
        this._gatherImports(UF, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(UF && this._webGPUReady ? yF.e(393).then((() => yF(66240))) : yF.e(394).then((() => yF(66249)))), void 0 !== EF && EF(UF, this._importPromises), UF && this._webGPUReady && (this.options.shaderLanguage = 1), FF || this.updateEffect(LF)
      }
      updateEffect() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EF = arguments.length > 3 ? arguments[3] : void 0,
          VF = arguments.length > 4 ? arguments[4] : void 0,
          UF = arguments.length > 5 ? arguments[5] : void 0,
          pF = arguments.length > 6 ? arguments[6] : void 0,
          uF = arguments.length > 7 ? arguments[7] : void 0;
        const HF = NF._GetShaderCodeProcessing(this.name);
        if (HF?.defineCustomBindings) {
          const EF = LF?.slice() ?? [];
          EF.push(...this.options.uniforms);
          const VF = yF?.slice() ?? [];
          VF.push(...this.options.samplers), FF = HF.defineCustomBindings(this.name, FF, EF, VF), LF = EF, yF = VF
        }
        this.options.defines = FF || "";
        const rF = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let AF;
        AF = this.options.extraInitializationsAsync ? async () => {
          await (rF?.()), await this.options.extraInitializationsAsync()
        }: rF, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: pF ?? this._shaderPath.vertex,
          fragment: uF ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: LF || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: yF || this.options.samplers,
          defines: null !== FF ? FF : "",
          fallbacks: null,
          onCompiled: VF ?? this.options.onCompiled,
          onError: UF ?? null,
          indexParameters: EF || this.options.indexParameters,
          processCodeAfterIncludes: HF?.processCodeAfterIncludes ? (FF, LF) => HF.processCodeAfterIncludes(this.name, FF, LF) : null,
          processFinalCode: HF?.processFinalCode ? (FF, LF) => HF.processFinalCode(this.name, FF, LF) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: AF
        }, this.options.engine) : this._drawWrapper.effect = new ZF.e(this._shaderPath, this.options.attributeNames, LF || this.options.uniforms, yF || this.options.samplerNames, this.options.engine, FF, void 0, VF || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, AF), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !FF && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), NF._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.pG().SyF.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    NF.ForceGLSL = !1, NF._CustomShaderCodeProcessing = {}
  },
  55011: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(43564),
      VF = yF(43583),
      UF = yF(43555),
      ZF = yF(43571),
      pF = yF(43644);
    class uF {
      constructor(FF, LF, yF, EF) {
        this.name = FF, this.worldAxisForNormal = LF, this.worldAxisForFileX = yF, this.worldAxisForFileY = EF
      }
    }
    class HF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.WyF()?.pG().flushFramebuffer();
        const LF = FF.getSize().width,
          yF = FF._sphericalPolynomialTargetSize,
          EF = yF > 0 ? this._NearestPow2Floor(yF) : 0,
          VF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          UF = EF > 0 && EF < LF && VF,
          ZF = UF ? Math.max(0, Math.round(Math.log2(LF / EF))) : 0,
          pF = UF ? Math.max(1, Math.floor(LF / Math.pow(2, ZF))) : LF,
          uF = FF.readPixels(0, ZF, void 0, !1),
          HF = FF.readPixels(1, ZF, void 0, !1);
        let NF, rF;
        FF.isRenderTarget ? (NF = FF.readPixels(3, ZF, void 0, !1), rF = FF.readPixels(2, ZF, void 0, !1)) : (NF = FF.readPixels(2, ZF, void 0, !1), rF = FF.readPixels(3, ZF, void 0, !1));
        const AF = FF.readPixels(4, ZF, void 0, !1),
          CF = FF.readPixels(5, ZF, void 0, !1),
          JF = FF.gammaSpace,
          GF = EF > 0 && EF < LF && !UF;
        return new Promise((FF => {
          Promise.all([HF, uF, NF, rF, AF, CF]).then((yF => {
            let [VF, UF, ZF, uF, HF, NF] = yF, rF = pF;
            if (GF) {
              const FF = 4;
              VF = this._DownsampleFace(VF, LF, EF, FF), UF = this._DownsampleFace(UF, LF, EF, FF), ZF = this._DownsampleFace(ZF, LF, EF, FF), uF = this._DownsampleFace(uF, LF, EF, FF), HF = this._DownsampleFace(HF, LF, EF, FF), NF = this._DownsampleFace(NF, LF, EF, FF), rF = EF
            }
            const AF = {
              size: rF,
              right: UF,
              left: VF,
              up: ZF,
              down: uF,
              front: HF,
              back: NF,
              format: 5,
              type: VF instanceof Float32Array ? 1 : 0,
              gammaSpace: JF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(AF))
          }))
        }))
      }
      static _AreaElement(FF, LF) {
        return Math.atan2(FF * LF, Math.sqrt(FF * FF + LF * LF + 1))
      }
      static _DownsampleFace(FF, LF, yF, EF) {
        const VF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          UF = yF * yF * EF,
          ZF = new Float32Array(UF),
          pF = LF / yF,
          uF = 1 / (pF * pF);
        for (let NF = 0; NF < yF; NF++) {
          const FF = Math.floor(NF * pF),
            UF = Math.floor((NF + 1) * pF);
          for (let HF = 0; HF < yF; HF++) {
            const rF = Math.floor(HF * pF),
              AF = Math.floor((HF + 1) * pF),
              CF = (NF * yF + HF) * EF;
            for (let yF = 0; yF < EF; yF++) {
              let pF = 0;
              for (let ZF = FF; ZF < UF; ZF++)
                for (let FF = rF; FF < AF; FF++) pF += VF[(ZF * LF + FF) * EF + yF];
              ZF[CF + yF] = pF * uF
            }
          }
        }
        if (FF instanceof Float32Array) return ZF;
        const HF = new(0, FF.constructor)(UF);
        for (let NF = 0; NF < UF; NF++) HF[NF] = ZF[NF] + .5 | 0;
        return HF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const yF = LF > 0 ? this._NearestPow2Floor(LF) : 0;
        if (yF > 0 && FF.size > yF) {
          const LF = 5 === FF.format ? 4 : 3,
            EF = ["right", "left", "up", "down", "front", "back"],
            VF = {};
          for (const UF of EF) VF[UF] = this._DownsampleFace(FF[UF], FF.size, yF, LF);
          FF = {
            ...FF,
            ...VF,
            size: yF
          }
        }
        const EF = new UF.c;
        let uF = 0;
        const HF = 2 / FF.size,
          NF = HF,
          rF = .5 * HF,
          AF = rF - 1;
        for (let UF = 0; UF < 6; UF++) {
          const LF = this._FileFaces[UF],
            yF = FF[LF.name];
          let CF = AF;
          const JF = 5 === FF.format ? 4 : 3;
          for (let UF = 0; UF < FF.size; UF++) {
            let GF = AF;
            for (let NF = 0; NF < FF.size; NF++) {
              const AF = LF.worldAxisForFileX.scale(GF).add(LF.worldAxisForFileY.scale(CF)).add(LF.worldAxisForNormal);
              AF.normalize();
              const eF = this._AreaElement(GF - rF, CF - rF) - this._AreaElement(GF - rF, CF + rF) - this._AreaElement(GF + rF, CF - rF) + this._AreaElement(GF + rF, CF + rF);
              let bF = yF[UF * FF.size * JF + NF * JF + 0],
                vF = yF[UF * FF.size * JF + NF * JF + 1],
                QF = yF[UF * FF.size * JF + NF * JF + 2];
              isNaN(bF) && (bF = 0), isNaN(vF) && (vF = 0), isNaN(QF) && (QF = 0), 0 === FF.type && (bF /= 255, vF /= 255, QF /= 255), FF.gammaSpace && (bF = Math.pow((0, VF.c)(bF), ZF.k), vF = Math.pow((0, VF.c)(vF), ZF.k), QF = Math.pow((0, VF.c)(QF), ZF.k));
              const MF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(bF, vF, QF);
                if (FF > MF) {
                  const LF = MF / FF;
                  bF *= LF, vF *= LF, QF *= LF
                }
              } else bF = (0, VF.c)(bF, 0, MF), vF = (0, VF.c)(vF, 0, MF), QF = (0, VF.c)(QF, 0, MF);
              const wF = new pF.c(bF, vF, QF);
              EF.addLight(AF, wF, eF), uF += eF, GF += HF
            }
            CF += NF
          }
        }
        const CF = 6 * (4 * Math.PI) / 6 / uF;
        return EF.scaleInPlace(CF), EF.convertIncidentRadianceToIrradiance(), EF.convertIrradianceToLambertianRadiance(), UF.d.FromHarmonics(EF)
      }
    }
    HF._FileFaces = [new uF("right", new EF.t(1, 0, 0), new EF.t(0, 0, -1), new EF.t(0, -1, 0)), new uF("left", new EF.t(-1, 0, 0), new EF.t(0, 0, 1), new EF.t(0, -1, 0)), new uF("up", new EF.t(0, 1, 0), new EF.t(1, 0, 0), new EF.t(0, 0, 1)), new uF("down", new EF.t(0, -1, 0), new EF.t(1, 0, 0), new EF.t(0, 0, -1)), new uF("front", new EF.t(0, 0, 1), new EF.t(1, 0, 0), new EF.t(0, -1, 0)), new uF("back", new EF.t(0, 0, -1), new EF.t(-1, 0, 0), new EF.t(0, -1, 0))], HF.MAX_HDRI_VALUE = 4096, HF.PRESERVE_CLAMPED_COLORS = !1
  },
  55053: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      Dispose: () => vF,
      DumpData: () => bF,
      DumpDataAsync: () => eF,
      DumpFramebuffer: () => GF,
      DumpTools: () => QF,
      EncodeImageAsync: () => JF,
      RegisterDumpTools: () => wF
    });
    var EF = yF(43605),
      VF = yF(55047),
      UF = yF(43680),
      ZF = yF(43583),
      pF = yF(43413),
      uF = yF(43426),
      HF = yF(43657),
      NF = yF(43611);
    let rF = null;
    async function AF() {
      return rF || (rF = async function() {
        const FF = pF.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        FF instanceof OffscreenCanvas && uF.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: LF
        } = await Promise.resolve().then((() => yF(43420)));
        if (!LF.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const EF = new LF(FF, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        pF.c.Instances.pop(), pF.c.OnEnginesDisposedObservable.add((FF => {
          EF && FF !== EF && !EF.lyF && 0 === pF.c.Instances.length && vF()
        })), EF.getCaps().parallelShaderCompile = void 0;
        const UF = new VF.e(EF),
          {
            passPixelShader: ZF
          } = await yF.e(402).then((() => yF(66301))),
          HF = new VF.f({
            engine: EF,
            name: ZF.name,
            fragmentShader: ZF.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: FF,
          dumpEngine: {
            engine: EF,
            renderer: UF,
            wrapper: HF
          }
        }
      }()), await rF
    }
    let CF = (() => {
      var FF;
      let LF, yF = [];
      return FF = class {
        static async EncodeImageAsync(FF, LF, yF, EF, VF, ZF) {
          const pF = await AF(),
            uF = pF.dumpEngine;
          uF.engine.setSize(LF, yF, !0);
          const HF = uF.engine.createRawTexture(FF, LF, yF, 5, !1, !VF, 1);
          return uF.renderer.setViewport(), uF.renderer.applyEffectWrapper(uF.wrapper), uF.wrapper.effect._bindTexture("textureSampler", HF), uF.renderer.draw(), HF.dispose(), await new Promise(((FF, LF) => {
            UF.f.ToBlob(pF.canvas, (yF => {
              yF ? FF(yF) : LF(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), EF, ZF)
          }))
        }
      }, (() => {
        const VF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        LF = [NF.e], (0, EF.l)(FF, null, LF, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: FF => "EncodeImageAsync" in FF,
            get: FF => FF.EncodeImageAsync
          },
          metadata: VF
        }, null, yF), VF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VF
        }), (0, EF.m)(FF, yF)
      })(), FF
    })();
    const JF = CF.EncodeImageAsync;
    async function GF(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        UF = arguments.length > 5 ? arguments[5] : void 0,
        ZF = arguments.length > 6 ? arguments[6] : void 0;
      const pF = await yF.readPixels(0, 0, FF, LF);
      bF(FF, LF, new Uint8Array(pF.buffer), EF, VF, UF, !0, void 0, ZF)
    }
    async function eF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        VF = arguments.length > 4 ? arguments[4] : void 0,
        pF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        NF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rF = arguments.length > 7 ? arguments[7] : void 0;
      if (yF instanceof Float32Array) {
        const FF = new Uint8Array(yF.length);
        let LF = yF.length;
        for (; LF--;) {
          const EF = yF[LF];
          FF[LF] = Math.round(255 * (0, ZF.c)(EF))
        }
        yF = FF
      }
      const AF = await CF.EncodeImageAsync(yF, FF, LF, EF, pF, rF);
      void 0 !== VF && UF.f.DownloadBlob(AF, VF), AF.type !== EF && uF.b.Warn(`DumpData: The requested mimeType '${EF}' is not supported. The result has mimeType '${AF.type}' instead.`);
      const JF = await AF.arrayBuffer();
      return NF ? JF : `data:${EF};base64,${(0,HF.k)(JF)}`
    }

    function bF(FF, LF, yF, EF) {
      let VF = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== VF || EF || (VF = ""), eF(FF, LF, yF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", VF, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((FF => {
        EF && EF(FF)
      }))
    }

    function vF() {
      rF && (rF?.then((FF => {
        FF.canvas instanceof HTMLCanvasElement && FF.canvas.remove(), FF.dumpEngine && (FF.dumpEngine.engine.dispose(), FF.dumpEngine.renderer.dispose(), FF.dumpEngine.wrapper.dispose())
      })), rF = null)
    }
    const QF = {
      DumpData: bF,
      DumpDataAsync: eF,
      DumpFramebuffer: GF,
      Dispose: vF
    };
    let MF = !1;

    function wF() {
      if (MF) return;
      MF = !0;
      UF.f.DumpData = bF, UF.f.DumpDataAsync = eF, UF.f.DumpFramebuffer = GF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);