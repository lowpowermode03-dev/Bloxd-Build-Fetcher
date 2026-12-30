export const id = 375;
export const ids = [375];
export const modules = {
  55743: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _ENVTextureLoader: () => BK
    });
    var pK = iK(43864),
      aK = iK(43891),
      AK = iK(43912),
      XK = iK(43886),
      VK = iK(43744),
      rK = iK(43933),
      QK = (iK(44017), iK(43941)),
      WK = iK(44050),
      UK = iK(43753),
      vK = iK(43768),
      sK = iK(43947),
      jK = iK(43963),
      tK = iK(43928),
      RK = iK(43817),
      cK = iK(55748);
    let PK = (() => {
        var KK;
        let wK, AK, XK, VK, rK, vK, RK, PK, uK, qK, gK, IK, LK, HK, hK, NK, bK = [],
          CK = [],
          DK = [],
          JK = [],
          MK = [],
          OK = [],
          dK = [],
          fK = [],
          eK = [],
          oK = [],
          FK = [],
          ZK = [],
          xK = [],
          yK = [],
          zK = [],
          SK = [],
          mK = [],
          TK = [],
          GK = [],
          EK = [],
          kK = [],
          lK = [],
          nK = [],
          BK = [],
          Kw = [],
          ww = [],
          iw = [],
          pw = [],
          aw = [];
        return KK = class {
          static get ForceGLSL() {
            return cK.g.ForceGLSL
          }
          static set ForceGLSL(KK) {
            cK.g.ForceGLSL = KK
          }
          static RegisterShaderCodeProcessing(KK, wK) {
            cK.g.RegisterShaderCodeProcessing(KK, wK)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(KK) {
            this._effectWrapper.name = KK
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(KK) {
            this._effectWrapper.alphaMode = KK
          }
          get samples() {
            return this._samples
          }
          set samples(KK) {
            this._samples = Math.min(KK, this._engine.getCaps().maxMSAASamples), this._textures.forEach((KK => {
              KK.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(KK) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), KK && (this._onActivateObserver = this.onActivateObservable.add(KK))
          }
          set onSizeChanged(KK) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(KK)
          }
          set onApply(KK) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(KK)
          }
          set onBeforeRender(KK) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(KK)
          }
          set onAfterRender(KK) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(KK)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(KK) {
            this._forcedOutputTexture = KK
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
          constructor(wK, iK, pK, AK, XK, VK) {
            let rK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              vK = arguments.length > 7 ? arguments[7] : void 0,
              sK = arguments.length > 8 ? arguments[8] : void 0,
              jK = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              tK = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              RK = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              PK = arguments.length > 12 ? arguments[12] : void 0,
              uK = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              qK = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              gK = arguments.length > 15 ? arguments[15] : void 0,
              IK = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, QK.g)(this, bK), null), this.uniqueId = (0, QK.g)(this, CK, void 0), this.width = ((0, QK.g)(this, DK), (0, QK.g)(this, JK, -1)), this.height = ((0, QK.g)(this, MK), (0, QK.g)(this, OK, -1)), this.nodeMaterialSource = ((0, QK.g)(this, dK), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, QK.g)(this, fK, void 0), this.clearColor = ((0, QK.g)(this, eK), (0, QK.g)(this, oK, void 0)), this.autoClear = ((0, QK.g)(this, FK), (0, QK.g)(this, ZK, !0)), this.forceAutoClearInAlphaMode = ((0, QK.g)(this, xK), (0, QK.g)(this, yK, !1)), this.alphaConstants = ((0, QK.g)(this, zK), (0, QK.g)(this, SK, void 0)), this.animations = ((0, QK.g)(this, mK), []), this.enablePixelPerfectMode = (0, QK.g)(this, TK, !1), this.forceFullscreenViewport = ((0, QK.g)(this, GK), (0, QK.g)(this, EK, !0)), this.inspectableCustomProperties = (0, QK.g)(this, kK), this.scaleMode = (0, QK.g)(this, lK, 1), this.alwaysForcePOT = ((0, QK.g)(this, nK), (0, QK.g)(this, BK, !1)), this._samples = ((0, QK.g)(this, Kw), (0, QK.g)(this, ww, 1)), this.adaptScaleToCurrentViewport = ((0, QK.g)(this, iw), (0, QK.g)(this, pw, !1)), this.doNotSerialize = ((0, QK.g)(this, aw), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new WK.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new aK.n(1, 1), this._texelSize = aK.n.Zero(), this.onActivateObservable = new UK.c, this.onSizeChangedObservable = new UK.c, this.onApplyObservable = new UK.c, this.onBeforeRenderObservable = new UK.c, this.onAfterRenderObservable = new UK.c, this.iiK = new UK.c, YK();
            let LK, HK = 1,
              hK = null;
            if (pK && !Array.isArray(pK)) {
              const KK = pK;
              pK = KK.uniforms ?? null, AK = KK.samplers ?? null, HK = KK.size ?? 1, VK = KK.camera ?? null, rK = KK.samplingMode ?? 1, vK = KK.engine, sK = KK.reusable, jK = Array.isArray(KK.defines) ? KK.defines.join("\n") : KK.defines ?? null, tK = KK.textureType ?? 0, RK = KK.vertexUrl ?? "postprocess", PK = KK.indexParameters, uK = KK.blockCompilation ?? !1, qK = KK.textureFormat ?? 5, gK = KK.shaderLanguage ?? 0, hK = KK.uniformBuffers ?? null, IK = KK.extraInitializations, LK = KK.effectWrapper
            } else XK && (HK = "number" === typeof XK ? XK : {
              width: XK.width,
              height: XK.height
            });
            if (this._useExistingThinPostProcess = !!LK, this._effectWrapper = LK ?? new cK.g({
                name: wK,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: iK,
                engine: vK || VK?.wiK().RY(),
                uniforms: pK,
                samplers: AK,
                uniformBuffers: hK,
                defines: jK,
                vertexUrl: RK,
                indexParameters: PK,
                blockCompilation: !0,
                shaderLanguage: gK,
                extraInitializations: void 0
              }), this.name = wK, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != VK ? (this._camera = VK, this._scene = VK.wiK(), VK.attachPostProcess(this), this._engine = this._scene.RY(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : vK && (this._engine = vK, this._engine.postProcesses.push(this)), this._options = HK, this.renderTargetSamplingMode = rK || 1, this._reusable = sK || !1, this._textureType = tK, this._textureFormat = qK, this._shaderLanguage = gK || 0, this._samplers = AK || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = iK, this._vertexUrl = RK, this._parameters = pK || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = hK || [], this._indexParameters = PK, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const wK = [];
              this._gatherImports(this._engine.isWebGPU && !KK.ForceGLSL, wK), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(uK, jK, IK, wK)
            }
          }
          _gatherImports() {
            let KK = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? KK.push(Promise.all([iK.e(398).then((() => iK(67010)))])) : KK.push(Promise.all([iK.e(399).then((() => iK(67018)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          RY() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(KK) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = KK, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new WK.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pK = arguments.length > 3 ? arguments[3] : void 0,
              aK = arguments.length > 4 ? arguments[4] : void 0,
              AK = arguments.length > 5 ? arguments[5] : void 0,
              XK = arguments.length > 6 ? arguments[6] : void 0,
              VK = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(KK, wK, iK, pK, aK, AK, XK, VK), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let aK = 0; aK < this._textureCache.length; aK++)
              if (this._textureCache[aK].texture.width === KK.width && this._textureCache[aK].texture.height === KK.height && this._textureCache[aK].postProcessChannel === iK && this._textureCache[aK].texture._generateDepthBuffer === wK.generateDepthBuffer && this._textureCache[aK].texture.samples === wK.samples) return this._textureCache[aK].texture;
            const pK = this._engine.createRenderTargetTexture(KK, wK);
            return this._textureCache.push({
              texture: pK,
              postProcessChannel: iK,
              lastUsedRenderId: -1
            }), pK
          }
          _flushTextureCache() {
            const KK = this._renderId;
            for (let wK = this._textureCache.length - 1; wK >= 0; wK--)
              if (KK - this._textureCache[wK].lastUsedRenderId > 100) {
                let KK = !1;
                for (let iK = 0; iK < this._textures.length; iK++)
                  if (this._textures.data[iK] === this._textureCache[wK].texture) {
                    KK = !0;
                    break
                  } KK || (this._textureCache[wK].texture.dispose(), this._textureCache.splice(wK, 1))
              }
          }
          resize(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = KK, this.height = wK;
            let AK = null;
            if (iK)
              for (let rK = 0; rK < iK._postProcesses.length; rK++)
                if (null !== iK._postProcesses[rK]) {
                  AK = iK._postProcesses[rK];
                  break
                } const XK = {
                width: this.width,
                height: this.height
              },
              VK = {
                generateMipMaps: pK,
                generateDepthBuffer: aK || AK === this,
                generateStencilBuffer: (aK || AK === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(XK, VK, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(XK, VK, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let KK;
            if (this._shareOutputWithPostProcess) KK = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) KK = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let wK;
              KK = this.inputTexture;
              for (let iK = 0; iK < this._textureCache.length; iK++)
                if (this._textureCache[iK].texture === KK) {
                  wK = this._textureCache[iK];
                  break
                } wK && (wK.lastUsedRenderId = this._renderId)
            }
            return KK
          }
          activate(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iK = arguments.length > 2 ? arguments[2] : void 0;
            const aK = null === KK || void 0 !== KK.cameraRigMode ? KK || this._camera : null,
              AK = aK?.wiK() ?? KK,
              XK = AK.RY(),
              VK = XK.getCaps().maxTextureSize,
              rK = (wK ? wK.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              QK = (wK ? wK.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let WK = this._options.width || rK,
              UK = this._options.height || QK;
            const vK = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let sK = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const KK = XK.currentViewport;
                KK && (WK *= KK.width, UK *= KK.height)
              }(vK || this.alwaysForcePOT) && (this._options.width || (WK = XK.needPOTTextures ? (0, pK.h)(WK, VK, this.scaleMode) : WK), this._options.height || (UK = XK.needPOTTextures ? (0, pK.h)(UK, VK, this.scaleMode) : UK)), this.width === WK && this.height === UK && (sK = this._getTarget()) || this.resize(WK, UK, aK, vK, iK), this._textures.forEach((KK => {
                KK.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(KK, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return sK || (sK = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(rK / WK, QK / UK), this._engine.bindFramebuffer(sK, 0, rK, QK, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(sK, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(aK), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : AK.clearColor, AK._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), sK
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
            let KK;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.RY().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), KK = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", KK?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let KK = this._textureCache.length - 1; KK >= 0; KK--) this._textureCache[KK].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(KK) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = KK.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(KK) {
            let wK;
            if (KK = KK || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (wK = this._parentContainer.postProcesses.indexOf(this), wK > -1 && this._parentContainer.postProcesses.splice(wK, 1), this._parentContainer = null), wK = this._engine.postProcesses.indexOf(this), -1 !== wK && this._engine.postProcesses.splice(wK, 1), this.iiK.notifyObservers(), KK) {
              if (KK.detachPostProcess(this), wK = KK._postProcesses.indexOf(this), 0 === wK && KK._postProcesses.length > 0) {
                const KK = this._camera._getFirstPostProcess();
                KK && KK.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const KK = jK.b.Serialize(this),
              wK = this.getCamera() || this._scene && this._scene.activeCamera;
            return KK.customType = "BABYLON." + this.getClassName(), KK.cameraId = wK ? wK.id : null, KK.reusable = this._reusable, KK.textureType = this._textureType, KK.fragmentUrl = this._fragmentUrl, KK.parameters = this._parameters, KK.samplers = this._samplers, KK.uniformBuffers = this._uniformBuffers, KK.options = this._options, KK.defines = this._postProcessDefines, KK.textureFormat = this._textureFormat, KK.vertexUrl = this._vertexUrl, KK.indexParameters = this._indexParameters, KK
          }
          clone() {
            const wK = this.serialize();
            wK._engine = this._engine, wK.cameraId = null;
            const iK = KK.Parse(wK, this._scene, "");
            return iK ? (iK.onActivateObservable = this.onActivateObservable.clone(), iK.onSizeChangedObservable = this.onSizeChangedObservable.clone(), iK.onApplyObservable = this.onApplyObservable.clone(), iK.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), iK.onAfterRenderObservable = this.onAfterRenderObservable.clone(), iK._prePassEffectConfiguration = this._prePassEffectConfiguration, iK) : null
          }
          static Parse(KK, wK, iK) {
            const pK = (0, tK.c)(KK.customType);
            if (!pK || !pK._Parse) return null;
            const aK = wK ? wK.getCameraById(KK.cameraId) : null;
            return pK._Parse(KK, aK, wK, iK)
          }
          static _Parse(wK, iK, pK, aK) {
            return jK.b.Parse((() => new KK(wK.name, wK.fragmentUrl, wK.parameters, wK.samplers, wK.options, iK, wK.renderTargetSamplingMode, wK._engine, wK.reusable, wK.defines, wK.textureType, wK.vertexUrl, wK.indexParameters, !1, wK.textureFormat)), wK, pK, aK)
          }
        }, (() => {
          const iK = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          wK = [(0, sK.F)()], AK = [(0, sK.F)()], XK = [(0, sK.F)()], VK = [(0, sK.F)()], rK = [(0, sK.F)()], vK = [(0, sK.r)()], RK = [(0, sK.F)()], PK = [(0, sK.F)()], uK = [(0, sK.F)()], qK = [(0, sK.F)()], gK = [(0, sK.F)()], IK = [(0, sK.F)()], LK = [(0, sK.F)()], HK = [(0, sK.F)()], hK = [(0, sK.F)("samples")], NK = [(0, sK.F)()], (0, QK.e)(KK, null, AK, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: KK => "name" in KK,
              get: KK => KK.name
            },
            metadata: iK
          }, null, bK), (0, QK.e)(KK, null, uK, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: KK => "alphaMode" in KK,
              get: KK => KK.alphaMode
            },
            metadata: iK
          }, null, bK), (0, QK.e)(null, null, wK, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: KK => "uniqueId" in KK,
              get: KK => KK.uniqueId,
              set: (KK, wK) => {
                KK.uniqueId = wK
              }
            },
            metadata: iK
          }, CK, DK), (0, QK.e)(null, null, XK, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: KK => "width" in KK,
              get: KK => KK.width,
              set: (KK, wK) => {
                KK.width = wK
              }
            },
            metadata: iK
          }, JK, MK), (0, QK.e)(null, null, VK, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: KK => "height" in KK,
              get: KK => KK.height,
              set: (KK, wK) => {
                KK.height = wK
              }
            },
            metadata: iK
          }, OK, dK), (0, QK.e)(null, null, rK, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: KK => "renderTargetSamplingMode" in KK,
              get: KK => KK.renderTargetSamplingMode,
              set: (KK, wK) => {
                KK.renderTargetSamplingMode = wK
              }
            },
            metadata: iK
          }, fK, eK), (0, QK.e)(null, null, vK, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: KK => "clearColor" in KK,
              get: KK => KK.clearColor,
              set: (KK, wK) => {
                KK.clearColor = wK
              }
            },
            metadata: iK
          }, oK, FK), (0, QK.e)(null, null, RK, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: KK => "autoClear" in KK,
              get: KK => KK.autoClear,
              set: (KK, wK) => {
                KK.autoClear = wK
              }
            },
            metadata: iK
          }, ZK, xK), (0, QK.e)(null, null, PK, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: KK => "forceAutoClearInAlphaMode" in KK,
              get: KK => KK.forceAutoClearInAlphaMode,
              set: (KK, wK) => {
                KK.forceAutoClearInAlphaMode = wK
              }
            },
            metadata: iK
          }, yK, zK), (0, QK.e)(null, null, qK, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: KK => "alphaConstants" in KK,
              get: KK => KK.alphaConstants,
              set: (KK, wK) => {
                KK.alphaConstants = wK
              }
            },
            metadata: iK
          }, SK, mK), (0, QK.e)(null, null, gK, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: KK => "enablePixelPerfectMode" in KK,
              get: KK => KK.enablePixelPerfectMode,
              set: (KK, wK) => {
                KK.enablePixelPerfectMode = wK
              }
            },
            metadata: iK
          }, TK, GK), (0, QK.e)(null, null, IK, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: KK => "forceFullscreenViewport" in KK,
              get: KK => KK.forceFullscreenViewport,
              set: (KK, wK) => {
                KK.forceFullscreenViewport = wK
              }
            },
            metadata: iK
          }, EK, kK), (0, QK.e)(null, null, LK, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: KK => "scaleMode" in KK,
              get: KK => KK.scaleMode,
              set: (KK, wK) => {
                KK.scaleMode = wK
              }
            },
            metadata: iK
          }, lK, nK), (0, QK.e)(null, null, HK, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: KK => "alwaysForcePOT" in KK,
              get: KK => KK.alwaysForcePOT,
              set: (KK, wK) => {
                KK.alwaysForcePOT = wK
              }
            },
            metadata: iK
          }, BK, Kw), (0, QK.e)(null, null, hK, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: KK => "_samples" in KK,
              get: KK => KK._samples,
              set: (KK, wK) => {
                KK._samples = wK
              }
            },
            metadata: iK
          }, ww, iw), (0, QK.e)(null, null, NK, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: KK => "adaptScaleToCurrentViewport" in KK,
              get: KK => KK.adaptScaleToCurrentViewport,
              set: (KK, wK) => {
                KK.adaptScaleToCurrentViewport = wK
              }
            },
            metadata: iK
          }, pw, aw), iK && Object.defineProperty(KK, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iK
          })
        })(), KK
      })(),
      uK = !1;

    function YK() {
      uK || (uK = !0, RK.e.prototype.setTextureFromPostProcess = function(KK, wK, iK) {
        let pK = null;
        wK && (wK._forcedOutputTexture ? pK = wK._forcedOutputTexture : wK._textures.data[wK._currentRenderTextureInd] && (pK = wK._textures.data[wK._currentRenderTextureInd])), this._bindTexture(KK, pK?.texture ?? null, iK)
      }, RK.e.prototype.setTextureFromPostProcessOutput = function(KK, wK, iK) {
        this._bindTexture(KK, wK?._outputTexture?.texture ?? null, iK)
      }, vK.d.prototype.setTextureFromPostProcess = function(KK, wK) {
        this._engine.setTextureFromPostProcess(this._samplers[KK], wK, KK)
      }, vK.d.prototype.setTextureFromPostProcessOutput = function(KK, wK) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[KK], wK, KK)
      }, (0, tK.g)("BABYLON.PostProcess", PK))
    }
    var qK = iK(43770),
      gK = iK(55738),
      IK = iK(44073),
      LK = iK(44059),
      HK = iK(44089),
      hK = iK(43904),
      NK = iK(43811),
      bK = iK(44133);
    class CK {
      get renderList() {
        return this._renderList
      }
      set renderList(KK) {
        this._renderList !== KK && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), KK && (this._unObserveRenderList = (0, hK.l)(KK, this._renderListHasChanged)), this._renderList = KK)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(KK) {
        KK !== this._disableImageProcessing && (this._disableImageProcessing = KK, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(KK) {
        this._disableDepthPrePass = KK, this._renderingManager.disableDepthPrePass = KK
      }
      get name() {
        return this._name
      }
      set name(KK) {
        if (this._name !== KK) {
          if (this._name = KK, this._sceneUBOs)
            for (let KK = 0; KK < this._sceneUBOs.length; ++KK) this._sceneUBOs[KK].name = `Scene ubo #${KK} for ${this.name}`;
          if (this._scene)
            for (let KK = 0; KK < this._renderPassIds.length; ++KK) {
              const wK = this._renderPassIds[KK];
              this._engine._renderPassNames[wK] = `${this._name}#${KK}`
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
      setMaterialForRendering(KK, wK) {
        let iK;
        iK = Array.isArray(KK) ? KK : [KK];
        for (let pK = 0; pK < iK.length; ++pK)
          for (let KK = 0; KK < this.options.numPasses; ++KK) {
            let aK = iK[pK];
            iK[pK].isAnInstance && (aK = iK[pK].sourceMesh), aK.setMaterialForRenderPass(this._renderPassIds[KK], void 0 !== wK ? Array.isArray(wK) ? wK[KK] : wK : void 0)
          }
      }
      _freezeActiveMeshes(KK) {
        this._freezeActiveMeshesCancel = (0, NK.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, KK)
            for (let KK = 0; KK < this._activeMeshes.length; KK++) this._activeMeshes.data[KK]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((KK, wK) => {
          this._freezeActiveMeshesCancel = null, wK ? (qK.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), KK && qK.d.Error(KK)) : (qK.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), KK && (qK.d.Error(KK), KK.stack && qK.d.Error(KK.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let KK = 0; KK < this._activeMeshes.length; KK++) this._activeMeshes.data[KK]._unFreeze();
        this._isFrozen = !1
      }
      constructor(KK, wK, iK) {
        this._unObserveRenderList = null, this._renderListHasChanged = (KK, wK) => {
          const iK = this._renderList ? this._renderList.length : 0;
          if (0 === wK && iK > 0 || 0 === iK)
            for (const pK of this._scene.meshes) pK._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new UK.c, this.onAfterRenderObservable = new UK.c, this.onBeforeRenderingManagerRenderObservable = new UK.c, this.onAfterRenderingManagerRenderObservable = new UK.c, this.onInitRenderingObservable = new UK.c, this.onFinishRenderingObservable = new UK.c, this.onFastPathRenderObservable = new UK.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new WK.f(256), this._activeBoundingBoxes = new WK.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = KK, this._scene = wK, this._engine = this._scene.RY(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...iK
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new HK.d(wK), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const KK of this._scene.lights) KK.getTypeID() === bK.c.LIGHTTYPEID_CLUSTERED_CONTAINER && KK.isSupported && KK._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let KK = 0; KK < this.options.numPasses; ++KK) this._engine.releaseRenderPassId(this._renderPassIds[KK]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let KK = 0; KK < this.options.numPasses; ++KK) this._renderPassIds[KK] = this._engine.createRenderPassId(`${this.name}#${KK}`)
      }
      _createSceneUBO(KK, wK) {
        const iK = this._scene.RY(),
          pK = new LK.b(iK, void 0, wK, KK, void 0, !1);
        return pK.addUniform("viewProjection", 16), wK && pK.addUniform("viewProjectionR", 16), pK.addUniform("view", 16), pK.addUniform("projection", 16), pK.addUniform("vEyePosition", 4), pK.addUniform("inverseProjection", 16), pK
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const KK = this._engine._currentRenderTarget,
          wK = !(!KK || !KK.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const KK = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${KK} for ${this.name}`, wK)), this._sceneUBOIsMultiview.push(wK)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== wK && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, wK), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = wK);
        const iK = this._sceneUBOs[this._currentSceneUBOIndex++];
        return iK.unbindEffect(), iK
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(KK) {
        this._refreshRate = KK, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(KK, wK) {
        this.prepareRenderList(), this.initRender(KK, wK);
        const iK = this._checkReadiness();
        return this.finishRender(), iK
      }
      prepareRenderList() {
        const KK = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let wK = 0; wK < this._waitingRenderList.length; wK++) {
              const iK = this._waitingRenderList[wK],
                pK = KK.getMeshById(iK);
              pK && this.renderList.push(pK)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const KK = this._scene.meshes;
          for (let wK = 0; wK < KK.length; wK++) {
            const iK = KK[wK];
            this.renderListPredicate(iK) && this.renderList.push(iK)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(KK, wK) {
        const iK = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), iK && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(iK.getViewMatrix(), iK.getProjectionMatrix(!0)), this._scene._activeCamera = iK, this._engine.setViewport(iK.rigParent ? iK.rigParent.viewport : iK.viewport, KK, wK)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const KK = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (KK.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), KK._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== KK.activeCamera && KK.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), KK.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[KK], this.onBeforeRenderObservable.notifyObservers(KK);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(KK);
        else {
          const wK = this._prepareRenderingManager(KK),
            iK = this._scene.getOutlineRenderer?.(),
            pK = iK?.enabled;
          iK && (iK.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(KK), this._renderingManager.render(this.customRenderFunction, wK, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(KK), iK && (iK.enabled = pK)
        }
        wK || this.onAfterRenderObservable.notifyObservers(KK), this._engine.currentRenderPassId = iK
      }
      _checkReadiness() {
        const KK = this._scene,
          wK = this._engine.currentRenderPassId;
        let iK = !0;
        KK.getViewMatrix() || KK.updateTransformMatrix();
        const pK = this.options.numPasses;
        for (let aK = 0; aK < pK && iK; aK++) {
          const wK = this.renderList ? this.renderList : KK.frameGraph ? KK.meshes : KK.getActiveMeshes().data,
            AK = this.renderList || KK.frameGraph ? wK.length : KK.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[aK], this.onBeforeRenderObservable.notifyObservers(aK);
          let XK = null,
            VK = AK;
          this.getCustomRenderList && (XK = this.getCustomRenderList(aK, wK, AK), XK && (VK = XK.length)), XK || (XK = wK), this.options.doNotChangeAspectRatio || KK.updateTransformMatrix(!0);
          for (let KK = 0; KK < VK && iK; ++KK) {
            const wK = XK[KK];
            if (!wK.isEnabled() || wK.isBlocked || !wK.isVisible || !wK.piK) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(wK, this.refreshRate, !0)) {
                iK = !1;
                continue
              }
            } else if (!wK.isReady(!0)) {
              iK = !1;
              continue
            }
            let pK = wK._edgesRenderer,
              aK = wK.hasThinInstances;
            if (wK.isAnInstance) {
              const KK = wK.sourceMesh;
              KK.edgesShareWithInstances && KK._edgesRenderer?.isEnabled && (pK = KK._edgesRenderer, aK = !0)
            } else wK.hasInstances && wK.edgesShareWithInstances && (aK = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && pK?.isEnabled && (pK.isReady(aK) || (iK = !1))
          }
          if (this.renderParticles && KK.particlesEnabled) {
            const wK = this.particleSystemList || KK.particleSystems;
            for (const KK of wK) KK.isReady() || (iK = !1)
          }
          if (this.renderSprites && KK.spritesEnabled) {
            const wK = this.spriteManagerList || KK.spriteManagers;
            if (wK)
              for (const pK of wK) KK.activeCamera && 0 === (pK.layerMask & KK.activeCamera.layerMask) || pK.isReady && !pK.isReady() && (iK = !1)
          }
          this.onAfterRenderObservable.notifyObservers(aK), pK > 1 && (KK.incrementRenderId(), KK.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = wK, iK
      }
      _prepareRenderingManager() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this._scene;
        let pK, aK, AK = null;
        const XK = this.renderList ? this.renderList : iK.frameGraph ? iK.meshes : iK.getActiveMeshes().data,
          VK = this.renderList || iK.frameGraph ? XK.length : iK.getActiveMeshes().length;
        if (this.getCustomRenderList && (AK = this.getCustomRenderList(KK, XK, VK)), AK) pK = AK.length, aK = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !wK && !this._engine.isWebGPU) return XK;
          this._defaultRenderListPrepared = !0, AK = XK, pK = VK, aK = !this.renderList || this.forceLayerMaskCheck
        }
        const rK = iK.activeCamera,
          QK = this.cameraForLOD ?? rK,
          WK = iK.getBoundingBoxRenderer?.();
        if (iK._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && WK) {
            WK.reset();
            for (let KK = 0; KK < this._activeBoundingBoxes.length; KK++) {
              const wK = this._activeBoundingBoxes.data[KK];
              WK.renderList.push(wK)
            }
          }
          return AK
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), WK && WK.reset(), this.renderMeshes) {
          const KK = iK.getRenderId(),
            wK = iK.getFrameId();
          for (let XK = 0; XK < pK; XK++) {
            const pK = AK[XK];
            if (pK && !pK.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(pK, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!pK.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let AK, XK;
              if (QK) {
                const KK = pK._internalAbstractMeshDataInfo._currentLOD.get(QK);
                KK && KK[1] === wK ? AK = KK[0] : (AK = iK.customLODSelector ? iK.customLODSelector(pK, QK) : pK.getLOD(QK), KK ? (KK[0] = AK, KK[1] = wK) : pK._internalAbstractMeshDataInfo._currentLOD.set(QK, [AK, wK]))
              } else AK = pK;
              if (!AK) continue;
              if (AK !== pK && 0 !== AK.billboardMode && AK.computeWorldMatrix(), AK._preActivateForIntermediateRendering(KK), XK = !(!aK || !rK) && 0 === (pK.layerMask & rK.layerMask), pK.isEnabled() && pK.isVisible && pK.piK && !XK) {
                if (this._activeMeshes.push(pK), AK._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, AK !== pK && AK._activate(KK, !0), this.enableBoundingBoxRendering && WK && WK._preActiveMesh(pK), pK._activate(KK, !0) && pK.piK.length) {
                  pK.isAnInstance ? pK._internalAbstractMeshDataInfo._actAsRegularMesh && (AK = pK) : AK._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, AK._internalAbstractMeshDataInfo._isActiveIntermediate = !0, iK._prepareSkeleton(AK);
                  for (let KK = 0; KK < AK.piK.length; KK++) {
                    const wK = AK.piK[KK];
                    this.enableBoundingBoxRendering && WK && WK._evaluateSubMesh(pK, wK), this._renderingManager.dispatch(wK, AK)
                  }
                }
                pK._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && WK && wK)
          for (let UK = 0; UK < WK.renderList.length; UK++) {
            const KK = WK.renderList.data[UK];
            this._activeBoundingBoxes.push(KK)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const KK = this.particleSystemList || iK.particleSystems;
          for (let wK = 0; wK < KK.length; wK++) {
            const iK = KK[wK],
              pK = iK.emitter;
            iK.isStarted() && pK && (!pK.position || pK.isEnabled()) && this._renderingManager.dispatchParticles(iK)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return AK
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(KK, wK, iK, pK)
      }
      setRenderingAutoClearDepthStencil(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(KK, wK, iK, pK), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const KK = new CK(this.name, this._scene, this.options);
        return this.renderList && (KK.renderList = this.renderList.slice(0)), KK
      }
      dispose() {
        const KK = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          wK = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let iK = 0; iK < wK; iK++) {
          const wK = KK[iK];
          wK && void 0 !== wK.getMaterialForRenderPass(this.renderPassId) && wK.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const iK of this._sceneUBOs) iK.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === CK.REFRESHRATE_RENDER_ONCE && (this.refreshRate = CK.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    CK.REFRESHRATE_RENDER_ONCE = 0, CK.REFRESHRATE_RENDER_ONEVERYFRAME = 1, CK.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var DK = iK(43799);
    class JK extends gK.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(KK) {
        this._objectRenderer.renderListPredicate = KK
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(KK) {
        this._objectRenderer.renderList = KK
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(KK) {
        this._objectRenderer.particleSystemList = KK
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(KK) {
        this._objectRenderer.getCustomRenderList = KK
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(KK) {
        this._objectRenderer.renderParticles = KK
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(KK) {
        this._objectRenderer.renderSprites = KK
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(KK) {
        this._objectRenderer.enableBoundingBoxRendering = KK
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(KK) {
        this._objectRenderer.enableOutlineRendering = KK
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(KK) {
        this._objectRenderer.forceLayerMaskCheck = KK
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(KK) {
        this._objectRenderer.activeCamera = KK
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(KK) {
        this._objectRenderer.cameraForLOD = KK
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(KK) {
        this._objectRenderer.disableImageProcessing = KK
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(KK) {
        this._objectRenderer.customIsReadyFunction = KK
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(KK) {
        this._objectRenderer.customRenderFunction = KK
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(KK) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(KK)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(KK) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(KK)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(KK) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(KK)
      }
      set onClear(KK) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(KK)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(KK) {
        this._objectRenderer._waitingRenderList = KK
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
      setMaterialForRendering(KK, wK) {
        this._objectRenderer.setMaterialForRendering(KK, wK)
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
      set boundingBoxSize(KK) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(KK)) return;
        this._boundingBoxSize = KK;
        const wK = this.wiK();
        wK && wK.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(KK, wK, iK) {
        let pK, AK, XK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          VK = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          rK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          QK = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          WK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : gK.d.TRILINEAR_SAMPLINGMODE,
          vK = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          sK = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          jK = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          tK = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          RK = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          cK = arguments.length > 13 ? arguments[13] : void 0,
          PK = arguments.length > 14 ? arguments[14] : void 0,
          uK = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          YK = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          IK = !0,
          LK = !1;
        if ("object" === typeof XK) {
          const KK = XK;
          XK = !!KK.generateMipMaps, VK = KK.doNotChangeAspectRatio ?? !0, rK = KK.type ?? 0, QK = !!KK.isCube, WK = KK.samplingMode ?? gK.d.TRILINEAR_SAMPLINGMODE, vK = KK.generateDepthBuffer ?? !0, sK = !!KK.generateStencilBuffer, jK = !!KK.isMulti, tK = KK.format ?? 5, RK = !!KK.delayAllocation, cK = KK.samples, PK = KK.creationFlags, uK = !!KK.noColorAttachment, YK = !!KK.useSRGBBuffer, pK = KK.colorAttachment, IK = KK.gammaSpace ?? IK, AK = KK.existingObjectRenderer, LK = !!KK.enableClusteredLights
        }
        if (super(null, iK, !XK, void 0, WK, void 0, void 0, void 0, void 0, tK), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new UK.c, this.onAfterUnbindObservable = new UK.c, this.onClearObservable = new UK.c, this.onResizeObservable = new UK.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = aK.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(iK = this.wiK())) return;
        const HK = this.wiK().RY();
        this._gammaSpace = IK, this._coordinatesMode = gK.d.PROJECTION_MODE, this.name = KK, this.isRenderTarget = !0, this._initialSizeParameter = wK, this._dontDisposeObjectRenderer = !!AK, this._processSizeParameter(wK), this._objectRenderer = AK ?? new CK(KK, iK, {
          numPasses: QK ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: VK,
          enableClusteredLights: LK
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const KK = this._scene;
          if (!this._disableEngineStages)
            for (const wK of KK._beforeRenderTargetClearStage) wK.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HK) : this.skipInitialClear || HK.clear(this.clearColor ?? KK.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || KK.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const wK of KK._beforeRenderTargetDrawStage) wK.action(this, this._currentFaceIndex, this._currentLayer);
          HK._debugPushGroup && HK._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (HK._debugPopGroup && HK._debugPopGroup(), !this._disableEngineStages)
            for (const wK of this._scene._afterRenderTargetDrawStage) wK.action(this, this._currentFaceIndex, this._currentLayer);
          const KK = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const wK of this._scene._afterRenderTargetPostProcessStage) wK.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = KK), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), HK) : qK.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HK) : this.skipInitialClear || HK.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = HK.onResizeObservable.add((() => {})), this._generateMipMaps = !!XK, this._doNotChangeAspectRatio = VK, jK || (this._renderTargetOptions = {
          generateMipMaps: XK,
          type: rK,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: vK,
          generateStencilBuffer: sK,
          samples: cK,
          creationFlags: PK,
          noColorAttachment: uK,
          useSRGBBuffer: YK,
          colorAttachment: pK,
          label: this.name
        }, this.samplingMode === gK.d.NEAREST_SAMPLINGMODE && (this.wrapU = gK.d.CLAMP_ADDRESSMODE, this.wrapV = gK.d.CLAMP_ADDRESSMODE), RK || (QK ? (this._renderTarget = iK.RY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = gK.d.INVCUBIC_MODE, this._textureMatrix = aK.e.Identity()) : this._renderTarget = iK.RY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== cK && (this.samples = cK)))
      }
      createDepthStencilTexture() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          AK = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(KK, wK, iK, pK, aK, AK)
      }
      _processSizeParameter(KK) {
        if (KK.ratio) {
          this._sizeRatio = KK.ratio;
          const wK = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(wK.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(wK.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = KK
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(KK) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(KK))
      }
      addPostProcess(KK) {
        if (!this._postProcessManager) {
          const KK = this.wiK();
          if (!KK) return;
          this._postProcessManager = new IK.e(KK), this._postProcesses = new Array
        }
        this._postProcesses.push(KK), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (KK)
            for (const KK of this._postProcesses) KK.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(KK) {
        if (!this._postProcesses) return;
        const wK = this._postProcesses.indexOf(KK); - 1 !== wK && (this._postProcesses.splice(wK, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(KK) {
        this._objectRenderer.refreshRate = KK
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
        const KK = this._size.layers;
        if (KK) return KK;
        const wK = this._size.depth;
        return wK || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(KK) {
        const wK = Math.max(1, this.getRenderSize() * KK);
        this.resize(wK)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(KK) {
        const wK = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const iK = this.wiK();
        iK && (this._processSizeParameter(KK), this._renderTarget = wK ? iK.RY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : iK.RY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(KK, wK)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => iK(55753))).then((KK => this._dumpTools = KK))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const KK = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), KK
      }
      _render() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = this.wiK();
        if (!iK) return;
        void 0 !== this.useCameraPostProcesses && (KK = this.useCameraPostProcesses);
        const pK = iK.RY();
        if (pK._debugPushGroup && pK._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let aK = 0; aK < 6; aK++) this._renderToTarget(aK, KK, wK), iK.incrementRenderId(), iK.resetCachedMaterial();
          else this._renderToTarget(0, KK, wK);
        else
          for (let aK = 0; aK < this.getRenderLayers(); aK++) this._renderToTarget(0, KK, wK, aK), iK.incrementRenderId(), iK.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), pK._debugPopGroup && pK._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(KK, wK) {
        const iK = KK * wK,
          aK = (0, pK.p)(iK + 16384 / (128 + iK));
        return Math.min((0, pK.e)(KK), aK)
      }
      _bindFrameBuffer() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iK = this.wiK();
        if (!iK) return;
        const pK = iK.RY();
        this._renderTarget && pK.bindFramebuffer(this._renderTarget, this.isCube ? KK : void 0, void 0, void 0, this.ignoreCameraViewport, 0, wK)
      }
      _unbindFrameBuffer(KK, wK) {
        this._renderTarget && KK.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(wK)
        }))
      }
      _prepareFrame(KK, wK, iK, pK) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(wK, iK) : pK && KK.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(wK, iK)
      }
      _renderToTarget(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aK = this.wiK();
        if (!aK) return;
        const AK = aK.RY();
        this._currentFaceIndex = KK, this._currentLayer = pK, this._currentUseCameraPostProcess = wK, this._currentDumpForDebug = iK, this._prepareFrame(aK, KK, pK, wK), this._objectRenderer.render(KK + pK, !0), this._unbindFrameBuffer(AK, KK), this._texture && this.isCube && 5 === KK && AK.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(KK, wK, iK, pK)
      }
      setRenderingAutoClearDepthStencil(KK, wK) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(KK, wK)
      }
      clone() {
        const KK = this.getSize(),
          wK = new JK(this.name, KK, this.wiK(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return wK.hasAlpha = this.hasAlpha, wK.level = this.level, wK.coordinatesMode = this.coordinatesMode, this.renderList && (wK.renderList = this.renderList.slice(0)), wK
      }
      serialize() {
        if (!this.name) return null;
        const KK = super.serialize();
        if (KK.renderTargetSize = this.getRenderSize(), KK.renderList = [], this.renderList)
          for (let wK = 0; wK < this.renderList.length; wK++) KK.renderList.push(this.renderList[wK].id);
        return KK
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.wiK().RY().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const KK = this.wiK();
        if (!KK) return;
        let wK = KK.customRenderTargets.indexOf(this);
        wK >= 0 && KK.customRenderTargets.splice(wK, 1);
        for (const iK of KK.cameras) wK = iK.customRenderTargets.indexOf(this), wK >= 0 && iK.customRenderTargets.splice(wK, 1);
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
    JK.REFRESHRATE_RENDER_ONCE = CK.REFRESHRATE_RENDER_ONCE, JK.REFRESHRATE_RENDER_ONEVERYFRAME = CK.REFRESHRATE_RENDER_ONEVERYFRAME, JK.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = CK.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(JK.prototype, "noPrePassRenderer") || Object.defineProperty(JK.prototype, "noPrePassRenderer", (0, DK.i)("RenderTargetTexture", "noPrePassRenderer"));
    var MK = iK(43756);
    class OK extends cK.g {
      _gatherImports(KK, wK) {
        KK ? (this._webGPUReady = !0, wK.push(Promise.all([iK.e(406).then((() => iK(67075)))]))) : wK.push(Promise.all([iK.e(407).then((() => iK(67084)))])), super._gatherImports(KK, wK)
      }
      constructor(KK) {
        let wK = arguments.length > 2 ? arguments[2] : void 0;
        const iK = {
          name: KK,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || MK.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: OK.FragmentUrl,
          ...wK
        };
        iK.engine || (iK.engine = MK.c.LastCreatedEngine), super(iK)
      }
    }
    OK.FragmentUrl = "pass";
    class dK extends cK.g {
      _gatherImports(KK, wK) {
        KK ? (this._webGPUReady = !0, wK.push(Promise.all([iK.e(408).then((() => iK(67086)))]))) : wK.push(Promise.all([iK.e(409).then((() => iK(67091)))])), super._gatherImports(KK, wK)
      }
      constructor(KK) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: KK,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || MK.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: dK.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(KK) {
        if (!(KK < 0 || KK > 5)) switch (this._face = KK, this._face) {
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
    dK.FragmentUrl = "passCube";
    (() => {
      var KK;
      let wK, iK = PK,
        pK = [];
      KK = class extends iK {
        get face() {
          return this._effectWrapper.face
        }
        set face(KK) {
          this._effectWrapper.face = KK
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(KK, wK) {
          let iK = arguments.length > 4 ? arguments[4] : void 0;
          const aK = {
            size: "number" === typeof wK ? wK : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: iK,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...wK
          };
          super(KK, OK.FragmentUrl, {
            effectWrapper: "number" !== typeof wK && wK.effectWrapper ? void 0 : new dK(KK, iK, aK),
            ...aK
          }), (0, QK.g)(this, pK)
        }
        static _Parse(wK, iK, pK, aK) {
          return jK.b.Parse((() => new KK(wK.name, wK.options, iK, wK.renderTargetSamplingMode, wK._engine, wK.reusable)), wK, pK, aK)
        }
      }, (() => {
        const aK = "function" === typeof Symbol && Symbol.metadata ? Object.create(iK[Symbol.metadata] ?? null) : void 0;
        wK = [(0, sK.F)()], (0, QK.e)(KK, null, wK, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: KK => "face" in KK,
            get: KK => KK.face
          },
          metadata: aK
        }, null, pK), aK && Object.defineProperty(KK, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aK
        })
      })()
    })();
    var fK = iK(44002);
    fK.i, fK.c;
    iK(55753);
    var eK = iK(43999);
    const oK = "image/png",
      FK = [134, 22, 135, 150, 246, 214, 150, 54];

    function ZK(KK) {
      const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
      let iK = 0;
      for (let XK = 0; XK < FK.length; XK++)
        if (wK.getUint8(iK++) !== FK[XK]) return qK.d.Error("Not a babylon environment map"), null;
      let pK, aK = "";
      for (; pK = wK.getUint8(iK++);) aK += String.fromCharCode(pK);
      let AK = JSON.parse(aK);
      return AK = xK(AK), AK.binaryDataPosition = iK, AK.specular && (AK.specular.lodGenerationScale = AK.specular.lodGenerationScale || .8), AK
    }

    function xK(KK) {
      if (KK.version > 2) throw new Error(`Unsupported babylon environment map version "${KK.version}". Latest supported version is "2".`);
      return 2 === KK.version ? KK : KK = {
        ...KK,
        version: 2,
        imageType: oK
      }
    }

    function yK(KK, wK) {
      const iK = (wK = xK(wK)).specular;
      let pK = Math.log2(wK.width);
      if (pK = Math.round(pK) + 1, iK.mipmaps.length !== 6 * pK) throw new Error(`Unsupported specular mipmaps number "${iK.mipmaps.length}"`);
      const aK = new Array(pK);
      for (let AK = 0; AK < pK; AK++) {
        aK[AK] = new Array(6);
        for (let pK = 0; pK < 6; pK++) {
          const XK = iK.mipmaps[6 * AK + pK];
          aK[AK][pK] = new Uint8Array(KK.buffer, KK.byteOffset + wK.binaryDataPosition + XK.position, XK.length)
        }
      }
      return aK
    }

    function zK(KK, wK) {
      wK = xK(wK);
      const iK = new Array(6),
        pK = wK.irradiance?.irradianceTexture;
      if (pK) {
        if (6 !== pK.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pK.faces.length}"`);
        for (let aK = 0; aK < 6; aK++) {
          const AK = pK.faces[aK];
          iK[aK] = new Uint8Array(KK.buffer, KK.byteOffset + wK.binaryDataPosition + AK.position, AK.length)
        }
      }
      return iK
    }

    function SK(KK, wK, iK) {
      const pK = (iK = xK(iK)).specular;
      if (!pK) return Promise.resolve([]);
      KK._lodGenerationScale = pK.lodGenerationScale;
      const AK = [],
        XK = yK(wK, iK);
      AK.push(TK(KK, XK, iK.imageType));
      const VK = iK.irradiance?.irradianceTexture;
      if (VK) {
        const pK = zK(wK, iK);
        let XK = null;
        iK.irradiance?.irradianceTexture?.dominantDirection && (XK = aK.o.FromArray(iK.irradiance.irradianceTexture.dominantDirection)), AK.push(GK(KK, pK, VK.size, iK.imageType, XK))
      }
      return Promise.all(AK)
    }
    async function mK(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK) {
      return await new Promise(((UK, vK) => {
        if (iK) {
          const iK = wK.createTexture(null, !0, !0, null, 1, null, (KK => {
            vK(KK)
          }), KK);
          pK?.onEffectCreatedObservable.addOnce((VK => {
            VK.executeWhenCompiled((() => {
              pK.externalTextureSamplerBinding = !0, pK.onApply = pK => {
                pK._bindTexture("textureSampler", iK), pK.setFloat2("scale", 1, wK._features.needsInvertingBitmap && KK instanceof ImageBitmap ? -1 : 1)
              }, wK.scenes.length && (wK.scenes[0].postProcessManager.directRender([pK], QK, !0, AK, XK), wK.restoreDefaultFramebuffer(), iK.dispose(), URL.revokeObjectURL(aK), UK())
            }))
          }))
        } else {
          if (wK._uploadImageToTexture(WK, KK, AK, XK), VK) {
            const iK = rK[XK];
            iK && wK._uploadImageToTexture(iK._texture, KK, AK, 0)
          }
          UK()
        }
      }))
    }
    async function TK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oK;
      const pK = KK.RY();
      KK.format = 5, KK.type = 0, KK.generateMipMaps = !0, KK._cachedAnisotropicFilteringLevel = null, pK.updateTextureSamplingMode(3, KK), await EK(KK, wK, !0, iK), KK.isReady = !0
    }
    async function GK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oK,
        aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const AK = KK.RY(),
        XK = new VK.c(AK, 5),
        QK = new rK.c(AK, XK);
      KK._irradianceTexture = QK, QK._dominantDirection = aK, XK.isCube = !0, XK.format = 5, XK.type = 0, XK.generateMipMaps = !0, XK._cachedAnisotropicFilteringLevel = null, XK.generateMipMaps = !0, XK.width = iK, XK.height = iK, AK.updateTextureSamplingMode(3, XK), await EK(XK, [wK], !1, pK), AK.generateMipMapsForCubemap(XK), XK.isReady = !0
    }
    async function EK(KK, wK, aK) {
      let XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oK;
      if (!(0, pK.j)(KK.width)) throw new Error("Texture size must be a power of two");
      const QK = (0, AK.f)(KK.width) + 1,
        WK = KK.RY();
      let UK = !1,
        vK = !1,
        sK = null,
        jK = null,
        tK = null;
      const RK = WK.getCaps();
      RK.textureLOD ? WK._features.supportRenderAndCopyToLodForFloatTextures ? RK.textureHalfFloatRender && RK.textureHalfFloatLinearFiltering ? (UK = !0, KK.type = 2) : RK.textureFloatRender && RK.textureFloatLinearFiltering && (UK = !0, KK.type = 1) : UK = !1 : (UK = !1, vK = aK);
      let cK = 0;
      if (UK) WK.isWebGPU ? (cK = 1, await iK.e(391).then((() => iK(67001)))) : await iK.e(385).then((() => iK(67004))), sK = new PK("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, WK, !1, void 0, KK.type, void 0, null, !1, void 0, cK), KK._isRGBD = !1, KK.invertY = !1, jK = WK.createRenderTargetCubeTexture(KK.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: KK.type,
        format: 5
      });
      else if (KK._isRGBD = !0, KK.invertY = !0, vK) {
        const wK = 3;
        tK = {};
        const iK = KK._lodGenerationScale,
          pK = KK._lodGenerationOffset;
        for (let aK = 0; aK < wK; aK++) {
          const AK = (QK - 1) * iK + pK,
            XK = pK + (AK - pK) * (1 - aK / (wK - 1)),
            UK = Math.round(Math.min(Math.max(XK, 0), AK)),
            vK = new VK.c(WK, 2);
          vK.isCube = !0, vK.invertY = !0, vK.generateMipMaps = !1, WK.updateTextureSamplingMode(2, vK);
          const sK = new rK.c(null);
          switch (sK._isCube = !0, sK._texture = vK, tK[UK] = sK, aK) {
            case 0:
              KK._lodTextureLow = sK;
              break;
            case 1:
              KK._lodTextureMid = sK;
              break;
            case 2:
              KK._lodTextureHigh = sK
          }
        }
      }
      const uK = [];
      for (let iK = 0; iK < wK.length; iK++)
        for (let pK = 0; pK < 6; pK++) {
          const aK = wK[iK][pK],
            AK = (0, eK.j)(aK),
            VK = new Blob([AK], {
              type: XK
            }),
            rK = URL.createObjectURL(VK);
          let QK;
          if (WK._features.forceBitmapOverHTMLImageElement) QK = WK.createImageBitmap(VK, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async wK => await mK(wK, WK, UK, sK, rK, pK, iK, vK, tK, jK, KK)));
          else {
            const wK = new Image;
            wK.src = rK, QK = new Promise(((aK, AK) => {
              wK.onload = () => {
                mK(wK, WK, UK, sK, rK, pK, iK, vK, tK, jK, KK).then((() => aK())).catch((KK => {
                  AK(KK)
                }))
              }, wK.onerror = KK => {
                AK(KK)
              }
            }))
          }
          uK.push(QK)
        }
      if (await Promise.all(uK), wK.length < QK) {
        let iK;
        const pK = Math.pow(2, QK - 1 - wK.length),
          aK = pK * pK * 4;
        switch (KK.type) {
          case 0:
            iK = new Uint8Array(aK);
            break;
          case 2:
            iK = new Uint16Array(aK);
            break;
          case 1:
            iK = new Float32Array(aK)
        }
        for (let AK = wK.length; AK < QK; AK++)
          for (let wK = 0; wK < 6; wK++) WK._uploadArrayBufferViewToTexture(jK?.texture || KK, iK, wK, AK)
      }
      if (jK) {
        const wK = KK._irradianceTexture;
        KK._irradianceTexture = null, WK._releaseTexture(KK), jK._swapAndDie(KK), KK._irradianceTexture = wK
      }
      sK && sK.dispose(), vK && (KK._lodTextureHigh && KK._lodTextureHigh._texture && (KK._lodTextureHigh._texture.isReady = !0), KK._lodTextureMid && KK._lodTextureMid._texture && (KK._lodTextureMid._texture.isReady = !0), KK._lodTextureLow && KK._lodTextureLow._texture && (KK._lodTextureLow._texture.isReady = !0))
    }

    function kK(KK, wK) {
      const iK = (wK = xK(wK)).irradiance;
      if (!iK) return;
      const pK = new XK.c;
      aK.o.FromArrayToRef(iK.x, 0, pK.x), aK.o.FromArrayToRef(iK.y, 0, pK.y), aK.o.FromArrayToRef(iK.z, 0, pK.z), aK.o.FromArrayToRef(iK.xx, 0, pK.xx), aK.o.FromArrayToRef(iK.yy, 0, pK.yy), aK.o.FromArrayToRef(iK.zz, 0, pK.zz), aK.o.FromArrayToRef(iK.yz, 0, pK.yz), aK.o.FromArrayToRef(iK.zx, 0, pK.zx), aK.o.FromArrayToRef(iK.xy, 0, pK.xy), KK._sphericalPolynomial = pK
    }
    var lK = iK(55708);
    let nK = !1;
    class BK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(KK, wK, iK, pK, aK) {
        if (Array.isArray(KK)) return;
        const AK = ZK(KK);
        if (AK) {
          wK.width = AK.width, wK.height = AK.width;
          try {
            nK || (nK = !0, rK.c.prototype._sphericalPolynomialTargetSize = 0, rK.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(rK.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = lK.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((KK => {
                    this._texture._sphericalPolynomial = KK, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(KK) {
                this._texture && (this._texture._sphericalPolynomial = KK)
              },
              enumerable: !0,
              configurable: !0
            })), kK(wK, AK), SK(wK, KK, AK).then((() => {
              wK.isReady = !0, wK.onLoadedObservable.notifyObservers(wK), wK.onLoadedObservable.clear(), pK && pK()
            }), (KK => {
              aK?.("Can not upload environment levels", KK)
            }))
          } catch (XK) {
            aK?.("Can not upload environment file", XK)
          }
        } else aK && aK("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55748: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      g: () => WK
    });
    var pK = iK(44068),
      aK = iK(44156),
      AK = iK(43753),
      XK = iK(43768),
      VK = iK(44205);
    const rK = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class QK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK;
        this._fullscreenViewport = new aK.b(0, 0, 1, 1);
        const iK = wK.positions ?? rK.positions,
          AK = wK.indices ?? rK.indices;
        this.engine = KK, this._vertexBuffers = {
          [pK.k.PositionKind]: new pK.k(KK, iK, pK.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = KK.createIndexBuffer(AK), this._indexBufferLength = AK.length, this._onContextRestoredObserver = KK.onContextRestoredObservable.add((() => {
          this._indexBuffer = KK.createIndexBuffer(AK);
          for (const KK in this._vertexBuffers) {
            this._vertexBuffers[KK]._rebuild()
          }
        }))
      }
      setViewport() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(KK)
      }
      bindBuffers(KK) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, KK)
      }
      applyEffectWrapper(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = wK, this.engine.stencilState.stencilTest = iK, this.engine.enableEffect(KK.drawWrapper), this.bindBuffers(KK.effect), KK.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(KK) {
        return void 0 !== KK.renderTarget
      }
      render(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!KK.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const iK = null === wK ? null : this._isRenderTargetTexture(wK) ? wK.renderTarget : wK;
        iK && this.engine.bindFramebuffer(iK), this.applyEffectWrapper(KK), this.draw(), iK && this.engine.unBindFramebuffer(iK), this.restoreStates()
      }
      dispose() {
        const KK = this._vertexBuffers[pK.k.PositionKind];
        KK && (KK.dispose(), delete this._vertexBuffers[pK.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class WK {
      static RegisterShaderCodeProcessing(KK, wK) {
        wK ? WK._CustomShaderCodeProcessing[KK ?? ""] = wK : delete WK._CustomShaderCodeProcessing[KK ?? ""]
      }
      static _GetShaderCodeProcessing(KK) {
        return WK._CustomShaderCodeProcessing[KK] ?? WK._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(KK) {
        this.options.name = KK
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
      set effect(KK) {
        this._drawWrapper.effect = KK
      }
      constructor(KK) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new AK.c(void 0, !0), this.onApplyObservable = new AK.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...KK,
          name: KK.name || "effectWrapper",
          engine: KK.engine,
          uniforms: KK.uniforms || KK.uniformNames || [],
          uniformNames: void 0,
          samplers: KK.samplers || KK.samplerNames || [],
          samplerNames: void 0,
          attributeNames: KK.attributeNames || ["position"],
          uniformBuffers: KK.uniformBuffers || [],
          defines: KK.defines || "",
          useShaderStore: KK.useShaderStore || !1,
          vertexUrl: KK.vertexUrl || KK.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: KK.fragmentShader || "pass",
          indexParameters: KK.indexParameters,
          blockCompilation: KK.blockCompilation || !1,
          shaderLanguage: KK.shaderLanguage || 0,
          onCompiled: KK.onCompiled || void 0,
          extraInitializations: KK.extraInitializations || void 0,
          extraInitializationsAsync: KK.extraInitializationsAsync || void 0,
          useAsPostProcess: KK.useAsPostProcess ?? !1,
          allowEmptySourceTexture: KK.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), KK.vertexUrl || KK.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new VK.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const wK = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, wK, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pK = arguments.length > 2 ? arguments[2] : void 0,
          aK = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, aK && this._importPromises.push(...aK);
        const AK = this.options.engine.isWebGPU && !WK.ForceGLSL;
        this._gatherImports(AK, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(AK && this._webGPUReady ? iK.e(398).then((() => iK(67010))) : iK.e(399).then((() => iK(67018)))), void 0 !== pK && pK(AK, this._importPromises), AK && this._webGPUReady && (this.options.shaderLanguage = 1), KK || this.updateEffect(wK)
      }
      updateEffect() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pK = arguments.length > 3 ? arguments[3] : void 0,
          aK = arguments.length > 4 ? arguments[4] : void 0,
          AK = arguments.length > 5 ? arguments[5] : void 0,
          VK = arguments.length > 6 ? arguments[6] : void 0,
          rK = arguments.length > 7 ? arguments[7] : void 0;
        const QK = WK._GetShaderCodeProcessing(this.name);
        if (QK?.defineCustomBindings) {
          const pK = wK?.slice() ?? [];
          pK.push(...this.options.uniforms);
          const aK = iK?.slice() ?? [];
          aK.push(...this.options.samplers), KK = QK.defineCustomBindings(this.name, KK, pK, aK), wK = pK, iK = aK
        }
        this.options.defines = KK || "";
        const UK = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let vK;
        vK = this.options.extraInitializationsAsync ? async () => {
          await (UK?.()), await this.options.extraInitializationsAsync()
        }: UK, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: VK ?? this._shaderPath.vertex,
          fragment: rK ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: wK || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: iK || this.options.samplers,
          defines: null !== KK ? KK : "",
          fallbacks: null,
          onCompiled: aK ?? this.options.onCompiled,
          onError: AK ?? null,
          indexParameters: pK || this.options.indexParameters,
          processCodeAfterIncludes: QK?.processCodeAfterIncludes ? (KK, wK) => QK.processCodeAfterIncludes(this.name, KK, wK) : null,
          processFinalCode: QK?.processFinalCode ? (KK, wK) => QK.processFinalCode(this.name, KK, wK) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: vK
        }, this.options.engine) : this._drawWrapper.effect = new XK.d(this._shaderPath, this.options.attributeNames, wK || this.options.uniforms, iK || this.options.samplerNames, this.options.engine, KK, void 0, aK || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, vK), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !KK && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), WK._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.RY().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    WK.ForceGLSL = !1, WK._CustomShaderCodeProcessing = {}
  },
  55708: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK
    });
    var pK = iK(43891),
      aK = iK(43912),
      AK = iK(43886),
      XK = iK(43897),
      VK = iK(43974);
    class rK {
      constructor(KK, wK, iK, pK) {
        this.name = KK, this.worldAxisForNormal = wK, this.worldAxisForFileX = iK, this.worldAxisForFileY = pK
      }
    }
    class QK {
      static _NearestPow2Floor(KK) {
        return KK <= 1 ? 1 : 1 << Math.floor(Math.log2(KK))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(KK) {
        if (!KK.isCube) return null;
        KK.wiK()?.RY().flushFramebuffer();
        const wK = KK.getSize().width,
          iK = KK._sphericalPolynomialTargetSize,
          pK = iK > 0 ? this._NearestPow2Floor(iK) : 0,
          aK = !KK.noMipmap && !0 === KK._texture?.generateMipMaps,
          AK = pK > 0 && pK < wK && aK,
          XK = AK ? Math.max(0, Math.round(Math.log2(wK / pK))) : 0,
          VK = AK ? Math.max(1, Math.floor(wK / Math.pow(2, XK))) : wK,
          rK = KK.readPixels(0, XK, void 0, !1),
          QK = KK.readPixels(1, XK, void 0, !1);
        let WK, UK;
        KK.isRenderTarget ? (WK = KK.readPixels(3, XK, void 0, !1), UK = KK.readPixels(2, XK, void 0, !1)) : (WK = KK.readPixels(2, XK, void 0, !1), UK = KK.readPixels(3, XK, void 0, !1));
        const vK = KK.readPixels(4, XK, void 0, !1),
          sK = KK.readPixels(5, XK, void 0, !1),
          jK = KK.gammaSpace,
          tK = pK > 0 && pK < wK && !AK;
        return new Promise((KK => {
          Promise.all([QK, rK, WK, UK, vK, sK]).then((iK => {
            let [aK, AK, XK, rK, QK, WK] = iK, UK = VK;
            if (tK) {
              const KK = 4;
              aK = this._DownsampleFace(aK, wK, pK, KK), AK = this._DownsampleFace(AK, wK, pK, KK), XK = this._DownsampleFace(XK, wK, pK, KK), rK = this._DownsampleFace(rK, wK, pK, KK), QK = this._DownsampleFace(QK, wK, pK, KK), WK = this._DownsampleFace(WK, wK, pK, KK), UK = pK
            }
            const vK = {
              size: UK,
              right: AK,
              left: aK,
              up: XK,
              down: rK,
              front: QK,
              back: WK,
              format: 5,
              type: aK instanceof Float32Array ? 1 : 0,
              gammaSpace: jK
            };
            KK(this.ConvertCubeMapToSphericalPolynomial(vK))
          }))
        }))
      }
      static _AreaElement(KK, wK) {
        return Math.atan2(KK * wK, Math.sqrt(KK * KK + wK * wK + 1))
      }
      static _DownsampleFace(KK, wK, iK, pK) {
        const aK = KK instanceof Float32Array ? KK : Float32Array.from(KK),
          AK = iK * iK * pK,
          XK = new Float32Array(AK),
          VK = wK / iK,
          rK = 1 / (VK * VK);
        for (let WK = 0; WK < iK; WK++) {
          const KK = Math.floor(WK * VK),
            AK = Math.floor((WK + 1) * VK);
          for (let QK = 0; QK < iK; QK++) {
            const UK = Math.floor(QK * VK),
              vK = Math.floor((QK + 1) * VK),
              sK = (WK * iK + QK) * pK;
            for (let iK = 0; iK < pK; iK++) {
              let VK = 0;
              for (let XK = KK; XK < AK; XK++)
                for (let KK = UK; KK < vK; KK++) VK += aK[(XK * wK + KK) * pK + iK];
              XK[sK + iK] = VK * rK
            }
          }
        }
        if (KK instanceof Float32Array) return XK;
        const QK = new(0, KK.constructor)(AK);
        for (let WK = 0; WK < AK; WK++) QK[WK] = XK[WK] + .5 | 0;
        return QK
      }
      static ConvertCubeMapToSphericalPolynomial(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iK = wK > 0 ? this._NearestPow2Floor(wK) : 0;
        if (iK > 0 && KK.size > iK) {
          const wK = 5 === KK.format ? 4 : 3,
            pK = ["right", "left", "up", "down", "front", "back"],
            aK = {};
          for (const AK of pK) aK[AK] = this._DownsampleFace(KK[AK], KK.size, iK, wK);
          KK = {
            ...KK,
            ...aK,
            size: iK
          }
        }
        const pK = new AK.b;
        let rK = 0;
        const QK = 2 / KK.size,
          WK = QK,
          UK = .5 * QK,
          vK = UK - 1;
        for (let AK = 0; AK < 6; AK++) {
          const wK = this._FileFaces[AK],
            iK = KK[wK.name];
          let sK = vK;
          const jK = 5 === KK.format ? 4 : 3;
          for (let AK = 0; AK < KK.size; AK++) {
            let tK = vK;
            for (let WK = 0; WK < KK.size; WK++) {
              const vK = wK.worldAxisForFileX.scale(tK).add(wK.worldAxisForFileY.scale(sK)).add(wK.worldAxisForNormal);
              vK.normalize();
              const RK = this._AreaElement(tK - UK, sK - UK) - this._AreaElement(tK - UK, sK + UK) - this._AreaElement(tK + UK, sK - UK) + this._AreaElement(tK + UK, sK + UK);
              let cK = iK[AK * KK.size * jK + WK * jK + 0],
                PK = iK[AK * KK.size * jK + WK * jK + 1],
                uK = iK[AK * KK.size * jK + WK * jK + 2];
              isNaN(cK) && (cK = 0), isNaN(PK) && (PK = 0), isNaN(uK) && (uK = 0), 0 === KK.type && (cK /= 255, PK /= 255, uK /= 255), KK.gammaSpace && (cK = Math.pow((0, aK.c)(cK), XK.g), PK = Math.pow((0, aK.c)(PK), XK.g), uK = Math.pow((0, aK.c)(uK), XK.g));
              const YK = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const KK = Math.max(cK, PK, uK);
                if (KK > YK) {
                  const wK = YK / KK;
                  cK *= wK, PK *= wK, uK *= wK
                }
              } else cK = (0, aK.c)(cK, 0, YK), PK = (0, aK.c)(PK, 0, YK), uK = (0, aK.c)(uK, 0, YK);
              const qK = new VK.e(cK, PK, uK);
              pK.addLight(vK, qK, RK), rK += RK, tK += QK
            }
            sK += WK
          }
        }
        const sK = 6 * (4 * Math.PI) / 6 / rK;
        return pK.scaleInPlace(sK), pK.convertIncidentRadianceToIrradiance(), pK.convertIrradianceToLambertianRadiance(), AK.c.FromHarmonics(pK)
      }
    }
    QK._FileFaces = [new rK("right", new pK.o(1, 0, 0), new pK.o(0, 0, -1), new pK.o(0, -1, 0)), new rK("left", new pK.o(-1, 0, 0), new pK.o(0, 0, 1), new pK.o(0, -1, 0)), new rK("up", new pK.o(0, 1, 0), new pK.o(1, 0, 0), new pK.o(0, 0, 1)), new rK("down", new pK.o(0, -1, 0), new pK.o(1, 0, 0), new pK.o(0, 0, -1)), new rK("front", new pK.o(0, 0, 1), new pK.o(1, 0, 0), new pK.o(0, -1, 0)), new rK("back", new pK.o(0, 0, -1), new pK.o(-1, 0, 0), new pK.o(0, -1, 0))], QK.MAX_HDRI_VALUE = 4096, QK.PRESERVE_CLAMPED_COLORS = !1
  },
  55753: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Dispose: () => PK,
      DumpData: () => cK,
      DumpDataAsync: () => RK,
      DumpFramebuffer: () => tK,
      DumpTools: () => uK,
      EncodeImageAsync: () => jK,
      RegisterDumpTools: () => qK
    });
    var pK = iK(43941),
      aK = iK(55748),
      AK = iK(44026),
      XK = iK(43912),
      VK = iK(43756),
      rK = iK(43770),
      QK = iK(43991),
      WK = iK(43947);
    let UK = null;
    async function vK() {
      return UK || (UK = async function() {
        const KK = VK.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        KK instanceof OffscreenCanvas && rK.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: wK
        } = await Promise.resolve().then((() => iK(43760)));
        if (!wK.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const pK = new wK(KK, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        VK.c.Instances.pop(), VK.c.OnEnginesDisposedObservable.add((KK => {
          pK && KK !== pK && !pK.aiK && 0 === VK.c.Instances.length && PK()
        })), pK.getCaps().parallelShaderCompile = void 0;
        const AK = new aK.e(pK),
          {
            passPixelShader: XK
          } = await iK.e(407).then((() => iK(67084))),
          QK = new aK.g({
            engine: pK,
            name: XK.name,
            fragmentShader: XK.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: KK,
          dumpEngine: {
            engine: pK,
            renderer: AK,
            wrapper: QK
          }
        }
      }()), await UK
    }
    let sK = (() => {
      var KK;
      let wK, iK = [];
      return KK = class {
        static async EncodeImageAsync(KK, wK, iK, pK, aK, XK) {
          const VK = await vK(),
            rK = VK.dumpEngine;
          rK.engine.setSize(wK, iK, !0);
          const QK = rK.engine.createRawTexture(KK, wK, iK, 5, !1, !aK, 1);
          return rK.renderer.setViewport(), rK.renderer.applyEffectWrapper(rK.wrapper), rK.wrapper.effect._bindTexture("textureSampler", QK), rK.renderer.draw(), QK.dispose(), await new Promise(((KK, wK) => {
            AK.g.ToBlob(VK.canvas, (iK => {
              iK ? KK(iK) : wK(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), pK, XK)
          }))
        }
      }, (() => {
        const aK = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wK = [WK.i], (0, pK.e)(KK, null, wK, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: KK => "EncodeImageAsync" in KK,
            get: KK => KK.EncodeImageAsync
          },
          metadata: aK
        }, null, iK), aK && Object.defineProperty(KK, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aK
        }), (0, pK.g)(KK, iK)
      })(), KK
    })();
    const jK = sK.EncodeImageAsync;
    async function tK(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        AK = arguments.length > 5 ? arguments[5] : void 0,
        XK = arguments.length > 6 ? arguments[6] : void 0;
      const VK = await iK.readPixels(0, 0, KK, wK);
      cK(KK, wK, new Uint8Array(VK.buffer), pK, aK, AK, !0, void 0, XK)
    }
    async function RK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aK = arguments.length > 4 ? arguments[4] : void 0,
        VK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WK = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        UK = arguments.length > 7 ? arguments[7] : void 0;
      if (iK instanceof Float32Array) {
        const KK = new Uint8Array(iK.length);
        let wK = iK.length;
        for (; wK--;) {
          const pK = iK[wK];
          KK[wK] = Math.round(255 * (0, XK.c)(pK))
        }
        iK = KK
      }
      const vK = await sK.EncodeImageAsync(iK, KK, wK, pK, VK, UK);
      void 0 !== aK && AK.g.DownloadBlob(vK, aK), vK.type !== pK && rK.d.Warn(`DumpData: The requested mimeType '${pK}' is not supported. The result has mimeType '${vK.type}' instead.`);
      const jK = await vK.arrayBuffer();
      return WK ? jK : `data:${pK};base64,${(0,QK.i)(jK)}`
    }

    function cK(KK, wK, iK, pK) {
      let aK = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== aK || pK || (aK = ""), RK(KK, wK, iK, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aK, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((KK => {
        pK && pK(KK)
      }))
    }

    function PK() {
      UK && (UK?.then((KK => {
        KK.canvas instanceof HTMLCanvasElement && KK.canvas.remove(), KK.dumpEngine && (KK.dumpEngine.engine.dispose(), KK.dumpEngine.renderer.dispose(), KK.dumpEngine.wrapper.dispose())
      })), UK = null)
    }
    const uK = {
      DumpData: cK,
      DumpDataAsync: RK,
      DumpFramebuffer: tK,
      Dispose: PK
    };
    let YK = !1;

    function qK() {
      if (YK) return;
      YK = !0;
      AK.g.DumpData = cK, AK.g.DumpDataAsync = RK, AK.g.DumpFramebuffer = tK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);