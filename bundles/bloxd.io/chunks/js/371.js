export const id = 371;
export const ids = [371];
export const modules = {
  55043: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _ENVTextureLoader: () => tr
    });
    var kt = Bt(43464),
      St = Bt(43504),
      Nt = Bt(43519),
      gt = Bt(43495),
      Lt = Bt(43362),
      Yt = Bt(43538),
      Dt = (Bt(43611), Bt(43543)),
      dt = Bt(43631),
      xt = Bt(43367),
      nt = Bt(43388),
      Ut = Bt(43548),
      Mt = Bt(43558),
      it = Bt(43531),
      Wt = Bt(43433),
      ft = Bt(55046);
    let Kt = (() => {
        var tt;
        let rt, Nt, gt, Lt, Yt, nt, Wt, Kt, Zt, Qt, wt, ht, Ot, jt, Pt, ct, bt = [],
          mt = [],
          yt = [],
          Ft = [],
          pt = [],
          st = [],
          Ct = [],
          Vt = [],
          Tt = [],
          ut = [],
          Jt = [],
          At = [],
          qt = [],
          zt = [],
          lt = [],
          ot = [],
          et = [],
          Ht = [],
          vt = [],
          It = [],
          Gt = [],
          Rt = [],
          Et = [],
          tr = [],
          rr = [],
          Br = [],
          kr = [],
          Sr = [],
          Nr = [];
        return tt = class {
          static get ForceGLSL() {
            return ft.f.ForceGLSL
          }
          static set ForceGLSL(tt) {
            ft.f.ForceGLSL = tt
          }
          static RegisterShaderCodeProcessing(tt, rt) {
            ft.f.RegisterShaderCodeProcessing(tt, rt)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(tt) {
            this._effectWrapper.name = tt
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(tt) {
            this._effectWrapper.alphaMode = tt
          }
          get samples() {
            return this._samples
          }
          set samples(tt) {
            this._samples = Math.min(tt, this._engine.getCaps().maxMSAASamples), this._textures.forEach((tt => {
              tt.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(tt) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), tt && (this._onActivateObserver = this.onActivateObservable.add(tt))
          }
          set onSizeChanged(tt) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(tt)
          }
          set onApply(tt) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(tt)
          }
          set onBeforeRender(tt) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt)
          }
          set onAfterRender(tt) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(tt) {
            this._forcedOutputTexture = tt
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
          constructor(rt, Bt, kt, Nt, gt, Lt) {
            let Yt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              nt = arguments.length > 7 ? arguments[7] : void 0,
              Ut = arguments.length > 8 ? arguments[8] : void 0,
              Mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              it = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Wt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Kt = arguments.length > 12 ? arguments[12] : void 0,
              Zt = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Qt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              wt = arguments.length > 15 ? arguments[15] : void 0,
              ht = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Dt.k)(this, bt), null), this.uniqueId = (0, Dt.k)(this, mt, void 0), this.width = ((0, Dt.k)(this, yt), (0, Dt.k)(this, Ft, -1)), this.height = ((0, Dt.k)(this, pt), (0, Dt.k)(this, st, -1)), this.nodeMaterialSource = ((0, Dt.k)(this, Ct), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Dt.k)(this, Vt, void 0), this.clearColor = ((0, Dt.k)(this, Tt), (0, Dt.k)(this, ut, void 0)), this.autoClear = ((0, Dt.k)(this, Jt), (0, Dt.k)(this, At, !0)), this.forceAutoClearInAlphaMode = ((0, Dt.k)(this, qt), (0, Dt.k)(this, zt, !1)), this.alphaConstants = ((0, Dt.k)(this, lt), (0, Dt.k)(this, ot, void 0)), this.animations = ((0, Dt.k)(this, et), []), this.enablePixelPerfectMode = (0, Dt.k)(this, Ht, !1), this.forceFullscreenViewport = ((0, Dt.k)(this, vt), (0, Dt.k)(this, It, !0)), this.inspectableCustomProperties = (0, Dt.k)(this, Gt), this.scaleMode = (0, Dt.k)(this, Rt, 1), this.alwaysForcePOT = ((0, Dt.k)(this, Et), (0, Dt.k)(this, tr, !1)), this._samples = ((0, Dt.k)(this, rr), (0, Dt.k)(this, Br, 1)), this.adaptScaleToCurrentViewport = ((0, Dt.k)(this, kr), (0, Dt.k)(this, Sr, !1)), this.doNotSerialize = ((0, Dt.k)(this, Nr), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new dt.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new St.k(1, 1), this._texelSize = St.k.Zero(), this.onActivateObservable = new xt.c, this.onSizeChangedObservable = new xt.c, this.onApplyObservable = new xt.c, this.onBeforeRenderObservable = new xt.c, this.onAfterRenderObservable = new xt.c, this.Hrt = new xt.c, Xt();
            let Ot, jt = 1,
              Pt = null;
            if (kt && !Array.isArray(kt)) {
              const tt = kt;
              kt = tt.uniforms ?? null, Nt = tt.samplers ?? null, jt = tt.size ?? 1, Lt = tt.camera ?? null, Yt = tt.samplingMode ?? 1, nt = tt.engine, Ut = tt.reusable, Mt = Array.isArray(tt.defines) ? tt.defines.join("\n") : tt.defines ?? null, it = tt.textureType ?? 0, Wt = tt.vertexUrl ?? "postprocess", Kt = tt.indexParameters, Zt = tt.blockCompilation ?? !1, Qt = tt.textureFormat ?? 5, wt = tt.shaderLanguage ?? 0, Pt = tt.uniformBuffers ?? null, ht = tt.extraInitializations, Ot = tt.effectWrapper
            } else gt && (jt = "number" === typeof gt ? gt : {
              width: gt.width,
              height: gt.height
            });
            if (this._useExistingThinPostProcess = !!Ot, this._effectWrapper = Ot ?? new ft.f({
                name: rt,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Bt,
                engine: nt || Lt?.ert().eW(),
                uniforms: kt,
                samplers: Nt,
                uniformBuffers: Pt,
                defines: Mt,
                vertexUrl: Wt,
                indexParameters: Kt,
                blockCompilation: !0,
                shaderLanguage: wt,
                extraInitializations: void 0
              }), this.name = rt, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Lt ? (this._camera = Lt, this._scene = Lt.ert(), Lt.attachPostProcess(this), this._engine = this._scene.eW(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : nt && (this._engine = nt, this._engine.postProcesses.push(this)), this._options = jt, this.renderTargetSamplingMode = Yt || 1, this._reusable = Ut || !1, this._textureType = it, this._textureFormat = Qt, this._shaderLanguage = wt || 0, this._samplers = Nt || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Bt, this._vertexUrl = Wt, this._parameters = kt || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Pt || [], this._indexParameters = Kt, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const rt = [];
              this._gatherImports(this._engine.isWebGPU && !tt.ForceGLSL, rt), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(Zt, Mt, ht, rt)
            }
          }
          _gatherImports() {
            let tt = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? tt.push(Promise.all([Bt.e(394).then((() => Bt(66124)))])) : tt.push(Promise.all([Bt.e(395).then((() => Bt(66129)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          eW() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(tt) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = tt, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new dt.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kt = arguments.length > 3 ? arguments[3] : void 0,
              St = arguments.length > 4 ? arguments[4] : void 0,
              Nt = arguments.length > 5 ? arguments[5] : void 0,
              gt = arguments.length > 6 ? arguments[6] : void 0,
              Lt = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(tt, rt, Bt, kt, St, Nt, gt, Lt), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let St = 0; St < this._textureCache.length; St++)
              if (this._textureCache[St].texture.width === tt.width && this._textureCache[St].texture.height === tt.height && this._textureCache[St].postProcessChannel === Bt && this._textureCache[St].texture._generateDepthBuffer === rt.generateDepthBuffer && this._textureCache[St].texture.samples === rt.samples) return this._textureCache[St].texture;
            const kt = this._engine.createRenderTargetTexture(tt, rt);
            return this._textureCache.push({
              texture: kt,
              postProcessChannel: Bt,
              lastUsedRenderId: -1
            }), kt
          }
          _flushTextureCache() {
            const tt = this._renderId;
            for (let rt = this._textureCache.length - 1; rt >= 0; rt--)
              if (tt - this._textureCache[rt].lastUsedRenderId > 100) {
                let tt = !1;
                for (let Bt = 0; Bt < this._textures.length; Bt++)
                  if (this._textures.data[Bt] === this._textureCache[rt].texture) {
                    tt = !0;
                    break
                  } tt || (this._textureCache[rt].texture.dispose(), this._textureCache.splice(rt, 1))
              }
          }
          resize(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = tt, this.height = rt;
            let Nt = null;
            if (Bt)
              for (let Yt = 0; Yt < Bt._postProcesses.length; Yt++)
                if (null !== Bt._postProcesses[Yt]) {
                  Nt = Bt._postProcesses[Yt];
                  break
                } const gt = {
                width: this.width,
                height: this.height
              },
              Lt = {
                generateMipMaps: kt,
                generateDepthBuffer: St || Nt === this,
                generateStencilBuffer: (St || Nt === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(gt, Lt, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(gt, Lt, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let tt;
            if (this._shareOutputWithPostProcess) tt = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) tt = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let rt;
              tt = this.inputTexture;
              for (let Bt = 0; Bt < this._textureCache.length; Bt++)
                if (this._textureCache[Bt].texture === tt) {
                  rt = this._textureCache[Bt];
                  break
                } rt && (rt.lastUsedRenderId = this._renderId)
            }
            return tt
          }
          activate(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Bt = arguments.length > 2 ? arguments[2] : void 0;
            const St = null === tt || void 0 !== tt.cameraRigMode ? tt || this._camera : null,
              Nt = St?.ert() ?? tt,
              gt = Nt.eW(),
              Lt = gt.getCaps().maxTextureSize,
              Yt = (rt ? rt.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Dt = (rt ? rt.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let dt = this._options.width || Yt,
              xt = this._options.height || Dt;
            const nt = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Ut = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const tt = gt.currentViewport;
                tt && (dt *= tt.width, xt *= tt.height)
              }(nt || this.alwaysForcePOT) && (this._options.width || (dt = gt.needPOTTextures ? (0, kt.f)(dt, Lt, this.scaleMode) : dt), this._options.height || (xt = gt.needPOTTextures ? (0, kt.f)(xt, Lt, this.scaleMode) : xt)), this.width === dt && this.height === xt && (Ut = this._getTarget()) || this.resize(dt, xt, St, nt, Bt), this._textures.forEach((tt => {
                tt.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(tt, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Ut || (Ut = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Yt / dt, Dt / xt), this._engine.bindFramebuffer(Ut, 0, Yt, Dt, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(Ut, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(St), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Nt.clearColor, Nt._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Ut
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
            let tt;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.eW().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), tt = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", tt?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let tt = this._textureCache.length - 1; tt >= 0; tt--) this._textureCache[tt].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(tt) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = tt.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(tt) {
            let rt;
            if (tt = tt || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (rt = this._parentContainer.postProcesses.indexOf(this), rt > -1 && this._parentContainer.postProcesses.splice(rt, 1), this._parentContainer = null), rt = this._engine.postProcesses.indexOf(this), -1 !== rt && this._engine.postProcesses.splice(rt, 1), this.Hrt.notifyObservers(), tt) {
              if (tt.detachPostProcess(this), rt = tt._postProcesses.indexOf(this), 0 === rt && tt._postProcesses.length > 0) {
                const tt = this._camera._getFirstPostProcess();
                tt && tt.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const tt = Mt.c.Serialize(this),
              rt = this.getCamera() || this._scene && this._scene.activeCamera;
            return tt.customType = "BABYLON." + this.getClassName(), tt.cameraId = rt ? rt.id : null, tt.reusable = this._reusable, tt.textureType = this._textureType, tt.fragmentUrl = this._fragmentUrl, tt.parameters = this._parameters, tt.samplers = this._samplers, tt.uniformBuffers = this._uniformBuffers, tt.options = this._options, tt.defines = this._postProcessDefines, tt.textureFormat = this._textureFormat, tt.vertexUrl = this._vertexUrl, tt.indexParameters = this._indexParameters, tt
          }
          clone() {
            const rt = this.serialize();
            rt._engine = this._engine, rt.cameraId = null;
            const Bt = tt.Parse(rt, this._scene, "");
            return Bt ? (Bt.onActivateObservable = this.onActivateObservable.clone(), Bt.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Bt.onApplyObservable = this.onApplyObservable.clone(), Bt.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Bt.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Bt._prePassEffectConfiguration = this._prePassEffectConfiguration, Bt) : null
          }
          static Parse(tt, rt, Bt) {
            const kt = (0, it.b)(tt.customType);
            if (!kt || !kt._Parse) return null;
            const St = rt ? rt.getCameraById(tt.cameraId) : null;
            return kt._Parse(tt, St, rt, Bt)
          }
          static _Parse(rt, Bt, kt, St) {
            return Mt.c.Parse((() => new tt(rt.name, rt.fragmentUrl, rt.parameters, rt.samplers, rt.options, Bt, rt.renderTargetSamplingMode, rt._engine, rt.reusable, rt.defines, rt.textureType, rt.vertexUrl, rt.indexParameters, !1, rt.textureFormat)), rt, kt, St)
          }
        }, (() => {
          const Bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          rt = [(0, Ut.G)()], Nt = [(0, Ut.G)()], gt = [(0, Ut.G)()], Lt = [(0, Ut.G)()], Yt = [(0, Ut.G)()], nt = [(0, Ut.n)()], Wt = [(0, Ut.G)()], Kt = [(0, Ut.G)()], Zt = [(0, Ut.G)()], Qt = [(0, Ut.G)()], wt = [(0, Ut.G)()], ht = [(0, Ut.G)()], Ot = [(0, Ut.G)()], jt = [(0, Ut.G)()], Pt = [(0, Ut.G)("samples")], ct = [(0, Ut.G)()], (0, Dt.g)(tt, null, Nt, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name
            },
            metadata: Bt
          }, null, bt), (0, Dt.g)(tt, null, Zt, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaMode" in tt,
              get: tt => tt.alphaMode
            },
            metadata: Bt
          }, null, bt), (0, Dt.g)(null, null, rt, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: tt => "uniqueId" in tt,
              get: tt => tt.uniqueId,
              set: (tt, rt) => {
                tt.uniqueId = rt
              }
            },
            metadata: Bt
          }, mt, yt), (0, Dt.g)(null, null, gt, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: tt => "width" in tt,
              get: tt => tt.width,
              set: (tt, rt) => {
                tt.width = rt
              }
            },
            metadata: Bt
          }, Ft, pt), (0, Dt.g)(null, null, Lt, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: tt => "height" in tt,
              get: tt => tt.height,
              set: (tt, rt) => {
                tt.height = rt
              }
            },
            metadata: Bt
          }, st, Ct), (0, Dt.g)(null, null, Yt, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "renderTargetSamplingMode" in tt,
              get: tt => tt.renderTargetSamplingMode,
              set: (tt, rt) => {
                tt.renderTargetSamplingMode = rt
              }
            },
            metadata: Bt
          }, Vt, Tt), (0, Dt.g)(null, null, nt, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "clearColor" in tt,
              get: tt => tt.clearColor,
              set: (tt, rt) => {
                tt.clearColor = rt
              }
            },
            metadata: Bt
          }, ut, Jt), (0, Dt.g)(null, null, Wt, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: tt => "autoClear" in tt,
              get: tt => tt.autoClear,
              set: (tt, rt) => {
                tt.autoClear = rt
              }
            },
            metadata: Bt
          }, At, qt), (0, Dt.g)(null, null, Kt, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceAutoClearInAlphaMode" in tt,
              get: tt => tt.forceAutoClearInAlphaMode,
              set: (tt, rt) => {
                tt.forceAutoClearInAlphaMode = rt
              }
            },
            metadata: Bt
          }, zt, lt), (0, Dt.g)(null, null, Qt, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaConstants" in tt,
              get: tt => tt.alphaConstants,
              set: (tt, rt) => {
                tt.alphaConstants = rt
              }
            },
            metadata: Bt
          }, ot, et), (0, Dt.g)(null, null, wt, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "enablePixelPerfectMode" in tt,
              get: tt => tt.enablePixelPerfectMode,
              set: (tt, rt) => {
                tt.enablePixelPerfectMode = rt
              }
            },
            metadata: Bt
          }, Ht, vt), (0, Dt.g)(null, null, ht, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceFullscreenViewport" in tt,
              get: tt => tt.forceFullscreenViewport,
              set: (tt, rt) => {
                tt.forceFullscreenViewport = rt
              }
            },
            metadata: Bt
          }, It, Gt), (0, Dt.g)(null, null, Ot, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "scaleMode" in tt,
              get: tt => tt.scaleMode,
              set: (tt, rt) => {
                tt.scaleMode = rt
              }
            },
            metadata: Bt
          }, Rt, Et), (0, Dt.g)(null, null, jt, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: tt => "alwaysForcePOT" in tt,
              get: tt => tt.alwaysForcePOT,
              set: (tt, rt) => {
                tt.alwaysForcePOT = rt
              }
            },
            metadata: Bt
          }, tr, rr), (0, Dt.g)(null, null, Pt, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: tt => "_samples" in tt,
              get: tt => tt._samples,
              set: (tt, rt) => {
                tt._samples = rt
              }
            },
            metadata: Bt
          }, Br, kr), (0, Dt.g)(null, null, ct, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: tt => "adaptScaleToCurrentViewport" in tt,
              get: tt => tt.adaptScaleToCurrentViewport,
              set: (tt, rt) => {
                tt.adaptScaleToCurrentViewport = rt
              }
            },
            metadata: Bt
          }, Sr, Nr), Bt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bt
          })
        })(), tt
      })(),
      Zt = !1;

    function Xt() {
      Zt || (Zt = !0, Wt.c.prototype.setTextureFromPostProcess = function(tt, rt, Bt) {
        let kt = null;
        rt && (rt._forcedOutputTexture ? kt = rt._forcedOutputTexture : rt._textures.data[rt._currentRenderTextureInd] && (kt = rt._textures.data[rt._currentRenderTextureInd])), this._bindTexture(tt, kt?.texture ?? null, Bt)
      }, Wt.c.prototype.setTextureFromPostProcessOutput = function(tt, rt, Bt) {
        this._bindTexture(tt, rt?._outputTexture?.texture ?? null, Bt)
      }, nt.e.prototype.setTextureFromPostProcess = function(tt, rt) {
        this._engine.setTextureFromPostProcess(this._samplers[tt], rt, tt)
      }, nt.e.prototype.setTextureFromPostProcessOutput = function(tt, rt) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[tt], rt, tt)
      }, (0, it.f)("BABYLON.PostProcess", Kt))
    }
    var Qt = Bt(43394),
      wt = Bt(55039),
      ht = Bt(43664),
      Ot = Bt(43643),
      jt = Bt(43672),
      Pt = Bt(43511),
      ct = Bt(43430),
      bt = Bt(43714);
    class mt {
      get renderList() {
        return this._renderList
      }
      set renderList(tt) {
        this._renderList !== tt && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), tt && (this._unObserveRenderList = (0, Pt.i)(tt, this._renderListHasChanged)), this._renderList = tt)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(tt) {
        tt !== this._disableImageProcessing && (this._disableImageProcessing = tt, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(tt) {
        this._disableDepthPrePass = tt, this._renderingManager.disableDepthPrePass = tt
      }
      get name() {
        return this._name
      }
      set name(tt) {
        if (this._name !== tt) {
          if (this._name = tt, this._sceneUBOs)
            for (let tt = 0; tt < this._sceneUBOs.length; ++tt) this._sceneUBOs[tt].name = `Scene ubo #${tt} for ${this.name}`;
          if (this._scene)
            for (let tt = 0; tt < this._renderPassIds.length; ++tt) {
              const rt = this._renderPassIds[tt];
              this._engine._renderPassNames[rt] = `${this._name}#${tt}`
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
      setMaterialForRendering(tt, rt) {
        let Bt;
        Bt = Array.isArray(tt) ? tt : [tt];
        for (let kt = 0; kt < Bt.length; ++kt)
          for (let tt = 0; tt < this.options.numPasses; ++tt) {
            let St = Bt[kt];
            Bt[kt].isAnInstance && (St = Bt[kt].sourceMesh), St.setMaterialForRenderPass(this._renderPassIds[tt], void 0 !== rt ? Array.isArray(rt) ? rt[tt] : rt : void 0)
          }
      }
      _freezeActiveMeshes(tt) {
        this._freezeActiveMeshesCancel = (0, ct.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, tt)
            for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((tt, rt) => {
          this._freezeActiveMeshesCancel = null, rt ? (Qt.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), tt && Qt.d.Error(tt)) : (Qt.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), tt && (Qt.d.Error(tt), tt.stack && Qt.d.Error(tt.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
        this._isFrozen = !1
      }
      constructor(tt, rt, Bt) {
        this._unObserveRenderList = null, this._renderListHasChanged = (tt, rt) => {
          const Bt = this._renderList ? this._renderList.length : 0;
          if (0 === rt && Bt > 0 || 0 === Bt)
            for (const kt of this._scene.meshes) kt._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new xt.c, this.onAfterRenderObservable = new xt.c, this.onBeforeRenderingManagerRenderObservable = new xt.c, this.onAfterRenderingManagerRenderObservable = new xt.c, this.onInitRenderingObservable = new xt.c, this.onFinishRenderingObservable = new xt.c, this.onFastPathRenderObservable = new xt.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new dt.f(256), this._activeBoundingBoxes = new dt.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = tt, this._scene = rt, this._engine = this._scene.eW(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Bt
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new jt.b(rt), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const tt of this._scene.lights) tt.getTypeID() === bt.c.LIGHTTYPEID_CLUSTERED_CONTAINER && tt.isSupported && tt._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let tt = 0; tt < this.options.numPasses; ++tt) this._engine.releaseRenderPassId(this._renderPassIds[tt]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let tt = 0; tt < this.options.numPasses; ++tt) this._renderPassIds[tt] = this._engine.createRenderPassId(`${this.name}#${tt}`)
      }
      _createSceneUBO(tt, rt) {
        const Bt = this._scene.eW(),
          kt = new Ot.b(Bt, void 0, rt, tt, void 0, !1);
        return kt.addUniform("viewProjection", 16), rt && kt.addUniform("viewProjectionR", 16), kt.addUniform("view", 16), kt.addUniform("projection", 16), kt.addUniform("vEyePosition", 4), kt.addUniform("inverseProjection", 16), kt
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const tt = this._engine._currentRenderTarget,
          rt = !(!tt || !tt.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const tt = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${tt} for ${this.name}`, rt)), this._sceneUBOIsMultiview.push(rt)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== rt && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, rt), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = rt);
        const Bt = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Bt.unbindEffect(), Bt
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(tt) {
        this._refreshRate = tt, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(tt, rt) {
        this.prepareRenderList(), this.initRender(tt, rt);
        const Bt = this._checkReadiness();
        return this.finishRender(), Bt
      }
      prepareRenderList() {
        const tt = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let rt = 0; rt < this._waitingRenderList.length; rt++) {
              const Bt = this._waitingRenderList[rt],
                kt = tt.getMeshById(Bt);
              kt && this.renderList.push(kt)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const tt = this._scene.meshes;
          for (let rt = 0; rt < tt.length; rt++) {
            const Bt = tt[rt];
            this.renderListPredicate(Bt) && this.renderList.push(Bt)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(tt, rt) {
        const Bt = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Bt && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Bt.getViewMatrix(), Bt.getProjectionMatrix(!0)), this._scene._activeCamera = Bt, this._engine.setViewport(Bt.rigParent ? Bt.rigParent.viewport : Bt.viewport, tt, rt)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const tt = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (tt.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), tt._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== tt.activeCamera && tt.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), tt.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[tt], this.onBeforeRenderObservable.notifyObservers(tt);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(tt);
        else {
          const rt = this._prepareRenderingManager(tt),
            Bt = this._scene.getOutlineRenderer?.(),
            kt = Bt?.enabled;
          Bt && (Bt.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(tt), this._renderingManager.render(this.customRenderFunction, rt, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(tt), Bt && (Bt.enabled = kt)
        }
        rt || this.onAfterRenderObservable.notifyObservers(tt), this._engine.currentRenderPassId = Bt
      }
      _checkReadiness() {
        const tt = this._scene,
          rt = this._engine.currentRenderPassId;
        let Bt = !0;
        tt.getViewMatrix() || tt.updateTransformMatrix();
        const kt = this.options.numPasses;
        for (let St = 0; St < kt && Bt; St++) {
          const rt = this.renderList ? this.renderList : tt.frameGraph ? tt.meshes : tt.getActiveMeshes().data,
            Nt = this.renderList || tt.frameGraph ? rt.length : tt.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[St], this.onBeforeRenderObservable.notifyObservers(St);
          let gt = null,
            Lt = Nt;
          this.getCustomRenderList && (gt = this.getCustomRenderList(St, rt, Nt), gt && (Lt = gt.length)), gt || (gt = rt), this.options.doNotChangeAspectRatio || tt.updateTransformMatrix(!0);
          for (let tt = 0; tt < Lt && Bt; ++tt) {
            const rt = gt[tt];
            if (!rt.isEnabled() || rt.isBlocked || !rt.isVisible || !rt.vrt) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(rt, this.refreshRate, !0)) {
                Bt = !1;
                continue
              }
            } else if (!rt.isReady(!0)) {
              Bt = !1;
              continue
            }
            let kt = rt._edgesRenderer,
              St = rt.hasThinInstances;
            if (rt.isAnInstance) {
              const tt = rt.sourceMesh;
              tt.edgesShareWithInstances && tt._edgesRenderer?.isEnabled && (kt = tt._edgesRenderer, St = !0)
            } else rt.hasInstances && rt.edgesShareWithInstances && (St = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && kt?.isEnabled && (kt.isReady(St) || (Bt = !1))
          }
          if (this.renderParticles && tt.particlesEnabled) {
            const rt = this.particleSystemList || tt.particleSystems;
            for (const tt of rt) tt.isReady() || (Bt = !1)
          }
          if (this.renderSprites && tt.spritesEnabled) {
            const rt = this.spriteManagerList || tt.spriteManagers;
            if (rt)
              for (const kt of rt) tt.activeCamera && 0 === (kt.layerMask & tt.activeCamera.layerMask) || kt.isReady && !kt.isReady() && (Bt = !1)
          }
          this.onAfterRenderObservable.notifyObservers(St), kt > 1 && (tt.incrementRenderId(), tt.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = rt, Bt
      }
      _prepareRenderingManager() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this._scene;
        let kt, St, Nt = null;
        const gt = this.renderList ? this.renderList : Bt.frameGraph ? Bt.meshes : Bt.getActiveMeshes().data,
          Lt = this.renderList || Bt.frameGraph ? gt.length : Bt.getActiveMeshes().length;
        if (this.getCustomRenderList && (Nt = this.getCustomRenderList(tt, gt, Lt)), Nt) kt = Nt.length, St = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !rt && !this._engine.isWebGPU) return gt;
          this._defaultRenderListPrepared = !0, Nt = gt, kt = Lt, St = !this.renderList || this.forceLayerMaskCheck
        }
        const Yt = Bt.activeCamera,
          Dt = this.cameraForLOD ?? Yt,
          dt = Bt.getBoundingBoxRenderer?.();
        if (Bt._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && dt) {
            dt.reset();
            for (let tt = 0; tt < this._activeBoundingBoxes.length; tt++) {
              const rt = this._activeBoundingBoxes.data[tt];
              dt.renderList.push(rt)
            }
          }
          return Nt
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), dt && dt.reset(), this.renderMeshes) {
          const tt = Bt.getRenderId(),
            rt = Bt.getFrameId();
          for (let gt = 0; gt < kt; gt++) {
            const kt = Nt[gt];
            if (kt && !kt.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(kt, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!kt.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Nt, gt;
              if (Dt) {
                const tt = kt._internalAbstractMeshDataInfo._currentLOD.get(Dt);
                tt && tt[1] === rt ? Nt = tt[0] : (Nt = Bt.customLODSelector ? Bt.customLODSelector(kt, Dt) : kt.getLOD(Dt), tt ? (tt[0] = Nt, tt[1] = rt) : kt._internalAbstractMeshDataInfo._currentLOD.set(Dt, [Nt, rt]))
              } else Nt = kt;
              if (!Nt) continue;
              if (Nt !== kt && 0 !== Nt.billboardMode && Nt.computeWorldMatrix(), Nt._preActivateForIntermediateRendering(tt), gt = !(!St || !Yt) && 0 === (kt.layerMask & Yt.layerMask), kt.isEnabled() && kt.isVisible && kt.vrt && !gt) {
                if (this._activeMeshes.push(kt), Nt._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Nt !== kt && Nt._activate(tt, !0), this.enableBoundingBoxRendering && dt && dt._preActiveMesh(kt), kt._activate(tt, !0) && kt.vrt.length) {
                  kt.isAnInstance ? kt._internalAbstractMeshDataInfo._actAsRegularMesh && (Nt = kt) : Nt._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Nt._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Bt._prepareSkeleton(Nt);
                  for (let tt = 0; tt < Nt.vrt.length; tt++) {
                    const rt = Nt.vrt[tt];
                    this.enableBoundingBoxRendering && dt && dt._evaluateSubMesh(kt, rt), this._renderingManager.dispatch(rt, Nt)
                  }
                }
                kt._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && dt && rt)
          for (let xt = 0; xt < dt.renderList.length; xt++) {
            const tt = dt.renderList.data[xt];
            this._activeBoundingBoxes.push(tt)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const tt = this.particleSystemList || Bt.particleSystems;
          for (let rt = 0; rt < tt.length; rt++) {
            const Bt = tt[rt],
              kt = Bt.emitter;
            Bt.isStarted() && kt && (!kt.position || kt.isEnabled()) && this._renderingManager.dispatchParticles(Bt)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Nt
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(tt, rt, Bt, kt)
      }
      setRenderingAutoClearDepthStencil(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(tt, rt, Bt, kt), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const tt = new mt(this.name, this._scene, this.options);
        return this.renderList && (tt.renderList = this.renderList.slice(0)), tt
      }
      dispose() {
        const tt = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          rt = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Bt = 0; Bt < rt; Bt++) {
          const rt = tt[Bt];
          rt && void 0 !== rt.getMaterialForRenderPass(this.renderPassId) && rt.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Bt of this._sceneUBOs) Bt.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === mt.REFRESHRATE_RENDER_ONCE && (this.refreshRate = mt.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    mt.REFRESHRATE_RENDER_ONCE = 0, mt.REFRESHRATE_RENDER_ONEVERYFRAME = 1, mt.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var yt = Bt(43417);
    class Ft extends wt.b {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(tt) {
        this._objectRenderer.renderListPredicate = tt
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(tt) {
        this._objectRenderer.renderList = tt
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(tt) {
        this._objectRenderer.particleSystemList = tt
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(tt) {
        this._objectRenderer.getCustomRenderList = tt
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(tt) {
        this._objectRenderer.renderParticles = tt
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(tt) {
        this._objectRenderer.renderSprites = tt
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(tt) {
        this._objectRenderer.enableBoundingBoxRendering = tt
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(tt) {
        this._objectRenderer.enableOutlineRendering = tt
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(tt) {
        this._objectRenderer.forceLayerMaskCheck = tt
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(tt) {
        this._objectRenderer.activeCamera = tt
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(tt) {
        this._objectRenderer.cameraForLOD = tt
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(tt) {
        this._objectRenderer.disableImageProcessing = tt
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(tt) {
        this._objectRenderer.customIsReadyFunction = tt
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(tt) {
        this._objectRenderer.customRenderFunction = tt
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(tt) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(tt)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(tt) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(tt) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt)
      }
      set onClear(tt) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(tt)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(tt) {
        this._objectRenderer._waitingRenderList = tt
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
      setMaterialForRendering(tt, rt) {
        this._objectRenderer.setMaterialForRendering(tt, rt)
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
      set boundingBoxSize(tt) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(tt)) return;
        this._boundingBoxSize = tt;
        const rt = this.ert();
        rt && rt.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(tt, rt, Bt) {
        let kt, Nt, gt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Lt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Yt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : wt.b.TRILINEAR_SAMPLINGMODE,
          nt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ut = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Mt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          it = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Wt = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ft = arguments.length > 13 ? arguments[13] : void 0,
          Kt = arguments.length > 14 ? arguments[14] : void 0,
          Zt = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Xt = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          ht = !0,
          Ot = !1;
        if ("object" === typeof gt) {
          const tt = gt;
          gt = !!tt.generateMipMaps, Lt = tt.doNotChangeAspectRatio ?? !0, Yt = tt.type ?? 0, Dt = !!tt.isCube, dt = tt.samplingMode ?? wt.b.TRILINEAR_SAMPLINGMODE, nt = tt.generateDepthBuffer ?? !0, Ut = !!tt.generateStencilBuffer, Mt = !!tt.isMulti, it = tt.format ?? 5, Wt = !!tt.delayAllocation, ft = tt.samples, Kt = tt.creationFlags, Zt = !!tt.noColorAttachment, Xt = !!tt.useSRGBBuffer, kt = tt.colorAttachment, ht = tt.gammaSpace ?? ht, Nt = tt.existingObjectRenderer, Ot = !!tt.enableClusteredLights
        }
        if (super(null, Bt, !gt, void 0, dt, void 0, void 0, void 0, void 0, it), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new xt.c, this.onAfterUnbindObservable = new xt.c, this.onClearObservable = new xt.c, this.onResizeObservable = new xt.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = St.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Bt = this.ert())) return;
        const jt = this.ert().eW();
        this._gammaSpace = ht, this._coordinatesMode = wt.b.PROJECTION_MODE, this.name = tt, this.isRenderTarget = !0, this._initialSizeParameter = rt, this._dontDisposeObjectRenderer = !!Nt, this._processSizeParameter(rt), this._objectRenderer = Nt ?? new mt(tt, Bt, {
          numPasses: Dt ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Lt,
          enableClusteredLights: Ot
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const tt = this._scene;
          if (!this._disableEngineStages)
            for (const rt of tt._beforeRenderTargetClearStage) rt.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(jt) : this.skipInitialClear || jt.clear(this.clearColor ?? tt.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || tt.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const rt of tt._beforeRenderTargetDrawStage) rt.action(this, this._currentFaceIndex, this._currentLayer);
          jt._debugPushGroup && jt._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (jt._debugPopGroup && jt._debugPopGroup(), !this._disableEngineStages)
            for (const rt of this._scene._afterRenderTargetDrawStage) rt.action(this, this._currentFaceIndex, this._currentLayer);
          const tt = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const rt of this._scene._afterRenderTargetPostProcessStage) rt.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = tt), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), jt) : Qt.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(jt) : this.skipInitialClear || jt.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = jt.onResizeObservable.add((() => {})), this._generateMipMaps = !!gt, this._doNotChangeAspectRatio = Lt, Mt || (this._renderTargetOptions = {
          generateMipMaps: gt,
          type: Yt,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: nt,
          generateStencilBuffer: Ut,
          samples: ft,
          creationFlags: Kt,
          noColorAttachment: Zt,
          useSRGBBuffer: Xt,
          colorAttachment: kt,
          label: this.name
        }, this.samplingMode === wt.b.NEAREST_SAMPLINGMODE && (this.wrapU = wt.b.CLAMP_ADDRESSMODE, this.wrapV = wt.b.CLAMP_ADDRESSMODE), Wt || (Dt ? (this._renderTarget = Bt.eW().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = wt.b.INVCUBIC_MODE, this._textureMatrix = St.b.Identity()) : this._renderTarget = Bt.eW().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ft && (this.samples = ft)))
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Nt = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(tt, rt, Bt, kt, St, Nt)
      }
      _processSizeParameter(tt) {
        if (tt.ratio) {
          this._sizeRatio = tt.ratio;
          const rt = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(rt.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(rt.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = tt
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(tt) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(tt))
      }
      addPostProcess(tt) {
        if (!this._postProcessManager) {
          const tt = this.ert();
          if (!tt) return;
          this._postProcessManager = new ht.d(tt), this._postProcesses = new Array
        }
        this._postProcesses.push(tt), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (tt)
            for (const tt of this._postProcesses) tt.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(tt) {
        if (!this._postProcesses) return;
        const rt = this._postProcesses.indexOf(tt); - 1 !== rt && (this._postProcesses.splice(rt, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(tt) {
        this._objectRenderer.refreshRate = tt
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
        const tt = this._size.layers;
        if (tt) return tt;
        const rt = this._size.depth;
        return rt || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(tt) {
        const rt = Math.max(1, this.getRenderSize() * tt);
        this.resize(rt)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(tt) {
        const rt = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Bt = this.ert();
        Bt && (this._processSizeParameter(tt), this._renderTarget = rt ? Bt.eW().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Bt.eW().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(tt, rt)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Bt(55054))).then((tt => this._dumpTools = tt))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const tt = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tt
      }
      _render() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this.ert();
        if (!Bt) return;
        void 0 !== this.useCameraPostProcesses && (tt = this.useCameraPostProcesses);
        const kt = Bt.eW();
        if (kt._debugPushGroup && kt._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let St = 0; St < 6; St++) this._renderToTarget(St, tt, rt), Bt.incrementRenderId(), Bt.resetCachedMaterial();
          else this._renderToTarget(0, tt, rt);
        else
          for (let St = 0; St < this.getRenderLayers(); St++) this._renderToTarget(0, tt, rt, St), Bt.incrementRenderId(), Bt.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), kt._debugPopGroup && kt._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(tt, rt) {
        const Bt = tt * rt,
          St = (0, kt.n)(Bt + 16384 / (128 + Bt));
        return Math.min((0, kt.b)(tt), St)
      }
      _bindFrameBuffer() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bt = this.ert();
        if (!Bt) return;
        const kt = Bt.eW();
        this._renderTarget && kt.bindFramebuffer(this._renderTarget, this.isCube ? tt : void 0, void 0, void 0, this.ignoreCameraViewport, 0, rt)
      }
      _unbindFrameBuffer(tt, rt) {
        this._renderTarget && tt.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(rt)
        }))
      }
      _prepareFrame(tt, rt, Bt, kt) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(rt, Bt) : kt && tt.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(rt, Bt)
      }
      _renderToTarget(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const St = this.ert();
        if (!St) return;
        const Nt = St.eW();
        this._currentFaceIndex = tt, this._currentLayer = kt, this._currentUseCameraPostProcess = rt, this._currentDumpForDebug = Bt, this._prepareFrame(St, tt, kt, rt), this._objectRenderer.render(tt + kt, !0), this._unbindFrameBuffer(Nt, tt), this._texture && this.isCube && 5 === tt && Nt.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(tt, rt, Bt, kt)
      }
      setRenderingAutoClearDepthStencil(tt, rt) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(tt, rt)
      }
      clone() {
        const tt = this.getSize(),
          rt = new Ft(this.name, tt, this.ert(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return rt.hasAlpha = this.hasAlpha, rt.level = this.level, rt.coordinatesMode = this.coordinatesMode, this.renderList && (rt.renderList = this.renderList.slice(0)), rt
      }
      serialize() {
        if (!this.name) return null;
        const tt = super.serialize();
        if (tt.renderTargetSize = this.getRenderSize(), tt.renderList = [], this.renderList)
          for (let rt = 0; rt < this.renderList.length; rt++) tt.renderList.push(this.renderList[rt].id);
        return tt
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.ert().eW().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const tt = this.ert();
        if (!tt) return;
        let rt = tt.customRenderTargets.indexOf(this);
        rt >= 0 && tt.customRenderTargets.splice(rt, 1);
        for (const Bt of tt.cameras) rt = Bt.customRenderTargets.indexOf(this), rt >= 0 && Bt.customRenderTargets.splice(rt, 1);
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
    Ft.REFRESHRATE_RENDER_ONCE = mt.REFRESHRATE_RENDER_ONCE, Ft.REFRESHRATE_RENDER_ONEVERYFRAME = mt.REFRESHRATE_RENDER_ONEVERYFRAME, Ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = mt.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(Ft.prototype, "noPrePassRenderer") || Object.defineProperty(Ft.prototype, "noPrePassRenderer", (0, yt.h)("RenderTargetTexture", "noPrePassRenderer"));
    var pt = Bt(43372);
    class st extends ft.f {
      _gatherImports(tt, rt) {
        tt ? (this._webGPUReady = !0, rt.push(Promise.all([Bt.e(402).then((() => Bt(66184)))]))) : rt.push(Promise.all([Bt.e(403).then((() => Bt(66189)))])), super._gatherImports(tt, rt)
      }
      constructor(tt) {
        let rt = arguments.length > 2 ? arguments[2] : void 0;
        const Bt = {
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pt.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: st.FragmentUrl,
          ...rt
        };
        Bt.engine || (Bt.engine = pt.c.LastCreatedEngine), super(Bt)
      }
    }
    st.FragmentUrl = "pass";
    class Ct extends ft.f {
      _gatherImports(tt, rt) {
        tt ? (this._webGPUReady = !0, rt.push(Promise.all([Bt.e(404).then((() => Bt(66195)))]))) : rt.push(Promise.all([Bt.e(405).then((() => Bt(66204)))])), super._gatherImports(tt, rt)
      }
      constructor(tt) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pt.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Ct.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(tt) {
        if (!(tt < 0 || tt > 5)) switch (this._face = tt, this._face) {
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
    Ct.FragmentUrl = "passCube";
    (() => {
      var tt;
      let rt, Bt = Kt,
        kt = [];
      tt = class extends Bt {
        get face() {
          return this._effectWrapper.face
        }
        set face(tt) {
          this._effectWrapper.face = tt
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(tt, rt) {
          let Bt = arguments.length > 4 ? arguments[4] : void 0;
          const St = {
            size: "number" === typeof rt ? rt : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Bt,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...rt
          };
          super(tt, st.FragmentUrl, {
            effectWrapper: "number" !== typeof rt && rt.effectWrapper ? void 0 : new Ct(tt, Bt, St),
            ...St
          }), (0, Dt.k)(this, kt)
        }
        static _Parse(rt, Bt, kt, St) {
          return Mt.c.Parse((() => new tt(rt.name, rt.options, Bt, rt.renderTargetSamplingMode, rt._engine, rt.reusable)), rt, kt, St)
        }
      }, (() => {
        const St = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bt[Symbol.metadata] ?? null) : void 0;
        rt = [(0, Ut.G)()], (0, Dt.g)(tt, null, rt, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: tt => "face" in tt,
            get: tt => tt.face
          },
          metadata: St
        }, null, kt), St && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: St
        })
      })()
    })();
    var Vt = Bt(43603);
    Vt.h, Vt.b;
    Bt(55054);
    var Tt = Bt(43596);
    const ut = "image/png",
      Jt = [134, 22, 135, 150, 246, 214, 150, 54];

    function At(tt) {
      const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let Bt = 0;
      for (let gt = 0; gt < Jt.length; gt++)
        if (rt.getUint8(Bt++) !== Jt[gt]) return Qt.d.Error("Not a babylon environment map"), null;
      let kt, St = "";
      for (; kt = rt.getUint8(Bt++);) St += String.fromCharCode(kt);
      let Nt = JSON.parse(St);
      return Nt = qt(Nt), Nt.binaryDataPosition = Bt, Nt.specular && (Nt.specular.lodGenerationScale = Nt.specular.lodGenerationScale || .8), Nt
    }

    function qt(tt) {
      if (tt.version > 2) throw new Error(`Unsupported babylon environment map version "${tt.version}". Latest supported version is "2".`);
      return 2 === tt.version ? tt : tt = {
        ...tt,
        version: 2,
        imageType: ut
      }
    }

    function zt(tt, rt) {
      const Bt = (rt = qt(rt)).specular;
      let kt = Math.log2(rt.width);
      if (kt = Math.round(kt) + 1, Bt.mipmaps.length !== 6 * kt) throw new Error(`Unsupported specular mipmaps number "${Bt.mipmaps.length}"`);
      const St = new Array(kt);
      for (let Nt = 0; Nt < kt; Nt++) {
        St[Nt] = new Array(6);
        for (let kt = 0; kt < 6; kt++) {
          const gt = Bt.mipmaps[6 * Nt + kt];
          St[Nt][kt] = new Uint8Array(tt.buffer, tt.byteOffset + rt.binaryDataPosition + gt.position, gt.length)
        }
      }
      return St
    }

    function lt(tt, rt) {
      rt = qt(rt);
      const Bt = new Array(6),
        kt = rt.irradiance?.irradianceTexture;
      if (kt) {
        if (6 !== kt.faces.length) throw new Error(`Incorrect irradiance texture faces number "${kt.faces.length}"`);
        for (let St = 0; St < 6; St++) {
          const Nt = kt.faces[St];
          Bt[St] = new Uint8Array(tt.buffer, tt.byteOffset + rt.binaryDataPosition + Nt.position, Nt.length)
        }
      }
      return Bt
    }

    function ot(tt, rt, Bt) {
      const kt = (Bt = qt(Bt)).specular;
      if (!kt) return Promise.resolve([]);
      tt._lodGenerationScale = kt.lodGenerationScale;
      const Nt = [],
        gt = zt(rt, Bt);
      Nt.push(Ht(tt, gt, Bt.imageType));
      const Lt = Bt.irradiance?.irradianceTexture;
      if (Lt) {
        const kt = lt(rt, Bt);
        let gt = null;
        Bt.irradiance?.irradianceTexture?.dominantDirection && (gt = St.o.FromArray(Bt.irradiance.irradianceTexture.dominantDirection)), Nt.push(vt(tt, kt, Lt.size, Bt.imageType, gt))
      }
      return Promise.all(Nt)
    }
    async function et(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt) {
      return await new Promise(((xt, nt) => {
        if (Bt) {
          const Bt = rt.createTexture(null, !0, !0, null, 1, null, (tt => {
            nt(tt)
          }), tt);
          kt?.onEffectCreatedObservable.addOnce((Lt => {
            Lt.executeWhenCompiled((() => {
              kt.externalTextureSamplerBinding = !0, kt.onApply = kt => {
                kt._bindTexture("textureSampler", Bt), kt.setFloat2("scale", 1, rt._features.needsInvertingBitmap && tt instanceof ImageBitmap ? -1 : 1)
              }, rt.scenes.length && (rt.scenes[0].postProcessManager.directRender([kt], Dt, !0, Nt, gt), rt.restoreDefaultFramebuffer(), Bt.dispose(), URL.revokeObjectURL(St), xt())
            }))
          }))
        } else {
          if (rt._uploadImageToTexture(dt, tt, Nt, gt), Lt) {
            const Bt = Yt[gt];
            Bt && rt._uploadImageToTexture(Bt._texture, tt, Nt, 0)
          }
          xt()
        }
      }))
    }
    async function Ht(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ut;
      const kt = tt.eW();
      tt.format = 5, tt.type = 0, tt.generateMipMaps = !0, tt._cachedAnisotropicFilteringLevel = null, kt.updateTextureSamplingMode(3, tt), await It(tt, rt, !0, Bt), tt.isReady = !0
    }
    async function vt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ut,
        St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Nt = tt.eW(),
        gt = new Lt.d(Nt, 5),
        Dt = new Yt.e(Nt, gt);
      tt._irradianceTexture = Dt, Dt._dominantDirection = St, gt.isCube = !0, gt.format = 5, gt.type = 0, gt.generateMipMaps = !0, gt._cachedAnisotropicFilteringLevel = null, gt.generateMipMaps = !0, gt.width = Bt, gt.height = Bt, Nt.updateTextureSamplingMode(3, gt), await It(gt, [rt], !1, kt), Nt.generateMipMapsForCubemap(gt), gt.isReady = !0
    }
    async function It(tt, rt, St) {
      let gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ut;
      if (!(0, kt.h)(tt.width)) throw new Error("Texture size must be a power of two");
      const Dt = (0, Nt.f)(tt.width) + 1,
        dt = tt.eW();
      let xt = !1,
        nt = !1,
        Ut = null,
        Mt = null,
        it = null;
      const Wt = dt.getCaps();
      Wt.textureLOD ? dt._features.supportRenderAndCopyToLodForFloatTextures ? Wt.textureHalfFloatRender && Wt.textureHalfFloatLinearFiltering ? (xt = !0, tt.type = 2) : Wt.textureFloatRender && Wt.textureFloatLinearFiltering && (xt = !0, tt.type = 1) : xt = !1 : (xt = !1, nt = St);
      let ft = 0;
      if (xt) dt.isWebGPU ? (ft = 1, await Bt.e(387).then((() => Bt(66113)))) : await Bt.e(381).then((() => Bt(66119))), Ut = new Kt("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, dt, !1, void 0, tt.type, void 0, null, !1, void 0, ft), tt._isRGBD = !1, tt.invertY = !1, Mt = dt.createRenderTargetCubeTexture(tt.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: tt.type,
        format: 5
      });
      else if (tt._isRGBD = !0, tt.invertY = !0, nt) {
        const rt = 3;
        it = {};
        const Bt = tt._lodGenerationScale,
          kt = tt._lodGenerationOffset;
        for (let St = 0; St < rt; St++) {
          const Nt = (Dt - 1) * Bt + kt,
            gt = kt + (Nt - kt) * (1 - St / (rt - 1)),
            xt = Math.round(Math.min(Math.max(gt, 0), Nt)),
            nt = new Lt.d(dt, 2);
          nt.isCube = !0, nt.invertY = !0, nt.generateMipMaps = !1, dt.updateTextureSamplingMode(2, nt);
          const Ut = new Yt.e(null);
          switch (Ut._isCube = !0, Ut._texture = nt, it[xt] = Ut, St) {
            case 0:
              tt._lodTextureLow = Ut;
              break;
            case 1:
              tt._lodTextureMid = Ut;
              break;
            case 2:
              tt._lodTextureHigh = Ut
          }
        }
      }
      const Zt = [];
      for (let Bt = 0; Bt < rt.length; Bt++)
        for (let kt = 0; kt < 6; kt++) {
          const St = rt[Bt][kt],
            Nt = (0, Tt.j)(St),
            Lt = new Blob([Nt], {
              type: gt
            }),
            Yt = URL.createObjectURL(Lt);
          let Dt;
          if (dt._features.forceBitmapOverHTMLImageElement) Dt = dt.createImageBitmap(Lt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async rt => await et(rt, dt, xt, Ut, Yt, kt, Bt, nt, it, Mt, tt)));
          else {
            const rt = new Image;
            rt.src = Yt, Dt = new Promise(((St, Nt) => {
              rt.onload = () => {
                et(rt, dt, xt, Ut, Yt, kt, Bt, nt, it, Mt, tt).then((() => St())).catch((tt => {
                  Nt(tt)
                }))
              }, rt.onerror = tt => {
                Nt(tt)
              }
            }))
          }
          Zt.push(Dt)
        }
      if (await Promise.all(Zt), rt.length < Dt) {
        let Bt;
        const kt = Math.pow(2, Dt - 1 - rt.length),
          St = kt * kt * 4;
        switch (tt.type) {
          case 0:
            Bt = new Uint8Array(St);
            break;
          case 2:
            Bt = new Uint16Array(St);
            break;
          case 1:
            Bt = new Float32Array(St)
        }
        for (let Nt = rt.length; Nt < Dt; Nt++)
          for (let rt = 0; rt < 6; rt++) dt._uploadArrayBufferViewToTexture(Mt?.texture || tt, Bt, rt, Nt)
      }
      if (Mt) {
        const rt = tt._irradianceTexture;
        tt._irradianceTexture = null, dt._releaseTexture(tt), Mt._swapAndDie(tt), tt._irradianceTexture = rt
      }
      Ut && Ut.dispose(), nt && (tt._lodTextureHigh && tt._lodTextureHigh._texture && (tt._lodTextureHigh._texture.isReady = !0), tt._lodTextureMid && tt._lodTextureMid._texture && (tt._lodTextureMid._texture.isReady = !0), tt._lodTextureLow && tt._lodTextureLow._texture && (tt._lodTextureLow._texture.isReady = !0))
    }

    function Gt(tt, rt) {
      const Bt = (rt = qt(rt)).irradiance;
      if (!Bt) return;
      const kt = new gt.h;
      St.o.FromArrayToRef(Bt.x, 0, kt.x), St.o.FromArrayToRef(Bt.y, 0, kt.y), St.o.FromArrayToRef(Bt.z, 0, kt.z), St.o.FromArrayToRef(Bt.xx, 0, kt.xx), St.o.FromArrayToRef(Bt.yy, 0, kt.yy), St.o.FromArrayToRef(Bt.zz, 0, kt.zz), St.o.FromArrayToRef(Bt.yz, 0, kt.yz), St.o.FromArrayToRef(Bt.zx, 0, kt.zx), St.o.FromArrayToRef(Bt.xy, 0, kt.xy), tt._sphericalPolynomial = kt
    }
    var Rt = Bt(55022);
    let Et = !1;
    class tr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, rt, Bt, kt, St) {
        if (Array.isArray(tt)) return;
        const Nt = At(tt);
        if (Nt) {
          rt.width = Nt.width, rt.height = Nt.width;
          try {
            Et || (Et = !0, Yt.e.prototype._sphericalPolynomialTargetSize = 0, Yt.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Yt.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Rt.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((tt => {
                    this._texture._sphericalPolynomial = tt, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(tt) {
                this._texture && (this._texture._sphericalPolynomial = tt)
              },
              enumerable: !0,
              configurable: !0
            })), Gt(rt, Nt), ot(rt, tt, Nt).then((() => {
              rt.isReady = !0, rt.onLoadedObservable.notifyObservers(rt), rt.onLoadedObservable.clear(), kt && kt()
            }), (tt => {
              St?.("Can not upload environment levels", tt)
            }))
          } catch (gt) {
            St?.("Can not upload environment file", gt)
          }
        } else St && St("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55046: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt,
      f: () => dt
    });
    var kt = Bt(43657),
      St = Bt(43734),
      Nt = Bt(43367),
      gt = Bt(43388),
      Lt = Bt(43768);
    const Yt = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Dt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt;
        this._fullscreenViewport = new St.b(0, 0, 1, 1);
        const Bt = rt.positions ?? Yt.positions,
          Nt = rt.indices ?? Yt.indices;
        this.engine = tt, this._vertexBuffers = {
          [kt.h.PositionKind]: new kt.h(tt, Bt, kt.h.PositionKind, !1, !1, 2)
        }, this._indexBuffer = tt.createIndexBuffer(Nt), this._indexBufferLength = Nt.length, this._onContextRestoredObserver = tt.onContextRestoredObservable.add((() => {
          this._indexBuffer = tt.createIndexBuffer(Nt);
          for (const tt in this._vertexBuffers) {
            this._vertexBuffers[tt]._rebuild()
          }
        }))
      }
      setViewport() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(tt)
      }
      bindBuffers(tt) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, tt)
      }
      applyEffectWrapper(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = rt, this.engine.stencilState.stencilTest = Bt, this.engine.enableEffect(tt.drawWrapper), this.bindBuffers(tt.effect), tt.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(tt) {
        return void 0 !== tt.renderTarget
      }
      render(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!tt.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Bt = null === rt ? null : this._isRenderTargetTexture(rt) ? rt.renderTarget : rt;
        Bt && this.engine.bindFramebuffer(Bt), this.applyEffectWrapper(tt), this.draw(), Bt && this.engine.unBindFramebuffer(Bt), this.restoreStates()
      }
      dispose() {
        const tt = this._vertexBuffers[kt.h.PositionKind];
        tt && (tt.dispose(), delete this._vertexBuffers[kt.h.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class dt {
      static RegisterShaderCodeProcessing(tt, rt) {
        rt ? dt._CustomShaderCodeProcessing[tt ?? ""] = rt : delete dt._CustomShaderCodeProcessing[tt ?? ""]
      }
      static _GetShaderCodeProcessing(tt) {
        return dt._CustomShaderCodeProcessing[tt] ?? dt._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(tt) {
        this.options.name = tt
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
      set effect(tt) {
        this._drawWrapper.effect = tt
      }
      constructor(tt) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Nt.c(void 0, !0), this.onApplyObservable = new Nt.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...tt,
          name: tt.name || "effectWrapper",
          engine: tt.engine,
          uniforms: tt.uniforms || tt.uniformNames || [],
          uniformNames: void 0,
          samplers: tt.samplers || tt.samplerNames || [],
          samplerNames: void 0,
          attributeNames: tt.attributeNames || ["position"],
          uniformBuffers: tt.uniformBuffers || [],
          defines: tt.defines || "",
          useShaderStore: tt.useShaderStore || !1,
          vertexUrl: tt.vertexUrl || tt.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: tt.fragmentShader || "pass",
          indexParameters: tt.indexParameters,
          blockCompilation: tt.blockCompilation || !1,
          shaderLanguage: tt.shaderLanguage || 0,
          onCompiled: tt.onCompiled || void 0,
          extraInitializations: tt.extraInitializations || void 0,
          extraInitializationsAsync: tt.extraInitializationsAsync || void 0,
          useAsPostProcess: tt.useAsPostProcess ?? !1,
          allowEmptySourceTexture: tt.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), tt.vertexUrl || tt.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Lt.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const rt = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, rt, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          kt = arguments.length > 2 ? arguments[2] : void 0,
          St = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, St && this._importPromises.push(...St);
        const Nt = this.options.engine.isWebGPU && !dt.ForceGLSL;
        this._gatherImports(Nt, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Nt && this._webGPUReady ? Bt.e(394).then((() => Bt(66124))) : Bt.e(395).then((() => Bt(66129)))), void 0 !== kt && kt(Nt, this._importPromises), Nt && this._webGPUReady && (this.options.shaderLanguage = 1), tt || this.updateEffect(rt)
      }
      updateEffect() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kt = arguments.length > 3 ? arguments[3] : void 0,
          St = arguments.length > 4 ? arguments[4] : void 0,
          Nt = arguments.length > 5 ? arguments[5] : void 0,
          Lt = arguments.length > 6 ? arguments[6] : void 0,
          Yt = arguments.length > 7 ? arguments[7] : void 0;
        const Dt = dt._GetShaderCodeProcessing(this.name);
        if (Dt?.defineCustomBindings) {
          const kt = rt?.slice() ?? [];
          kt.push(...this.options.uniforms);
          const St = Bt?.slice() ?? [];
          St.push(...this.options.samplers), tt = Dt.defineCustomBindings(this.name, tt, kt, St), rt = kt, Bt = St
        }
        this.options.defines = tt || "";
        const xt = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let nt;
        nt = this.options.extraInitializationsAsync ? async () => {
          await (xt?.()), await this.options.extraInitializationsAsync()
        }: xt, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Lt ?? this._shaderPath.vertex,
          fragment: Yt ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: rt || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Bt || this.options.samplers,
          defines: null !== tt ? tt : "",
          fallbacks: null,
          onCompiled: St ?? this.options.onCompiled,
          onError: Nt ?? null,
          indexParameters: kt || this.options.indexParameters,
          processCodeAfterIncludes: Dt?.processCodeAfterIncludes ? (tt, rt) => Dt.processCodeAfterIncludes(this.name, tt, rt) : null,
          processFinalCode: Dt?.processFinalCode ? (tt, rt) => Dt.processFinalCode(this.name, tt, rt) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: nt
        }, this.options.engine) : this._drawWrapper.effect = new gt.e(this._shaderPath, this.options.attributeNames, rt || this.options.uniforms, Bt || this.options.samplerNames, this.options.engine, tt, void 0, St || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, nt), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !tt && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), dt._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.eW().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    dt.ForceGLSL = !1, dt._CustomShaderCodeProcessing = {}
  },
  55022: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt
    });
    var kt = Bt(43504),
      St = Bt(43519),
      Nt = Bt(43495),
      gt = Bt(43508),
      Lt = Bt(43572);
    class Yt {
      constructor(tt, rt, Bt, kt) {
        this.name = tt, this.worldAxisForNormal = rt, this.worldAxisForFileX = Bt, this.worldAxisForFileY = kt
      }
    }
    class Dt {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.ert()?.eW().flushFramebuffer();
        const rt = tt.getSize().width,
          Bt = tt._sphericalPolynomialTargetSize,
          kt = Bt > 0 ? this._NearestPow2Floor(Bt) : 0,
          St = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          Nt = kt > 0 && kt < rt && St,
          gt = Nt ? Math.max(0, Math.round(Math.log2(rt / kt))) : 0,
          Lt = Nt ? Math.max(1, Math.floor(rt / Math.pow(2, gt))) : rt,
          Yt = tt.readPixels(0, gt, void 0, !1),
          Dt = tt.readPixels(1, gt, void 0, !1);
        let dt, xt;
        tt.isRenderTarget ? (dt = tt.readPixels(3, gt, void 0, !1), xt = tt.readPixels(2, gt, void 0, !1)) : (dt = tt.readPixels(2, gt, void 0, !1), xt = tt.readPixels(3, gt, void 0, !1));
        const nt = tt.readPixels(4, gt, void 0, !1),
          Ut = tt.readPixels(5, gt, void 0, !1),
          Mt = tt.gammaSpace,
          it = kt > 0 && kt < rt && !Nt;
        return new Promise((tt => {
          Promise.all([Dt, Yt, dt, xt, nt, Ut]).then((Bt => {
            let [St, Nt, gt, Yt, Dt, dt] = Bt, xt = Lt;
            if (it) {
              const tt = 4;
              St = this._DownsampleFace(St, rt, kt, tt), Nt = this._DownsampleFace(Nt, rt, kt, tt), gt = this._DownsampleFace(gt, rt, kt, tt), Yt = this._DownsampleFace(Yt, rt, kt, tt), Dt = this._DownsampleFace(Dt, rt, kt, tt), dt = this._DownsampleFace(dt, rt, kt, tt), xt = kt
            }
            const nt = {
              size: xt,
              right: Nt,
              left: St,
              up: gt,
              down: Yt,
              front: Dt,
              back: dt,
              format: 5,
              type: St instanceof Float32Array ? 1 : 0,
              gammaSpace: Mt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(nt))
          }))
        }))
      }
      static _AreaElement(tt, rt) {
        return Math.atan2(tt * rt, Math.sqrt(tt * tt + rt * rt + 1))
      }
      static _DownsampleFace(tt, rt, Bt, kt) {
        const St = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          Nt = Bt * Bt * kt,
          gt = new Float32Array(Nt),
          Lt = rt / Bt,
          Yt = 1 / (Lt * Lt);
        for (let dt = 0; dt < Bt; dt++) {
          const tt = Math.floor(dt * Lt),
            Nt = Math.floor((dt + 1) * Lt);
          for (let Dt = 0; Dt < Bt; Dt++) {
            const xt = Math.floor(Dt * Lt),
              nt = Math.floor((Dt + 1) * Lt),
              Ut = (dt * Bt + Dt) * kt;
            for (let Bt = 0; Bt < kt; Bt++) {
              let Lt = 0;
              for (let gt = tt; gt < Nt; gt++)
                for (let tt = xt; tt < nt; tt++) Lt += St[(gt * rt + tt) * kt + Bt];
              gt[Ut + Bt] = Lt * Yt
            }
          }
        }
        if (tt instanceof Float32Array) return gt;
        const Dt = new(0, tt.constructor)(Nt);
        for (let dt = 0; dt < Nt; dt++) Dt[dt] = gt[dt] + .5 | 0;
        return Dt
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bt = rt > 0 ? this._NearestPow2Floor(rt) : 0;
        if (Bt > 0 && tt.size > Bt) {
          const rt = 5 === tt.format ? 4 : 3,
            kt = ["right", "left", "up", "down", "front", "back"],
            St = {};
          for (const Nt of kt) St[Nt] = this._DownsampleFace(tt[Nt], tt.size, Bt, rt);
          tt = {
            ...tt,
            ...St,
            size: Bt
          }
        }
        const kt = new Nt.d;
        let Yt = 0;
        const Dt = 2 / tt.size,
          dt = Dt,
          xt = .5 * Dt,
          nt = xt - 1;
        for (let Nt = 0; Nt < 6; Nt++) {
          const rt = this._FileFaces[Nt],
            Bt = tt[rt.name];
          let Ut = nt;
          const Mt = 5 === tt.format ? 4 : 3;
          for (let Nt = 0; Nt < tt.size; Nt++) {
            let it = nt;
            for (let dt = 0; dt < tt.size; dt++) {
              const nt = rt.worldAxisForFileX.scale(it).add(rt.worldAxisForFileY.scale(Ut)).add(rt.worldAxisForNormal);
              nt.normalize();
              const Wt = this._AreaElement(it - xt, Ut - xt) - this._AreaElement(it - xt, Ut + xt) - this._AreaElement(it + xt, Ut - xt) + this._AreaElement(it + xt, Ut + xt);
              let ft = Bt[Nt * tt.size * Mt + dt * Mt + 0],
                Kt = Bt[Nt * tt.size * Mt + dt * Mt + 1],
                Zt = Bt[Nt * tt.size * Mt + dt * Mt + 2];
              isNaN(ft) && (ft = 0), isNaN(Kt) && (Kt = 0), isNaN(Zt) && (Zt = 0), 0 === tt.type && (ft /= 255, Kt /= 255, Zt /= 255), tt.gammaSpace && (ft = Math.pow((0, St.e)(ft), gt.g), Kt = Math.pow((0, St.e)(Kt), gt.g), Zt = Math.pow((0, St.e)(Zt), gt.g));
              const Xt = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(ft, Kt, Zt);
                if (tt > Xt) {
                  const rt = Xt / tt;
                  ft *= rt, Kt *= rt, Zt *= rt
                }
              } else ft = (0, St.e)(ft, 0, Xt), Kt = (0, St.e)(Kt, 0, Xt), Zt = (0, St.e)(Zt, 0, Xt);
              const Qt = new Lt.c(ft, Kt, Zt);
              kt.addLight(nt, Qt, Wt), Yt += Wt, it += Dt
            }
            Ut += dt
          }
        }
        const Ut = 6 * (4 * Math.PI) / 6 / Yt;
        return kt.scaleInPlace(Ut), kt.convertIncidentRadianceToIrradiance(), kt.convertIrradianceToLambertianRadiance(), Nt.h.FromHarmonics(kt)
      }
    }
    Dt._FileFaces = [new Yt("right", new kt.o(1, 0, 0), new kt.o(0, 0, -1), new kt.o(0, -1, 0)), new Yt("left", new kt.o(-1, 0, 0), new kt.o(0, 0, 1), new kt.o(0, -1, 0)), new Yt("up", new kt.o(0, 1, 0), new kt.o(1, 0, 0), new kt.o(0, 0, 1)), new Yt("down", new kt.o(0, -1, 0), new kt.o(1, 0, 0), new kt.o(0, 0, -1)), new Yt("front", new kt.o(0, 0, 1), new kt.o(1, 0, 0), new kt.o(0, -1, 0)), new Yt("back", new kt.o(0, 0, -1), new kt.o(-1, 0, 0), new kt.o(0, -1, 0))], Dt.MAX_HDRI_VALUE = 4096, Dt.PRESERVE_CLAMPED_COLORS = !1
  },
  55054: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      Dispose: () => Kt,
      DumpData: () => ft,
      DumpDataAsync: () => Wt,
      DumpFramebuffer: () => it,
      DumpTools: () => Zt,
      EncodeImageAsync: () => Mt,
      RegisterDumpTools: () => Qt
    });
    var kt = Bt(43543),
      St = Bt(55046),
      Nt = Bt(43616),
      gt = Bt(43519),
      Lt = Bt(43372),
      Yt = Bt(43394),
      Dt = Bt(43591),
      dt = Bt(43548);
    let xt = null;
    async function nt() {
      return xt || (xt = async function() {
        const tt = Lt.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        tt instanceof OffscreenCanvas && Yt.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: rt
        } = await Promise.resolve().then((() => Bt(43380)));
        if (!rt.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const kt = new rt(tt, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Lt.c.Instances.pop(), Lt.c.OnEnginesDisposedObservable.add((tt => {
          kt && tt !== kt && !kt.Irt && 0 === Lt.c.Instances.length && Kt()
        })), kt.getCaps().parallelShaderCompile = void 0;
        const Nt = new St.b(kt),
          {
            passPixelShader: gt
          } = await Bt.e(403).then((() => Bt(66189))),
          Dt = new St.f({
            engine: kt,
            name: gt.name,
            fragmentShader: gt.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: tt,
          dumpEngine: {
            engine: kt,
            renderer: Nt,
            wrapper: Dt
          }
        }
      }()), await xt
    }
    let Ut = (() => {
      var tt;
      let rt, Bt = [];
      return tt = class {
        static async EncodeImageAsync(tt, rt, Bt, kt, St, gt) {
          const Lt = await nt(),
            Yt = Lt.dumpEngine;
          Yt.engine.setSize(rt, Bt, !0);
          const Dt = Yt.engine.createRawTexture(tt, rt, Bt, 5, !1, !St, 1);
          return Yt.renderer.setViewport(), Yt.renderer.applyEffectWrapper(Yt.wrapper), Yt.wrapper.effect._bindTexture("textureSampler", Dt), Yt.renderer.draw(), Dt.dispose(), await new Promise(((tt, rt) => {
            Nt.f.ToBlob(Lt.canvas, (Bt => {
              Bt ? tt(Bt) : rt(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), kt, gt)
          }))
        }
      }, (() => {
        const St = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        rt = [dt.g], (0, kt.g)(tt, null, rt, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: tt => "EncodeImageAsync" in tt,
            get: tt => tt.EncodeImageAsync
          },
          metadata: St
        }, null, Bt), St && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: St
        }), (0, kt.k)(tt, Bt)
      })(), tt
    })();
    const Mt = Ut.EncodeImageAsync;
    async function it(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Nt = arguments.length > 5 ? arguments[5] : void 0,
        gt = arguments.length > 6 ? arguments[6] : void 0;
      const Lt = await Bt.readPixels(0, 0, tt, rt);
      ft(tt, rt, new Uint8Array(Lt.buffer), kt, St, Nt, !0, void 0, gt)
    }
    async function Wt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        St = arguments.length > 4 ? arguments[4] : void 0,
        Lt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xt = arguments.length > 7 ? arguments[7] : void 0;
      if (Bt instanceof Float32Array) {
        const tt = new Uint8Array(Bt.length);
        let rt = Bt.length;
        for (; rt--;) {
          const kt = Bt[rt];
          tt[rt] = Math.round(255 * (0, gt.e)(kt))
        }
        Bt = tt
      }
      const nt = await Ut.EncodeImageAsync(Bt, tt, rt, kt, Lt, xt);
      void 0 !== St && Nt.f.DownloadBlob(nt, St), nt.type !== kt && Yt.d.Warn(`DumpData: The requested mimeType '${kt}' is not supported. The result has mimeType '${nt.type}' instead.`);
      const Mt = await nt.arrayBuffer();
      return dt ? Mt : `data:${kt};base64,${(0,Dt.i)(Mt)}`
    }

    function ft(tt, rt, Bt, kt) {
      let St = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== St || kt || (St = ""), Wt(tt, rt, Bt, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", St, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((tt => {
        kt && kt(tt)
      }))
    }

    function Kt() {
      xt && (xt?.then((tt => {
        tt.canvas instanceof HTMLCanvasElement && tt.canvas.remove(), tt.dumpEngine && (tt.dumpEngine.engine.dispose(), tt.dumpEngine.renderer.dispose(), tt.dumpEngine.wrapper.dispose())
      })), xt = null)
    }
    const Zt = {
      DumpData: ft,
      DumpDataAsync: Wt,
      DumpFramebuffer: it,
      Dispose: Kt
    };
    let Xt = !1;

    function Qt() {
      if (Xt) return;
      Xt = !0;
      Nt.f.DumpData = ft, Nt.f.DumpDataAsync = Wt, Nt.f.DumpFramebuffer = it
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);