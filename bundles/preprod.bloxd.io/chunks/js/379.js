export const id = 379;
export const ids = [379];
export const modules = {
  56215: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _ENVTextureLoader: () => OU
    });
    var EU = aU(44403),
      cU = aU(44459),
      XU = aU(44477),
      dU = aU(44453),
      HU = aU(44292),
      sU = aU(44488),
      hU = (aU(44564), aU(44491)),
      DU = aU(44587),
      vU = aU(44295),
      AU = aU(44314),
      nU = aU(44496),
      MU = aU(44509),
      KU = aU(44486),
      VU = aU(44367),
      bU = aU(56224);
    let CU = (() => {
        var UU;
        let pU, XU, dU, HU, sU, AU, VU, CU, rU, fU, WU, qU, lU, RU, FU, PU, IU = [],
          ZU = [],
          xU = [],
          zU = [],
          BU = [],
          uU = [],
          YU = [],
          NU = [],
          LU = [],
          GU = [],
          SU = [],
          iU = [],
          jU = [],
          eU = [],
          QU = [],
          tU = [],
          JU = [],
          yU = [],
          kU = [],
          oU = [],
          gU = [],
          mU = [],
          wU = [],
          OU = [],
          Up = [],
          pp = [],
          ap = [],
          Ep = [],
          cp = [];
        return UU = class {
          static get ForceGLSL() {
            return bU.g.ForceGLSL
          }
          static set ForceGLSL(UU) {
            bU.g.ForceGLSL = UU
          }
          static RegisterShaderCodeProcessing(UU, pU) {
            bU.g.RegisterShaderCodeProcessing(UU, pU)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(UU) {
            this._effectWrapper.name = UU
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(UU) {
            this._effectWrapper.alphaMode = UU
          }
          get samples() {
            return this._samples
          }
          set samples(UU) {
            this._samples = Math.min(UU, this._engine.getCaps().maxMSAASamples), this._textures.forEach((UU => {
              UU.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(UU) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), UU && (this._onActivateObserver = this.onActivateObservable.add(UU))
          }
          set onSizeChanged(UU) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(UU)
          }
          set onApply(UU) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(UU)
          }
          set onBeforeRender(UU) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
          }
          set onAfterRender(UU) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(UU) {
            this._forcedOutputTexture = UU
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
          constructor(pU, aU, EU, XU, dU, HU) {
            let sU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              AU = arguments.length > 7 ? arguments[7] : void 0,
              nU = arguments.length > 8 ? arguments[8] : void 0,
              MU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              KU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              VU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              CU = arguments.length > 12 ? arguments[12] : void 0,
              rU = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              fU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              WU = arguments.length > 15 ? arguments[15] : void 0,
              qU = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, hU.j)(this, IU), null), this.uniqueId = (0, hU.j)(this, ZU, void 0), this.width = ((0, hU.j)(this, xU), (0, hU.j)(this, zU, -1)), this.height = ((0, hU.j)(this, BU), (0, hU.j)(this, uU, -1)), this.nodeMaterialSource = ((0, hU.j)(this, YU), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, hU.j)(this, NU, void 0), this.clearColor = ((0, hU.j)(this, LU), (0, hU.j)(this, GU, void 0)), this.autoClear = ((0, hU.j)(this, SU), (0, hU.j)(this, iU, !0)), this.forceAutoClearInAlphaMode = ((0, hU.j)(this, jU), (0, hU.j)(this, eU, !1)), this.alphaConstants = ((0, hU.j)(this, QU), (0, hU.j)(this, tU, void 0)), this.animations = ((0, hU.j)(this, JU), []), this.enablePixelPerfectMode = (0, hU.j)(this, yU, !1), this.forceFullscreenViewport = ((0, hU.j)(this, kU), (0, hU.j)(this, oU, !0)), this.inspectableCustomProperties = (0, hU.j)(this, gU), this.scaleMode = (0, hU.j)(this, mU, 1), this.alwaysForcePOT = ((0, hU.j)(this, wU), (0, hU.j)(this, OU, !1)), this._samples = ((0, hU.j)(this, Up), (0, hU.j)(this, pp, 1)), this.adaptScaleToCurrentViewport = ((0, hU.j)(this, ap), (0, hU.j)(this, Ep, !1)), this.doNotSerialize = ((0, hU.j)(this, cp), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new DU.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new cU.q(1, 1), this._texelSize = cU.q.Zero(), this.onActivateObservable = new vU.d, this.onSizeChangedObservable = new vU.d, this.onApplyObservable = new vU.d, this.onBeforeRenderObservable = new vU.d, this.onAfterRenderObservable = new vU.d, this.rpU = new vU.d, TU();
            let lU, RU = 1,
              FU = null;
            if (EU && !Array.isArray(EU)) {
              const UU = EU;
              EU = UU.uniforms ?? null, XU = UU.samplers ?? null, RU = UU.size ?? 1, HU = UU.camera ?? null, sU = UU.samplingMode ?? 1, AU = UU.engine, nU = UU.reusable, MU = Array.isArray(UU.defines) ? UU.defines.join("\n") : UU.defines ?? null, KU = UU.textureType ?? 0, VU = UU.vertexUrl ?? "postprocess", CU = UU.indexParameters, rU = UU.blockCompilation ?? !1, fU = UU.textureFormat ?? 5, WU = UU.shaderLanguage ?? 0, FU = UU.uniformBuffers ?? null, qU = UU.extraInitializations, lU = UU.effectWrapper
            } else dU && (RU = "number" === typeof dU ? dU : {
              width: dU.width,
              height: dU.height
            });
            if (this._useExistingThinPostProcess = !!lU, this._effectWrapper = lU ?? new bU.g({
                name: pU,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: aU,
                engine: AU || HU?.CpU().KV(),
                uniforms: EU,
                samplers: XU,
                uniformBuffers: FU,
                defines: MU,
                vertexUrl: VU,
                indexParameters: CU,
                blockCompilation: !0,
                shaderLanguage: WU,
                extraInitializations: void 0
              }), this.name = pU, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != HU ? (this._camera = HU, this._scene = HU.CpU(), HU.attachPostProcess(this), this._engine = this._scene.KV(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : AU && (this._engine = AU, this._engine.postProcesses.push(this)), this._options = RU, this.renderTargetSamplingMode = sU || 1, this._reusable = nU || !1, this._textureType = KU, this._textureFormat = fU, this._shaderLanguage = WU || 0, this._samplers = XU || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = aU, this._vertexUrl = VU, this._parameters = EU || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = FU || [], this._indexParameters = CU, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const pU = [];
              this._gatherImports(this._engine.isWebGPU && !UU.ForceGLSL, pU), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(rU, MU, qU, pU)
            }
          }
          _gatherImports() {
            let UU = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? UU.push(Promise.all([aU.e(402).then((() => aU(67622)))])) : UU.push(Promise.all([aU.e(403).then((() => aU(67628)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          KV() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(UU) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = UU, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new DU.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              EU = arguments.length > 3 ? arguments[3] : void 0,
              cU = arguments.length > 4 ? arguments[4] : void 0,
              XU = arguments.length > 5 ? arguments[5] : void 0,
              dU = arguments.length > 6 ? arguments[6] : void 0,
              HU = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(UU, pU, aU, EU, cU, XU, dU, HU), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let cU = 0; cU < this._textureCache.length; cU++)
              if (this._textureCache[cU].texture.width === UU.width && this._textureCache[cU].texture.height === UU.height && this._textureCache[cU].postProcessChannel === aU && this._textureCache[cU].texture._generateDepthBuffer === pU.generateDepthBuffer && this._textureCache[cU].texture.samples === pU.samples) return this._textureCache[cU].texture;
            const EU = this._engine.createRenderTargetTexture(UU, pU);
            return this._textureCache.push({
              texture: EU,
              postProcessChannel: aU,
              lastUsedRenderId: -1
            }), EU
          }
          _flushTextureCache() {
            const UU = this._renderId;
            for (let pU = this._textureCache.length - 1; pU >= 0; pU--)
              if (UU - this._textureCache[pU].lastUsedRenderId > 100) {
                let UU = !1;
                for (let aU = 0; aU < this._textures.length; aU++)
                  if (this._textures.data[aU] === this._textureCache[pU].texture) {
                    UU = !0;
                    break
                  } UU || (this._textureCache[pU].texture.dispose(), this._textureCache.splice(pU, 1))
              }
          }
          resize(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = UU, this.height = pU;
            let XU = null;
            if (aU)
              for (let sU = 0; sU < aU._postProcesses.length; sU++)
                if (null !== aU._postProcesses[sU]) {
                  XU = aU._postProcesses[sU];
                  break
                } const dU = {
                width: this.width,
                height: this.height
              },
              HU = {
                generateMipMaps: EU,
                generateDepthBuffer: cU || XU === this,
                generateStencilBuffer: (cU || XU === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(dU, HU, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(dU, HU, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let UU;
            if (this._shareOutputWithPostProcess) UU = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) UU = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let pU;
              UU = this.inputTexture;
              for (let aU = 0; aU < this._textureCache.length; aU++)
                if (this._textureCache[aU].texture === UU) {
                  pU = this._textureCache[aU];
                  break
                } pU && (pU.lastUsedRenderId = this._renderId)
            }
            return UU
          }
          activate(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              aU = arguments.length > 2 ? arguments[2] : void 0;
            const cU = null === UU || void 0 !== UU.cameraRigMode ? UU || this._camera : null,
              XU = cU?.CpU() ?? UU,
              dU = XU.KV(),
              HU = dU.getCaps().maxTextureSize,
              sU = (pU ? pU.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              hU = (pU ? pU.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let DU = this._options.width || sU,
              vU = this._options.height || hU;
            const AU = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let nU = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const UU = dU.currentViewport;
                UU && (DU *= UU.width, vU *= UU.height)
              }(AU || this.alwaysForcePOT) && (this._options.width || (DU = dU.needPOTTextures ? (0, EU.e)(DU, HU, this.scaleMode) : DU), this._options.height || (vU = dU.needPOTTextures ? (0, EU.e)(vU, HU, this.scaleMode) : vU)), this.width === DU && this.height === vU && (nU = this._getTarget()) || this.resize(DU, vU, cU, AU, aU), this._textures.forEach((UU => {
                UU.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(UU, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return nU || (nU = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(sU / DU, hU / vU), this._engine.bindFramebuffer(nU, 0, sU, hU, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(nU, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(cU), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : XU.clearColor, XU._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), nU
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
            let UU;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.KV().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), UU = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", UU?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let UU = this._textureCache.length - 1; UU >= 0; UU--) this._textureCache[UU].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(UU) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = UU.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(UU) {
            let pU;
            if (UU = UU || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (pU = this._parentContainer.postProcesses.indexOf(this), pU > -1 && this._parentContainer.postProcesses.splice(pU, 1), this._parentContainer = null), pU = this._engine.postProcesses.indexOf(this), -1 !== pU && this._engine.postProcesses.splice(pU, 1), this.rpU.notifyObservers(), UU) {
              if (UU.detachPostProcess(this), pU = UU._postProcesses.indexOf(this), 0 === pU && UU._postProcesses.length > 0) {
                const UU = this._camera._getFirstPostProcess();
                UU && UU.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const UU = MU.c.Serialize(this),
              pU = this.getCamera() || this._scene && this._scene.activeCamera;
            return UU.customType = "BABYLON." + this.getClassName(), UU.cameraId = pU ? pU.id : null, UU.reusable = this._reusable, UU.textureType = this._textureType, UU.fragmentUrl = this._fragmentUrl, UU.parameters = this._parameters, UU.samplers = this._samplers, UU.uniformBuffers = this._uniformBuffers, UU.options = this._options, UU.defines = this._postProcessDefines, UU.textureFormat = this._textureFormat, UU.vertexUrl = this._vertexUrl, UU.indexParameters = this._indexParameters, UU
          }
          clone() {
            const pU = this.serialize();
            pU._engine = this._engine, pU.cameraId = null;
            const aU = UU.Parse(pU, this._scene, "");
            return aU ? (aU.onActivateObservable = this.onActivateObservable.clone(), aU.onSizeChangedObservable = this.onSizeChangedObservable.clone(), aU.onApplyObservable = this.onApplyObservable.clone(), aU.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), aU.onAfterRenderObservable = this.onAfterRenderObservable.clone(), aU._prePassEffectConfiguration = this._prePassEffectConfiguration, aU) : null
          }
          static Parse(UU, pU, aU) {
            const EU = (0, KU.c)(UU.customType);
            if (!EU || !EU._Parse) return null;
            const cU = pU ? pU.getCameraById(UU.cameraId) : null;
            return EU._Parse(UU, cU, pU, aU)
          }
          static _Parse(pU, aU, EU, cU) {
            return MU.c.Parse((() => new UU(pU.name, pU.fragmentUrl, pU.parameters, pU.samplers, pU.options, aU, pU.renderTargetSamplingMode, pU._engine, pU.reusable, pU.defines, pU.textureType, pU.vertexUrl, pU.indexParameters, !1, pU.textureFormat)), pU, EU, cU)
          }
        }, (() => {
          const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pU = [(0, nU.H)()], XU = [(0, nU.H)()], dU = [(0, nU.H)()], HU = [(0, nU.H)()], sU = [(0, nU.H)()], AU = [(0, nU.q)()], VU = [(0, nU.H)()], CU = [(0, nU.H)()], rU = [(0, nU.H)()], fU = [(0, nU.H)()], WU = [(0, nU.H)()], qU = [(0, nU.H)()], lU = [(0, nU.H)()], RU = [(0, nU.H)()], FU = [(0, nU.H)("samples")], PU = [(0, nU.H)()], (0, hU.h)(UU, null, XU, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name
            },
            metadata: aU
          }, null, IU), (0, hU.h)(UU, null, rU, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaMode" in UU,
              get: UU => UU.alphaMode
            },
            metadata: aU
          }, null, IU), (0, hU.h)(null, null, pU, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: UU => "uniqueId" in UU,
              get: UU => UU.uniqueId,
              set: (UU, pU) => {
                UU.uniqueId = pU
              }
            },
            metadata: aU
          }, ZU, xU), (0, hU.h)(null, null, dU, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: UU => "width" in UU,
              get: UU => UU.width,
              set: (UU, pU) => {
                UU.width = pU
              }
            },
            metadata: aU
          }, zU, BU), (0, hU.h)(null, null, HU, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: UU => "height" in UU,
              get: UU => UU.height,
              set: (UU, pU) => {
                UU.height = pU
              }
            },
            metadata: aU
          }, uU, YU), (0, hU.h)(null, null, sU, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "renderTargetSamplingMode" in UU,
              get: UU => UU.renderTargetSamplingMode,
              set: (UU, pU) => {
                UU.renderTargetSamplingMode = pU
              }
            },
            metadata: aU
          }, NU, LU), (0, hU.h)(null, null, AU, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "clearColor" in UU,
              get: UU => UU.clearColor,
              set: (UU, pU) => {
                UU.clearColor = pU
              }
            },
            metadata: aU
          }, GU, SU), (0, hU.h)(null, null, VU, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoClear" in UU,
              get: UU => UU.autoClear,
              set: (UU, pU) => {
                UU.autoClear = pU
              }
            },
            metadata: aU
          }, iU, jU), (0, hU.h)(null, null, CU, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceAutoClearInAlphaMode" in UU,
              get: UU => UU.forceAutoClearInAlphaMode,
              set: (UU, pU) => {
                UU.forceAutoClearInAlphaMode = pU
              }
            },
            metadata: aU
          }, eU, QU), (0, hU.h)(null, null, fU, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaConstants" in UU,
              get: UU => UU.alphaConstants,
              set: (UU, pU) => {
                UU.alphaConstants = pU
              }
            },
            metadata: aU
          }, tU, JU), (0, hU.h)(null, null, WU, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "enablePixelPerfectMode" in UU,
              get: UU => UU.enablePixelPerfectMode,
              set: (UU, pU) => {
                UU.enablePixelPerfectMode = pU
              }
            },
            metadata: aU
          }, yU, kU), (0, hU.h)(null, null, qU, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceFullscreenViewport" in UU,
              get: UU => UU.forceFullscreenViewport,
              set: (UU, pU) => {
                UU.forceFullscreenViewport = pU
              }
            },
            metadata: aU
          }, oU, gU), (0, hU.h)(null, null, lU, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "scaleMode" in UU,
              get: UU => UU.scaleMode,
              set: (UU, pU) => {
                UU.scaleMode = pU
              }
            },
            metadata: aU
          }, mU, wU), (0, hU.h)(null, null, RU, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: UU => "alwaysForcePOT" in UU,
              get: UU => UU.alwaysForcePOT,
              set: (UU, pU) => {
                UU.alwaysForcePOT = pU
              }
            },
            metadata: aU
          }, OU, Up), (0, hU.h)(null, null, FU, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: UU => "_samples" in UU,
              get: UU => UU._samples,
              set: (UU, pU) => {
                UU._samples = pU
              }
            },
            metadata: aU
          }, pp, ap), (0, hU.h)(null, null, PU, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "adaptScaleToCurrentViewport" in UU,
              get: UU => UU.adaptScaleToCurrentViewport,
              set: (UU, pU) => {
                UU.adaptScaleToCurrentViewport = pU
              }
            },
            metadata: aU
          }, Ep, cp), aU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aU
          })
        })(), UU
      })(),
      rU = !1;

    function TU() {
      rU || (rU = !0, VU.b.prototype.setTextureFromPostProcess = function(UU, pU, aU) {
        let EU = null;
        pU && (pU._forcedOutputTexture ? EU = pU._forcedOutputTexture : pU._textures.data[pU._currentRenderTextureInd] && (EU = pU._textures.data[pU._currentRenderTextureInd])), this._bindTexture(UU, EU?.texture ?? null, aU)
      }, VU.b.prototype.setTextureFromPostProcessOutput = function(UU, pU, aU) {
        this._bindTexture(UU, pU?._outputTexture?.texture ?? null, aU)
      }, AU.c.prototype.setTextureFromPostProcess = function(UU, pU) {
        this._engine.setTextureFromPostProcess(this._samplers[UU], pU, UU)
      }, AU.c.prototype.setTextureFromPostProcessOutput = function(UU, pU) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[UU], pU, UU)
      }, (0, KU.f)("BABYLON.PostProcess", CU))
    }
    var fU = aU(44317),
      WU = aU(56211),
      qU = aU(44619),
      lU = aU(44601),
      RU = aU(44631),
      FU = aU(44468),
      PU = aU(44362),
      IU = aU(44665);
    class ZU {
      get renderList() {
        return this._renderList
      }
      set renderList(UU) {
        this._renderList !== UU && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), UU && (this._unObserveRenderList = (0, FU.h)(UU, this._renderListHasChanged)), this._renderList = UU)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(UU) {
        UU !== this._disableImageProcessing && (this._disableImageProcessing = UU, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(UU) {
        this._disableDepthPrePass = UU, this._renderingManager.disableDepthPrePass = UU
      }
      get name() {
        return this._name
      }
      set name(UU) {
        if (this._name !== UU) {
          if (this._name = UU, this._sceneUBOs)
            for (let UU = 0; UU < this._sceneUBOs.length; ++UU) this._sceneUBOs[UU].name = `Scene ubo #${UU} for ${this.name}`;
          if (this._scene)
            for (let UU = 0; UU < this._renderPassIds.length; ++UU) {
              const pU = this._renderPassIds[UU];
              this._engine._renderPassNames[pU] = `${this._name}#${UU}`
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
      setMaterialForRendering(UU, pU) {
        let aU;
        aU = Array.isArray(UU) ? UU : [UU];
        for (let EU = 0; EU < aU.length; ++EU)
          for (let UU = 0; UU < this.options.numPasses; ++UU) {
            let cU = aU[EU];
            aU[EU].isAnInstance && (cU = aU[EU].sourceMesh), cU.setMaterialForRenderPass(this._renderPassIds[UU], void 0 !== pU ? Array.isArray(pU) ? pU[UU] : pU : void 0)
          }
      }
      _freezeActiveMeshes(UU) {
        this._freezeActiveMeshesCancel = (0, PU.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, UU)
            for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((UU, pU) => {
          this._freezeActiveMeshesCancel = null, pU ? (fU.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), UU && fU.b.Error(UU)) : (fU.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), UU && (fU.b.Error(UU), UU.stack && fU.b.Error(UU.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._unFreeze();
        this._isFrozen = !1
      }
      constructor(UU, pU, aU) {
        this._unObserveRenderList = null, this._renderListHasChanged = (UU, pU) => {
          const aU = this._renderList ? this._renderList.length : 0;
          if (0 === pU && aU > 0 || 0 === aU)
            for (const EU of this._scene.meshes) EU._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new vU.d, this.onAfterRenderObservable = new vU.d, this.onBeforeRenderingManagerRenderObservable = new vU.d, this.onAfterRenderingManagerRenderObservable = new vU.d, this.onInitRenderingObservable = new vU.d, this.onFinishRenderingObservable = new vU.d, this.onFastPathRenderObservable = new vU.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new DU.e(256), this._activeBoundingBoxes = new DU.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = UU, this._scene = pU, this._engine = this._scene.KV(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...aU
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new RU.b(pU), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const UU of this._scene.lights) UU.getTypeID() === IU.b.LIGHTTYPEID_CLUSTERED_CONTAINER && UU.isSupported && UU._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._engine.releaseRenderPassId(this._renderPassIds[UU]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._renderPassIds[UU] = this._engine.createRenderPassId(`${this.name}#${UU}`)
      }
      _createSceneUBO(UU, pU) {
        const aU = this._scene.KV(),
          EU = new lU.d(aU, void 0, pU, UU, void 0, !1);
        return EU.addUniform("viewProjection", 16), pU && EU.addUniform("viewProjectionR", 16), EU.addUniform("view", 16), EU.addUniform("projection", 16), EU.addUniform("vEyePosition", 4), EU.addUniform("inverseProjection", 16), EU
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const UU = this._engine._currentRenderTarget,
          pU = !(!UU || !UU.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const UU = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${UU} for ${this.name}`, pU)), this._sceneUBOIsMultiview.push(pU)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== pU && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, pU), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = pU);
        const aU = this._sceneUBOs[this._currentSceneUBOIndex++];
        return aU.unbindEffect(), aU
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(UU) {
        this._refreshRate = UU, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(UU, pU) {
        this.prepareRenderList(), this.initRender(UU, pU);
        const aU = this._checkReadiness();
        return this.finishRender(), aU
      }
      prepareRenderList() {
        const UU = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let pU = 0; pU < this._waitingRenderList.length; pU++) {
              const aU = this._waitingRenderList[pU],
                EU = UU.getMeshById(aU);
              EU && this.renderList.push(EU)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const UU = this._scene.meshes;
          for (let pU = 0; pU < UU.length; pU++) {
            const aU = UU[pU];
            this.renderListPredicate(aU) && this.renderList.push(aU)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(UU, pU) {
        const aU = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), aU && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(aU.getViewMatrix(), aU.getProjectionMatrix(!0)), this._scene._activeCamera = aU, this._engine.setViewport(aU.rigParent ? aU.rigParent.viewport : aU.viewport, UU, pU)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const UU = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (UU.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), UU._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== UU.activeCamera && UU.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), UU.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[UU], this.onBeforeRenderObservable.notifyObservers(UU);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(UU);
        else {
          const pU = this._prepareRenderingManager(UU),
            aU = this._scene.getOutlineRenderer?.(),
            EU = aU?.enabled;
          aU && (aU.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(UU), this._renderingManager.render(this.customRenderFunction, pU, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(UU), aU && (aU.enabled = EU)
        }
        pU || this.onAfterRenderObservable.notifyObservers(UU), this._engine.currentRenderPassId = aU
      }
      _checkReadiness() {
        const UU = this._scene,
          pU = this._engine.currentRenderPassId;
        let aU = !0;
        UU.getViewMatrix() || UU.updateTransformMatrix();
        const EU = this.options.numPasses;
        for (let cU = 0; cU < EU && aU; cU++) {
          const pU = this.renderList ? this.renderList : UU.frameGraph ? UU.meshes : UU.getActiveMeshes().data,
            XU = this.renderList || UU.frameGraph ? pU.length : UU.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[cU], this.onBeforeRenderObservable.notifyObservers(cU);
          let dU = null,
            HU = XU;
          this.getCustomRenderList && (dU = this.getCustomRenderList(cU, pU, XU), dU && (HU = dU.length)), dU || (dU = pU), this.options.doNotChangeAspectRatio || UU.updateTransformMatrix(!0);
          for (let UU = 0; UU < HU && aU; ++UU) {
            const pU = dU[UU];
            if (!pU.isEnabled() || pU.isBlocked || !pU.isVisible || !pU.TpU) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(pU, this.refreshRate, !0)) {
                aU = !1;
                continue
              }
            } else if (!pU.isReady(!0)) {
              aU = !1;
              continue
            }
            let EU = pU._edgesRenderer,
              cU = pU.hasThinInstances;
            if (pU.isAnInstance) {
              const UU = pU.sourceMesh;
              UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (EU = UU._edgesRenderer, cU = !0)
            } else pU.hasInstances && pU.edgesShareWithInstances && (cU = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && EU?.isEnabled && (EU.isReady(cU) || (aU = !1))
          }
          if (this.renderParticles && UU.particlesEnabled) {
            const pU = this.particleSystemList || UU.particleSystems;
            for (const UU of pU) UU.isReady() || (aU = !1)
          }
          if (this.renderSprites && UU.spritesEnabled) {
            const pU = this.spriteManagerList || UU.spriteManagers;
            if (pU)
              for (const EU of pU) UU.activeCamera && 0 === (EU.layerMask & UU.activeCamera.layerMask) || EU.isReady && !EU.isReady() && (aU = !1)
          }
          this.onAfterRenderObservable.notifyObservers(cU), EU > 1 && (UU.incrementRenderId(), UU.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = pU, aU
      }
      _prepareRenderingManager() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = this._scene;
        let EU, cU, XU = null;
        const dU = this.renderList ? this.renderList : aU.frameGraph ? aU.meshes : aU.getActiveMeshes().data,
          HU = this.renderList || aU.frameGraph ? dU.length : aU.getActiveMeshes().length;
        if (this.getCustomRenderList && (XU = this.getCustomRenderList(UU, dU, HU)), XU) EU = XU.length, cU = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !pU && !this._engine.isWebGPU) return dU;
          this._defaultRenderListPrepared = !0, XU = dU, EU = HU, cU = !this.renderList || this.forceLayerMaskCheck
        }
        const sU = aU.activeCamera,
          hU = this.cameraForLOD ?? sU,
          DU = aU.getBoundingBoxRenderer?.();
        if (aU._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && DU) {
            DU.reset();
            for (let UU = 0; UU < this._activeBoundingBoxes.length; UU++) {
              const pU = this._activeBoundingBoxes.data[UU];
              DU.renderList.push(pU)
            }
          }
          return XU
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), DU && DU.reset(), this.renderMeshes) {
          const UU = aU.getRenderId(),
            pU = aU.getFrameId();
          for (let dU = 0; dU < EU; dU++) {
            const EU = XU[dU];
            if (EU && !EU.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(EU, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!EU.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let XU, dU;
              if (hU) {
                const UU = EU._internalAbstractMeshDataInfo._currentLOD.get(hU);
                UU && UU[1] === pU ? XU = UU[0] : (XU = aU.customLODSelector ? aU.customLODSelector(EU, hU) : EU.getLOD(hU), UU ? (UU[0] = XU, UU[1] = pU) : EU._internalAbstractMeshDataInfo._currentLOD.set(hU, [XU, pU]))
              } else XU = EU;
              if (!XU) continue;
              if (XU !== EU && 0 !== XU.billboardMode && XU.computeWorldMatrix(), XU._preActivateForIntermediateRendering(UU), dU = !(!cU || !sU) && 0 === (EU.layerMask & sU.layerMask), EU.isEnabled() && EU.isVisible && EU.TpU && !dU) {
                if (this._activeMeshes.push(EU), XU._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, XU !== EU && XU._activate(UU, !0), this.enableBoundingBoxRendering && DU && DU._preActiveMesh(EU), EU._activate(UU, !0) && EU.TpU.length) {
                  EU.isAnInstance ? EU._internalAbstractMeshDataInfo._actAsRegularMesh && (XU = EU) : XU._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, XU._internalAbstractMeshDataInfo._isActiveIntermediate = !0, aU._prepareSkeleton(XU);
                  for (let UU = 0; UU < XU.TpU.length; UU++) {
                    const pU = XU.TpU[UU];
                    this.enableBoundingBoxRendering && DU && DU._evaluateSubMesh(EU, pU), this._renderingManager.dispatch(pU, XU)
                  }
                }
                EU._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && DU && pU)
          for (let vU = 0; vU < DU.renderList.length; vU++) {
            const UU = DU.renderList.data[vU];
            this._activeBoundingBoxes.push(UU)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const UU = this.particleSystemList || aU.particleSystems;
          for (let pU = 0; pU < UU.length; pU++) {
            const aU = UU[pU],
              EU = aU.emitter;
            aU.isStarted() && EU && (!EU.position || EU.isEnabled()) && this._renderingManager.dispatchParticles(aU)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return XU
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(UU, pU, aU, EU)
      }
      setRenderingAutoClearDepthStencil(UU, pU) {
        let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(UU, pU, aU, EU), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const UU = new ZU(this.name, this._scene, this.options);
        return this.renderList && (UU.renderList = this.renderList.slice(0)), UU
      }
      dispose() {
        const UU = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          pU = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let aU = 0; aU < pU; aU++) {
          const pU = UU[aU];
          pU && void 0 !== pU.getMaterialForRenderPass(this.renderPassId) && pU.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const aU of this._sceneUBOs) aU.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === ZU.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ZU.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    ZU.REFRESHRATE_RENDER_ONCE = 0, ZU.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ZU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var xU = aU(44350);
    class zU extends WU.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(UU) {
        this._objectRenderer.renderListPredicate = UU
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(UU) {
        this._objectRenderer.renderList = UU
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(UU) {
        this._objectRenderer.particleSystemList = UU
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(UU) {
        this._objectRenderer.getCustomRenderList = UU
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(UU) {
        this._objectRenderer.renderParticles = UU
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(UU) {
        this._objectRenderer.renderSprites = UU
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(UU) {
        this._objectRenderer.enableBoundingBoxRendering = UU
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(UU) {
        this._objectRenderer.enableOutlineRendering = UU
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(UU) {
        this._objectRenderer.forceLayerMaskCheck = UU
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(UU) {
        this._objectRenderer.activeCamera = UU
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(UU) {
        this._objectRenderer.cameraForLOD = UU
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(UU) {
        this._objectRenderer.disableImageProcessing = UU
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(UU) {
        this._objectRenderer.customIsReadyFunction = UU
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(UU) {
        this._objectRenderer.customRenderFunction = UU
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(UU) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(UU)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(UU) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(UU) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
      }
      set onClear(UU) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(UU)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(UU) {
        this._objectRenderer._waitingRenderList = UU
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
      setMaterialForRendering(UU, pU) {
        this._objectRenderer.setMaterialForRendering(UU, pU)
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
      set boundingBoxSize(UU) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(UU)) return;
        this._boundingBoxSize = UU;
        const pU = this.CpU();
        pU && pU.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(UU, pU, aU) {
        let EU, XU, dU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          HU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          sU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          hU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          DU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : WU.e.TRILINEAR_SAMPLINGMODE,
          AU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          nU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          MU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          KU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          VU = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          bU = arguments.length > 13 ? arguments[13] : void 0,
          CU = arguments.length > 14 ? arguments[14] : void 0,
          rU = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          TU = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          qU = !0,
          lU = !1;
        if ("object" === typeof dU) {
          const UU = dU;
          dU = !!UU.generateMipMaps, HU = UU.doNotChangeAspectRatio ?? !0, sU = UU.type ?? 0, hU = !!UU.isCube, DU = UU.samplingMode ?? WU.e.TRILINEAR_SAMPLINGMODE, AU = UU.generateDepthBuffer ?? !0, nU = !!UU.generateStencilBuffer, MU = !!UU.isMulti, KU = UU.format ?? 5, VU = !!UU.delayAllocation, bU = UU.samples, CU = UU.creationFlags, rU = !!UU.noColorAttachment, TU = !!UU.useSRGBBuffer, EU = UU.colorAttachment, qU = UU.gammaSpace ?? qU, XU = UU.existingObjectRenderer, lU = !!UU.enableClusteredLights
        }
        if (super(null, aU, !dU, void 0, DU, void 0, void 0, void 0, void 0, KU), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new vU.d, this.onAfterUnbindObservable = new vU.d, this.onClearObservable = new vU.d, this.onResizeObservable = new vU.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = cU.t.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(aU = this.CpU())) return;
        const RU = this.CpU().KV();
        this._gammaSpace = qU, this._coordinatesMode = WU.e.PROJECTION_MODE, this.name = UU, this.isRenderTarget = !0, this._initialSizeParameter = pU, this._dontDisposeObjectRenderer = !!XU, this._processSizeParameter(pU), this._objectRenderer = XU ?? new ZU(UU, aU, {
          numPasses: hU ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: HU,
          enableClusteredLights: lU
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const UU = this._scene;
          if (!this._disableEngineStages)
            for (const pU of UU._beforeRenderTargetClearStage) pU.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(RU) : this.skipInitialClear || RU.clear(this.clearColor ?? UU.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || UU.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const pU of UU._beforeRenderTargetDrawStage) pU.action(this, this._currentFaceIndex, this._currentLayer);
          RU._debugPushGroup && RU._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (RU._debugPopGroup && RU._debugPopGroup(), !this._disableEngineStages)
            for (const pU of this._scene._afterRenderTargetDrawStage) pU.action(this, this._currentFaceIndex, this._currentLayer);
          const UU = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const pU of this._scene._afterRenderTargetPostProcessStage) pU.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = UU), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), RU) : fU.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(RU) : this.skipInitialClear || RU.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = RU.onResizeObservable.add((() => {})), this._generateMipMaps = !!dU, this._doNotChangeAspectRatio = HU, MU || (this._renderTargetOptions = {
          generateMipMaps: dU,
          type: sU,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: AU,
          generateStencilBuffer: nU,
          samples: bU,
          creationFlags: CU,
          noColorAttachment: rU,
          useSRGBBuffer: TU,
          colorAttachment: EU,
          label: this.name
        }, this.samplingMode === WU.e.NEAREST_SAMPLINGMODE && (this.wrapU = WU.e.CLAMP_ADDRESSMODE, this.wrapV = WU.e.CLAMP_ADDRESSMODE), VU || (hU ? (this._renderTarget = aU.KV().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = WU.e.INVCUBIC_MODE, this._textureMatrix = cU.e.Identity()) : this._renderTarget = aU.KV().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== bU && (this.samples = bU)))
      }
      createDepthStencilTexture() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          XU = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(UU, pU, aU, EU, cU, XU)
      }
      _processSizeParameter(UU) {
        if (UU.ratio) {
          this._sizeRatio = UU.ratio;
          const pU = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(pU.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(pU.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = UU
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(UU) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(UU))
      }
      addPostProcess(UU) {
        if (!this._postProcessManager) {
          const UU = this.CpU();
          if (!UU) return;
          this._postProcessManager = new qU.e(UU), this._postProcesses = new Array
        }
        this._postProcesses.push(UU), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (UU)
            for (const UU of this._postProcesses) UU.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(UU) {
        if (!this._postProcesses) return;
        const pU = this._postProcesses.indexOf(UU); - 1 !== pU && (this._postProcesses.splice(pU, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(UU) {
        this._objectRenderer.refreshRate = UU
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
        const UU = this._size.layers;
        if (UU) return UU;
        const pU = this._size.depth;
        return pU || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(UU) {
        const pU = Math.max(1, this.getRenderSize() * UU);
        this.resize(pU)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(UU) {
        const pU = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const aU = this.CpU();
        aU && (this._processSizeParameter(UU), this._renderTarget = pU ? aU.KV().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : aU.KV().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(UU, pU)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => aU(56227))).then((UU => this._dumpTools = UU))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const UU = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), UU
      }
      _render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = this.CpU();
        if (!aU) return;
        void 0 !== this.useCameraPostProcesses && (UU = this.useCameraPostProcesses);
        const EU = aU.KV();
        if (EU._debugPushGroup && EU._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let cU = 0; cU < 6; cU++) this._renderToTarget(cU, UU, pU), aU.incrementRenderId(), aU.resetCachedMaterial();
          else this._renderToTarget(0, UU, pU);
        else
          for (let cU = 0; cU < this.getRenderLayers(); cU++) this._renderToTarget(0, UU, pU, cU), aU.incrementRenderId(), aU.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), EU._debugPopGroup && EU._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(UU, pU) {
        const aU = UU * pU,
          cU = (0, EU.k)(aU + 16384 / (128 + aU));
        return Math.min((0, EU.d)(UU), cU)
      }
      _bindFrameBuffer() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aU = this.CpU();
        if (!aU) return;
        const EU = aU.KV();
        this._renderTarget && EU.bindFramebuffer(this._renderTarget, this.isCube ? UU : void 0, void 0, void 0, this.ignoreCameraViewport, 0, pU)
      }
      _unbindFrameBuffer(UU, pU) {
        this._renderTarget && UU.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(pU)
        }))
      }
      _prepareFrame(UU, pU, aU, EU) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(pU, aU) : EU && UU.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(pU, aU)
      }
      _renderToTarget(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const cU = this.CpU();
        if (!cU) return;
        const XU = cU.KV();
        this._currentFaceIndex = UU, this._currentLayer = EU, this._currentUseCameraPostProcess = pU, this._currentDumpForDebug = aU, this._prepareFrame(cU, UU, EU, pU), this._objectRenderer.render(UU + EU, !0), this._unbindFrameBuffer(XU, UU), this._texture && this.isCube && 5 === UU && XU.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(UU, pU, aU, EU)
      }
      setRenderingAutoClearDepthStencil(UU, pU) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(UU, pU)
      }
      clone() {
        const UU = this.getSize(),
          pU = new zU(this.name, UU, this.CpU(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return pU.hasAlpha = this.hasAlpha, pU.level = this.level, pU.coordinatesMode = this.coordinatesMode, this.renderList && (pU.renderList = this.renderList.slice(0)), pU
      }
      serialize() {
        if (!this.name) return null;
        const UU = super.serialize();
        if (UU.renderTargetSize = this.getRenderSize(), UU.renderList = [], this.renderList)
          for (let pU = 0; pU < this.renderList.length; pU++) UU.renderList.push(this.renderList[pU].id);
        return UU
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.CpU().KV().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const UU = this.CpU();
        if (!UU) return;
        let pU = UU.customRenderTargets.indexOf(this);
        pU >= 0 && UU.customRenderTargets.splice(pU, 1);
        for (const aU of UU.cameras) pU = aU.customRenderTargets.indexOf(this), pU >= 0 && aU.customRenderTargets.splice(pU, 1);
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
    zU.REFRESHRATE_RENDER_ONCE = ZU.REFRESHRATE_RENDER_ONCE, zU.REFRESHRATE_RENDER_ONEVERYFRAME = ZU.REFRESHRATE_RENDER_ONEVERYFRAME, zU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ZU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(zU.prototype, "noPrePassRenderer") || Object.defineProperty(zU.prototype, "noPrePassRenderer", (0, xU.e)("RenderTargetTexture", "noPrePassRenderer"));
    var BU = aU(44300);
    class uU extends bU.g {
      _gatherImports(UU, pU) {
        UU ? (this._webGPUReady = !0, pU.push(Promise.all([aU.e(410).then((() => aU(67674)))]))) : pU.push(Promise.all([aU.e(411).then((() => aU(67679)))])), super._gatherImports(UU, pU)
      }
      constructor(UU) {
        let pU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = {
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BU.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: uU.FragmentUrl,
          ...pU
        };
        aU.engine || (aU.engine = BU.d.LastCreatedEngine), super(aU)
      }
    }
    uU.FragmentUrl = "pass";
    class YU extends bU.g {
      _gatherImports(UU, pU) {
        UU ? (this._webGPUReady = !0, pU.push(Promise.all([aU.e(412).then((() => aU(67687)))]))) : pU.push(Promise.all([aU.e(413).then((() => aU(67694)))])), super._gatherImports(UU, pU)
      }
      constructor(UU) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BU.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: YU.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(UU) {
        if (!(UU < 0 || UU > 5)) switch (this._face = UU, this._face) {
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
    YU.FragmentUrl = "passCube";
    (() => {
      var UU;
      let pU, aU = CU,
        EU = [];
      UU = class extends aU {
        get face() {
          return this._effectWrapper.face
        }
        set face(UU) {
          this._effectWrapper.face = UU
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(UU, pU) {
          let aU = arguments.length > 4 ? arguments[4] : void 0;
          const cU = {
            size: "number" === typeof pU ? pU : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: aU,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...pU
          };
          super(UU, uU.FragmentUrl, {
            effectWrapper: "number" !== typeof pU && pU.effectWrapper ? void 0 : new YU(UU, aU, cU),
            ...cU
          }), (0, hU.j)(this, EU)
        }
        static _Parse(pU, aU, EU, cU) {
          return MU.c.Parse((() => new UU(pU.name, pU.options, aU, pU.renderTargetSamplingMode, pU._engine, pU.reusable)), pU, EU, cU)
        }
      }, (() => {
        const cU = "function" === typeof Symbol && Symbol.metadata ? Object.create(aU[Symbol.metadata] ?? null) : void 0;
        pU = [(0, nU.H)()], (0, hU.h)(UU, null, pU, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: UU => "face" in UU,
            get: UU => UU.face
          },
          metadata: cU
        }, null, EU), cU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cU
        })
      })()
    })();
    var NU = aU(44557);
    NU.f, NU.c;
    aU(56227);
    var LU = aU(44549);
    const GU = "image/png",
      SU = [134, 22, 135, 150, 246, 214, 150, 54];

    function iU(UU) {
      const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let aU = 0;
      for (let dU = 0; dU < SU.length; dU++)
        if (pU.getUint8(aU++) !== SU[dU]) return fU.b.Error("Not a babylon environment map"), null;
      let EU, cU = "";
      for (; EU = pU.getUint8(aU++);) cU += String.fromCharCode(EU);
      let XU = JSON.parse(cU);
      return XU = jU(XU), XU.binaryDataPosition = aU, XU.specular && (XU.specular.lodGenerationScale = XU.specular.lodGenerationScale || .8), XU
    }

    function jU(UU) {
      if (UU.version > 2) throw new Error(`Unsupported babylon environment map version "${UU.version}". Latest supported version is "2".`);
      return 2 === UU.version ? UU : UU = {
        ...UU,
        version: 2,
        imageType: GU
      }
    }

    function eU(UU, pU) {
      const aU = (pU = jU(pU)).specular;
      let EU = Math.log2(pU.width);
      if (EU = Math.round(EU) + 1, aU.mipmaps.length !== 6 * EU) throw new Error(`Unsupported specular mipmaps number "${aU.mipmaps.length}"`);
      const cU = new Array(EU);
      for (let XU = 0; XU < EU; XU++) {
        cU[XU] = new Array(6);
        for (let EU = 0; EU < 6; EU++) {
          const dU = aU.mipmaps[6 * XU + EU];
          cU[XU][EU] = new Uint8Array(UU.buffer, UU.byteOffset + pU.binaryDataPosition + dU.position, dU.length)
        }
      }
      return cU
    }

    function QU(UU, pU) {
      pU = jU(pU);
      const aU = new Array(6),
        EU = pU.irradiance?.irradianceTexture;
      if (EU) {
        if (6 !== EU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${EU.faces.length}"`);
        for (let cU = 0; cU < 6; cU++) {
          const XU = EU.faces[cU];
          aU[cU] = new Uint8Array(UU.buffer, UU.byteOffset + pU.binaryDataPosition + XU.position, XU.length)
        }
      }
      return aU
    }

    function tU(UU, pU, aU) {
      const EU = (aU = jU(aU)).specular;
      if (!EU) return Promise.resolve([]);
      UU._lodGenerationScale = EU.lodGenerationScale;
      const XU = [],
        dU = eU(pU, aU);
      XU.push(yU(UU, dU, aU.imageType));
      const HU = aU.irradiance?.irradianceTexture;
      if (HU) {
        const EU = QU(pU, aU);
        let dU = null;
        aU.irradiance?.irradianceTexture?.dominantDirection && (dU = cU.t.FromArray(aU.irradiance.irradianceTexture.dominantDirection)), XU.push(kU(UU, EU, HU.size, aU.imageType, dU))
      }
      return Promise.all(XU)
    }
    async function JU(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
      return await new Promise(((vU, AU) => {
        if (aU) {
          const aU = pU.createTexture(null, !0, !0, null, 1, null, (UU => {
            AU(UU)
          }), UU);
          EU?.onEffectCreatedObservable.addOnce((HU => {
            HU.executeWhenCompiled((() => {
              EU.externalTextureSamplerBinding = !0, EU.onApply = EU => {
                EU._bindTexture("textureSampler", aU), EU.setFloat2("scale", 1, pU._features.needsInvertingBitmap && UU instanceof ImageBitmap ? -1 : 1)
              }, pU.scenes.length && (pU.scenes[0].postProcessManager.directRender([EU], hU, !0, XU, dU), pU.restoreDefaultFramebuffer(), aU.dispose(), URL.revokeObjectURL(cU), vU())
            }))
          }))
        } else {
          if (pU._uploadImageToTexture(DU, UU, XU, dU), HU) {
            const aU = sU[dU];
            aU && pU._uploadImageToTexture(aU._texture, UU, XU, 0)
          }
          vU()
        }
      }))
    }
    async function yU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GU;
      const EU = UU.KV();
      UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, EU.updateTextureSamplingMode(3, UU), await oU(UU, pU, !0, aU), UU.isReady = !0
    }
    async function kU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU,
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const XU = UU.KV(),
        dU = new HU.e(XU, 5),
        hU = new sU.b(XU, dU);
      UU._irradianceTexture = hU, hU._dominantDirection = cU, dU.isCube = !0, dU.format = 5, dU.type = 0, dU.generateMipMaps = !0, dU._cachedAnisotropicFilteringLevel = null, dU.generateMipMaps = !0, dU.width = aU, dU.height = aU, XU.updateTextureSamplingMode(3, dU), await oU(dU, [pU], !1, EU), XU.generateMipMapsForCubemap(dU), dU.isReady = !0
    }
    async function oU(UU, pU, cU) {
      let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU;
      if (!(0, EU.h)(UU.width)) throw new Error("Texture size must be a power of two");
      const hU = (0, XU.h)(UU.width) + 1,
        DU = UU.KV();
      let vU = !1,
        AU = !1,
        nU = null,
        MU = null,
        KU = null;
      const VU = DU.getCaps();
      VU.textureLOD ? DU._features.supportRenderAndCopyToLodForFloatTextures ? VU.textureHalfFloatRender && VU.textureHalfFloatLinearFiltering ? (vU = !0, UU.type = 2) : VU.textureFloatRender && VU.textureFloatLinearFiltering && (vU = !0, UU.type = 1) : vU = !1 : (vU = !1, AU = cU);
      let bU = 0;
      if (vU) DU.isWebGPU ? (bU = 1, await aU.e(395).then((() => aU(67616)))) : await aU.e(389).then((() => aU(67618))), nU = new CU("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, DU, !1, void 0, UU.type, void 0, null, !1, void 0, bU), UU._isRGBD = !1, UU.invertY = !1, MU = DU.createRenderTargetCubeTexture(UU.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: UU.type,
        format: 5
      });
      else if (UU._isRGBD = !0, UU.invertY = !0, AU) {
        const pU = 3;
        KU = {};
        const aU = UU._lodGenerationScale,
          EU = UU._lodGenerationOffset;
        for (let cU = 0; cU < pU; cU++) {
          const XU = (hU - 1) * aU + EU,
            dU = EU + (XU - EU) * (1 - cU / (pU - 1)),
            vU = Math.round(Math.min(Math.max(dU, 0), XU)),
            AU = new HU.e(DU, 2);
          AU.isCube = !0, AU.invertY = !0, AU.generateMipMaps = !1, DU.updateTextureSamplingMode(2, AU);
          const nU = new sU.b(null);
          switch (nU._isCube = !0, nU._texture = AU, KU[vU] = nU, cU) {
            case 0:
              UU._lodTextureLow = nU;
              break;
            case 1:
              UU._lodTextureMid = nU;
              break;
            case 2:
              UU._lodTextureHigh = nU
          }
        }
      }
      const rU = [];
      for (let aU = 0; aU < pU.length; aU++)
        for (let EU = 0; EU < 6; EU++) {
          const cU = pU[aU][EU],
            XU = (0, LU.d)(cU),
            HU = new Blob([XU], {
              type: dU
            }),
            sU = URL.createObjectURL(HU);
          let hU;
          if (DU._features.forceBitmapOverHTMLImageElement) hU = DU.createImageBitmap(HU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async pU => await JU(pU, DU, vU, nU, sU, EU, aU, AU, KU, MU, UU)));
          else {
            const pU = new Image;
            pU.src = sU, hU = new Promise(((cU, XU) => {
              pU.onload = () => {
                JU(pU, DU, vU, nU, sU, EU, aU, AU, KU, MU, UU).then((() => cU())).catch((UU => {
                  XU(UU)
                }))
              }, pU.onerror = UU => {
                XU(UU)
              }
            }))
          }
          rU.push(hU)
        }
      if (await Promise.all(rU), pU.length < hU) {
        let aU;
        const EU = Math.pow(2, hU - 1 - pU.length),
          cU = EU * EU * 4;
        switch (UU.type) {
          case 0:
            aU = new Uint8Array(cU);
            break;
          case 2:
            aU = new Uint16Array(cU);
            break;
          case 1:
            aU = new Float32Array(cU)
        }
        for (let XU = pU.length; XU < hU; XU++)
          for (let pU = 0; pU < 6; pU++) DU._uploadArrayBufferViewToTexture(MU?.texture || UU, aU, pU, XU)
      }
      if (MU) {
        const pU = UU._irradianceTexture;
        UU._irradianceTexture = null, DU._releaseTexture(UU), MU._swapAndDie(UU), UU._irradianceTexture = pU
      }
      nU && nU.dispose(), AU && (UU._lodTextureHigh && UU._lodTextureHigh._texture && (UU._lodTextureHigh._texture.isReady = !0), UU._lodTextureMid && UU._lodTextureMid._texture && (UU._lodTextureMid._texture.isReady = !0), UU._lodTextureLow && UU._lodTextureLow._texture && (UU._lodTextureLow._texture.isReady = !0))
    }

    function gU(UU, pU) {
      const aU = (pU = jU(pU)).irradiance;
      if (!aU) return;
      const EU = new dU.g;
      cU.t.FromArrayToRef(aU.x, 0, EU.x), cU.t.FromArrayToRef(aU.y, 0, EU.y), cU.t.FromArrayToRef(aU.z, 0, EU.z), cU.t.FromArrayToRef(aU.xx, 0, EU.xx), cU.t.FromArrayToRef(aU.yy, 0, EU.yy), cU.t.FromArrayToRef(aU.zz, 0, EU.zz), cU.t.FromArrayToRef(aU.yz, 0, EU.yz), cU.t.FromArrayToRef(aU.zx, 0, EU.zx), cU.t.FromArrayToRef(aU.xy, 0, EU.xy), UU._sphericalPolynomial = EU
    }
    var mU = aU(56185);
    let wU = !1;
    class OU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, pU, aU, EU, cU) {
        if (Array.isArray(UU)) return;
        const XU = iU(UU);
        if (XU) {
          pU.width = XU.width, pU.height = XU.width;
          try {
            wU || (wU = !0, sU.b.prototype._sphericalPolynomialTargetSize = 0, sU.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(sU.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = mU.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((UU => {
                    this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(UU) {
                this._texture && (this._texture._sphericalPolynomial = UU)
              },
              enumerable: !0,
              configurable: !0
            })), gU(pU, XU), tU(pU, UU, XU).then((() => {
              pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), EU && EU()
            }), (UU => {
              cU?.("Can not upload environment levels", UU)
            }))
          } catch (dU) {
            cU?.("Can not upload environment file", dU)
          }
        } else cU && cU("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56224: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => DU
    });
    var EU = aU(44612),
      cU = aU(44683),
      XU = aU(44295),
      dU = aU(44314),
      HU = aU(44724);
    const sU = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class hU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU;
        this._fullscreenViewport = new cU.b(0, 0, 1, 1);
        const aU = pU.positions ?? sU.positions,
          XU = pU.indices ?? sU.indices;
        this.engine = UU, this._vertexBuffers = {
          [EU.k.PositionKind]: new EU.k(UU, aU, EU.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = UU.createIndexBuffer(XU), this._indexBufferLength = XU.length, this._onContextRestoredObserver = UU.onContextRestoredObservable.add((() => {
          this._indexBuffer = UU.createIndexBuffer(XU);
          for (const UU in this._vertexBuffers) {
            this._vertexBuffers[UU]._rebuild()
          }
        }))
      }
      setViewport() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(UU)
      }
      bindBuffers(UU) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, UU)
      }
      applyEffectWrapper(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = pU, this.engine.stencilState.stencilTest = aU, this.engine.enableEffect(UU.drawWrapper), this.bindBuffers(UU.effect), UU.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(UU) {
        return void 0 !== UU.renderTarget
      }
      render(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!UU.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const aU = null === pU ? null : this._isRenderTargetTexture(pU) ? pU.renderTarget : pU;
        aU && this.engine.bindFramebuffer(aU), this.applyEffectWrapper(UU), this.draw(), aU && this.engine.unBindFramebuffer(aU), this.restoreStates()
      }
      dispose() {
        const UU = this._vertexBuffers[EU.k.PositionKind];
        UU && (UU.dispose(), delete this._vertexBuffers[EU.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class DU {
      static RegisterShaderCodeProcessing(UU, pU) {
        pU ? DU._CustomShaderCodeProcessing[UU ?? ""] = pU : delete DU._CustomShaderCodeProcessing[UU ?? ""]
      }
      static _GetShaderCodeProcessing(UU) {
        return DU._CustomShaderCodeProcessing[UU] ?? DU._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(UU) {
        this.options.name = UU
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
      set effect(UU) {
        this._drawWrapper.effect = UU
      }
      constructor(UU) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new XU.d(void 0, !0), this.onApplyObservable = new XU.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...UU,
          name: UU.name || "effectWrapper",
          engine: UU.engine,
          uniforms: UU.uniforms || UU.uniformNames || [],
          uniformNames: void 0,
          samplers: UU.samplers || UU.samplerNames || [],
          samplerNames: void 0,
          attributeNames: UU.attributeNames || ["position"],
          uniformBuffers: UU.uniformBuffers || [],
          defines: UU.defines || "",
          useShaderStore: UU.useShaderStore || !1,
          vertexUrl: UU.vertexUrl || UU.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: UU.fragmentShader || "pass",
          indexParameters: UU.indexParameters,
          blockCompilation: UU.blockCompilation || !1,
          shaderLanguage: UU.shaderLanguage || 0,
          onCompiled: UU.onCompiled || void 0,
          extraInitializations: UU.extraInitializations || void 0,
          extraInitializationsAsync: UU.extraInitializationsAsync || void 0,
          useAsPostProcess: UU.useAsPostProcess ?? !1,
          allowEmptySourceTexture: UU.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), UU.vertexUrl || UU.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new HU.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const pU = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, pU, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EU = arguments.length > 2 ? arguments[2] : void 0,
          cU = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, cU && this._importPromises.push(...cU);
        const XU = this.options.engine.isWebGPU && !DU.ForceGLSL;
        this._gatherImports(XU, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(XU && this._webGPUReady ? aU.e(402).then((() => aU(67622))) : aU.e(403).then((() => aU(67628)))), void 0 !== EU && EU(XU, this._importPromises), XU && this._webGPUReady && (this.options.shaderLanguage = 1), UU || this.updateEffect(pU)
      }
      updateEffect() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EU = arguments.length > 3 ? arguments[3] : void 0,
          cU = arguments.length > 4 ? arguments[4] : void 0,
          XU = arguments.length > 5 ? arguments[5] : void 0,
          HU = arguments.length > 6 ? arguments[6] : void 0,
          sU = arguments.length > 7 ? arguments[7] : void 0;
        const hU = DU._GetShaderCodeProcessing(this.name);
        if (hU?.defineCustomBindings) {
          const EU = pU?.slice() ?? [];
          EU.push(...this.options.uniforms);
          const cU = aU?.slice() ?? [];
          cU.push(...this.options.samplers), UU = hU.defineCustomBindings(this.name, UU, EU, cU), pU = EU, aU = cU
        }
        this.options.defines = UU || "";
        const vU = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let AU;
        AU = this.options.extraInitializationsAsync ? async () => {
          await (vU?.()), await this.options.extraInitializationsAsync()
        }: vU, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: HU ?? this._shaderPath.vertex,
          fragment: sU ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: pU || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: aU || this.options.samplers,
          defines: null !== UU ? UU : "",
          fallbacks: null,
          onCompiled: cU ?? this.options.onCompiled,
          onError: XU ?? null,
          indexParameters: EU || this.options.indexParameters,
          processCodeAfterIncludes: hU?.processCodeAfterIncludes ? (UU, pU) => hU.processCodeAfterIncludes(this.name, UU, pU) : null,
          processFinalCode: hU?.processFinalCode ? (UU, pU) => hU.processFinalCode(this.name, UU, pU) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: AU
        }, this.options.engine) : this._drawWrapper.effect = new dU.c(this._shaderPath, this.options.attributeNames, pU || this.options.uniforms, aU || this.options.samplerNames, this.options.engine, UU, void 0, cU || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, AU), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !UU && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), DU._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.KV().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    DU.ForceGLSL = !1, DU._CustomShaderCodeProcessing = {}
  },
  56185: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(44459),
      cU = aU(44477),
      XU = aU(44453),
      dU = aU(44461),
      HU = aU(44517);
    class sU {
      constructor(UU, pU, aU, EU) {
        this.name = UU, this.worldAxisForNormal = pU, this.worldAxisForFileX = aU, this.worldAxisForFileY = EU
      }
    }
    class hU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.CpU()?.KV().flushFramebuffer();
        const pU = UU.getSize().width,
          aU = UU._sphericalPolynomialTargetSize,
          EU = aU > 0 ? this._NearestPow2Floor(aU) : 0,
          cU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          XU = EU > 0 && EU < pU && cU,
          dU = XU ? Math.max(0, Math.round(Math.log2(pU / EU))) : 0,
          HU = XU ? Math.max(1, Math.floor(pU / Math.pow(2, dU))) : pU,
          sU = UU.readPixels(0, dU, void 0, !1),
          hU = UU.readPixels(1, dU, void 0, !1);
        let DU, vU;
        UU.isRenderTarget ? (DU = UU.readPixels(3, dU, void 0, !1), vU = UU.readPixels(2, dU, void 0, !1)) : (DU = UU.readPixels(2, dU, void 0, !1), vU = UU.readPixels(3, dU, void 0, !1));
        const AU = UU.readPixels(4, dU, void 0, !1),
          nU = UU.readPixels(5, dU, void 0, !1),
          MU = UU.gammaSpace,
          KU = EU > 0 && EU < pU && !XU;
        return new Promise((UU => {
          Promise.all([hU, sU, DU, vU, AU, nU]).then((aU => {
            let [cU, XU, dU, sU, hU, DU] = aU, vU = HU;
            if (KU) {
              const UU = 4;
              cU = this._DownsampleFace(cU, pU, EU, UU), XU = this._DownsampleFace(XU, pU, EU, UU), dU = this._DownsampleFace(dU, pU, EU, UU), sU = this._DownsampleFace(sU, pU, EU, UU), hU = this._DownsampleFace(hU, pU, EU, UU), DU = this._DownsampleFace(DU, pU, EU, UU), vU = EU
            }
            const AU = {
              size: vU,
              right: XU,
              left: cU,
              up: dU,
              down: sU,
              front: hU,
              back: DU,
              format: 5,
              type: cU instanceof Float32Array ? 1 : 0,
              gammaSpace: MU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(AU))
          }))
        }))
      }
      static _AreaElement(UU, pU) {
        return Math.atan2(UU * pU, Math.sqrt(UU * UU + pU * pU + 1))
      }
      static _DownsampleFace(UU, pU, aU, EU) {
        const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          XU = aU * aU * EU,
          dU = new Float32Array(XU),
          HU = pU / aU,
          sU = 1 / (HU * HU);
        for (let DU = 0; DU < aU; DU++) {
          const UU = Math.floor(DU * HU),
            XU = Math.floor((DU + 1) * HU);
          for (let hU = 0; hU < aU; hU++) {
            const vU = Math.floor(hU * HU),
              AU = Math.floor((hU + 1) * HU),
              nU = (DU * aU + hU) * EU;
            for (let aU = 0; aU < EU; aU++) {
              let HU = 0;
              for (let dU = UU; dU < XU; dU++)
                for (let UU = vU; UU < AU; UU++) HU += cU[(dU * pU + UU) * EU + aU];
              dU[nU + aU] = HU * sU
            }
          }
        }
        if (UU instanceof Float32Array) return dU;
        const hU = new(0, UU.constructor)(XU);
        for (let DU = 0; DU < XU; DU++) hU[DU] = dU[DU] + .5 | 0;
        return hU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aU = pU > 0 ? this._NearestPow2Floor(pU) : 0;
        if (aU > 0 && UU.size > aU) {
          const pU = 5 === UU.format ? 4 : 3,
            EU = ["right", "left", "up", "down", "front", "back"],
            cU = {};
          for (const XU of EU) cU[XU] = this._DownsampleFace(UU[XU], UU.size, aU, pU);
          UU = {
            ...UU,
            ...cU,
            size: aU
          }
        }
        const EU = new XU.c;
        let sU = 0;
        const hU = 2 / UU.size,
          DU = hU,
          vU = .5 * hU,
          AU = vU - 1;
        for (let XU = 0; XU < 6; XU++) {
          const pU = this._FileFaces[XU],
            aU = UU[pU.name];
          let nU = AU;
          const MU = 5 === UU.format ? 4 : 3;
          for (let XU = 0; XU < UU.size; XU++) {
            let KU = AU;
            for (let DU = 0; DU < UU.size; DU++) {
              const AU = pU.worldAxisForFileX.scale(KU).add(pU.worldAxisForFileY.scale(nU)).add(pU.worldAxisForNormal);
              AU.normalize();
              const VU = this._AreaElement(KU - vU, nU - vU) - this._AreaElement(KU - vU, nU + vU) - this._AreaElement(KU + vU, nU - vU) + this._AreaElement(KU + vU, nU + vU);
              let bU = aU[XU * UU.size * MU + DU * MU + 0],
                CU = aU[XU * UU.size * MU + DU * MU + 1],
                rU = aU[XU * UU.size * MU + DU * MU + 2];
              isNaN(bU) && (bU = 0), isNaN(CU) && (CU = 0), isNaN(rU) && (rU = 0), 0 === UU.type && (bU /= 255, CU /= 255, rU /= 255), UU.gammaSpace && (bU = Math.pow((0, cU.d)(bU), dU.l), CU = Math.pow((0, cU.d)(CU), dU.l), rU = Math.pow((0, cU.d)(rU), dU.l));
              const TU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(bU, CU, rU);
                if (UU > TU) {
                  const pU = TU / UU;
                  bU *= pU, CU *= pU, rU *= pU
                }
              } else bU = (0, cU.d)(bU, 0, TU), CU = (0, cU.d)(CU, 0, TU), rU = (0, cU.d)(rU, 0, TU);
              const fU = new HU.d(bU, CU, rU);
              EU.addLight(AU, fU, VU), sU += VU, KU += hU
            }
            nU += DU
          }
        }
        const nU = 6 * (4 * Math.PI) / 6 / sU;
        return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
      }
    }
    hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, -1)), new sU("front", new EU.t(0, 0, 1), new EU.t(1, 0, 0), new EU.t(0, -1, 0)), new sU("back", new EU.t(0, 0, -1), new EU.t(-1, 0, 0), new EU.t(0, -1, 0))], hU.MAX_HDRI_VALUE = 4096, hU.PRESERVE_CLAMPED_COLORS = !1
  },
  56227: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Dispose: () => rU,
      DumpData: () => CU,
      DumpDataAsync: () => bU,
      DumpFramebuffer: () => VU,
      DumpTools: () => TU,
      EncodeImageAsync: () => KU,
      RegisterDumpTools: () => WU
    });
    var EU = aU(44491),
      cU = aU(56224),
      XU = aU(44573),
      dU = aU(44477),
      HU = aU(44300),
      sU = aU(44317),
      hU = aU(44544),
      DU = aU(44496);
    let vU = null;
    async function AU() {
      const UU = HU.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
      UU instanceof OffscreenCanvas && sU.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
      const {
        ThinEngine: pU
      } = await Promise.resolve().then((() => aU(44309)));
      if (!pU.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
      const EU = new pU(UU, !1, {
        preserveDrawingBuffer: !0,
        depth: !1,
        stencil: !1,
        alpha: !0,
        premultipliedAlpha: !1,
        antialias: !1,
        failIfMajorPerformanceCaveat: !1
      });
      HU.d.Instances.pop(), HU.d.OnEnginesDisposedObservable.add((UU => {
        EU && UU !== EU && !EU.fpU && 0 === HU.d.Instances.length && rU()
      })), EU.getCaps().parallelShaderCompile = void 0;
      const XU = new cU.e(EU),
        {
          passPixelShader: dU
        } = await aU.e(411).then((() => aU(67679))),
        hU = new cU.g({
          engine: EU,
          name: dU.name,
          fragmentShader: dU.shader,
          samplerNames: ["textureSampler"]
        });
      return {
        canvas: UU,
        dumpEngine: {
          engine: EU,
          renderer: XU,
          wrapper: hU
        }
      }
    }
    async function nU() {
      return vU || (vU = AU()), await vU
    }
    let MU = (() => {
      var UU;
      let pU, aU = [];
      return UU = class {
        static async EncodeImageAsync(UU, pU, aU, EU, cU, dU) {
          const HU = await nU(),
            sU = HU.dumpEngine;
          sU.engine.setSize(pU, aU, !0);
          const hU = sU.engine.createRawTexture(UU, pU, aU, 5, !1, !cU, 1);
          return sU.renderer.setViewport(), sU.renderer.applyEffectWrapper(sU.wrapper), sU.wrapper.effect._bindTexture("textureSampler", hU), sU.renderer.draw(), hU.dispose(), await new Promise(((UU, pU) => {
            XU.g.ToBlob(HU.canvas, (aU => {
              aU ? UU(aU) : pU(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), EU, dU)
          }))
        }
      }, (() => {
        const cU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pU = [DU.g], (0, EU.h)(UU, null, pU, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: UU => "EncodeImageAsync" in UU,
            get: UU => UU.EncodeImageAsync
          },
          metadata: cU
        }, null, aU), cU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cU
        }), (0, EU.j)(UU, aU)
      })(), UU
    })();
    const KU = MU.EncodeImageAsync;
    async function VU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        XU = arguments.length > 5 ? arguments[5] : void 0,
        dU = arguments.length > 6 ? arguments[6] : void 0;
      const HU = await aU.readPixels(0, 0, UU, pU);
      CU(UU, pU, new Uint8Array(HU.buffer), EU, cU, XU, !0, void 0, dU)
    }
    async function bU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        cU = arguments.length > 4 ? arguments[4] : void 0,
        HU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        DU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        vU = arguments.length > 7 ? arguments[7] : void 0;
      if (aU instanceof Float32Array) {
        const UU = new Uint8Array(aU.length);
        let pU = aU.length;
        for (; pU--;) {
          const EU = aU[pU];
          UU[pU] = Math.round(255 * (0, dU.d)(EU))
        }
        aU = UU
      }
      const AU = await MU.EncodeImageAsync(aU, UU, pU, EU, HU, vU);
      void 0 !== cU && XU.g.DownloadBlob(AU, cU), AU.type !== EU && sU.b.Warn(`DumpData: The requested mimeType '${EU}' is not supported. The result has mimeType '${AU.type}' instead.`);
      const nU = await AU.arrayBuffer();
      return DU ? nU : `data:${EU};base64,${(0,hU.i)(nU)}`
    }

    function CU(UU, pU, aU, EU) {
      let cU = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== cU || EU || (cU = ""), bU(UU, pU, aU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", cU, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((UU => {
        EU && EU(UU)
      }))
    }

    function rU() {
      vU && (vU?.then((UU => {
        UU.canvas instanceof HTMLCanvasElement && UU.canvas.remove(), UU.dumpEngine && (UU.dumpEngine.engine.dispose(), UU.dumpEngine.renderer.dispose(), UU.dumpEngine.wrapper.dispose())
      })), vU = null)
    }
    const TU = {
      DumpData: CU,
      DumpDataAsync: bU,
      DumpFramebuffer: VU,
      Dispose: rU
    };
    let fU = !1;

    function WU() {
      if (fU) return;
      fU = !0;
      XU.g.DumpData = CU, XU.g.DumpDataAsync = bU, XU.g.DumpFramebuffer = VU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);