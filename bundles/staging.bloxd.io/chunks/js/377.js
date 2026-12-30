export const id = 377;
export const ids = [377];
export const modules = {
  55946: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _ENVTextureLoader: () => dD
    });
    var cD = aD(44205),
      mD = aD(44245),
      kD = aD(44259),
      TD = aD(44237),
      vD = aD(44072),
      nD = aD(44275),
      sD = (aD(44351), aD(44281)),
      ID = aD(44370),
      uD = aD(44077),
      yD = aD(44097),
      SD = aD(44284),
      CD = aD(44295),
      FD = aD(44271),
      jD = aD(44162),
      VD = aD(55953);
    let eD = (() => {
        var DD;
        let ED, kD, TD, vD, nD, yD, jD, eD, bD, wD, MD, AD, PD, ND, GD, tD, KD = [],
          HD = [],
          QD = [],
          rD = [],
          qD = [],
          BD = [],
          JD = [],
          RD = [],
          XD = [],
          oD = [],
          LD = [],
          xD = [],
          iD = [],
          zD = [],
          fD = [],
          lD = [],
          hD = [],
          YD = [],
          UD = [],
          pD = [],
          gD = [],
          ZD = [],
          OD = [],
          dD = [],
          DE = [],
          EE = [],
          aE = [],
          cE = [],
          mE = [];
        return DD = class {
          static get ForceGLSL() {
            return VD.f.ForceGLSL
          }
          static set ForceGLSL(DD) {
            VD.f.ForceGLSL = DD
          }
          static RegisterShaderCodeProcessing(DD, ED) {
            VD.f.RegisterShaderCodeProcessing(DD, ED)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(DD) {
            this._effectWrapper.name = DD
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(DD) {
            this._effectWrapper.alphaMode = DD
          }
          get samples() {
            return this._samples
          }
          set samples(DD) {
            this._samples = Math.min(DD, this._engine.getCaps().maxMSAASamples), this._textures.forEach((DD => {
              DD.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(DD) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), DD && (this._onActivateObserver = this.onActivateObservable.add(DD))
          }
          set onSizeChanged(DD) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(DD)
          }
          set onApply(DD) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(DD)
          }
          set onBeforeRender(DD) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(DD)
          }
          set onAfterRender(DD) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(DD)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(DD) {
            this._forcedOutputTexture = DD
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
          constructor(ED, aD, cD, kD, TD, vD) {
            let nD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              yD = arguments.length > 7 ? arguments[7] : void 0,
              SD = arguments.length > 8 ? arguments[8] : void 0,
              CD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              FD = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              jD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              eD = arguments.length > 12 ? arguments[12] : void 0,
              bD = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              wD = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              MD = arguments.length > 15 ? arguments[15] : void 0,
              AD = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, sD.j)(this, KD), null), this.uniqueId = (0, sD.j)(this, HD, void 0), this.width = ((0, sD.j)(this, QD), (0, sD.j)(this, rD, -1)), this.height = ((0, sD.j)(this, qD), (0, sD.j)(this, BD, -1)), this.nodeMaterialSource = ((0, sD.j)(this, JD), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, sD.j)(this, RD, void 0), this.clearColor = ((0, sD.j)(this, XD), (0, sD.j)(this, oD, void 0)), this.autoClear = ((0, sD.j)(this, LD), (0, sD.j)(this, xD, !0)), this.forceAutoClearInAlphaMode = ((0, sD.j)(this, iD), (0, sD.j)(this, zD, !1)), this.alphaConstants = ((0, sD.j)(this, fD), (0, sD.j)(this, lD, void 0)), this.animations = ((0, sD.j)(this, hD), []), this.enablePixelPerfectMode = (0, sD.j)(this, YD, !1), this.forceFullscreenViewport = ((0, sD.j)(this, UD), (0, sD.j)(this, pD, !0)), this.inspectableCustomProperties = (0, sD.j)(this, gD), this.scaleMode = (0, sD.j)(this, ZD, 1), this.alwaysForcePOT = ((0, sD.j)(this, OD), (0, sD.j)(this, dD, !1)), this._samples = ((0, sD.j)(this, DE), (0, sD.j)(this, EE, 1)), this.adaptScaleToCurrentViewport = ((0, sD.j)(this, aE), (0, sD.j)(this, cE, !1)), this.doNotSerialize = ((0, sD.j)(this, mE), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new ID.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new mD.o(1, 1), this._texelSize = mD.o.Zero(), this.onActivateObservable = new uD.b, this.onSizeChangedObservable = new uD.b, this.onApplyObservable = new uD.b, this.onBeforeRenderObservable = new uD.b, this.onAfterRenderObservable = new uD.b, this.OED = new uD.b, WD();
            let PD, ND = 1,
              GD = null;
            if (cD && !Array.isArray(cD)) {
              const DD = cD;
              cD = DD.uniforms ?? null, kD = DD.samplers ?? null, ND = DD.size ?? 1, vD = DD.camera ?? null, nD = DD.samplingMode ?? 1, yD = DD.engine, SD = DD.reusable, CD = Array.isArray(DD.defines) ? DD.defines.join("\n") : DD.defines ?? null, FD = DD.textureType ?? 0, jD = DD.vertexUrl ?? "postprocess", eD = DD.indexParameters, bD = DD.blockCompilation ?? !1, wD = DD.textureFormat ?? 5, MD = DD.shaderLanguage ?? 0, GD = DD.uniformBuffers ?? null, AD = DD.extraInitializations, PD = DD.effectWrapper
            } else TD && (ND = "number" === typeof TD ? TD : {
              width: TD.width,
              height: TD.height
            });
            if (this._useExistingThinPostProcess = !!PD, this._effectWrapper = PD ?? new VD.f({
                name: ED,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: aD,
                engine: yD || vD?.ZED().bV(),
                uniforms: cD,
                samplers: kD,
                uniformBuffers: GD,
                defines: CD,
                vertexUrl: jD,
                indexParameters: eD,
                blockCompilation: !0,
                shaderLanguage: MD,
                extraInitializations: void 0
              }), this.name = ED, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != vD ? (this._camera = vD, this._scene = vD.ZED(), vD.attachPostProcess(this), this._engine = this._scene.bV(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : yD && (this._engine = yD, this._engine.postProcesses.push(this)), this._options = ND, this.renderTargetSamplingMode = nD || 1, this._reusable = SD || !1, this._textureType = FD, this._textureFormat = wD, this._shaderLanguage = MD || 0, this._samplers = kD || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = aD, this._vertexUrl = jD, this._parameters = cD || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = GD || [], this._indexParameters = eD, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ED = [];
              this._gatherImports(this._engine.isWebGPU && !DD.ForceGLSL, ED), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(bD, CD, AD, ED)
            }
          }
          _gatherImports() {
            let DD = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? DD.push(Promise.all([aD.e(400).then((() => aD(67196)))])) : DD.push(Promise.all([aD.e(401).then((() => aD(67203)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          bV() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(DD) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = DD, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new ID.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              cD = arguments.length > 3 ? arguments[3] : void 0,
              mD = arguments.length > 4 ? arguments[4] : void 0,
              kD = arguments.length > 5 ? arguments[5] : void 0,
              TD = arguments.length > 6 ? arguments[6] : void 0,
              vD = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(DD, ED, aD, cD, mD, kD, TD, vD), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let mD = 0; mD < this._textureCache.length; mD++)
              if (this._textureCache[mD].texture.width === DD.width && this._textureCache[mD].texture.height === DD.height && this._textureCache[mD].postProcessChannel === aD && this._textureCache[mD].texture._generateDepthBuffer === ED.generateDepthBuffer && this._textureCache[mD].texture.samples === ED.samples) return this._textureCache[mD].texture;
            const cD = this._engine.createRenderTargetTexture(DD, ED);
            return this._textureCache.push({
              texture: cD,
              postProcessChannel: aD,
              lastUsedRenderId: -1
            }), cD
          }
          _flushTextureCache() {
            const DD = this._renderId;
            for (let ED = this._textureCache.length - 1; ED >= 0; ED--)
              if (DD - this._textureCache[ED].lastUsedRenderId > 100) {
                let DD = !1;
                for (let aD = 0; aD < this._textures.length; aD++)
                  if (this._textures.data[aD] === this._textureCache[ED].texture) {
                    DD = !0;
                    break
                  } DD || (this._textureCache[ED].texture.dispose(), this._textureCache.splice(ED, 1))
              }
          }
          resize(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = DD, this.height = ED;
            let kD = null;
            if (aD)
              for (let nD = 0; nD < aD._postProcesses.length; nD++)
                if (null !== aD._postProcesses[nD]) {
                  kD = aD._postProcesses[nD];
                  break
                } const TD = {
                width: this.width,
                height: this.height
              },
              vD = {
                generateMipMaps: cD,
                generateDepthBuffer: mD || kD === this,
                generateStencilBuffer: (mD || kD === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(TD, vD, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(TD, vD, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let DD;
            if (this._shareOutputWithPostProcess) DD = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) DD = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ED;
              DD = this.inputTexture;
              for (let aD = 0; aD < this._textureCache.length; aD++)
                if (this._textureCache[aD].texture === DD) {
                  ED = this._textureCache[aD];
                  break
                } ED && (ED.lastUsedRenderId = this._renderId)
            }
            return DD
          }
          activate(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              aD = arguments.length > 2 ? arguments[2] : void 0;
            const mD = null === DD || void 0 !== DD.cameraRigMode ? DD || this._camera : null,
              kD = mD?.ZED() ?? DD,
              TD = kD.bV(),
              vD = TD.getCaps().maxTextureSize,
              nD = (ED ? ED.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              sD = (ED ? ED.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let ID = this._options.width || nD,
              uD = this._options.height || sD;
            const yD = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let SD = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const DD = TD.currentViewport;
                DD && (ID *= DD.width, uD *= DD.height)
              }(yD || this.alwaysForcePOT) && (this._options.width || (ID = TD.needPOTTextures ? (0, cD.g)(ID, vD, this.scaleMode) : ID), this._options.height || (uD = TD.needPOTTextures ? (0, cD.g)(uD, vD, this.scaleMode) : uD)), this.width === ID && this.height === uD && (SD = this._getTarget()) || this.resize(ID, uD, mD, yD, aD), this._textures.forEach((DD => {
                DD.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(DD, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return SD || (SD = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(nD / ID, sD / uD), this._engine.bindFramebuffer(SD, 0, nD, sD, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(SD, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(mD), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : kD.clearColor, kD._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), SD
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
            let DD;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.bV().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), DD = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", DD?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let DD = this._textureCache.length - 1; DD >= 0; DD--) this._textureCache[DD].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(DD) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = DD.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(DD) {
            let ED;
            if (DD = DD || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ED = this._parentContainer.postProcesses.indexOf(this), ED > -1 && this._parentContainer.postProcesses.splice(ED, 1), this._parentContainer = null), ED = this._engine.postProcesses.indexOf(this), -1 !== ED && this._engine.postProcesses.splice(ED, 1), this.OED.notifyObservers(), DD) {
              if (DD.detachPostProcess(this), ED = DD._postProcesses.indexOf(this), 0 === ED && DD._postProcesses.length > 0) {
                const DD = this._camera._getFirstPostProcess();
                DD && DD.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const DD = CD.c.Serialize(this),
              ED = this.getCamera() || this._scene && this._scene.activeCamera;
            return DD.customType = "BABYLON." + this.getClassName(), DD.cameraId = ED ? ED.id : null, DD.reusable = this._reusable, DD.textureType = this._textureType, DD.fragmentUrl = this._fragmentUrl, DD.parameters = this._parameters, DD.samplers = this._samplers, DD.uniformBuffers = this._uniformBuffers, DD.options = this._options, DD.defines = this._postProcessDefines, DD.textureFormat = this._textureFormat, DD.vertexUrl = this._vertexUrl, DD.indexParameters = this._indexParameters, DD
          }
          clone() {
            const ED = this.serialize();
            ED._engine = this._engine, ED.cameraId = null;
            const aD = DD.Parse(ED, this._scene, "");
            return aD ? (aD.onActivateObservable = this.onActivateObservable.clone(), aD.onSizeChangedObservable = this.onSizeChangedObservable.clone(), aD.onApplyObservable = this.onApplyObservable.clone(), aD.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), aD.onAfterRenderObservable = this.onAfterRenderObservable.clone(), aD._prePassEffectConfiguration = this._prePassEffectConfiguration, aD) : null
          }
          static Parse(DD, ED, aD) {
            const cD = (0, FD.e)(DD.customType);
            if (!cD || !cD._Parse) return null;
            const mD = ED ? ED.getCameraById(DD.cameraId) : null;
            return cD._Parse(DD, mD, ED, aD)
          }
          static _Parse(ED, aD, cD, mD) {
            return CD.c.Parse((() => new DD(ED.name, ED.fragmentUrl, ED.parameters, ED.samplers, ED.options, aD, ED.renderTargetSamplingMode, ED._engine, ED.reusable, ED.defines, ED.textureType, ED.vertexUrl, ED.indexParameters, !1, ED.textureFormat)), ED, cD, mD)
          }
        }, (() => {
          const aD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ED = [(0, SD.u)()], kD = [(0, SD.u)()], TD = [(0, SD.u)()], vD = [(0, SD.u)()], nD = [(0, SD.u)()], yD = [(0, SD.k)()], jD = [(0, SD.u)()], eD = [(0, SD.u)()], bD = [(0, SD.u)()], wD = [(0, SD.u)()], MD = [(0, SD.u)()], AD = [(0, SD.u)()], PD = [(0, SD.u)()], ND = [(0, SD.u)()], GD = [(0, SD.u)("samples")], tD = [(0, SD.u)()], (0, sD.g)(DD, null, kD, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: DD => "name" in DD,
              get: DD => DD.name
            },
            metadata: aD
          }, null, KD), (0, sD.g)(DD, null, bD, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "alphaMode" in DD,
              get: DD => DD.alphaMode
            },
            metadata: aD
          }, null, KD), (0, sD.g)(null, null, ED, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: DD => "uniqueId" in DD,
              get: DD => DD.uniqueId,
              set: (DD, ED) => {
                DD.uniqueId = ED
              }
            },
            metadata: aD
          }, HD, QD), (0, sD.g)(null, null, TD, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: DD => "width" in DD,
              get: DD => DD.width,
              set: (DD, ED) => {
                DD.width = ED
              }
            },
            metadata: aD
          }, rD, qD), (0, sD.g)(null, null, vD, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: DD => "height" in DD,
              get: DD => DD.height,
              set: (DD, ED) => {
                DD.height = ED
              }
            },
            metadata: aD
          }, BD, JD), (0, sD.g)(null, null, nD, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "renderTargetSamplingMode" in DD,
              get: DD => DD.renderTargetSamplingMode,
              set: (DD, ED) => {
                DD.renderTargetSamplingMode = ED
              }
            },
            metadata: aD
          }, RD, XD), (0, sD.g)(null, null, yD, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: DD => "clearColor" in DD,
              get: DD => DD.clearColor,
              set: (DD, ED) => {
                DD.clearColor = ED
              }
            },
            metadata: aD
          }, oD, LD), (0, sD.g)(null, null, jD, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: DD => "autoClear" in DD,
              get: DD => DD.autoClear,
              set: (DD, ED) => {
                DD.autoClear = ED
              }
            },
            metadata: aD
          }, xD, iD), (0, sD.g)(null, null, eD, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "forceAutoClearInAlphaMode" in DD,
              get: DD => DD.forceAutoClearInAlphaMode,
              set: (DD, ED) => {
                DD.forceAutoClearInAlphaMode = ED
              }
            },
            metadata: aD
          }, zD, fD), (0, sD.g)(null, null, wD, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: DD => "alphaConstants" in DD,
              get: DD => DD.alphaConstants,
              set: (DD, ED) => {
                DD.alphaConstants = ED
              }
            },
            metadata: aD
          }, lD, hD), (0, sD.g)(null, null, MD, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "enablePixelPerfectMode" in DD,
              get: DD => DD.enablePixelPerfectMode,
              set: (DD, ED) => {
                DD.enablePixelPerfectMode = ED
              }
            },
            metadata: aD
          }, YD, UD), (0, sD.g)(null, null, AD, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: DD => "forceFullscreenViewport" in DD,
              get: DD => DD.forceFullscreenViewport,
              set: (DD, ED) => {
                DD.forceFullscreenViewport = ED
              }
            },
            metadata: aD
          }, pD, gD), (0, sD.g)(null, null, PD, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: DD => "scaleMode" in DD,
              get: DD => DD.scaleMode,
              set: (DD, ED) => {
                DD.scaleMode = ED
              }
            },
            metadata: aD
          }, ZD, OD), (0, sD.g)(null, null, ND, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: DD => "alwaysForcePOT" in DD,
              get: DD => DD.alwaysForcePOT,
              set: (DD, ED) => {
                DD.alwaysForcePOT = ED
              }
            },
            metadata: aD
          }, dD, DE), (0, sD.g)(null, null, GD, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: DD => "_samples" in DD,
              get: DD => DD._samples,
              set: (DD, ED) => {
                DD._samples = ED
              }
            },
            metadata: aD
          }, EE, aE), (0, sD.g)(null, null, tD, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: DD => "adaptScaleToCurrentViewport" in DD,
              get: DD => DD.adaptScaleToCurrentViewport,
              set: (DD, ED) => {
                DD.adaptScaleToCurrentViewport = ED
              }
            },
            metadata: aD
          }, cE, mE), aD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aD
          })
        })(), DD
      })(),
      bD = !1;

    function WD() {
      bD || (bD = !0, jD.b.prototype.setTextureFromPostProcess = function(DD, ED, aD) {
        let cD = null;
        ED && (ED._forcedOutputTexture ? cD = ED._forcedOutputTexture : ED._textures.data[ED._currentRenderTextureInd] && (cD = ED._textures.data[ED._currentRenderTextureInd])), this._bindTexture(DD, cD?.texture ?? null, aD)
      }, jD.b.prototype.setTextureFromPostProcessOutput = function(DD, ED, aD) {
        this._bindTexture(DD, ED?._outputTexture?.texture ?? null, aD)
      }, yD.c.prototype.setTextureFromPostProcess = function(DD, ED) {
        this._engine.setTextureFromPostProcess(this._samplers[DD], ED, DD)
      }, yD.c.prototype.setTextureFromPostProcessOutput = function(DD, ED) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[DD], ED, DD)
      }, (0, FD.i)("BABYLON.PostProcess", eD))
    }
    var wD = aD(44106),
      MD = aD(55942),
      AD = aD(44395),
      PD = aD(44380),
      ND = aD(44410),
      GD = aD(44257),
      tD = aD(44153),
      KD = aD(44454);
    class HD {
      get renderList() {
        return this._renderList
      }
      set renderList(DD) {
        this._renderList !== DD && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), DD && (this._unObserveRenderList = (0, GD.l)(DD, this._renderListHasChanged)), this._renderList = DD)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(DD) {
        DD !== this._disableImageProcessing && (this._disableImageProcessing = DD, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(DD) {
        this._disableDepthPrePass = DD, this._renderingManager.disableDepthPrePass = DD
      }
      get name() {
        return this._name
      }
      set name(DD) {
        if (this._name !== DD) {
          if (this._name = DD, this._sceneUBOs)
            for (let DD = 0; DD < this._sceneUBOs.length; ++DD) this._sceneUBOs[DD].name = `Scene ubo #${DD} for ${this.name}`;
          if (this._scene)
            for (let DD = 0; DD < this._renderPassIds.length; ++DD) {
              const ED = this._renderPassIds[DD];
              this._engine._renderPassNames[ED] = `${this._name}#${DD}`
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
      setMaterialForRendering(DD, ED) {
        let aD;
        aD = Array.isArray(DD) ? DD : [DD];
        for (let cD = 0; cD < aD.length; ++cD)
          for (let DD = 0; DD < this.options.numPasses; ++DD) {
            let mD = aD[cD];
            aD[cD].isAnInstance && (mD = aD[cD].sourceMesh), mD.setMaterialForRenderPass(this._renderPassIds[DD], void 0 !== ED ? Array.isArray(ED) ? ED[DD] : ED : void 0)
          }
      }
      _freezeActiveMeshes(DD) {
        this._freezeActiveMeshesCancel = (0, tD.d)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, DD)
            for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((DD, ED) => {
          this._freezeActiveMeshesCancel = null, ED ? (wD.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), DD && wD.b.Error(DD)) : (wD.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), DD && (wD.b.Error(DD), DD.stack && wD.b.Error(DD.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._unFreeze();
        this._isFrozen = !1
      }
      constructor(DD, ED, aD) {
        this._unObserveRenderList = null, this._renderListHasChanged = (DD, ED) => {
          const aD = this._renderList ? this._renderList.length : 0;
          if (0 === ED && aD > 0 || 0 === aD)
            for (const cD of this._scene.meshes) cD._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new uD.b, this.onAfterRenderObservable = new uD.b, this.onBeforeRenderingManagerRenderObservable = new uD.b, this.onAfterRenderingManagerRenderObservable = new uD.b, this.onInitRenderingObservable = new uD.b, this.onFinishRenderingObservable = new uD.b, this.onFastPathRenderObservable = new uD.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new ID.e(256), this._activeBoundingBoxes = new ID.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = DD, this._scene = ED, this._engine = this._scene.bV(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...aD
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ND.b(ED), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const DD of this._scene.lights) DD.getTypeID() === KD.e.LIGHTTYPEID_CLUSTERED_CONTAINER && DD.isSupported && DD._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let DD = 0; DD < this.options.numPasses; ++DD) this._engine.releaseRenderPassId(this._renderPassIds[DD]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let DD = 0; DD < this.options.numPasses; ++DD) this._renderPassIds[DD] = this._engine.createRenderPassId(`${this.name}#${DD}`)
      }
      _createSceneUBO(DD, ED) {
        const aD = this._scene.bV(),
          cD = new PD.e(aD, void 0, ED, DD, void 0, !1);
        return cD.addUniform("viewProjection", 16), ED && cD.addUniform("viewProjectionR", 16), cD.addUniform("view", 16), cD.addUniform("projection", 16), cD.addUniform("vEyePosition", 4), cD.addUniform("inverseProjection", 16), cD
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const DD = this._engine._currentRenderTarget,
          ED = !(!DD || !DD.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const DD = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${DD} for ${this.name}`, ED)), this._sceneUBOIsMultiview.push(ED)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ED && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ED), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ED);
        const aD = this._sceneUBOs[this._currentSceneUBOIndex++];
        return aD.unbindEffect(), aD
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(DD) {
        this._refreshRate = DD, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(DD, ED) {
        this.prepareRenderList(), this.initRender(DD, ED);
        const aD = this._checkReadiness();
        return this.finishRender(), aD
      }
      prepareRenderList() {
        const DD = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ED = 0; ED < this._waitingRenderList.length; ED++) {
              const aD = this._waitingRenderList[ED],
                cD = DD.getMeshById(aD);
              cD && this.renderList.push(cD)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const DD = this._scene.meshes;
          for (let ED = 0; ED < DD.length; ED++) {
            const aD = DD[ED];
            this.renderListPredicate(aD) && this.renderList.push(aD)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(DD, ED) {
        const aD = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), aD && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(aD.getViewMatrix(), aD.getProjectionMatrix(!0)), this._scene._activeCamera = aD, this._engine.setViewport(aD.rigParent ? aD.rigParent.viewport : aD.viewport, DD, ED)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const DD = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (DD.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), DD._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== DD.activeCamera && DD.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), DD.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[DD], this.onBeforeRenderObservable.notifyObservers(DD);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(DD);
        else {
          const ED = this._prepareRenderingManager(DD),
            aD = this._scene.getOutlineRenderer?.(),
            cD = aD?.enabled;
          aD && (aD.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(DD), this._renderingManager.render(this.customRenderFunction, ED, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(DD), aD && (aD.enabled = cD)
        }
        ED || this.onAfterRenderObservable.notifyObservers(DD), this._engine.currentRenderPassId = aD
      }
      _checkReadiness() {
        const DD = this._scene,
          ED = this._engine.currentRenderPassId;
        let aD = !0;
        DD.getViewMatrix() || DD.updateTransformMatrix();
        const cD = this.options.numPasses;
        for (let mD = 0; mD < cD && aD; mD++) {
          const ED = this.renderList ? this.renderList : DD.frameGraph ? DD.meshes : DD.getActiveMeshes().data,
            kD = this.renderList || DD.frameGraph ? ED.length : DD.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[mD], this.onBeforeRenderObservable.notifyObservers(mD);
          let TD = null,
            vD = kD;
          this.getCustomRenderList && (TD = this.getCustomRenderList(mD, ED, kD), TD && (vD = TD.length)), TD || (TD = ED), this.options.doNotChangeAspectRatio || DD.updateTransformMatrix(!0);
          for (let DD = 0; DD < vD && aD; ++DD) {
            const ED = TD[DD];
            if (!ED.isEnabled() || ED.isBlocked || !ED.isVisible || !ED.dED) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ED, this.refreshRate, !0)) {
                aD = !1;
                continue
              }
            } else if (!ED.isReady(!0)) {
              aD = !1;
              continue
            }
            let cD = ED._edgesRenderer,
              mD = ED.hasThinInstances;
            if (ED.isAnInstance) {
              const DD = ED.sourceMesh;
              DD.edgesShareWithInstances && DD._edgesRenderer?.isEnabled && (cD = DD._edgesRenderer, mD = !0)
            } else ED.hasInstances && ED.edgesShareWithInstances && (mD = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && cD?.isEnabled && (cD.isReady(mD) || (aD = !1))
          }
          if (this.renderParticles && DD.particlesEnabled) {
            const ED = this.particleSystemList || DD.particleSystems;
            for (const DD of ED) DD.isReady() || (aD = !1)
          }
          if (this.renderSprites && DD.spritesEnabled) {
            const ED = this.spriteManagerList || DD.spriteManagers;
            if (ED)
              for (const cD of ED) DD.activeCamera && 0 === (cD.layerMask & DD.activeCamera.layerMask) || cD.isReady && !cD.isReady() && (aD = !1)
          }
          this.onAfterRenderObservable.notifyObservers(mD), cD > 1 && (DD.incrementRenderId(), DD.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ED, aD
      }
      _prepareRenderingManager() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this._scene;
        let cD, mD, kD = null;
        const TD = this.renderList ? this.renderList : aD.frameGraph ? aD.meshes : aD.getActiveMeshes().data,
          vD = this.renderList || aD.frameGraph ? TD.length : aD.getActiveMeshes().length;
        if (this.getCustomRenderList && (kD = this.getCustomRenderList(DD, TD, vD)), kD) cD = kD.length, mD = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ED && !this._engine.isWebGPU) return TD;
          this._defaultRenderListPrepared = !0, kD = TD, cD = vD, mD = !this.renderList || this.forceLayerMaskCheck
        }
        const nD = aD.activeCamera,
          sD = this.cameraForLOD ?? nD,
          ID = aD.getBoundingBoxRenderer?.();
        if (aD._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && ID) {
            ID.reset();
            for (let DD = 0; DD < this._activeBoundingBoxes.length; DD++) {
              const ED = this._activeBoundingBoxes.data[DD];
              ID.renderList.push(ED)
            }
          }
          return kD
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), ID && ID.reset(), this.renderMeshes) {
          const DD = aD.getRenderId(),
            ED = aD.getFrameId();
          for (let TD = 0; TD < cD; TD++) {
            const cD = kD[TD];
            if (cD && !cD.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(cD, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!cD.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let kD, TD;
              if (sD) {
                const DD = cD._internalAbstractMeshDataInfo._currentLOD.get(sD);
                DD && DD[1] === ED ? kD = DD[0] : (kD = aD.customLODSelector ? aD.customLODSelector(cD, sD) : cD.getLOD(sD), DD ? (DD[0] = kD, DD[1] = ED) : cD._internalAbstractMeshDataInfo._currentLOD.set(sD, [kD, ED]))
              } else kD = cD;
              if (!kD) continue;
              if (kD !== cD && 0 !== kD.billboardMode && kD.computeWorldMatrix(), kD._preActivateForIntermediateRendering(DD), TD = !(!mD || !nD) && 0 === (cD.layerMask & nD.layerMask), cD.isEnabled() && cD.isVisible && cD.dED && !TD) {
                if (this._activeMeshes.push(cD), kD._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, kD !== cD && kD._activate(DD, !0), this.enableBoundingBoxRendering && ID && ID._preActiveMesh(cD), cD._activate(DD, !0) && cD.dED.length) {
                  cD.isAnInstance ? cD._internalAbstractMeshDataInfo._actAsRegularMesh && (kD = cD) : kD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, kD._internalAbstractMeshDataInfo._isActiveIntermediate = !0, aD._prepareSkeleton(kD);
                  for (let DD = 0; DD < kD.dED.length; DD++) {
                    const ED = kD.dED[DD];
                    this.enableBoundingBoxRendering && ID && ID._evaluateSubMesh(cD, ED), this._renderingManager.dispatch(ED, kD)
                  }
                }
                cD._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && ID && ED)
          for (let uD = 0; uD < ID.renderList.length; uD++) {
            const DD = ID.renderList.data[uD];
            this._activeBoundingBoxes.push(DD)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const DD = this.particleSystemList || aD.particleSystems;
          for (let ED = 0; ED < DD.length; ED++) {
            const aD = DD[ED],
              cD = aD.emitter;
            aD.isStarted() && cD && (!cD.position || cD.isEnabled()) && this._renderingManager.dispatchParticles(aD)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return kD
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(DD, ED, aD, cD)
      }
      setRenderingAutoClearDepthStencil(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(DD, ED, aD, cD), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const DD = new HD(this.name, this._scene, this.options);
        return this.renderList && (DD.renderList = this.renderList.slice(0)), DD
      }
      dispose() {
        const DD = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ED = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let aD = 0; aD < ED; aD++) {
          const ED = DD[aD];
          ED && void 0 !== ED.getMaterialForRenderPass(this.renderPassId) && ED.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const aD of this._sceneUBOs) aD.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === HD.REFRESHRATE_RENDER_ONCE && (this.refreshRate = HD.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    HD.REFRESHRATE_RENDER_ONCE = 0, HD.REFRESHRATE_RENDER_ONEVERYFRAME = 1, HD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var QD = aD(44141);
    class rD extends MD.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(DD) {
        this._objectRenderer.renderListPredicate = DD
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(DD) {
        this._objectRenderer.renderList = DD
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(DD) {
        this._objectRenderer.particleSystemList = DD
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(DD) {
        this._objectRenderer.getCustomRenderList = DD
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(DD) {
        this._objectRenderer.renderParticles = DD
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(DD) {
        this._objectRenderer.renderSprites = DD
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(DD) {
        this._objectRenderer.enableBoundingBoxRendering = DD
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(DD) {
        this._objectRenderer.enableOutlineRendering = DD
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(DD) {
        this._objectRenderer.forceLayerMaskCheck = DD
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(DD) {
        this._objectRenderer.activeCamera = DD
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(DD) {
        this._objectRenderer.cameraForLOD = DD
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(DD) {
        this._objectRenderer.disableImageProcessing = DD
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(DD) {
        this._objectRenderer.customIsReadyFunction = DD
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(DD) {
        this._objectRenderer.customRenderFunction = DD
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(DD) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(DD)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(DD) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(DD)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(DD) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(DD)
      }
      set onClear(DD) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(DD)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(DD) {
        this._objectRenderer._waitingRenderList = DD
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
      setMaterialForRendering(DD, ED) {
        this._objectRenderer.setMaterialForRendering(DD, ED)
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
      set boundingBoxSize(DD) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(DD)) return;
        this._boundingBoxSize = DD;
        const ED = this.ZED();
        ED && ED.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(DD, ED, aD) {
        let cD, kD, TD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          sD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ID = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : MD.e.TRILINEAR_SAMPLINGMODE,
          yD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          SD = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          CD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          FD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          jD = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          VD = arguments.length > 13 ? arguments[13] : void 0,
          eD = arguments.length > 14 ? arguments[14] : void 0,
          bD = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          WD = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          AD = !0,
          PD = !1;
        if ("object" === typeof TD) {
          const DD = TD;
          TD = !!DD.generateMipMaps, vD = DD.doNotChangeAspectRatio ?? !0, nD = DD.type ?? 0, sD = !!DD.isCube, ID = DD.samplingMode ?? MD.e.TRILINEAR_SAMPLINGMODE, yD = DD.generateDepthBuffer ?? !0, SD = !!DD.generateStencilBuffer, CD = !!DD.isMulti, FD = DD.format ?? 5, jD = !!DD.delayAllocation, VD = DD.samples, eD = DD.creationFlags, bD = !!DD.noColorAttachment, WD = !!DD.useSRGBBuffer, cD = DD.colorAttachment, AD = DD.gammaSpace ?? AD, kD = DD.existingObjectRenderer, PD = !!DD.enableClusteredLights
        }
        if (super(null, aD, !TD, void 0, ID, void 0, void 0, void 0, void 0, FD), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new uD.b, this.onAfterUnbindObservable = new uD.b, this.onClearObservable = new uD.b, this.onResizeObservable = new uD.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = mD.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(aD = this.ZED())) return;
        const ND = this.ZED().bV();
        this._gammaSpace = AD, this._coordinatesMode = MD.e.PROJECTION_MODE, this.name = DD, this.isRenderTarget = !0, this._initialSizeParameter = ED, this._dontDisposeObjectRenderer = !!kD, this._processSizeParameter(ED), this._objectRenderer = kD ?? new HD(DD, aD, {
          numPasses: sD ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: vD,
          enableClusteredLights: PD
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const DD = this._scene;
          if (!this._disableEngineStages)
            for (const ED of DD._beforeRenderTargetClearStage) ED.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ND) : this.skipInitialClear || ND.clear(this.clearColor ?? DD.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || DD.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ED of DD._beforeRenderTargetDrawStage) ED.action(this, this._currentFaceIndex, this._currentLayer);
          ND._debugPushGroup && ND._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ND._debugPopGroup && ND._debugPopGroup(), !this._disableEngineStages)
            for (const ED of this._scene._afterRenderTargetDrawStage) ED.action(this, this._currentFaceIndex, this._currentLayer);
          const DD = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ED of this._scene._afterRenderTargetPostProcessStage) ED.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = DD), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ND) : wD.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ND) : this.skipInitialClear || ND.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ND.onResizeObservable.add((() => {})), this._generateMipMaps = !!TD, this._doNotChangeAspectRatio = vD, CD || (this._renderTargetOptions = {
          generateMipMaps: TD,
          type: nD,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: yD,
          generateStencilBuffer: SD,
          samples: VD,
          creationFlags: eD,
          noColorAttachment: bD,
          useSRGBBuffer: WD,
          colorAttachment: cD,
          label: this.name
        }, this.samplingMode === MD.e.NEAREST_SAMPLINGMODE && (this.wrapU = MD.e.CLAMP_ADDRESSMODE, this.wrapV = MD.e.CLAMP_ADDRESSMODE), jD || (sD ? (this._renderTarget = aD.bV().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = MD.e.INVCUBIC_MODE, this._textureMatrix = mD.e.Identity()) : this._renderTarget = aD.bV().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== VD && (this.samples = VD)))
      }
      createDepthStencilTexture() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          kD = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(DD, ED, aD, cD, mD, kD)
      }
      _processSizeParameter(DD) {
        if (DD.ratio) {
          this._sizeRatio = DD.ratio;
          const ED = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ED.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ED.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = DD
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(DD) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(DD))
      }
      addPostProcess(DD) {
        if (!this._postProcessManager) {
          const DD = this.ZED();
          if (!DD) return;
          this._postProcessManager = new AD.d(DD), this._postProcesses = new Array
        }
        this._postProcesses.push(DD), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (DD)
            for (const DD of this._postProcesses) DD.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(DD) {
        if (!this._postProcesses) return;
        const ED = this._postProcesses.indexOf(DD); - 1 !== ED && (this._postProcesses.splice(ED, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(DD) {
        this._objectRenderer.refreshRate = DD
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
        const DD = this._size.layers;
        if (DD) return DD;
        const ED = this._size.depth;
        return ED || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(DD) {
        const ED = Math.max(1, this.getRenderSize() * DD);
        this.resize(ED)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(DD) {
        const ED = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const aD = this.ZED();
        aD && (this._processSizeParameter(DD), this._renderTarget = ED ? aD.bV().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : aD.bV().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(DD, ED)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => aD(55960))).then((DD => this._dumpTools = DD))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const DD = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), DD
      }
      _render() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = this.ZED();
        if (!aD) return;
        void 0 !== this.useCameraPostProcesses && (DD = this.useCameraPostProcesses);
        const cD = aD.bV();
        if (cD._debugPushGroup && cD._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let mD = 0; mD < 6; mD++) this._renderToTarget(mD, DD, ED), aD.incrementRenderId(), aD.resetCachedMaterial();
          else this._renderToTarget(0, DD, ED);
        else
          for (let mD = 0; mD < this.getRenderLayers(); mD++) this._renderToTarget(0, DD, ED, mD), aD.incrementRenderId(), aD.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), cD._debugPopGroup && cD._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(DD, ED) {
        const aD = DD * ED,
          mD = (0, cD.p)(aD + 16384 / (128 + aD));
        return Math.min((0, cD.e)(DD), mD)
      }
      _bindFrameBuffer() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aD = this.ZED();
        if (!aD) return;
        const cD = aD.bV();
        this._renderTarget && cD.bindFramebuffer(this._renderTarget, this.isCube ? DD : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ED)
      }
      _unbindFrameBuffer(DD, ED) {
        this._renderTarget && DD.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ED)
        }))
      }
      _prepareFrame(DD, ED, aD, cD) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ED, aD) : cD && DD.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ED, aD)
      }
      _renderToTarget(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const mD = this.ZED();
        if (!mD) return;
        const kD = mD.bV();
        this._currentFaceIndex = DD, this._currentLayer = cD, this._currentUseCameraPostProcess = ED, this._currentDumpForDebug = aD, this._prepareFrame(mD, DD, cD, ED), this._objectRenderer.render(DD + cD, !0), this._unbindFrameBuffer(kD, DD), this._texture && this.isCube && 5 === DD && kD.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(DD, ED, aD, cD)
      }
      setRenderingAutoClearDepthStencil(DD, ED) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(DD, ED)
      }
      clone() {
        const DD = this.getSize(),
          ED = new rD(this.name, DD, this.ZED(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ED.hasAlpha = this.hasAlpha, ED.level = this.level, ED.coordinatesMode = this.coordinatesMode, this.renderList && (ED.renderList = this.renderList.slice(0)), ED
      }
      serialize() {
        if (!this.name) return null;
        const DD = super.serialize();
        if (DD.renderTargetSize = this.getRenderSize(), DD.renderList = [], this.renderList)
          for (let ED = 0; ED < this.renderList.length; ED++) DD.renderList.push(this.renderList[ED].id);
        return DD
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.ZED().bV().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const DD = this.ZED();
        if (!DD) return;
        let ED = DD.customRenderTargets.indexOf(this);
        ED >= 0 && DD.customRenderTargets.splice(ED, 1);
        for (const aD of DD.cameras) ED = aD.customRenderTargets.indexOf(this), ED >= 0 && aD.customRenderTargets.splice(ED, 1);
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
    rD.REFRESHRATE_RENDER_ONCE = HD.REFRESHRATE_RENDER_ONCE, rD.REFRESHRATE_RENDER_ONEVERYFRAME = HD.REFRESHRATE_RENDER_ONEVERYFRAME, rD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = HD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(rD.prototype, "noPrePassRenderer") || Object.defineProperty(rD.prototype, "noPrePassRenderer", (0, QD.g)("RenderTargetTexture", "noPrePassRenderer"));
    var qD = aD(44084);
    class BD extends VD.f {
      _gatherImports(DD, ED) {
        DD ? (this._webGPUReady = !0, ED.push(Promise.all([aD.e(408).then((() => aD(67258)))]))) : ED.push(Promise.all([aD.e(409).then((() => aD(67266)))])), super._gatherImports(DD, ED)
      }
      constructor(DD) {
        let ED = arguments.length > 2 ? arguments[2] : void 0;
        const aD = {
          name: DD,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qD.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: BD.FragmentUrl,
          ...ED
        };
        aD.engine || (aD.engine = qD.b.LastCreatedEngine), super(aD)
      }
    }
    BD.FragmentUrl = "pass";
    class JD extends VD.f {
      _gatherImports(DD, ED) {
        DD ? (this._webGPUReady = !0, ED.push(Promise.all([aD.e(410).then((() => aD(67270)))]))) : ED.push(Promise.all([aD.e(411).then((() => aD(67279)))])), super._gatherImports(DD, ED)
      }
      constructor(DD) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: DD,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || qD.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: JD.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(DD) {
        if (!(DD < 0 || DD > 5)) switch (this._face = DD, this._face) {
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
    JD.FragmentUrl = "passCube";
    (() => {
      var DD;
      let ED, aD = eD,
        cD = [];
      DD = class extends aD {
        get face() {
          return this._effectWrapper.face
        }
        set face(DD) {
          this._effectWrapper.face = DD
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(DD, ED) {
          let aD = arguments.length > 4 ? arguments[4] : void 0;
          const mD = {
            size: "number" === typeof ED ? ED : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: aD,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ED
          };
          super(DD, BD.FragmentUrl, {
            effectWrapper: "number" !== typeof ED && ED.effectWrapper ? void 0 : new JD(DD, aD, mD),
            ...mD
          }), (0, sD.j)(this, cD)
        }
        static _Parse(ED, aD, cD, mD) {
          return CD.c.Parse((() => new DD(ED.name, ED.options, aD, ED.renderTargetSamplingMode, ED._engine, ED.reusable)), ED, cD, mD)
        }
      }, (() => {
        const mD = "function" === typeof Symbol && Symbol.metadata ? Object.create(aD[Symbol.metadata] ?? null) : void 0;
        ED = [(0, SD.u)()], (0, sD.g)(DD, null, ED, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: DD => "face" in DD,
            get: DD => DD.face
          },
          metadata: mD
        }, null, cD), mD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mD
        })
      })()
    })();
    var RD = aD(44342);
    RD.h, RD.d;
    aD(55960);
    var XD = aD(44333);
    const oD = "image/png",
      LD = [134, 22, 135, 150, 246, 214, 150, 54];

    function xD(DD) {
      const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      let aD = 0;
      for (let TD = 0; TD < LD.length; TD++)
        if (ED.getUint8(aD++) !== LD[TD]) return wD.b.Error("Not a babylon environment map"), null;
      let cD, mD = "";
      for (; cD = ED.getUint8(aD++);) mD += String.fromCharCode(cD);
      let kD = JSON.parse(mD);
      return kD = iD(kD), kD.binaryDataPosition = aD, kD.specular && (kD.specular.lodGenerationScale = kD.specular.lodGenerationScale || .8), kD
    }

    function iD(DD) {
      if (DD.version > 2) throw new Error(`Unsupported babylon environment map version "${DD.version}". Latest supported version is "2".`);
      return 2 === DD.version ? DD : DD = {
        ...DD,
        version: 2,
        imageType: oD
      }
    }

    function zD(DD, ED) {
      const aD = (ED = iD(ED)).specular;
      let cD = Math.log2(ED.width);
      if (cD = Math.round(cD) + 1, aD.mipmaps.length !== 6 * cD) throw new Error(`Unsupported specular mipmaps number "${aD.mipmaps.length}"`);
      const mD = new Array(cD);
      for (let kD = 0; kD < cD; kD++) {
        mD[kD] = new Array(6);
        for (let cD = 0; cD < 6; cD++) {
          const TD = aD.mipmaps[6 * kD + cD];
          mD[kD][cD] = new Uint8Array(DD.buffer, DD.byteOffset + ED.binaryDataPosition + TD.position, TD.length)
        }
      }
      return mD
    }

    function fD(DD, ED) {
      ED = iD(ED);
      const aD = new Array(6),
        cD = ED.irradiance?.irradianceTexture;
      if (cD) {
        if (6 !== cD.faces.length) throw new Error(`Incorrect irradiance texture faces number "${cD.faces.length}"`);
        for (let mD = 0; mD < 6; mD++) {
          const kD = cD.faces[mD];
          aD[mD] = new Uint8Array(DD.buffer, DD.byteOffset + ED.binaryDataPosition + kD.position, kD.length)
        }
      }
      return aD
    }

    function lD(DD, ED, aD) {
      const cD = (aD = iD(aD)).specular;
      if (!cD) return Promise.resolve([]);
      DD._lodGenerationScale = cD.lodGenerationScale;
      const kD = [],
        TD = zD(ED, aD);
      kD.push(YD(DD, TD, aD.imageType));
      const vD = aD.irradiance?.irradianceTexture;
      if (vD) {
        const cD = fD(ED, aD);
        let TD = null;
        aD.irradiance?.irradianceTexture?.dominantDirection && (TD = mD.p.FromArray(aD.irradiance.irradianceTexture.dominantDirection)), kD.push(UD(DD, cD, vD.size, aD.imageType, TD))
      }
      return Promise.all(kD)
    }
    async function hD(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
      return await new Promise(((uD, yD) => {
        if (aD) {
          const aD = ED.createTexture(null, !0, !0, null, 1, null, (DD => {
            yD(DD)
          }), DD);
          cD?.onEffectCreatedObservable.addOnce((vD => {
            vD.executeWhenCompiled((() => {
              cD.externalTextureSamplerBinding = !0, cD.onApply = cD => {
                cD._bindTexture("textureSampler", aD), cD.setFloat2("scale", 1, ED._features.needsInvertingBitmap && DD instanceof ImageBitmap ? -1 : 1)
              }, ED.scenes.length && (ED.scenes[0].postProcessManager.directRender([cD], sD, !0, kD, TD), ED.restoreDefaultFramebuffer(), aD.dispose(), URL.revokeObjectURL(mD), uD())
            }))
          }))
        } else {
          if (ED._uploadImageToTexture(ID, DD, kD, TD), vD) {
            const aD = nD[TD];
            aD && ED._uploadImageToTexture(aD._texture, DD, kD, 0)
          }
          uD()
        }
      }))
    }
    async function YD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oD;
      const cD = DD.bV();
      DD.format = 5, DD.type = 0, DD.generateMipMaps = !0, DD._cachedAnisotropicFilteringLevel = null, cD.updateTextureSamplingMode(3, DD), await pD(DD, ED, !0, aD), DD.isReady = !0
    }
    async function UD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oD,
        mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const kD = DD.bV(),
        TD = new vD.d(kD, 5),
        sD = new nD.d(kD, TD);
      DD._irradianceTexture = sD, sD._dominantDirection = mD, TD.isCube = !0, TD.format = 5, TD.type = 0, TD.generateMipMaps = !0, TD._cachedAnisotropicFilteringLevel = null, TD.generateMipMaps = !0, TD.width = aD, TD.height = aD, kD.updateTextureSamplingMode(3, TD), await pD(TD, [ED], !1, cD), kD.generateMipMapsForCubemap(TD), TD.isReady = !0
    }
    async function pD(DD, ED, mD) {
      let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oD;
      if (!(0, cD.i)(DD.width)) throw new Error("Texture size must be a power of two");
      const sD = (0, kD.c)(DD.width) + 1,
        ID = DD.bV();
      let uD = !1,
        yD = !1,
        SD = null,
        CD = null,
        FD = null;
      const jD = ID.getCaps();
      jD.textureLOD ? ID._features.supportRenderAndCopyToLodForFloatTextures ? jD.textureHalfFloatRender && jD.textureHalfFloatLinearFiltering ? (uD = !0, DD.type = 2) : jD.textureFloatRender && jD.textureFloatLinearFiltering && (uD = !0, DD.type = 1) : uD = !1 : (uD = !1, yD = mD);
      let VD = 0;
      if (uD) ID.isWebGPU ? (VD = 1, await aD.e(393).then((() => aD(67180)))) : await aD.e(387).then((() => aD(67187))), SD = new eD("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ID, !1, void 0, DD.type, void 0, null, !1, void 0, VD), DD._isRGBD = !1, DD.invertY = !1, CD = ID.createRenderTargetCubeTexture(DD.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: DD.type,
        format: 5
      });
      else if (DD._isRGBD = !0, DD.invertY = !0, yD) {
        const ED = 3;
        FD = {};
        const aD = DD._lodGenerationScale,
          cD = DD._lodGenerationOffset;
        for (let mD = 0; mD < ED; mD++) {
          const kD = (sD - 1) * aD + cD,
            TD = cD + (kD - cD) * (1 - mD / (ED - 1)),
            uD = Math.round(Math.min(Math.max(TD, 0), kD)),
            yD = new vD.d(ID, 2);
          yD.isCube = !0, yD.invertY = !0, yD.generateMipMaps = !1, ID.updateTextureSamplingMode(2, yD);
          const SD = new nD.d(null);
          switch (SD._isCube = !0, SD._texture = yD, FD[uD] = SD, mD) {
            case 0:
              DD._lodTextureLow = SD;
              break;
            case 1:
              DD._lodTextureMid = SD;
              break;
            case 2:
              DD._lodTextureHigh = SD
          }
        }
      }
      const bD = [];
      for (let aD = 0; aD < ED.length; aD++)
        for (let cD = 0; cD < 6; cD++) {
          const mD = ED[aD][cD],
            kD = (0, XD.e)(mD),
            vD = new Blob([kD], {
              type: TD
            }),
            nD = URL.createObjectURL(vD);
          let sD;
          if (ID._features.forceBitmapOverHTMLImageElement) sD = ID.createImageBitmap(vD, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ED => await hD(ED, ID, uD, SD, nD, cD, aD, yD, FD, CD, DD)));
          else {
            const ED = new Image;
            ED.src = nD, sD = new Promise(((mD, kD) => {
              ED.onload = () => {
                hD(ED, ID, uD, SD, nD, cD, aD, yD, FD, CD, DD).then((() => mD())).catch((DD => {
                  kD(DD)
                }))
              }, ED.onerror = DD => {
                kD(DD)
              }
            }))
          }
          bD.push(sD)
        }
      if (await Promise.all(bD), ED.length < sD) {
        let aD;
        const cD = Math.pow(2, sD - 1 - ED.length),
          mD = cD * cD * 4;
        switch (DD.type) {
          case 0:
            aD = new Uint8Array(mD);
            break;
          case 2:
            aD = new Uint16Array(mD);
            break;
          case 1:
            aD = new Float32Array(mD)
        }
        for (let kD = ED.length; kD < sD; kD++)
          for (let ED = 0; ED < 6; ED++) ID._uploadArrayBufferViewToTexture(CD?.texture || DD, aD, ED, kD)
      }
      if (CD) {
        const ED = DD._irradianceTexture;
        DD._irradianceTexture = null, ID._releaseTexture(DD), CD._swapAndDie(DD), DD._irradianceTexture = ED
      }
      SD && SD.dispose(), yD && (DD._lodTextureHigh && DD._lodTextureHigh._texture && (DD._lodTextureHigh._texture.isReady = !0), DD._lodTextureMid && DD._lodTextureMid._texture && (DD._lodTextureMid._texture.isReady = !0), DD._lodTextureLow && DD._lodTextureLow._texture && (DD._lodTextureLow._texture.isReady = !0))
    }

    function gD(DD, ED) {
      const aD = (ED = iD(ED)).irradiance;
      if (!aD) return;
      const cD = new TD.c;
      mD.p.FromArrayToRef(aD.x, 0, cD.x), mD.p.FromArrayToRef(aD.y, 0, cD.y), mD.p.FromArrayToRef(aD.z, 0, cD.z), mD.p.FromArrayToRef(aD.xx, 0, cD.xx), mD.p.FromArrayToRef(aD.yy, 0, cD.yy), mD.p.FromArrayToRef(aD.zz, 0, cD.zz), mD.p.FromArrayToRef(aD.yz, 0, cD.yz), mD.p.FromArrayToRef(aD.zx, 0, cD.zx), mD.p.FromArrayToRef(aD.xy, 0, cD.xy), DD._sphericalPolynomial = cD
    }
    var ZD = aD(55924);
    let OD = !1;
    class dD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, ED, aD, cD, mD) {
        if (Array.isArray(DD)) return;
        const kD = xD(DD);
        if (kD) {
          ED.width = kD.width, ED.height = kD.width;
          try {
            OD || (OD = !0, nD.d.prototype._sphericalPolynomialTargetSize = 0, nD.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(nD.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ZD.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((DD => {
                    this._texture._sphericalPolynomial = DD, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(DD) {
                this._texture && (this._texture._sphericalPolynomial = DD)
              },
              enumerable: !0,
              configurable: !0
            })), gD(ED, kD), lD(ED, DD, kD).then((() => {
              ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), cD && cD()
            }), (DD => {
              mD?.("Can not upload environment levels", DD)
            }))
          } catch (TD) {
            mD?.("Can not upload environment file", TD)
          }
        } else mD && mD("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55953: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      f: () => ID
    });
    var cD = aD(44391),
      mD = aD(44480),
      kD = aD(44077),
      TD = aD(44097),
      vD = aD(44541);
    const nD = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class sD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD;
        this._fullscreenViewport = new mD.d(0, 0, 1, 1);
        const aD = ED.positions ?? nD.positions,
          kD = ED.indices ?? nD.indices;
        this.engine = DD, this._vertexBuffers = {
          [cD.h.PositionKind]: new cD.h(DD, aD, cD.h.PositionKind, !1, !1, 2)
        }, this._indexBuffer = DD.createIndexBuffer(kD), this._indexBufferLength = kD.length, this._onContextRestoredObserver = DD.onContextRestoredObservable.add((() => {
          this._indexBuffer = DD.createIndexBuffer(kD);
          for (const DD in this._vertexBuffers) {
            this._vertexBuffers[DD]._rebuild()
          }
        }))
      }
      setViewport() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(DD)
      }
      bindBuffers(DD) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, DD)
      }
      applyEffectWrapper(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ED, this.engine.stencilState.stencilTest = aD, this.engine.enableEffect(DD.drawWrapper), this.bindBuffers(DD.effect), DD.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(DD) {
        return void 0 !== DD.renderTarget
      }
      render(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!DD.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const aD = null === ED ? null : this._isRenderTargetTexture(ED) ? ED.renderTarget : ED;
        aD && this.engine.bindFramebuffer(aD), this.applyEffectWrapper(DD), this.draw(), aD && this.engine.unBindFramebuffer(aD), this.restoreStates()
      }
      dispose() {
        const DD = this._vertexBuffers[cD.h.PositionKind];
        DD && (DD.dispose(), delete this._vertexBuffers[cD.h.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class ID {
      static RegisterShaderCodeProcessing(DD, ED) {
        ED ? ID._CustomShaderCodeProcessing[DD ?? ""] = ED : delete ID._CustomShaderCodeProcessing[DD ?? ""]
      }
      static _GetShaderCodeProcessing(DD) {
        return ID._CustomShaderCodeProcessing[DD] ?? ID._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(DD) {
        this.options.name = DD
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
      set effect(DD) {
        this._drawWrapper.effect = DD
      }
      constructor(DD) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new kD.b(void 0, !0), this.onApplyObservable = new kD.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...DD,
          name: DD.name || "effectWrapper",
          engine: DD.engine,
          uniforms: DD.uniforms || DD.uniformNames || [],
          uniformNames: void 0,
          samplers: DD.samplers || DD.samplerNames || [],
          samplerNames: void 0,
          attributeNames: DD.attributeNames || ["position"],
          uniformBuffers: DD.uniformBuffers || [],
          defines: DD.defines || "",
          useShaderStore: DD.useShaderStore || !1,
          vertexUrl: DD.vertexUrl || DD.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: DD.fragmentShader || "pass",
          indexParameters: DD.indexParameters,
          blockCompilation: DD.blockCompilation || !1,
          shaderLanguage: DD.shaderLanguage || 0,
          onCompiled: DD.onCompiled || void 0,
          extraInitializations: DD.extraInitializations || void 0,
          extraInitializationsAsync: DD.extraInitializationsAsync || void 0,
          useAsPostProcess: DD.useAsPostProcess ?? !1,
          allowEmptySourceTexture: DD.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), DD.vertexUrl || DD.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new vD.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ED = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ED, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cD = arguments.length > 2 ? arguments[2] : void 0,
          mD = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, mD && this._importPromises.push(...mD);
        const kD = this.options.engine.isWebGPU && !ID.ForceGLSL;
        this._gatherImports(kD, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(kD && this._webGPUReady ? aD.e(400).then((() => aD(67196))) : aD.e(401).then((() => aD(67203)))), void 0 !== cD && cD(kD, this._importPromises), kD && this._webGPUReady && (this.options.shaderLanguage = 1), DD || this.updateEffect(ED)
      }
      updateEffect() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          cD = arguments.length > 3 ? arguments[3] : void 0,
          mD = arguments.length > 4 ? arguments[4] : void 0,
          kD = arguments.length > 5 ? arguments[5] : void 0,
          vD = arguments.length > 6 ? arguments[6] : void 0,
          nD = arguments.length > 7 ? arguments[7] : void 0;
        const sD = ID._GetShaderCodeProcessing(this.name);
        if (sD?.defineCustomBindings) {
          const cD = ED?.slice() ?? [];
          cD.push(...this.options.uniforms);
          const mD = aD?.slice() ?? [];
          mD.push(...this.options.samplers), DD = sD.defineCustomBindings(this.name, DD, cD, mD), ED = cD, aD = mD
        }
        this.options.defines = DD || "";
        const uD = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let yD;
        yD = this.options.extraInitializationsAsync ? async () => {
          await (uD?.()), await this.options.extraInitializationsAsync()
        }: uD, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: vD ?? this._shaderPath.vertex,
          fragment: nD ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ED || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: aD || this.options.samplers,
          defines: null !== DD ? DD : "",
          fallbacks: null,
          onCompiled: mD ?? this.options.onCompiled,
          onError: kD ?? null,
          indexParameters: cD || this.options.indexParameters,
          processCodeAfterIncludes: sD?.processCodeAfterIncludes ? (DD, ED) => sD.processCodeAfterIncludes(this.name, DD, ED) : null,
          processFinalCode: sD?.processFinalCode ? (DD, ED) => sD.processFinalCode(this.name, DD, ED) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: yD
        }, this.options.engine) : this._drawWrapper.effect = new TD.c(this._shaderPath, this.options.attributeNames, ED || this.options.uniforms, aD || this.options.samplerNames, this.options.engine, DD, void 0, mD || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, yD), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !DD && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), ID._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.bV().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    ID.ForceGLSL = !1, ID._CustomShaderCodeProcessing = {}
  },
  55924: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(44245),
      mD = aD(44259),
      kD = aD(44237),
      TD = aD(44254),
      vD = aD(44308);
    class nD {
      constructor(DD, ED, aD, cD) {
        this.name = DD, this.worldAxisForNormal = ED, this.worldAxisForFileX = aD, this.worldAxisForFileY = cD
      }
    }
    class sD {
      static _NearestPow2Floor(DD) {
        return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(DD) {
        if (!DD.isCube) return null;
        DD.ZED()?.bV().flushFramebuffer();
        const ED = DD.getSize().width,
          aD = DD._sphericalPolynomialTargetSize,
          cD = aD > 0 ? this._NearestPow2Floor(aD) : 0,
          mD = !DD.noMipmap && !0 === DD._texture?.generateMipMaps,
          kD = cD > 0 && cD < ED && mD,
          TD = kD ? Math.max(0, Math.round(Math.log2(ED / cD))) : 0,
          vD = kD ? Math.max(1, Math.floor(ED / Math.pow(2, TD))) : ED,
          nD = DD.readPixels(0, TD, void 0, !1),
          sD = DD.readPixels(1, TD, void 0, !1);
        let ID, uD;
        DD.isRenderTarget ? (ID = DD.readPixels(3, TD, void 0, !1), uD = DD.readPixels(2, TD, void 0, !1)) : (ID = DD.readPixels(2, TD, void 0, !1), uD = DD.readPixels(3, TD, void 0, !1));
        const yD = DD.readPixels(4, TD, void 0, !1),
          SD = DD.readPixels(5, TD, void 0, !1),
          CD = DD.gammaSpace,
          FD = cD > 0 && cD < ED && !kD;
        return new Promise((DD => {
          Promise.all([sD, nD, ID, uD, yD, SD]).then((aD => {
            let [mD, kD, TD, nD, sD, ID] = aD, uD = vD;
            if (FD) {
              const DD = 4;
              mD = this._DownsampleFace(mD, ED, cD, DD), kD = this._DownsampleFace(kD, ED, cD, DD), TD = this._DownsampleFace(TD, ED, cD, DD), nD = this._DownsampleFace(nD, ED, cD, DD), sD = this._DownsampleFace(sD, ED, cD, DD), ID = this._DownsampleFace(ID, ED, cD, DD), uD = cD
            }
            const yD = {
              size: uD,
              right: kD,
              left: mD,
              up: TD,
              down: nD,
              front: sD,
              back: ID,
              format: 5,
              type: mD instanceof Float32Array ? 1 : 0,
              gammaSpace: CD
            };
            DD(this.ConvertCubeMapToSphericalPolynomial(yD))
          }))
        }))
      }
      static _AreaElement(DD, ED) {
        return Math.atan2(DD * ED, Math.sqrt(DD * DD + ED * ED + 1))
      }
      static _DownsampleFace(DD, ED, aD, cD) {
        const mD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
          kD = aD * aD * cD,
          TD = new Float32Array(kD),
          vD = ED / aD,
          nD = 1 / (vD * vD);
        for (let ID = 0; ID < aD; ID++) {
          const DD = Math.floor(ID * vD),
            kD = Math.floor((ID + 1) * vD);
          for (let sD = 0; sD < aD; sD++) {
            const uD = Math.floor(sD * vD),
              yD = Math.floor((sD + 1) * vD),
              SD = (ID * aD + sD) * cD;
            for (let aD = 0; aD < cD; aD++) {
              let vD = 0;
              for (let TD = DD; TD < kD; TD++)
                for (let DD = uD; DD < yD; DD++) vD += mD[(TD * ED + DD) * cD + aD];
              TD[SD + aD] = vD * nD
            }
          }
        }
        if (DD instanceof Float32Array) return TD;
        const sD = new(0, DD.constructor)(kD);
        for (let ID = 0; ID < kD; ID++) sD[ID] = TD[ID] + .5 | 0;
        return sD
      }
      static ConvertCubeMapToSphericalPolynomial(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aD = ED > 0 ? this._NearestPow2Floor(ED) : 0;
        if (aD > 0 && DD.size > aD) {
          const ED = 5 === DD.format ? 4 : 3,
            cD = ["right", "left", "up", "down", "front", "back"],
            mD = {};
          for (const kD of cD) mD[kD] = this._DownsampleFace(DD[kD], DD.size, aD, ED);
          DD = {
            ...DD,
            ...mD,
            size: aD
          }
        }
        const cD = new kD.b;
        let nD = 0;
        const sD = 2 / DD.size,
          ID = sD,
          uD = .5 * sD,
          yD = uD - 1;
        for (let kD = 0; kD < 6; kD++) {
          const ED = this._FileFaces[kD],
            aD = DD[ED.name];
          let SD = yD;
          const CD = 5 === DD.format ? 4 : 3;
          for (let kD = 0; kD < DD.size; kD++) {
            let FD = yD;
            for (let ID = 0; ID < DD.size; ID++) {
              const yD = ED.worldAxisForFileX.scale(FD).add(ED.worldAxisForFileY.scale(SD)).add(ED.worldAxisForNormal);
              yD.normalize();
              const jD = this._AreaElement(FD - uD, SD - uD) - this._AreaElement(FD - uD, SD + uD) - this._AreaElement(FD + uD, SD - uD) + this._AreaElement(FD + uD, SD + uD);
              let VD = aD[kD * DD.size * CD + ID * CD + 0],
                eD = aD[kD * DD.size * CD + ID * CD + 1],
                bD = aD[kD * DD.size * CD + ID * CD + 2];
              isNaN(VD) && (VD = 0), isNaN(eD) && (eD = 0), isNaN(bD) && (bD = 0), 0 === DD.type && (VD /= 255, eD /= 255, bD /= 255), DD.gammaSpace && (VD = Math.pow((0, mD.b)(VD), TD.e), eD = Math.pow((0, mD.b)(eD), TD.e), bD = Math.pow((0, mD.b)(bD), TD.e));
              const WD = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const DD = Math.max(VD, eD, bD);
                if (DD > WD) {
                  const ED = WD / DD;
                  VD *= ED, eD *= ED, bD *= ED
                }
              } else VD = (0, mD.b)(VD, 0, WD), eD = (0, mD.b)(eD, 0, WD), bD = (0, mD.b)(bD, 0, WD);
              const wD = new vD.b(VD, eD, bD);
              cD.addLight(yD, wD, jD), nD += jD, FD += sD
            }
            SD += ID
          }
        }
        const SD = 6 * (4 * Math.PI) / 6 / nD;
        return cD.scaleInPlace(SD), cD.convertIncidentRadianceToIrradiance(), cD.convertIrradianceToLambertianRadiance(), kD.c.FromHarmonics(cD)
      }
    }
    sD._FileFaces = [new nD("right", new cD.p(1, 0, 0), new cD.p(0, 0, -1), new cD.p(0, -1, 0)), new nD("left", new cD.p(-1, 0, 0), new cD.p(0, 0, 1), new cD.p(0, -1, 0)), new nD("up", new cD.p(0, 1, 0), new cD.p(1, 0, 0), new cD.p(0, 0, 1)), new nD("down", new cD.p(0, -1, 0), new cD.p(1, 0, 0), new cD.p(0, 0, -1)), new nD("front", new cD.p(0, 0, 1), new cD.p(1, 0, 0), new cD.p(0, -1, 0)), new nD("back", new cD.p(0, 0, -1), new cD.p(-1, 0, 0), new cD.p(0, -1, 0))], sD.MAX_HDRI_VALUE = 4096, sD.PRESERVE_CLAMPED_COLORS = !1
  },
  55960: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Dispose: () => eD,
      DumpData: () => VD,
      DumpDataAsync: () => jD,
      DumpFramebuffer: () => FD,
      DumpTools: () => bD,
      EncodeImageAsync: () => CD,
      RegisterDumpTools: () => wD
    });
    var cD = aD(44281),
      mD = aD(55953),
      kD = aD(44355),
      TD = aD(44259),
      vD = aD(44084),
      nD = aD(44106),
      sD = aD(44330),
      ID = aD(44284);
    let uD = null;
    async function yD() {
      return uD || (uD = async function() {
        const DD = vD.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        DD instanceof OffscreenCanvas && nD.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ED
        } = await Promise.resolve().then((() => aD(44092)));
        if (!ED.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const cD = new ED(DD, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        vD.b.Instances.pop(), vD.b.OnEnginesDisposedObservable.add((DD => {
          cD && DD !== cD && !cD.DaD && 0 === vD.b.Instances.length && eD()
        })), cD.getCaps().parallelShaderCompile = void 0;
        const kD = new mD.e(cD),
          {
            passPixelShader: TD
          } = await aD.e(409).then((() => aD(67266))),
          sD = new mD.f({
            engine: cD,
            name: TD.name,
            fragmentShader: TD.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: DD,
          dumpEngine: {
            engine: cD,
            renderer: kD,
            wrapper: sD
          }
        }
      }()), await uD
    }
    let SD = (() => {
      var DD;
      let ED, aD = [];
      return DD = class {
        static async EncodeImageAsync(DD, ED, aD, cD, mD, TD) {
          const vD = await yD(),
            nD = vD.dumpEngine;
          nD.engine.setSize(ED, aD, !0);
          const sD = nD.engine.createRawTexture(DD, ED, aD, 5, !1, !mD, 1);
          return nD.renderer.setViewport(), nD.renderer.applyEffectWrapper(nD.wrapper), nD.wrapper.effect._bindTexture("textureSampler", sD), nD.renderer.draw(), sD.dispose(), await new Promise(((DD, ED) => {
            kD.e.ToBlob(vD.canvas, (aD => {
              aD ? DD(aD) : ED(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), cD, TD)
          }))
        }
      }, (() => {
        const mD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ED = [ID.g], (0, cD.g)(DD, null, ED, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: DD => "EncodeImageAsync" in DD,
            get: DD => DD.EncodeImageAsync
          },
          metadata: mD
        }, null, aD), mD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mD
        }), (0, cD.j)(DD, aD)
      })(), DD
    })();
    const CD = SD.EncodeImageAsync;
    async function FD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        kD = arguments.length > 5 ? arguments[5] : void 0,
        TD = arguments.length > 6 ? arguments[6] : void 0;
      const vD = await aD.readPixels(0, 0, DD, ED);
      VD(DD, ED, new Uint8Array(vD.buffer), cD, mD, kD, !0, void 0, TD)
    }
    async function jD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        mD = arguments.length > 4 ? arguments[4] : void 0,
        vD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ID = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        uD = arguments.length > 7 ? arguments[7] : void 0;
      if (aD instanceof Float32Array) {
        const DD = new Uint8Array(aD.length);
        let ED = aD.length;
        for (; ED--;) {
          const cD = aD[ED];
          DD[ED] = Math.round(255 * (0, TD.b)(cD))
        }
        aD = DD
      }
      const yD = await SD.EncodeImageAsync(aD, DD, ED, cD, vD, uD);
      void 0 !== mD && kD.e.DownloadBlob(yD, mD), yD.type !== cD && nD.b.Warn(`DumpData: The requested mimeType '${cD}' is not supported. The result has mimeType '${yD.type}' instead.`);
      const CD = await yD.arrayBuffer();
      return ID ? CD : `data:${cD};base64,${(0,sD.k)(CD)}`
    }

    function VD(DD, ED, aD, cD) {
      let mD = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== mD || cD || (mD = ""), jD(DD, ED, aD, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", mD, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((DD => {
        cD && cD(DD)
      }))
    }

    function eD() {
      uD && (uD?.then((DD => {
        DD.canvas instanceof HTMLCanvasElement && DD.canvas.remove(), DD.dumpEngine && (DD.dumpEngine.engine.dispose(), DD.dumpEngine.renderer.dispose(), DD.dumpEngine.wrapper.dispose())
      })), uD = null)
    }
    const bD = {
      DumpData: VD,
      DumpDataAsync: jD,
      DumpFramebuffer: FD,
      Dispose: eD
    };
    let WD = !1;

    function wD() {
      if (WD) return;
      WD = !0;
      kD.e.DumpData = VD, kD.e.DumpDataAsync = jD, kD.e.DumpFramebuffer = FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);