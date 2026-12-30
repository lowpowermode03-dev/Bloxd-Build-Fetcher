export const id = 375;
export const ids = [375];
export const modules = {
  55595: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _ENVTextureLoader: () => wd
    });
    var sw = xw(43885),
      Kw = xw(43924),
      ow = xw(43944),
      vw = xw(43917),
      Ow = xw(43775),
      Ww = xw(43964),
      Sw = (xw(44044), xw(43968)),
      Cw = xw(44064),
      Hw = xw(43778),
      bw = xw(43790),
      mw = xw(43976),
      Dw = xw(43997),
      Yw = xw(43959),
      tw = xw(43849),
      Mw = xw(55604);
    let nw = (() => {
        var ww;
        let dw, ow, vw, Ow, Ww, bw, tw, nw, Vw, Nw, Pw, yw, Ew, fw, Jw, pw, Tw = [],
          Uw = [],
          iw = [],
          aw = [],
          Aw = [],
          jw = [],
          hw = [],
          qw = [],
          uw = [],
          rw = [],
          lw = [],
          kw = [],
          Qw = [],
          Rw = [],
          zw = [],
          ew = [],
          Gw = [],
          Fw = [],
          Zw = [],
          Xw = [],
          Bw = [],
          Lw = [],
          gw = [],
          wd = [],
          dd = [],
          xd = [],
          sd = [],
          Kd = [],
          od = [];
        return ww = class {
          static get ForceGLSL() {
            return Mw.f.ForceGLSL
          }
          static set ForceGLSL(ww) {
            Mw.f.ForceGLSL = ww
          }
          static RegisterShaderCodeProcessing(ww, dw) {
            Mw.f.RegisterShaderCodeProcessing(ww, dw)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ww) {
            this._effectWrapper.name = ww
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ww) {
            this._effectWrapper.alphaMode = ww
          }
          get samples() {
            return this._samples
          }
          set samples(ww) {
            this._samples = Math.min(ww, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ww => {
              ww.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ww) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ww && (this._onActivateObserver = this.onActivateObservable.add(ww))
          }
          set onSizeChanged(ww) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ww)
          }
          set onApply(ww) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ww)
          }
          set onBeforeRender(ww) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ww)
          }
          set onAfterRender(ww) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ww)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ww) {
            this._forcedOutputTexture = ww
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
          constructor(dw, xw, sw, ow, vw, Ow) {
            let Ww = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              bw = arguments.length > 7 ? arguments[7] : void 0,
              mw = arguments.length > 8 ? arguments[8] : void 0,
              Dw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Yw = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              tw = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              nw = arguments.length > 12 ? arguments[12] : void 0,
              Vw = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Nw = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Pw = arguments.length > 15 ? arguments[15] : void 0,
              yw = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Sw.j)(this, Tw), null), this.uniqueId = (0, Sw.j)(this, Uw, void 0), this.width = ((0, Sw.j)(this, iw), (0, Sw.j)(this, aw, -1)), this.height = ((0, Sw.j)(this, Aw), (0, Sw.j)(this, jw, -1)), this.nodeMaterialSource = ((0, Sw.j)(this, hw), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Sw.j)(this, qw, void 0), this.clearColor = ((0, Sw.j)(this, uw), (0, Sw.j)(this, rw, void 0)), this.autoClear = ((0, Sw.j)(this, lw), (0, Sw.j)(this, kw, !0)), this.forceAutoClearInAlphaMode = ((0, Sw.j)(this, Qw), (0, Sw.j)(this, Rw, !1)), this.alphaConstants = ((0, Sw.j)(this, zw), (0, Sw.j)(this, ew, void 0)), this.animations = ((0, Sw.j)(this, Gw), []), this.enablePixelPerfectMode = (0, Sw.j)(this, Fw, !1), this.forceFullscreenViewport = ((0, Sw.j)(this, Zw), (0, Sw.j)(this, Xw, !0)), this.inspectableCustomProperties = (0, Sw.j)(this, Bw), this.scaleMode = (0, Sw.j)(this, Lw, 1), this.alwaysForcePOT = ((0, Sw.j)(this, gw), (0, Sw.j)(this, wd, !1)), this._samples = ((0, Sw.j)(this, dd), (0, Sw.j)(this, xd, 1)), this.adaptScaleToCurrentViewport = ((0, Sw.j)(this, sd), (0, Sw.j)(this, Kd, !1)), this.doNotSerialize = ((0, Sw.j)(this, od), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Cw.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Kw.m(1, 1), this._texelSize = Kw.m.Zero(), this.onActivateObservable = new Hw.d, this.onSizeChangedObservable = new Hw.d, this.onApplyObservable = new Hw.d, this.onBeforeRenderObservable = new Hw.d, this.onAfterRenderObservable = new Hw.d, this.Yxw = new Hw.d, Iw();
            let Ew, fw = 1,
              Jw = null;
            if (sw && !Array.isArray(sw)) {
              const ww = sw;
              sw = ww.uniforms ?? null, ow = ww.samplers ?? null, fw = ww.size ?? 1, Ow = ww.camera ?? null, Ww = ww.samplingMode ?? 1, bw = ww.engine, mw = ww.reusable, Dw = Array.isArray(ww.defines) ? ww.defines.join("\n") : ww.defines ?? null, Yw = ww.textureType ?? 0, tw = ww.vertexUrl ?? "postprocess", nw = ww.indexParameters, Vw = ww.blockCompilation ?? !1, Nw = ww.textureFormat ?? 5, Pw = ww.shaderLanguage ?? 0, Jw = ww.uniformBuffers ?? null, yw = ww.extraInitializations, Ew = ww.effectWrapper
            } else vw && (fw = "number" === typeof vw ? vw : {
              width: vw.width,
              height: vw.height
            });
            if (this._useExistingThinPostProcess = !!Ew, this._effectWrapper = Ew ?? new Mw.f({
                name: dw,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: xw,
                engine: bw || Ow?.Dxw().RY(),
                uniforms: sw,
                samplers: ow,
                uniformBuffers: Jw,
                defines: Dw,
                vertexUrl: tw,
                indexParameters: nw,
                blockCompilation: !0,
                shaderLanguage: Pw,
                extraInitializations: void 0
              }), this.name = dw, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Ow ? (this._camera = Ow, this._scene = Ow.Dxw(), Ow.attachPostProcess(this), this._engine = this._scene.RY(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : bw && (this._engine = bw, this._engine.postProcesses.push(this)), this._options = fw, this.renderTargetSamplingMode = Ww || 1, this._reusable = mw || !1, this._textureType = Yw, this._textureFormat = Nw, this._shaderLanguage = Pw || 0, this._samplers = ow || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = xw, this._vertexUrl = tw, this._parameters = sw || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Jw || [], this._indexParameters = nw, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const dw = [];
              this._gatherImports(this._engine.isWebGPU && !ww.ForceGLSL, dw), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Vw, Dw, yw, dw)
            }
          }
          _gatherImports() {
            let ww = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ww.push(Promise.all([xw.e(398).then((() => xw(66585)))])) : ww.push(Promise.all([xw.e(399).then((() => xw(66592)))]))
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
          shareOutputWith(ww) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ww, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Cw.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              sw = arguments.length > 3 ? arguments[3] : void 0,
              Kw = arguments.length > 4 ? arguments[4] : void 0,
              ow = arguments.length > 5 ? arguments[5] : void 0,
              vw = arguments.length > 6 ? arguments[6] : void 0,
              Ow = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ww, dw, xw, sw, Kw, ow, vw, Ow), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Kw = 0; Kw < this._textureCache.length; Kw++)
              if (this._textureCache[Kw].texture.width === ww.width && this._textureCache[Kw].texture.height === ww.height && this._textureCache[Kw].postProcessChannel === xw && this._textureCache[Kw].texture._generateDepthBuffer === dw.generateDepthBuffer && this._textureCache[Kw].texture.samples === dw.samples) return this._textureCache[Kw].texture;
            const sw = this._engine.createRenderTargetTexture(ww, dw);
            return this._textureCache.push({
              texture: sw,
              postProcessChannel: xw,
              lastUsedRenderId: -1
            }), sw
          }
          _flushTextureCache() {
            const ww = this._renderId;
            for (let dw = this._textureCache.length - 1; dw >= 0; dw--)
              if (ww - this._textureCache[dw].lastUsedRenderId > 100) {
                let ww = !1;
                for (let xw = 0; xw < this._textures.length; xw++)
                  if (this._textures.data[xw] === this._textureCache[dw].texture) {
                    ww = !0;
                    break
                  } ww || (this._textureCache[dw].texture.dispose(), this._textureCache.splice(dw, 1))
              }
          }
          resize(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ww, this.height = dw;
            let ow = null;
            if (xw)
              for (let Ww = 0; Ww < xw._postProcesses.length; Ww++)
                if (null !== xw._postProcesses[Ww]) {
                  ow = xw._postProcesses[Ww];
                  break
                } const vw = {
                width: this.width,
                height: this.height
              },
              Ow = {
                generateMipMaps: sw,
                generateDepthBuffer: Kw || ow === this,
                generateStencilBuffer: (Kw || ow === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(vw, Ow, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(vw, Ow, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ww;
            if (this._shareOutputWithPostProcess) ww = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ww = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let dw;
              ww = this.inputTexture;
              for (let xw = 0; xw < this._textureCache.length; xw++)
                if (this._textureCache[xw].texture === ww) {
                  dw = this._textureCache[xw];
                  break
                } dw && (dw.lastUsedRenderId = this._renderId)
            }
            return ww
          }
          activate(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              xw = arguments.length > 2 ? arguments[2] : void 0;
            const Kw = null === ww || void 0 !== ww.cameraRigMode ? ww || this._camera : null,
              ow = Kw?.Dxw() ?? ww,
              vw = ow.RY(),
              Ow = vw.getCaps().maxTextureSize,
              Ww = (dw ? dw.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Sw = (dw ? dw.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Cw = this._options.width || Ww,
              Hw = this._options.height || Sw;
            const bw = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let mw = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ww = vw.currentViewport;
                ww && (Cw *= ww.width, Hw *= ww.height)
              }(bw || this.alwaysForcePOT) && (this._options.width || (Cw = vw.needPOTTextures ? (0, sw.e)(Cw, Ow, this.scaleMode) : Cw), this._options.height || (Hw = vw.needPOTTextures ? (0, sw.e)(Hw, Ow, this.scaleMode) : Hw)), this.width === Cw && this.height === Hw && (mw = this._getTarget()) || this.resize(Cw, Hw, Kw, bw, xw), this._textures.forEach((ww => {
                ww.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ww, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return mw || (mw = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Ww / Cw, Sw / Hw), this._engine.bindFramebuffer(mw, 0, Ww, Sw, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(mw, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Kw), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ow.clearColor, ow._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), mw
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
            let ww;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.RY().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ww = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ww?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ww = this._textureCache.length - 1; ww >= 0; ww--) this._textureCache[ww].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ww) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ww.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ww) {
            let dw;
            if (ww = ww || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (dw = this._parentContainer.postProcesses.indexOf(this), dw > -1 && this._parentContainer.postProcesses.splice(dw, 1), this._parentContainer = null), dw = this._engine.postProcesses.indexOf(this), -1 !== dw && this._engine.postProcesses.splice(dw, 1), this.Yxw.notifyObservers(), ww) {
              if (ww.detachPostProcess(this), dw = ww._postProcesses.indexOf(this), 0 === dw && ww._postProcesses.length > 0) {
                const ww = this._camera._getFirstPostProcess();
                ww && ww.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ww = Dw.e.Serialize(this),
              dw = this.getCamera() || this._scene && this._scene.activeCamera;
            return ww.customType = "BABYLON." + this.getClassName(), ww.cameraId = dw ? dw.id : null, ww.reusable = this._reusable, ww.textureType = this._textureType, ww.fragmentUrl = this._fragmentUrl, ww.parameters = this._parameters, ww.samplers = this._samplers, ww.uniformBuffers = this._uniformBuffers, ww.options = this._options, ww.defines = this._postProcessDefines, ww.textureFormat = this._textureFormat, ww.vertexUrl = this._vertexUrl, ww.indexParameters = this._indexParameters, ww
          }
          clone() {
            const dw = this.serialize();
            dw._engine = this._engine, dw.cameraId = null;
            const xw = ww.Parse(dw, this._scene, "");
            return xw ? (xw.onActivateObservable = this.onActivateObservable.clone(), xw.onSizeChangedObservable = this.onSizeChangedObservable.clone(), xw.onApplyObservable = this.onApplyObservable.clone(), xw.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), xw.onAfterRenderObservable = this.onAfterRenderObservable.clone(), xw._prePassEffectConfiguration = this._prePassEffectConfiguration, xw) : null
          }
          static Parse(ww, dw, xw) {
            const sw = (0, Yw.d)(ww.customType);
            if (!sw || !sw._Parse) return null;
            const Kw = dw ? dw.getCameraById(ww.cameraId) : null;
            return sw._Parse(ww, Kw, dw, xw)
          }
          static _Parse(dw, xw, sw, Kw) {
            return Dw.e.Parse((() => new ww(dw.name, dw.fragmentUrl, dw.parameters, dw.samplers, dw.options, xw, dw.renderTargetSamplingMode, dw._engine, dw.reusable, dw.defines, dw.textureType, dw.vertexUrl, dw.indexParameters, !1, dw.textureFormat)), dw, sw, Kw)
          }
        }, (() => {
          const xw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          dw = [(0, mw.z)()], ow = [(0, mw.z)()], vw = [(0, mw.z)()], Ow = [(0, mw.z)()], Ww = [(0, mw.z)()], bw = [(0, mw.o)()], tw = [(0, mw.z)()], nw = [(0, mw.z)()], Vw = [(0, mw.z)()], Nw = [(0, mw.z)()], Pw = [(0, mw.z)()], yw = [(0, mw.z)()], Ew = [(0, mw.z)()], fw = [(0, mw.z)()], Jw = [(0, mw.z)("samples")], pw = [(0, mw.z)()], (0, Sw.h)(ww, null, ow, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ww => "name" in ww,
              get: ww => ww.name
            },
            metadata: xw
          }, null, Tw), (0, Sw.h)(ww, null, Vw, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "alphaMode" in ww,
              get: ww => ww.alphaMode
            },
            metadata: xw
          }, null, Tw), (0, Sw.h)(null, null, dw, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ww => "uniqueId" in ww,
              get: ww => ww.uniqueId,
              set: (ww, dw) => {
                ww.uniqueId = dw
              }
            },
            metadata: xw
          }, Uw, iw), (0, Sw.h)(null, null, vw, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ww => "width" in ww,
              get: ww => ww.width,
              set: (ww, dw) => {
                ww.width = dw
              }
            },
            metadata: xw
          }, aw, Aw), (0, Sw.h)(null, null, Ow, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ww => "height" in ww,
              get: ww => ww.height,
              set: (ww, dw) => {
                ww.height = dw
              }
            },
            metadata: xw
          }, jw, hw), (0, Sw.h)(null, null, Ww, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "renderTargetSamplingMode" in ww,
              get: ww => ww.renderTargetSamplingMode,
              set: (ww, dw) => {
                ww.renderTargetSamplingMode = dw
              }
            },
            metadata: xw
          }, qw, uw), (0, Sw.h)(null, null, bw, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ww => "clearColor" in ww,
              get: ww => ww.clearColor,
              set: (ww, dw) => {
                ww.clearColor = dw
              }
            },
            metadata: xw
          }, rw, lw), (0, Sw.h)(null, null, tw, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ww => "autoClear" in ww,
              get: ww => ww.autoClear,
              set: (ww, dw) => {
                ww.autoClear = dw
              }
            },
            metadata: xw
          }, kw, Qw), (0, Sw.h)(null, null, nw, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "forceAutoClearInAlphaMode" in ww,
              get: ww => ww.forceAutoClearInAlphaMode,
              set: (ww, dw) => {
                ww.forceAutoClearInAlphaMode = dw
              }
            },
            metadata: xw
          }, Rw, zw), (0, Sw.h)(null, null, Nw, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ww => "alphaConstants" in ww,
              get: ww => ww.alphaConstants,
              set: (ww, dw) => {
                ww.alphaConstants = dw
              }
            },
            metadata: xw
          }, ew, Gw), (0, Sw.h)(null, null, Pw, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "enablePixelPerfectMode" in ww,
              get: ww => ww.enablePixelPerfectMode,
              set: (ww, dw) => {
                ww.enablePixelPerfectMode = dw
              }
            },
            metadata: xw
          }, Fw, Zw), (0, Sw.h)(null, null, yw, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ww => "forceFullscreenViewport" in ww,
              get: ww => ww.forceFullscreenViewport,
              set: (ww, dw) => {
                ww.forceFullscreenViewport = dw
              }
            },
            metadata: xw
          }, Xw, Bw), (0, Sw.h)(null, null, Ew, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "scaleMode" in ww,
              get: ww => ww.scaleMode,
              set: (ww, dw) => {
                ww.scaleMode = dw
              }
            },
            metadata: xw
          }, Lw, gw), (0, Sw.h)(null, null, fw, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ww => "alwaysForcePOT" in ww,
              get: ww => ww.alwaysForcePOT,
              set: (ww, dw) => {
                ww.alwaysForcePOT = dw
              }
            },
            metadata: xw
          }, wd, dd), (0, Sw.h)(null, null, Jw, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ww => "_samples" in ww,
              get: ww => ww._samples,
              set: (ww, dw) => {
                ww._samples = dw
              }
            },
            metadata: xw
          }, xd, sd), (0, Sw.h)(null, null, pw, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ww => "adaptScaleToCurrentViewport" in ww,
              get: ww => ww.adaptScaleToCurrentViewport,
              set: (ww, dw) => {
                ww.adaptScaleToCurrentViewport = dw
              }
            },
            metadata: xw
          }, Kd, od), xw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xw
          })
        })(), ww
      })(),
      Vw = !1;

    function Iw() {
      Vw || (Vw = !0, tw.c.prototype.setTextureFromPostProcess = function(ww, dw, xw) {
        let sw = null;
        dw && (dw._forcedOutputTexture ? sw = dw._forcedOutputTexture : dw._textures.data[dw._currentRenderTextureInd] && (sw = dw._textures.data[dw._currentRenderTextureInd])), this._bindTexture(ww, sw?.texture ?? null, xw)
      }, tw.c.prototype.setTextureFromPostProcessOutput = function(ww, dw, xw) {
        this._bindTexture(ww, dw?._outputTexture?.texture ?? null, xw)
      }, bw.e.prototype.setTextureFromPostProcess = function(ww, dw) {
        this._engine.setTextureFromPostProcess(this._samplers[ww], dw, ww)
      }, bw.e.prototype.setTextureFromPostProcessOutput = function(ww, dw) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ww], dw, ww)
      }, (0, Yw.g)("BABYLON.PostProcess", nw))
    }
    var Nw = xw(43799),
      Pw = xw(55591),
      yw = xw(44095),
      Ew = xw(44080),
      fw = xw(44107),
      Jw = xw(43935),
      pw = xw(43844),
      Tw = xw(44147);
    class Uw {
      get renderList() {
        return this._renderList
      }
      set renderList(ww) {
        this._renderList !== ww && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ww && (this._unObserveRenderList = (0, Jw.h)(ww, this._renderListHasChanged)), this._renderList = ww)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ww) {
        ww !== this._disableImageProcessing && (this._disableImageProcessing = ww, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ww) {
        this._disableDepthPrePass = ww, this._renderingManager.disableDepthPrePass = ww
      }
      get name() {
        return this._name
      }
      set name(ww) {
        if (this._name !== ww) {
          if (this._name = ww, this._sceneUBOs)
            for (let ww = 0; ww < this._sceneUBOs.length; ++ww) this._sceneUBOs[ww].name = `Scene ubo #${ww} for ${this.name}`;
          if (this._scene)
            for (let ww = 0; ww < this._renderPassIds.length; ++ww) {
              const dw = this._renderPassIds[ww];
              this._engine._renderPassNames[dw] = `${this._name}#${ww}`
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
      setMaterialForRendering(ww, dw) {
        let xw;
        xw = Array.isArray(ww) ? ww : [ww];
        for (let sw = 0; sw < xw.length; ++sw)
          for (let ww = 0; ww < this.options.numPasses; ++ww) {
            let Kw = xw[sw];
            xw[sw].isAnInstance && (Kw = xw[sw].sourceMesh), Kw.setMaterialForRenderPass(this._renderPassIds[ww], void 0 !== dw ? Array.isArray(dw) ? dw[ww] : dw : void 0)
          }
      }
      _freezeActiveMeshes(ww) {
        this._freezeActiveMeshesCancel = (0, pw.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ww)
            for (let ww = 0; ww < this._activeMeshes.length; ww++) this._activeMeshes.data[ww]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ww, dw) => {
          this._freezeActiveMeshesCancel = null, dw ? (Nw.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ww && Nw.d.Error(ww)) : (Nw.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ww && (Nw.d.Error(ww), ww.stack && Nw.d.Error(ww.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ww = 0; ww < this._activeMeshes.length; ww++) this._activeMeshes.data[ww]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ww, dw, xw) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ww, dw) => {
          const xw = this._renderList ? this._renderList.length : 0;
          if (0 === dw && xw > 0 || 0 === xw)
            for (const sw of this._scene.meshes) sw._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new Hw.d, this.onAfterRenderObservable = new Hw.d, this.onBeforeRenderingManagerRenderObservable = new Hw.d, this.onAfterRenderingManagerRenderObservable = new Hw.d, this.onInitRenderingObservable = new Hw.d, this.onFinishRenderingObservable = new Hw.d, this.onFastPathRenderObservable = new Hw.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Cw.h(256), this._activeBoundingBoxes = new Cw.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ww, this._scene = dw, this._engine = this._scene.RY(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...xw
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new fw.c(dw), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ww of this._scene.lights) ww.getTypeID() === Tw.d.LIGHTTYPEID_CLUSTERED_CONTAINER && ww.isSupported && ww._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ww = 0; ww < this.options.numPasses; ++ww) this._engine.releaseRenderPassId(this._renderPassIds[ww]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ww = 0; ww < this.options.numPasses; ++ww) this._renderPassIds[ww] = this._engine.createRenderPassId(`${this.name}#${ww}`)
      }
      _createSceneUBO(ww, dw) {
        const xw = this._scene.RY(),
          sw = new Ew.c(xw, void 0, dw, ww, void 0, !1);
        return sw.addUniform("viewProjection", 16), dw && sw.addUniform("viewProjectionR", 16), sw.addUniform("view", 16), sw.addUniform("projection", 16), sw.addUniform("vEyePosition", 4), sw.addUniform("inverseProjection", 16), sw
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ww = this._engine._currentRenderTarget,
          dw = !(!ww || !ww.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ww = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ww} for ${this.name}`, dw)), this._sceneUBOIsMultiview.push(dw)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== dw && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, dw), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = dw);
        const xw = this._sceneUBOs[this._currentSceneUBOIndex++];
        return xw.unbindEffect(), xw
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ww) {
        this._refreshRate = ww, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ww, dw) {
        this.prepareRenderList(), this.initRender(ww, dw);
        const xw = this._checkReadiness();
        return this.finishRender(), xw
      }
      prepareRenderList() {
        const ww = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let dw = 0; dw < this._waitingRenderList.length; dw++) {
              const xw = this._waitingRenderList[dw],
                sw = ww.getMeshById(xw);
              sw && this.renderList.push(sw)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ww = this._scene.meshes;
          for (let dw = 0; dw < ww.length; dw++) {
            const xw = ww[dw];
            this.renderListPredicate(xw) && this.renderList.push(xw)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ww, dw) {
        const xw = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), xw && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(xw.getViewMatrix(), xw.getProjectionMatrix(!0)), this._scene._activeCamera = xw, this._engine.setViewport(xw.rigParent ? xw.rigParent.viewport : xw.viewport, ww, dw)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ww = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ww.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ww._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ww.activeCamera && ww.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ww.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ww], this.onBeforeRenderObservable.notifyObservers(ww);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ww);
        else {
          const dw = this._prepareRenderingManager(ww),
            xw = this._scene.getOutlineRenderer?.(),
            sw = xw?.enabled;
          xw && (xw.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ww), this._renderingManager.render(this.customRenderFunction, dw, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ww), xw && (xw.enabled = sw)
        }
        dw || this.onAfterRenderObservable.notifyObservers(ww), this._engine.currentRenderPassId = xw
      }
      _checkReadiness() {
        const ww = this._scene,
          dw = this._engine.currentRenderPassId;
        let xw = !0;
        ww.getViewMatrix() || ww.updateTransformMatrix();
        const sw = this.options.numPasses;
        for (let Kw = 0; Kw < sw && xw; Kw++) {
          const dw = this.renderList ? this.renderList : ww.frameGraph ? ww.meshes : ww.getActiveMeshes().data,
            ow = this.renderList || ww.frameGraph ? dw.length : ww.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Kw], this.onBeforeRenderObservable.notifyObservers(Kw);
          let vw = null,
            Ow = ow;
          this.getCustomRenderList && (vw = this.getCustomRenderList(Kw, dw, ow), vw && (Ow = vw.length)), vw || (vw = dw), this.options.doNotChangeAspectRatio || ww.updateTransformMatrix(!0);
          for (let ww = 0; ww < Ow && xw; ++ww) {
            const dw = vw[ww];
            if (!dw.isEnabled() || dw.isBlocked || !dw.isVisible || !dw.txw) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(dw, this.refreshRate, !0)) {
                xw = !1;
                continue
              }
            } else if (!dw.isReady(!0)) {
              xw = !1;
              continue
            }
            let sw = dw._edgesRenderer,
              Kw = dw.hasThinInstances;
            if (dw.isAnInstance) {
              const ww = dw.sourceMesh;
              ww.edgesShareWithInstances && ww._edgesRenderer?.isEnabled && (sw = ww._edgesRenderer, Kw = !0)
            } else dw.hasInstances && dw.edgesShareWithInstances && (Kw = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && sw?.isEnabled && (sw.isReady(Kw) || (xw = !1))
          }
          if (this.renderParticles && ww.particlesEnabled) {
            const dw = this.particleSystemList || ww.particleSystems;
            for (const ww of dw) ww.isReady() || (xw = !1)
          }
          if (this.renderSprites && ww.spritesEnabled) {
            const dw = this.spriteManagerList || ww.spriteManagers;
            if (dw)
              for (const sw of dw) ww.activeCamera && 0 === (sw.layerMask & ww.activeCamera.layerMask) || sw.isReady && !sw.isReady() && (xw = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Kw), sw > 1 && (ww.incrementRenderId(), ww.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = dw, xw
      }
      _prepareRenderingManager() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this._scene;
        let sw, Kw, ow = null;
        const vw = this.renderList ? this.renderList : xw.frameGraph ? xw.meshes : xw.getActiveMeshes().data,
          Ow = this.renderList || xw.frameGraph ? vw.length : xw.getActiveMeshes().length;
        if (this.getCustomRenderList && (ow = this.getCustomRenderList(ww, vw, Ow)), ow) sw = ow.length, Kw = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !dw && !this._engine.isWebGPU) return vw;
          this._defaultRenderListPrepared = !0, ow = vw, sw = Ow, Kw = !this.renderList || this.forceLayerMaskCheck
        }
        const Ww = xw.activeCamera,
          Sw = this.cameraForLOD ?? Ww,
          Cw = xw.getBoundingBoxRenderer?.();
        if (xw._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Cw) {
            Cw.reset();
            for (let ww = 0; ww < this._activeBoundingBoxes.length; ww++) {
              const dw = this._activeBoundingBoxes.data[ww];
              Cw.renderList.push(dw)
            }
          }
          return ow
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Cw && Cw.reset(), this.renderMeshes) {
          const ww = xw.getRenderId(),
            dw = xw.getFrameId();
          for (let vw = 0; vw < sw; vw++) {
            const sw = ow[vw];
            if (sw && !sw.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(sw, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!sw.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let ow, vw;
              if (Sw) {
                const ww = sw._internalAbstractMeshDataInfo._currentLOD.get(Sw);
                ww && ww[1] === dw ? ow = ww[0] : (ow = xw.customLODSelector ? xw.customLODSelector(sw, Sw) : sw.getLOD(Sw), ww ? (ww[0] = ow, ww[1] = dw) : sw._internalAbstractMeshDataInfo._currentLOD.set(Sw, [ow, dw]))
              } else ow = sw;
              if (!ow) continue;
              if (ow !== sw && 0 !== ow.billboardMode && ow.computeWorldMatrix(), ow._preActivateForIntermediateRendering(ww), vw = !(!Kw || !Ww) && 0 === (sw.layerMask & Ww.layerMask), sw.isEnabled() && sw.isVisible && sw.txw && !vw) {
                if (this._activeMeshes.push(sw), ow._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, ow !== sw && ow._activate(ww, !0), this.enableBoundingBoxRendering && Cw && Cw._preActiveMesh(sw), sw._activate(ww, !0) && sw.txw.length) {
                  sw.isAnInstance ? sw._internalAbstractMeshDataInfo._actAsRegularMesh && (ow = sw) : ow._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, ow._internalAbstractMeshDataInfo._isActiveIntermediate = !0, xw._prepareSkeleton(ow);
                  for (let ww = 0; ww < ow.txw.length; ww++) {
                    const dw = ow.txw[ww];
                    this.enableBoundingBoxRendering && Cw && Cw._evaluateSubMesh(sw, dw), this._renderingManager.dispatch(dw, ow)
                  }
                }
                sw._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Cw && dw)
          for (let Hw = 0; Hw < Cw.renderList.length; Hw++) {
            const ww = Cw.renderList.data[Hw];
            this._activeBoundingBoxes.push(ww)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ww = this.particleSystemList || xw.particleSystems;
          for (let dw = 0; dw < ww.length; dw++) {
            const xw = ww[dw],
              sw = xw.emitter;
            xw.isStarted() && sw && (!sw.position || sw.isEnabled()) && this._renderingManager.dispatchParticles(xw)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return ow
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ww, dw, xw, sw)
      }
      setRenderingAutoClearDepthStencil(ww, dw) {
        let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          sw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ww, dw, xw, sw), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ww = new Uw(this.name, this._scene, this.options);
        return this.renderList && (ww.renderList = this.renderList.slice(0)), ww
      }
      dispose() {
        const ww = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          dw = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let xw = 0; xw < dw; xw++) {
          const dw = ww[xw];
          dw && void 0 !== dw.getMaterialForRenderPass(this.renderPassId) && dw.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const xw of this._sceneUBOs) xw.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Uw.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Uw.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Uw.REFRESHRATE_RENDER_ONCE = 0, Uw.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Uw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var iw = xw(43831);
    class aw extends Pw.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ww) {
        this._objectRenderer.renderListPredicate = ww
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ww) {
        this._objectRenderer.renderList = ww
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ww) {
        this._objectRenderer.particleSystemList = ww
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ww) {
        this._objectRenderer.getCustomRenderList = ww
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ww) {
        this._objectRenderer.renderParticles = ww
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ww) {
        this._objectRenderer.renderSprites = ww
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ww) {
        this._objectRenderer.enableBoundingBoxRendering = ww
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ww) {
        this._objectRenderer.enableOutlineRendering = ww
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ww) {
        this._objectRenderer.forceLayerMaskCheck = ww
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ww) {
        this._objectRenderer.activeCamera = ww
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ww) {
        this._objectRenderer.cameraForLOD = ww
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ww) {
        this._objectRenderer.disableImageProcessing = ww
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ww) {
        this._objectRenderer.customIsReadyFunction = ww
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ww) {
        this._objectRenderer.customRenderFunction = ww
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ww) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ww)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ww) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ww)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ww) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ww)
      }
      set onClear(ww) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ww)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ww) {
        this._objectRenderer._waitingRenderList = ww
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
      setMaterialForRendering(ww, dw) {
        this._objectRenderer.setMaterialForRendering(ww, dw)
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
      set boundingBoxSize(ww) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ww)) return;
        this._boundingBoxSize = ww;
        const dw = this.Dxw();
        dw && dw.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ww, dw, xw) {
        let sw, ow, vw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ow = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ww = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Cw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Pw.e.TRILINEAR_SAMPLINGMODE,
          bw = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          mw = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Dw = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Yw = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          tw = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Mw = arguments.length > 13 ? arguments[13] : void 0,
          nw = arguments.length > 14 ? arguments[14] : void 0,
          Vw = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Iw = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          yw = !0,
          Ew = !1;
        if ("object" === typeof vw) {
          const ww = vw;
          vw = !!ww.generateMipMaps, Ow = ww.doNotChangeAspectRatio ?? !0, Ww = ww.type ?? 0, Sw = !!ww.isCube, Cw = ww.samplingMode ?? Pw.e.TRILINEAR_SAMPLINGMODE, bw = ww.generateDepthBuffer ?? !0, mw = !!ww.generateStencilBuffer, Dw = !!ww.isMulti, Yw = ww.format ?? 5, tw = !!ww.delayAllocation, Mw = ww.samples, nw = ww.creationFlags, Vw = !!ww.noColorAttachment, Iw = !!ww.useSRGBBuffer, sw = ww.colorAttachment, yw = ww.gammaSpace ?? yw, ow = ww.existingObjectRenderer, Ew = !!ww.enableClusteredLights
        }
        if (super(null, xw, !vw, void 0, Cw, void 0, void 0, void 0, void 0, Yw), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new Hw.d, this.onAfterUnbindObservable = new Hw.d, this.onClearObservable = new Hw.d, this.onResizeObservable = new Hw.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Kw.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(xw = this.Dxw())) return;
        const fw = this.Dxw().RY();
        this._gammaSpace = yw, this._coordinatesMode = Pw.e.PROJECTION_MODE, this.name = ww, this.isRenderTarget = !0, this._initialSizeParameter = dw, this._dontDisposeObjectRenderer = !!ow, this._processSizeParameter(dw), this._objectRenderer = ow ?? new Uw(ww, xw, {
          numPasses: Sw ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Ow,
          enableClusteredLights: Ew
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ww = this._scene;
          if (!this._disableEngineStages)
            for (const dw of ww._beforeRenderTargetClearStage) dw.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(fw) : this.skipInitialClear || fw.clear(this.clearColor ?? ww.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ww.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const dw of ww._beforeRenderTargetDrawStage) dw.action(this, this._currentFaceIndex, this._currentLayer);
          fw._debugPushGroup && fw._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (fw._debugPopGroup && fw._debugPopGroup(), !this._disableEngineStages)
            for (const dw of this._scene._afterRenderTargetDrawStage) dw.action(this, this._currentFaceIndex, this._currentLayer);
          const ww = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const dw of this._scene._afterRenderTargetPostProcessStage) dw.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ww), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), fw) : Nw.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(fw) : this.skipInitialClear || fw.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = fw.onResizeObservable.add((() => {})), this._generateMipMaps = !!vw, this._doNotChangeAspectRatio = Ow, Dw || (this._renderTargetOptions = {
          generateMipMaps: vw,
          type: Ww,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: bw,
          generateStencilBuffer: mw,
          samples: Mw,
          creationFlags: nw,
          noColorAttachment: Vw,
          useSRGBBuffer: Iw,
          colorAttachment: sw,
          label: this.name
        }, this.samplingMode === Pw.e.NEAREST_SAMPLINGMODE && (this.wrapU = Pw.e.CLAMP_ADDRESSMODE, this.wrapV = Pw.e.CLAMP_ADDRESSMODE), tw || (Sw ? (this._renderTarget = xw.RY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Pw.e.INVCUBIC_MODE, this._textureMatrix = Kw.c.Identity()) : this._renderTarget = xw.RY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Mw && (this.samples = Mw)))
      }
      createDepthStencilTexture() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ow = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ww, dw, xw, sw, Kw, ow)
      }
      _processSizeParameter(ww) {
        if (ww.ratio) {
          this._sizeRatio = ww.ratio;
          const dw = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(dw.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(dw.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ww
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ww) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ww))
      }
      addPostProcess(ww) {
        if (!this._postProcessManager) {
          const ww = this.Dxw();
          if (!ww) return;
          this._postProcessManager = new yw.c(ww), this._postProcesses = new Array
        }
        this._postProcesses.push(ww), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ww)
            for (const ww of this._postProcesses) ww.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ww) {
        if (!this._postProcesses) return;
        const dw = this._postProcesses.indexOf(ww); - 1 !== dw && (this._postProcesses.splice(dw, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ww) {
        this._objectRenderer.refreshRate = ww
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
        const ww = this._size.layers;
        if (ww) return ww;
        const dw = this._size.depth;
        return dw || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ww) {
        const dw = Math.max(1, this.getRenderSize() * ww);
        this.resize(dw)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ww) {
        const dw = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const xw = this.Dxw();
        xw && (this._processSizeParameter(ww), this._renderTarget = dw ? xw.RY().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : xw.RY().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ww, dw)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => xw(55610))).then((ww => this._dumpTools = ww))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ww = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ww
      }
      _render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = this.Dxw();
        if (!xw) return;
        void 0 !== this.useCameraPostProcesses && (ww = this.useCameraPostProcesses);
        const sw = xw.RY();
        if (sw._debugPushGroup && sw._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Kw = 0; Kw < 6; Kw++) this._renderToTarget(Kw, ww, dw), xw.incrementRenderId(), xw.resetCachedMaterial();
          else this._renderToTarget(0, ww, dw);
        else
          for (let Kw = 0; Kw < this.getRenderLayers(); Kw++) this._renderToTarget(0, ww, dw, Kw), xw.incrementRenderId(), xw.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), sw._debugPopGroup && sw._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ww, dw) {
        const xw = ww * dw,
          Kw = (0, sw.n)(xw + 16384 / (128 + xw));
        return Math.min((0, sw.b)(ww), Kw)
      }
      _bindFrameBuffer() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xw = this.Dxw();
        if (!xw) return;
        const sw = xw.RY();
        this._renderTarget && sw.bindFramebuffer(this._renderTarget, this.isCube ? ww : void 0, void 0, void 0, this.ignoreCameraViewport, 0, dw)
      }
      _unbindFrameBuffer(ww, dw) {
        this._renderTarget && ww.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(dw)
        }))
      }
      _prepareFrame(ww, dw, xw, sw) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(dw, xw) : sw && ww.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(dw, xw)
      }
      _renderToTarget(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kw = this.Dxw();
        if (!Kw) return;
        const ow = Kw.RY();
        this._currentFaceIndex = ww, this._currentLayer = sw, this._currentUseCameraPostProcess = dw, this._currentDumpForDebug = xw, this._prepareFrame(Kw, ww, sw, dw), this._objectRenderer.render(ww + sw, !0), this._unbindFrameBuffer(ow, ww), this._texture && this.isCube && 5 === ww && ow.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ww, dw, xw, sw)
      }
      setRenderingAutoClearDepthStencil(ww, dw) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ww, dw)
      }
      clone() {
        const ww = this.getSize(),
          dw = new aw(this.name, ww, this.Dxw(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return dw.hasAlpha = this.hasAlpha, dw.level = this.level, dw.coordinatesMode = this.coordinatesMode, this.renderList && (dw.renderList = this.renderList.slice(0)), dw
      }
      serialize() {
        if (!this.name) return null;
        const ww = super.serialize();
        if (ww.renderTargetSize = this.getRenderSize(), ww.renderList = [], this.renderList)
          for (let dw = 0; dw < this.renderList.length; dw++) ww.renderList.push(this.renderList[dw].id);
        return ww
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.Dxw().RY().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ww = this.Dxw();
        if (!ww) return;
        let dw = ww.customRenderTargets.indexOf(this);
        dw >= 0 && ww.customRenderTargets.splice(dw, 1);
        for (const xw of ww.cameras) dw = xw.customRenderTargets.indexOf(this), dw >= 0 && xw.customRenderTargets.splice(dw, 1);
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
    aw.REFRESHRATE_RENDER_ONCE = Uw.REFRESHRATE_RENDER_ONCE, aw.REFRESHRATE_RENDER_ONEVERYFRAME = Uw.REFRESHRATE_RENDER_ONEVERYFRAME, aw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Uw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(aw.prototype, "noPrePassRenderer") || Object.defineProperty(aw.prototype, "noPrePassRenderer", (0, iw.f)("RenderTargetTexture", "noPrePassRenderer"));
    var Aw = xw(43780);
    class jw extends Mw.f {
      _gatherImports(ww, dw) {
        ww ? (this._webGPUReady = !0, dw.push(Promise.all([xw.e(406).then((() => xw(66645)))]))) : dw.push(Promise.all([xw.e(407).then((() => xw(66648)))])), super._gatherImports(ww, dw)
      }
      constructor(ww) {
        let dw = arguments.length > 2 ? arguments[2] : void 0;
        const xw = {
          name: ww,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Aw.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: jw.FragmentUrl,
          ...dw
        };
        xw.engine || (xw.engine = Aw.d.LastCreatedEngine), super(xw)
      }
    }
    jw.FragmentUrl = "pass";
    class hw extends Mw.f {
      _gatherImports(ww, dw) {
        ww ? (this._webGPUReady = !0, dw.push(Promise.all([xw.e(408).then((() => xw(66656)))]))) : dw.push(Promise.all([xw.e(409).then((() => xw(66663)))])), super._gatherImports(ww, dw)
      }
      constructor(ww) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ww,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Aw.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: hw.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ww) {
        if (!(ww < 0 || ww > 5)) switch (this._face = ww, this._face) {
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
    hw.FragmentUrl = "passCube";
    (() => {
      var ww;
      let dw, xw = nw,
        sw = [];
      ww = class extends xw {
        get face() {
          return this._effectWrapper.face
        }
        set face(ww) {
          this._effectWrapper.face = ww
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ww, dw) {
          let xw = arguments.length > 4 ? arguments[4] : void 0;
          const Kw = {
            size: "number" === typeof dw ? dw : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: xw,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...dw
          };
          super(ww, jw.FragmentUrl, {
            effectWrapper: "number" !== typeof dw && dw.effectWrapper ? void 0 : new hw(ww, xw, Kw),
            ...Kw
          }), (0, Sw.j)(this, sw)
        }
        static _Parse(dw, xw, sw, Kw) {
          return Dw.e.Parse((() => new ww(dw.name, dw.options, xw, dw.renderTargetSamplingMode, dw._engine, dw.reusable)), dw, sw, Kw)
        }
      }, (() => {
        const Kw = "function" === typeof Symbol && Symbol.metadata ? Object.create(xw[Symbol.metadata] ?? null) : void 0;
        dw = [(0, mw.z)()], (0, Sw.h)(ww, null, dw, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ww => "face" in ww,
            get: ww => ww.face
          },
          metadata: Kw
        }, null, sw), Kw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kw
        })
      })()
    })();
    var qw = xw(44035);
    qw.h, qw.d;
    xw(55610);
    var uw = xw(44033);
    const rw = "image/png",
      lw = [134, 22, 135, 150, 246, 214, 150, 54];

    function kw(ww) {
      const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      let xw = 0;
      for (let vw = 0; vw < lw.length; vw++)
        if (dw.getUint8(xw++) !== lw[vw]) return Nw.d.Error("Not a babylon environment map"), null;
      let sw, Kw = "";
      for (; sw = dw.getUint8(xw++);) Kw += String.fromCharCode(sw);
      let ow = JSON.parse(Kw);
      return ow = Qw(ow), ow.binaryDataPosition = xw, ow.specular && (ow.specular.lodGenerationScale = ow.specular.lodGenerationScale || .8), ow
    }

    function Qw(ww) {
      if (ww.version > 2) throw new Error(`Unsupported babylon environment map version "${ww.version}". Latest supported version is "2".`);
      return 2 === ww.version ? ww : ww = {
        ...ww,
        version: 2,
        imageType: rw
      }
    }

    function Rw(ww, dw) {
      const xw = (dw = Qw(dw)).specular;
      let sw = Math.log2(dw.width);
      if (sw = Math.round(sw) + 1, xw.mipmaps.length !== 6 * sw) throw new Error(`Unsupported specular mipmaps number "${xw.mipmaps.length}"`);
      const Kw = new Array(sw);
      for (let ow = 0; ow < sw; ow++) {
        Kw[ow] = new Array(6);
        for (let sw = 0; sw < 6; sw++) {
          const vw = xw.mipmaps[6 * ow + sw];
          Kw[ow][sw] = new Uint8Array(ww.buffer, ww.byteOffset + dw.binaryDataPosition + vw.position, vw.length)
        }
      }
      return Kw
    }

    function zw(ww, dw) {
      dw = Qw(dw);
      const xw = new Array(6),
        sw = dw.irradiance?.irradianceTexture;
      if (sw) {
        if (6 !== sw.faces.length) throw new Error(`Incorrect irradiance texture faces number "${sw.faces.length}"`);
        for (let Kw = 0; Kw < 6; Kw++) {
          const ow = sw.faces[Kw];
          xw[Kw] = new Uint8Array(ww.buffer, ww.byteOffset + dw.binaryDataPosition + ow.position, ow.length)
        }
      }
      return xw
    }

    function ew(ww, dw, xw) {
      const sw = (xw = Qw(xw)).specular;
      if (!sw) return Promise.resolve([]);
      ww._lodGenerationScale = sw.lodGenerationScale;
      const ow = [],
        vw = Rw(dw, xw);
      ow.push(Fw(ww, vw, xw.imageType));
      const Ow = xw.irradiance?.irradianceTexture;
      if (Ow) {
        const sw = zw(dw, xw);
        let vw = null;
        xw.irradiance?.irradianceTexture?.dominantDirection && (vw = Kw.q.FromArray(xw.irradiance.irradianceTexture.dominantDirection)), ow.push(Zw(ww, sw, Ow.size, xw.imageType, vw))
      }
      return Promise.all(ow)
    }
    async function Gw(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw) {
      return await new Promise(((Hw, bw) => {
        if (xw) {
          const xw = dw.createTexture(null, !0, !0, null, 1, null, (ww => {
            bw(ww)
          }), ww);
          sw?.onEffectCreatedObservable.addOnce((Ow => {
            Ow.executeWhenCompiled((() => {
              sw.externalTextureSamplerBinding = !0, sw.onApply = sw => {
                sw._bindTexture("textureSampler", xw), sw.setFloat2("scale", 1, dw._features.needsInvertingBitmap && ww instanceof ImageBitmap ? -1 : 1)
              }, dw.scenes.length && (dw.scenes[0].postProcessManager.directRender([sw], Sw, !0, ow, vw), dw.restoreDefaultFramebuffer(), xw.dispose(), URL.revokeObjectURL(Kw), Hw())
            }))
          }))
        } else {
          if (dw._uploadImageToTexture(Cw, ww, ow, vw), Ow) {
            const xw = Ww[vw];
            xw && dw._uploadImageToTexture(xw._texture, ww, ow, 0)
          }
          Hw()
        }
      }))
    }
    async function Fw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rw;
      const sw = ww.RY();
      ww.format = 5, ww.type = 0, ww.generateMipMaps = !0, ww._cachedAnisotropicFilteringLevel = null, sw.updateTextureSamplingMode(3, ww), await Xw(ww, dw, !0, xw), ww.isReady = !0
    }
    async function Zw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rw,
        Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ow = ww.RY(),
        vw = new Ow.e(ow, 5),
        Sw = new Ww.d(ow, vw);
      ww._irradianceTexture = Sw, Sw._dominantDirection = Kw, vw.isCube = !0, vw.format = 5, vw.type = 0, vw.generateMipMaps = !0, vw._cachedAnisotropicFilteringLevel = null, vw.generateMipMaps = !0, vw.width = xw, vw.height = xw, ow.updateTextureSamplingMode(3, vw), await Xw(vw, [dw], !1, sw), ow.generateMipMapsForCubemap(vw), vw.isReady = !0
    }
    async function Xw(ww, dw, Kw) {
      let vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rw;
      if (!(0, sw.i)(ww.width)) throw new Error("Texture size must be a power of two");
      const Sw = (0, ow.i)(ww.width) + 1,
        Cw = ww.RY();
      let Hw = !1,
        bw = !1,
        mw = null,
        Dw = null,
        Yw = null;
      const tw = Cw.getCaps();
      tw.textureLOD ? Cw._features.supportRenderAndCopyToLodForFloatTextures ? tw.textureHalfFloatRender && tw.textureHalfFloatLinearFiltering ? (Hw = !0, ww.type = 2) : tw.textureFloatRender && tw.textureFloatLinearFiltering && (Hw = !0, ww.type = 1) : Hw = !1 : (Hw = !1, bw = Kw);
      let Mw = 0;
      if (Hw) Cw.isWebGPU ? (Mw = 1, await xw.e(391).then((() => xw(66571)))) : await xw.e(385).then((() => xw(66576))), mw = new nw("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Cw, !1, void 0, ww.type, void 0, null, !1, void 0, Mw), ww._isRGBD = !1, ww.invertY = !1, Dw = Cw.createRenderTargetCubeTexture(ww.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ww.type,
        format: 5
      });
      else if (ww._isRGBD = !0, ww.invertY = !0, bw) {
        const dw = 3;
        Yw = {};
        const xw = ww._lodGenerationScale,
          sw = ww._lodGenerationOffset;
        for (let Kw = 0; Kw < dw; Kw++) {
          const ow = (Sw - 1) * xw + sw,
            vw = sw + (ow - sw) * (1 - Kw / (dw - 1)),
            Hw = Math.round(Math.min(Math.max(vw, 0), ow)),
            bw = new Ow.e(Cw, 2);
          bw.isCube = !0, bw.invertY = !0, bw.generateMipMaps = !1, Cw.updateTextureSamplingMode(2, bw);
          const mw = new Ww.d(null);
          switch (mw._isCube = !0, mw._texture = bw, Yw[Hw] = mw, Kw) {
            case 0:
              ww._lodTextureLow = mw;
              break;
            case 1:
              ww._lodTextureMid = mw;
              break;
            case 2:
              ww._lodTextureHigh = mw
          }
        }
      }
      const Vw = [];
      for (let xw = 0; xw < dw.length; xw++)
        for (let sw = 0; sw < 6; sw++) {
          const Kw = dw[xw][sw],
            ow = (0, uw.h)(Kw),
            Ow = new Blob([ow], {
              type: vw
            }),
            Ww = URL.createObjectURL(Ow);
          let Sw;
          if (Cw._features.forceBitmapOverHTMLImageElement) Sw = Cw.createImageBitmap(Ow, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async dw => await Gw(dw, Cw, Hw, mw, Ww, sw, xw, bw, Yw, Dw, ww)));
          else {
            const dw = new Image;
            dw.src = Ww, Sw = new Promise(((Kw, ow) => {
              dw.onload = () => {
                Gw(dw, Cw, Hw, mw, Ww, sw, xw, bw, Yw, Dw, ww).then((() => Kw())).catch((ww => {
                  ow(ww)
                }))
              }, dw.onerror = ww => {
                ow(ww)
              }
            }))
          }
          Vw.push(Sw)
        }
      if (await Promise.all(Vw), dw.length < Sw) {
        let xw;
        const sw = Math.pow(2, Sw - 1 - dw.length),
          Kw = sw * sw * 4;
        switch (ww.type) {
          case 0:
            xw = new Uint8Array(Kw);
            break;
          case 2:
            xw = new Uint16Array(Kw);
            break;
          case 1:
            xw = new Float32Array(Kw)
        }
        for (let ow = dw.length; ow < Sw; ow++)
          for (let dw = 0; dw < 6; dw++) Cw._uploadArrayBufferViewToTexture(Dw?.texture || ww, xw, dw, ow)
      }
      if (Dw) {
        const dw = ww._irradianceTexture;
        ww._irradianceTexture = null, Cw._releaseTexture(ww), Dw._swapAndDie(ww), ww._irradianceTexture = dw
      }
      mw && mw.dispose(), bw && (ww._lodTextureHigh && ww._lodTextureHigh._texture && (ww._lodTextureHigh._texture.isReady = !0), ww._lodTextureMid && ww._lodTextureMid._texture && (ww._lodTextureMid._texture.isReady = !0), ww._lodTextureLow && ww._lodTextureLow._texture && (ww._lodTextureLow._texture.isReady = !0))
    }

    function Bw(ww, dw) {
      const xw = (dw = Qw(dw)).irradiance;
      if (!xw) return;
      const sw = new vw.f;
      Kw.q.FromArrayToRef(xw.x, 0, sw.x), Kw.q.FromArrayToRef(xw.y, 0, sw.y), Kw.q.FromArrayToRef(xw.z, 0, sw.z), Kw.q.FromArrayToRef(xw.xx, 0, sw.xx), Kw.q.FromArrayToRef(xw.yy, 0, sw.yy), Kw.q.FromArrayToRef(xw.zz, 0, sw.zz), Kw.q.FromArrayToRef(xw.yz, 0, sw.yz), Kw.q.FromArrayToRef(xw.zx, 0, sw.zx), Kw.q.FromArrayToRef(xw.xy, 0, sw.xy), ww._sphericalPolynomial = sw
    }
    var Lw = xw(55560);
    let gw = !1;
    class wd {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, dw, xw, sw, Kw) {
        if (Array.isArray(ww)) return;
        const ow = kw(ww);
        if (ow) {
          dw.width = ow.width, dw.height = ow.width;
          try {
            gw || (gw = !0, Ww.d.prototype._sphericalPolynomialTargetSize = 0, Ww.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Ww.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Lw.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ww => {
                    this._texture._sphericalPolynomial = ww, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ww) {
                this._texture && (this._texture._sphericalPolynomial = ww)
              },
              enumerable: !0,
              configurable: !0
            })), Bw(dw, ow), ew(dw, ww, ow).then((() => {
              dw.isReady = !0, dw.onLoadedObservable.notifyObservers(dw), dw.onLoadedObservable.clear(), sw && sw()
            }), (ww => {
              Kw?.("Can not upload environment levels", ww)
            }))
          } catch (vw) {
            Kw?.("Can not upload environment file", vw)
          }
        } else Kw && Kw("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55604: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw,
      f: () => Cw
    });
    var sw = xw(44091),
      Kw = xw(44167),
      ow = xw(43778),
      vw = xw(43790),
      Ow = xw(44215);
    const Ww = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Sw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ww;
        this._fullscreenViewport = new Kw.c(0, 0, 1, 1);
        const xw = dw.positions ?? Ww.positions,
          ow = dw.indices ?? Ww.indices;
        this.engine = ww, this._vertexBuffers = {
          [sw.i.PositionKind]: new sw.i(ww, xw, sw.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ww.createIndexBuffer(ow), this._indexBufferLength = ow.length, this._onContextRestoredObserver = ww.onContextRestoredObservable.add((() => {
          this._indexBuffer = ww.createIndexBuffer(ow);
          for (const ww in this._vertexBuffers) {
            this._vertexBuffers[ww]._rebuild()
          }
        }))
      }
      setViewport() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ww)
      }
      bindBuffers(ww) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ww)
      }
      applyEffectWrapper(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = dw, this.engine.stencilState.stencilTest = xw, this.engine.enableEffect(ww.drawWrapper), this.bindBuffers(ww.effect), ww.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ww) {
        return void 0 !== ww.renderTarget
      }
      render(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ww.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const xw = null === dw ? null : this._isRenderTargetTexture(dw) ? dw.renderTarget : dw;
        xw && this.engine.bindFramebuffer(xw), this.applyEffectWrapper(ww), this.draw(), xw && this.engine.unBindFramebuffer(xw), this.restoreStates()
      }
      dispose() {
        const ww = this._vertexBuffers[sw.i.PositionKind];
        ww && (ww.dispose(), delete this._vertexBuffers[sw.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Cw {
      static RegisterShaderCodeProcessing(ww, dw) {
        dw ? Cw._CustomShaderCodeProcessing[ww ?? ""] = dw : delete Cw._CustomShaderCodeProcessing[ww ?? ""]
      }
      static _GetShaderCodeProcessing(ww) {
        return Cw._CustomShaderCodeProcessing[ww] ?? Cw._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ww) {
        this.options.name = ww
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
      set effect(ww) {
        this._drawWrapper.effect = ww
      }
      constructor(ww) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new ow.d(void 0, !0), this.onApplyObservable = new ow.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ww,
          name: ww.name || "effectWrapper",
          engine: ww.engine,
          uniforms: ww.uniforms || ww.uniformNames || [],
          uniformNames: void 0,
          samplers: ww.samplers || ww.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ww.attributeNames || ["position"],
          uniformBuffers: ww.uniformBuffers || [],
          defines: ww.defines || "",
          useShaderStore: ww.useShaderStore || !1,
          vertexUrl: ww.vertexUrl || ww.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ww.fragmentShader || "pass",
          indexParameters: ww.indexParameters,
          blockCompilation: ww.blockCompilation || !1,
          shaderLanguage: ww.shaderLanguage || 0,
          onCompiled: ww.onCompiled || void 0,
          extraInitializations: ww.extraInitializations || void 0,
          extraInitializationsAsync: ww.extraInitializationsAsync || void 0,
          useAsPostProcess: ww.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ww.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ww.vertexUrl || ww.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Ow.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const dw = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, dw, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sw = arguments.length > 2 ? arguments[2] : void 0,
          Kw = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Kw && this._importPromises.push(...Kw);
        const ow = this.options.engine.isWebGPU && !Cw.ForceGLSL;
        this._gatherImports(ow, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(ow && this._webGPUReady ? xw.e(398).then((() => xw(66585))) : xw.e(399).then((() => xw(66592)))), void 0 !== sw && sw(ow, this._importPromises), ow && this._webGPUReady && (this.options.shaderLanguage = 1), ww || this.updateEffect(dw)
      }
      updateEffect() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sw = arguments.length > 3 ? arguments[3] : void 0,
          Kw = arguments.length > 4 ? arguments[4] : void 0,
          ow = arguments.length > 5 ? arguments[5] : void 0,
          Ow = arguments.length > 6 ? arguments[6] : void 0,
          Ww = arguments.length > 7 ? arguments[7] : void 0;
        const Sw = Cw._GetShaderCodeProcessing(this.name);
        if (Sw?.defineCustomBindings) {
          const sw = dw?.slice() ?? [];
          sw.push(...this.options.uniforms);
          const Kw = xw?.slice() ?? [];
          Kw.push(...this.options.samplers), ww = Sw.defineCustomBindings(this.name, ww, sw, Kw), dw = sw, xw = Kw
        }
        this.options.defines = ww || "";
        const Hw = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let bw;
        bw = this.options.extraInitializationsAsync ? async () => {
          await (Hw?.()), await this.options.extraInitializationsAsync()
        }: Hw, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Ow ?? this._shaderPath.vertex,
          fragment: Ww ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: dw || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: xw || this.options.samplers,
          defines: null !== ww ? ww : "",
          fallbacks: null,
          onCompiled: Kw ?? this.options.onCompiled,
          onError: ow ?? null,
          indexParameters: sw || this.options.indexParameters,
          processCodeAfterIncludes: Sw?.processCodeAfterIncludes ? (ww, dw) => Sw.processCodeAfterIncludes(this.name, ww, dw) : null,
          processFinalCode: Sw?.processFinalCode ? (ww, dw) => Sw.processFinalCode(this.name, ww, dw) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: bw
        }, this.options.engine) : this._drawWrapper.effect = new vw.e(this._shaderPath, this.options.attributeNames, dw || this.options.uniforms, xw || this.options.samplerNames, this.options.engine, ww, void 0, Kw || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, bw), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ww && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Cw._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.RY().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Cw.ForceGLSL = !1, Cw._CustomShaderCodeProcessing = {}
  },
  55560: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw
    });
    var sw = xw(43924),
      Kw = xw(43944),
      ow = xw(43917),
      vw = xw(43933),
      Ow = xw(44008);
    class Ww {
      constructor(ww, dw, xw, sw) {
        this.name = ww, this.worldAxisForNormal = dw, this.worldAxisForFileX = xw, this.worldAxisForFileY = sw
      }
    }
    class Sw {
      static _NearestPow2Floor(ww) {
        return ww <= 1 ? 1 : 1 << Math.floor(Math.log2(ww))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ww) {
        if (!ww.isCube) return null;
        ww.Dxw()?.RY().flushFramebuffer();
        const dw = ww.getSize().width,
          xw = ww._sphericalPolynomialTargetSize,
          sw = xw > 0 ? this._NearestPow2Floor(xw) : 0,
          Kw = !ww.noMipmap && !0 === ww._texture?.generateMipMaps,
          ow = sw > 0 && sw < dw && Kw,
          vw = ow ? Math.max(0, Math.round(Math.log2(dw / sw))) : 0,
          Ow = ow ? Math.max(1, Math.floor(dw / Math.pow(2, vw))) : dw,
          Ww = ww.readPixels(0, vw, void 0, !1),
          Sw = ww.readPixels(1, vw, void 0, !1);
        let Cw, Hw;
        ww.isRenderTarget ? (Cw = ww.readPixels(3, vw, void 0, !1), Hw = ww.readPixels(2, vw, void 0, !1)) : (Cw = ww.readPixels(2, vw, void 0, !1), Hw = ww.readPixels(3, vw, void 0, !1));
        const bw = ww.readPixels(4, vw, void 0, !1),
          mw = ww.readPixels(5, vw, void 0, !1),
          Dw = ww.gammaSpace,
          Yw = sw > 0 && sw < dw && !ow;
        return new Promise((ww => {
          Promise.all([Sw, Ww, Cw, Hw, bw, mw]).then((xw => {
            let [Kw, ow, vw, Ww, Sw, Cw] = xw, Hw = Ow;
            if (Yw) {
              const ww = 4;
              Kw = this._DownsampleFace(Kw, dw, sw, ww), ow = this._DownsampleFace(ow, dw, sw, ww), vw = this._DownsampleFace(vw, dw, sw, ww), Ww = this._DownsampleFace(Ww, dw, sw, ww), Sw = this._DownsampleFace(Sw, dw, sw, ww), Cw = this._DownsampleFace(Cw, dw, sw, ww), Hw = sw
            }
            const bw = {
              size: Hw,
              right: ow,
              left: Kw,
              up: vw,
              down: Ww,
              front: Sw,
              back: Cw,
              format: 5,
              type: Kw instanceof Float32Array ? 1 : 0,
              gammaSpace: Dw
            };
            ww(this.ConvertCubeMapToSphericalPolynomial(bw))
          }))
        }))
      }
      static _AreaElement(ww, dw) {
        return Math.atan2(ww * dw, Math.sqrt(ww * ww + dw * dw + 1))
      }
      static _DownsampleFace(ww, dw, xw, sw) {
        const Kw = ww instanceof Float32Array ? ww : Float32Array.from(ww),
          ow = xw * xw * sw,
          vw = new Float32Array(ow),
          Ow = dw / xw,
          Ww = 1 / (Ow * Ow);
        for (let Cw = 0; Cw < xw; Cw++) {
          const ww = Math.floor(Cw * Ow),
            ow = Math.floor((Cw + 1) * Ow);
          for (let Sw = 0; Sw < xw; Sw++) {
            const Hw = Math.floor(Sw * Ow),
              bw = Math.floor((Sw + 1) * Ow),
              mw = (Cw * xw + Sw) * sw;
            for (let xw = 0; xw < sw; xw++) {
              let Ow = 0;
              for (let vw = ww; vw < ow; vw++)
                for (let ww = Hw; ww < bw; ww++) Ow += Kw[(vw * dw + ww) * sw + xw];
              vw[mw + xw] = Ow * Ww
            }
          }
        }
        if (ww instanceof Float32Array) return vw;
        const Sw = new(0, ww.constructor)(ow);
        for (let Cw = 0; Cw < ow; Cw++) Sw[Cw] = vw[Cw] + .5 | 0;
        return Sw
      }
      static ConvertCubeMapToSphericalPolynomial(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xw = dw > 0 ? this._NearestPow2Floor(dw) : 0;
        if (xw > 0 && ww.size > xw) {
          const dw = 5 === ww.format ? 4 : 3,
            sw = ["right", "left", "up", "down", "front", "back"],
            Kw = {};
          for (const ow of sw) Kw[ow] = this._DownsampleFace(ww[ow], ww.size, xw, dw);
          ww = {
            ...ww,
            ...Kw,
            size: xw
          }
        }
        const sw = new ow.c;
        let Ww = 0;
        const Sw = 2 / ww.size,
          Cw = Sw,
          Hw = .5 * Sw,
          bw = Hw - 1;
        for (let ow = 0; ow < 6; ow++) {
          const dw = this._FileFaces[ow],
            xw = ww[dw.name];
          let mw = bw;
          const Dw = 5 === ww.format ? 4 : 3;
          for (let ow = 0; ow < ww.size; ow++) {
            let Yw = bw;
            for (let Cw = 0; Cw < ww.size; Cw++) {
              const bw = dw.worldAxisForFileX.scale(Yw).add(dw.worldAxisForFileY.scale(mw)).add(dw.worldAxisForNormal);
              bw.normalize();
              const tw = this._AreaElement(Yw - Hw, mw - Hw) - this._AreaElement(Yw - Hw, mw + Hw) - this._AreaElement(Yw + Hw, mw - Hw) + this._AreaElement(Yw + Hw, mw + Hw);
              let Mw = xw[ow * ww.size * Dw + Cw * Dw + 0],
                nw = xw[ow * ww.size * Dw + Cw * Dw + 1],
                Vw = xw[ow * ww.size * Dw + Cw * Dw + 2];
              isNaN(Mw) && (Mw = 0), isNaN(nw) && (nw = 0), isNaN(Vw) && (Vw = 0), 0 === ww.type && (Mw /= 255, nw /= 255, Vw /= 255), ww.gammaSpace && (Mw = Math.pow((0, Kw.e)(Mw), vw.h), nw = Math.pow((0, Kw.e)(nw), vw.h), Vw = Math.pow((0, Kw.e)(Vw), vw.h));
              const Iw = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ww = Math.max(Mw, nw, Vw);
                if (ww > Iw) {
                  const dw = Iw / ww;
                  Mw *= dw, nw *= dw, Vw *= dw
                }
              } else Mw = (0, Kw.e)(Mw, 0, Iw), nw = (0, Kw.e)(nw, 0, Iw), Vw = (0, Kw.e)(Vw, 0, Iw);
              const Nw = new Ow.e(Mw, nw, Vw);
              sw.addLight(bw, Nw, tw), Ww += tw, Yw += Sw
            }
            mw += Cw
          }
        }
        const mw = 6 * (4 * Math.PI) / 6 / Ww;
        return sw.scaleInPlace(mw), sw.convertIncidentRadianceToIrradiance(), sw.convertIrradianceToLambertianRadiance(), ow.f.FromHarmonics(sw)
      }
    }
    Sw._FileFaces = [new Ww("right", new sw.q(1, 0, 0), new sw.q(0, 0, -1), new sw.q(0, -1, 0)), new Ww("left", new sw.q(-1, 0, 0), new sw.q(0, 0, 1), new sw.q(0, -1, 0)), new Ww("up", new sw.q(0, 1, 0), new sw.q(1, 0, 0), new sw.q(0, 0, 1)), new Ww("down", new sw.q(0, -1, 0), new sw.q(1, 0, 0), new sw.q(0, 0, -1)), new Ww("front", new sw.q(0, 0, 1), new sw.q(1, 0, 0), new sw.q(0, -1, 0)), new Ww("back", new sw.q(0, 0, -1), new sw.q(-1, 0, 0), new sw.q(0, -1, 0))], Sw.MAX_HDRI_VALUE = 4096, Sw.PRESERVE_CLAMPED_COLORS = !1
  },
  55610: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      Dispose: () => nw,
      DumpData: () => Mw,
      DumpDataAsync: () => tw,
      DumpFramebuffer: () => Yw,
      DumpTools: () => Vw,
      EncodeImageAsync: () => Dw,
      RegisterDumpTools: () => Nw
    });
    var sw = xw(43968),
      Kw = xw(55604),
      ow = xw(44048),
      vw = xw(43944),
      Ow = xw(43780),
      Ww = xw(43799),
      Sw = xw(44029),
      Cw = xw(43976);
    let Hw = null;
    async function bw() {
      return Hw || (Hw = async function() {
        const ww = Ow.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ww instanceof OffscreenCanvas && Ww.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: dw
        } = await Promise.resolve().then((() => xw(43783)));
        if (!dw.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const sw = new dw(ww, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Ow.d.Instances.pop(), Ow.d.OnEnginesDisposedObservable.add((ww => {
          sw && ww !== sw && !sw.cxw && 0 === Ow.d.Instances.length && nw()
        })), sw.getCaps().parallelShaderCompile = void 0;
        const ow = new Kw.b(sw),
          {
            passPixelShader: vw
          } = await xw.e(407).then((() => xw(66648))),
          Sw = new Kw.f({
            engine: sw,
            name: vw.name,
            fragmentShader: vw.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ww,
          dumpEngine: {
            engine: sw,
            renderer: ow,
            wrapper: Sw
          }
        }
      }()), await Hw
    }
    let mw = (() => {
      var ww;
      let dw, xw = [];
      return ww = class {
        static async EncodeImageAsync(ww, dw, xw, sw, Kw, vw) {
          const Ow = await bw(),
            Ww = Ow.dumpEngine;
          Ww.engine.setSize(dw, xw, !0);
          const Sw = Ww.engine.createRawTexture(ww, dw, xw, 5, !1, !Kw, 1);
          return Ww.renderer.setViewport(), Ww.renderer.applyEffectWrapper(Ww.wrapper), Ww.wrapper.effect._bindTexture("textureSampler", Sw), Ww.renderer.draw(), Sw.dispose(), await new Promise(((ww, dw) => {
            ow.d.ToBlob(Ow.canvas, (xw => {
              xw ? ww(xw) : dw(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), sw, vw)
          }))
        }
      }, (() => {
        const Kw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        dw = [Cw.f], (0, sw.h)(ww, null, dw, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ww => "EncodeImageAsync" in ww,
            get: ww => ww.EncodeImageAsync
          },
          metadata: Kw
        }, null, xw), Kw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kw
        }), (0, sw.j)(ww, xw)
      })(), ww
    })();
    const Dw = mw.EncodeImageAsync;
    async function Yw(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ow = arguments.length > 5 ? arguments[5] : void 0,
        vw = arguments.length > 6 ? arguments[6] : void 0;
      const Ow = await xw.readPixels(0, 0, ww, dw);
      Mw(ww, dw, new Uint8Array(Ow.buffer), sw, Kw, ow, !0, void 0, vw)
    }
    async function tw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Kw = arguments.length > 4 ? arguments[4] : void 0,
        Ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Hw = arguments.length > 7 ? arguments[7] : void 0;
      if (xw instanceof Float32Array) {
        const ww = new Uint8Array(xw.length);
        let dw = xw.length;
        for (; dw--;) {
          const sw = xw[dw];
          ww[dw] = Math.round(255 * (0, vw.e)(sw))
        }
        xw = ww
      }
      const bw = await mw.EncodeImageAsync(xw, ww, dw, sw, Ow, Hw);
      void 0 !== Kw && ow.d.DownloadBlob(bw, Kw), bw.type !== sw && Ww.d.Warn(`DumpData: The requested mimeType '${sw}' is not supported. The result has mimeType '${bw.type}' instead.`);
      const Dw = await bw.arrayBuffer();
      return Cw ? Dw : `data:${sw};base64,${(0,Sw.g)(Dw)}`
    }

    function Mw(ww, dw, xw, sw) {
      let Kw = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Kw || sw || (Kw = ""), tw(ww, dw, xw, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Kw, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ww => {
        sw && sw(ww)
      }))
    }

    function nw() {
      Hw && (Hw?.then((ww => {
        ww.canvas instanceof HTMLCanvasElement && ww.canvas.remove(), ww.dumpEngine && (ww.dumpEngine.engine.dispose(), ww.dumpEngine.renderer.dispose(), ww.dumpEngine.wrapper.dispose())
      })), Hw = null)
    }
    const Vw = {
      DumpData: Mw,
      DumpDataAsync: tw,
      DumpFramebuffer: Yw,
      Dispose: nw
    };
    let Iw = !1;

    function Nw() {
      if (Iw) return;
      Iw = !0;
      ow.d.DumpData = Mw, ow.d.DumpDataAsync = tw, ow.d.DumpFramebuffer = Yw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);