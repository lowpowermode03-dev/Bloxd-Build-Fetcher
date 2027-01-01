export const id = 379;
export const ids = [379];
export const modules = {
  55793: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _ENVTextureLoader: () => oC
    });
    var IC = zC(44176),
      wC = zC(44210),
      cC = zC(44223),
      gC = zC(44202),
      yC = zC(44064),
      kC = zC(44243),
      GC = (zC(44342), zC(44250)),
      vC = zC(44364),
      pC = zC(44068),
      nC = zC(44081),
      MC = zC(44259),
      NC = zC(44280),
      iC = zC(44237),
      tC = zC(44143),
      JC = zC(55799);
    let fC = (() => {
        var CC;
        let FC, cC, gC, yC, kC, nC, tC, fC, UC, PC, WC, VC, aC, HC, RC, OC, bC = [],
          xC = [],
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
          zF = [],
          IF = [],
          wF = [];
        return CC = class {
          static get ForceGLSL() {
            return JC.e.ForceGLSL
          }
          static set ForceGLSL(CC) {
            JC.e.ForceGLSL = CC
          }
          static RegisterShaderCodeProcessing(CC, FC) {
            JC.e.RegisterShaderCodeProcessing(CC, FC)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(CC) {
            this._effectWrapper.name = CC
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(CC) {
            this._effectWrapper.alphaMode = CC
          }
          get samples() {
            return this._samples
          }
          set samples(CC) {
            this._samples = Math.min(CC, this._engine.getCaps().maxMSAASamples), this._textures.forEach((CC => {
              CC.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(CC) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), CC && (this._onActivateObserver = this.onActivateObservable.add(CC))
          }
          set onSizeChanged(CC) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(CC)
          }
          set onApply(CC) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(CC)
          }
          set onBeforeRender(CC) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(CC)
          }
          set onAfterRender(CC) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(CC)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(CC) {
            this._forcedOutputTexture = CC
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
          constructor(FC, zC, IC, cC, gC, yC) {
            let kC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              nC = arguments.length > 7 ? arguments[7] : void 0,
              MC = arguments.length > 8 ? arguments[8] : void 0,
              NC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              iC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              tC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              fC = arguments.length > 12 ? arguments[12] : void 0,
              UC = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              PC = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              WC = arguments.length > 15 ? arguments[15] : void 0,
              VC = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, GC.j)(this, bC), null), this.uniqueId = (0, GC.j)(this, xC, void 0), this.width = ((0, GC.j)(this, ZC), (0, GC.j)(this, EC, -1)), this.height = ((0, GC.j)(this, QC), (0, GC.j)(this, DC, -1)), this.nodeMaterialSource = ((0, GC.j)(this, uC), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, GC.j)(this, qC, void 0), this.clearColor = ((0, GC.j)(this, dC), (0, GC.j)(this, hC, void 0)), this.autoClear = ((0, GC.j)(this, TC), (0, GC.j)(this, BC, !0)), this.forceAutoClearInAlphaMode = ((0, GC.j)(this, XC), (0, GC.j)(this, mC, !1)), this.alphaConstants = ((0, GC.j)(this, LC), (0, GC.j)(this, lC, void 0)), this.animations = ((0, GC.j)(this, eC), []), this.enablePixelPerfectMode = (0, GC.j)(this, sC, !1), this.forceFullscreenViewport = ((0, GC.j)(this, jC), (0, GC.j)(this, KC, !0)), this.inspectableCustomProperties = (0, GC.j)(this, YC), this.scaleMode = (0, GC.j)(this, rC, 1), this.alwaysForcePOT = ((0, GC.j)(this, AC), (0, GC.j)(this, oC, !1)), this._samples = ((0, GC.j)(this, CF), (0, GC.j)(this, FF, 1)), this.adaptScaleToCurrentViewport = ((0, GC.j)(this, zF), (0, GC.j)(this, IF, !1)), this.doNotSerialize = ((0, GC.j)(this, wF), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new vC.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new wC.i(1, 1), this._texelSize = wC.i.Zero(), this.onActivateObservable = new pC.b, this.onSizeChangedObservable = new pC.b, this.onApplyObservable = new pC.b, this.onBeforeRenderObservable = new pC.b, this.onAfterRenderObservable = new pC.b, this.yzC = new pC.b, SC();
            let aC, HC = 1,
              RC = null;
            if (IC && !Array.isArray(IC)) {
              const CC = IC;
              IC = CC.uniforms ?? null, cC = CC.samplers ?? null, HC = CC.size ?? 1, yC = CC.camera ?? null, kC = CC.samplingMode ?? 1, nC = CC.engine, MC = CC.reusable, NC = Array.isArray(CC.defines) ? CC.defines.join("\n") : CC.defines ?? null, iC = CC.textureType ?? 0, tC = CC.vertexUrl ?? "postprocess", fC = CC.indexParameters, UC = CC.blockCompilation ?? !1, PC = CC.textureFormat ?? 5, WC = CC.shaderLanguage ?? 0, RC = CC.uniformBuffers ?? null, VC = CC.extraInitializations, aC = CC.effectWrapper
            } else gC && (HC = "number" === typeof gC ? gC : {
              width: gC.width,
              height: gC.height
            });
            if (this._useExistingThinPostProcess = !!aC, this._effectWrapper = aC ?? new JC.e({
                name: FC,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: zC,
                engine: nC || yC?.gzC().AJ(),
                uniforms: IC,
                samplers: cC,
                uniformBuffers: RC,
                defines: NC,
                vertexUrl: tC,
                indexParameters: fC,
                blockCompilation: !0,
                shaderLanguage: WC,
                extraInitializations: void 0
              }), this.name = FC, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != yC ? (this._camera = yC, this._scene = yC.gzC(), yC.attachPostProcess(this), this._engine = this._scene.AJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : nC && (this._engine = nC, this._engine.postProcesses.push(this)), this._options = HC, this.renderTargetSamplingMode = kC || 1, this._reusable = MC || !1, this._textureType = iC, this._textureFormat = PC, this._shaderLanguage = WC || 0, this._samplers = cC || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = zC, this._vertexUrl = tC, this._parameters = IC || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = RC || [], this._indexParameters = fC, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const FC = [];
              this._gatherImports(this._engine.isWebGPU && !CC.ForceGLSL, FC), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(UC, NC, VC, FC)
            }
          }
          _gatherImports() {
            let CC = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? CC.push(Promise.all([zC.e(402).then((() => zC(66894)))])) : CC.push(Promise.all([zC.e(403).then((() => zC(66899)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          AJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(CC) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = CC, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new vC.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              IC = arguments.length > 3 ? arguments[3] : void 0,
              wC = arguments.length > 4 ? arguments[4] : void 0,
              cC = arguments.length > 5 ? arguments[5] : void 0,
              gC = arguments.length > 6 ? arguments[6] : void 0,
              yC = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(CC, FC, zC, IC, wC, cC, gC, yC), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let wC = 0; wC < this._textureCache.length; wC++)
              if (this._textureCache[wC].texture.width === CC.width && this._textureCache[wC].texture.height === CC.height && this._textureCache[wC].postProcessChannel === zC && this._textureCache[wC].texture._generateDepthBuffer === FC.generateDepthBuffer && this._textureCache[wC].texture.samples === FC.samples) return this._textureCache[wC].texture;
            const IC = this._engine.createRenderTargetTexture(CC, FC);
            return this._textureCache.push({
              texture: IC,
              postProcessChannel: zC,
              lastUsedRenderId: -1
            }), IC
          }
          _flushTextureCache() {
            const CC = this._renderId;
            for (let FC = this._textureCache.length - 1; FC >= 0; FC--)
              if (CC - this._textureCache[FC].lastUsedRenderId > 100) {
                let CC = !1;
                for (let zC = 0; zC < this._textures.length; zC++)
                  if (this._textures.data[zC] === this._textureCache[FC].texture) {
                    CC = !0;
                    break
                  } CC || (this._textureCache[FC].texture.dispose(), this._textureCache.splice(FC, 1))
              }
          }
          resize(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = CC, this.height = FC;
            let cC = null;
            if (zC)
              for (let kC = 0; kC < zC._postProcesses.length; kC++)
                if (null !== zC._postProcesses[kC]) {
                  cC = zC._postProcesses[kC];
                  break
                } const gC = {
                width: this.width,
                height: this.height
              },
              yC = {
                generateMipMaps: IC,
                generateDepthBuffer: wC || cC === this,
                generateStencilBuffer: (wC || cC === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(gC, yC, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(gC, yC, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let CC;
            if (this._shareOutputWithPostProcess) CC = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) CC = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let FC;
              CC = this.inputTexture;
              for (let zC = 0; zC < this._textureCache.length; zC++)
                if (this._textureCache[zC].texture === CC) {
                  FC = this._textureCache[zC];
                  break
                } FC && (FC.lastUsedRenderId = this._renderId)
            }
            return CC
          }
          activate(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              zC = arguments.length > 2 ? arguments[2] : void 0;
            const wC = null === CC || void 0 !== CC.cameraRigMode ? CC || this._camera : null,
              cC = wC?.gzC() ?? CC,
              gC = cC.AJ(),
              yC = gC.getCaps().maxTextureSize,
              kC = (FC ? FC.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              GC = (FC ? FC.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let vC = this._options.width || kC,
              pC = this._options.height || GC;
            const nC = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let MC = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const CC = gC.currentViewport;
                CC && (vC *= CC.width, pC *= CC.height)
              }(nC || this.alwaysForcePOT) && (this._options.width || (vC = gC.needPOTTextures ? (0, IC.c)(vC, yC, this.scaleMode) : vC), this._options.height || (pC = gC.needPOTTextures ? (0, IC.c)(pC, yC, this.scaleMode) : pC)), this.width === vC && this.height === pC && (MC = this._getTarget()) || this.resize(vC, pC, wC, nC, zC), this._textures.forEach((CC => {
                CC.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(CC, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return MC || (MC = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(kC / vC, GC / pC), this._engine.bindFramebuffer(MC, 0, kC, GC, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(MC, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(wC), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : cC.clearColor, cC._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), MC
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
            let CC;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.AJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), CC = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", CC?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let CC = this._textureCache.length - 1; CC >= 0; CC--) this._textureCache[CC].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(CC) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = CC.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(CC) {
            let FC;
            if (CC = CC || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (FC = this._parentContainer.postProcesses.indexOf(this), FC > -1 && this._parentContainer.postProcesses.splice(FC, 1), this._parentContainer = null), FC = this._engine.postProcesses.indexOf(this), -1 !== FC && this._engine.postProcesses.splice(FC, 1), this.yzC.notifyObservers(), CC) {
              if (CC.detachPostProcess(this), FC = CC._postProcesses.indexOf(this), 0 === FC && CC._postProcesses.length > 0) {
                const CC = this._camera._getFirstPostProcess();
                CC && CC.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const CC = NC.d.Serialize(this),
              FC = this.getCamera() || this._scene && this._scene.activeCamera;
            return CC.customType = "BABYLON." + this.getClassName(), CC.cameraId = FC ? FC.id : null, CC.reusable = this._reusable, CC.textureType = this._textureType, CC.fragmentUrl = this._fragmentUrl, CC.parameters = this._parameters, CC.samplers = this._samplers, CC.uniformBuffers = this._uniformBuffers, CC.options = this._options, CC.defines = this._postProcessDefines, CC.textureFormat = this._textureFormat, CC.vertexUrl = this._vertexUrl, CC.indexParameters = this._indexParameters, CC
          }
          clone() {
            const FC = this.serialize();
            FC._engine = this._engine, FC.cameraId = null;
            const zC = CC.Parse(FC, this._scene, "");
            return zC ? (zC.onActivateObservable = this.onActivateObservable.clone(), zC.onSizeChangedObservable = this.onSizeChangedObservable.clone(), zC.onApplyObservable = this.onApplyObservable.clone(), zC.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), zC.onAfterRenderObservable = this.onAfterRenderObservable.clone(), zC._prePassEffectConfiguration = this._prePassEffectConfiguration, zC) : null
          }
          static Parse(CC, FC, zC) {
            const IC = (0, iC.b)(CC.customType);
            if (!IC || !IC._Parse) return null;
            const wC = FC ? FC.getCameraById(CC.cameraId) : null;
            return IC._Parse(CC, wC, FC, zC)
          }
          static _Parse(FC, zC, IC, wC) {
            return NC.d.Parse((() => new CC(FC.name, FC.fragmentUrl, FC.parameters, FC.samplers, FC.options, zC, FC.renderTargetSamplingMode, FC._engine, FC.reusable, FC.defines, FC.textureType, FC.vertexUrl, FC.indexParameters, !1, FC.textureFormat)), FC, IC, wC)
          }
        }, (() => {
          const zC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          FC = [(0, MC.x)()], cC = [(0, MC.x)()], gC = [(0, MC.x)()], yC = [(0, MC.x)()], kC = [(0, MC.x)()], nC = [(0, MC.o)()], tC = [(0, MC.x)()], fC = [(0, MC.x)()], UC = [(0, MC.x)()], PC = [(0, MC.x)()], WC = [(0, MC.x)()], VC = [(0, MC.x)()], aC = [(0, MC.x)()], HC = [(0, MC.x)()], RC = [(0, MC.x)("samples")], OC = [(0, MC.x)()], (0, GC.h)(CC, null, cC, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name
            },
            metadata: zC
          }, null, bC), (0, GC.h)(CC, null, UC, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaMode" in CC,
              get: CC => CC.alphaMode
            },
            metadata: zC
          }, null, bC), (0, GC.h)(null, null, FC, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: CC => "uniqueId" in CC,
              get: CC => CC.uniqueId,
              set: (CC, FC) => {
                CC.uniqueId = FC
              }
            },
            metadata: zC
          }, xC, ZC), (0, GC.h)(null, null, gC, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: CC => "width" in CC,
              get: CC => CC.width,
              set: (CC, FC) => {
                CC.width = FC
              }
            },
            metadata: zC
          }, EC, QC), (0, GC.h)(null, null, yC, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: CC => "height" in CC,
              get: CC => CC.height,
              set: (CC, FC) => {
                CC.height = FC
              }
            },
            metadata: zC
          }, DC, uC), (0, GC.h)(null, null, kC, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "renderTargetSamplingMode" in CC,
              get: CC => CC.renderTargetSamplingMode,
              set: (CC, FC) => {
                CC.renderTargetSamplingMode = FC
              }
            },
            metadata: zC
          }, qC, dC), (0, GC.h)(null, null, nC, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "clearColor" in CC,
              get: CC => CC.clearColor,
              set: (CC, FC) => {
                CC.clearColor = FC
              }
            },
            metadata: zC
          }, hC, TC), (0, GC.h)(null, null, tC, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: CC => "autoClear" in CC,
              get: CC => CC.autoClear,
              set: (CC, FC) => {
                CC.autoClear = FC
              }
            },
            metadata: zC
          }, BC, XC), (0, GC.h)(null, null, fC, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceAutoClearInAlphaMode" in CC,
              get: CC => CC.forceAutoClearInAlphaMode,
              set: (CC, FC) => {
                CC.forceAutoClearInAlphaMode = FC
              }
            },
            metadata: zC
          }, mC, LC), (0, GC.h)(null, null, PC, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaConstants" in CC,
              get: CC => CC.alphaConstants,
              set: (CC, FC) => {
                CC.alphaConstants = FC
              }
            },
            metadata: zC
          }, lC, eC), (0, GC.h)(null, null, WC, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "enablePixelPerfectMode" in CC,
              get: CC => CC.enablePixelPerfectMode,
              set: (CC, FC) => {
                CC.enablePixelPerfectMode = FC
              }
            },
            metadata: zC
          }, sC, jC), (0, GC.h)(null, null, VC, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceFullscreenViewport" in CC,
              get: CC => CC.forceFullscreenViewport,
              set: (CC, FC) => {
                CC.forceFullscreenViewport = FC
              }
            },
            metadata: zC
          }, KC, YC), (0, GC.h)(null, null, aC, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "scaleMode" in CC,
              get: CC => CC.scaleMode,
              set: (CC, FC) => {
                CC.scaleMode = FC
              }
            },
            metadata: zC
          }, rC, AC), (0, GC.h)(null, null, HC, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: CC => "alwaysForcePOT" in CC,
              get: CC => CC.alwaysForcePOT,
              set: (CC, FC) => {
                CC.alwaysForcePOT = FC
              }
            },
            metadata: zC
          }, oC, CF), (0, GC.h)(null, null, RC, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: CC => "_samples" in CC,
              get: CC => CC._samples,
              set: (CC, FC) => {
                CC._samples = FC
              }
            },
            metadata: zC
          }, FF, zF), (0, GC.h)(null, null, OC, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: CC => "adaptScaleToCurrentViewport" in CC,
              get: CC => CC.adaptScaleToCurrentViewport,
              set: (CC, FC) => {
                CC.adaptScaleToCurrentViewport = FC
              }
            },
            metadata: zC
          }, IF, wF), zC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zC
          })
        })(), CC
      })(),
      UC = !1;

    function SC() {
      UC || (UC = !0, tC.d.prototype.setTextureFromPostProcess = function(CC, FC, zC) {
        let IC = null;
        FC && (FC._forcedOutputTexture ? IC = FC._forcedOutputTexture : FC._textures.data[FC._currentRenderTextureInd] && (IC = FC._textures.data[FC._currentRenderTextureInd])), this._bindTexture(CC, IC?.texture ?? null, zC)
      }, tC.d.prototype.setTextureFromPostProcessOutput = function(CC, FC, zC) {
        this._bindTexture(CC, FC?._outputTexture?.texture ?? null, zC)
      }, nC.b.prototype.setTextureFromPostProcess = function(CC, FC) {
        this._engine.setTextureFromPostProcess(this._samplers[CC], FC, CC)
      }, nC.b.prototype.setTextureFromPostProcessOutput = function(CC, FC) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[CC], FC, CC)
      }, (0, iC.e)("BABYLON.PostProcess", fC))
    }
    var PC = zC(44084),
      WC = zC(55788),
      VC = zC(44394),
      aC = zC(44371),
      HC = zC(44407),
      RC = zC(44221),
      OC = zC(44134),
      bC = zC(44451);
    class xC {
      get renderList() {
        return this._renderList
      }
      set renderList(CC) {
        this._renderList !== CC && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), CC && (this._unObserveRenderList = (0, RC.j)(CC, this._renderListHasChanged)), this._renderList = CC)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(CC) {
        CC !== this._disableImageProcessing && (this._disableImageProcessing = CC, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(CC) {
        this._disableDepthPrePass = CC, this._renderingManager.disableDepthPrePass = CC
      }
      get name() {
        return this._name
      }
      set name(CC) {
        if (this._name !== CC) {
          if (this._name = CC, this._sceneUBOs)
            for (let CC = 0; CC < this._sceneUBOs.length; ++CC) this._sceneUBOs[CC].name = `Scene ubo #${CC} for ${this.name}`;
          if (this._scene)
            for (let CC = 0; CC < this._renderPassIds.length; ++CC) {
              const FC = this._renderPassIds[CC];
              this._engine._renderPassNames[FC] = `${this._name}#${CC}`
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
      setMaterialForRendering(CC, FC) {
        let zC;
        zC = Array.isArray(CC) ? CC : [CC];
        for (let IC = 0; IC < zC.length; ++IC)
          for (let CC = 0; CC < this.options.numPasses; ++CC) {
            let wC = zC[IC];
            zC[IC].isAnInstance && (wC = zC[IC].sourceMesh), wC.setMaterialForRenderPass(this._renderPassIds[CC], void 0 !== FC ? Array.isArray(FC) ? FC[CC] : FC : void 0)
          }
      }
      _freezeActiveMeshes(CC) {
        this._freezeActiveMeshesCancel = (0, OC.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, CC)
            for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((CC, FC) => {
          this._freezeActiveMeshesCancel = null, FC ? (PC.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), CC && PC.c.Error(CC)) : (PC.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), CC && (PC.c.Error(CC), CC.stack && PC.c.Error(CC.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._unFreeze();
        this._isFrozen = !1
      }
      constructor(CC, FC, zC) {
        this._unObserveRenderList = null, this._renderListHasChanged = (CC, FC) => {
          const zC = this._renderList ? this._renderList.length : 0;
          if (0 === FC && zC > 0 || 0 === zC)
            for (const IC of this._scene.meshes) IC._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new pC.b, this.onAfterRenderObservable = new pC.b, this.onBeforeRenderingManagerRenderObservable = new pC.b, this.onAfterRenderingManagerRenderObservable = new pC.b, this.onInitRenderingObservable = new pC.b, this.onFinishRenderingObservable = new pC.b, this.onFastPathRenderObservable = new pC.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new vC.g(256), this._activeBoundingBoxes = new vC.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = CC, this._scene = FC, this._engine = this._scene.AJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...zC
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new HC.e(FC), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const CC of this._scene.lights) CC.getTypeID() === bC.c.LIGHTTYPEID_CLUSTERED_CONTAINER && CC.isSupported && CC._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let CC = 0; CC < this.options.numPasses; ++CC) this._engine.releaseRenderPassId(this._renderPassIds[CC]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let CC = 0; CC < this.options.numPasses; ++CC) this._renderPassIds[CC] = this._engine.createRenderPassId(`${this.name}#${CC}`)
      }
      _createSceneUBO(CC, FC) {
        const zC = this._scene.AJ(),
          IC = new aC.c(zC, void 0, FC, CC, void 0, !1);
        return IC.addUniform("viewProjection", 16), FC && IC.addUniform("viewProjectionR", 16), IC.addUniform("view", 16), IC.addUniform("projection", 16), IC.addUniform("vEyePosition", 4), IC.addUniform("inverseProjection", 16), IC
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const CC = this._engine._currentRenderTarget,
          FC = !(!CC || !CC.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const CC = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${CC} for ${this.name}`, FC)), this._sceneUBOIsMultiview.push(FC)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== FC && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, FC), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = FC);
        const zC = this._sceneUBOs[this._currentSceneUBOIndex++];
        return zC.unbindEffect(), zC
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(CC) {
        this._refreshRate = CC, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(CC, FC) {
        this.prepareRenderList(), this.initRender(CC, FC);
        const zC = this._checkReadiness();
        return this.finishRender(), zC
      }
      prepareRenderList() {
        const CC = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let FC = 0; FC < this._waitingRenderList.length; FC++) {
              const zC = this._waitingRenderList[FC],
                IC = CC.getMeshById(zC);
              IC && this.renderList.push(IC)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const CC = this._scene.meshes;
          for (let FC = 0; FC < CC.length; FC++) {
            const zC = CC[FC];
            this.renderListPredicate(zC) && this.renderList.push(zC)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(CC, FC) {
        const zC = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), zC && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(zC.getViewMatrix(), zC.getProjectionMatrix(!0)), this._scene._activeCamera = zC, this._engine.setViewport(zC.rigParent ? zC.rigParent.viewport : zC.viewport, CC, FC)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const CC = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (CC.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), CC._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== CC.activeCamera && CC.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), CC.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[CC], this.onBeforeRenderObservable.notifyObservers(CC);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(CC);
        else {
          const FC = this._prepareRenderingManager(CC),
            zC = this._scene.getOutlineRenderer?.(),
            IC = zC?.enabled;
          zC && (zC.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(CC), this._renderingManager.render(this.customRenderFunction, FC, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(CC), zC && (zC.enabled = IC)
        }
        FC || this.onAfterRenderObservable.notifyObservers(CC), this._engine.currentRenderPassId = zC
      }
      _checkReadiness() {
        const CC = this._scene,
          FC = this._engine.currentRenderPassId;
        let zC = !0;
        CC.getViewMatrix() || CC.updateTransformMatrix();
        const IC = this.options.numPasses;
        for (let wC = 0; wC < IC && zC; wC++) {
          const FC = this.renderList ? this.renderList : CC.frameGraph ? CC.meshes : CC.getActiveMeshes().data,
            cC = this.renderList || CC.frameGraph ? FC.length : CC.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[wC], this.onBeforeRenderObservable.notifyObservers(wC);
          let gC = null,
            yC = cC;
          this.getCustomRenderList && (gC = this.getCustomRenderList(wC, FC, cC), gC && (yC = gC.length)), gC || (gC = FC), this.options.doNotChangeAspectRatio || CC.updateTransformMatrix(!0);
          for (let CC = 0; CC < yC && zC; ++CC) {
            const FC = gC[CC];
            if (!FC.isEnabled() || FC.isBlocked || !FC.isVisible || !FC.kzC) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(FC, this.refreshRate, !0)) {
                zC = !1;
                continue
              }
            } else if (!FC.isReady(!0)) {
              zC = !1;
              continue
            }
            let IC = FC._edgesRenderer,
              wC = FC.hasThinInstances;
            if (FC.isAnInstance) {
              const CC = FC.sourceMesh;
              CC.edgesShareWithInstances && CC._edgesRenderer?.isEnabled && (IC = CC._edgesRenderer, wC = !0)
            } else FC.hasInstances && FC.edgesShareWithInstances && (wC = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && IC?.isEnabled && (IC.isReady(wC) || (zC = !1))
          }
          if (this.renderParticles && CC.particlesEnabled) {
            const FC = this.particleSystemList || CC.particleSystems;
            for (const CC of FC) CC.isReady() || (zC = !1)
          }
          if (this.renderSprites && CC.spritesEnabled) {
            const FC = this.spriteManagerList || CC.spriteManagers;
            if (FC)
              for (const IC of FC) CC.activeCamera && 0 === (IC.layerMask & CC.activeCamera.layerMask) || IC.isReady && !IC.isReady() && (zC = !1)
          }
          this.onAfterRenderObservable.notifyObservers(wC), IC > 1 && (CC.incrementRenderId(), CC.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = FC, zC
      }
      _prepareRenderingManager() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = this._scene;
        let IC, wC, cC = null;
        const gC = this.renderList ? this.renderList : zC.frameGraph ? zC.meshes : zC.getActiveMeshes().data,
          yC = this.renderList || zC.frameGraph ? gC.length : zC.getActiveMeshes().length;
        if (this.getCustomRenderList && (cC = this.getCustomRenderList(CC, gC, yC)), cC) IC = cC.length, wC = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !FC && !this._engine.isWebGPU) return gC;
          this._defaultRenderListPrepared = !0, cC = gC, IC = yC, wC = !this.renderList || this.forceLayerMaskCheck
        }
        const kC = zC.activeCamera,
          GC = this.cameraForLOD ?? kC,
          vC = zC.getBoundingBoxRenderer?.();
        if (zC._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && vC) {
            vC.reset();
            for (let CC = 0; CC < this._activeBoundingBoxes.length; CC++) {
              const FC = this._activeBoundingBoxes.data[CC];
              vC.renderList.push(FC)
            }
          }
          return cC
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), vC && vC.reset(), this.renderMeshes) {
          const CC = zC.getRenderId(),
            FC = zC.getFrameId();
          for (let gC = 0; gC < IC; gC++) {
            const IC = cC[gC];
            if (IC && !IC.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(IC, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!IC.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let cC, gC;
              if (GC) {
                const CC = IC._internalAbstractMeshDataInfo._currentLOD.get(GC);
                CC && CC[1] === FC ? cC = CC[0] : (cC = zC.customLODSelector ? zC.customLODSelector(IC, GC) : IC.getLOD(GC), CC ? (CC[0] = cC, CC[1] = FC) : IC._internalAbstractMeshDataInfo._currentLOD.set(GC, [cC, FC]))
              } else cC = IC;
              if (!cC) continue;
              if (cC !== IC && 0 !== cC.billboardMode && cC.computeWorldMatrix(), cC._preActivateForIntermediateRendering(CC), gC = !(!wC || !kC) && 0 === (IC.layerMask & kC.layerMask), IC.isEnabled() && IC.isVisible && IC.kzC && !gC) {
                if (this._activeMeshes.push(IC), cC._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, cC !== IC && cC._activate(CC, !0), this.enableBoundingBoxRendering && vC && vC._preActiveMesh(IC), IC._activate(CC, !0) && IC.kzC.length) {
                  IC.isAnInstance ? IC._internalAbstractMeshDataInfo._actAsRegularMesh && (cC = IC) : cC._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, cC._internalAbstractMeshDataInfo._isActiveIntermediate = !0, zC._prepareSkeleton(cC);
                  for (let CC = 0; CC < cC.kzC.length; CC++) {
                    const FC = cC.kzC[CC];
                    this.enableBoundingBoxRendering && vC && vC._evaluateSubMesh(IC, FC), this._renderingManager.dispatch(FC, cC)
                  }
                }
                IC._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && vC && FC)
          for (let pC = 0; pC < vC.renderList.length; pC++) {
            const CC = vC.renderList.data[pC];
            this._activeBoundingBoxes.push(CC)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const CC = this.particleSystemList || zC.particleSystems;
          for (let FC = 0; FC < CC.length; FC++) {
            const zC = CC[FC],
              IC = zC.emitter;
            zC.isStarted() && IC && (!IC.position || IC.isEnabled()) && this._renderingManager.dispatchParticles(zC)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return cC
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(CC, FC, zC, IC)
      }
      setRenderingAutoClearDepthStencil(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(CC, FC, zC, IC), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const CC = new xC(this.name, this._scene, this.options);
        return this.renderList && (CC.renderList = this.renderList.slice(0)), CC
      }
      dispose() {
        const CC = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          FC = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let zC = 0; zC < FC; zC++) {
          const FC = CC[zC];
          FC && void 0 !== FC.getMaterialForRenderPass(this.renderPassId) && FC.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const zC of this._sceneUBOs) zC.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === xC.REFRESHRATE_RENDER_ONCE && (this.refreshRate = xC.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    xC.REFRESHRATE_RENDER_ONCE = 0, xC.REFRESHRATE_RENDER_ONEVERYFRAME = 1, xC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var ZC = zC(44120);
    class EC extends WC.b {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(CC) {
        this._objectRenderer.renderListPredicate = CC
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(CC) {
        this._objectRenderer.renderList = CC
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(CC) {
        this._objectRenderer.particleSystemList = CC
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(CC) {
        this._objectRenderer.getCustomRenderList = CC
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(CC) {
        this._objectRenderer.renderParticles = CC
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(CC) {
        this._objectRenderer.renderSprites = CC
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(CC) {
        this._objectRenderer.enableBoundingBoxRendering = CC
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(CC) {
        this._objectRenderer.enableOutlineRendering = CC
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(CC) {
        this._objectRenderer.forceLayerMaskCheck = CC
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(CC) {
        this._objectRenderer.activeCamera = CC
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(CC) {
        this._objectRenderer.cameraForLOD = CC
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(CC) {
        this._objectRenderer.disableImageProcessing = CC
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(CC) {
        this._objectRenderer.customIsReadyFunction = CC
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(CC) {
        this._objectRenderer.customRenderFunction = CC
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(CC) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(CC)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(CC) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(CC)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(CC) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(CC)
      }
      set onClear(CC) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(CC)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(CC) {
        this._objectRenderer._waitingRenderList = CC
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
      setMaterialForRendering(CC, FC) {
        this._objectRenderer.setMaterialForRendering(CC, FC)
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
      set boundingBoxSize(CC) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(CC)) return;
        this._boundingBoxSize = CC;
        const FC = this.gzC();
        FC && FC.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(CC, FC, zC) {
        let IC, cC, gC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          kC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          GC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : WC.b.TRILINEAR_SAMPLINGMODE,
          nC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          MC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          NC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          iC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          tC = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          JC = arguments.length > 13 ? arguments[13] : void 0,
          fC = arguments.length > 14 ? arguments[14] : void 0,
          UC = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          SC = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          VC = !0,
          aC = !1;
        if ("object" === typeof gC) {
          const CC = gC;
          gC = !!CC.generateMipMaps, yC = CC.doNotChangeAspectRatio ?? !0, kC = CC.type ?? 0, GC = !!CC.isCube, vC = CC.samplingMode ?? WC.b.TRILINEAR_SAMPLINGMODE, nC = CC.generateDepthBuffer ?? !0, MC = !!CC.generateStencilBuffer, NC = !!CC.isMulti, iC = CC.format ?? 5, tC = !!CC.delayAllocation, JC = CC.samples, fC = CC.creationFlags, UC = !!CC.noColorAttachment, SC = !!CC.useSRGBBuffer, IC = CC.colorAttachment, VC = CC.gammaSpace ?? VC, cC = CC.existingObjectRenderer, aC = !!CC.enableClusteredLights
        }
        if (super(null, zC, !gC, void 0, vC, void 0, void 0, void 0, void 0, iC), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new pC.b, this.onAfterUnbindObservable = new pC.b, this.onClearObservable = new pC.b, this.onResizeObservable = new pC.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = wC.j.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(zC = this.gzC())) return;
        const HC = this.gzC().AJ();
        this._gammaSpace = VC, this._coordinatesMode = WC.b.PROJECTION_MODE, this.name = CC, this.isRenderTarget = !0, this._initialSizeParameter = FC, this._dontDisposeObjectRenderer = !!cC, this._processSizeParameter(FC), this._objectRenderer = cC ?? new xC(CC, zC, {
          numPasses: GC ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: yC,
          enableClusteredLights: aC
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const CC = this._scene;
          if (!this._disableEngineStages)
            for (const FC of CC._beforeRenderTargetClearStage) FC.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HC) : this.skipInitialClear || HC.clear(this.clearColor ?? CC.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || CC.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const FC of CC._beforeRenderTargetDrawStage) FC.action(this, this._currentFaceIndex, this._currentLayer);
          HC._debugPushGroup && HC._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (HC._debugPopGroup && HC._debugPopGroup(), !this._disableEngineStages)
            for (const FC of this._scene._afterRenderTargetDrawStage) FC.action(this, this._currentFaceIndex, this._currentLayer);
          const CC = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const FC of this._scene._afterRenderTargetPostProcessStage) FC.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = CC), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), HC) : PC.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HC) : this.skipInitialClear || HC.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = HC.onResizeObservable.add((() => {})), this._generateMipMaps = !!gC, this._doNotChangeAspectRatio = yC, NC || (this._renderTargetOptions = {
          generateMipMaps: gC,
          type: kC,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: nC,
          generateStencilBuffer: MC,
          samples: JC,
          creationFlags: fC,
          noColorAttachment: UC,
          useSRGBBuffer: SC,
          colorAttachment: IC,
          label: this.name
        }, this.samplingMode === WC.b.NEAREST_SAMPLINGMODE && (this.wrapU = WC.b.CLAMP_ADDRESSMODE, this.wrapV = WC.b.CLAMP_ADDRESSMODE), tC || (GC ? (this._renderTarget = zC.AJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = WC.b.INVCUBIC_MODE, this._textureMatrix = wC.d.Identity()) : this._renderTarget = zC.AJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== JC && (this.samples = JC)))
      }
      createDepthStencilTexture() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          cC = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(CC, FC, zC, IC, wC, cC)
      }
      _processSizeParameter(CC) {
        if (CC.ratio) {
          this._sizeRatio = CC.ratio;
          const FC = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(FC.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(FC.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = CC
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(CC) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(CC))
      }
      addPostProcess(CC) {
        if (!this._postProcessManager) {
          const CC = this.gzC();
          if (!CC) return;
          this._postProcessManager = new VC.d(CC), this._postProcesses = new Array
        }
        this._postProcesses.push(CC), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (CC)
            for (const CC of this._postProcesses) CC.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(CC) {
        if (!this._postProcesses) return;
        const FC = this._postProcesses.indexOf(CC); - 1 !== FC && (this._postProcesses.splice(FC, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(CC) {
        this._objectRenderer.refreshRate = CC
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
        const CC = this._size.layers;
        if (CC) return CC;
        const FC = this._size.depth;
        return FC || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(CC) {
        const FC = Math.max(1, this.getRenderSize() * CC);
        this.resize(FC)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(CC) {
        const FC = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const zC = this.gzC();
        zC && (this._processSizeParameter(CC), this._renderTarget = FC ? zC.AJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : zC.AJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(CC, FC)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => zC(55808))).then((CC => this._dumpTools = CC))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const CC = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), CC
      }
      _render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = this.gzC();
        if (!zC) return;
        void 0 !== this.useCameraPostProcesses && (CC = this.useCameraPostProcesses);
        const IC = zC.AJ();
        if (IC._debugPushGroup && IC._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let wC = 0; wC < 6; wC++) this._renderToTarget(wC, CC, FC), zC.incrementRenderId(), zC.resetCachedMaterial();
          else this._renderToTarget(0, CC, FC);
        else
          for (let wC = 0; wC < this.getRenderLayers(); wC++) this._renderToTarget(0, CC, FC, wC), zC.incrementRenderId(), zC.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), IC._debugPopGroup && IC._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(CC, FC) {
        const zC = CC * FC,
          wC = (0, IC.j)(zC + 16384 / (128 + zC));
        return Math.min((0, IC.b)(CC), wC)
      }
      _bindFrameBuffer() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const zC = this.gzC();
        if (!zC) return;
        const IC = zC.AJ();
        this._renderTarget && IC.bindFramebuffer(this._renderTarget, this.isCube ? CC : void 0, void 0, void 0, this.ignoreCameraViewport, 0, FC)
      }
      _unbindFrameBuffer(CC, FC) {
        this._renderTarget && CC.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(FC)
        }))
      }
      _prepareFrame(CC, FC, zC, IC) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(FC, zC) : IC && CC.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(FC, zC)
      }
      _renderToTarget(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const wC = this.gzC();
        if (!wC) return;
        const cC = wC.AJ();
        this._currentFaceIndex = CC, this._currentLayer = IC, this._currentUseCameraPostProcess = FC, this._currentDumpForDebug = zC, this._prepareFrame(wC, CC, IC, FC), this._objectRenderer.render(CC + IC, !0), this._unbindFrameBuffer(cC, CC), this._texture && this.isCube && 5 === CC && cC.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(CC, FC, zC, IC)
      }
      setRenderingAutoClearDepthStencil(CC, FC) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(CC, FC)
      }
      clone() {
        const CC = this.getSize(),
          FC = new EC(this.name, CC, this.gzC(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return FC.hasAlpha = this.hasAlpha, FC.level = this.level, FC.coordinatesMode = this.coordinatesMode, this.renderList && (FC.renderList = this.renderList.slice(0)), FC
      }
      serialize() {
        if (!this.name) return null;
        const CC = super.serialize();
        if (CC.renderTargetSize = this.getRenderSize(), CC.renderList = [], this.renderList)
          for (let FC = 0; FC < this.renderList.length; FC++) CC.renderList.push(this.renderList[FC].id);
        return CC
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.gzC().AJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const CC = this.gzC();
        if (!CC) return;
        let FC = CC.customRenderTargets.indexOf(this);
        FC >= 0 && CC.customRenderTargets.splice(FC, 1);
        for (const zC of CC.cameras) FC = zC.customRenderTargets.indexOf(this), FC >= 0 && zC.customRenderTargets.splice(FC, 1);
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
    EC.REFRESHRATE_RENDER_ONCE = xC.REFRESHRATE_RENDER_ONCE, EC.REFRESHRATE_RENDER_ONEVERYFRAME = xC.REFRESHRATE_RENDER_ONEVERYFRAME, EC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = xC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(EC.prototype, "noPrePassRenderer") || Object.defineProperty(EC.prototype, "noPrePassRenderer", (0, ZC.e)("RenderTargetTexture", "noPrePassRenderer"));
    var QC = zC(44072);
    class DC extends JC.e {
      _gatherImports(CC, FC) {
        CC ? (this._webGPUReady = !0, FC.push(Promise.all([zC.e(410).then((() => zC(66949)))]))) : FC.push(Promise.all([zC.e(411).then((() => zC(66957)))])), super._gatherImports(CC, FC)
      }
      constructor(CC) {
        let FC = arguments.length > 2 ? arguments[2] : void 0;
        const zC = {
          name: CC,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || QC.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: DC.FragmentUrl,
          ...FC
        };
        zC.engine || (zC.engine = QC.b.LastCreatedEngine), super(zC)
      }
    }
    DC.FragmentUrl = "pass";
    class uC extends JC.e {
      _gatherImports(CC, FC) {
        CC ? (this._webGPUReady = !0, FC.push(Promise.all([zC.e(412).then((() => zC(66959)))]))) : FC.push(Promise.all([zC.e(413).then((() => zC(66968)))])), super._gatherImports(CC, FC)
      }
      constructor(CC) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: CC,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || QC.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: uC.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(CC) {
        if (!(CC < 0 || CC > 5)) switch (this._face = CC, this._face) {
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
    uC.FragmentUrl = "passCube";
    (() => {
      var CC;
      let FC, zC = fC,
        IC = [];
      CC = class extends zC {
        get face() {
          return this._effectWrapper.face
        }
        set face(CC) {
          this._effectWrapper.face = CC
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(CC, FC) {
          let zC = arguments.length > 4 ? arguments[4] : void 0;
          const wC = {
            size: "number" === typeof FC ? FC : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: zC,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...FC
          };
          super(CC, DC.FragmentUrl, {
            effectWrapper: "number" !== typeof FC && FC.effectWrapper ? void 0 : new uC(CC, zC, wC),
            ...wC
          }), (0, GC.j)(this, IC)
        }
        static _Parse(FC, zC, IC, wC) {
          return NC.d.Parse((() => new CC(FC.name, FC.options, zC, FC.renderTargetSamplingMode, FC._engine, FC.reusable)), FC, IC, wC)
        }
      }, (() => {
        const wC = "function" === typeof Symbol && Symbol.metadata ? Object.create(zC[Symbol.metadata] ?? null) : void 0;
        FC = [(0, MC.x)()], (0, GC.h)(CC, null, FC, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: CC => "face" in CC,
            get: CC => CC.face
          },
          metadata: wC
        }, null, IC), wC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wC
        })
      })()
    })();
    var qC = zC(44334);
    qC.g, qC.b;
    zC(55808);
    var dC = zC(44325);
    const hC = "image/png",
      TC = [134, 22, 135, 150, 246, 214, 150, 54];

    function BC(CC) {
      const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      let zC = 0;
      for (let gC = 0; gC < TC.length; gC++)
        if (FC.getUint8(zC++) !== TC[gC]) return PC.c.Error("Not a babylon environment map"), null;
      let IC, wC = "";
      for (; IC = FC.getUint8(zC++);) wC += String.fromCharCode(IC);
      let cC = JSON.parse(wC);
      return cC = XC(cC), cC.binaryDataPosition = zC, cC.specular && (cC.specular.lodGenerationScale = cC.specular.lodGenerationScale || .8), cC
    }

    function XC(CC) {
      if (CC.version > 2) throw new Error(`Unsupported babylon environment map version "${CC.version}". Latest supported version is "2".`);
      return 2 === CC.version ? CC : CC = {
        ...CC,
        version: 2,
        imageType: hC
      }
    }

    function mC(CC, FC) {
      const zC = (FC = XC(FC)).specular;
      let IC = Math.log2(FC.width);
      if (IC = Math.round(IC) + 1, zC.mipmaps.length !== 6 * IC) throw new Error(`Unsupported specular mipmaps number "${zC.mipmaps.length}"`);
      const wC = new Array(IC);
      for (let cC = 0; cC < IC; cC++) {
        wC[cC] = new Array(6);
        for (let IC = 0; IC < 6; IC++) {
          const gC = zC.mipmaps[6 * cC + IC];
          wC[cC][IC] = new Uint8Array(CC.buffer, CC.byteOffset + FC.binaryDataPosition + gC.position, gC.length)
        }
      }
      return wC
    }

    function LC(CC, FC) {
      FC = XC(FC);
      const zC = new Array(6),
        IC = FC.irradiance?.irradianceTexture;
      if (IC) {
        if (6 !== IC.faces.length) throw new Error(`Incorrect irradiance texture faces number "${IC.faces.length}"`);
        for (let wC = 0; wC < 6; wC++) {
          const cC = IC.faces[wC];
          zC[wC] = new Uint8Array(CC.buffer, CC.byteOffset + FC.binaryDataPosition + cC.position, cC.length)
        }
      }
      return zC
    }

    function lC(CC, FC, zC) {
      const IC = (zC = XC(zC)).specular;
      if (!IC) return Promise.resolve([]);
      CC._lodGenerationScale = IC.lodGenerationScale;
      const cC = [],
        gC = mC(FC, zC);
      cC.push(sC(CC, gC, zC.imageType));
      const yC = zC.irradiance?.irradianceTexture;
      if (yC) {
        const IC = LC(FC, zC);
        let gC = null;
        zC.irradiance?.irradianceTexture?.dominantDirection && (gC = wC.j.FromArray(zC.irradiance.irradianceTexture.dominantDirection)), cC.push(jC(CC, IC, yC.size, zC.imageType, gC))
      }
      return Promise.all(cC)
    }
    async function eC(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
      return await new Promise(((pC, nC) => {
        if (zC) {
          const zC = FC.createTexture(null, !0, !0, null, 1, null, (CC => {
            nC(CC)
          }), CC);
          IC?.onEffectCreatedObservable.addOnce((yC => {
            yC.executeWhenCompiled((() => {
              IC.externalTextureSamplerBinding = !0, IC.onApply = IC => {
                IC._bindTexture("textureSampler", zC), IC.setFloat2("scale", 1, FC._features.needsInvertingBitmap && CC instanceof ImageBitmap ? -1 : 1)
              }, FC.scenes.length && (FC.scenes[0].postProcessManager.directRender([IC], GC, !0, cC, gC), FC.restoreDefaultFramebuffer(), zC.dispose(), URL.revokeObjectURL(wC), pC())
            }))
          }))
        } else {
          if (FC._uploadImageToTexture(vC, CC, cC, gC), yC) {
            const zC = kC[gC];
            zC && FC._uploadImageToTexture(zC._texture, CC, cC, 0)
          }
          pC()
        }
      }))
    }
    async function sC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
      const IC = CC.AJ();
      CC.format = 5, CC.type = 0, CC.generateMipMaps = !0, CC._cachedAnisotropicFilteringLevel = null, IC.updateTextureSamplingMode(3, CC), await KC(CC, FC, !0, zC), CC.isReady = !0
    }
    async function jC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hC,
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const cC = CC.AJ(),
        gC = new yC.b(cC, 5),
        GC = new kC.b(cC, gC);
      CC._irradianceTexture = GC, GC._dominantDirection = wC, gC.isCube = !0, gC.format = 5, gC.type = 0, gC.generateMipMaps = !0, gC._cachedAnisotropicFilteringLevel = null, gC.generateMipMaps = !0, gC.width = zC, gC.height = zC, cC.updateTextureSamplingMode(3, gC), await KC(gC, [FC], !1, IC), cC.generateMipMapsForCubemap(gC), gC.isReady = !0
    }
    async function KC(CC, FC, wC) {
      let gC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hC;
      if (!(0, IC.f)(CC.width)) throw new Error("Texture size must be a power of two");
      const GC = (0, cC.e)(CC.width) + 1,
        vC = CC.AJ();
      let pC = !1,
        nC = !1,
        MC = null,
        NC = null,
        iC = null;
      const tC = vC.getCaps();
      tC.textureLOD ? vC._features.supportRenderAndCopyToLodForFloatTextures ? tC.textureHalfFloatRender && tC.textureHalfFloatLinearFiltering ? (pC = !0, CC.type = 2) : tC.textureFloatRender && tC.textureFloatLinearFiltering && (pC = !0, CC.type = 1) : pC = !1 : (pC = !1, nC = wC);
      let JC = 0;
      if (pC) vC.isWebGPU ? (JC = 1, await zC.e(395).then((() => zC(66878)))) : await zC.e(389).then((() => zC(66886))), MC = new fC("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, vC, !1, void 0, CC.type, void 0, null, !1, void 0, JC), CC._isRGBD = !1, CC.invertY = !1, NC = vC.createRenderTargetCubeTexture(CC.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: CC.type,
        format: 5
      });
      else if (CC._isRGBD = !0, CC.invertY = !0, nC) {
        const FC = 3;
        iC = {};
        const zC = CC._lodGenerationScale,
          IC = CC._lodGenerationOffset;
        for (let wC = 0; wC < FC; wC++) {
          const cC = (GC - 1) * zC + IC,
            gC = IC + (cC - IC) * (1 - wC / (FC - 1)),
            pC = Math.round(Math.min(Math.max(gC, 0), cC)),
            nC = new yC.b(vC, 2);
          nC.isCube = !0, nC.invertY = !0, nC.generateMipMaps = !1, vC.updateTextureSamplingMode(2, nC);
          const MC = new kC.b(null);
          switch (MC._isCube = !0, MC._texture = nC, iC[pC] = MC, wC) {
            case 0:
              CC._lodTextureLow = MC;
              break;
            case 1:
              CC._lodTextureMid = MC;
              break;
            case 2:
              CC._lodTextureHigh = MC
          }
        }
      }
      const UC = [];
      for (let zC = 0; zC < FC.length; zC++)
        for (let IC = 0; IC < 6; IC++) {
          const wC = FC[zC][IC],
            cC = (0, dC.f)(wC),
            yC = new Blob([cC], {
              type: gC
            }),
            kC = URL.createObjectURL(yC);
          let GC;
          if (vC._features.forceBitmapOverHTMLImageElement) GC = vC.createImageBitmap(yC, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async FC => await eC(FC, vC, pC, MC, kC, IC, zC, nC, iC, NC, CC)));
          else {
            const FC = new Image;
            FC.src = kC, GC = new Promise(((wC, cC) => {
              FC.onload = () => {
                eC(FC, vC, pC, MC, kC, IC, zC, nC, iC, NC, CC).then((() => wC())).catch((CC => {
                  cC(CC)
                }))
              }, FC.onerror = CC => {
                cC(CC)
              }
            }))
          }
          UC.push(GC)
        }
      if (await Promise.all(UC), FC.length < GC) {
        let zC;
        const IC = Math.pow(2, GC - 1 - FC.length),
          wC = IC * IC * 4;
        switch (CC.type) {
          case 0:
            zC = new Uint8Array(wC);
            break;
          case 2:
            zC = new Uint16Array(wC);
            break;
          case 1:
            zC = new Float32Array(wC)
        }
        for (let cC = FC.length; cC < GC; cC++)
          for (let FC = 0; FC < 6; FC++) vC._uploadArrayBufferViewToTexture(NC?.texture || CC, zC, FC, cC)
      }
      if (NC) {
        const FC = CC._irradianceTexture;
        CC._irradianceTexture = null, vC._releaseTexture(CC), NC._swapAndDie(CC), CC._irradianceTexture = FC
      }
      MC && MC.dispose(), nC && (CC._lodTextureHigh && CC._lodTextureHigh._texture && (CC._lodTextureHigh._texture.isReady = !0), CC._lodTextureMid && CC._lodTextureMid._texture && (CC._lodTextureMid._texture.isReady = !0), CC._lodTextureLow && CC._lodTextureLow._texture && (CC._lodTextureLow._texture.isReady = !0))
    }

    function YC(CC, FC) {
      const zC = (FC = XC(FC)).irradiance;
      if (!zC) return;
      const IC = new gC.i;
      wC.j.FromArrayToRef(zC.x, 0, IC.x), wC.j.FromArrayToRef(zC.y, 0, IC.y), wC.j.FromArrayToRef(zC.z, 0, IC.z), wC.j.FromArrayToRef(zC.xx, 0, IC.xx), wC.j.FromArrayToRef(zC.yy, 0, IC.yy), wC.j.FromArrayToRef(zC.zz, 0, IC.zz), wC.j.FromArrayToRef(zC.yz, 0, IC.yz), wC.j.FromArrayToRef(zC.zx, 0, IC.zx), wC.j.FromArrayToRef(zC.xy, 0, IC.xy), CC._sphericalPolynomial = IC
    }
    var rC = zC(55764);
    let AC = !1;
    class oC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, FC, zC, IC, wC) {
        if (Array.isArray(CC)) return;
        const cC = BC(CC);
        if (cC) {
          FC.width = cC.width, FC.height = cC.width;
          try {
            AC || (AC = !0, kC.b.prototype._sphericalPolynomialTargetSize = 0, kC.b.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(kC.b.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = rC.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((CC => {
                    this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(CC) {
                this._texture && (this._texture._sphericalPolynomial = CC)
              },
              enumerable: !0,
              configurable: !0
            })), YC(FC, cC), lC(FC, CC, cC).then((() => {
              FC.isReady = !0, FC.onLoadedObservable.notifyObservers(FC), FC.onLoadedObservable.clear(), IC && IC()
            }), (CC => {
              wC?.("Can not upload environment levels", CC)
            }))
          } catch (gC) {
            wC?.("Can not upload environment file", gC)
          }
        } else wC && wC("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55799: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      e: () => vC
    });
    var IC = zC(44387),
      wC = zC(44478),
      cC = zC(44068),
      gC = zC(44081),
      yC = zC(44514);
    const kC = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class GC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC;
        this._fullscreenViewport = new wC.c(0, 0, 1, 1);
        const zC = FC.positions ?? kC.positions,
          cC = FC.indices ?? kC.indices;
        this.engine = CC, this._vertexBuffers = {
          [IC.i.PositionKind]: new IC.i(CC, zC, IC.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = CC.createIndexBuffer(cC), this._indexBufferLength = cC.length, this._onContextRestoredObserver = CC.onContextRestoredObservable.add((() => {
          this._indexBuffer = CC.createIndexBuffer(cC);
          for (const CC in this._vertexBuffers) {
            this._vertexBuffers[CC]._rebuild()
          }
        }))
      }
      setViewport() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(CC)
      }
      bindBuffers(CC) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, CC)
      }
      applyEffectWrapper(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = FC, this.engine.stencilState.stencilTest = zC, this.engine.enableEffect(CC.drawWrapper), this.bindBuffers(CC.effect), CC.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(CC) {
        return void 0 !== CC.renderTarget
      }
      render(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!CC.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const zC = null === FC ? null : this._isRenderTargetTexture(FC) ? FC.renderTarget : FC;
        zC && this.engine.bindFramebuffer(zC), this.applyEffectWrapper(CC), this.draw(), zC && this.engine.unBindFramebuffer(zC), this.restoreStates()
      }
      dispose() {
        const CC = this._vertexBuffers[IC.i.PositionKind];
        CC && (CC.dispose(), delete this._vertexBuffers[IC.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class vC {
      static RegisterShaderCodeProcessing(CC, FC) {
        FC ? vC._CustomShaderCodeProcessing[CC ?? ""] = FC : delete vC._CustomShaderCodeProcessing[CC ?? ""]
      }
      static _GetShaderCodeProcessing(CC) {
        return vC._CustomShaderCodeProcessing[CC] ?? vC._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(CC) {
        this.options.name = CC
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
      set effect(CC) {
        this._drawWrapper.effect = CC
      }
      constructor(CC) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new cC.b(void 0, !0), this.onApplyObservable = new cC.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...CC,
          name: CC.name || "effectWrapper",
          engine: CC.engine,
          uniforms: CC.uniforms || CC.uniformNames || [],
          uniformNames: void 0,
          samplers: CC.samplers || CC.samplerNames || [],
          samplerNames: void 0,
          attributeNames: CC.attributeNames || ["position"],
          uniformBuffers: CC.uniformBuffers || [],
          defines: CC.defines || "",
          useShaderStore: CC.useShaderStore || !1,
          vertexUrl: CC.vertexUrl || CC.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: CC.fragmentShader || "pass",
          indexParameters: CC.indexParameters,
          blockCompilation: CC.blockCompilation || !1,
          shaderLanguage: CC.shaderLanguage || 0,
          onCompiled: CC.onCompiled || void 0,
          extraInitializations: CC.extraInitializations || void 0,
          extraInitializationsAsync: CC.extraInitializationsAsync || void 0,
          useAsPostProcess: CC.useAsPostProcess ?? !1,
          allowEmptySourceTexture: CC.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), CC.vertexUrl || CC.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new yC.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const FC = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, FC, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IC = arguments.length > 2 ? arguments[2] : void 0,
          wC = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, wC && this._importPromises.push(...wC);
        const cC = this.options.engine.isWebGPU && !vC.ForceGLSL;
        this._gatherImports(cC, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(cC && this._webGPUReady ? zC.e(402).then((() => zC(66894))) : zC.e(403).then((() => zC(66899)))), void 0 !== IC && IC(cC, this._importPromises), cC && this._webGPUReady && (this.options.shaderLanguage = 1), CC || this.updateEffect(FC)
      }
      updateEffect() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          IC = arguments.length > 3 ? arguments[3] : void 0,
          wC = arguments.length > 4 ? arguments[4] : void 0,
          cC = arguments.length > 5 ? arguments[5] : void 0,
          yC = arguments.length > 6 ? arguments[6] : void 0,
          kC = arguments.length > 7 ? arguments[7] : void 0;
        const GC = vC._GetShaderCodeProcessing(this.name);
        if (GC?.defineCustomBindings) {
          const IC = FC?.slice() ?? [];
          IC.push(...this.options.uniforms);
          const wC = zC?.slice() ?? [];
          wC.push(...this.options.samplers), CC = GC.defineCustomBindings(this.name, CC, IC, wC), FC = IC, zC = wC
        }
        this.options.defines = CC || "";
        const pC = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let nC;
        nC = this.options.extraInitializationsAsync ? async () => {
          await (pC?.()), await this.options.extraInitializationsAsync()
        }: pC, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: yC ?? this._shaderPath.vertex,
          fragment: kC ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: FC || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: zC || this.options.samplers,
          defines: null !== CC ? CC : "",
          fallbacks: null,
          onCompiled: wC ?? this.options.onCompiled,
          onError: cC ?? null,
          indexParameters: IC || this.options.indexParameters,
          processCodeAfterIncludes: GC?.processCodeAfterIncludes ? (CC, FC) => GC.processCodeAfterIncludes(this.name, CC, FC) : null,
          processFinalCode: GC?.processFinalCode ? (CC, FC) => GC.processFinalCode(this.name, CC, FC) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: nC
        }, this.options.engine) : this._drawWrapper.effect = new gC.b(this._shaderPath, this.options.attributeNames, FC || this.options.uniforms, zC || this.options.samplerNames, this.options.engine, CC, void 0, wC || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, nC), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !CC && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), vC._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.AJ().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    vC.ForceGLSL = !1, vC._CustomShaderCodeProcessing = {}
  },
  55764: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC
    });
    var IC = zC(44210),
      wC = zC(44223),
      cC = zC(44202),
      gC = zC(44218),
      yC = zC(44296);
    class kC {
      constructor(CC, FC, zC, IC) {
        this.name = CC, this.worldAxisForNormal = FC, this.worldAxisForFileX = zC, this.worldAxisForFileY = IC
      }
    }
    class GC {
      static _NearestPow2Floor(CC) {
        return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(CC) {
        if (!CC.isCube) return null;
        CC.gzC()?.AJ().flushFramebuffer();
        const FC = CC.getSize().width,
          zC = CC._sphericalPolynomialTargetSize,
          IC = zC > 0 ? this._NearestPow2Floor(zC) : 0,
          wC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
          cC = IC > 0 && IC < FC && wC,
          gC = cC ? Math.max(0, Math.round(Math.log2(FC / IC))) : 0,
          yC = cC ? Math.max(1, Math.floor(FC / Math.pow(2, gC))) : FC,
          kC = CC.readPixels(0, gC, void 0, !1),
          GC = CC.readPixels(1, gC, void 0, !1);
        let vC, pC;
        CC.isRenderTarget ? (vC = CC.readPixels(3, gC, void 0, !1), pC = CC.readPixels(2, gC, void 0, !1)) : (vC = CC.readPixels(2, gC, void 0, !1), pC = CC.readPixels(3, gC, void 0, !1));
        const nC = CC.readPixels(4, gC, void 0, !1),
          MC = CC.readPixels(5, gC, void 0, !1),
          NC = CC.gammaSpace,
          iC = IC > 0 && IC < FC && !cC;
        return new Promise((CC => {
          Promise.all([GC, kC, vC, pC, nC, MC]).then((zC => {
            let [wC, cC, gC, kC, GC, vC] = zC, pC = yC;
            if (iC) {
              const CC = 4;
              wC = this._DownsampleFace(wC, FC, IC, CC), cC = this._DownsampleFace(cC, FC, IC, CC), gC = this._DownsampleFace(gC, FC, IC, CC), kC = this._DownsampleFace(kC, FC, IC, CC), GC = this._DownsampleFace(GC, FC, IC, CC), vC = this._DownsampleFace(vC, FC, IC, CC), pC = IC
            }
            const nC = {
              size: pC,
              right: cC,
              left: wC,
              up: gC,
              down: kC,
              front: GC,
              back: vC,
              format: 5,
              type: wC instanceof Float32Array ? 1 : 0,
              gammaSpace: NC
            };
            CC(this.ConvertCubeMapToSphericalPolynomial(nC))
          }))
        }))
      }
      static _AreaElement(CC, FC) {
        return Math.atan2(CC * FC, Math.sqrt(CC * CC + FC * FC + 1))
      }
      static _DownsampleFace(CC, FC, zC, IC) {
        const wC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
          cC = zC * zC * IC,
          gC = new Float32Array(cC),
          yC = FC / zC,
          kC = 1 / (yC * yC);
        for (let vC = 0; vC < zC; vC++) {
          const CC = Math.floor(vC * yC),
            cC = Math.floor((vC + 1) * yC);
          for (let GC = 0; GC < zC; GC++) {
            const pC = Math.floor(GC * yC),
              nC = Math.floor((GC + 1) * yC),
              MC = (vC * zC + GC) * IC;
            for (let zC = 0; zC < IC; zC++) {
              let yC = 0;
              for (let gC = CC; gC < cC; gC++)
                for (let CC = pC; CC < nC; CC++) yC += wC[(gC * FC + CC) * IC + zC];
              gC[MC + zC] = yC * kC
            }
          }
        }
        if (CC instanceof Float32Array) return gC;
        const GC = new(0, CC.constructor)(cC);
        for (let vC = 0; vC < cC; vC++) GC[vC] = gC[vC] + .5 | 0;
        return GC
      }
      static ConvertCubeMapToSphericalPolynomial(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const zC = FC > 0 ? this._NearestPow2Floor(FC) : 0;
        if (zC > 0 && CC.size > zC) {
          const FC = 5 === CC.format ? 4 : 3,
            IC = ["right", "left", "up", "down", "front", "back"],
            wC = {};
          for (const cC of IC) wC[cC] = this._DownsampleFace(CC[cC], CC.size, zC, FC);
          CC = {
            ...CC,
            ...wC,
            size: zC
          }
        }
        const IC = new cC.e;
        let kC = 0;
        const GC = 2 / CC.size,
          vC = GC,
          pC = .5 * GC,
          nC = pC - 1;
        for (let cC = 0; cC < 6; cC++) {
          const FC = this._FileFaces[cC],
            zC = CC[FC.name];
          let MC = nC;
          const NC = 5 === CC.format ? 4 : 3;
          for (let cC = 0; cC < CC.size; cC++) {
            let iC = nC;
            for (let vC = 0; vC < CC.size; vC++) {
              const nC = FC.worldAxisForFileX.scale(iC).add(FC.worldAxisForFileY.scale(MC)).add(FC.worldAxisForNormal);
              nC.normalize();
              const tC = this._AreaElement(iC - pC, MC - pC) - this._AreaElement(iC - pC, MC + pC) - this._AreaElement(iC + pC, MC - pC) + this._AreaElement(iC + pC, MC + pC);
              let JC = zC[cC * CC.size * NC + vC * NC + 0],
                fC = zC[cC * CC.size * NC + vC * NC + 1],
                UC = zC[cC * CC.size * NC + vC * NC + 2];
              isNaN(JC) && (JC = 0), isNaN(fC) && (fC = 0), isNaN(UC) && (UC = 0), 0 === CC.type && (JC /= 255, fC /= 255, UC /= 255), CC.gammaSpace && (JC = Math.pow((0, wC.b)(JC), gC.h), fC = Math.pow((0, wC.b)(fC), gC.h), UC = Math.pow((0, wC.b)(UC), gC.h));
              const SC = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const CC = Math.max(JC, fC, UC);
                if (CC > SC) {
                  const FC = SC / CC;
                  JC *= FC, fC *= FC, UC *= FC
                }
              } else JC = (0, wC.b)(JC, 0, SC), fC = (0, wC.b)(fC, 0, SC), UC = (0, wC.b)(UC, 0, SC);
              const PC = new yC.d(JC, fC, UC);
              IC.addLight(nC, PC, tC), kC += tC, iC += GC
            }
            MC += vC
          }
        }
        const MC = 6 * (4 * Math.PI) / 6 / kC;
        return IC.scaleInPlace(MC), IC.convertIncidentRadianceToIrradiance(), IC.convertIrradianceToLambertianRadiance(), cC.i.FromHarmonics(IC)
      }
    }
    GC._FileFaces = [new kC("right", new IC.j(1, 0, 0), new IC.j(0, 0, -1), new IC.j(0, -1, 0)), new kC("left", new IC.j(-1, 0, 0), new IC.j(0, 0, 1), new IC.j(0, -1, 0)), new kC("up", new IC.j(0, 1, 0), new IC.j(1, 0, 0), new IC.j(0, 0, 1)), new kC("down", new IC.j(0, -1, 0), new IC.j(1, 0, 0), new IC.j(0, 0, -1)), new kC("front", new IC.j(0, 0, 1), new IC.j(1, 0, 0), new IC.j(0, -1, 0)), new kC("back", new IC.j(0, 0, -1), new IC.j(-1, 0, 0), new IC.j(0, -1, 0))], GC.MAX_HDRI_VALUE = 4096, GC.PRESERVE_CLAMPED_COLORS = !1
  },
  55808: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      Dispose: () => UC,
      DumpData: () => fC,
      DumpDataAsync: () => JC,
      DumpFramebuffer: () => tC,
      DumpTools: () => SC,
      EncodeImageAsync: () => iC,
      RegisterDumpTools: () => WC
    });
    var IC = zC(44250),
      wC = zC(55799),
      cC = zC(44350),
      gC = zC(44223),
      yC = zC(44072),
      kC = zC(44084),
      GC = zC(44317),
      vC = zC(44259);
    let pC = null;
    async function nC() {
      const CC = yC.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
      CC instanceof OffscreenCanvas && kC.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
      const {
        ThinEngine: FC
      } = await Promise.resolve().then((() => zC(44078)));
      if (!FC.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
      const IC = new FC(CC, !1, {
        preserveDrawingBuffer: !0,
        depth: !1,
        stencil: !1,
        alpha: !0,
        premultipliedAlpha: !1,
        antialias: !1,
        failIfMajorPerformanceCaveat: !1
      });
      yC.b.Instances.pop(), yC.b.OnEnginesDisposedObservable.add((CC => {
        IC && CC !== IC && !IC.GzC && 0 === yC.b.Instances.length && UC()
      })), IC.getCaps().parallelShaderCompile = void 0;
      const cC = new wC.c(IC),
        {
          passPixelShader: gC
        } = await zC.e(411).then((() => zC(66957))),
        GC = new wC.e({
          engine: IC,
          name: gC.name,
          fragmentShader: gC.shader,
          samplerNames: ["textureSampler"]
        });
      return {
        canvas: CC,
        dumpEngine: {
          engine: IC,
          renderer: cC,
          wrapper: GC
        }
      }
    }
    async function MC() {
      return pC || (pC = nC()), await pC
    }
    let NC = (() => {
      var CC;
      let FC, zC = [];
      return CC = class {
        static async EncodeImageAsync(CC, FC, zC, IC, wC, gC) {
          const yC = await MC(),
            kC = yC.dumpEngine;
          kC.engine.setSize(FC, zC, !0);
          const GC = kC.engine.createRawTexture(CC, FC, zC, 5, !1, !wC, 1);
          return kC.renderer.setViewport(), kC.renderer.applyEffectWrapper(kC.wrapper), kC.wrapper.effect._bindTexture("textureSampler", GC), kC.renderer.draw(), GC.dispose(), await new Promise(((CC, FC) => {
            cC.g.ToBlob(yC.canvas, (zC => {
              zC ? CC(zC) : FC(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), IC, gC)
          }))
        }
      }, (() => {
        const wC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        FC = [vC.f], (0, IC.h)(CC, null, FC, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: CC => "EncodeImageAsync" in CC,
            get: CC => CC.EncodeImageAsync
          },
          metadata: wC
        }, null, zC), wC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wC
        }), (0, IC.j)(CC, zC)
      })(), CC
    })();
    const iC = NC.EncodeImageAsync;
    async function tC(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        cC = arguments.length > 5 ? arguments[5] : void 0,
        gC = arguments.length > 6 ? arguments[6] : void 0;
      const yC = await zC.readPixels(0, 0, CC, FC);
      fC(CC, FC, new Uint8Array(yC.buffer), IC, wC, cC, !0, void 0, gC)
    }
    async function JC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        wC = arguments.length > 4 ? arguments[4] : void 0,
        yC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        vC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        pC = arguments.length > 7 ? arguments[7] : void 0;
      if (zC instanceof Float32Array) {
        const CC = new Uint8Array(zC.length);
        let FC = zC.length;
        for (; FC--;) {
          const IC = zC[FC];
          CC[FC] = Math.round(255 * (0, gC.b)(IC))
        }
        zC = CC
      }
      const nC = await NC.EncodeImageAsync(zC, CC, FC, IC, yC, pC);
      void 0 !== wC && cC.g.DownloadBlob(nC, wC), nC.type !== IC && kC.c.Warn(`DumpData: The requested mimeType '${IC}' is not supported. The result has mimeType '${nC.type}' instead.`);
      const MC = await nC.arrayBuffer();
      return vC ? MC : `data:${IC};base64,${(0,GC.h)(MC)}`
    }

    function fC(CC, FC, zC, IC) {
      let wC = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== wC || IC || (wC = ""), JC(CC, FC, zC, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", wC, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((CC => {
        IC && IC(CC)
      }))
    }

    function UC() {
      pC && (pC?.then((CC => {
        CC.canvas instanceof HTMLCanvasElement && CC.canvas.remove(), CC.dumpEngine && (CC.dumpEngine.engine.dispose(), CC.dumpEngine.renderer.dispose(), CC.dumpEngine.wrapper.dispose())
      })), pC = null)
    }
    const SC = {
      DumpData: fC,
      DumpDataAsync: JC,
      DumpFramebuffer: tC,
      Dispose: UC
    };
    let PC = !1;

    function WC() {
      if (PC) return;
      PC = !0;
      cC.g.DumpData = fC, cC.g.DumpDataAsync = JC, cC.g.DumpFramebuffer = tC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);