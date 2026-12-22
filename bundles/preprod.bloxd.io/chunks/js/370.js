export const id = 370;
export const ids = [370];
export const modules = {
  55008: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _ENVTextureLoader: () => km
    });
    var Qk = Gk(43460),
      hk = Gk(43497),
      ck = Gk(43515),
      xk = Gk(43493),
      Hk = Gk(43342),
      Jk = Gk(43529),
      dk = (Gk(43621), Gk(43536)),
      Zk = Gk(43642),
      jk = Gk(43349),
      Mk = Gk(43369),
      nk = Gk(43545),
      ek = Gk(43569),
      Xk = Gk(43524),
      Uk = Gk(43418),
      gk = Gk(55014);
    let lk = (() => {
        var kk;
        let mk, ck, xk, Hk, Jk, Mk, Uk, lk, pk, Ck, Rk, Pk, Lk, ik, Ik, Tk, vk = [],
          Sk = [],
          uk = [],
          Dk = [],
          ak = [],
          wk = [],
          Ek = [],
          Yk = [],
          Ok = [],
          Kk = [],
          bk = [],
          tk = [],
          Bk = [],
          Nk = [],
          Wk = [],
          Vk = [],
          zk = [],
          Ak = [],
          yk = [],
          Fk = [],
          fk = [],
          rk = [],
          sk = [],
          km = [],
          mm = [],
          Gm = [],
          Qm = [],
          hm = [],
          cm = [];
        return kk = class {
          static get ForceGLSL() {
            return gk.e.ForceGLSL
          }
          static set ForceGLSL(kk) {
            gk.e.ForceGLSL = kk
          }
          static RegisterShaderCodeProcessing(kk, mk) {
            gk.e.RegisterShaderCodeProcessing(kk, mk)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(kk) {
            this._effectWrapper.name = kk
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(kk) {
            this._effectWrapper.alphaMode = kk
          }
          get samples() {
            return this._samples
          }
          set samples(kk) {
            this._samples = Math.min(kk, this._engine.getCaps().maxMSAASamples), this._textures.forEach((kk => {
              kk.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(kk) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), kk && (this._onActivateObserver = this.onActivateObservable.add(kk))
          }
          set onSizeChanged(kk) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(kk)
          }
          set onApply(kk) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(kk)
          }
          set onBeforeRender(kk) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(kk)
          }
          set onAfterRender(kk) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(kk)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(kk) {
            this._forcedOutputTexture = kk
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.HGk
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.dGk(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(mk, Gk, Qk, ck, xk, Hk) {
            let Jk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              Mk = arguments.length > 7 ? arguments[7] : void 0,
              nk = arguments.length > 8 ? arguments[8] : void 0,
              ek = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Xk = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Uk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              lk = arguments.length > 12 ? arguments[12] : void 0,
              pk = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Ck = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Rk = arguments.length > 15 ? arguments[15] : void 0,
              Pk = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, dk.l)(this, vk), null), this.uniqueId = (0, dk.l)(this, Sk, void 0), this.width = ((0, dk.l)(this, uk), (0, dk.l)(this, Dk, -1)), this.height = ((0, dk.l)(this, ak), (0, dk.l)(this, wk, -1)), this.nodeMaterialSource = ((0, dk.l)(this, Ek), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, dk.l)(this, Yk, void 0), this.clearColor = ((0, dk.l)(this, Ok), (0, dk.l)(this, Kk, void 0)), this.autoClear = ((0, dk.l)(this, bk), (0, dk.l)(this, tk, !0)), this.forceAutoClearInAlphaMode = ((0, dk.l)(this, Bk), (0, dk.l)(this, Nk, !1)), this.alphaConstants = ((0, dk.l)(this, Wk), (0, dk.l)(this, Vk, void 0)), this.animations = ((0, dk.l)(this, zk), []), this.enablePixelPerfectMode = (0, dk.l)(this, Ak, !1), this.forceFullscreenViewport = ((0, dk.l)(this, yk), (0, dk.l)(this, Fk, !0)), this.inspectableCustomProperties = (0, dk.l)(this, fk), this.scaleMode = (0, dk.l)(this, rk, 1), this.alwaysForcePOT = ((0, dk.l)(this, sk), (0, dk.l)(this, km, !1)), this._samples = ((0, dk.l)(this, mm), (0, dk.l)(this, Gm, 1)), this.adaptScaleToCurrentViewport = ((0, dk.l)(this, Qm), (0, dk.l)(this, hm, !1)), this.doNotSerialize = ((0, dk.l)(this, cm), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Zk.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new hk.k(1, 1), this._texelSize = hk.k.Zero(), this.onActivateObservable = new jk.b, this.onSizeChangedObservable = new jk.b, this.onApplyObservable = new jk.b, this.onBeforeRenderObservable = new jk.b, this.onAfterRenderObservable = new jk.b, this.ZGk = new jk.b, qk();
            let Lk, ik = 1,
              Ik = null;
            if (Qk && !Array.isArray(Qk)) {
              const kk = Qk;
              Qk = kk.uniforms ?? null, ck = kk.samplers ?? null, ik = kk.size ?? 1, Hk = kk.camera ?? null, Jk = kk.samplingMode ?? 1, Mk = kk.engine, nk = kk.reusable, ek = Array.isArray(kk.defines) ? kk.defines.join("\n") : kk.defines ?? null, Xk = kk.textureType ?? 0, Uk = kk.vertexUrl ?? "postprocess", lk = kk.indexParameters, pk = kk.blockCompilation ?? !1, Ck = kk.textureFormat ?? 5, Rk = kk.shaderLanguage ?? 0, Ik = kk.uniformBuffers ?? null, Pk = kk.extraInitializations, Lk = kk.effectWrapper
            } else xk && (ik = "number" === typeof xk ? xk : {
              width: xk.width,
              height: xk.height
            });
            if (this._useExistingThinPostProcess = !!Lk, this._effectWrapper = Lk ?? new gk.e({
                name: mk,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Gk,
                engine: Mk || Hk?.xGk().rU(),
                uniforms: Qk,
                samplers: ck,
                uniformBuffers: Ik,
                defines: ek,
                vertexUrl: Uk,
                indexParameters: lk,
                blockCompilation: !0,
                shaderLanguage: Rk,
                extraInitializations: void 0
              }), this.name = mk, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Hk ? (this.HGk = Hk, this._scene = Hk.xGk(), Hk.attachPostProcess(this), this._engine = this._scene.rU(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : Mk && (this._engine = Mk, this._engine.postProcesses.push(this)), this._options = ik, this.renderTargetSamplingMode = Jk || 1, this._reusable = nk || !1, this._textureType = Xk, this._textureFormat = Ck, this._shaderLanguage = Rk || 0, this._samplers = ck || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Gk, this._vertexUrl = Uk, this._parameters = Qk || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Ik || [], this._indexParameters = lk, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const mk = [];
              this._gatherImports(this._engine.isWebGPU && !kk.ForceGLSL, mk), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(pk, ek, Pk, mk)
            }
          }
          _gatherImports() {
            let kk = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? kk.push(Promise.all([Gk.e(393).then((() => Gk(66286)))])) : kk.push(Promise.all([Gk.e(394).then((() => Gk(66292)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          rU() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(kk) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = kk, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Zk.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Qk = arguments.length > 3 ? arguments[3] : void 0,
              hk = arguments.length > 4 ? arguments[4] : void 0,
              ck = arguments.length > 5 ? arguments[5] : void 0,
              xk = arguments.length > 6 ? arguments[6] : void 0,
              Hk = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(kk, mk, Gk, Qk, hk, ck, xk, Hk), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let hk = 0; hk < this._textureCache.length; hk++)
              if (this._textureCache[hk].texture.width === kk.width && this._textureCache[hk].texture.height === kk.height && this._textureCache[hk].postProcessChannel === Gk && this._textureCache[hk].texture._generateDepthBuffer === mk.generateDepthBuffer && this._textureCache[hk].texture.samples === mk.samples) return this._textureCache[hk].texture;
            const Qk = this._engine.createRenderTargetTexture(kk, mk);
            return this._textureCache.push({
              texture: Qk,
              postProcessChannel: Gk,
              lastUsedRenderId: -1
            }), Qk
          }
          _flushTextureCache() {
            const kk = this._renderId;
            for (let mk = this._textureCache.length - 1; mk >= 0; mk--)
              if (kk - this._textureCache[mk].lastUsedRenderId > 100) {
                let kk = !1;
                for (let Gk = 0; Gk < this._textures.length; Gk++)
                  if (this._textures.data[Gk] === this._textureCache[mk].texture) {
                    kk = !0;
                    break
                  } kk || (this._textureCache[mk].texture.dispose(), this._textureCache.splice(mk, 1))
              }
          }
          resize(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = kk, this.height = mk;
            let ck = null;
            if (Gk)
              for (let Jk = 0; Jk < Gk._postProcesses.length; Jk++)
                if (null !== Gk._postProcesses[Jk]) {
                  ck = Gk._postProcesses[Jk];
                  break
                } const xk = {
                width: this.width,
                height: this.height
              },
              Hk = {
                generateMipMaps: Qk,
                generateDepthBuffer: hk || ck === this,
                generateStencilBuffer: (hk || ck === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(xk, Hk, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(xk, Hk, 1)), this._texelSize.dGk(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let kk;
            if (this._shareOutputWithPostProcess) kk = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) kk = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let mk;
              kk = this.inputTexture;
              for (let Gk = 0; Gk < this._textureCache.length; Gk++)
                if (this._textureCache[Gk].texture === kk) {
                  mk = this._textureCache[Gk];
                  break
                } mk && (mk.lastUsedRenderId = this._renderId)
            }
            return kk
          }
          activate(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Gk = arguments.length > 2 ? arguments[2] : void 0;
            const hk = null === kk || void 0 !== kk.cameraRigMode ? kk || this.HGk : null,
              ck = hk?.xGk() ?? kk,
              xk = ck.rU(),
              Hk = xk.getCaps().maxTextureSize,
              Jk = (mk ? mk.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              dk = (mk ? mk.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Zk = this._options.width || Jk,
              jk = this._options.height || dk;
            const Mk = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let nk = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const kk = xk.currentViewport;
                kk && (Zk *= kk.width, jk *= kk.height)
              }(Mk || this.alwaysForcePOT) && (this._options.width || (Zk = xk.needPOTTextures ? (0, Qk.g)(Zk, Hk, this.scaleMode) : Zk), this._options.height || (jk = xk.needPOTTextures ? (0, Qk.g)(jk, Hk, this.scaleMode) : jk)), this.width === Zk && this.height === jk && (nk = this._getTarget()) || this.resize(Zk, jk, hk, Mk, Gk), this._textures.forEach((kk => {
                kk.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(kk, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return nk || (nk = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.dGk(Jk / Zk, dk / jk), this._engine.bindFramebuffer(nk, 0, Jk, dk, this.forceFullscreenViewport)) : (this._scaleRatio.dGk(1, 1), this._engine.bindFramebuffer(nk, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(hk), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ck.clearColor, ck._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), nk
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
            let kk;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.rU().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), kk = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", kk?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let kk = this._textureCache.length - 1; kk >= 0; kk--) this._textureCache[kk].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(kk) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = kk.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(kk) {
            let mk;
            if (kk = kk || this.HGk, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (mk = this._parentContainer.postProcesses.indexOf(this), mk > -1 && this._parentContainer.postProcesses.splice(mk, 1), this._parentContainer = null), mk = this._engine.postProcesses.indexOf(this), -1 !== mk && this._engine.postProcesses.splice(mk, 1), this.ZGk.notifyObservers(), kk) {
              if (kk.detachPostProcess(this), mk = kk._postProcesses.indexOf(this), 0 === mk && kk._postProcesses.length > 0) {
                const kk = this.HGk._getFirstPostProcess();
                kk && kk.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const kk = ek.c.Serialize(this),
              mk = this.getCamera() || this._scene && this._scene.activeCamera;
            return kk.customType = "BABYLON." + this.getClassName(), kk.cameraId = mk ? mk.id : null, kk.reusable = this._reusable, kk.textureType = this._textureType, kk.fragmentUrl = this._fragmentUrl, kk.parameters = this._parameters, kk.samplers = this._samplers, kk.uniformBuffers = this._uniformBuffers, kk.options = this._options, kk.defines = this._postProcessDefines, kk.textureFormat = this._textureFormat, kk.vertexUrl = this._vertexUrl, kk.indexParameters = this._indexParameters, kk
          }
          clone() {
            const mk = this.serialize();
            mk._engine = this._engine, mk.cameraId = null;
            const Gk = kk.Parse(mk, this._scene, "");
            return Gk ? (Gk.onActivateObservable = this.onActivateObservable.clone(), Gk.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Gk.onApplyObservable = this.onApplyObservable.clone(), Gk.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Gk.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Gk._prePassEffectConfiguration = this._prePassEffectConfiguration, Gk) : null
          }
          static Parse(kk, mk, Gk) {
            const Qk = (0, Xk.e)(kk.customType);
            if (!Qk || !Qk._Parse) return null;
            const hk = mk ? mk.getCameraById(kk.cameraId) : null;
            return Qk._Parse(kk, hk, mk, Gk)
          }
          static _Parse(mk, Gk, Qk, hk) {
            return ek.c.Parse((() => new kk(mk.name, mk.fragmentUrl, mk.parameters, mk.samplers, mk.options, Gk, mk.renderTargetSamplingMode, mk._engine, mk.reusable, mk.defines, mk.textureType, mk.vertexUrl, mk.indexParameters, !1, mk.textureFormat)), mk, Qk, hk)
          }
        }, (() => {
          const Gk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          mk = [(0, nk.G)()], ck = [(0, nk.G)()], xk = [(0, nk.G)()], Hk = [(0, nk.G)()], Jk = [(0, nk.G)()], Mk = [(0, nk.o)()], Uk = [(0, nk.G)()], lk = [(0, nk.G)()], pk = [(0, nk.G)()], Ck = [(0, nk.G)()], Rk = [(0, nk.G)()], Pk = [(0, nk.G)()], Lk = [(0, nk.G)()], ik = [(0, nk.G)()], Ik = [(0, nk.G)("samples")], Tk = [(0, nk.G)()], (0, dk.h)(kk, null, ck, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: kk => "name" in kk,
              get: kk => kk.name
            },
            metadata: Gk
          }, null, vk), (0, dk.h)(kk, null, pk, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaMode" in kk,
              get: kk => kk.alphaMode
            },
            metadata: Gk
          }, null, vk), (0, dk.h)(null, null, mk, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: kk => "uniqueId" in kk,
              get: kk => kk.uniqueId,
              set: (kk, mk) => {
                kk.uniqueId = mk
              }
            },
            metadata: Gk
          }, Sk, uk), (0, dk.h)(null, null, xk, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: kk => "width" in kk,
              get: kk => kk.width,
              set: (kk, mk) => {
                kk.width = mk
              }
            },
            metadata: Gk
          }, Dk, ak), (0, dk.h)(null, null, Hk, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: kk => "height" in kk,
              get: kk => kk.height,
              set: (kk, mk) => {
                kk.height = mk
              }
            },
            metadata: Gk
          }, wk, Ek), (0, dk.h)(null, null, Jk, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "renderTargetSamplingMode" in kk,
              get: kk => kk.renderTargetSamplingMode,
              set: (kk, mk) => {
                kk.renderTargetSamplingMode = mk
              }
            },
            metadata: Gk
          }, Yk, Ok), (0, dk.h)(null, null, Mk, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: kk => "clearColor" in kk,
              get: kk => kk.clearColor,
              set: (kk, mk) => {
                kk.clearColor = mk
              }
            },
            metadata: Gk
          }, Kk, bk), (0, dk.h)(null, null, Uk, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: kk => "autoClear" in kk,
              get: kk => kk.autoClear,
              set: (kk, mk) => {
                kk.autoClear = mk
              }
            },
            metadata: Gk
          }, tk, Bk), (0, dk.h)(null, null, lk, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceAutoClearInAlphaMode" in kk,
              get: kk => kk.forceAutoClearInAlphaMode,
              set: (kk, mk) => {
                kk.forceAutoClearInAlphaMode = mk
              }
            },
            metadata: Gk
          }, Nk, Wk), (0, dk.h)(null, null, Ck, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: kk => "alphaConstants" in kk,
              get: kk => kk.alphaConstants,
              set: (kk, mk) => {
                kk.alphaConstants = mk
              }
            },
            metadata: Gk
          }, Vk, zk), (0, dk.h)(null, null, Rk, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "enablePixelPerfectMode" in kk,
              get: kk => kk.enablePixelPerfectMode,
              set: (kk, mk) => {
                kk.enablePixelPerfectMode = mk
              }
            },
            metadata: Gk
          }, Ak, yk), (0, dk.h)(null, null, Pk, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "forceFullscreenViewport" in kk,
              get: kk => kk.forceFullscreenViewport,
              set: (kk, mk) => {
                kk.forceFullscreenViewport = mk
              }
            },
            metadata: Gk
          }, Fk, fk), (0, dk.h)(null, null, Lk, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: kk => "scaleMode" in kk,
              get: kk => kk.scaleMode,
              set: (kk, mk) => {
                kk.scaleMode = mk
              }
            },
            metadata: Gk
          }, rk, sk), (0, dk.h)(null, null, ik, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: kk => "alwaysForcePOT" in kk,
              get: kk => kk.alwaysForcePOT,
              set: (kk, mk) => {
                kk.alwaysForcePOT = mk
              }
            },
            metadata: Gk
          }, km, mm), (0, dk.h)(null, null, Ik, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: kk => "_samples" in kk,
              get: kk => kk._samples,
              set: (kk, mk) => {
                kk._samples = mk
              }
            },
            metadata: Gk
          }, Gm, Qm), (0, dk.h)(null, null, Tk, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: kk => "adaptScaleToCurrentViewport" in kk,
              get: kk => kk.adaptScaleToCurrentViewport,
              set: (kk, mk) => {
                kk.adaptScaleToCurrentViewport = mk
              }
            },
            metadata: Gk
          }, hm, cm), Gk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gk
          })
        })(), kk
      })(),
      pk = !1;

    function qk() {
      pk || (pk = !0, Uk.c.prototype.setTextureFromPostProcess = function(kk, mk, Gk) {
        let Qk = null;
        mk && (mk._forcedOutputTexture ? Qk = mk._forcedOutputTexture : mk._textures.data[mk._currentRenderTextureInd] && (Qk = mk._textures.data[mk._currentRenderTextureInd])), this._bindTexture(kk, Qk?.texture ?? null, Gk)
      }, Uk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk, Gk) {
        this._bindTexture(kk, mk?._outputTexture?.texture ?? null, Gk)
      }, Mk.c.prototype.setTextureFromPostProcess = function(kk, mk) {
        this._engine.setTextureFromPostProcess(this._samplers[kk], mk, kk)
      }, Mk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[kk], mk, kk)
      }, (0, Xk.g)("BABYLON.PostProcess", lk))
    }
    var Ck = Gk(43376),
      Rk = Gk(55e3),
      Pk = Gk(43666),
      Lk = Gk(43651),
      ik = Gk(43678),
      Ik = Gk(43511),
      Tk = Gk(43411),
      vk = Gk(43706);
    class Sk {
      get renderList() {
        return this._renderList
      }
      set renderList(kk) {
        this._renderList !== kk && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), kk && (this._unObserveRenderList = (0, Ik.h)(kk, this._renderListHasChanged)), this._renderList = kk)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(kk) {
        kk !== this._disableImageProcessing && (this._disableImageProcessing = kk, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(kk) {
        this._disableDepthPrePass = kk, this._renderingManager.disableDepthPrePass = kk
      }
      get name() {
        return this._name
      }
      set name(kk) {
        if (this._name !== kk) {
          if (this._name = kk, this._sceneUBOs)
            for (let kk = 0; kk < this._sceneUBOs.length; ++kk) this._sceneUBOs[kk].name = `Scene ubo #${kk} for ${this.name}`;
          if (this._scene)
            for (let kk = 0; kk < this._renderPassIds.length; ++kk) {
              const mk = this._renderPassIds[kk];
              this._engine._renderPassNames[mk] = `${this._name}#${kk}`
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
      setMaterialForRendering(kk, mk) {
        let Gk;
        Gk = Array.isArray(kk) ? kk : [kk];
        for (let Qk = 0; Qk < Gk.length; ++Qk)
          for (let kk = 0; kk < this.options.numPasses; ++kk) {
            let hk = Gk[Qk];
            Gk[Qk].jGk && (hk = Gk[Qk].MGk), hk.setMaterialForRenderPass(this._renderPassIds[kk], void 0 !== mk ? Array.isArray(mk) ? mk[kk] : mk : void 0)
          }
      }
      _freezeActiveMeshes(kk) {
        this._freezeActiveMeshesCancel = (0, Tk.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, kk)
            for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((kk, mk) => {
          this._freezeActiveMeshesCancel = null, mk ? (Ck.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), kk && Ck.c.Error(kk)) : (Ck.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), kk && (Ck.c.Error(kk), kk.stack && Ck.c.Error(kk.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let kk = 0; kk < this._activeMeshes.length; kk++) this._activeMeshes.data[kk]._unFreeze();
        this._isFrozen = !1
      }
      constructor(kk, mk, Gk) {
        this._unObserveRenderList = null, this._renderListHasChanged = (kk, mk) => {
          const Gk = this._renderList ? this._renderList.length : 0;
          if (0 === mk && Gk > 0 || 0 === Gk)
            for (const Qk of this._scene.meshes) Qk._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new jk.b, this.onAfterRenderObservable = new jk.b, this.onBeforeRenderingManagerRenderObservable = new jk.b, this.onAfterRenderingManagerRenderObservable = new jk.b, this.onInitRenderingObservable = new jk.b, this.onFinishRenderingObservable = new jk.b, this.onFastPathRenderObservable = new jk.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Zk.i(256), this._activeBoundingBoxes = new Zk.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = kk, this._scene = mk, this._engine = this._scene.rU(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Gk
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new ik.d(mk), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const kk of this._scene.lights) kk.getTypeID() === vk.e.LIGHTTYPEID_CLUSTERED_CONTAINER && kk.isSupported && kk._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let kk = 0; kk < this.options.numPasses; ++kk) this._engine.releaseRenderPassId(this._renderPassIds[kk]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let kk = 0; kk < this.options.numPasses; ++kk) this._renderPassIds[kk] = this._engine.createRenderPassId(`${this.name}#${kk}`)
      }
      _createSceneUBO(kk, mk) {
        const Gk = this._scene.rU(),
          Qk = new Lk.b(Gk, void 0, mk, kk, void 0, !1);
        return Qk.addUniform("viewProjection", 16), mk && Qk.addUniform("viewProjectionR", 16), Qk.addUniform("view", 16), Qk.addUniform("projection", 16), Qk.addUniform("vEyePosition", 4), Qk.addUniform("inverseProjection", 16), Qk
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const kk = this._engine._currentRenderTarget,
          mk = !(!kk || !kk.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const kk = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${kk} for ${this.name}`, mk)), this._sceneUBOIsMultiview.push(mk)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== mk && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, mk), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = mk);
        const Gk = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Gk.unbindEffect(), Gk
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(kk) {
        this._refreshRate = kk, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(kk, mk) {
        this.prepareRenderList(), this.initRender(kk, mk);
        const Gk = this._checkReadiness();
        return this.finishRender(), Gk
      }
      prepareRenderList() {
        const kk = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let mk = 0; mk < this._waitingRenderList.length; mk++) {
              const Gk = this._waitingRenderList[mk],
                Qk = kk.getMeshById(Gk);
              Qk && this.renderList.push(Qk)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const kk = this._scene.meshes;
          for (let mk = 0; mk < kk.length; mk++) {
            const Gk = kk[mk];
            this.renderListPredicate(Gk) && this.renderList.push(Gk)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(kk, mk) {
        const Gk = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Gk && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Gk.getViewMatrix(), Gk.getProjectionMatrix(!0)), this._scene._activeCamera = Gk, this._engine.setViewport(Gk.rigParent ? Gk.rigParent.viewport : Gk.viewport, kk, mk)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const kk = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (kk.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), kk._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== kk.activeCamera && kk.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), kk.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[kk], this.onBeforeRenderObservable.notifyObservers(kk);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(kk);
        else {
          const mk = this._prepareRenderingManager(kk),
            Gk = this._scene.getOutlineRenderer?.(),
            Qk = Gk?.enabled;
          Gk && (Gk.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(kk), this._renderingManager.render(this.customRenderFunction, mk, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(kk), Gk && (Gk.enabled = Qk)
        }
        mk || this.onAfterRenderObservable.notifyObservers(kk), this._engine.currentRenderPassId = Gk
      }
      _checkReadiness() {
        const kk = this._scene,
          mk = this._engine.currentRenderPassId;
        let Gk = !0;
        kk.getViewMatrix() || kk.updateTransformMatrix();
        const Qk = this.options.numPasses;
        for (let hk = 0; hk < Qk && Gk; hk++) {
          const mk = this.renderList ? this.renderList : kk.frameGraph ? kk.meshes : kk.getActiveMeshes().data,
            ck = this.renderList || kk.frameGraph ? mk.length : kk.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[hk], this.onBeforeRenderObservable.notifyObservers(hk);
          let xk = null,
            Hk = ck;
          this.getCustomRenderList && (xk = this.getCustomRenderList(hk, mk, ck), xk && (Hk = xk.length)), xk || (xk = mk), this.options.doNotChangeAspectRatio || kk.updateTransformMatrix(!0);
          for (let kk = 0; kk < Hk && Gk; ++kk) {
            const mk = xk[kk];
            if (!mk.isEnabled() || mk.isBlocked || !mk.isVisible || !mk.nGk) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(mk, this.refreshRate, !0)) {
                Gk = !1;
                continue
              }
            } else if (!mk.isReady(!0)) {
              Gk = !1;
              continue
            }
            let Qk = mk._edgesRenderer,
              hk = mk.hasThinInstances;
            if (mk.jGk) {
              const kk = mk.MGk;
              kk.edgesShareWithInstances && kk._edgesRenderer?.isEnabled && (Qk = kk._edgesRenderer, hk = !0)
            } else mk.eGk && mk.edgesShareWithInstances && (hk = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Qk?.isEnabled && (Qk.isReady(hk) || (Gk = !1))
          }
          if (this.renderParticles && kk.particlesEnabled) {
            const mk = this.particleSystemList || kk.XGk;
            for (const kk of mk) kk.isReady() || (Gk = !1)
          }
          if (this.renderSprites && kk.spritesEnabled) {
            const mk = this.spriteManagerList || kk.spriteManagers;
            if (mk)
              for (const Qk of mk) kk.activeCamera && 0 === (Qk.layerMask & kk.activeCamera.layerMask) || Qk.isReady && !Qk.isReady() && (Gk = !1)
          }
          this.onAfterRenderObservable.notifyObservers(hk), Qk > 1 && (kk.incrementRenderId(), kk.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = mk, Gk
      }
      _prepareRenderingManager() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this._scene;
        let Qk, hk, ck = null;
        const xk = this.renderList ? this.renderList : Gk.frameGraph ? Gk.meshes : Gk.getActiveMeshes().data,
          Hk = this.renderList || Gk.frameGraph ? xk.length : Gk.getActiveMeshes().length;
        if (this.getCustomRenderList && (ck = this.getCustomRenderList(kk, xk, Hk)), ck) Qk = ck.length, hk = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !mk && !this._engine.isWebGPU) return xk;
          this._defaultRenderListPrepared = !0, ck = xk, Qk = Hk, hk = !this.renderList || this.forceLayerMaskCheck
        }
        const Jk = Gk.activeCamera,
          dk = this.cameraForLOD ?? Jk,
          Zk = Gk.getBoundingBoxRenderer?.();
        if (Gk._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Zk) {
            Zk.reset();
            for (let kk = 0; kk < this._activeBoundingBoxes.length; kk++) {
              const mk = this._activeBoundingBoxes.data[kk];
              Zk.renderList.push(mk)
            }
          }
          return ck
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Zk && Zk.reset(), this.renderMeshes) {
          const kk = Gk.getRenderId(),
            mk = Gk.getFrameId();
          for (let xk = 0; xk < Qk; xk++) {
            const Qk = ck[xk];
            if (Qk && !Qk.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Qk, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Qk.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let ck, xk;
              if (dk) {
                const kk = Qk._internalAbstractMeshDataInfo._currentLOD.get(dk);
                kk && kk[1] === mk ? ck = kk[0] : (ck = Gk.customLODSelector ? Gk.customLODSelector(Qk, dk) : Qk.getLOD(dk), kk ? (kk[0] = ck, kk[1] = mk) : Qk._internalAbstractMeshDataInfo._currentLOD.set(dk, [ck, mk]))
              } else ck = Qk;
              if (!ck) continue;
              if (ck !== Qk && 0 !== ck.billboardMode && ck.computeWorldMatrix(), ck._preActivateForIntermediateRendering(kk), xk = !(!hk || !Jk) && 0 === (Qk.layerMask & Jk.layerMask), Qk.isEnabled() && Qk.isVisible && Qk.nGk && !xk) {
                if (this._activeMeshes.push(Qk), ck._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, ck !== Qk && ck._activate(kk, !0), this.enableBoundingBoxRendering && Zk && Zk._preActiveMesh(Qk), Qk._activate(kk, !0) && Qk.nGk.length) {
                  Qk.jGk ? Qk._internalAbstractMeshDataInfo._actAsRegularMesh && (ck = Qk) : ck._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, ck._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Gk._prepareSkeleton(ck);
                  for (let kk = 0; kk < ck.nGk.length; kk++) {
                    const mk = ck.nGk[kk];
                    this.enableBoundingBoxRendering && Zk && Zk._evaluateSubMesh(Qk, mk), this._renderingManager.dispatch(mk, ck)
                  }
                }
                Qk._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Zk && mk)
          for (let jk = 0; jk < Zk.renderList.length; jk++) {
            const kk = Zk.renderList.data[jk];
            this._activeBoundingBoxes.push(kk)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const kk = this.particleSystemList || Gk.XGk;
          for (let mk = 0; mk < kk.length; mk++) {
            const Gk = kk[mk],
              Qk = Gk.emitter;
            Gk.isStarted() && Qk && (!Qk.position || Qk.isEnabled()) && this._renderingManager.dispatchParticles(Gk)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return ck
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(kk, mk, Gk, Qk)
      }
      setRenderingAutoClearDepthStencil(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(kk, mk, Gk, Qk), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const kk = new Sk(this.name, this._scene, this.options);
        return this.renderList && (kk.renderList = this.renderList.slice(0)), kk
      }
      dispose() {
        const kk = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          mk = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Gk = 0; Gk < mk; Gk++) {
          const mk = kk[Gk];
          mk && void 0 !== mk.getMaterialForRenderPass(this.renderPassId) && mk.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Gk of this._sceneUBOs) Gk.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Sk.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Sk.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Sk.REFRESHRATE_RENDER_ONCE = 0, Sk.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Sk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var uk = Gk(43401);
    class Dk extends Rk.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(kk) {
        this._objectRenderer.renderListPredicate = kk
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(kk) {
        this._objectRenderer.renderList = kk
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(kk) {
        this._objectRenderer.particleSystemList = kk
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(kk) {
        this._objectRenderer.getCustomRenderList = kk
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(kk) {
        this._objectRenderer.renderParticles = kk
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(kk) {
        this._objectRenderer.renderSprites = kk
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(kk) {
        this._objectRenderer.enableBoundingBoxRendering = kk
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(kk) {
        this._objectRenderer.enableOutlineRendering = kk
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(kk) {
        this._objectRenderer.forceLayerMaskCheck = kk
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(kk) {
        this._objectRenderer.activeCamera = kk
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(kk) {
        this._objectRenderer.cameraForLOD = kk
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(kk) {
        this._objectRenderer.disableImageProcessing = kk
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(kk) {
        this._objectRenderer.customIsReadyFunction = kk
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(kk) {
        this._objectRenderer.customRenderFunction = kk
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(kk) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(kk)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(kk) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(kk)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(kk) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(kk)
      }
      set onClear(kk) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(kk)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(kk) {
        this._objectRenderer._waitingRenderList = kk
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
      setMaterialForRendering(kk, mk) {
        this._objectRenderer.setMaterialForRendering(kk, mk)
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
      set boundingBoxSize(kk) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(kk)) return;
        this._boundingBoxSize = kk;
        const mk = this.xGk();
        mk && mk.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(kk, mk, Gk) {
        let Qk, ck, xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Hk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Jk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          dk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Zk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Rk.d.TRILINEAR_SAMPLINGMODE,
          Mk = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          nk = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ek = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Xk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Uk = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          gk = arguments.length > 13 ? arguments[13] : void 0,
          lk = arguments.length > 14 ? arguments[14] : void 0,
          pk = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          qk = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Pk = !0,
          Lk = !1;
        if ("object" === typeof xk) {
          const kk = xk;
          xk = !!kk.generateMipMaps, Hk = kk.doNotChangeAspectRatio ?? !0, Jk = kk.type ?? 0, dk = !!kk.isCube, Zk = kk.samplingMode ?? Rk.d.TRILINEAR_SAMPLINGMODE, Mk = kk.generateDepthBuffer ?? !0, nk = !!kk.generateStencilBuffer, ek = !!kk.isMulti, Xk = kk.format ?? 5, Uk = !!kk.delayAllocation, gk = kk.samples, lk = kk.creationFlags, pk = !!kk.noColorAttachment, qk = !!kk.useSRGBBuffer, Qk = kk.colorAttachment, Pk = kk.gammaSpace ?? Pk, ck = kk.existingObjectRenderer, Lk = !!kk.enableClusteredLights
        }
        if (super(null, Gk, !xk, void 0, Zk, void 0, void 0, void 0, void 0, Xk), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new jk.b, this.onAfterUnbindObservable = new jk.b, this.onClearObservable = new jk.b, this.onResizeObservable = new jk.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = hk.m.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Gk = this.xGk())) return;
        const ik = this.xGk().rU();
        this._gammaSpace = Pk, this._coordinatesMode = Rk.d.PROJECTION_MODE, this.name = kk, this.isRenderTarget = !0, this._initialSizeParameter = mk, this._dontDisposeObjectRenderer = !!ck, this._processSizeParameter(mk), this._objectRenderer = ck ?? new Sk(kk, Gk, {
          numPasses: dk ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Hk,
          enableClusteredLights: Lk
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const kk = this._scene;
          if (!this._disableEngineStages)
            for (const mk of kk._beforeRenderTargetClearStage) mk.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ik) : this.skipInitialClear || ik.clear(this.clearColor ?? kk.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || kk.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const mk of kk._beforeRenderTargetDrawStage) mk.action(this, this._currentFaceIndex, this._currentLayer);
          ik._debugPushGroup && ik._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (ik._debugPopGroup && ik._debugPopGroup(), !this._disableEngineStages)
            for (const mk of this._scene._afterRenderTargetDrawStage) mk.action(this, this._currentFaceIndex, this._currentLayer);
          const kk = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const mk of this._scene._afterRenderTargetPostProcessStage) mk.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = kk), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), ik) : Ck.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(ik) : this.skipInitialClear || ik.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = ik.onResizeObservable.add((() => {})), this._generateMipMaps = !!xk, this._doNotChangeAspectRatio = Hk, ek || (this._renderTargetOptions = {
          generateMipMaps: xk,
          type: Jk,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: Mk,
          generateStencilBuffer: nk,
          samples: gk,
          creationFlags: lk,
          noColorAttachment: pk,
          useSRGBBuffer: qk,
          colorAttachment: Qk,
          label: this.name
        }, this.samplingMode === Rk.d.NEAREST_SAMPLINGMODE && (this.wrapU = Rk.d.CLAMP_ADDRESSMODE, this.wrapV = Rk.d.CLAMP_ADDRESSMODE), Uk || (dk ? (this._renderTarget = Gk.rU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Rk.d.INVCUBIC_MODE, this._textureMatrix = hk.d.Identity()) : this._renderTarget = Gk.rU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== gk && (this.samples = gk)))
      }
      createDepthStencilTexture() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ck = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(kk, mk, Gk, Qk, hk, ck)
      }
      _processSizeParameter(kk) {
        if (kk.ratio) {
          this._sizeRatio = kk.ratio;
          const mk = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(mk.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(mk.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = kk
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(kk) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(kk))
      }
      addPostProcess(kk) {
        if (!this._postProcessManager) {
          const kk = this.xGk();
          if (!kk) return;
          this._postProcessManager = new Pk.d(kk), this._postProcesses = new Array
        }
        this._postProcesses.push(kk), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (kk)
            for (const kk of this._postProcesses) kk.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(kk) {
        if (!this._postProcesses) return;
        const mk = this._postProcesses.indexOf(kk); - 1 !== mk && (this._postProcesses.splice(mk, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(kk) {
        this._objectRenderer.refreshRate = kk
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
        const kk = this._size.layers;
        if (kk) return kk;
        const mk = this._size.depth;
        return mk || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(kk) {
        const mk = Math.max(1, this.getRenderSize() * kk);
        this.resize(mk)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(kk) {
        const mk = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Gk = this.xGk();
        Gk && (this._processSizeParameter(kk), this._renderTarget = mk ? Gk.rU().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Gk.rU().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(kk, mk)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Gk(55016))).then((kk => this._dumpTools = kk))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const kk = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kk
      }
      _render() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = this.xGk();
        if (!Gk) return;
        void 0 !== this.useCameraPostProcesses && (kk = this.useCameraPostProcesses);
        const Qk = Gk.rU();
        if (Qk._debugPushGroup && Qk._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let hk = 0; hk < 6; hk++) this._renderToTarget(hk, kk, mk), Gk.incrementRenderId(), Gk.resetCachedMaterial();
          else this._renderToTarget(0, kk, mk);
        else
          for (let hk = 0; hk < this.getRenderLayers(); hk++) this._renderToTarget(0, kk, mk, hk), Gk.incrementRenderId(), Gk.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Qk._debugPopGroup && Qk._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(kk, mk) {
        const Gk = kk * mk,
          hk = (0, Qk.n)(Gk + 16384 / (128 + Gk));
        return Math.min((0, Qk.c)(kk), hk)
      }
      _bindFrameBuffer() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gk = this.xGk();
        if (!Gk) return;
        const Qk = Gk.rU();
        this._renderTarget && Qk.bindFramebuffer(this._renderTarget, this.isCube ? kk : void 0, void 0, void 0, this.ignoreCameraViewport, 0, mk)
      }
      _unbindFrameBuffer(kk, mk) {
        this._renderTarget && kk.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(mk)
        }))
      }
      _prepareFrame(kk, mk, Gk, Qk) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(mk, Gk) : Qk && kk.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(mk, Gk)
      }
      _renderToTarget(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const hk = this.xGk();
        if (!hk) return;
        const ck = hk.rU();
        this._currentFaceIndex = kk, this._currentLayer = Qk, this._currentUseCameraPostProcess = mk, this._currentDumpForDebug = Gk, this._prepareFrame(hk, kk, Qk, mk), this._objectRenderer.render(kk + Qk, !0), this._unbindFrameBuffer(ck, kk), this._texture && this.isCube && 5 === kk && ck.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(kk, mk, Gk, Qk)
      }
      setRenderingAutoClearDepthStencil(kk, mk) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(kk, mk)
      }
      clone() {
        const kk = this.getSize(),
          mk = new Dk(this.name, kk, this.xGk(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return mk.hasAlpha = this.hasAlpha, mk.level = this.level, mk.coordinatesMode = this.coordinatesMode, this.renderList && (mk.renderList = this.renderList.slice(0)), mk
      }
      serialize() {
        if (!this.name) return null;
        const kk = super.serialize();
        if (kk.renderTargetSize = this.getRenderSize(), kk.renderList = [], this.renderList)
          for (let mk = 0; mk < this.renderList.length; mk++) kk.renderList.push(this.renderList[mk].id);
        return kk
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.xGk().rU().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const kk = this.xGk();
        if (!kk) return;
        let mk = kk.customRenderTargets.indexOf(this);
        mk >= 0 && kk.customRenderTargets.splice(mk, 1);
        for (const Gk of kk.cameras) mk = Gk.customRenderTargets.indexOf(this), mk >= 0 && Gk.customRenderTargets.splice(mk, 1);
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
    Dk.REFRESHRATE_RENDER_ONCE = Sk.REFRESHRATE_RENDER_ONCE, Dk.REFRESHRATE_RENDER_ONEVERYFRAME = Sk.REFRESHRATE_RENDER_ONEVERYFRAME, Dk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Sk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Dk.prototype, "noPrePassRenderer") || Object.defineProperty(Dk.prototype, "noPrePassRenderer", (0, uk.e)("RenderTargetTexture", "noPrePassRenderer"));
    var ak = Gk(43358);
    class wk extends gk.e {
      _gatherImports(kk, mk) {
        kk ? (this._webGPUReady = !0, mk.push(Promise.all([Gk.e(401).then((() => Gk(66333)))]))) : mk.push(Promise.all([Gk.e(402).then((() => Gk(66340)))])), super._gatherImports(kk, mk)
      }
      constructor(kk) {
        let mk = arguments.length > 2 ? arguments[2] : void 0;
        const Gk = {
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ak.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: wk.FragmentUrl,
          ...mk
        };
        Gk.engine || (Gk.engine = ak.b.LastCreatedEngine), super(Gk)
      }
    }
    wk.FragmentUrl = "pass";
    class Ek extends gk.e {
      _gatherImports(kk, mk) {
        kk ? (this._webGPUReady = !0, mk.push(Promise.all([Gk.e(403).then((() => Gk(66342)))]))) : mk.push(Promise.all([Gk.e(404).then((() => Gk(66347)))])), super._gatherImports(kk, mk)
      }
      constructor(kk) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: kk,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ak.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ek.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(kk) {
        if (!(kk < 0 || kk > 5)) switch (this._face = kk, this._face) {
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
    Ek.FragmentUrl = "passCube";
    (() => {
      var kk;
      let mk, Gk = lk,
        Qk = [];
      kk = class extends Gk {
        get face() {
          return this._effectWrapper.face
        }
        set face(kk) {
          this._effectWrapper.face = kk
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(kk, mk) {
          let Gk = arguments.length > 4 ? arguments[4] : void 0;
          const hk = {
            size: "number" === typeof mk ? mk : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Gk,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...mk
          };
          super(kk, wk.FragmentUrl, {
            effectWrapper: "number" !== typeof mk && mk.effectWrapper ? void 0 : new Ek(kk, Gk, hk),
            ...hk
          }), (0, dk.l)(this, Qk)
        }
        static _Parse(mk, Gk, Qk, hk) {
          return ek.c.Parse((() => new kk(mk.name, mk.options, Gk, mk.renderTargetSamplingMode, mk._engine, mk.reusable)), mk, Qk, hk)
        }
      }, (() => {
        const hk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gk[Symbol.metadata] ?? null) : void 0;
        mk = [(0, nk.G)()], (0, dk.h)(kk, null, mk, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: kk => "face" in kk,
            get: kk => kk.face
          },
          metadata: hk
        }, null, Qk), hk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hk
        })
      })()
    })();
    var Yk = Gk(43612);
    Yk.j, Yk.c;
    Gk(55016);
    var Ok = Gk(43605);
    const Kk = "image/png",
      bk = [134, 22, 135, 150, 246, 214, 150, 54];

    function tk(kk) {
      const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Gk = 0;
      for (let xk = 0; xk < bk.length; xk++)
        if (mk.getUint8(Gk++) !== bk[xk]) return Ck.c.Error("Not a babylon environment map"), null;
      let Qk, hk = "";
      for (; Qk = mk.getUint8(Gk++);) hk += String.fromCharCode(Qk);
      let ck = JSON.parse(hk);
      return ck = Bk(ck), ck.binaryDataPosition = Gk, ck.specular && (ck.specular.lodGenerationScale = ck.specular.lodGenerationScale || .8), ck
    }

    function Bk(kk) {
      if (kk.version > 2) throw new Error(`Unsupported babylon environment map version "${kk.version}". Latest supported version is "2".`);
      return 2 === kk.version ? kk : kk = {
        ...kk,
        version: 2,
        imageType: Kk
      }
    }

    function Nk(kk, mk) {
      const Gk = (mk = Bk(mk)).specular;
      let Qk = Math.log2(mk.width);
      if (Qk = Math.round(Qk) + 1, Gk.mipmaps.length !== 6 * Qk) throw new Error(`Unsupported specular mipmaps number "${Gk.mipmaps.length}"`);
      const hk = new Array(Qk);
      for (let ck = 0; ck < Qk; ck++) {
        hk[ck] = new Array(6);
        for (let Qk = 0; Qk < 6; Qk++) {
          const xk = Gk.mipmaps[6 * ck + Qk];
          hk[ck][Qk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + xk.position, xk.length)
        }
      }
      return hk
    }

    function Wk(kk, mk) {
      mk = Bk(mk);
      const Gk = new Array(6),
        Qk = mk.irradiance?.irradianceTexture;
      if (Qk) {
        if (6 !== Qk.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Qk.faces.length}"`);
        for (let hk = 0; hk < 6; hk++) {
          const ck = Qk.faces[hk];
          Gk[hk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + ck.position, ck.length)
        }
      }
      return Gk
    }

    function Vk(kk, mk, Gk) {
      const Qk = (Gk = Bk(Gk)).specular;
      if (!Qk) return Promise.resolve([]);
      kk._lodGenerationScale = Qk.lodGenerationScale;
      const ck = [],
        xk = Nk(mk, Gk);
      ck.push(Ak(kk, xk, Gk.imageType));
      const Hk = Gk.irradiance?.irradianceTexture;
      if (Hk) {
        const Qk = Wk(mk, Gk);
        let xk = null;
        Gk.irradiance?.irradianceTexture?.dominantDirection && (xk = hk.m.FromArray(Gk.irradiance.irradianceTexture.dominantDirection)), ck.push(yk(kk, Qk, Hk.size, Gk.imageType, xk))
      }
      return Promise.all(ck)
    }
    async function zk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
      return await new Promise(((jk, Mk) => {
        if (Gk) {
          const Gk = mk.createTexture(null, !0, !0, null, 1, null, (kk => {
            Mk(kk)
          }), kk);
          Qk?.onEffectCreatedObservable.addOnce((Hk => {
            Hk.executeWhenCompiled((() => {
              Qk.externalTextureSamplerBinding = !0, Qk.onApply = Qk => {
                Qk._bindTexture("textureSampler", Gk), Qk.setFloat2("scale", 1, mk._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
              }, mk.scenes.length && (mk.scenes[0].postProcessManager.directRender([Qk], dk, !0, ck, xk), mk.restoreDefaultFramebuffer(), Gk.dispose(), URL.revokeObjectURL(hk), jk())
            }))
          }))
        } else {
          if (mk._uploadImageToTexture(Zk, kk, ck, xk), Hk) {
            const Gk = Jk[xk];
            Gk && mk._uploadImageToTexture(Gk._texture, kk, ck, 0)
          }
          jk()
        }
      }))
    }
    async function Ak(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kk;
      const Qk = kk.rU();
      kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, Qk.updateTextureSamplingMode(3, kk), await Fk(kk, mk, !0, Gk), kk.isReady = !0
    }
    async function yk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk,
        hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ck = kk.rU(),
        xk = new Hk.d(ck, 5),
        dk = new Jk.e(ck, xk);
      kk._irradianceTexture = dk, dk._dominantDirection = hk, xk.isCube = !0, xk.format = 5, xk.type = 0, xk.generateMipMaps = !0, xk._cachedAnisotropicFilteringLevel = null, xk.generateMipMaps = !0, xk.width = Gk, xk.height = Gk, ck.updateTextureSamplingMode(3, xk), await Fk(xk, [mk], !1, Qk), ck.generateMipMapsForCubemap(xk), xk.isReady = !0
    }
    async function Fk(kk, mk, hk) {
      let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk;
      if (!(0, Qk.i)(kk.width)) throw new Error("Texture size must be a power of two");
      const dk = (0, ck.h)(kk.width) + 1,
        Zk = kk.rU();
      let jk = !1,
        Mk = !1,
        nk = null,
        ek = null,
        Xk = null;
      const Uk = Zk.getCaps();
      Uk.textureLOD ? Zk._features.supportRenderAndCopyToLodForFloatTextures ? Uk.textureHalfFloatRender && Uk.textureHalfFloatLinearFiltering ? (jk = !0, kk.type = 2) : Uk.textureFloatRender && Uk.textureFloatLinearFiltering && (jk = !0, kk.type = 1) : jk = !1 : (jk = !1, Mk = hk);
      let gk = 0;
      if (jk) Zk.isWebGPU ? (gk = 1, await Gk.e(386).then((() => Gk(66281)))) : await Gk.e(380).then((() => Gk(66284))), nk = new lk("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Zk, !1, void 0, kk.type, void 0, null, !1, void 0, gk), kk._isRGBD = !1, kk.invertY = !1, ek = Zk.createRenderTargetCubeTexture(kk.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: kk.type,
        format: 5
      });
      else if (kk._isRGBD = !0, kk.invertY = !0, Mk) {
        const mk = 3;
        Xk = {};
        const Gk = kk._lodGenerationScale,
          Qk = kk._lodGenerationOffset;
        for (let hk = 0; hk < mk; hk++) {
          const ck = (dk - 1) * Gk + Qk,
            xk = Qk + (ck - Qk) * (1 - hk / (mk - 1)),
            jk = Math.round(Math.min(Math.max(xk, 0), ck)),
            Mk = new Hk.d(Zk, 2);
          Mk.isCube = !0, Mk.invertY = !0, Mk.generateMipMaps = !1, Zk.updateTextureSamplingMode(2, Mk);
          const nk = new Jk.e(null);
          switch (nk._isCube = !0, nk._texture = Mk, Xk[jk] = nk, hk) {
            case 0:
              kk._lodTextureLow = nk;
              break;
            case 1:
              kk._lodTextureMid = nk;
              break;
            case 2:
              kk._lodTextureHigh = nk
          }
        }
      }
      const pk = [];
      for (let Gk = 0; Gk < mk.length; Gk++)
        for (let Qk = 0; Qk < 6; Qk++) {
          const hk = mk[Gk][Qk],
            ck = (0, Ok.j)(hk),
            Hk = new Blob([ck], {
              type: xk
            }),
            Jk = URL.createObjectURL(Hk);
          let dk;
          if (Zk._features.forceBitmapOverHTMLImageElement) dk = Zk.createImageBitmap(Hk, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async mk => await zk(mk, Zk, jk, nk, Jk, Qk, Gk, Mk, Xk, ek, kk)));
          else {
            const mk = new Image;
            mk.src = Jk, dk = new Promise(((hk, ck) => {
              mk.onload = () => {
                zk(mk, Zk, jk, nk, Jk, Qk, Gk, Mk, Xk, ek, kk).then((() => hk())).catch((kk => {
                  ck(kk)
                }))
              }, mk.onerror = kk => {
                ck(kk)
              }
            }))
          }
          pk.push(dk)
        }
      if (await Promise.all(pk), mk.length < dk) {
        let Gk;
        const Qk = Math.pow(2, dk - 1 - mk.length),
          hk = Qk * Qk * 4;
        switch (kk.type) {
          case 0:
            Gk = new Uint8Array(hk);
            break;
          case 2:
            Gk = new Uint16Array(hk);
            break;
          case 1:
            Gk = new Float32Array(hk)
        }
        for (let ck = mk.length; ck < dk; ck++)
          for (let mk = 0; mk < 6; mk++) Zk._uploadArrayBufferViewToTexture(ek?.texture || kk, Gk, mk, ck)
      }
      if (ek) {
        const mk = kk._irradianceTexture;
        kk._irradianceTexture = null, Zk._releaseTexture(kk), ek._swapAndDie(kk), kk._irradianceTexture = mk
      }
      nk && nk.dispose(), Mk && (kk._lodTextureHigh && kk._lodTextureHigh._texture && (kk._lodTextureHigh._texture.isReady = !0), kk._lodTextureMid && kk._lodTextureMid._texture && (kk._lodTextureMid._texture.isReady = !0), kk._lodTextureLow && kk._lodTextureLow._texture && (kk._lodTextureLow._texture.isReady = !0))
    }

    function fk(kk, mk) {
      const Gk = (mk = Bk(mk)).irradiance;
      if (!Gk) return;
      const Qk = new xk.d;
      hk.m.FromArrayToRef(Gk.x, 0, Qk.x), hk.m.FromArrayToRef(Gk.y, 0, Qk.y), hk.m.FromArrayToRef(Gk.z, 0, Qk.z), hk.m.FromArrayToRef(Gk.xx, 0, Qk.xx), hk.m.FromArrayToRef(Gk.yy, 0, Qk.yy), hk.m.FromArrayToRef(Gk.zz, 0, Qk.zz), hk.m.FromArrayToRef(Gk.yz, 0, Qk.yz), hk.m.FromArrayToRef(Gk.zx, 0, Qk.zx), hk.m.FromArrayToRef(Gk.xy, 0, Qk.xy), kk._sphericalPolynomial = Qk
    }
    var rk = Gk(54987);
    let sk = !1;
    class km {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, mk, Gk, Qk, hk) {
        if (Array.isArray(kk)) return;
        const ck = tk(kk);
        if (ck) {
          mk.width = ck.width, mk.height = ck.width;
          try {
            sk || (sk = !0, Jk.e.prototype._sphericalPolynomialTargetSize = 0, Jk.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Jk.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = rk.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((kk => {
                    this._texture._sphericalPolynomial = kk, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(kk) {
                this._texture && (this._texture._sphericalPolynomial = kk)
              },
              enumerable: !0,
              configurable: !0
            })), fk(mk, ck), Vk(mk, kk, ck).then((() => {
              mk.isReady = !0, mk.onLoadedObservable.notifyObservers(mk), mk.onLoadedObservable.clear(), Qk && Qk()
            }), (kk => {
              hk?.("Can not upload environment levels", kk)
            }))
          } catch (xk) {
            hk?.("Can not upload environment file", xk)
          }
        } else hk && hk("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55014: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      e: () => Zk
    });
    var Qk = Gk(43660),
      hk = Gk(43731),
      ck = Gk(43349),
      xk = Gk(43369),
      Hk = Gk(43768);
    const Jk = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class dk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
        this._fullscreenViewport = new hk.c(0, 0, 1, 1);
        const Gk = mk.positions ?? Jk.positions,
          ck = mk.indices ?? Jk.indices;
        this.engine = kk, this._vertexBuffers = {
          [Qk.f.PositionKind]: new Qk.f(kk, Gk, Qk.f.PositionKind, !1, !1, 2)
        }, this._indexBuffer = kk.createIndexBuffer(ck), this._indexBufferLength = ck.length, this._onContextRestoredObserver = kk.UGk.add((() => {
          this._indexBuffer = kk.createIndexBuffer(ck);
          for (const kk in this._vertexBuffers) {
            this._vertexBuffers[kk]._rebuild()
          }
        }))
      }
      setViewport() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(kk)
      }
      bindBuffers(kk) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, kk)
      }
      applyEffectWrapper(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = mk, this.engine.stencilState.stencilTest = Gk, this.engine.enableEffect(kk.drawWrapper), this.bindBuffers(kk.effect), kk.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(kk) {
        return void 0 !== kk.renderTarget
      }
      render(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!kk.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Gk = null === mk ? null : this._isRenderTargetTexture(mk) ? mk.renderTarget : mk;
        Gk && this.engine.bindFramebuffer(Gk), this.applyEffectWrapper(kk), this.draw(), Gk && this.engine.unBindFramebuffer(Gk), this.restoreStates()
      }
      dispose() {
        const kk = this._vertexBuffers[Qk.f.PositionKind];
        kk && (kk.dispose(), delete this._vertexBuffers[Qk.f.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.UGk.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Zk {
      static RegisterShaderCodeProcessing(kk, mk) {
        mk ? Zk._CustomShaderCodeProcessing[kk ?? ""] = mk : delete Zk._CustomShaderCodeProcessing[kk ?? ""]
      }
      static _GetShaderCodeProcessing(kk) {
        return Zk._CustomShaderCodeProcessing[kk] ?? Zk._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(kk) {
        this.options.name = kk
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
      set effect(kk) {
        this._drawWrapper.effect = kk
      }
      constructor(kk) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new ck.b(void 0, !0), this.onApplyObservable = new ck.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...kk,
          name: kk.name || "effectWrapper",
          engine: kk.engine,
          uniforms: kk.uniforms || kk.uniformNames || [],
          uniformNames: void 0,
          samplers: kk.samplers || kk.samplerNames || [],
          samplerNames: void 0,
          attributeNames: kk.attributeNames || ["position"],
          uniformBuffers: kk.uniformBuffers || [],
          defines: kk.defines || "",
          useShaderStore: kk.useShaderStore || !1,
          vertexUrl: kk.vertexUrl || kk.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: kk.fragmentShader || "pass",
          indexParameters: kk.indexParameters,
          blockCompilation: kk.blockCompilation || !1,
          shaderLanguage: kk.shaderLanguage || 0,
          onCompiled: kk.onCompiled || void 0,
          extraInitializations: kk.extraInitializations || void 0,
          extraInitializationsAsync: kk.extraInitializationsAsync || void 0,
          useAsPostProcess: kk.useAsPostProcess ?? !1,
          allowEmptySourceTexture: kk.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), kk.vertexUrl || kk.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.UGk.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Hk.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const mk = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, mk, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qk = arguments.length > 2 ? arguments[2] : void 0,
          hk = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, hk && this._importPromises.push(...hk);
        const ck = this.options.engine.isWebGPU && !Zk.ForceGLSL;
        this._gatherImports(ck, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(ck && this._webGPUReady ? Gk.e(393).then((() => Gk(66286))) : Gk.e(394).then((() => Gk(66292)))), void 0 !== Qk && Qk(ck, this._importPromises), ck && this._webGPUReady && (this.options.shaderLanguage = 1), kk || this.updateEffect(mk)
      }
      updateEffect() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Qk = arguments.length > 3 ? arguments[3] : void 0,
          hk = arguments.length > 4 ? arguments[4] : void 0,
          ck = arguments.length > 5 ? arguments[5] : void 0,
          Hk = arguments.length > 6 ? arguments[6] : void 0,
          Jk = arguments.length > 7 ? arguments[7] : void 0;
        const dk = Zk._GetShaderCodeProcessing(this.name);
        if (dk?.defineCustomBindings) {
          const Qk = mk?.slice() ?? [];
          Qk.push(...this.options.uniforms);
          const hk = Gk?.slice() ?? [];
          hk.push(...this.options.samplers), kk = dk.defineCustomBindings(this.name, kk, Qk, hk), mk = Qk, Gk = hk
        }
        this.options.defines = kk || "";
        const jk = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let Mk;
        Mk = this.options.extraInitializationsAsync ? async () => {
          await (jk?.()), await this.options.extraInitializationsAsync()
        }: jk, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Hk ?? this._shaderPath.vertex,
          fragment: Jk ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: mk || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Gk || this.options.samplers,
          defines: null !== kk ? kk : "",
          fallbacks: null,
          onCompiled: hk ?? this.options.onCompiled,
          onError: ck ?? null,
          indexParameters: Qk || this.options.indexParameters,
          processCodeAfterIncludes: dk?.processCodeAfterIncludes ? (kk, mk) => dk.processCodeAfterIncludes(this.name, kk, mk) : null,
          processFinalCode: dk?.processFinalCode ? (kk, mk) => dk.processFinalCode(this.name, kk, mk) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: Mk
        }, this.options.engine) : this._drawWrapper.effect = new xk.c(this._shaderPath, this.options.attributeNames, mk || this.options.uniforms, Gk || this.options.samplerNames, this.options.engine, kk, void 0, hk || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, Mk), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !kk && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Zk._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.rU().UGk.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Zk.ForceGLSL = !1, Zk._CustomShaderCodeProcessing = {}
  },
  54987: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(43497),
      hk = Gk(43515),
      ck = Gk(43493),
      xk = Gk(43506),
      Hk = Gk(43579);
    class Jk {
      constructor(kk, mk, Gk, Qk) {
        this.name = kk, this.worldAxisForNormal = mk, this.worldAxisForFileX = Gk, this.worldAxisForFileY = Qk
      }
    }
    class dk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.xGk()?.rU().flushFramebuffer();
        const mk = kk.getSize().width,
          Gk = kk._sphericalPolynomialTargetSize,
          Qk = Gk > 0 ? this._NearestPow2Floor(Gk) : 0,
          hk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          ck = Qk > 0 && Qk < mk && hk,
          xk = ck ? Math.max(0, Math.round(Math.log2(mk / Qk))) : 0,
          Hk = ck ? Math.max(1, Math.floor(mk / Math.pow(2, xk))) : mk,
          Jk = kk.readPixels(0, xk, void 0, !1),
          dk = kk.readPixels(1, xk, void 0, !1);
        let Zk, jk;
        kk.isRenderTarget ? (Zk = kk.readPixels(3, xk, void 0, !1), jk = kk.readPixels(2, xk, void 0, !1)) : (Zk = kk.readPixels(2, xk, void 0, !1), jk = kk.readPixels(3, xk, void 0, !1));
        const Mk = kk.readPixels(4, xk, void 0, !1),
          nk = kk.readPixels(5, xk, void 0, !1),
          ek = kk.gammaSpace,
          Xk = Qk > 0 && Qk < mk && !ck;
        return new Promise((kk => {
          Promise.all([dk, Jk, Zk, jk, Mk, nk]).then((Gk => {
            let [hk, ck, xk, Jk, dk, Zk] = Gk, jk = Hk;
            if (Xk) {
              const kk = 4;
              hk = this._DownsampleFace(hk, mk, Qk, kk), ck = this._DownsampleFace(ck, mk, Qk, kk), xk = this._DownsampleFace(xk, mk, Qk, kk), Jk = this._DownsampleFace(Jk, mk, Qk, kk), dk = this._DownsampleFace(dk, mk, Qk, kk), Zk = this._DownsampleFace(Zk, mk, Qk, kk), jk = Qk
            }
            const Mk = {
              size: jk,
              right: ck,
              left: hk,
              up: xk,
              down: Jk,
              front: dk,
              back: Zk,
              format: 5,
              type: hk instanceof Float32Array ? 1 : 0,
              gammaSpace: ek
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(Mk))
          }))
        }))
      }
      static _AreaElement(kk, mk) {
        return Math.atan2(kk * mk, Math.sqrt(kk * kk + mk * mk + 1))
      }
      static _DownsampleFace(kk, mk, Gk, Qk) {
        const hk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          ck = Gk * Gk * Qk,
          xk = new Float32Array(ck),
          Hk = mk / Gk,
          Jk = 1 / (Hk * Hk);
        for (let Zk = 0; Zk < Gk; Zk++) {
          const kk = Math.floor(Zk * Hk),
            ck = Math.floor((Zk + 1) * Hk);
          for (let dk = 0; dk < Gk; dk++) {
            const jk = Math.floor(dk * Hk),
              Mk = Math.floor((dk + 1) * Hk),
              nk = (Zk * Gk + dk) * Qk;
            for (let Gk = 0; Gk < Qk; Gk++) {
              let Hk = 0;
              for (let xk = kk; xk < ck; xk++)
                for (let kk = jk; kk < Mk; kk++) Hk += hk[(xk * mk + kk) * Qk + Gk];
              xk[nk + Gk] = Hk * Jk
            }
          }
        }
        if (kk instanceof Float32Array) return xk;
        const dk = new(0, kk.constructor)(ck);
        for (let Zk = 0; Zk < ck; Zk++) dk[Zk] = xk[Zk] + .5 | 0;
        return dk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gk = mk > 0 ? this._NearestPow2Floor(mk) : 0;
        if (Gk > 0 && kk.size > Gk) {
          const mk = 5 === kk.format ? 4 : 3,
            Qk = ["right", "left", "up", "down", "front", "back"],
            hk = {};
          for (const ck of Qk) hk[ck] = this._DownsampleFace(kk[ck], kk.size, Gk, mk);
          kk = {
            ...kk,
            ...hk,
            size: Gk
          }
        }
        const Qk = new ck.c;
        let Jk = 0;
        const dk = 2 / kk.size,
          Zk = dk,
          jk = .5 * dk,
          Mk = jk - 1;
        for (let ck = 0; ck < 6; ck++) {
          const mk = this._FileFaces[ck],
            Gk = kk[mk.name];
          let nk = Mk;
          const ek = 5 === kk.format ? 4 : 3;
          for (let ck = 0; ck < kk.size; ck++) {
            let Xk = Mk;
            for (let Zk = 0; Zk < kk.size; Zk++) {
              const Mk = mk.worldAxisForFileX.scale(Xk).add(mk.worldAxisForFileY.scale(nk)).add(mk.worldAxisForNormal);
              Mk.normalize();
              const Uk = this._AreaElement(Xk - jk, nk - jk) - this._AreaElement(Xk - jk, nk + jk) - this._AreaElement(Xk + jk, nk - jk) + this._AreaElement(Xk + jk, nk + jk);
              let gk = Gk[ck * kk.size * ek + Zk * ek + 0],
                lk = Gk[ck * kk.size * ek + Zk * ek + 1],
                pk = Gk[ck * kk.size * ek + Zk * ek + 2];
              isNaN(gk) && (gk = 0), isNaN(lk) && (lk = 0), isNaN(pk) && (pk = 0), 0 === kk.type && (gk /= 255, lk /= 255, pk /= 255), kk.gammaSpace && (gk = Math.pow((0, hk.d)(gk), xk.i), lk = Math.pow((0, hk.d)(lk), xk.i), pk = Math.pow((0, hk.d)(pk), xk.i));
              const qk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(gk, lk, pk);
                if (kk > qk) {
                  const mk = qk / kk;
                  gk *= mk, lk *= mk, pk *= mk
                }
              } else gk = (0, hk.d)(gk, 0, qk), lk = (0, hk.d)(lk, 0, qk), pk = (0, hk.d)(pk, 0, qk);
              const Ck = new Hk.d(gk, lk, pk);
              Qk.addLight(Mk, Ck, Uk), Jk += Uk, Xk += dk
            }
            nk += Zk
          }
        }
        const nk = 6 * (4 * Math.PI) / 6 / Jk;
        return Qk.scaleInPlace(nk), Qk.convertIncidentRadianceToIrradiance(), Qk.convertIrradianceToLambertianRadiance(), ck.d.FromHarmonics(Qk)
      }
    }
    dk._FileFaces = [new Jk("right", new Qk.m(1, 0, 0), new Qk.m(0, 0, -1), new Qk.m(0, -1, 0)), new Jk("left", new Qk.m(-1, 0, 0), new Qk.m(0, 0, 1), new Qk.m(0, -1, 0)), new Jk("up", new Qk.m(0, 1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, 1)), new Jk("down", new Qk.m(0, -1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, -1)), new Jk("front", new Qk.m(0, 0, 1), new Qk.m(1, 0, 0), new Qk.m(0, -1, 0)), new Jk("back", new Qk.m(0, 0, -1), new Qk.m(-1, 0, 0), new Qk.m(0, -1, 0))], dk.MAX_HDRI_VALUE = 4096, dk.PRESERVE_CLAMPED_COLORS = !1
  },
  55016: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Dispose: () => lk,
      DumpData: () => gk,
      DumpDataAsync: () => Uk,
      DumpFramebuffer: () => Xk,
      DumpTools: () => pk,
      EncodeImageAsync: () => ek,
      RegisterDumpTools: () => Ck
    });
    var Qk = Gk(43536),
      hk = Gk(55014),
      ck = Gk(43628),
      xk = Gk(43515),
      Hk = Gk(43358),
      Jk = Gk(43376),
      dk = Gk(43603),
      Zk = Gk(43545);
    let jk = null;
    async function Mk() {
      return jk || (jk = async function() {
        const kk = Hk.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        kk instanceof OffscreenCanvas && Jk.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: mk
        } = await Promise.resolve().then((() => Gk(43365)));
        if (!mk.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Qk = new mk(kk, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Hk.b.Instances.pop(), Hk.b.OnEnginesDisposedObservable.add((kk => {
          Qk && kk !== Qk && !Qk.gGk && 0 === Hk.b.Instances.length && lk()
        })), Qk.getCaps().parallelShaderCompile = void 0;
        const ck = new hk.c(Qk),
          {
            passPixelShader: xk
          } = await Gk.e(402).then((() => Gk(66340))),
          dk = new hk.e({
            engine: Qk,
            name: xk.name,
            fragmentShader: xk.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: kk,
          dumpEngine: {
            engine: Qk,
            renderer: ck,
            wrapper: dk
          }
        }
      }()), await jk
    }
    let nk = (() => {
      var kk;
      let mk, Gk = [];
      return kk = class {
        static async EncodeImageAsync(kk, mk, Gk, Qk, hk, xk) {
          const Hk = await Mk(),
            Jk = Hk.dumpEngine;
          Jk.engine.setSize(mk, Gk, !0);
          const dk = Jk.engine.createRawTexture(kk, mk, Gk, 5, !1, !hk, 1);
          return Jk.renderer.setViewport(), Jk.renderer.applyEffectWrapper(Jk.wrapper), Jk.wrapper.effect._bindTexture("textureSampler", dk), Jk.renderer.draw(), dk.dispose(), await new Promise(((kk, mk) => {
            ck.f.ToBlob(Hk.canvas, (Gk => {
              Gk ? kk(Gk) : mk(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Qk, xk)
          }))
        }
      }, (() => {
        const hk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        mk = [Zk.g], (0, Qk.h)(kk, null, mk, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: kk => "EncodeImageAsync" in kk,
            get: kk => kk.EncodeImageAsync
          },
          metadata: hk
        }, null, Gk), hk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hk
        }), (0, Qk.l)(kk, Gk)
      })(), kk
    })();
    const ek = nk.EncodeImageAsync;
    async function Xk(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        ck = arguments.length > 5 ? arguments[5] : void 0,
        xk = arguments.length > 6 ? arguments[6] : void 0;
      const Hk = await Gk.readPixels(0, 0, kk, mk);
      gk(kk, mk, new Uint8Array(Hk.buffer), Qk, hk, ck, !0, void 0, xk)
    }
    async function Uk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        hk = arguments.length > 4 ? arguments[4] : void 0,
        Hk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Zk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        jk = arguments.length > 7 ? arguments[7] : void 0;
      if (Gk instanceof Float32Array) {
        const kk = new Uint8Array(Gk.length);
        let mk = Gk.length;
        for (; mk--;) {
          const Qk = Gk[mk];
          kk[mk] = Math.round(255 * (0, xk.d)(Qk))
        }
        Gk = kk
      }
      const Mk = await nk.EncodeImageAsync(Gk, kk, mk, Qk, Hk, jk);
      void 0 !== hk && ck.f.DownloadBlob(Mk, hk), Mk.type !== Qk && Jk.c.Warn(`DumpData: The requested mimeType '${Qk}' is not supported. The result has mimeType '${Mk.type}' instead.`);
      const ek = await Mk.arrayBuffer();
      return Zk ? ek : `data:${Qk};base64,${(0,dk.g)(ek)}`
    }

    function gk(kk, mk, Gk, Qk) {
      let hk = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== hk || Qk || (hk = ""), Uk(kk, mk, Gk, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", hk, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((kk => {
        Qk && Qk(kk)
      }))
    }

    function lk() {
      jk && (jk?.then((kk => {
        kk.canvas instanceof HTMLCanvasElement && kk.canvas.remove(), kk.dumpEngine && (kk.dumpEngine.engine.dispose(), kk.dumpEngine.renderer.dispose(), kk.dumpEngine.wrapper.dispose())
      })), jk = null)
    }
    const pk = {
      DumpData: gk,
      DumpDataAsync: Uk,
      DumpFramebuffer: Xk,
      Dispose: lk
    };
    let qk = !1;

    function Ck() {
      if (qk) return;
      qk = !0;
      ck.f.DumpData = gk, ck.f.DumpDataAsync = Uk, ck.f.DumpFramebuffer = Xk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);