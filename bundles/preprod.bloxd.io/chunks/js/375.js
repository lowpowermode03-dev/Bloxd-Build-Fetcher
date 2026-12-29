export const id = 375;
export const ids = [375];
export const modules = {
  55687: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _ENVTextureLoader: () => uh
    });
    var xh = Bh(43839),
      Vh = Bh(43880),
      kh = Bh(43896),
      Oh = Bh(43872),
      vh = Bh(43736),
      Zh = Bh(43910),
      Rh = (Bh(43992), Bh(43917)),
      nh = Bh(44017),
      oh = Bh(43744),
      Wh = Bh(43755),
      Th = Bh(43923),
      Hh = Bh(43936),
      th = Bh(43903),
      fh = Bh(43803),
      Xh = Bh(55695);
    let Kh = (() => {
        var hh;
        let bh, kh, Oh, vh, Zh, Wh, fh, Kh, mh, lh, Ch, ih, Yh, Qh, Lh, ph, dh = [],
          Ih = [],
          Jh = [],
          Sh = [],
          ah = [],
          Nh = [],
          gh = [],
          Fh = [],
          sh = [],
          qh = [],
          zh = [],
          ch = [],
          Dh = [],
          jh = [],
          eh = [],
          Gh = [],
          yh = [],
          Ph = [],
          rh = [],
          Uh = [],
          Ah = [],
          Mh = [],
          Eh = [],
          uh = [],
          hb = [],
          bb = [],
          Bb = [],
          xb = [],
          Vb = [];
        return hh = class {
          static get ForceGLSL() {
            return Xh.e.ForceGLSL
          }
          static set ForceGLSL(hh) {
            Xh.e.ForceGLSL = hh
          }
          static RegisterShaderCodeProcessing(hh, bh) {
            Xh.e.RegisterShaderCodeProcessing(hh, bh)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(hh) {
            this._effectWrapper.name = hh
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(hh) {
            this._effectWrapper.alphaMode = hh
          }
          get samples() {
            return this._samples
          }
          set samples(hh) {
            this._samples = Math.min(hh, this._engine.getCaps().maxMSAASamples), this._textures.forEach((hh => {
              hh.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(hh) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), hh && (this._onActivateObserver = this.onActivateObservable.add(hh))
          }
          set onSizeChanged(hh) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(hh)
          }
          set onApply(hh) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(hh)
          }
          set onBeforeRender(hh) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(hh)
          }
          set onAfterRender(hh) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(hh)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(hh) {
            this._forcedOutputTexture = hh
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
          constructor(bh, Bh, xh, kh, Oh, vh) {
            let Zh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Wh = arguments.length > 7 ? arguments[7] : void 0,
              Th = arguments.length > 8 ? arguments[8] : void 0,
              Hh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              th = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              fh = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Kh = arguments.length > 12 ? arguments[12] : void 0,
              mh = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              lh = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Ch = arguments.length > 15 ? arguments[15] : void 0,
              ih = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Rh.j)(this, dh), null), this.uniqueId = (0, Rh.j)(this, Ih, void 0), this.width = ((0, Rh.j)(this, Jh), (0, Rh.j)(this, Sh, -1)), this.height = ((0, Rh.j)(this, ah), (0, Rh.j)(this, Nh, -1)), this.nodeMaterialSource = ((0, Rh.j)(this, gh), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Rh.j)(this, Fh, void 0), this.clearColor = ((0, Rh.j)(this, sh), (0, Rh.j)(this, qh, void 0)), this.autoClear = ((0, Rh.j)(this, zh), (0, Rh.j)(this, ch, !0)), this.forceAutoClearInAlphaMode = ((0, Rh.j)(this, Dh), (0, Rh.j)(this, jh, !1)), this.alphaConstants = ((0, Rh.j)(this, eh), (0, Rh.j)(this, Gh, void 0)), this.animations = ((0, Rh.j)(this, yh), []), this.enablePixelPerfectMode = (0, Rh.j)(this, Ph, !1), this.forceFullscreenViewport = ((0, Rh.j)(this, rh), (0, Rh.j)(this, Uh, !0)), this.inspectableCustomProperties = (0, Rh.j)(this, Ah), this.scaleMode = (0, Rh.j)(this, Mh, 1), this.alwaysForcePOT = ((0, Rh.j)(this, Eh), (0, Rh.j)(this, uh, !1)), this._samples = ((0, Rh.j)(this, hb), (0, Rh.j)(this, bb, 1)), this.adaptScaleToCurrentViewport = ((0, Rh.j)(this, Bb), (0, Rh.j)(this, xb, !1)), this.doNotSerialize = ((0, Rh.j)(this, Vb), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new nh.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Vh.k(1, 1), this._texelSize = Vh.k.Zero(), this.onActivateObservable = new oh.c, this.onSizeChangedObservable = new oh.c, this.onApplyObservable = new oh.c, this.onBeforeRenderObservable = new oh.c, this.onAfterRenderObservable = new oh.c, this.mBh = new oh.c, wh();
            let Yh, Qh = 1,
              Lh = null;
            if (xh && !Array.isArray(xh)) {
              const hh = xh;
              xh = hh.uniforms ?? null, kh = hh.samplers ?? null, Qh = hh.size ?? 1, vh = hh.camera ?? null, Zh = hh.samplingMode ?? 1, Wh = hh.engine, Th = hh.reusable, Hh = Array.isArray(hh.defines) ? hh.defines.join("\n") : hh.defines ?? null, th = hh.textureType ?? 0, fh = hh.vertexUrl ?? "postprocess", Kh = hh.indexParameters, mh = hh.blockCompilation ?? !1, lh = hh.textureFormat ?? 5, Ch = hh.shaderLanguage ?? 0, Lh = hh.uniformBuffers ?? null, ih = hh.extraInitializations, Yh = hh.effectWrapper
            } else Oh && (Qh = "number" === typeof Oh ? Oh : {
              width: Oh.width,
              height: Oh.height
            });
            if (this._useExistingThinPostProcess = !!Yh, this._effectWrapper = Yh ?? new Xh.e({
                name: bh,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Bh,
                engine: Wh || vh?.KBh().NK(),
                uniforms: xh,
                samplers: kh,
                uniformBuffers: Lh,
                defines: Hh,
                vertexUrl: fh,
                indexParameters: Kh,
                blockCompilation: !0,
                shaderLanguage: Ch,
                extraInitializations: void 0
              }), this.name = bh, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != vh ? (this._camera = vh, this._scene = vh.KBh(), vh.attachPostProcess(this), this._engine = this._scene.NK(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Wh && (this._engine = Wh, this._engine.postProcesses.push(this)), this._options = Qh, this.renderTargetSamplingMode = Zh || 1, this._reusable = Th || !1, this._textureType = th, this._textureFormat = lh, this._shaderLanguage = Ch || 0, this._samplers = kh || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Bh, this._vertexUrl = fh, this._parameters = xh || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Lh || [], this._indexParameters = Kh, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const bh = [];
              this._gatherImports(this._engine.isWebGPU && !hh.ForceGLSL, bh), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(mh, Hh, ih, bh)
            }
          }
          _gatherImports() {
            let hh = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? hh.push(Promise.all([Bh.e(398).then((() => Bh(66986)))])) : hh.push(Promise.all([Bh.e(399).then((() => Bh(66994)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          NK() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(hh) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = hh, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new nh.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              xh = arguments.length > 3 ? arguments[3] : void 0,
              Vh = arguments.length > 4 ? arguments[4] : void 0,
              kh = arguments.length > 5 ? arguments[5] : void 0,
              Oh = arguments.length > 6 ? arguments[6] : void 0,
              vh = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(hh, bh, Bh, xh, Vh, kh, Oh, vh), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Vh = 0; Vh < this._textureCache.length; Vh++)
              if (this._textureCache[Vh].texture.width === hh.width && this._textureCache[Vh].texture.height === hh.height && this._textureCache[Vh].postProcessChannel === Bh && this._textureCache[Vh].texture._generateDepthBuffer === bh.generateDepthBuffer && this._textureCache[Vh].texture.samples === bh.samples) return this._textureCache[Vh].texture;
            const xh = this._engine.createRenderTargetTexture(hh, bh);
            return this._textureCache.push({
              texture: xh,
              postProcessChannel: Bh,
              lastUsedRenderId: -1
            }), xh
          }
          _flushTextureCache() {
            const hh = this._renderId;
            for (let bh = this._textureCache.length - 1; bh >= 0; bh--)
              if (hh - this._textureCache[bh].lastUsedRenderId > 100) {
                let hh = !1;
                for (let Bh = 0; Bh < this._textures.length; Bh++)
                  if (this._textures.data[Bh] === this._textureCache[bh].texture) {
                    hh = !0;
                    break
                  } hh || (this._textureCache[bh].texture.dispose(), this._textureCache.splice(bh, 1))
              }
          }
          resize(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = hh, this.height = bh;
            let kh = null;
            if (Bh)
              for (let Zh = 0; Zh < Bh._postProcesses.length; Zh++)
                if (null !== Bh._postProcesses[Zh]) {
                  kh = Bh._postProcesses[Zh];
                  break
                } const Oh = {
                width: this.width,
                height: this.height
              },
              vh = {
                generateMipMaps: xh,
                generateDepthBuffer: Vh || kh === this,
                generateStencilBuffer: (Vh || kh === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Oh, vh, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Oh, vh, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let hh;
            if (this._shareOutputWithPostProcess) hh = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) hh = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let bh;
              hh = this.inputTexture;
              for (let Bh = 0; Bh < this._textureCache.length; Bh++)
                if (this._textureCache[Bh].texture === hh) {
                  bh = this._textureCache[Bh];
                  break
                } bh && (bh.lastUsedRenderId = this._renderId)
            }
            return hh
          }
          activate(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Bh = arguments.length > 2 ? arguments[2] : void 0;
            const Vh = null === hh || void 0 !== hh.cameraRigMode ? hh || this._camera : null,
              kh = Vh?.KBh() ?? hh,
              Oh = kh.NK(),
              vh = Oh.getCaps().maxTextureSize,
              Zh = (bh ? bh.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Rh = (bh ? bh.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let nh = this._options.width || Zh,
              oh = this._options.height || Rh;
            const Wh = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Th = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const hh = Oh.currentViewport;
                hh && (nh *= hh.width, oh *= hh.height)
              }(Wh || this.alwaysForcePOT) && (this._options.width || (nh = Oh.needPOTTextures ? (0, xh.e)(nh, vh, this.scaleMode) : nh), this._options.height || (oh = Oh.needPOTTextures ? (0, xh.e)(oh, vh, this.scaleMode) : oh)), this.width === nh && this.height === oh && (Th = this._getTarget()) || this.resize(nh, oh, Vh, Wh, Bh), this._textures.forEach((hh => {
                hh.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(hh, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Th || (Th = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Zh / nh, Rh / oh), this._engine.bindFramebuffer(Th, 0, Zh, Rh, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(Th, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Vh), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : kh.clearColor, kh._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Th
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
            let hh;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.NK().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), hh = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", hh?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let hh = this._textureCache.length - 1; hh >= 0; hh--) this._textureCache[hh].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(hh) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = hh.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(hh) {
            let bh;
            if (hh = hh || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (bh = this._parentContainer.postProcesses.indexOf(this), bh > -1 && this._parentContainer.postProcesses.splice(bh, 1), this._parentContainer = null), bh = this._engine.postProcesses.indexOf(this), -1 !== bh && this._engine.postProcesses.splice(bh, 1), this.mBh.notifyObservers(), hh) {
              if (hh.detachPostProcess(this), bh = hh._postProcesses.indexOf(this), 0 === bh && hh._postProcesses.length > 0) {
                const hh = this._camera._getFirstPostProcess();
                hh && hh.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const hh = Hh.d.Serialize(this),
              bh = this.getCamera() || this._scene && this._scene.activeCamera;
            return hh.customType = "BABYLON." + this.getClassName(), hh.cameraId = bh ? bh.id : null, hh.reusable = this._reusable, hh.textureType = this._textureType, hh.fragmentUrl = this._fragmentUrl, hh.parameters = this._parameters, hh.samplers = this._samplers, hh.uniformBuffers = this._uniformBuffers, hh.options = this._options, hh.defines = this._postProcessDefines, hh.textureFormat = this._textureFormat, hh.vertexUrl = this._vertexUrl, hh.indexParameters = this._indexParameters, hh
          }
          clone() {
            const bh = this.serialize();
            bh._engine = this._engine, bh.cameraId = null;
            const Bh = hh.Parse(bh, this._scene, "");
            return Bh ? (Bh.onActivateObservable = this.onActivateObservable.clone(), Bh.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Bh.onApplyObservable = this.onApplyObservable.clone(), Bh.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Bh.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Bh._prePassEffectConfiguration = this._prePassEffectConfiguration, Bh) : null
          }
          static Parse(hh, bh, Bh) {
            const xh = (0, th.d)(hh.customType);
            if (!xh || !xh._Parse) return null;
            const Vh = bh ? bh.getCameraById(hh.cameraId) : null;
            return xh._Parse(hh, Vh, bh, Bh)
          }
          static _Parse(bh, Bh, xh, Vh) {
            return Hh.d.Parse((() => new hh(bh.name, bh.fragmentUrl, bh.parameters, bh.samplers, bh.options, Bh, bh.renderTargetSamplingMode, bh._engine, bh.reusable, bh.defines, bh.textureType, bh.vertexUrl, bh.indexParameters, !1, bh.textureFormat)), bh, xh, Vh)
          }
        }, (() => {
          const Bh = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bh = [(0, Th.A)()], kh = [(0, Th.A)()], Oh = [(0, Th.A)()], vh = [(0, Th.A)()], Zh = [(0, Th.A)()], Wh = [(0, Th.i)()], fh = [(0, Th.A)()], Kh = [(0, Th.A)()], mh = [(0, Th.A)()], lh = [(0, Th.A)()], Ch = [(0, Th.A)()], ih = [(0, Th.A)()], Yh = [(0, Th.A)()], Qh = [(0, Th.A)()], Lh = [(0, Th.A)("samples")], ph = [(0, Th.A)()], (0, Rh.h)(hh, null, kh, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: hh => "name" in hh,
              get: hh => hh.name
            },
            metadata: Bh
          }, null, dh), (0, Rh.h)(hh, null, mh, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: hh => "alphaMode" in hh,
              get: hh => hh.alphaMode
            },
            metadata: Bh
          }, null, dh), (0, Rh.h)(null, null, bh, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: hh => "uniqueId" in hh,
              get: hh => hh.uniqueId,
              set: (hh, bh) => {
                hh.uniqueId = bh
              }
            },
            metadata: Bh
          }, Ih, Jh), (0, Rh.h)(null, null, Oh, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: hh => "width" in hh,
              get: hh => hh.width,
              set: (hh, bh) => {
                hh.width = bh
              }
            },
            metadata: Bh
          }, Sh, ah), (0, Rh.h)(null, null, vh, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: hh => "height" in hh,
              get: hh => hh.height,
              set: (hh, bh) => {
                hh.height = bh
              }
            },
            metadata: Bh
          }, Nh, gh), (0, Rh.h)(null, null, Zh, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: hh => "renderTargetSamplingMode" in hh,
              get: hh => hh.renderTargetSamplingMode,
              set: (hh, bh) => {
                hh.renderTargetSamplingMode = bh
              }
            },
            metadata: Bh
          }, Fh, sh), (0, Rh.h)(null, null, Wh, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: hh => "clearColor" in hh,
              get: hh => hh.clearColor,
              set: (hh, bh) => {
                hh.clearColor = bh
              }
            },
            metadata: Bh
          }, qh, zh), (0, Rh.h)(null, null, fh, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: hh => "autoClear" in hh,
              get: hh => hh.autoClear,
              set: (hh, bh) => {
                hh.autoClear = bh
              }
            },
            metadata: Bh
          }, ch, Dh), (0, Rh.h)(null, null, Kh, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: hh => "forceAutoClearInAlphaMode" in hh,
              get: hh => hh.forceAutoClearInAlphaMode,
              set: (hh, bh) => {
                hh.forceAutoClearInAlphaMode = bh
              }
            },
            metadata: Bh
          }, jh, eh), (0, Rh.h)(null, null, lh, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: hh => "alphaConstants" in hh,
              get: hh => hh.alphaConstants,
              set: (hh, bh) => {
                hh.alphaConstants = bh
              }
            },
            metadata: Bh
          }, Gh, yh), (0, Rh.h)(null, null, Ch, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: hh => "enablePixelPerfectMode" in hh,
              get: hh => hh.enablePixelPerfectMode,
              set: (hh, bh) => {
                hh.enablePixelPerfectMode = bh
              }
            },
            metadata: Bh
          }, Ph, rh), (0, Rh.h)(null, null, ih, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: hh => "forceFullscreenViewport" in hh,
              get: hh => hh.forceFullscreenViewport,
              set: (hh, bh) => {
                hh.forceFullscreenViewport = bh
              }
            },
            metadata: Bh
          }, Uh, Ah), (0, Rh.h)(null, null, Yh, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: hh => "scaleMode" in hh,
              get: hh => hh.scaleMode,
              set: (hh, bh) => {
                hh.scaleMode = bh
              }
            },
            metadata: Bh
          }, Mh, Eh), (0, Rh.h)(null, null, Qh, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: hh => "alwaysForcePOT" in hh,
              get: hh => hh.alwaysForcePOT,
              set: (hh, bh) => {
                hh.alwaysForcePOT = bh
              }
            },
            metadata: Bh
          }, uh, hb), (0, Rh.h)(null, null, Lh, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: hh => "_samples" in hh,
              get: hh => hh._samples,
              set: (hh, bh) => {
                hh._samples = bh
              }
            },
            metadata: Bh
          }, bb, Bb), (0, Rh.h)(null, null, ph, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: hh => "adaptScaleToCurrentViewport" in hh,
              get: hh => hh.adaptScaleToCurrentViewport,
              set: (hh, bh) => {
                hh.adaptScaleToCurrentViewport = bh
              }
            },
            metadata: Bh
          }, xb, Vb), Bh && Object.defineProperty(hh, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bh
          })
        })(), hh
      })(),
      mh = !1;

    function wh() {
      mh || (mh = !0, fh.e.prototype.setTextureFromPostProcess = function(hh, bh, Bh) {
        let xh = null;
        bh && (bh._forcedOutputTexture ? xh = bh._forcedOutputTexture : bh._textures.data[bh._currentRenderTextureInd] && (xh = bh._textures.data[bh._currentRenderTextureInd])), this._bindTexture(hh, xh?.texture ?? null, Bh)
      }, fh.e.prototype.setTextureFromPostProcessOutput = function(hh, bh, Bh) {
        this._bindTexture(hh, bh?._outputTexture?.texture ?? null, Bh)
      }, Wh.d.prototype.setTextureFromPostProcess = function(hh, bh) {
        this._engine.setTextureFromPostProcess(this._samplers[hh], bh, hh)
      }, Wh.d.prototype.setTextureFromPostProcessOutput = function(hh, bh) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[hh], bh, hh)
      }, (0, th.e)("BABYLON.PostProcess", Kh))
    }
    var lh = Bh(43759),
      Ch = Bh(55679),
      ih = Bh(44041),
      Yh = Bh(44026),
      Qh = Bh(44047),
      Lh = Bh(43890),
      ph = Bh(43799),
      dh = Bh(44093);
    class Ih {
      get renderList() {
        return this._renderList
      }
      set renderList(hh) {
        this._renderList !== hh && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), hh && (this._unObserveRenderList = (0, Lh.i)(hh, this._renderListHasChanged)), this._renderList = hh)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(hh) {
        hh !== this._disableImageProcessing && (this._disableImageProcessing = hh, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(hh) {
        this._disableDepthPrePass = hh, this._renderingManager.disableDepthPrePass = hh
      }
      get name() {
        return this._name
      }
      set name(hh) {
        if (this._name !== hh) {
          if (this._name = hh, this._sceneUBOs)
            for (let hh = 0; hh < this._sceneUBOs.length; ++hh) this._sceneUBOs[hh].name = `Scene ubo #${hh} for ${this.name}`;
          if (this._scene)
            for (let hh = 0; hh < this._renderPassIds.length; ++hh) {
              const bh = this._renderPassIds[hh];
              this._engine._renderPassNames[bh] = `${this._name}#${hh}`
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
      setMaterialForRendering(hh, bh) {
        let Bh;
        Bh = Array.isArray(hh) ? hh : [hh];
        for (let xh = 0; xh < Bh.length; ++xh)
          for (let hh = 0; hh < this.options.numPasses; ++hh) {
            let Vh = Bh[xh];
            Bh[xh].isAnInstance && (Vh = Bh[xh].sourceMesh), Vh.setMaterialForRenderPass(this._renderPassIds[hh], void 0 !== bh ? Array.isArray(bh) ? bh[hh] : bh : void 0)
          }
      }
      _freezeActiveMeshes(hh) {
        this._freezeActiveMeshesCancel = (0, ph.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, hh)
            for (let hh = 0; hh < this._activeMeshes.length; hh++) this._activeMeshes.data[hh]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((hh, bh) => {
          this._freezeActiveMeshesCancel = null, bh ? (lh.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), hh && lh.c.Error(hh)) : (lh.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), hh && (lh.c.Error(hh), hh.stack && lh.c.Error(hh.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let hh = 0; hh < this._activeMeshes.length; hh++) this._activeMeshes.data[hh]._unFreeze();
        this._isFrozen = !1
      }
      constructor(hh, bh, Bh) {
        this._unObserveRenderList = null, this._renderListHasChanged = (hh, bh) => {
          const Bh = this._renderList ? this._renderList.length : 0;
          if (0 === bh && Bh > 0 || 0 === Bh)
            for (const xh of this._scene.meshes) xh._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new oh.c, this.onAfterRenderObservable = new oh.c, this.onBeforeRenderingManagerRenderObservable = new oh.c, this.onAfterRenderingManagerRenderObservable = new oh.c, this.onInitRenderingObservable = new oh.c, this.onFinishRenderingObservable = new oh.c, this.onFastPathRenderObservable = new oh.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new nh.h(256), this._activeBoundingBoxes = new nh.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = hh, this._scene = bh, this._engine = this._scene.NK(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Bh
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Qh.d(bh), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const hh of this._scene.lights) hh.getTypeID() === dh.c.LIGHTTYPEID_CLUSTERED_CONTAINER && hh.isSupported && hh._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let hh = 0; hh < this.options.numPasses; ++hh) this._engine.releaseRenderPassId(this._renderPassIds[hh]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let hh = 0; hh < this.options.numPasses; ++hh) this._renderPassIds[hh] = this._engine.createRenderPassId(`${this.name}#${hh}`)
      }
      _createSceneUBO(hh, bh) {
        const Bh = this._scene.NK(),
          xh = new Yh.d(Bh, void 0, bh, hh, void 0, !1);
        return xh.addUniform("viewProjection", 16), bh && xh.addUniform("viewProjectionR", 16), xh.addUniform("view", 16), xh.addUniform("projection", 16), xh.addUniform("vEyePosition", 4), xh.addUniform("inverseProjection", 16), xh
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const hh = this._engine._currentRenderTarget,
          bh = !(!hh || !hh.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const hh = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${hh} for ${this.name}`, bh)), this._sceneUBOIsMultiview.push(bh)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== bh && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, bh), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = bh);
        const Bh = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Bh.unbindEffect(), Bh
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(hh) {
        this._refreshRate = hh, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(hh, bh) {
        this.prepareRenderList(), this.initRender(hh, bh);
        const Bh = this._checkReadiness();
        return this.finishRender(), Bh
      }
      prepareRenderList() {
        const hh = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let bh = 0; bh < this._waitingRenderList.length; bh++) {
              const Bh = this._waitingRenderList[bh],
                xh = hh.getMeshById(Bh);
              xh && this.renderList.push(xh)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const hh = this._scene.meshes;
          for (let bh = 0; bh < hh.length; bh++) {
            const Bh = hh[bh];
            this.renderListPredicate(Bh) && this.renderList.push(Bh)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(hh, bh) {
        const Bh = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Bh && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Bh.getViewMatrix(), Bh.getProjectionMatrix(!0)), this._scene._activeCamera = Bh, this._engine.setViewport(Bh.rigParent ? Bh.rigParent.viewport : Bh.viewport, hh, bh)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const hh = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (hh.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), hh._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== hh.activeCamera && hh.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), hh.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[hh], this.onBeforeRenderObservable.notifyObservers(hh);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(hh);
        else {
          const bh = this._prepareRenderingManager(hh),
            Bh = this._scene.getOutlineRenderer?.(),
            xh = Bh?.enabled;
          Bh && (Bh.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(hh), this._renderingManager.render(this.customRenderFunction, bh, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(hh), Bh && (Bh.enabled = xh)
        }
        bh || this.onAfterRenderObservable.notifyObservers(hh), this._engine.currentRenderPassId = Bh
      }
      _checkReadiness() {
        const hh = this._scene,
          bh = this._engine.currentRenderPassId;
        let Bh = !0;
        hh.getViewMatrix() || hh.updateTransformMatrix();
        const xh = this.options.numPasses;
        for (let Vh = 0; Vh < xh && Bh; Vh++) {
          const bh = this.renderList ? this.renderList : hh.frameGraph ? hh.meshes : hh.getActiveMeshes().data,
            kh = this.renderList || hh.frameGraph ? bh.length : hh.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Vh], this.onBeforeRenderObservable.notifyObservers(Vh);
          let Oh = null,
            vh = kh;
          this.getCustomRenderList && (Oh = this.getCustomRenderList(Vh, bh, kh), Oh && (vh = Oh.length)), Oh || (Oh = bh), this.options.doNotChangeAspectRatio || hh.updateTransformMatrix(!0);
          for (let hh = 0; hh < vh && Bh; ++hh) {
            const bh = Oh[hh];
            if (!bh.isEnabled() || bh.isBlocked || !bh.isVisible || !bh.wBh) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(bh, this.refreshRate, !0)) {
                Bh = !1;
                continue
              }
            } else if (!bh.isReady(!0)) {
              Bh = !1;
              continue
            }
            let xh = bh._edgesRenderer,
              Vh = bh.hasThinInstances;
            if (bh.isAnInstance) {
              const hh = bh.sourceMesh;
              hh.edgesShareWithInstances && hh._edgesRenderer?.isEnabled && (xh = hh._edgesRenderer, Vh = !0)
            } else bh.hasInstances && bh.edgesShareWithInstances && (Vh = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && xh?.isEnabled && (xh.isReady(Vh) || (Bh = !1))
          }
          if (this.renderParticles && hh.particlesEnabled) {
            const bh = this.particleSystemList || hh.particleSystems;
            for (const hh of bh) hh.isReady() || (Bh = !1)
          }
          if (this.renderSprites && hh.spritesEnabled) {
            const bh = this.spriteManagerList || hh.spriteManagers;
            if (bh)
              for (const xh of bh) hh.activeCamera && 0 === (xh.layerMask & hh.activeCamera.layerMask) || xh.isReady && !xh.isReady() && (Bh = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Vh), xh > 1 && (hh.incrementRenderId(), hh.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = bh, Bh
      }
      _prepareRenderingManager() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this._scene;
        let xh, Vh, kh = null;
        const Oh = this.renderList ? this.renderList : Bh.frameGraph ? Bh.meshes : Bh.getActiveMeshes().data,
          vh = this.renderList || Bh.frameGraph ? Oh.length : Bh.getActiveMeshes().length;
        if (this.getCustomRenderList && (kh = this.getCustomRenderList(hh, Oh, vh)), kh) xh = kh.length, Vh = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !bh && !this._engine.isWebGPU) return Oh;
          this._defaultRenderListPrepared = !0, kh = Oh, xh = vh, Vh = !this.renderList || this.forceLayerMaskCheck
        }
        const Zh = Bh.activeCamera,
          Rh = this.cameraForLOD ?? Zh,
          nh = Bh.getBoundingBoxRenderer?.();
        if (Bh._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && nh) {
            nh.reset();
            for (let hh = 0; hh < this._activeBoundingBoxes.length; hh++) {
              const bh = this._activeBoundingBoxes.data[hh];
              nh.renderList.push(bh)
            }
          }
          return kh
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), nh && nh.reset(), this.renderMeshes) {
          const hh = Bh.getRenderId(),
            bh = Bh.getFrameId();
          for (let Oh = 0; Oh < xh; Oh++) {
            const xh = kh[Oh];
            if (xh && !xh.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(xh, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!xh.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let kh, Oh;
              if (Rh) {
                const hh = xh._internalAbstractMeshDataInfo._currentLOD.get(Rh);
                hh && hh[1] === bh ? kh = hh[0] : (kh = Bh.customLODSelector ? Bh.customLODSelector(xh, Rh) : xh.getLOD(Rh), hh ? (hh[0] = kh, hh[1] = bh) : xh._internalAbstractMeshDataInfo._currentLOD.set(Rh, [kh, bh]))
              } else kh = xh;
              if (!kh) continue;
              if (kh !== xh && 0 !== kh.billboardMode && kh.computeWorldMatrix(), kh._preActivateForIntermediateRendering(hh), Oh = !(!Vh || !Zh) && 0 === (xh.layerMask & Zh.layerMask), xh.isEnabled() && xh.isVisible && xh.wBh && !Oh) {
                if (this._activeMeshes.push(xh), kh._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, kh !== xh && kh._activate(hh, !0), this.enableBoundingBoxRendering && nh && nh._preActiveMesh(xh), xh._activate(hh, !0) && xh.wBh.length) {
                  xh.isAnInstance ? xh._internalAbstractMeshDataInfo._actAsRegularMesh && (kh = xh) : kh._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, kh._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Bh._prepareSkeleton(kh);
                  for (let hh = 0; hh < kh.wBh.length; hh++) {
                    const bh = kh.wBh[hh];
                    this.enableBoundingBoxRendering && nh && nh._evaluateSubMesh(xh, bh), this._renderingManager.dispatch(bh, kh)
                  }
                }
                xh._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && nh && bh)
          for (let oh = 0; oh < nh.renderList.length; oh++) {
            const hh = nh.renderList.data[oh];
            this._activeBoundingBoxes.push(hh)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const hh = this.particleSystemList || Bh.particleSystems;
          for (let bh = 0; bh < hh.length; bh++) {
            const Bh = hh[bh],
              xh = Bh.emitter;
            Bh.isStarted() && xh && (!xh.position || xh.isEnabled()) && this._renderingManager.dispatchParticles(Bh)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return kh
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(hh, bh, Bh, xh)
      }
      setRenderingAutoClearDepthStencil(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(hh, bh, Bh, xh), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const hh = new Ih(this.name, this._scene, this.options);
        return this.renderList && (hh.renderList = this.renderList.slice(0)), hh
      }
      dispose() {
        const hh = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          bh = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Bh = 0; Bh < bh; Bh++) {
          const bh = hh[Bh];
          bh && void 0 !== bh.getMaterialForRenderPass(this.renderPassId) && bh.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Bh of this._sceneUBOs) Bh.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Ih.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Ih.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Ih.REFRESHRATE_RENDER_ONCE = 0, Ih.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Ih.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Jh = Bh(43788);
    class Sh extends Ch.b {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(hh) {
        this._objectRenderer.renderListPredicate = hh
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(hh) {
        this._objectRenderer.renderList = hh
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(hh) {
        this._objectRenderer.particleSystemList = hh
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(hh) {
        this._objectRenderer.getCustomRenderList = hh
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(hh) {
        this._objectRenderer.renderParticles = hh
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(hh) {
        this._objectRenderer.renderSprites = hh
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(hh) {
        this._objectRenderer.enableBoundingBoxRendering = hh
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(hh) {
        this._objectRenderer.enableOutlineRendering = hh
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(hh) {
        this._objectRenderer.forceLayerMaskCheck = hh
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(hh) {
        this._objectRenderer.activeCamera = hh
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(hh) {
        this._objectRenderer.cameraForLOD = hh
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(hh) {
        this._objectRenderer.disableImageProcessing = hh
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(hh) {
        this._objectRenderer.customIsReadyFunction = hh
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(hh) {
        this._objectRenderer.customRenderFunction = hh
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(hh) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(hh)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(hh) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(hh)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(hh) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(hh)
      }
      set onClear(hh) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(hh)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(hh) {
        this._objectRenderer._waitingRenderList = hh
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
      setMaterialForRendering(hh, bh) {
        this._objectRenderer.setMaterialForRendering(hh, bh)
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
      set boundingBoxSize(hh) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(hh)) return;
        this._boundingBoxSize = hh;
        const bh = this.KBh();
        bh && bh.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(hh, bh, Bh) {
        let xh, kh, Oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Rh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          nh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ch.b.TRILINEAR_SAMPLINGMODE,
          Wh = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Th = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Hh = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          th = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          fh = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Xh = arguments.length > 13 ? arguments[13] : void 0,
          Kh = arguments.length > 14 ? arguments[14] : void 0,
          mh = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          wh = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          ih = !0,
          Yh = !1;
        if ("object" === typeof Oh) {
          const hh = Oh;
          Oh = !!hh.generateMipMaps, vh = hh.doNotChangeAspectRatio ?? !0, Zh = hh.type ?? 0, Rh = !!hh.isCube, nh = hh.samplingMode ?? Ch.b.TRILINEAR_SAMPLINGMODE, Wh = hh.generateDepthBuffer ?? !0, Th = !!hh.generateStencilBuffer, Hh = !!hh.isMulti, th = hh.format ?? 5, fh = !!hh.delayAllocation, Xh = hh.samples, Kh = hh.creationFlags, mh = !!hh.noColorAttachment, wh = !!hh.useSRGBBuffer, xh = hh.colorAttachment, ih = hh.gammaSpace ?? ih, kh = hh.existingObjectRenderer, Yh = !!hh.enableClusteredLights
        }
        if (super(null, Bh, !Oh, void 0, nh, void 0, void 0, void 0, void 0, th), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new oh.c, this.onAfterUnbindObservable = new oh.c, this.onClearObservable = new oh.c, this.onResizeObservable = new oh.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Vh.l.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Bh = this.KBh())) return;
        const Qh = this.KBh().NK();
        this._gammaSpace = ih, this._coordinatesMode = Ch.b.PROJECTION_MODE, this.name = hh, this.isRenderTarget = !0, this._initialSizeParameter = bh, this._dontDisposeObjectRenderer = !!kh, this._processSizeParameter(bh), this._objectRenderer = kh ?? new Ih(hh, Bh, {
          numPasses: Rh ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: vh,
          enableClusteredLights: Yh
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const hh = this._scene;
          if (!this._disableEngineStages)
            for (const bh of hh._beforeRenderTargetClearStage) bh.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Qh) : this.skipInitialClear || Qh.clear(this.clearColor ?? hh.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || hh.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const bh of hh._beforeRenderTargetDrawStage) bh.action(this, this._currentFaceIndex, this._currentLayer);
          Qh._debugPushGroup && Qh._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Qh._debugPopGroup && Qh._debugPopGroup(), !this._disableEngineStages)
            for (const bh of this._scene._afterRenderTargetDrawStage) bh.action(this, this._currentFaceIndex, this._currentLayer);
          const hh = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const bh of this._scene._afterRenderTargetPostProcessStage) bh.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = hh), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Qh) : lh.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Qh) : this.skipInitialClear || Qh.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Qh.onResizeObservable.add((() => {})), this._generateMipMaps = !!Oh, this._doNotChangeAspectRatio = vh, Hh || (this._renderTargetOptions = {
          generateMipMaps: Oh,
          type: Zh,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Wh,
          generateStencilBuffer: Th,
          samples: Xh,
          creationFlags: Kh,
          noColorAttachment: mh,
          useSRGBBuffer: wh,
          colorAttachment: xh,
          label: this.name
        }, this.samplingMode === Ch.b.NEAREST_SAMPLINGMODE && (this.wrapU = Ch.b.CLAMP_ADDRESSMODE, this.wrapV = Ch.b.CLAMP_ADDRESSMODE), fh || (Rh ? (this._renderTarget = Bh.NK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Ch.b.INVCUBIC_MODE, this._textureMatrix = Vh.d.Identity()) : this._renderTarget = Bh.NK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Xh && (this.samples = Xh)))
      }
      createDepthStencilTexture() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          kh = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(hh, bh, Bh, xh, Vh, kh)
      }
      _processSizeParameter(hh) {
        if (hh.ratio) {
          this._sizeRatio = hh.ratio;
          const bh = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(bh.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(bh.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = hh
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(hh) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(hh))
      }
      addPostProcess(hh) {
        if (!this._postProcessManager) {
          const hh = this.KBh();
          if (!hh) return;
          this._postProcessManager = new ih.d(hh), this._postProcesses = new Array
        }
        this._postProcesses.push(hh), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (hh)
            for (const hh of this._postProcesses) hh.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(hh) {
        if (!this._postProcesses) return;
        const bh = this._postProcesses.indexOf(hh); - 1 !== bh && (this._postProcesses.splice(bh, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(hh) {
        this._objectRenderer.refreshRate = hh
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
        const hh = this._size.layers;
        if (hh) return hh;
        const bh = this._size.depth;
        return bh || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(hh) {
        const bh = Math.max(1, this.getRenderSize() * hh);
        this.resize(bh)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(hh) {
        const bh = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Bh = this.KBh();
        Bh && (this._processSizeParameter(hh), this._renderTarget = bh ? Bh.NK().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Bh.NK().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(hh, bh)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Bh(55698))).then((hh => this._dumpTools = hh))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const hh = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), hh
      }
      _render() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = this.KBh();
        if (!Bh) return;
        void 0 !== this.useCameraPostProcesses && (hh = this.useCameraPostProcesses);
        const xh = Bh.NK();
        if (xh._debugPushGroup && xh._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Vh = 0; Vh < 6; Vh++) this._renderToTarget(Vh, hh, bh), Bh.incrementRenderId(), Bh.resetCachedMaterial();
          else this._renderToTarget(0, hh, bh);
        else
          for (let Vh = 0; Vh < this.getRenderLayers(); Vh++) this._renderToTarget(0, hh, bh, Vh), Bh.incrementRenderId(), Bh.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), xh._debugPopGroup && xh._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(hh, bh) {
        const Bh = hh * bh,
          Vh = (0, xh.n)(Bh + 16384 / (128 + Bh));
        return Math.min((0, xh.c)(hh), Vh)
      }
      _bindFrameBuffer() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bh = this.KBh();
        if (!Bh) return;
        const xh = Bh.NK();
        this._renderTarget && xh.bindFramebuffer(this._renderTarget, this.isCube ? hh : void 0, void 0, void 0, this.ignoreCameraViewport, 0, bh)
      }
      _unbindFrameBuffer(hh, bh) {
        this._renderTarget && hh.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(bh)
        }))
      }
      _prepareFrame(hh, bh, Bh, xh) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(bh, Bh) : xh && hh.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(bh, Bh)
      }
      _renderToTarget(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vh = this.KBh();
        if (!Vh) return;
        const kh = Vh.NK();
        this._currentFaceIndex = hh, this._currentLayer = xh, this._currentUseCameraPostProcess = bh, this._currentDumpForDebug = Bh, this._prepareFrame(Vh, hh, xh, bh), this._objectRenderer.render(hh + xh, !0), this._unbindFrameBuffer(kh, hh), this._texture && this.isCube && 5 === hh && kh.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(hh, bh, Bh, xh)
      }
      setRenderingAutoClearDepthStencil(hh, bh) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(hh, bh)
      }
      clone() {
        const hh = this.getSize(),
          bh = new Sh(this.name, hh, this.KBh(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return bh.hasAlpha = this.hasAlpha, bh.level = this.level, bh.coordinatesMode = this.coordinatesMode, this.renderList && (bh.renderList = this.renderList.slice(0)), bh
      }
      serialize() {
        if (!this.name) return null;
        const hh = super.serialize();
        if (hh.renderTargetSize = this.getRenderSize(), hh.renderList = [], this.renderList)
          for (let bh = 0; bh < this.renderList.length; bh++) hh.renderList.push(this.renderList[bh].id);
        return hh
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.KBh().NK().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const hh = this.KBh();
        if (!hh) return;
        let bh = hh.customRenderTargets.indexOf(this);
        bh >= 0 && hh.customRenderTargets.splice(bh, 1);
        for (const Bh of hh.cameras) bh = Bh.customRenderTargets.indexOf(this), bh >= 0 && Bh.customRenderTargets.splice(bh, 1);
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
    Sh.REFRESHRATE_RENDER_ONCE = Ih.REFRESHRATE_RENDER_ONCE, Sh.REFRESHRATE_RENDER_ONEVERYFRAME = Ih.REFRESHRATE_RENDER_ONEVERYFRAME, Sh.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Ih.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Sh.prototype, "noPrePassRenderer") || Object.defineProperty(Sh.prototype, "noPrePassRenderer", (0, Jh.i)("RenderTargetTexture", "noPrePassRenderer"));
    var ah = Bh(43747);
    class Nh extends Xh.e {
      _gatherImports(hh, bh) {
        hh ? (this._webGPUReady = !0, bh.push(Promise.all([Bh.e(406).then((() => Bh(67040)))]))) : bh.push(Promise.all([Bh.e(407).then((() => Bh(67049)))])), super._gatherImports(hh, bh)
      }
      constructor(hh) {
        let bh = arguments.length > 2 ? arguments[2] : void 0;
        const Bh = {
          name: hh,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ah.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Nh.FragmentUrl,
          ...bh
        };
        Bh.engine || (Bh.engine = ah.e.LastCreatedEngine), super(Bh)
      }
    }
    Nh.FragmentUrl = "pass";
    class gh extends Xh.e {
      _gatherImports(hh, bh) {
        hh ? (this._webGPUReady = !0, bh.push(Promise.all([Bh.e(408).then((() => Bh(67052)))]))) : bh.push(Promise.all([Bh.e(409).then((() => Bh(67060)))])), super._gatherImports(hh, bh)
      }
      constructor(hh) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: hh,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ah.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: gh.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(hh) {
        if (!(hh < 0 || hh > 5)) switch (this._face = hh, this._face) {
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
    gh.FragmentUrl = "passCube";
    (() => {
      var hh;
      let bh, Bh = Kh,
        xh = [];
      hh = class extends Bh {
        get face() {
          return this._effectWrapper.face
        }
        set face(hh) {
          this._effectWrapper.face = hh
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(hh, bh) {
          let Bh = arguments.length > 4 ? arguments[4] : void 0;
          const Vh = {
            size: "number" === typeof bh ? bh : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Bh,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...bh
          };
          super(hh, Nh.FragmentUrl, {
            effectWrapper: "number" !== typeof bh && bh.effectWrapper ? void 0 : new gh(hh, Bh, Vh),
            ...Vh
          }), (0, Rh.j)(this, xh)
        }
        static _Parse(bh, Bh, xh, Vh) {
          return Hh.d.Parse((() => new hh(bh.name, bh.options, Bh, bh.renderTargetSamplingMode, bh._engine, bh.reusable)), bh, xh, Vh)
        }
      }, (() => {
        const Vh = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bh[Symbol.metadata] ?? null) : void 0;
        bh = [(0, Th.A)()], (0, Rh.h)(hh, null, bh, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: hh => "face" in hh,
            get: hh => hh.face
          },
          metadata: Vh
        }, null, xh), Vh && Object.defineProperty(hh, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vh
        })
      })()
    })();
    var Fh = Bh(43980);
    Fh.j, Fh.e;
    Bh(55698);
    var sh = Bh(43977);
    const qh = "image/png",
      zh = [134, 22, 135, 150, 246, 214, 150, 54];

    function ch(hh) {
      const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
      let Bh = 0;
      for (let Oh = 0; Oh < zh.length; Oh++)
        if (bh.getUint8(Bh++) !== zh[Oh]) return lh.c.Error("Not a babylon environment map"), null;
      let xh, Vh = "";
      for (; xh = bh.getUint8(Bh++);) Vh += String.fromCharCode(xh);
      let kh = JSON.parse(Vh);
      return kh = Dh(kh), kh.binaryDataPosition = Bh, kh.specular && (kh.specular.lodGenerationScale = kh.specular.lodGenerationScale || .8), kh
    }

    function Dh(hh) {
      if (hh.version > 2) throw new Error(`Unsupported babylon environment map version "${hh.version}". Latest supported version is "2".`);
      return 2 === hh.version ? hh : hh = {
        ...hh,
        version: 2,
        imageType: qh
      }
    }

    function jh(hh, bh) {
      const Bh = (bh = Dh(bh)).specular;
      let xh = Math.log2(bh.width);
      if (xh = Math.round(xh) + 1, Bh.mipmaps.length !== 6 * xh) throw new Error(`Unsupported specular mipmaps number "${Bh.mipmaps.length}"`);
      const Vh = new Array(xh);
      for (let kh = 0; kh < xh; kh++) {
        Vh[kh] = new Array(6);
        for (let xh = 0; xh < 6; xh++) {
          const Oh = Bh.mipmaps[6 * kh + xh];
          Vh[kh][xh] = new Uint8Array(hh.buffer, hh.byteOffset + bh.binaryDataPosition + Oh.position, Oh.length)
        }
      }
      return Vh
    }

    function eh(hh, bh) {
      bh = Dh(bh);
      const Bh = new Array(6),
        xh = bh.irradiance?.irradianceTexture;
      if (xh) {
        if (6 !== xh.faces.length) throw new Error(`Incorrect irradiance texture faces number "${xh.faces.length}"`);
        for (let Vh = 0; Vh < 6; Vh++) {
          const kh = xh.faces[Vh];
          Bh[Vh] = new Uint8Array(hh.buffer, hh.byteOffset + bh.binaryDataPosition + kh.position, kh.length)
        }
      }
      return Bh
    }

    function Gh(hh, bh, Bh) {
      const xh = (Bh = Dh(Bh)).specular;
      if (!xh) return Promise.resolve([]);
      hh._lodGenerationScale = xh.lodGenerationScale;
      const kh = [],
        Oh = jh(bh, Bh);
      kh.push(Ph(hh, Oh, Bh.imageType));
      const vh = Bh.irradiance?.irradianceTexture;
      if (vh) {
        const xh = eh(bh, Bh);
        let Oh = null;
        Bh.irradiance?.irradianceTexture?.dominantDirection && (Oh = Vh.l.FromArray(Bh.irradiance.irradianceTexture.dominantDirection)), kh.push(rh(hh, xh, vh.size, Bh.imageType, Oh))
      }
      return Promise.all(kh)
    }
    async function yh(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh) {
      return await new Promise(((oh, Wh) => {
        if (Bh) {
          const Bh = bh.createTexture(null, !0, !0, null, 1, null, (hh => {
            Wh(hh)
          }), hh);
          xh?.onEffectCreatedObservable.addOnce((vh => {
            vh.executeWhenCompiled((() => {
              xh.externalTextureSamplerBinding = !0, xh.onApply = xh => {
                xh._bindTexture("textureSampler", Bh), xh.setFloat2("scale", 1, bh._features.needsInvertingBitmap && hh instanceof ImageBitmap ? -1 : 1)
              }, bh.scenes.length && (bh.scenes[0].postProcessManager.directRender([xh], Rh, !0, kh, Oh), bh.restoreDefaultFramebuffer(), Bh.dispose(), URL.revokeObjectURL(Vh), oh())
            }))
          }))
        } else {
          if (bh._uploadImageToTexture(nh, hh, kh, Oh), vh) {
            const Bh = Zh[Oh];
            Bh && bh._uploadImageToTexture(Bh._texture, hh, kh, 0)
          }
          oh()
        }
      }))
    }
    async function Ph(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qh;
      const xh = hh.NK();
      hh.format = 5, hh.type = 0, hh.generateMipMaps = !0, hh._cachedAnisotropicFilteringLevel = null, xh.updateTextureSamplingMode(3, hh), await Uh(hh, bh, !0, Bh), hh.isReady = !0
    }
    async function rh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qh,
        Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const kh = hh.NK(),
        Oh = new vh.c(kh, 5),
        Rh = new Zh.c(kh, Oh);
      hh._irradianceTexture = Rh, Rh._dominantDirection = Vh, Oh.isCube = !0, Oh.format = 5, Oh.type = 0, Oh.generateMipMaps = !0, Oh._cachedAnisotropicFilteringLevel = null, Oh.generateMipMaps = !0, Oh.width = Bh, Oh.height = Bh, kh.updateTextureSamplingMode(3, Oh), await Uh(Oh, [bh], !1, xh), kh.generateMipMapsForCubemap(Oh), Oh.isReady = !0
    }
    async function Uh(hh, bh, Vh) {
      let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qh;
      if (!(0, xh.h)(hh.width)) throw new Error("Texture size must be a power of two");
      const Rh = (0, kh.d)(hh.width) + 1,
        nh = hh.NK();
      let oh = !1,
        Wh = !1,
        Th = null,
        Hh = null,
        th = null;
      const fh = nh.getCaps();
      fh.textureLOD ? nh._features.supportRenderAndCopyToLodForFloatTextures ? fh.textureHalfFloatRender && fh.textureHalfFloatLinearFiltering ? (oh = !0, hh.type = 2) : fh.textureFloatRender && fh.textureFloatLinearFiltering && (oh = !0, hh.type = 1) : oh = !1 : (oh = !1, Wh = Vh);
      let Xh = 0;
      if (oh) nh.isWebGPU ? (Xh = 1, await Bh.e(391).then((() => Bh(66979)))) : await Bh.e(385).then((() => Bh(66983))), Th = new Kh("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, nh, !1, void 0, hh.type, void 0, null, !1, void 0, Xh), hh._isRGBD = !1, hh.invertY = !1, Hh = nh.createRenderTargetCubeTexture(hh.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: hh.type,
        format: 5
      });
      else if (hh._isRGBD = !0, hh.invertY = !0, Wh) {
        const bh = 3;
        th = {};
        const Bh = hh._lodGenerationScale,
          xh = hh._lodGenerationOffset;
        for (let Vh = 0; Vh < bh; Vh++) {
          const kh = (Rh - 1) * Bh + xh,
            Oh = xh + (kh - xh) * (1 - Vh / (bh - 1)),
            oh = Math.round(Math.min(Math.max(Oh, 0), kh)),
            Wh = new vh.c(nh, 2);
          Wh.isCube = !0, Wh.invertY = !0, Wh.generateMipMaps = !1, nh.updateTextureSamplingMode(2, Wh);
          const Th = new Zh.c(null);
          switch (Th._isCube = !0, Th._texture = Wh, th[oh] = Th, Vh) {
            case 0:
              hh._lodTextureLow = Th;
              break;
            case 1:
              hh._lodTextureMid = Th;
              break;
            case 2:
              hh._lodTextureHigh = Th
          }
        }
      }
      const mh = [];
      for (let Bh = 0; Bh < bh.length; Bh++)
        for (let xh = 0; xh < 6; xh++) {
          const Vh = bh[Bh][xh],
            kh = (0, sh.h)(Vh),
            vh = new Blob([kh], {
              type: Oh
            }),
            Zh = URL.createObjectURL(vh);
          let Rh;
          if (nh._features.forceBitmapOverHTMLImageElement) Rh = nh.createImageBitmap(vh, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async bh => await yh(bh, nh, oh, Th, Zh, xh, Bh, Wh, th, Hh, hh)));
          else {
            const bh = new Image;
            bh.src = Zh, Rh = new Promise(((Vh, kh) => {
              bh.onload = () => {
                yh(bh, nh, oh, Th, Zh, xh, Bh, Wh, th, Hh, hh).then((() => Vh())).catch((hh => {
                  kh(hh)
                }))
              }, bh.onerror = hh => {
                kh(hh)
              }
            }))
          }
          mh.push(Rh)
        }
      if (await Promise.all(mh), bh.length < Rh) {
        let Bh;
        const xh = Math.pow(2, Rh - 1 - bh.length),
          Vh = xh * xh * 4;
        switch (hh.type) {
          case 0:
            Bh = new Uint8Array(Vh);
            break;
          case 2:
            Bh = new Uint16Array(Vh);
            break;
          case 1:
            Bh = new Float32Array(Vh)
        }
        for (let kh = bh.length; kh < Rh; kh++)
          for (let bh = 0; bh < 6; bh++) nh._uploadArrayBufferViewToTexture(Hh?.texture || hh, Bh, bh, kh)
      }
      if (Hh) {
        const bh = hh._irradianceTexture;
        hh._irradianceTexture = null, nh._releaseTexture(hh), Hh._swapAndDie(hh), hh._irradianceTexture = bh
      }
      Th && Th.dispose(), Wh && (hh._lodTextureHigh && hh._lodTextureHigh._texture && (hh._lodTextureHigh._texture.isReady = !0), hh._lodTextureMid && hh._lodTextureMid._texture && (hh._lodTextureMid._texture.isReady = !0), hh._lodTextureLow && hh._lodTextureLow._texture && (hh._lodTextureLow._texture.isReady = !0))
    }

    function Ah(hh, bh) {
      const Bh = (bh = Dh(bh)).irradiance;
      if (!Bh) return;
      const xh = new Oh.d;
      Vh.l.FromArrayToRef(Bh.x, 0, xh.x), Vh.l.FromArrayToRef(Bh.y, 0, xh.y), Vh.l.FromArrayToRef(Bh.z, 0, xh.z), Vh.l.FromArrayToRef(Bh.xx, 0, xh.xx), Vh.l.FromArrayToRef(Bh.yy, 0, xh.yy), Vh.l.FromArrayToRef(Bh.zz, 0, xh.zz), Vh.l.FromArrayToRef(Bh.yz, 0, xh.yz), Vh.l.FromArrayToRef(Bh.zx, 0, xh.zx), Vh.l.FromArrayToRef(Bh.xy, 0, xh.xy), hh._sphericalPolynomial = xh
    }
    var Mh = Bh(55657);
    let Eh = !1;
    class uh {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(hh, bh, Bh, xh, Vh) {
        if (Array.isArray(hh)) return;
        const kh = ch(hh);
        if (kh) {
          bh.width = kh.width, bh.height = kh.width;
          try {
            Eh || (Eh = !0, Zh.c.prototype._sphericalPolynomialTargetSize = 0, Zh.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Zh.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Mh.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((hh => {
                    this._texture._sphericalPolynomial = hh, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(hh) {
                this._texture && (this._texture._sphericalPolynomial = hh)
              },
              enumerable: !0,
              configurable: !0
            })), Ah(bh, kh), Gh(bh, hh, kh).then((() => {
              bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), xh && xh()
            }), (hh => {
              Vh?.("Can not upload environment levels", hh)
            }))
          } catch (Oh) {
            Vh?.("Can not upload environment file", Oh)
          }
        } else Vh && Vh("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55695: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      e: () => nh
    });
    var xh = Bh(44036),
      Vh = Bh(44113),
      kh = Bh(43744),
      Oh = Bh(43755),
      vh = Bh(44163);
    const Zh = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Rh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
        this._fullscreenViewport = new Vh.b(0, 0, 1, 1);
        const Bh = bh.positions ?? Zh.positions,
          kh = bh.indices ?? Zh.indices;
        this.engine = hh, this._vertexBuffers = {
          [xh.g.PositionKind]: new xh.g(hh, Bh, xh.g.PositionKind, !1, !1, 2)
        }, this._indexBuffer = hh.createIndexBuffer(kh), this._indexBufferLength = kh.length, this._onContextRestoredObserver = hh.onContextRestoredObservable.add((() => {
          this._indexBuffer = hh.createIndexBuffer(kh);
          for (const hh in this._vertexBuffers) {
            this._vertexBuffers[hh]._rebuild()
          }
        }))
      }
      setViewport() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(hh)
      }
      bindBuffers(hh) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, hh)
      }
      applyEffectWrapper(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = bh, this.engine.stencilState.stencilTest = Bh, this.engine.enableEffect(hh.drawWrapper), this.bindBuffers(hh.effect), hh.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(hh) {
        return void 0 !== hh.renderTarget
      }
      render(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!hh.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Bh = null === bh ? null : this._isRenderTargetTexture(bh) ? bh.renderTarget : bh;
        Bh && this.engine.bindFramebuffer(Bh), this.applyEffectWrapper(hh), this.draw(), Bh && this.engine.unBindFramebuffer(Bh), this.restoreStates()
      }
      dispose() {
        const hh = this._vertexBuffers[xh.g.PositionKind];
        hh && (hh.dispose(), delete this._vertexBuffers[xh.g.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class nh {
      static RegisterShaderCodeProcessing(hh, bh) {
        bh ? nh._CustomShaderCodeProcessing[hh ?? ""] = bh : delete nh._CustomShaderCodeProcessing[hh ?? ""]
      }
      static _GetShaderCodeProcessing(hh) {
        return nh._CustomShaderCodeProcessing[hh] ?? nh._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(hh) {
        this.options.name = hh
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
      set effect(hh) {
        this._drawWrapper.effect = hh
      }
      constructor(hh) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new kh.c(void 0, !0), this.onApplyObservable = new kh.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...hh,
          name: hh.name || "effectWrapper",
          engine: hh.engine,
          uniforms: hh.uniforms || hh.uniformNames || [],
          uniformNames: void 0,
          samplers: hh.samplers || hh.samplerNames || [],
          samplerNames: void 0,
          attributeNames: hh.attributeNames || ["position"],
          uniformBuffers: hh.uniformBuffers || [],
          defines: hh.defines || "",
          useShaderStore: hh.useShaderStore || !1,
          vertexUrl: hh.vertexUrl || hh.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: hh.fragmentShader || "pass",
          indexParameters: hh.indexParameters,
          blockCompilation: hh.blockCompilation || !1,
          shaderLanguage: hh.shaderLanguage || 0,
          onCompiled: hh.onCompiled || void 0,
          extraInitializations: hh.extraInitializations || void 0,
          extraInitializationsAsync: hh.extraInitializationsAsync || void 0,
          useAsPostProcess: hh.useAsPostProcess ?? !1,
          allowEmptySourceTexture: hh.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), hh.vertexUrl || hh.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new vh.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const bh = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, bh, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xh = arguments.length > 2 ? arguments[2] : void 0,
          Vh = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Vh && this._importPromises.push(...Vh);
        const kh = this.options.engine.isWebGPU && !nh.ForceGLSL;
        this._gatherImports(kh, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(kh && this._webGPUReady ? Bh.e(398).then((() => Bh(66986))) : Bh.e(399).then((() => Bh(66994)))), void 0 !== xh && xh(kh, this._importPromises), kh && this._webGPUReady && (this.options.shaderLanguage = 1), hh || this.updateEffect(bh)
      }
      updateEffect() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          xh = arguments.length > 3 ? arguments[3] : void 0,
          Vh = arguments.length > 4 ? arguments[4] : void 0,
          kh = arguments.length > 5 ? arguments[5] : void 0,
          vh = arguments.length > 6 ? arguments[6] : void 0,
          Zh = arguments.length > 7 ? arguments[7] : void 0;
        const Rh = nh._GetShaderCodeProcessing(this.name);
        if (Rh?.defineCustomBindings) {
          const xh = bh?.slice() ?? [];
          xh.push(...this.options.uniforms);
          const Vh = Bh?.slice() ?? [];
          Vh.push(...this.options.samplers), hh = Rh.defineCustomBindings(this.name, hh, xh, Vh), bh = xh, Bh = Vh
        }
        this.options.defines = hh || "";
        const oh = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Wh;
        Wh = this.options.extraInitializationsAsync ? async () => {
          await (oh?.()), await this.options.extraInitializationsAsync()
        }: oh, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: vh ?? this._shaderPath.vertex,
          fragment: Zh ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: bh || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Bh || this.options.samplers,
          defines: null !== hh ? hh : "",
          fallbacks: null,
          onCompiled: Vh ?? this.options.onCompiled,
          onError: kh ?? null,
          indexParameters: xh || this.options.indexParameters,
          processCodeAfterIncludes: Rh?.processCodeAfterIncludes ? (hh, bh) => Rh.processCodeAfterIncludes(this.name, hh, bh) : null,
          processFinalCode: Rh?.processFinalCode ? (hh, bh) => Rh.processFinalCode(this.name, hh, bh) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Wh
        }, this.options.engine) : this._drawWrapper.effect = new Oh.d(this._shaderPath, this.options.attributeNames, bh || this.options.uniforms, Bh || this.options.samplerNames, this.options.engine, hh, void 0, Vh || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Wh), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !hh && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), nh._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.NK().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    nh.ForceGLSL = !1, nh._CustomShaderCodeProcessing = {}
  },
  55657: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh
    });
    var xh = Bh(43880),
      Vh = Bh(43896),
      kh = Bh(43872),
      Oh = Bh(43882),
      vh = Bh(43951);
    class Zh {
      constructor(hh, bh, Bh, xh) {
        this.name = hh, this.worldAxisForNormal = bh, this.worldAxisForFileX = Bh, this.worldAxisForFileY = xh
      }
    }
    class Rh {
      static _NearestPow2Floor(hh) {
        return hh <= 1 ? 1 : 1 << Math.floor(Math.log2(hh))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(hh) {
        if (!hh.isCube) return null;
        hh.KBh()?.NK().flushFramebuffer();
        const bh = hh.getSize().width,
          Bh = hh._sphericalPolynomialTargetSize,
          xh = Bh > 0 ? this._NearestPow2Floor(Bh) : 0,
          Vh = !hh.noMipmap && !0 === hh._texture?.generateMipMaps,
          kh = xh > 0 && xh < bh && Vh,
          Oh = kh ? Math.max(0, Math.round(Math.log2(bh / xh))) : 0,
          vh = kh ? Math.max(1, Math.floor(bh / Math.pow(2, Oh))) : bh,
          Zh = hh.readPixels(0, Oh, void 0, !1),
          Rh = hh.readPixels(1, Oh, void 0, !1);
        let nh, oh;
        hh.isRenderTarget ? (nh = hh.readPixels(3, Oh, void 0, !1), oh = hh.readPixels(2, Oh, void 0, !1)) : (nh = hh.readPixels(2, Oh, void 0, !1), oh = hh.readPixels(3, Oh, void 0, !1));
        const Wh = hh.readPixels(4, Oh, void 0, !1),
          Th = hh.readPixels(5, Oh, void 0, !1),
          Hh = hh.gammaSpace,
          th = xh > 0 && xh < bh && !kh;
        return new Promise((hh => {
          Promise.all([Rh, Zh, nh, oh, Wh, Th]).then((Bh => {
            let [Vh, kh, Oh, Zh, Rh, nh] = Bh, oh = vh;
            if (th) {
              const hh = 4;
              Vh = this._DownsampleFace(Vh, bh, xh, hh), kh = this._DownsampleFace(kh, bh, xh, hh), Oh = this._DownsampleFace(Oh, bh, xh, hh), Zh = this._DownsampleFace(Zh, bh, xh, hh), Rh = this._DownsampleFace(Rh, bh, xh, hh), nh = this._DownsampleFace(nh, bh, xh, hh), oh = xh
            }
            const Wh = {
              size: oh,
              right: kh,
              left: Vh,
              up: Oh,
              down: Zh,
              front: Rh,
              back: nh,
              format: 5,
              type: Vh instanceof Float32Array ? 1 : 0,
              gammaSpace: Hh
            };
            hh(this.ConvertCubeMapToSphericalPolynomial(Wh))
          }))
        }))
      }
      static _AreaElement(hh, bh) {
        return Math.atan2(hh * bh, Math.sqrt(hh * hh + bh * bh + 1))
      }
      static _DownsampleFace(hh, bh, Bh, xh) {
        const Vh = hh instanceof Float32Array ? hh : Float32Array.from(hh),
          kh = Bh * Bh * xh,
          Oh = new Float32Array(kh),
          vh = bh / Bh,
          Zh = 1 / (vh * vh);
        for (let nh = 0; nh < Bh; nh++) {
          const hh = Math.floor(nh * vh),
            kh = Math.floor((nh + 1) * vh);
          for (let Rh = 0; Rh < Bh; Rh++) {
            const oh = Math.floor(Rh * vh),
              Wh = Math.floor((Rh + 1) * vh),
              Th = (nh * Bh + Rh) * xh;
            for (let Bh = 0; Bh < xh; Bh++) {
              let vh = 0;
              for (let Oh = hh; Oh < kh; Oh++)
                for (let hh = oh; hh < Wh; hh++) vh += Vh[(Oh * bh + hh) * xh + Bh];
              Oh[Th + Bh] = vh * Zh
            }
          }
        }
        if (hh instanceof Float32Array) return Oh;
        const Rh = new(0, hh.constructor)(kh);
        for (let nh = 0; nh < kh; nh++) Rh[nh] = Oh[nh] + .5 | 0;
        return Rh
      }
      static ConvertCubeMapToSphericalPolynomial(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bh = bh > 0 ? this._NearestPow2Floor(bh) : 0;
        if (Bh > 0 && hh.size > Bh) {
          const bh = 5 === hh.format ? 4 : 3,
            xh = ["right", "left", "up", "down", "front", "back"],
            Vh = {};
          for (const kh of xh) Vh[kh] = this._DownsampleFace(hh[kh], hh.size, Bh, bh);
          hh = {
            ...hh,
            ...Vh,
            size: Bh
          }
        }
        const xh = new kh.c;
        let Zh = 0;
        const Rh = 2 / hh.size,
          nh = Rh,
          oh = .5 * Rh,
          Wh = oh - 1;
        for (let kh = 0; kh < 6; kh++) {
          const bh = this._FileFaces[kh],
            Bh = hh[bh.name];
          let Th = Wh;
          const Hh = 5 === hh.format ? 4 : 3;
          for (let kh = 0; kh < hh.size; kh++) {
            let th = Wh;
            for (let nh = 0; nh < hh.size; nh++) {
              const Wh = bh.worldAxisForFileX.scale(th).add(bh.worldAxisForFileY.scale(Th)).add(bh.worldAxisForNormal);
              Wh.normalize();
              const fh = this._AreaElement(th - oh, Th - oh) - this._AreaElement(th - oh, Th + oh) - this._AreaElement(th + oh, Th - oh) + this._AreaElement(th + oh, Th + oh);
              let Xh = Bh[kh * hh.size * Hh + nh * Hh + 0],
                Kh = Bh[kh * hh.size * Hh + nh * Hh + 1],
                mh = Bh[kh * hh.size * Hh + nh * Hh + 2];
              isNaN(Xh) && (Xh = 0), isNaN(Kh) && (Kh = 0), isNaN(mh) && (mh = 0), 0 === hh.type && (Xh /= 255, Kh /= 255, mh /= 255), hh.gammaSpace && (Xh = Math.pow((0, Vh.c)(Xh), Oh.l), Kh = Math.pow((0, Vh.c)(Kh), Oh.l), mh = Math.pow((0, Vh.c)(mh), Oh.l));
              const wh = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const hh = Math.max(Xh, Kh, mh);
                if (hh > wh) {
                  const bh = wh / hh;
                  Xh *= bh, Kh *= bh, mh *= bh
                }
              } else Xh = (0, Vh.c)(Xh, 0, wh), Kh = (0, Vh.c)(Kh, 0, wh), mh = (0, Vh.c)(mh, 0, wh);
              const lh = new vh.d(Xh, Kh, mh);
              xh.addLight(Wh, lh, fh), Zh += fh, th += Rh
            }
            Th += nh
          }
        }
        const Th = 6 * (4 * Math.PI) / 6 / Zh;
        return xh.scaleInPlace(Th), xh.convertIncidentRadianceToIrradiance(), xh.convertIrradianceToLambertianRadiance(), kh.d.FromHarmonics(xh)
      }
    }
    Rh._FileFaces = [new Zh("right", new xh.l(1, 0, 0), new xh.l(0, 0, -1), new xh.l(0, -1, 0)), new Zh("left", new xh.l(-1, 0, 0), new xh.l(0, 0, 1), new xh.l(0, -1, 0)), new Zh("up", new xh.l(0, 1, 0), new xh.l(1, 0, 0), new xh.l(0, 0, 1)), new Zh("down", new xh.l(0, -1, 0), new xh.l(1, 0, 0), new xh.l(0, 0, -1)), new Zh("front", new xh.l(0, 0, 1), new xh.l(1, 0, 0), new xh.l(0, -1, 0)), new Zh("back", new xh.l(0, 0, -1), new xh.l(-1, 0, 0), new xh.l(0, -1, 0))], Rh.MAX_HDRI_VALUE = 4096, Rh.PRESERVE_CLAMPED_COLORS = !1
  },
  55698: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      Dispose: () => Kh,
      DumpData: () => Xh,
      DumpDataAsync: () => fh,
      DumpFramebuffer: () => th,
      DumpTools: () => mh,
      EncodeImageAsync: () => Hh,
      RegisterDumpTools: () => lh
    });
    var xh = Bh(43917),
      Vh = Bh(55695),
      kh = Bh(43999),
      Oh = Bh(43896),
      vh = Bh(43747),
      Zh = Bh(43759),
      Rh = Bh(43972),
      nh = Bh(43923);
    let oh = null;
    async function Wh() {
      return oh || (oh = async function() {
        const hh = vh.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        hh instanceof OffscreenCanvas && Zh.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: bh
        } = await Promise.resolve().then((() => Bh(43751)));
        if (!bh.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const xh = new bh(hh, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        vh.e.Instances.pop(), vh.e.OnEnginesDisposedObservable.add((hh => {
          xh && hh !== xh && !xh.lBh && 0 === vh.e.Instances.length && Kh()
        })), xh.getCaps().parallelShaderCompile = void 0;
        const kh = new Vh.b(xh),
          {
            passPixelShader: Oh
          } = await Bh.e(407).then((() => Bh(67049))),
          Rh = new Vh.e({
            engine: xh,
            name: Oh.name,
            fragmentShader: Oh.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: hh,
          dumpEngine: {
            engine: xh,
            renderer: kh,
            wrapper: Rh
          }
        }
      }()), await oh
    }
    let Th = (() => {
      var hh;
      let bh, Bh = [];
      return hh = class {
        static async EncodeImageAsync(hh, bh, Bh, xh, Vh, Oh) {
          const vh = await Wh(),
            Zh = vh.dumpEngine;
          Zh.engine.setSize(bh, Bh, !0);
          const Rh = Zh.engine.createRawTexture(hh, bh, Bh, 5, !1, !Vh, 1);
          return Zh.renderer.setViewport(), Zh.renderer.applyEffectWrapper(Zh.wrapper), Zh.wrapper.effect._bindTexture("textureSampler", Rh), Zh.renderer.draw(), Rh.dispose(), await new Promise(((hh, bh) => {
            kh.h.ToBlob(vh.canvas, (Bh => {
              Bh ? hh(Bh) : bh(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), xh, Oh)
          }))
        }
      }, (() => {
        const Vh = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        bh = [nh.c], (0, xh.h)(hh, null, bh, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: hh => "EncodeImageAsync" in hh,
            get: hh => hh.EncodeImageAsync
          },
          metadata: Vh
        }, null, Bh), Vh && Object.defineProperty(hh, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vh
        }), (0, xh.j)(hh, Bh)
      })(), hh
    })();
    const Hh = Th.EncodeImageAsync;
    async function th(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        kh = arguments.length > 5 ? arguments[5] : void 0,
        Oh = arguments.length > 6 ? arguments[6] : void 0;
      const vh = await Bh.readPixels(0, 0, hh, bh);
      Xh(hh, bh, new Uint8Array(vh.buffer), xh, Vh, kh, !0, void 0, Oh)
    }
    async function fh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Vh = arguments.length > 4 ? arguments[4] : void 0,
        vh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        nh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        oh = arguments.length > 7 ? arguments[7] : void 0;
      if (Bh instanceof Float32Array) {
        const hh = new Uint8Array(Bh.length);
        let bh = Bh.length;
        for (; bh--;) {
          const xh = Bh[bh];
          hh[bh] = Math.round(255 * (0, Oh.c)(xh))
        }
        Bh = hh
      }
      const Wh = await Th.EncodeImageAsync(Bh, hh, bh, xh, vh, oh);
      void 0 !== Vh && kh.h.DownloadBlob(Wh, Vh), Wh.type !== xh && Zh.c.Warn(`DumpData: The requested mimeType '${xh}' is not supported. The result has mimeType '${Wh.type}' instead.`);
      const Hh = await Wh.arrayBuffer();
      return nh ? Hh : `data:${xh};base64,${(0,Rh.f)(Hh)}`
    }

    function Xh(hh, bh, Bh, xh) {
      let Vh = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Vh || xh || (Vh = ""), fh(hh, bh, Bh, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Vh, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((hh => {
        xh && xh(hh)
      }))
    }

    function Kh() {
      oh && (oh?.then((hh => {
        hh.canvas instanceof HTMLCanvasElement && hh.canvas.remove(), hh.dumpEngine && (hh.dumpEngine.engine.dispose(), hh.dumpEngine.renderer.dispose(), hh.dumpEngine.wrapper.dispose())
      })), oh = null)
    }
    const mh = {
      DumpData: Xh,
      DumpDataAsync: fh,
      DumpFramebuffer: th,
      Dispose: Kh
    };
    let wh = !1;

    function lh() {
      if (wh) return;
      wh = !0;
      kh.h.DumpData = Xh, kh.h.DumpDataAsync = fh, kh.h.DumpFramebuffer = th
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);