export const id = 369;
export const ids = [369];
export const modules = {
  54868: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _ENVTextureLoader: () => QV
    });
    var kV = FV(43422),
      iV = FV(43467),
      lV = FV(43487),
      fV = FV(43460),
      KV = FV(43315),
      yV = FV(43505),
      IV = (FV(43593), FV(43514)),
      dV = FV(43614),
      XV = FV(43319),
      MV = FV(43331),
      LV = FV(43523),
      jV = FV(43541),
      RV = FV(43500),
      eV = FV(43388),
      gV = FV(54876);
    let YV = (() => {
        var VV;
        let GV, lV, fV, KV, yV, MV, eV, YV, wV, OV, tV, qV, AV, TV, cV, pV, aV = [],
          BV = [],
          mV = [],
          DV = [],
          CV = [],
          UV = [],
          JV = [],
          EV = [],
          uV = [],
          rV = [],
          ZV = [],
          WV = [],
          vV = [],
          SV = [],
          PV = [],
          HV = [],
          nV = [],
          xV = [],
          sV = [],
          NV = [],
          zV = [],
          bV = [],
          hV = [],
          QV = [],
          VG = [],
          GG = [],
          FG = [],
          kG = [],
          iG = [];
        return VV = class {
          static get ForceGLSL() {
            return gV.f.ForceGLSL
          }
          static set ForceGLSL(VV) {
            gV.f.ForceGLSL = VV
          }
          static RegisterShaderCodeProcessing(VV, GV) {
            gV.f.RegisterShaderCodeProcessing(VV, GV)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(VV) {
            this._effectWrapper.name = VV
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(VV) {
            this._effectWrapper.alphaMode = VV
          }
          get samples() {
            return this._samples
          }
          set samples(VV) {
            this._samples = Math.min(VV, this._engine.getCaps().maxMSAASamples), this._textures.forEach((VV => {
              VV.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(VV) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), VV && (this._onActivateObserver = this.onActivateObservable.add(VV))
          }
          set onSizeChanged(VV) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(VV)
          }
          set onApply(VV) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(VV)
          }
          set onBeforeRender(VV) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(VV)
          }
          set onAfterRender(VV) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(VV)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(VV) {
            this._forcedOutputTexture = VV
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.dFV
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.XFV(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(GV, FV, kV, lV, fV, KV) {
            let yV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              MV = arguments.length > 7 ? arguments[7] : void 0,
              LV = arguments.length > 8 ? arguments[8] : void 0,
              jV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              RV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              eV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              YV = arguments.length > 12 ? arguments[12] : void 0,
              wV = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              OV = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              tV = arguments.length > 15 ? arguments[15] : void 0,
              qV = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, IV.n)(this, aV), null), this.uniqueId = (0, IV.n)(this, BV, void 0), this.width = ((0, IV.n)(this, mV), (0, IV.n)(this, DV, -1)), this.height = ((0, IV.n)(this, CV), (0, IV.n)(this, UV, -1)), this.nodeMaterialSource = ((0, IV.n)(this, JV), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, IV.n)(this, EV, void 0), this.clearColor = ((0, IV.n)(this, uV), (0, IV.n)(this, rV, void 0)), this.autoClear = ((0, IV.n)(this, ZV), (0, IV.n)(this, WV, !0)), this.forceAutoClearInAlphaMode = ((0, IV.n)(this, vV), (0, IV.n)(this, SV, !1)), this.alphaConstants = ((0, IV.n)(this, PV), (0, IV.n)(this, HV, void 0)), this.animations = ((0, IV.n)(this, nV), []), this.enablePixelPerfectMode = (0, IV.n)(this, xV, !1), this.forceFullscreenViewport = ((0, IV.n)(this, sV), (0, IV.n)(this, NV, !0)), this.inspectableCustomProperties = (0, IV.n)(this, zV), this.scaleMode = (0, IV.n)(this, bV, 1), this.alwaysForcePOT = ((0, IV.n)(this, hV), (0, IV.n)(this, QV, !1)), this._samples = ((0, IV.n)(this, VG), (0, IV.n)(this, GG, 1)), this.adaptScaleToCurrentViewport = ((0, IV.n)(this, FG), (0, IV.n)(this, kG, !1)), this.doNotSerialize = ((0, IV.n)(this, iG), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new dV.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new iV.n(1, 1), this._texelSize = iV.n.Zero(), this.onActivateObservable = new XV.d, this.onSizeChangedObservable = new XV.d, this.onApplyObservable = new XV.d, this.onBeforeRenderObservable = new XV.d, this.onAfterRenderObservable = new XV.d, this.MFV = new XV.d, oV();
            let AV, TV = 1,
              cV = null;
            if (kV && !Array.isArray(kV)) {
              const VV = kV;
              kV = VV.uniforms ?? null, lV = VV.samplers ?? null, TV = VV.size ?? 1, KV = VV.camera ?? null, yV = VV.samplingMode ?? 1, MV = VV.engine, LV = VV.reusable, jV = Array.isArray(VV.defines) ? VV.defines.join("\n") : VV.defines ?? null, RV = VV.textureType ?? 0, eV = VV.vertexUrl ?? "postprocess", YV = VV.indexParameters, wV = VV.blockCompilation ?? !1, OV = VV.textureFormat ?? 5, tV = VV.shaderLanguage ?? 0, cV = VV.uniformBuffers ?? null, qV = VV.extraInitializations, AV = VV.effectWrapper
            } else fV && (TV = "number" === typeof fV ? fV : {
              width: fV.width,
              height: fV.height
            });
            if (this._useExistingThinPostProcess = !!AV, this._effectWrapper = AV ?? new gV.f({
                name: GV,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: FV,
                engine: MV || KV?.IFV().JR(),
                uniforms: kV,
                samplers: lV,
                uniformBuffers: cV,
                defines: jV,
                vertexUrl: eV,
                indexParameters: YV,
                blockCompilation: !0,
                shaderLanguage: tV,
                extraInitializations: void 0
              }), this.name = GV, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != KV ? (this.dFV = KV, this._scene = KV.IFV(), KV.attachPostProcess(this), this._engine = this._scene.JR(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : MV && (this._engine = MV, this._engine.postProcesses.push(this)), this._options = TV, this.renderTargetSamplingMode = yV || 1, this._reusable = LV || !1, this._textureType = RV, this._textureFormat = OV, this._shaderLanguage = tV || 0, this._samplers = lV || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = FV, this._vertexUrl = eV, this._parameters = kV || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = cV || [], this._indexParameters = YV, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const GV = [];
              this._gatherImports(this._engine.isWebGPU && !VV.ForceGLSL, GV), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(wV, jV, qV, GV)
            }
          }
          _gatherImports() {
            let VV = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? VV.push(Promise.all([FV.e(392).then((() => FV(66161)))])) : VV.push(Promise.all([FV.e(393).then((() => FV(66167)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          JR() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(VV) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = VV, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new dV.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kV = arguments.length > 3 ? arguments[3] : void 0,
              iV = arguments.length > 4 ? arguments[4] : void 0,
              lV = arguments.length > 5 ? arguments[5] : void 0,
              fV = arguments.length > 6 ? arguments[6] : void 0,
              KV = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(VV, GV, FV, kV, iV, lV, fV, KV), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let iV = 0; iV < this._textureCache.length; iV++)
              if (this._textureCache[iV].texture.width === VV.width && this._textureCache[iV].texture.height === VV.height && this._textureCache[iV].postProcessChannel === FV && this._textureCache[iV].texture._generateDepthBuffer === GV.generateDepthBuffer && this._textureCache[iV].texture.samples === GV.samples) return this._textureCache[iV].texture;
            const kV = this._engine.createRenderTargetTexture(VV, GV);
            return this._textureCache.push({
              texture: kV,
              postProcessChannel: FV,
              lastUsedRenderId: -1
            }), kV
          }
          _flushTextureCache() {
            const VV = this._renderId;
            for (let GV = this._textureCache.length - 1; GV >= 0; GV--)
              if (VV - this._textureCache[GV].lastUsedRenderId > 100) {
                let VV = !1;
                for (let FV = 0; FV < this._textures.length; FV++)
                  if (this._textures.data[FV] === this._textureCache[GV].texture) {
                    VV = !0;
                    break
                  } VV || (this._textureCache[GV].texture.dispose(), this._textureCache.splice(GV, 1))
              }
          }
          resize(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = VV, this.height = GV;
            let lV = null;
            if (FV)
              for (let yV = 0; yV < FV._postProcesses.length; yV++)
                if (null !== FV._postProcesses[yV]) {
                  lV = FV._postProcesses[yV];
                  break
                } const fV = {
                width: this.width,
                height: this.height
              },
              KV = {
                generateMipMaps: kV,
                generateDepthBuffer: iV || lV === this,
                generateStencilBuffer: (iV || lV === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(fV, KV, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(fV, KV, 1)), this._texelSize.XFV(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let VV;
            if (this._shareOutputWithPostProcess) VV = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) VV = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let GV;
              VV = this.inputTexture;
              for (let FV = 0; FV < this._textureCache.length; FV++)
                if (this._textureCache[FV].texture === VV) {
                  GV = this._textureCache[FV];
                  break
                } GV && (GV.lastUsedRenderId = this._renderId)
            }
            return VV
          }
          activate(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FV = arguments.length > 2 ? arguments[2] : void 0;
            const iV = null === VV || void 0 !== VV.cameraRigMode ? VV || this.dFV : null,
              lV = iV?.IFV() ?? VV,
              fV = lV.JR(),
              KV = fV.getCaps().maxTextureSize,
              yV = (GV ? GV.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              IV = (GV ? GV.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let dV = this._options.width || yV,
              XV = this._options.height || IV;
            const MV = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let LV = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const VV = fV.currentViewport;
                VV && (dV *= VV.width, XV *= VV.height)
              }(MV || this.alwaysForcePOT) && (this._options.width || (dV = fV.needPOTTextures ? (0, kV.g)(dV, KV, this.scaleMode) : dV), this._options.height || (XV = fV.needPOTTextures ? (0, kV.g)(XV, KV, this.scaleMode) : XV)), this.width === dV && this.height === XV && (LV = this._getTarget()) || this.resize(dV, XV, iV, MV, FV), this._textures.forEach((VV => {
                VV.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(VV, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return LV || (LV = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.XFV(yV / dV, IV / XV), this._engine.bindFramebuffer(LV, 0, yV, IV, this.forceFullscreenViewport)) : (this._scaleRatio.XFV(1, 1), this._engine.bindFramebuffer(LV, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(iV), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : lV.clearColor, lV._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), LV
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
            let VV;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.JR().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), VV = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", VV?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let VV = this._textureCache.length - 1; VV >= 0; VV--) this._textureCache[VV].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(VV) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = VV.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(VV) {
            let GV;
            if (VV = VV || this.dFV, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (GV = this._parentContainer.postProcesses.indexOf(this), GV > -1 && this._parentContainer.postProcesses.splice(GV, 1), this._parentContainer = null), GV = this._engine.postProcesses.indexOf(this), -1 !== GV && this._engine.postProcesses.splice(GV, 1), this.MFV.notifyObservers(), VV) {
              if (VV.detachPostProcess(this), GV = VV._postProcesses.indexOf(this), 0 === GV && VV._postProcesses.length > 0) {
                const VV = this.dFV._getFirstPostProcess();
                VV && VV.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const VV = jV.b.Serialize(this),
              GV = this.getCamera() || this._scene && this._scene.activeCamera;
            return VV.customType = "BABYLON." + this.getClassName(), VV.cameraId = GV ? GV.id : null, VV.reusable = this._reusable, VV.textureType = this._textureType, VV.fragmentUrl = this._fragmentUrl, VV.parameters = this._parameters, VV.samplers = this._samplers, VV.uniformBuffers = this._uniformBuffers, VV.options = this._options, VV.defines = this._postProcessDefines, VV.textureFormat = this._textureFormat, VV.vertexUrl = this._vertexUrl, VV.indexParameters = this._indexParameters, VV
          }
          clone() {
            const GV = this.serialize();
            GV._engine = this._engine, GV.cameraId = null;
            const FV = VV.Parse(GV, this._scene, "");
            return FV ? (FV.onActivateObservable = this.onActivateObservable.clone(), FV.onSizeChangedObservable = this.onSizeChangedObservable.clone(), FV.onApplyObservable = this.onApplyObservable.clone(), FV.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), FV.onAfterRenderObservable = this.onAfterRenderObservable.clone(), FV._prePassEffectConfiguration = this._prePassEffectConfiguration, FV) : null
          }
          static Parse(VV, GV, FV) {
            const kV = (0, RV.c)(VV.customType);
            if (!kV || !kV._Parse) return null;
            const iV = GV ? GV.getCameraById(VV.cameraId) : null;
            return kV._Parse(VV, iV, GV, FV)
          }
          static _Parse(GV, FV, kV, iV) {
            return jV.b.Parse((() => new VV(GV.name, GV.fragmentUrl, GV.parameters, GV.samplers, GV.options, FV, GV.renderTargetSamplingMode, GV._engine, GV.reusable, GV.defines, GV.textureType, GV.vertexUrl, GV.indexParameters, !1, GV.textureFormat)), GV, kV, iV)
          }
        }, (() => {
          const FV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          GV = [(0, LV.B)()], lV = [(0, LV.B)()], fV = [(0, LV.B)()], KV = [(0, LV.B)()], yV = [(0, LV.B)()], MV = [(0, LV.k)()], eV = [(0, LV.B)()], YV = [(0, LV.B)()], wV = [(0, LV.B)()], OV = [(0, LV.B)()], tV = [(0, LV.B)()], qV = [(0, LV.B)()], AV = [(0, LV.B)()], TV = [(0, LV.B)()], cV = [(0, LV.B)("samples")], pV = [(0, LV.B)()], (0, IV.k)(VV, null, lV, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name
            },
            metadata: FV
          }, null, aV), (0, IV.k)(VV, null, wV, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaMode" in VV,
              get: VV => VV.alphaMode
            },
            metadata: FV
          }, null, aV), (0, IV.k)(null, null, GV, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: VV => "uniqueId" in VV,
              get: VV => VV.uniqueId,
              set: (VV, GV) => {
                VV.uniqueId = GV
              }
            },
            metadata: FV
          }, BV, mV), (0, IV.k)(null, null, fV, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: VV => "width" in VV,
              get: VV => VV.width,
              set: (VV, GV) => {
                VV.width = GV
              }
            },
            metadata: FV
          }, DV, CV), (0, IV.k)(null, null, KV, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: VV => "height" in VV,
              get: VV => VV.height,
              set: (VV, GV) => {
                VV.height = GV
              }
            },
            metadata: FV
          }, UV, JV), (0, IV.k)(null, null, yV, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "renderTargetSamplingMode" in VV,
              get: VV => VV.renderTargetSamplingMode,
              set: (VV, GV) => {
                VV.renderTargetSamplingMode = GV
              }
            },
            metadata: FV
          }, EV, uV), (0, IV.k)(null, null, MV, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "clearColor" in VV,
              get: VV => VV.clearColor,
              set: (VV, GV) => {
                VV.clearColor = GV
              }
            },
            metadata: FV
          }, rV, ZV), (0, IV.k)(null, null, eV, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: VV => "autoClear" in VV,
              get: VV => VV.autoClear,
              set: (VV, GV) => {
                VV.autoClear = GV
              }
            },
            metadata: FV
          }, WV, vV), (0, IV.k)(null, null, YV, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceAutoClearInAlphaMode" in VV,
              get: VV => VV.forceAutoClearInAlphaMode,
              set: (VV, GV) => {
                VV.forceAutoClearInAlphaMode = GV
              }
            },
            metadata: FV
          }, SV, PV), (0, IV.k)(null, null, OV, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaConstants" in VV,
              get: VV => VV.alphaConstants,
              set: (VV, GV) => {
                VV.alphaConstants = GV
              }
            },
            metadata: FV
          }, HV, nV), (0, IV.k)(null, null, tV, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "enablePixelPerfectMode" in VV,
              get: VV => VV.enablePixelPerfectMode,
              set: (VV, GV) => {
                VV.enablePixelPerfectMode = GV
              }
            },
            metadata: FV
          }, xV, sV), (0, IV.k)(null, null, qV, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceFullscreenViewport" in VV,
              get: VV => VV.forceFullscreenViewport,
              set: (VV, GV) => {
                VV.forceFullscreenViewport = GV
              }
            },
            metadata: FV
          }, NV, zV), (0, IV.k)(null, null, AV, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "scaleMode" in VV,
              get: VV => VV.scaleMode,
              set: (VV, GV) => {
                VV.scaleMode = GV
              }
            },
            metadata: FV
          }, bV, hV), (0, IV.k)(null, null, TV, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: VV => "alwaysForcePOT" in VV,
              get: VV => VV.alwaysForcePOT,
              set: (VV, GV) => {
                VV.alwaysForcePOT = GV
              }
            },
            metadata: FV
          }, QV, VG), (0, IV.k)(null, null, cV, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: VV => "_samples" in VV,
              get: VV => VV._samples,
              set: (VV, GV) => {
                VV._samples = GV
              }
            },
            metadata: FV
          }, GG, FG), (0, IV.k)(null, null, pV, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: VV => "adaptScaleToCurrentViewport" in VV,
              get: VV => VV.adaptScaleToCurrentViewport,
              set: (VV, GV) => {
                VV.adaptScaleToCurrentViewport = GV
              }
            },
            metadata: FV
          }, kG, iG), FV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FV
          })
        })(), VV
      })(),
      wV = !1;

    function oV() {
      wV || (wV = !0, eV.e.prototype.setTextureFromPostProcess = function(VV, GV, FV) {
        let kV = null;
        GV && (GV._forcedOutputTexture ? kV = GV._forcedOutputTexture : GV._textures.data[GV._currentRenderTextureInd] && (kV = GV._textures.data[GV._currentRenderTextureInd])), this._bindTexture(VV, kV?.texture ?? null, FV)
      }, eV.e.prototype.setTextureFromPostProcessOutput = function(VV, GV, FV) {
        this._bindTexture(VV, GV?._outputTexture?.texture ?? null, FV)
      }, MV.e.prototype.setTextureFromPostProcess = function(VV, GV) {
        this._engine.setTextureFromPostProcess(this._samplers[VV], GV, VV)
      }, MV.e.prototype.setTextureFromPostProcessOutput = function(VV, GV) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[VV], GV, VV)
      }, (0, RV.f)("BABYLON.PostProcess", YV))
    }
    var OV = FV(43335),
      tV = FV(54860),
      qV = FV(43634),
      AV = FV(43623),
      TV = FV(43645),
      cV = FV(43481),
      pV = FV(43386),
      aV = FV(43681);
    class BV {
      get renderList() {
        return this._renderList
      }
      set renderList(VV) {
        this._renderList !== VV && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), VV && (this._unObserveRenderList = (0, cV.l)(VV, this._renderListHasChanged)), this._renderList = VV)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(VV) {
        VV !== this._disableImageProcessing && (this._disableImageProcessing = VV, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(VV) {
        this._disableDepthPrePass = VV, this._renderingManager.disableDepthPrePass = VV
      }
      get name() {
        return this._name
      }
      set name(VV) {
        if (this._name !== VV) {
          if (this._name = VV, this._sceneUBOs)
            for (let VV = 0; VV < this._sceneUBOs.length; ++VV) this._sceneUBOs[VV].name = `Scene ubo #${VV} for ${this.name}`;
          if (this._scene)
            for (let VV = 0; VV < this._renderPassIds.length; ++VV) {
              const GV = this._renderPassIds[VV];
              this._engine._renderPassNames[GV] = `${this._name}#${VV}`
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
      setMaterialForRendering(VV, GV) {
        let FV;
        FV = Array.isArray(VV) ? VV : [VV];
        for (let kV = 0; kV < FV.length; ++kV)
          for (let VV = 0; VV < this.options.numPasses; ++VV) {
            let iV = FV[kV];
            FV[kV].isAnInstance && (iV = FV[kV].LFV), iV.setMaterialForRenderPass(this._renderPassIds[VV], void 0 !== GV ? Array.isArray(GV) ? GV[VV] : GV : void 0)
          }
      }
      _freezeActiveMeshes(VV) {
        this._freezeActiveMeshesCancel = (0, pV.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, VV)
            for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((VV, GV) => {
          this._freezeActiveMeshesCancel = null, GV ? (OV.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), VV && OV.e.Error(VV)) : (OV.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), VV && (OV.e.Error(VV), VV.stack && OV.e.Error(VV.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
        this._isFrozen = !1
      }
      constructor(VV, GV, FV) {
        this._unObserveRenderList = null, this._renderListHasChanged = (VV, GV) => {
          const FV = this._renderList ? this._renderList.length : 0;
          if (0 === GV && FV > 0 || 0 === FV)
            for (const kV of this._scene.meshes) kV._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new XV.d, this.onAfterRenderObservable = new XV.d, this.onBeforeRenderingManagerRenderObservable = new XV.d, this.onAfterRenderingManagerRenderObservable = new XV.d, this.onInitRenderingObservable = new XV.d, this.onFinishRenderingObservable = new XV.d, this.onFastPathRenderObservable = new XV.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new dV.i(256), this._activeBoundingBoxes = new dV.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = VV, this._scene = GV, this._engine = this._scene.JR(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...FV
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new TV.c(GV), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const VV of this._scene.lights) VV.getTypeID() === aV.e.LIGHTTYPEID_CLUSTERED_CONTAINER && VV.isSupported && VV._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let VV = 0; VV < this.options.numPasses; ++VV) this._engine.releaseRenderPassId(this._renderPassIds[VV]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let VV = 0; VV < this.options.numPasses; ++VV) this._renderPassIds[VV] = this._engine.createRenderPassId(`${this.name}#${VV}`)
      }
      _createSceneUBO(VV, GV) {
        const FV = this._scene.JR(),
          kV = new AV.b(FV, void 0, GV, VV, void 0, !1);
        return kV.addUniform("viewProjection", 16), GV && kV.addUniform("viewProjectionR", 16), kV.addUniform("view", 16), kV.addUniform("projection", 16), kV.addUniform("vEyePosition", 4), kV.addUniform("inverseProjection", 16), kV
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const VV = this._engine._currentRenderTarget,
          GV = !(!VV || !VV.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const VV = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${VV} for ${this.name}`, GV)), this._sceneUBOIsMultiview.push(GV)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== GV && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, GV), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = GV);
        const FV = this._sceneUBOs[this._currentSceneUBOIndex++];
        return FV.unbindEffect(), FV
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(VV) {
        this._refreshRate = VV, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(VV, GV) {
        this.prepareRenderList(), this.initRender(VV, GV);
        const FV = this._checkReadiness();
        return this.finishRender(), FV
      }
      prepareRenderList() {
        const VV = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let GV = 0; GV < this._waitingRenderList.length; GV++) {
              const FV = this._waitingRenderList[GV],
                kV = VV.getMeshById(FV);
              kV && this.renderList.push(kV)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const VV = this._scene.meshes;
          for (let GV = 0; GV < VV.length; GV++) {
            const FV = VV[GV];
            this.renderListPredicate(FV) && this.renderList.push(FV)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(VV, GV) {
        const FV = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), FV && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(FV.getViewMatrix(), FV.getProjectionMatrix(!0)), this._scene._activeCamera = FV, this._engine.setViewport(FV.rigParent ? FV.rigParent.viewport : FV.viewport, VV, GV)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const VV = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (VV.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), VV._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== VV.activeCamera && VV.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), VV.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[VV], this.onBeforeRenderObservable.notifyObservers(VV);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(VV);
        else {
          const GV = this._prepareRenderingManager(VV),
            FV = this._scene.getOutlineRenderer?.(),
            kV = FV?.enabled;
          FV && (FV.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(VV), this._renderingManager.render(this.customRenderFunction, GV, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(VV), FV && (FV.enabled = kV)
        }
        GV || this.onAfterRenderObservable.notifyObservers(VV), this._engine.currentRenderPassId = FV
      }
      _checkReadiness() {
        const VV = this._scene,
          GV = this._engine.currentRenderPassId;
        let FV = !0;
        VV.getViewMatrix() || VV.updateTransformMatrix();
        const kV = this.options.numPasses;
        for (let iV = 0; iV < kV && FV; iV++) {
          const GV = this.renderList ? this.renderList : VV.frameGraph ? VV.meshes : VV.getActiveMeshes().data,
            lV = this.renderList || VV.frameGraph ? GV.length : VV.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[iV], this.onBeforeRenderObservable.notifyObservers(iV);
          let fV = null,
            KV = lV;
          this.getCustomRenderList && (fV = this.getCustomRenderList(iV, GV, lV), fV && (KV = fV.length)), fV || (fV = GV), this.options.doNotChangeAspectRatio || VV.updateTransformMatrix(!0);
          for (let VV = 0; VV < KV && FV; ++VV) {
            const GV = fV[VV];
            if (!GV.isEnabled() || GV.isBlocked || !GV.isVisible || !GV.jFV) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(GV, this.refreshRate, !0)) {
                FV = !1;
                continue
              }
            } else if (!GV.isReady(!0)) {
              FV = !1;
              continue
            }
            let kV = GV._edgesRenderer,
              iV = GV.hasThinInstances;
            if (GV.isAnInstance) {
              const VV = GV.LFV;
              VV.edgesShareWithInstances && VV._edgesRenderer?.isEnabled && (kV = VV._edgesRenderer, iV = !0)
            } else GV.hasInstances && GV.edgesShareWithInstances && (iV = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && kV?.isEnabled && (kV.isReady(iV) || (FV = !1))
          }
          if (this.renderParticles && VV.particlesEnabled) {
            const GV = this.particleSystemList || VV.RFV;
            for (const VV of GV) VV.isReady() || (FV = !1)
          }
          if (this.renderSprites && VV.spritesEnabled) {
            const GV = this.spriteManagerList || VV.spriteManagers;
            if (GV)
              for (const kV of GV) VV.activeCamera && 0 === (kV.layerMask & VV.activeCamera.layerMask) || kV.isReady && !kV.isReady() && (FV = !1)
          }
          this.onAfterRenderObservable.notifyObservers(iV), kV > 1 && (VV.incrementRenderId(), VV.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = GV, FV
      }
      _prepareRenderingManager() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this._scene;
        let kV, iV, lV = null;
        const fV = this.renderList ? this.renderList : FV.frameGraph ? FV.meshes : FV.getActiveMeshes().data,
          KV = this.renderList || FV.frameGraph ? fV.length : FV.getActiveMeshes().length;
        if (this.getCustomRenderList && (lV = this.getCustomRenderList(VV, fV, KV)), lV) kV = lV.length, iV = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !GV && !this._engine.isWebGPU) return fV;
          this._defaultRenderListPrepared = !0, lV = fV, kV = KV, iV = !this.renderList || this.forceLayerMaskCheck
        }
        const yV = FV.activeCamera,
          IV = this.cameraForLOD ?? yV,
          dV = FV.getBoundingBoxRenderer?.();
        if (FV._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && dV) {
            dV.reset();
            for (let VV = 0; VV < this._activeBoundingBoxes.length; VV++) {
              const GV = this._activeBoundingBoxes.data[VV];
              dV.renderList.push(GV)
            }
          }
          return lV
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), dV && dV.reset(), this.renderMeshes) {
          const VV = FV.getRenderId(),
            GV = FV.getFrameId();
          for (let fV = 0; fV < kV; fV++) {
            const kV = lV[fV];
            if (kV && !kV.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(kV, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!kV.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let lV, fV;
              if (IV) {
                const VV = kV._internalAbstractMeshDataInfo._currentLOD.get(IV);
                VV && VV[1] === GV ? lV = VV[0] : (lV = FV.customLODSelector ? FV.customLODSelector(kV, IV) : kV.getLOD(IV), VV ? (VV[0] = lV, VV[1] = GV) : kV._internalAbstractMeshDataInfo._currentLOD.set(IV, [lV, GV]))
              } else lV = kV;
              if (!lV) continue;
              if (lV !== kV && 0 !== lV.billboardMode && lV.computeWorldMatrix(), lV._preActivateForIntermediateRendering(VV), fV = !(!iV || !yV) && 0 === (kV.layerMask & yV.layerMask), kV.isEnabled() && kV.isVisible && kV.jFV && !fV) {
                if (this._activeMeshes.push(kV), lV._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, lV !== kV && lV._activate(VV, !0), this.enableBoundingBoxRendering && dV && dV._preActiveMesh(kV), kV._activate(VV, !0) && kV.jFV.length) {
                  kV.isAnInstance ? kV._internalAbstractMeshDataInfo._actAsRegularMesh && (lV = kV) : lV._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, lV._internalAbstractMeshDataInfo._isActiveIntermediate = !0, FV._prepareSkeleton(lV);
                  for (let VV = 0; VV < lV.jFV.length; VV++) {
                    const GV = lV.jFV[VV];
                    this.enableBoundingBoxRendering && dV && dV._evaluateSubMesh(kV, GV), this._renderingManager.dispatch(GV, lV)
                  }
                }
                kV._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && dV && GV)
          for (let XV = 0; XV < dV.renderList.length; XV++) {
            const VV = dV.renderList.data[XV];
            this._activeBoundingBoxes.push(VV)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const VV = this.particleSystemList || FV.RFV;
          for (let GV = 0; GV < VV.length; GV++) {
            const FV = VV[GV],
              kV = FV.emitter;
            FV.isStarted() && kV && (!kV.position || kV.isEnabled()) && this._renderingManager.dispatchParticles(FV)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return lV
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(VV, GV, FV, kV)
      }
      setRenderingAutoClearDepthStencil(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(VV, GV, FV, kV), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const VV = new BV(this.name, this._scene, this.options);
        return this.renderList && (VV.renderList = this.renderList.slice(0)), VV
      }
      dispose() {
        const VV = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          GV = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let FV = 0; FV < GV; FV++) {
          const GV = VV[FV];
          GV && void 0 !== GV.getMaterialForRenderPass(this.renderPassId) && GV.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const FV of this._sceneUBOs) FV.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === BV.REFRESHRATE_RENDER_ONCE && (this.refreshRate = BV.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    BV.REFRESHRATE_RENDER_ONCE = 0, BV.REFRESHRATE_RENDER_ONEVERYFRAME = 1, BV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var mV = FV(43380);
    class DV extends tV.c {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(VV) {
        this._objectRenderer.renderListPredicate = VV
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(VV) {
        this._objectRenderer.renderList = VV
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(VV) {
        this._objectRenderer.particleSystemList = VV
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(VV) {
        this._objectRenderer.getCustomRenderList = VV
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(VV) {
        this._objectRenderer.renderParticles = VV
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(VV) {
        this._objectRenderer.renderSprites = VV
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(VV) {
        this._objectRenderer.enableBoundingBoxRendering = VV
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(VV) {
        this._objectRenderer.enableOutlineRendering = VV
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(VV) {
        this._objectRenderer.forceLayerMaskCheck = VV
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(VV) {
        this._objectRenderer.activeCamera = VV
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(VV) {
        this._objectRenderer.cameraForLOD = VV
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(VV) {
        this._objectRenderer.disableImageProcessing = VV
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(VV) {
        this._objectRenderer.customIsReadyFunction = VV
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(VV) {
        this._objectRenderer.customRenderFunction = VV
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(VV) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(VV)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(VV) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(VV)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(VV) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(VV)
      }
      set onClear(VV) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(VV)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(VV) {
        this._objectRenderer._waitingRenderList = VV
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
      setMaterialForRendering(VV, GV) {
        this._objectRenderer.setMaterialForRendering(VV, GV)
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
      set boundingBoxSize(VV) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(VV)) return;
        this._boundingBoxSize = VV;
        const GV = this.IFV();
        GV && GV.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(VV, GV, FV) {
        let kV, lV, fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          KV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          dV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : tV.c.TRILINEAR_SAMPLINGMODE,
          MV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          LV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          jV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          RV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          eV = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          gV = arguments.length > 13 ? arguments[13] : void 0,
          YV = arguments.length > 14 ? arguments[14] : void 0,
          wV = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          oV = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          qV = !0,
          AV = !1;
        if ("object" === typeof fV) {
          const VV = fV;
          fV = !!VV.generateMipMaps, KV = VV.doNotChangeAspectRatio ?? !0, yV = VV.type ?? 0, IV = !!VV.isCube, dV = VV.samplingMode ?? tV.c.TRILINEAR_SAMPLINGMODE, MV = VV.generateDepthBuffer ?? !0, LV = !!VV.generateStencilBuffer, jV = !!VV.isMulti, RV = VV.format ?? 5, eV = !!VV.delayAllocation, gV = VV.samples, YV = VV.creationFlags, wV = !!VV.noColorAttachment, oV = !!VV.useSRGBBuffer, kV = VV.colorAttachment, qV = VV.gammaSpace ?? qV, lV = VV.existingObjectRenderer, AV = !!VV.enableClusteredLights
        }
        if (super(null, FV, !fV, void 0, dV, void 0, void 0, void 0, void 0, RV), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new XV.d, this.onAfterUnbindObservable = new XV.d, this.onClearObservable = new XV.d, this.onResizeObservable = new XV.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = iV.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(FV = this.IFV())) return;
        const TV = this.IFV().JR();
        this._gammaSpace = qV, this._coordinatesMode = tV.c.PROJECTION_MODE, this.name = VV, this.isRenderTarget = !0, this._initialSizeParameter = GV, this._dontDisposeObjectRenderer = !!lV, this._processSizeParameter(GV), this._objectRenderer = lV ?? new BV(VV, FV, {
          numPasses: IV ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: KV,
          enableClusteredLights: AV
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const VV = this._scene;
          if (!this._disableEngineStages)
            for (const GV of VV._beforeRenderTargetClearStage) GV.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(TV) : this.skipInitialClear || TV.clear(this.clearColor ?? VV.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || VV.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const GV of VV._beforeRenderTargetDrawStage) GV.action(this, this._currentFaceIndex, this._currentLayer);
          TV._debugPushGroup && TV._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (TV._debugPopGroup && TV._debugPopGroup(), !this._disableEngineStages)
            for (const GV of this._scene._afterRenderTargetDrawStage) GV.action(this, this._currentFaceIndex, this._currentLayer);
          const VV = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const GV of this._scene._afterRenderTargetPostProcessStage) GV.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = VV), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), TV) : OV.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(TV) : this.skipInitialClear || TV.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = TV.onResizeObservable.add((() => {})), this._generateMipMaps = !!fV, this._doNotChangeAspectRatio = KV, jV || (this._renderTargetOptions = {
          generateMipMaps: fV,
          type: yV,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: MV,
          generateStencilBuffer: LV,
          samples: gV,
          creationFlags: YV,
          noColorAttachment: wV,
          useSRGBBuffer: oV,
          colorAttachment: kV,
          label: this.name
        }, this.samplingMode === tV.c.NEAREST_SAMPLINGMODE && (this.wrapU = tV.c.CLAMP_ADDRESSMODE, this.wrapV = tV.c.CLAMP_ADDRESSMODE), eV || (IV ? (this._renderTarget = FV.JR().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = tV.c.INVCUBIC_MODE, this._textureMatrix = iV.b.Identity()) : this._renderTarget = FV.JR().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== gV && (this.samples = gV)))
      }
      createDepthStencilTexture() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          lV = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(VV, GV, FV, kV, iV, lV)
      }
      _processSizeParameter(VV) {
        if (VV.ratio) {
          this._sizeRatio = VV.ratio;
          const GV = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(GV.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(GV.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = VV
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(VV) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(VV))
      }
      addPostProcess(VV) {
        if (!this._postProcessManager) {
          const VV = this.IFV();
          if (!VV) return;
          this._postProcessManager = new qV.c(VV), this._postProcesses = new Array
        }
        this._postProcesses.push(VV), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (VV)
            for (const VV of this._postProcesses) VV.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(VV) {
        if (!this._postProcesses) return;
        const GV = this._postProcesses.indexOf(VV); - 1 !== GV && (this._postProcesses.splice(GV, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(VV) {
        this._objectRenderer.refreshRate = VV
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
        const VV = this._size.layers;
        if (VV) return VV;
        const GV = this._size.depth;
        return GV || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(VV) {
        const GV = Math.max(1, this.getRenderSize() * VV);
        this.resize(GV)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(VV) {
        const GV = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const FV = this.IFV();
        FV && (this._processSizeParameter(VV), this._renderTarget = GV ? FV.JR().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : FV.JR().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(VV, GV)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => FV(54883))).then((VV => this._dumpTools = VV))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const VV = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), VV
      }
      _render() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = this.IFV();
        if (!FV) return;
        void 0 !== this.useCameraPostProcesses && (VV = this.useCameraPostProcesses);
        const kV = FV.JR();
        if (kV._debugPushGroup && kV._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let iV = 0; iV < 6; iV++) this._renderToTarget(iV, VV, GV), FV.incrementRenderId(), FV.resetCachedMaterial();
          else this._renderToTarget(0, VV, GV);
        else
          for (let iV = 0; iV < this.getRenderLayers(); iV++) this._renderToTarget(0, VV, GV, iV), FV.incrementRenderId(), FV.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kV._debugPopGroup && kV._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(VV, GV) {
        const FV = VV * GV,
          iV = (0, kV.o)(FV + 16384 / (128 + FV));
        return Math.min((0, kV.e)(VV), iV)
      }
      _bindFrameBuffer() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FV = this.IFV();
        if (!FV) return;
        const kV = FV.JR();
        this._renderTarget && kV.bindFramebuffer(this._renderTarget, this.isCube ? VV : void 0, void 0, void 0, this.ignoreCameraViewport, 0, GV)
      }
      _unbindFrameBuffer(VV, GV) {
        this._renderTarget && VV.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(GV)
        }))
      }
      _prepareFrame(VV, GV, FV, kV) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(GV, FV) : kV && VV.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(GV, FV)
      }
      _renderToTarget(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const iV = this.IFV();
        if (!iV) return;
        const lV = iV.JR();
        this._currentFaceIndex = VV, this._currentLayer = kV, this._currentUseCameraPostProcess = GV, this._currentDumpForDebug = FV, this._prepareFrame(iV, VV, kV, GV), this._objectRenderer.render(VV + kV, !0), this._unbindFrameBuffer(lV, VV), this._texture && this.isCube && 5 === VV && lV.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(VV, GV, FV, kV)
      }
      setRenderingAutoClearDepthStencil(VV, GV) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(VV, GV)
      }
      clone() {
        const VV = this.getSize(),
          GV = new DV(this.name, VV, this.IFV(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return GV.hasAlpha = this.hasAlpha, GV.level = this.level, GV.coordinatesMode = this.coordinatesMode, this.renderList && (GV.renderList = this.renderList.slice(0)), GV
      }
      serialize() {
        if (!this.name) return null;
        const VV = super.serialize();
        if (VV.renderTargetSize = this.getRenderSize(), VV.renderList = [], this.renderList)
          for (let GV = 0; GV < this.renderList.length; GV++) VV.renderList.push(this.renderList[GV].id);
        return VV
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.IFV().JR().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const VV = this.IFV();
        if (!VV) return;
        let GV = VV.customRenderTargets.indexOf(this);
        GV >= 0 && VV.customRenderTargets.splice(GV, 1);
        for (const FV of VV.cameras) GV = FV.customRenderTargets.indexOf(this), GV >= 0 && FV.customRenderTargets.splice(GV, 1);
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
    DV.REFRESHRATE_RENDER_ONCE = BV.REFRESHRATE_RENDER_ONCE, DV.REFRESHRATE_RENDER_ONEVERYFRAME = BV.REFRESHRATE_RENDER_ONEVERYFRAME, DV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = BV.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(DV.prototype, "noPrePassRenderer") || Object.defineProperty(DV.prototype, "noPrePassRenderer", (0, mV.h)("RenderTargetTexture", "noPrePassRenderer"));
    var CV = FV(43321);
    class UV extends gV.f {
      _gatherImports(VV, GV) {
        VV ? (this._webGPUReady = !0, GV.push(Promise.all([FV.e(400).then((() => FV(66212)))]))) : GV.push(Promise.all([FV.e(401).then((() => FV(66216)))])), super._gatherImports(VV, GV)
      }
      constructor(VV) {
        let GV = arguments.length > 2 ? arguments[2] : void 0;
        const FV = {
          name: VV,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || CV.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: UV.FragmentUrl,
          ...GV
        };
        FV.engine || (FV.engine = CV.e.LastCreatedEngine), super(FV)
      }
    }
    UV.FragmentUrl = "pass";
    class JV extends gV.f {
      _gatherImports(VV, GV) {
        VV ? (this._webGPUReady = !0, GV.push(Promise.all([FV.e(402).then((() => FV(66220)))]))) : GV.push(Promise.all([FV.e(403).then((() => FV(66229)))])), super._gatherImports(VV, GV)
      }
      constructor(VV) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: VV,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || CV.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: JV.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(VV) {
        if (!(VV < 0 || VV > 5)) switch (this._face = VV, this._face) {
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
    JV.FragmentUrl = "passCube";
    (() => {
      var VV;
      let GV, FV = YV,
        kV = [];
      VV = class extends FV {
        get face() {
          return this._effectWrapper.face
        }
        set face(VV) {
          this._effectWrapper.face = VV
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(VV, GV) {
          let FV = arguments.length > 4 ? arguments[4] : void 0;
          const iV = {
            size: "number" === typeof GV ? GV : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: FV,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...GV
          };
          super(VV, UV.FragmentUrl, {
            effectWrapper: "number" !== typeof GV && GV.effectWrapper ? void 0 : new JV(VV, FV, iV),
            ...iV
          }), (0, IV.n)(this, kV)
        }
        static _Parse(GV, FV, kV, iV) {
          return jV.b.Parse((() => new VV(GV.name, GV.options, FV, GV.renderTargetSamplingMode, GV._engine, GV.reusable)), GV, kV, iV)
        }
      }, (() => {
        const iV = "function" === typeof Symbol && Symbol.metadata ? Object.create(FV[Symbol.metadata] ?? null) : void 0;
        GV = [(0, LV.B)()], (0, IV.k)(VV, null, GV, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: VV => "face" in VV,
            get: VV => VV.face
          },
          metadata: iV
        }, null, kV), iV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: iV
        })
      })()
    })();
    var EV = FV(43581);
    EV.j, EV.d;
    FV(54883);
    var uV = FV(43573);
    const rV = "image/png",
      ZV = [134, 22, 135, 150, 246, 214, 150, 54];

    function WV(VV) {
      const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      let FV = 0;
      for (let fV = 0; fV < ZV.length; fV++)
        if (GV.getUint8(FV++) !== ZV[fV]) return OV.e.Error("Not a babylon environment map"), null;
      let kV, iV = "";
      for (; kV = GV.getUint8(FV++);) iV += String.fromCharCode(kV);
      let lV = JSON.parse(iV);
      return lV = vV(lV), lV.binaryDataPosition = FV, lV.specular && (lV.specular.lodGenerationScale = lV.specular.lodGenerationScale || .8), lV
    }

    function vV(VV) {
      if (VV.version > 2) throw new Error(`Unsupported babylon environment map version "${VV.version}". Latest supported version is "2".`);
      return 2 === VV.version ? VV : VV = {
        ...VV,
        version: 2,
        imageType: rV
      }
    }

    function SV(VV, GV) {
      const FV = (GV = vV(GV)).specular;
      let kV = Math.log2(GV.width);
      if (kV = Math.round(kV) + 1, FV.mipmaps.length !== 6 * kV) throw new Error(`Unsupported specular mipmaps number "${FV.mipmaps.length}"`);
      const iV = new Array(kV);
      for (let lV = 0; lV < kV; lV++) {
        iV[lV] = new Array(6);
        for (let kV = 0; kV < 6; kV++) {
          const fV = FV.mipmaps[6 * lV + kV];
          iV[lV][kV] = new Uint8Array(VV.buffer, VV.byteOffset + GV.binaryDataPosition + fV.position, fV.length)
        }
      }
      return iV
    }

    function PV(VV, GV) {
      GV = vV(GV);
      const FV = new Array(6),
        kV = GV.irradiance?.irradianceTexture;
      if (kV) {
        if (6 !== kV.faces.length) throw new Error(`Incorrect irradiance texture faces number "${kV.faces.length}"`);
        for (let iV = 0; iV < 6; iV++) {
          const lV = kV.faces[iV];
          FV[iV] = new Uint8Array(VV.buffer, VV.byteOffset + GV.binaryDataPosition + lV.position, lV.length)
        }
      }
      return FV
    }

    function HV(VV, GV, FV) {
      const kV = (FV = vV(FV)).specular;
      if (!kV) return Promise.resolve([]);
      VV._lodGenerationScale = kV.lodGenerationScale;
      const lV = [],
        fV = SV(GV, FV);
      lV.push(xV(VV, fV, FV.imageType));
      const KV = FV.irradiance?.irradianceTexture;
      if (KV) {
        const kV = PV(GV, FV);
        let fV = null;
        FV.irradiance?.irradianceTexture?.dominantDirection && (fV = iV.q.FromArray(FV.irradiance.irradianceTexture.dominantDirection)), lV.push(sV(VV, kV, KV.size, FV.imageType, fV))
      }
      return Promise.all(lV)
    }
    async function nV(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV) {
      return await new Promise(((XV, MV) => {
        if (FV) {
          const FV = GV.createTexture(null, !0, !0, null, 1, null, (VV => {
            MV(VV)
          }), VV);
          kV?.onEffectCreatedObservable.addOnce((KV => {
            KV.executeWhenCompiled((() => {
              kV.externalTextureSamplerBinding = !0, kV.onApply = kV => {
                kV._bindTexture("textureSampler", FV), kV.setFloat2("scale", 1, GV._features.needsInvertingBitmap && VV instanceof ImageBitmap ? -1 : 1)
              }, GV.scenes.length && (GV.scenes[0].postProcessManager.directRender([kV], IV, !0, lV, fV), GV.restoreDefaultFramebuffer(), FV.dispose(), URL.revokeObjectURL(iV), XV())
            }))
          }))
        } else {
          if (GV._uploadImageToTexture(dV, VV, lV, fV), KV) {
            const FV = yV[fV];
            FV && GV._uploadImageToTexture(FV._texture, VV, lV, 0)
          }
          XV()
        }
      }))
    }
    async function xV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rV;
      const kV = VV.JR();
      VV.format = 5, VV.type = 0, VV.generateMipMaps = !0, VV._cachedAnisotropicFilteringLevel = null, kV.updateTextureSamplingMode(3, VV), await NV(VV, GV, !0, FV), VV.isReady = !0
    }
    async function sV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rV,
        iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const lV = VV.JR(),
        fV = new KV.d(lV, 5),
        IV = new yV.d(lV, fV);
      VV._irradianceTexture = IV, IV._dominantDirection = iV, fV.isCube = !0, fV.format = 5, fV.type = 0, fV.generateMipMaps = !0, fV._cachedAnisotropicFilteringLevel = null, fV.generateMipMaps = !0, fV.width = FV, fV.height = FV, lV.updateTextureSamplingMode(3, fV), await NV(fV, [GV], !1, kV), lV.generateMipMapsForCubemap(fV), fV.isReady = !0
    }
    async function NV(VV, GV, iV) {
      let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rV;
      if (!(0, kV.k)(VV.width)) throw new Error("Texture size must be a power of two");
      const IV = (0, lV.e)(VV.width) + 1,
        dV = VV.JR();
      let XV = !1,
        MV = !1,
        LV = null,
        jV = null,
        RV = null;
      const eV = dV.getCaps();
      eV.textureLOD ? dV._features.supportRenderAndCopyToLodForFloatTextures ? eV.textureHalfFloatRender && eV.textureHalfFloatLinearFiltering ? (XV = !0, VV.type = 2) : eV.textureFloatRender && eV.textureFloatLinearFiltering && (XV = !0, VV.type = 1) : XV = !1 : (XV = !1, MV = iV);
      let gV = 0;
      if (XV) dV.isWebGPU ? (gV = 1, await FV.e(385).then((() => FV(66148)))) : await FV.e(379).then((() => FV(66156))), LV = new YV("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, dV, !1, void 0, VV.type, void 0, null, !1, void 0, gV), VV._isRGBD = !1, VV.invertY = !1, jV = dV.createRenderTargetCubeTexture(VV.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: VV.type,
        format: 5
      });
      else if (VV._isRGBD = !0, VV.invertY = !0, MV) {
        const GV = 3;
        RV = {};
        const FV = VV._lodGenerationScale,
          kV = VV._lodGenerationOffset;
        for (let iV = 0; iV < GV; iV++) {
          const lV = (IV - 1) * FV + kV,
            fV = kV + (lV - kV) * (1 - iV / (GV - 1)),
            XV = Math.round(Math.min(Math.max(fV, 0), lV)),
            MV = new KV.d(dV, 2);
          MV.isCube = !0, MV.invertY = !0, MV.generateMipMaps = !1, dV.updateTextureSamplingMode(2, MV);
          const LV = new yV.d(null);
          switch (LV._isCube = !0, LV._texture = MV, RV[XV] = LV, iV) {
            case 0:
              VV._lodTextureLow = LV;
              break;
            case 1:
              VV._lodTextureMid = LV;
              break;
            case 2:
              VV._lodTextureHigh = LV
          }
        }
      }
      const wV = [];
      for (let FV = 0; FV < GV.length; FV++)
        for (let kV = 0; kV < 6; kV++) {
          const iV = GV[FV][kV],
            lV = (0, uV.h)(iV),
            KV = new Blob([lV], {
              type: fV
            }),
            yV = URL.createObjectURL(KV);
          let IV;
          if (dV._features.forceBitmapOverHTMLImageElement) IV = dV.createImageBitmap(KV, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async GV => await nV(GV, dV, XV, LV, yV, kV, FV, MV, RV, jV, VV)));
          else {
            const GV = new Image;
            GV.src = yV, IV = new Promise(((iV, lV) => {
              GV.onload = () => {
                nV(GV, dV, XV, LV, yV, kV, FV, MV, RV, jV, VV).then((() => iV())).catch((VV => {
                  lV(VV)
                }))
              }, GV.onerror = VV => {
                lV(VV)
              }
            }))
          }
          wV.push(IV)
        }
      if (await Promise.all(wV), GV.length < IV) {
        let FV;
        const kV = Math.pow(2, IV - 1 - GV.length),
          iV = kV * kV * 4;
        switch (VV.type) {
          case 0:
            FV = new Uint8Array(iV);
            break;
          case 2:
            FV = new Uint16Array(iV);
            break;
          case 1:
            FV = new Float32Array(iV)
        }
        for (let lV = GV.length; lV < IV; lV++)
          for (let GV = 0; GV < 6; GV++) dV._uploadArrayBufferViewToTexture(jV?.texture || VV, FV, GV, lV)
      }
      if (jV) {
        const GV = VV._irradianceTexture;
        VV._irradianceTexture = null, dV._releaseTexture(VV), jV._swapAndDie(VV), VV._irradianceTexture = GV
      }
      LV && LV.dispose(), MV && (VV._lodTextureHigh && VV._lodTextureHigh._texture && (VV._lodTextureHigh._texture.isReady = !0), VV._lodTextureMid && VV._lodTextureMid._texture && (VV._lodTextureMid._texture.isReady = !0), VV._lodTextureLow && VV._lodTextureLow._texture && (VV._lodTextureLow._texture.isReady = !0))
    }

    function zV(VV, GV) {
      const FV = (GV = vV(GV)).irradiance;
      if (!FV) return;
      const kV = new fV.h;
      iV.q.FromArrayToRef(FV.x, 0, kV.x), iV.q.FromArrayToRef(FV.y, 0, kV.y), iV.q.FromArrayToRef(FV.z, 0, kV.z), iV.q.FromArrayToRef(FV.xx, 0, kV.xx), iV.q.FromArrayToRef(FV.yy, 0, kV.yy), iV.q.FromArrayToRef(FV.zz, 0, kV.zz), iV.q.FromArrayToRef(FV.yz, 0, kV.yz), iV.q.FromArrayToRef(FV.zx, 0, kV.zx), iV.q.FromArrayToRef(FV.xy, 0, kV.xy), VV._sphericalPolynomial = kV
    }
    var bV = FV(54840);
    let hV = !1;
    class QV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, GV, FV, kV, iV) {
        if (Array.isArray(VV)) return;
        const lV = WV(VV);
        if (lV) {
          GV.width = lV.width, GV.height = lV.width;
          try {
            hV || (hV = !0, yV.d.prototype._sphericalPolynomialTargetSize = 0, yV.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(yV.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = bV.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((VV => {
                    this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(VV) {
                this._texture && (this._texture._sphericalPolynomial = VV)
              },
              enumerable: !0,
              configurable: !0
            })), zV(GV, lV), HV(GV, VV, lV).then((() => {
              GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), kV && kV()
            }), (VV => {
              iV?.("Can not upload environment levels", VV)
            }))
          } catch (fV) {
            iV?.("Can not upload environment file", fV)
          }
        } else iV && iV("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54876: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      f: () => dV
    });
    var kV = FV(43630),
      iV = FV(43703),
      lV = FV(43319),
      fV = FV(43331),
      KV = FV(43745);
    const yV = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class IV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV;
        this._fullscreenViewport = new iV.d(0, 0, 1, 1);
        const FV = GV.positions ?? yV.positions,
          lV = GV.indices ?? yV.indices;
        this.engine = VV, this._vertexBuffers = {
          [kV.g.PositionKind]: new kV.g(VV, FV, kV.g.PositionKind, !1, !1, 2)
        }, this._indexBuffer = VV.createIndexBuffer(lV), this._indexBufferLength = lV.length, this._onContextRestoredObserver = VV.eFV.add((() => {
          this._indexBuffer = VV.createIndexBuffer(lV);
          for (const VV in this._vertexBuffers) {
            this._vertexBuffers[VV]._rebuild()
          }
        }))
      }
      setViewport() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(VV)
      }
      bindBuffers(VV) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, VV)
      }
      applyEffectWrapper(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = GV, this.engine.stencilState.stencilTest = FV, this.engine.enableEffect(VV.drawWrapper), this.bindBuffers(VV.effect), VV.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(VV) {
        return void 0 !== VV.renderTarget
      }
      render(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!VV.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const FV = null === GV ? null : this._isRenderTargetTexture(GV) ? GV.renderTarget : GV;
        FV && this.engine.bindFramebuffer(FV), this.applyEffectWrapper(VV), this.draw(), FV && this.engine.unBindFramebuffer(FV), this.restoreStates()
      }
      dispose() {
        const VV = this._vertexBuffers[kV.g.PositionKind];
        VV && (VV.dispose(), delete this._vertexBuffers[kV.g.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.eFV.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class dV {
      static RegisterShaderCodeProcessing(VV, GV) {
        GV ? dV._CustomShaderCodeProcessing[VV ?? ""] = GV : delete dV._CustomShaderCodeProcessing[VV ?? ""]
      }
      static _GetShaderCodeProcessing(VV) {
        return dV._CustomShaderCodeProcessing[VV] ?? dV._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(VV) {
        this.options.name = VV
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
      set effect(VV) {
        this._drawWrapper.effect = VV
      }
      constructor(VV) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new lV.d(void 0, !0), this.onApplyObservable = new lV.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...VV,
          name: VV.name || "effectWrapper",
          engine: VV.engine,
          uniforms: VV.uniforms || VV.uniformNames || [],
          uniformNames: void 0,
          samplers: VV.samplers || VV.samplerNames || [],
          samplerNames: void 0,
          attributeNames: VV.attributeNames || ["position"],
          uniformBuffers: VV.uniformBuffers || [],
          defines: VV.defines || "",
          useShaderStore: VV.useShaderStore || !1,
          vertexUrl: VV.vertexUrl || VV.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: VV.fragmentShader || "pass",
          indexParameters: VV.indexParameters,
          blockCompilation: VV.blockCompilation || !1,
          shaderLanguage: VV.shaderLanguage || 0,
          onCompiled: VV.onCompiled || void 0,
          extraInitializations: VV.extraInitializations || void 0,
          extraInitializationsAsync: VV.extraInitializationsAsync || void 0,
          useAsPostProcess: VV.useAsPostProcess ?? !1,
          allowEmptySourceTexture: VV.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), VV.vertexUrl || VV.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.eFV.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new KV.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const GV = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, GV, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          kV = arguments.length > 2 ? arguments[2] : void 0,
          iV = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, iV && this._importPromises.push(...iV);
        const lV = this.options.engine.isWebGPU && !dV.ForceGLSL;
        this._gatherImports(lV, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(lV && this._webGPUReady ? FV.e(392).then((() => FV(66161))) : FV.e(393).then((() => FV(66167)))), void 0 !== kV && kV(lV, this._importPromises), lV && this._webGPUReady && (this.options.shaderLanguage = 1), VV || this.updateEffect(GV)
      }
      updateEffect() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kV = arguments.length > 3 ? arguments[3] : void 0,
          iV = arguments.length > 4 ? arguments[4] : void 0,
          lV = arguments.length > 5 ? arguments[5] : void 0,
          KV = arguments.length > 6 ? arguments[6] : void 0,
          yV = arguments.length > 7 ? arguments[7] : void 0;
        const IV = dV._GetShaderCodeProcessing(this.name);
        if (IV?.defineCustomBindings) {
          const kV = GV?.slice() ?? [];
          kV.push(...this.options.uniforms);
          const iV = FV?.slice() ?? [];
          iV.push(...this.options.samplers), VV = IV.defineCustomBindings(this.name, VV, kV, iV), GV = kV, FV = iV
        }
        this.options.defines = VV || "";
        const XV = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let MV;
        MV = this.options.extraInitializationsAsync ? async () => {
          await (XV?.()), await this.options.extraInitializationsAsync()
        }: XV, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: KV ?? this._shaderPath.vertex,
          fragment: yV ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: GV || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: FV || this.options.samplers,
          defines: null !== VV ? VV : "",
          fallbacks: null,
          onCompiled: iV ?? this.options.onCompiled,
          onError: lV ?? null,
          indexParameters: kV || this.options.indexParameters,
          processCodeAfterIncludes: IV?.processCodeAfterIncludes ? (VV, GV) => IV.processCodeAfterIncludes(this.name, VV, GV) : null,
          processFinalCode: IV?.processFinalCode ? (VV, GV) => IV.processFinalCode(this.name, VV, GV) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: MV
        }, this.options.engine) : this._drawWrapper.effect = new fV.e(this._shaderPath, this.options.attributeNames, GV || this.options.uniforms, FV || this.options.samplerNames, this.options.engine, VV, void 0, iV || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, MV), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !VV && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), dV._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.JR().eFV.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    dV.ForceGLSL = !1, dV._CustomShaderCodeProcessing = {}
  },
  54840: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(43467),
      iV = FV(43487),
      lV = FV(43460),
      fV = FV(43473),
      KV = FV(43550);
    class yV {
      constructor(VV, GV, FV, kV) {
        this.name = VV, this.worldAxisForNormal = GV, this.worldAxisForFileX = FV, this.worldAxisForFileY = kV
      }
    }
    class IV {
      static _NearestPow2Floor(VV) {
        return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(VV) {
        if (!VV.isCube) return null;
        VV.IFV()?.JR().flushFramebuffer();
        const GV = VV.getSize().width,
          FV = VV._sphericalPolynomialTargetSize,
          kV = FV > 0 ? this._NearestPow2Floor(FV) : 0,
          iV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
          lV = kV > 0 && kV < GV && iV,
          fV = lV ? Math.max(0, Math.round(Math.log2(GV / kV))) : 0,
          KV = lV ? Math.max(1, Math.floor(GV / Math.pow(2, fV))) : GV,
          yV = VV.readPixels(0, fV, void 0, !1),
          IV = VV.readPixels(1, fV, void 0, !1);
        let dV, XV;
        VV.isRenderTarget ? (dV = VV.readPixels(3, fV, void 0, !1), XV = VV.readPixels(2, fV, void 0, !1)) : (dV = VV.readPixels(2, fV, void 0, !1), XV = VV.readPixels(3, fV, void 0, !1));
        const MV = VV.readPixels(4, fV, void 0, !1),
          LV = VV.readPixels(5, fV, void 0, !1),
          jV = VV.gammaSpace,
          RV = kV > 0 && kV < GV && !lV;
        return new Promise((VV => {
          Promise.all([IV, yV, dV, XV, MV, LV]).then((FV => {
            let [iV, lV, fV, yV, IV, dV] = FV, XV = KV;
            if (RV) {
              const VV = 4;
              iV = this._DownsampleFace(iV, GV, kV, VV), lV = this._DownsampleFace(lV, GV, kV, VV), fV = this._DownsampleFace(fV, GV, kV, VV), yV = this._DownsampleFace(yV, GV, kV, VV), IV = this._DownsampleFace(IV, GV, kV, VV), dV = this._DownsampleFace(dV, GV, kV, VV), XV = kV
            }
            const MV = {
              size: XV,
              right: lV,
              left: iV,
              up: fV,
              down: yV,
              front: IV,
              back: dV,
              format: 5,
              type: iV instanceof Float32Array ? 1 : 0,
              gammaSpace: jV
            };
            VV(this.ConvertCubeMapToSphericalPolynomial(MV))
          }))
        }))
      }
      static _AreaElement(VV, GV) {
        return Math.atan2(VV * GV, Math.sqrt(VV * VV + GV * GV + 1))
      }
      static _DownsampleFace(VV, GV, FV, kV) {
        const iV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
          lV = FV * FV * kV,
          fV = new Float32Array(lV),
          KV = GV / FV,
          yV = 1 / (KV * KV);
        for (let dV = 0; dV < FV; dV++) {
          const VV = Math.floor(dV * KV),
            lV = Math.floor((dV + 1) * KV);
          for (let IV = 0; IV < FV; IV++) {
            const XV = Math.floor(IV * KV),
              MV = Math.floor((IV + 1) * KV),
              LV = (dV * FV + IV) * kV;
            for (let FV = 0; FV < kV; FV++) {
              let KV = 0;
              for (let fV = VV; fV < lV; fV++)
                for (let VV = XV; VV < MV; VV++) KV += iV[(fV * GV + VV) * kV + FV];
              fV[LV + FV] = KV * yV
            }
          }
        }
        if (VV instanceof Float32Array) return fV;
        const IV = new(0, VV.constructor)(lV);
        for (let dV = 0; dV < lV; dV++) IV[dV] = fV[dV] + .5 | 0;
        return IV
      }
      static ConvertCubeMapToSphericalPolynomial(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FV = GV > 0 ? this._NearestPow2Floor(GV) : 0;
        if (FV > 0 && VV.size > FV) {
          const GV = 5 === VV.format ? 4 : 3,
            kV = ["right", "left", "up", "down", "front", "back"],
            iV = {};
          for (const lV of kV) iV[lV] = this._DownsampleFace(VV[lV], VV.size, FV, GV);
          VV = {
            ...VV,
            ...iV,
            size: FV
          }
        }
        const kV = new lV.e;
        let yV = 0;
        const IV = 2 / VV.size,
          dV = IV,
          XV = .5 * IV,
          MV = XV - 1;
        for (let lV = 0; lV < 6; lV++) {
          const GV = this._FileFaces[lV],
            FV = VV[GV.name];
          let LV = MV;
          const jV = 5 === VV.format ? 4 : 3;
          for (let lV = 0; lV < VV.size; lV++) {
            let RV = MV;
            for (let dV = 0; dV < VV.size; dV++) {
              const MV = GV.worldAxisForFileX.scale(RV).add(GV.worldAxisForFileY.scale(LV)).add(GV.worldAxisForNormal);
              MV.normalize();
              const eV = this._AreaElement(RV - XV, LV - XV) - this._AreaElement(RV - XV, LV + XV) - this._AreaElement(RV + XV, LV - XV) + this._AreaElement(RV + XV, LV + XV);
              let gV = FV[lV * VV.size * jV + dV * jV + 0],
                YV = FV[lV * VV.size * jV + dV * jV + 1],
                wV = FV[lV * VV.size * jV + dV * jV + 2];
              isNaN(gV) && (gV = 0), isNaN(YV) && (YV = 0), isNaN(wV) && (wV = 0), 0 === VV.type && (gV /= 255, YV /= 255, wV /= 255), VV.gammaSpace && (gV = Math.pow((0, iV.d)(gV), fV.g), YV = Math.pow((0, iV.d)(YV), fV.g), wV = Math.pow((0, iV.d)(wV), fV.g));
              const oV = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const VV = Math.max(gV, YV, wV);
                if (VV > oV) {
                  const GV = oV / VV;
                  gV *= GV, YV *= GV, wV *= GV
                }
              } else gV = (0, iV.d)(gV, 0, oV), YV = (0, iV.d)(YV, 0, oV), wV = (0, iV.d)(wV, 0, oV);
              const OV = new KV.c(gV, YV, wV);
              kV.addLight(MV, OV, eV), yV += eV, RV += IV
            }
            LV += dV
          }
        }
        const LV = 6 * (4 * Math.PI) / 6 / yV;
        return kV.scaleInPlace(LV), kV.convertIncidentRadianceToIrradiance(), kV.convertIrradianceToLambertianRadiance(), lV.h.FromHarmonics(kV)
      }
    }
    IV._FileFaces = [new yV("right", new kV.q(1, 0, 0), new kV.q(0, 0, -1), new kV.q(0, -1, 0)), new yV("left", new kV.q(-1, 0, 0), new kV.q(0, 0, 1), new kV.q(0, -1, 0)), new yV("up", new kV.q(0, 1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, 1)), new yV("down", new kV.q(0, -1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, -1)), new yV("front", new kV.q(0, 0, 1), new kV.q(1, 0, 0), new kV.q(0, -1, 0)), new yV("back", new kV.q(0, 0, -1), new kV.q(-1, 0, 0), new kV.q(0, -1, 0))], IV.MAX_HDRI_VALUE = 4096, IV.PRESERVE_CLAMPED_COLORS = !1
  },
  54883: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      Dispose: () => YV,
      DumpData: () => gV,
      DumpDataAsync: () => eV,
      DumpFramebuffer: () => RV,
      DumpTools: () => wV,
      EncodeImageAsync: () => jV,
      RegisterDumpTools: () => OV
    });
    var kV = FV(43514),
      iV = FV(54876),
      lV = FV(43599),
      fV = FV(43487),
      KV = FV(43321),
      yV = FV(43335),
      IV = FV(43568),
      dV = FV(43523);
    let XV = null;
    async function MV() {
      return XV || (XV = async function() {
        const VV = KV.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        VV instanceof OffscreenCanvas && yV.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: GV
        } = await Promise.resolve().then((() => FV(43328)));
        if (!GV.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const kV = new GV(VV, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        KV.e.Instances.pop(), KV.e.OnEnginesDisposedObservable.add((VV => {
          kV && VV !== kV && !kV.gFV && 0 === KV.e.Instances.length && YV()
        })), kV.getCaps().parallelShaderCompile = void 0;
        const lV = new iV.b(kV),
          {
            passPixelShader: fV
          } = await FV.e(401).then((() => FV(66216))),
          IV = new iV.f({
            engine: kV,
            name: fV.name,
            fragmentShader: fV.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: VV,
          dumpEngine: {
            engine: kV,
            renderer: lV,
            wrapper: IV
          }
        }
      }()), await XV
    }
    let LV = (() => {
      var VV;
      let GV, FV = [];
      return VV = class {
        static async EncodeImageAsync(VV, GV, FV, kV, iV, fV) {
          const KV = await MV(),
            yV = KV.dumpEngine;
          yV.engine.setSize(GV, FV, !0);
          const IV = yV.engine.createRawTexture(VV, GV, FV, 5, !1, !iV, 1);
          return yV.renderer.setViewport(), yV.renderer.applyEffectWrapper(yV.wrapper), yV.wrapper.effect._bindTexture("textureSampler", IV), yV.renderer.draw(), IV.dispose(), await new Promise(((VV, GV) => {
            lV.f.ToBlob(KV.canvas, (FV => {
              FV ? VV(FV) : GV(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), kV, fV)
          }))
        }
      }, (() => {
        const iV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        GV = [dV.f], (0, kV.k)(VV, null, GV, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: VV => "EncodeImageAsync" in VV,
            get: VV => VV.EncodeImageAsync
          },
          metadata: iV
        }, null, FV), iV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: iV
        }), (0, kV.n)(VV, FV)
      })(), VV
    })();
    const jV = LV.EncodeImageAsync;
    async function RV(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        lV = arguments.length > 5 ? arguments[5] : void 0,
        fV = arguments.length > 6 ? arguments[6] : void 0;
      const KV = await FV.readPixels(0, 0, VV, GV);
      gV(VV, GV, new Uint8Array(KV.buffer), kV, iV, lV, !0, void 0, fV)
    }
    async function eV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        iV = arguments.length > 4 ? arguments[4] : void 0,
        KV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        dV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        XV = arguments.length > 7 ? arguments[7] : void 0;
      if (FV instanceof Float32Array) {
        const VV = new Uint8Array(FV.length);
        let GV = FV.length;
        for (; GV--;) {
          const kV = FV[GV];
          VV[GV] = Math.round(255 * (0, fV.d)(kV))
        }
        FV = VV
      }
      const MV = await LV.EncodeImageAsync(FV, VV, GV, kV, KV, XV);
      void 0 !== iV && lV.f.DownloadBlob(MV, iV), MV.type !== kV && yV.e.Warn(`DumpData: The requested mimeType '${kV}' is not supported. The result has mimeType '${MV.type}' instead.`);
      const jV = await MV.arrayBuffer();
      return dV ? jV : `data:${kV};base64,${(0,IV.j)(jV)}`
    }

    function gV(VV, GV, FV, kV) {
      let iV = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== iV || kV || (iV = ""), eV(VV, GV, FV, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", iV, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((VV => {
        kV && kV(VV)
      }))
    }

    function YV() {
      XV && (XV?.then((VV => {
        VV.canvas instanceof HTMLCanvasElement && VV.canvas.remove(), VV.dumpEngine && (VV.dumpEngine.engine.dispose(), VV.dumpEngine.renderer.dispose(), VV.dumpEngine.wrapper.dispose())
      })), XV = null)
    }
    const wV = {
      DumpData: gV,
      DumpDataAsync: eV,
      DumpFramebuffer: RV,
      Dispose: YV
    };
    let oV = !1;

    function OV() {
      if (oV) return;
      oV = !0;
      lV.f.DumpData = gV, lV.f.DumpDataAsync = eV, lV.f.DumpFramebuffer = RV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);