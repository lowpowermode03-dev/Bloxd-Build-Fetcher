export const id = 375;
export const ids = [375];
export const modules = {
  55810: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _ENVTextureLoader: () => mH
    });
    var dm = Um(44196),
      xm = Um(44226),
      Am = Um(44246),
      Dm = Um(44219),
      Bm = Um(44079),
      Pm = Um(44255),
      Lm = (Um(44323), Um(44259)),
      Fm = Um(44351),
      hm = Um(44085),
      bm = Um(44105),
      am = Um(44264),
      km = Um(44282),
      Rm = Um(44252),
      lm = Um(44157),
      Im = Um(55819);
    let Nm = (() => {
        var mm;
        let Hm, Am, Dm, Bm, Pm, bm, lm, Nm, sm, Mm, Km, Qm, qm, cm, Xm, tm, jm = [],
          Zm = [],
          Cm = [],
          nm = [],
          om = [],
          zm = [],
          Jm = [],
          um = [],
          Tm = [],
          em = [],
          Sm = [],
          rm = [],
          gm = [],
          ym = [],
          Em = [],
          Vm = [],
          Wm = [],
          Om = [],
          fm = [],
          Gm = [],
          wm = [],
          Ym = [],
          im = [],
          mH = [],
          HH = [],
          UH = [],
          dH = [],
          xH = [],
          AH = [];
        return mm = class {
          static get ForceGLSL() {
            return Im.g.ForceGLSL
          }
          static set ForceGLSL(mm) {
            Im.g.ForceGLSL = mm
          }
          static RegisterShaderCodeProcessing(mm, Hm) {
            Im.g.RegisterShaderCodeProcessing(mm, Hm)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(mm) {
            this._effectWrapper.name = mm
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(mm) {
            this._effectWrapper.alphaMode = mm
          }
          get samples() {
            return this._samples
          }
          set samples(mm) {
            this._samples = Math.min(mm, this._engine.getCaps().maxMSAASamples), this._textures.forEach((mm => {
              mm.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(mm) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), mm && (this._onActivateObserver = this.onActivateObservable.add(mm))
          }
          set onSizeChanged(mm) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(mm)
          }
          set onApply(mm) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(mm)
          }
          set onBeforeRender(mm) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(mm)
          }
          set onAfterRender(mm) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(mm)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(mm) {
            this._forcedOutputTexture = mm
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
          constructor(Hm, Um, dm, Am, Dm, Bm) {
            let Pm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              bm = arguments.length > 7 ? arguments[7] : void 0,
              am = arguments.length > 8 ? arguments[8] : void 0,
              km = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Rm = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              lm = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Nm = arguments.length > 12 ? arguments[12] : void 0,
              sm = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Mm = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Km = arguments.length > 15 ? arguments[15] : void 0,
              Qm = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Lm.i)(this, jm), null), this.uniqueId = (0, Lm.i)(this, Zm, void 0), this.width = ((0, Lm.i)(this, Cm), (0, Lm.i)(this, nm, -1)), this.height = ((0, Lm.i)(this, om), (0, Lm.i)(this, zm, -1)), this.nodeMaterialSource = ((0, Lm.i)(this, Jm), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Lm.i)(this, um, void 0), this.clearColor = ((0, Lm.i)(this, Tm), (0, Lm.i)(this, em, void 0)), this.autoClear = ((0, Lm.i)(this, Sm), (0, Lm.i)(this, rm, !0)), this.forceAutoClearInAlphaMode = ((0, Lm.i)(this, gm), (0, Lm.i)(this, ym, !1)), this.alphaConstants = ((0, Lm.i)(this, Em), (0, Lm.i)(this, Vm, void 0)), this.animations = ((0, Lm.i)(this, Wm), []), this.enablePixelPerfectMode = (0, Lm.i)(this, Om, !1), this.forceFullscreenViewport = ((0, Lm.i)(this, fm), (0, Lm.i)(this, Gm, !0)), this.inspectableCustomProperties = (0, Lm.i)(this, wm), this.scaleMode = (0, Lm.i)(this, Ym, 1), this.alwaysForcePOT = ((0, Lm.i)(this, im), (0, Lm.i)(this, mH, !1)), this._samples = ((0, Lm.i)(this, HH), (0, Lm.i)(this, UH, 1)), this.adaptScaleToCurrentViewport = ((0, Lm.i)(this, dH), (0, Lm.i)(this, xH, !1)), this.doNotSerialize = ((0, Lm.i)(this, AH), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Fm.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new xm.j(1, 1), this._texelSize = xm.j.Zero(), this.onActivateObservable = new hm.c, this.onSizeChangedObservable = new hm.c, this.onApplyObservable = new hm.c, this.onBeforeRenderObservable = new hm.c, this.onAfterRenderObservable = new hm.c, this.AUm = new hm.c, pm();
            let qm, cm = 1,
              Xm = null;
            if (dm && !Array.isArray(dm)) {
              const mm = dm;
              dm = mm.uniforms ?? null, Am = mm.samplers ?? null, cm = mm.size ?? 1, Bm = mm.camera ?? null, Pm = mm.samplingMode ?? 1, bm = mm.engine, am = mm.reusable, km = Array.isArray(mm.defines) ? mm.defines.join("\n") : mm.defines ?? null, Rm = mm.textureType ?? 0, lm = mm.vertexUrl ?? "postprocess", Nm = mm.indexParameters, sm = mm.blockCompilation ?? !1, Mm = mm.textureFormat ?? 5, Km = mm.shaderLanguage ?? 0, Xm = mm.uniformBuffers ?? null, Qm = mm.extraInitializations, qm = mm.effectWrapper
            } else Dm && (cm = "number" === typeof Dm ? Dm : {
              width: Dm.width,
              height: Dm.height
            });
            if (this._useExistingThinPostProcess = !!qm, this._effectWrapper = qm ?? new Im.g({
                name: Hm,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Um,
                engine: bm || Bm?.xUm().JR(),
                uniforms: dm,
                samplers: Am,
                uniformBuffers: Xm,
                defines: km,
                vertexUrl: lm,
                indexParameters: Nm,
                blockCompilation: !0,
                shaderLanguage: Km,
                extraInitializations: void 0
              }), this.name = Hm, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Bm ? (this._camera = Bm, this._scene = Bm.xUm(), Bm.attachPostProcess(this), this._engine = this._scene.JR(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : bm && (this._engine = bm, this._engine.postProcesses.push(this)), this._options = cm, this.renderTargetSamplingMode = Pm || 1, this._reusable = am || !1, this._textureType = Rm, this._textureFormat = Mm, this._shaderLanguage = Km || 0, this._samplers = Am || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Um, this._vertexUrl = lm, this._parameters = dm || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Xm || [], this._indexParameters = Nm, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Hm = [];
              this._gatherImports(this._engine.isWebGPU && !mm.ForceGLSL, Hm), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(sm, km, Qm, Hm)
            }
          }
          _gatherImports() {
            let mm = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? mm.push(Promise.all([Um.e(398).then((() => Um(66967)))])) : mm.push(Promise.all([Um.e(399).then((() => Um(66970)))]))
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
          shareOutputWith(mm) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = mm, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Fm.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dm = arguments.length > 3 ? arguments[3] : void 0,
              xm = arguments.length > 4 ? arguments[4] : void 0,
              Am = arguments.length > 5 ? arguments[5] : void 0,
              Dm = arguments.length > 6 ? arguments[6] : void 0,
              Bm = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(mm, Hm, Um, dm, xm, Am, Dm, Bm), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let xm = 0; xm < this._textureCache.length; xm++)
              if (this._textureCache[xm].texture.width === mm.width && this._textureCache[xm].texture.height === mm.height && this._textureCache[xm].postProcessChannel === Um && this._textureCache[xm].texture._generateDepthBuffer === Hm.generateDepthBuffer && this._textureCache[xm].texture.samples === Hm.samples) return this._textureCache[xm].texture;
            const dm = this._engine.createRenderTargetTexture(mm, Hm);
            return this._textureCache.push({
              texture: dm,
              postProcessChannel: Um,
              lastUsedRenderId: -1
            }), dm
          }
          _flushTextureCache() {
            const mm = this._renderId;
            for (let Hm = this._textureCache.length - 1; Hm >= 0; Hm--)
              if (mm - this._textureCache[Hm].lastUsedRenderId > 100) {
                let mm = !1;
                for (let Um = 0; Um < this._textures.length; Um++)
                  if (this._textures.data[Um] === this._textureCache[Hm].texture) {
                    mm = !0;
                    break
                  } mm || (this._textureCache[Hm].texture.dispose(), this._textureCache.splice(Hm, 1))
              }
          }
          resize(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = mm, this.height = Hm;
            let Am = null;
            if (Um)
              for (let Pm = 0; Pm < Um._postProcesses.length; Pm++)
                if (null !== Um._postProcesses[Pm]) {
                  Am = Um._postProcesses[Pm];
                  break
                } const Dm = {
                width: this.width,
                height: this.height
              },
              Bm = {
                generateMipMaps: dm,
                generateDepthBuffer: xm || Am === this,
                generateStencilBuffer: (xm || Am === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(Dm, Bm, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(Dm, Bm, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let mm;
            if (this._shareOutputWithPostProcess) mm = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) mm = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Hm;
              mm = this.inputTexture;
              for (let Um = 0; Um < this._textureCache.length; Um++)
                if (this._textureCache[Um].texture === mm) {
                  Hm = this._textureCache[Um];
                  break
                } Hm && (Hm.lastUsedRenderId = this._renderId)
            }
            return mm
          }
          activate(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Um = arguments.length > 2 ? arguments[2] : void 0;
            const xm = null === mm || void 0 !== mm.cameraRigMode ? mm || this._camera : null,
              Am = xm?.xUm() ?? mm,
              Dm = Am.JR(),
              Bm = Dm.getCaps().maxTextureSize,
              Pm = (Hm ? Hm.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Lm = (Hm ? Hm.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Fm = this._options.width || Pm,
              hm = this._options.height || Lm;
            const bm = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let am = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const mm = Dm.currentViewport;
                mm && (Fm *= mm.width, hm *= mm.height)
              }(bm || this.alwaysForcePOT) && (this._options.width || (Fm = Dm.needPOTTextures ? (0, dm.d)(Fm, Bm, this.scaleMode) : Fm), this._options.height || (hm = Dm.needPOTTextures ? (0, dm.d)(hm, Bm, this.scaleMode) : hm)), this.width === Fm && this.height === hm && (am = this._getTarget()) || this.resize(Fm, hm, xm, bm, Um), this._textures.forEach((mm => {
                mm.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(mm, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return am || (am = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Pm / Fm, Lm / hm), this._engine.bindFramebuffer(am, 0, Pm, Lm, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(am, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(xm), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Am.clearColor, Am._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), am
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
            let mm;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.JR().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), mm = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", mm?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let mm = this._textureCache.length - 1; mm >= 0; mm--) this._textureCache[mm].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(mm) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = mm.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(mm) {
            let Hm;
            if (mm = mm || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Hm = this._parentContainer.postProcesses.indexOf(this), Hm > -1 && this._parentContainer.postProcesses.splice(Hm, 1), this._parentContainer = null), Hm = this._engine.postProcesses.indexOf(this), -1 !== Hm && this._engine.postProcesses.splice(Hm, 1), this.AUm.notifyObservers(), mm) {
              if (mm.detachPostProcess(this), Hm = mm._postProcesses.indexOf(this), 0 === Hm && mm._postProcesses.length > 0) {
                const mm = this._camera._getFirstPostProcess();
                mm && mm.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const mm = km.b.Serialize(this),
              Hm = this.getCamera() || this._scene && this._scene.activeCamera;
            return mm.customType = "BABYLON." + this.getClassName(), mm.cameraId = Hm ? Hm.id : null, mm.reusable = this._reusable, mm.textureType = this._textureType, mm.fragmentUrl = this._fragmentUrl, mm.parameters = this._parameters, mm.samplers = this._samplers, mm.uniformBuffers = this._uniformBuffers, mm.options = this._options, mm.defines = this._postProcessDefines, mm.textureFormat = this._textureFormat, mm.vertexUrl = this._vertexUrl, mm.indexParameters = this._indexParameters, mm
          }
          clone() {
            const Hm = this.serialize();
            Hm._engine = this._engine, Hm.cameraId = null;
            const Um = mm.Parse(Hm, this._scene, "");
            return Um ? (Um.onActivateObservable = this.onActivateObservable.clone(), Um.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Um.onApplyObservable = this.onApplyObservable.clone(), Um.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Um.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Um._prePassEffectConfiguration = this._prePassEffectConfiguration, Um) : null
          }
          static Parse(mm, Hm, Um) {
            const dm = (0, Rm.c)(mm.customType);
            if (!dm || !dm._Parse) return null;
            const xm = Hm ? Hm.getCameraById(mm.cameraId) : null;
            return dm._Parse(mm, xm, Hm, Um)
          }
          static _Parse(Hm, Um, dm, xm) {
            return km.b.Parse((() => new mm(Hm.name, Hm.fragmentUrl, Hm.parameters, Hm.samplers, Hm.options, Um, Hm.renderTargetSamplingMode, Hm._engine, Hm.reusable, Hm.defines, Hm.textureType, Hm.vertexUrl, Hm.indexParameters, !1, Hm.textureFormat)), Hm, dm, xm)
          }
        }, (() => {
          const Um = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Hm = [(0, am.G)()], Am = [(0, am.G)()], Dm = [(0, am.G)()], Bm = [(0, am.G)()], Pm = [(0, am.G)()], bm = [(0, am.n)()], lm = [(0, am.G)()], Nm = [(0, am.G)()], sm = [(0, am.G)()], Mm = [(0, am.G)()], Km = [(0, am.G)()], Qm = [(0, am.G)()], qm = [(0, am.G)()], cm = [(0, am.G)()], Xm = [(0, am.G)("samples")], tm = [(0, am.G)()], (0, Lm.h)(mm, null, Am, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: mm => "name" in mm,
              get: mm => mm.name
            },
            metadata: Um
          }, null, jm), (0, Lm.h)(mm, null, sm, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "alphaMode" in mm,
              get: mm => mm.alphaMode
            },
            metadata: Um
          }, null, jm), (0, Lm.h)(null, null, Hm, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: mm => "uniqueId" in mm,
              get: mm => mm.uniqueId,
              set: (mm, Hm) => {
                mm.uniqueId = Hm
              }
            },
            metadata: Um
          }, Zm, Cm), (0, Lm.h)(null, null, Dm, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: mm => "width" in mm,
              get: mm => mm.width,
              set: (mm, Hm) => {
                mm.width = Hm
              }
            },
            metadata: Um
          }, nm, om), (0, Lm.h)(null, null, Bm, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: mm => "height" in mm,
              get: mm => mm.height,
              set: (mm, Hm) => {
                mm.height = Hm
              }
            },
            metadata: Um
          }, zm, Jm), (0, Lm.h)(null, null, Pm, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "renderTargetSamplingMode" in mm,
              get: mm => mm.renderTargetSamplingMode,
              set: (mm, Hm) => {
                mm.renderTargetSamplingMode = Hm
              }
            },
            metadata: Um
          }, um, Tm), (0, Lm.h)(null, null, bm, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: mm => "clearColor" in mm,
              get: mm => mm.clearColor,
              set: (mm, Hm) => {
                mm.clearColor = Hm
              }
            },
            metadata: Um
          }, em, Sm), (0, Lm.h)(null, null, lm, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: mm => "autoClear" in mm,
              get: mm => mm.autoClear,
              set: (mm, Hm) => {
                mm.autoClear = Hm
              }
            },
            metadata: Um
          }, rm, gm), (0, Lm.h)(null, null, Nm, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "forceAutoClearInAlphaMode" in mm,
              get: mm => mm.forceAutoClearInAlphaMode,
              set: (mm, Hm) => {
                mm.forceAutoClearInAlphaMode = Hm
              }
            },
            metadata: Um
          }, ym, Em), (0, Lm.h)(null, null, Mm, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: mm => "alphaConstants" in mm,
              get: mm => mm.alphaConstants,
              set: (mm, Hm) => {
                mm.alphaConstants = Hm
              }
            },
            metadata: Um
          }, Vm, Wm), (0, Lm.h)(null, null, Km, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "enablePixelPerfectMode" in mm,
              get: mm => mm.enablePixelPerfectMode,
              set: (mm, Hm) => {
                mm.enablePixelPerfectMode = Hm
              }
            },
            metadata: Um
          }, Om, fm), (0, Lm.h)(null, null, Qm, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: mm => "forceFullscreenViewport" in mm,
              get: mm => mm.forceFullscreenViewport,
              set: (mm, Hm) => {
                mm.forceFullscreenViewport = Hm
              }
            },
            metadata: Um
          }, Gm, wm), (0, Lm.h)(null, null, qm, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "scaleMode" in mm,
              get: mm => mm.scaleMode,
              set: (mm, Hm) => {
                mm.scaleMode = Hm
              }
            },
            metadata: Um
          }, Ym, im), (0, Lm.h)(null, null, cm, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: mm => "alwaysForcePOT" in mm,
              get: mm => mm.alwaysForcePOT,
              set: (mm, Hm) => {
                mm.alwaysForcePOT = Hm
              }
            },
            metadata: Um
          }, mH, HH), (0, Lm.h)(null, null, Xm, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: mm => "_samples" in mm,
              get: mm => mm._samples,
              set: (mm, Hm) => {
                mm._samples = Hm
              }
            },
            metadata: Um
          }, UH, dH), (0, Lm.h)(null, null, tm, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: mm => "adaptScaleToCurrentViewport" in mm,
              get: mm => mm.adaptScaleToCurrentViewport,
              set: (mm, Hm) => {
                mm.adaptScaleToCurrentViewport = Hm
              }
            },
            metadata: Um
          }, xH, AH), Um && Object.defineProperty(mm, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Um
          })
        })(), mm
      })(),
      sm = !1;

    function pm() {
      sm || (sm = !0, lm.e.prototype.setTextureFromPostProcess = function(mm, Hm, Um) {
        let dm = null;
        Hm && (Hm._forcedOutputTexture ? dm = Hm._forcedOutputTexture : Hm._textures.data[Hm._currentRenderTextureInd] && (dm = Hm._textures.data[Hm._currentRenderTextureInd])), this._bindTexture(mm, dm?.texture ?? null, Um)
      }, lm.e.prototype.setTextureFromPostProcessOutput = function(mm, Hm, Um) {
        this._bindTexture(mm, Hm?._outputTexture?.texture ?? null, Um)
      }, bm.b.prototype.setTextureFromPostProcess = function(mm, Hm) {
        this._engine.setTextureFromPostProcess(this._samplers[mm], Hm, mm)
      }, bm.b.prototype.setTextureFromPostProcessOutput = function(mm, Hm) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[mm], Hm, mm)
      }, (0, Rm.g)("BABYLON.PostProcess", Nm))
    }
    var Mm = Um(44114),
      Km = Um(55804),
      Qm = Um(44389),
      qm = Um(44362),
      cm = Um(44403),
      Xm = Um(44243),
      tm = Um(44148),
      jm = Um(44449);
    class Zm {
      get renderList() {
        return this._renderList
      }
      set renderList(mm) {
        this._renderList !== mm && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), mm && (this._unObserveRenderList = (0, Xm.j)(mm, this._renderListHasChanged)), this._renderList = mm)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(mm) {
        mm !== this._disableImageProcessing && (this._disableImageProcessing = mm, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(mm) {
        this._disableDepthPrePass = mm, this._renderingManager.disableDepthPrePass = mm
      }
      get name() {
        return this._name
      }
      set name(mm) {
        if (this._name !== mm) {
          if (this._name = mm, this._sceneUBOs)
            for (let mm = 0; mm < this._sceneUBOs.length; ++mm) this._sceneUBOs[mm].name = `Scene ubo #${mm} for ${this.name}`;
          if (this._scene)
            for (let mm = 0; mm < this._renderPassIds.length; ++mm) {
              const Hm = this._renderPassIds[mm];
              this._engine._renderPassNames[Hm] = `${this._name}#${mm}`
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
      setMaterialForRendering(mm, Hm) {
        let Um;
        Um = Array.isArray(mm) ? mm : [mm];
        for (let dm = 0; dm < Um.length; ++dm)
          for (let mm = 0; mm < this.options.numPasses; ++mm) {
            let xm = Um[dm];
            Um[dm].isAnInstance && (xm = Um[dm].sourceMesh), xm.setMaterialForRenderPass(this._renderPassIds[mm], void 0 !== Hm ? Array.isArray(Hm) ? Hm[mm] : Hm : void 0)
          }
      }
      _freezeActiveMeshes(mm) {
        this._freezeActiveMeshesCancel = (0, tm.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, mm)
            for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((mm, Hm) => {
          this._freezeActiveMeshesCancel = null, Hm ? (Mm.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), mm && Mm.c.Error(mm)) : (Mm.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), mm && (Mm.c.Error(mm), mm.stack && Mm.c.Error(mm.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._unFreeze();
        this._isFrozen = !1
      }
      constructor(mm, Hm, Um) {
        this._unObserveRenderList = null, this._renderListHasChanged = (mm, Hm) => {
          const Um = this._renderList ? this._renderList.length : 0;
          if (0 === Hm && Um > 0 || 0 === Um)
            for (const dm of this._scene.meshes) dm._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new hm.c, this.onAfterRenderObservable = new hm.c, this.onBeforeRenderingManagerRenderObservable = new hm.c, this.onAfterRenderingManagerRenderObservable = new hm.c, this.onInitRenderingObservable = new hm.c, this.onFinishRenderingObservable = new hm.c, this.onFastPathRenderObservable = new hm.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Fm.e(256), this._activeBoundingBoxes = new Fm.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = mm, this._scene = Hm, this._engine = this._scene.JR(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Um
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new cm.b(Hm), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const mm of this._scene.lights) mm.getTypeID() === jm.c.LIGHTTYPEID_CLUSTERED_CONTAINER && mm.isSupported && mm._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let mm = 0; mm < this.options.numPasses; ++mm) this._engine.releaseRenderPassId(this._renderPassIds[mm]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let mm = 0; mm < this.options.numPasses; ++mm) this._renderPassIds[mm] = this._engine.createRenderPassId(`${this.name}#${mm}`)
      }
      _createSceneUBO(mm, Hm) {
        const Um = this._scene.JR(),
          dm = new qm.d(Um, void 0, Hm, mm, void 0, !1);
        return dm.addUniform("viewProjection", 16), Hm && dm.addUniform("viewProjectionR", 16), dm.addUniform("view", 16), dm.addUniform("projection", 16), dm.addUniform("vEyePosition", 4), dm.addUniform("inverseProjection", 16), dm
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const mm = this._engine._currentRenderTarget,
          Hm = !(!mm || !mm.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const mm = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${mm} for ${this.name}`, Hm)), this._sceneUBOIsMultiview.push(Hm)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Hm && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Hm), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Hm);
        const Um = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Um.unbindEffect(), Um
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(mm) {
        this._refreshRate = mm, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(mm, Hm) {
        this.prepareRenderList(), this.initRender(mm, Hm);
        const Um = this._checkReadiness();
        return this.finishRender(), Um
      }
      prepareRenderList() {
        const mm = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Hm = 0; Hm < this._waitingRenderList.length; Hm++) {
              const Um = this._waitingRenderList[Hm],
                dm = mm.getMeshById(Um);
              dm && this.renderList.push(dm)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const mm = this._scene.meshes;
          for (let Hm = 0; Hm < mm.length; Hm++) {
            const Um = mm[Hm];
            this.renderListPredicate(Um) && this.renderList.push(Um)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(mm, Hm) {
        const Um = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Um && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Um.getViewMatrix(), Um.getProjectionMatrix(!0)), this._scene._activeCamera = Um, this._engine.setViewport(Um.rigParent ? Um.rigParent.viewport : Um.viewport, mm, Hm)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const mm = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (mm.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), mm._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== mm.activeCamera && mm.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), mm.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[mm], this.onBeforeRenderObservable.notifyObservers(mm);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(mm);
        else {
          const Hm = this._prepareRenderingManager(mm),
            Um = this._scene.getOutlineRenderer?.(),
            dm = Um?.enabled;
          Um && (Um.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(mm), this._renderingManager.render(this.customRenderFunction, Hm, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(mm), Um && (Um.enabled = dm)
        }
        Hm || this.onAfterRenderObservable.notifyObservers(mm), this._engine.currentRenderPassId = Um
      }
      _checkReadiness() {
        const mm = this._scene,
          Hm = this._engine.currentRenderPassId;
        let Um = !0;
        mm.getViewMatrix() || mm.updateTransformMatrix();
        const dm = this.options.numPasses;
        for (let xm = 0; xm < dm && Um; xm++) {
          const Hm = this.renderList ? this.renderList : mm.frameGraph ? mm.meshes : mm.getActiveMeshes().data,
            Am = this.renderList || mm.frameGraph ? Hm.length : mm.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[xm], this.onBeforeRenderObservable.notifyObservers(xm);
          let Dm = null,
            Bm = Am;
          this.getCustomRenderList && (Dm = this.getCustomRenderList(xm, Hm, Am), Dm && (Bm = Dm.length)), Dm || (Dm = Hm), this.options.doNotChangeAspectRatio || mm.updateTransformMatrix(!0);
          for (let mm = 0; mm < Bm && Um; ++mm) {
            const Hm = Dm[mm];
            if (!Hm.isEnabled() || Hm.isBlocked || !Hm.isVisible || !Hm.DUm) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Hm, this.refreshRate, !0)) {
                Um = !1;
                continue
              }
            } else if (!Hm.isReady(!0)) {
              Um = !1;
              continue
            }
            let dm = Hm._edgesRenderer,
              xm = Hm.hasThinInstances;
            if (Hm.isAnInstance) {
              const mm = Hm.sourceMesh;
              mm.edgesShareWithInstances && mm._edgesRenderer?.isEnabled && (dm = mm._edgesRenderer, xm = !0)
            } else Hm.hasInstances && Hm.edgesShareWithInstances && (xm = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && dm?.isEnabled && (dm.isReady(xm) || (Um = !1))
          }
          if (this.renderParticles && mm.particlesEnabled) {
            const Hm = this.particleSystemList || mm.particleSystems;
            for (const mm of Hm) mm.isReady() || (Um = !1)
          }
          if (this.renderSprites && mm.spritesEnabled) {
            const Hm = this.spriteManagerList || mm.spriteManagers;
            if (Hm)
              for (const dm of Hm) mm.activeCamera && 0 === (dm.layerMask & mm.activeCamera.layerMask) || dm.isReady && !dm.isReady() && (Um = !1)
          }
          this.onAfterRenderObservable.notifyObservers(xm), dm > 1 && (mm.incrementRenderId(), mm.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Hm, Um
      }
      _prepareRenderingManager() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this._scene;
        let dm, xm, Am = null;
        const Dm = this.renderList ? this.renderList : Um.frameGraph ? Um.meshes : Um.getActiveMeshes().data,
          Bm = this.renderList || Um.frameGraph ? Dm.length : Um.getActiveMeshes().length;
        if (this.getCustomRenderList && (Am = this.getCustomRenderList(mm, Dm, Bm)), Am) dm = Am.length, xm = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Hm && !this._engine.isWebGPU) return Dm;
          this._defaultRenderListPrepared = !0, Am = Dm, dm = Bm, xm = !this.renderList || this.forceLayerMaskCheck
        }
        const Pm = Um.activeCamera,
          Lm = this.cameraForLOD ?? Pm,
          Fm = Um.getBoundingBoxRenderer?.();
        if (Um._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Fm) {
            Fm.reset();
            for (let mm = 0; mm < this._activeBoundingBoxes.length; mm++) {
              const Hm = this._activeBoundingBoxes.data[mm];
              Fm.renderList.push(Hm)
            }
          }
          return Am
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Fm && Fm.reset(), this.renderMeshes) {
          const mm = Um.getRenderId(),
            Hm = Um.getFrameId();
          for (let Dm = 0; Dm < dm; Dm++) {
            const dm = Am[Dm];
            if (dm && !dm.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(dm, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!dm.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Am, Dm;
              if (Lm) {
                const mm = dm._internalAbstractMeshDataInfo._currentLOD.get(Lm);
                mm && mm[1] === Hm ? Am = mm[0] : (Am = Um.customLODSelector ? Um.customLODSelector(dm, Lm) : dm.getLOD(Lm), mm ? (mm[0] = Am, mm[1] = Hm) : dm._internalAbstractMeshDataInfo._currentLOD.set(Lm, [Am, Hm]))
              } else Am = dm;
              if (!Am) continue;
              if (Am !== dm && 0 !== Am.billboardMode && Am.computeWorldMatrix(), Am._preActivateForIntermediateRendering(mm), Dm = !(!xm || !Pm) && 0 === (dm.layerMask & Pm.layerMask), dm.isEnabled() && dm.isVisible && dm.DUm && !Dm) {
                if (this._activeMeshes.push(dm), Am._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Am !== dm && Am._activate(mm, !0), this.enableBoundingBoxRendering && Fm && Fm._preActiveMesh(dm), dm._activate(mm, !0) && dm.DUm.length) {
                  dm.isAnInstance ? dm._internalAbstractMeshDataInfo._actAsRegularMesh && (Am = dm) : Am._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Am._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Um._prepareSkeleton(Am);
                  for (let mm = 0; mm < Am.DUm.length; mm++) {
                    const Hm = Am.DUm[mm];
                    this.enableBoundingBoxRendering && Fm && Fm._evaluateSubMesh(dm, Hm), this._renderingManager.dispatch(Hm, Am)
                  }
                }
                dm._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Fm && Hm)
          for (let hm = 0; hm < Fm.renderList.length; hm++) {
            const mm = Fm.renderList.data[hm];
            this._activeBoundingBoxes.push(mm)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const mm = this.particleSystemList || Um.particleSystems;
          for (let Hm = 0; Hm < mm.length; Hm++) {
            const Um = mm[Hm],
              dm = Um.emitter;
            Um.isStarted() && dm && (!dm.position || dm.isEnabled()) && this._renderingManager.dispatchParticles(Um)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Am
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(mm, Hm, Um, dm)
      }
      setRenderingAutoClearDepthStencil(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(mm, Hm, Um, dm), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const mm = new Zm(this.name, this._scene, this.options);
        return this.renderList && (mm.renderList = this.renderList.slice(0)), mm
      }
      dispose() {
        const mm = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Hm = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Um = 0; Um < Hm; Um++) {
          const Hm = mm[Um];
          Hm && void 0 !== Hm.getMaterialForRenderPass(this.renderPassId) && Hm.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Um of this._sceneUBOs) Um.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === Zm.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Zm.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    Zm.REFRESHRATE_RENDER_ONCE = 0, Zm.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Zm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Cm = Um(44136);
    class nm extends Km.c {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(mm) {
        this._objectRenderer.renderListPredicate = mm
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(mm) {
        this._objectRenderer.renderList = mm
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(mm) {
        this._objectRenderer.particleSystemList = mm
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(mm) {
        this._objectRenderer.getCustomRenderList = mm
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(mm) {
        this._objectRenderer.renderParticles = mm
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(mm) {
        this._objectRenderer.renderSprites = mm
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(mm) {
        this._objectRenderer.enableBoundingBoxRendering = mm
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(mm) {
        this._objectRenderer.enableOutlineRendering = mm
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(mm) {
        this._objectRenderer.forceLayerMaskCheck = mm
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(mm) {
        this._objectRenderer.activeCamera = mm
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(mm) {
        this._objectRenderer.cameraForLOD = mm
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(mm) {
        this._objectRenderer.disableImageProcessing = mm
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(mm) {
        this._objectRenderer.customIsReadyFunction = mm
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(mm) {
        this._objectRenderer.customRenderFunction = mm
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(mm) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(mm)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(mm) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(mm)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(mm) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(mm)
      }
      set onClear(mm) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(mm)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(mm) {
        this._objectRenderer._waitingRenderList = mm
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
      setMaterialForRendering(mm, Hm) {
        this._objectRenderer.setMaterialForRendering(mm, Hm)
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
      set boundingBoxSize(mm) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(mm)) return;
        this._boundingBoxSize = mm;
        const Hm = this.xUm();
        Hm && Hm.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(mm, Hm, Um) {
        let dm, Am, Dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Pm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Lm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Km.c.TRILINEAR_SAMPLINGMODE,
          bm = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          am = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          km = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Rm = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          lm = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          Im = arguments.length > 13 ? arguments[13] : void 0,
          Nm = arguments.length > 14 ? arguments[14] : void 0,
          sm = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          pm = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          Qm = !0,
          qm = !1;
        if ("object" === typeof Dm) {
          const mm = Dm;
          Dm = !!mm.generateMipMaps, Bm = mm.doNotChangeAspectRatio ?? !0, Pm = mm.type ?? 0, Lm = !!mm.isCube, Fm = mm.samplingMode ?? Km.c.TRILINEAR_SAMPLINGMODE, bm = mm.generateDepthBuffer ?? !0, am = !!mm.generateStencilBuffer, km = !!mm.isMulti, Rm = mm.format ?? 5, lm = !!mm.delayAllocation, Im = mm.samples, Nm = mm.creationFlags, sm = !!mm.noColorAttachment, pm = !!mm.useSRGBBuffer, dm = mm.colorAttachment, Qm = mm.gammaSpace ?? Qm, Am = mm.existingObjectRenderer, qm = !!mm.enableClusteredLights
        }
        if (super(null, Um, !Dm, void 0, Fm, void 0, void 0, void 0, void 0, Rm), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new hm.c, this.onAfterUnbindObservable = new hm.c, this.onClearObservable = new hm.c, this.onResizeObservable = new hm.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = xm.m.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Um = this.xUm())) return;
        const cm = this.xUm().JR();
        this._gammaSpace = Qm, this._coordinatesMode = Km.c.PROJECTION_MODE, this.name = mm, this.isRenderTarget = !0, this._initialSizeParameter = Hm, this._dontDisposeObjectRenderer = !!Am, this._processSizeParameter(Hm), this._objectRenderer = Am ?? new Zm(mm, Um, {
          numPasses: Lm ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: Bm,
          enableClusteredLights: qm
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const mm = this._scene;
          if (!this._disableEngineStages)
            for (const Hm of mm._beforeRenderTargetClearStage) Hm.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cm) : this.skipInitialClear || cm.clear(this.clearColor ?? mm.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || mm.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Hm of mm._beforeRenderTargetDrawStage) Hm.action(this, this._currentFaceIndex, this._currentLayer);
          cm._debugPushGroup && cm._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (cm._debugPopGroup && cm._debugPopGroup(), !this._disableEngineStages)
            for (const Hm of this._scene._afterRenderTargetDrawStage) Hm.action(this, this._currentFaceIndex, this._currentLayer);
          const mm = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Hm of this._scene._afterRenderTargetPostProcessStage) Hm.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = mm), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), cm) : Mm.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cm) : this.skipInitialClear || cm.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = cm.onResizeObservable.add((() => {})), this._generateMipMaps = !!Dm, this._doNotChangeAspectRatio = Bm, km || (this._renderTargetOptions = {
          generateMipMaps: Dm,
          type: Pm,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: bm,
          generateStencilBuffer: am,
          samples: Im,
          creationFlags: Nm,
          noColorAttachment: sm,
          useSRGBBuffer: pm,
          colorAttachment: dm,
          label: this.name
        }, this.samplingMode === Km.c.NEAREST_SAMPLINGMODE && (this.wrapU = Km.c.CLAMP_ADDRESSMODE, this.wrapV = Km.c.CLAMP_ADDRESSMODE), lm || (Lm ? (this._renderTarget = Um.JR().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Km.c.INVCUBIC_MODE, this._textureMatrix = xm.c.Identity()) : this._renderTarget = Um.JR().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== Im && (this.samples = Im)))
      }
      createDepthStencilTexture() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Am = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(mm, Hm, Um, dm, xm, Am)
      }
      _processSizeParameter(mm) {
        if (mm.ratio) {
          this._sizeRatio = mm.ratio;
          const Hm = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Hm.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Hm.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = mm
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(mm) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(mm))
      }
      addPostProcess(mm) {
        if (!this._postProcessManager) {
          const mm = this.xUm();
          if (!mm) return;
          this._postProcessManager = new Qm.b(mm), this._postProcesses = new Array
        }
        this._postProcesses.push(mm), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (mm)
            for (const mm of this._postProcesses) mm.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(mm) {
        if (!this._postProcesses) return;
        const Hm = this._postProcesses.indexOf(mm); - 1 !== Hm && (this._postProcesses.splice(Hm, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(mm) {
        this._objectRenderer.refreshRate = mm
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
        const mm = this._size.layers;
        if (mm) return mm;
        const Hm = this._size.depth;
        return Hm || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(mm) {
        const Hm = Math.max(1, this.getRenderSize() * mm);
        this.resize(Hm)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(mm) {
        const Hm = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Um = this.xUm();
        Um && (this._processSizeParameter(mm), this._renderTarget = Hm ? Um.JR().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Um.JR().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(mm, Hm)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Um(55825))).then((mm => this._dumpTools = mm))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const mm = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), mm
      }
      _render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = this.xUm();
        if (!Um) return;
        void 0 !== this.useCameraPostProcesses && (mm = this.useCameraPostProcesses);
        const dm = Um.JR();
        if (dm._debugPushGroup && dm._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let xm = 0; xm < 6; xm++) this._renderToTarget(xm, mm, Hm), Um.incrementRenderId(), Um.resetCachedMaterial();
          else this._renderToTarget(0, mm, Hm);
        else
          for (let xm = 0; xm < this.getRenderLayers(); xm++) this._renderToTarget(0, mm, Hm, xm), Um.incrementRenderId(), Um.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), dm._debugPopGroup && dm._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(mm, Hm) {
        const Um = mm * Hm,
          xm = (0, dm.j)(Um + 16384 / (128 + Um));
        return Math.min((0, dm.b)(mm), xm)
      }
      _bindFrameBuffer() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Um = this.xUm();
        if (!Um) return;
        const dm = Um.JR();
        this._renderTarget && dm.bindFramebuffer(this._renderTarget, this.isCube ? mm : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Hm)
      }
      _unbindFrameBuffer(mm, Hm) {
        this._renderTarget && mm.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Hm)
        }))
      }
      _prepareFrame(mm, Hm, Um, dm) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Hm, Um) : dm && mm.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Hm, Um)
      }
      _renderToTarget(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const xm = this.xUm();
        if (!xm) return;
        const Am = xm.JR();
        this._currentFaceIndex = mm, this._currentLayer = dm, this._currentUseCameraPostProcess = Hm, this._currentDumpForDebug = Um, this._prepareFrame(xm, mm, dm, Hm), this._objectRenderer.render(mm + dm, !0), this._unbindFrameBuffer(Am, mm), this._texture && this.isCube && 5 === mm && Am.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(mm, Hm, Um, dm)
      }
      setRenderingAutoClearDepthStencil(mm, Hm) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(mm, Hm)
      }
      clone() {
        const mm = this.getSize(),
          Hm = new nm(this.name, mm, this.xUm(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Hm.hasAlpha = this.hasAlpha, Hm.level = this.level, Hm.coordinatesMode = this.coordinatesMode, this.renderList && (Hm.renderList = this.renderList.slice(0)), Hm
      }
      serialize() {
        if (!this.name) return null;
        const mm = super.serialize();
        if (mm.renderTargetSize = this.getRenderSize(), mm.renderList = [], this.renderList)
          for (let Hm = 0; Hm < this.renderList.length; Hm++) mm.renderList.push(this.renderList[Hm].id);
        return mm
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.xUm().JR().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const mm = this.xUm();
        if (!mm) return;
        let Hm = mm.customRenderTargets.indexOf(this);
        Hm >= 0 && mm.customRenderTargets.splice(Hm, 1);
        for (const Um of mm.cameras) Hm = Um.customRenderTargets.indexOf(this), Hm >= 0 && Um.customRenderTargets.splice(Hm, 1);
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
    nm.REFRESHRATE_RENDER_ONCE = Zm.REFRESHRATE_RENDER_ONCE, nm.REFRESHRATE_RENDER_ONEVERYFRAME = Zm.REFRESHRATE_RENDER_ONEVERYFRAME, nm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Zm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(nm.prototype, "noPrePassRenderer") || Object.defineProperty(nm.prototype, "noPrePassRenderer", (0, Cm.f)("RenderTargetTexture", "noPrePassRenderer"));
    var om = Um(44094);
    class zm extends Im.g {
      _gatherImports(mm, Hm) {
        mm ? (this._webGPUReady = !0, Hm.push(Promise.all([Um.e(406).then((() => Um(67027)))]))) : Hm.push(Promise.all([Um.e(407).then((() => Um(67033)))])), super._gatherImports(mm, Hm)
      }
      constructor(mm) {
        let Hm = arguments.length > 2 ? arguments[2] : void 0;
        const Um = {
          name: mm,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || om.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: zm.FragmentUrl,
          ...Hm
        };
        Um.engine || (Um.engine = om.e.LastCreatedEngine), super(Um)
      }
    }
    zm.FragmentUrl = "pass";
    class Jm extends Im.g {
      _gatherImports(mm, Hm) {
        mm ? (this._webGPUReady = !0, Hm.push(Promise.all([Um.e(408).then((() => Um(67042)))]))) : Hm.push(Promise.all([Um.e(409).then((() => Um(67049)))])), super._gatherImports(mm, Hm)
      }
      constructor(mm) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: mm,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || om.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Jm.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(mm) {
        if (!(mm < 0 || mm > 5)) switch (this._face = mm, this._face) {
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
    Jm.FragmentUrl = "passCube";
    (() => {
      var mm;
      let Hm, Um = Nm,
        dm = [];
      mm = class extends Um {
        get face() {
          return this._effectWrapper.face
        }
        set face(mm) {
          this._effectWrapper.face = mm
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(mm, Hm) {
          let Um = arguments.length > 4 ? arguments[4] : void 0;
          const xm = {
            size: "number" === typeof Hm ? Hm : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Um,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Hm
          };
          super(mm, zm.FragmentUrl, {
            effectWrapper: "number" !== typeof Hm && Hm.effectWrapper ? void 0 : new Jm(mm, Um, xm),
            ...xm
          }), (0, Lm.i)(this, dm)
        }
        static _Parse(Hm, Um, dm, xm) {
          return km.b.Parse((() => new mm(Hm.name, Hm.options, Um, Hm.renderTargetSamplingMode, Hm._engine, Hm.reusable)), Hm, dm, xm)
        }
      }, (() => {
        const xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(Um[Symbol.metadata] ?? null) : void 0;
        Hm = [(0, am.G)()], (0, Lm.h)(mm, null, Hm, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: mm => "face" in mm,
            get: mm => mm.face
          },
          metadata: xm
        }, null, dm), xm && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xm
        })
      })()
    })();
    var um = Um(44311);
    um.g, um.d;
    Um(55825);
    var Tm = Um(44303);
    const em = "image/png",
      Sm = [134, 22, 135, 150, 246, 214, 150, 54];

    function rm(mm) {
      const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      let Um = 0;
      for (let Dm = 0; Dm < Sm.length; Dm++)
        if (Hm.getUint8(Um++) !== Sm[Dm]) return Mm.c.Error("Not a babylon environment map"), null;
      let dm, xm = "";
      for (; dm = Hm.getUint8(Um++);) xm += String.fromCharCode(dm);
      let Am = JSON.parse(xm);
      return Am = gm(Am), Am.binaryDataPosition = Um, Am.specular && (Am.specular.lodGenerationScale = Am.specular.lodGenerationScale || .8), Am
    }

    function gm(mm) {
      if (mm.version > 2) throw new Error(`Unsupported babylon environment map version "${mm.version}". Latest supported version is "2".`);
      return 2 === mm.version ? mm : mm = {
        ...mm,
        version: 2,
        imageType: em
      }
    }

    function ym(mm, Hm) {
      const Um = (Hm = gm(Hm)).specular;
      let dm = Math.log2(Hm.width);
      if (dm = Math.round(dm) + 1, Um.mipmaps.length !== 6 * dm) throw new Error(`Unsupported specular mipmaps number "${Um.mipmaps.length}"`);
      const xm = new Array(dm);
      for (let Am = 0; Am < dm; Am++) {
        xm[Am] = new Array(6);
        for (let dm = 0; dm < 6; dm++) {
          const Dm = Um.mipmaps[6 * Am + dm];
          xm[Am][dm] = new Uint8Array(mm.buffer, mm.byteOffset + Hm.binaryDataPosition + Dm.position, Dm.length)
        }
      }
      return xm
    }

    function Em(mm, Hm) {
      Hm = gm(Hm);
      const Um = new Array(6),
        dm = Hm.irradiance?.irradianceTexture;
      if (dm) {
        if (6 !== dm.faces.length) throw new Error(`Incorrect irradiance texture faces number "${dm.faces.length}"`);
        for (let xm = 0; xm < 6; xm++) {
          const Am = dm.faces[xm];
          Um[xm] = new Uint8Array(mm.buffer, mm.byteOffset + Hm.binaryDataPosition + Am.position, Am.length)
        }
      }
      return Um
    }

    function Vm(mm, Hm, Um) {
      const dm = (Um = gm(Um)).specular;
      if (!dm) return Promise.resolve([]);
      mm._lodGenerationScale = dm.lodGenerationScale;
      const Am = [],
        Dm = ym(Hm, Um);
      Am.push(Om(mm, Dm, Um.imageType));
      const Bm = Um.irradiance?.irradianceTexture;
      if (Bm) {
        const dm = Em(Hm, Um);
        let Dm = null;
        Um.irradiance?.irradianceTexture?.dominantDirection && (Dm = xm.m.FromArray(Um.irradiance.irradianceTexture.dominantDirection)), Am.push(fm(mm, dm, Bm.size, Um.imageType, Dm))
      }
      return Promise.all(Am)
    }
    async function Wm(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm) {
      return await new Promise(((hm, bm) => {
        if (Um) {
          const Um = Hm.createTexture(null, !0, !0, null, 1, null, (mm => {
            bm(mm)
          }), mm);
          dm?.onEffectCreatedObservable.addOnce((Bm => {
            Bm.executeWhenCompiled((() => {
              dm.externalTextureSamplerBinding = !0, dm.onApply = dm => {
                dm._bindTexture("textureSampler", Um), dm.setFloat2("scale", 1, Hm._features.needsInvertingBitmap && mm instanceof ImageBitmap ? -1 : 1)
              }, Hm.scenes.length && (Hm.scenes[0].postProcessManager.directRender([dm], Lm, !0, Am, Dm), Hm.restoreDefaultFramebuffer(), Um.dispose(), URL.revokeObjectURL(xm), hm())
            }))
          }))
        } else {
          if (Hm._uploadImageToTexture(Fm, mm, Am, Dm), Bm) {
            const Um = Pm[Dm];
            Um && Hm._uploadImageToTexture(Um._texture, mm, Am, 0)
          }
          hm()
        }
      }))
    }
    async function Om(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : em;
      const dm = mm.JR();
      mm.format = 5, mm.type = 0, mm.generateMipMaps = !0, mm._cachedAnisotropicFilteringLevel = null, dm.updateTextureSamplingMode(3, mm), await Gm(mm, Hm, !0, Um), mm.isReady = !0
    }
    async function fm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : em,
        xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Am = mm.JR(),
        Dm = new Bm.e(Am, 5),
        Lm = new Pm.e(Am, Dm);
      mm._irradianceTexture = Lm, Lm._dominantDirection = xm, Dm.isCube = !0, Dm.format = 5, Dm.type = 0, Dm.generateMipMaps = !0, Dm._cachedAnisotropicFilteringLevel = null, Dm.generateMipMaps = !0, Dm.width = Um, Dm.height = Um, Am.updateTextureSamplingMode(3, Dm), await Gm(Dm, [Hm], !1, dm), Am.generateMipMapsForCubemap(Dm), Dm.isReady = !0
    }
    async function Gm(mm, Hm, xm) {
      let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : em;
      if (!(0, dm.f)(mm.width)) throw new Error("Texture size must be a power of two");
      const Lm = (0, Am.e)(mm.width) + 1,
        Fm = mm.JR();
      let hm = !1,
        bm = !1,
        am = null,
        km = null,
        Rm = null;
      const lm = Fm.getCaps();
      lm.textureLOD ? Fm._features.supportRenderAndCopyToLodForFloatTextures ? lm.textureHalfFloatRender && lm.textureHalfFloatLinearFiltering ? (hm = !0, mm.type = 2) : lm.textureFloatRender && lm.textureFloatLinearFiltering && (hm = !0, mm.type = 1) : hm = !1 : (hm = !1, bm = xm);
      let Im = 0;
      if (hm) Fm.isWebGPU ? (Im = 1, await Um.e(391).then((() => Um(66955)))) : await Um.e(385).then((() => Um(66961))), am = new Nm("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Fm, !1, void 0, mm.type, void 0, null, !1, void 0, Im), mm._isRGBD = !1, mm.invertY = !1, km = Fm.createRenderTargetCubeTexture(mm.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: mm.type,
        format: 5
      });
      else if (mm._isRGBD = !0, mm.invertY = !0, bm) {
        const Hm = 3;
        Rm = {};
        const Um = mm._lodGenerationScale,
          dm = mm._lodGenerationOffset;
        for (let xm = 0; xm < Hm; xm++) {
          const Am = (Lm - 1) * Um + dm,
            Dm = dm + (Am - dm) * (1 - xm / (Hm - 1)),
            hm = Math.round(Math.min(Math.max(Dm, 0), Am)),
            bm = new Bm.e(Fm, 2);
          bm.isCube = !0, bm.invertY = !0, bm.generateMipMaps = !1, Fm.updateTextureSamplingMode(2, bm);
          const am = new Pm.e(null);
          switch (am._isCube = !0, am._texture = bm, Rm[hm] = am, xm) {
            case 0:
              mm._lodTextureLow = am;
              break;
            case 1:
              mm._lodTextureMid = am;
              break;
            case 2:
              mm._lodTextureHigh = am
          }
        }
      }
      const sm = [];
      for (let Um = 0; Um < Hm.length; Um++)
        for (let dm = 0; dm < 6; dm++) {
          const xm = Hm[Um][dm],
            Am = (0, Tm.j)(xm),
            Bm = new Blob([Am], {
              type: Dm
            }),
            Pm = URL.createObjectURL(Bm);
          let Lm;
          if (Fm._features.forceBitmapOverHTMLImageElement) Lm = Fm.createImageBitmap(Bm, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Hm => await Wm(Hm, Fm, hm, am, Pm, dm, Um, bm, Rm, km, mm)));
          else {
            const Hm = new Image;
            Hm.src = Pm, Lm = new Promise(((xm, Am) => {
              Hm.onload = () => {
                Wm(Hm, Fm, hm, am, Pm, dm, Um, bm, Rm, km, mm).then((() => xm())).catch((mm => {
                  Am(mm)
                }))
              }, Hm.onerror = mm => {
                Am(mm)
              }
            }))
          }
          sm.push(Lm)
        }
      if (await Promise.all(sm), Hm.length < Lm) {
        let Um;
        const dm = Math.pow(2, Lm - 1 - Hm.length),
          xm = dm * dm * 4;
        switch (mm.type) {
          case 0:
            Um = new Uint8Array(xm);
            break;
          case 2:
            Um = new Uint16Array(xm);
            break;
          case 1:
            Um = new Float32Array(xm)
        }
        for (let Am = Hm.length; Am < Lm; Am++)
          for (let Hm = 0; Hm < 6; Hm++) Fm._uploadArrayBufferViewToTexture(km?.texture || mm, Um, Hm, Am)
      }
      if (km) {
        const Hm = mm._irradianceTexture;
        mm._irradianceTexture = null, Fm._releaseTexture(mm), km._swapAndDie(mm), mm._irradianceTexture = Hm
      }
      am && am.dispose(), bm && (mm._lodTextureHigh && mm._lodTextureHigh._texture && (mm._lodTextureHigh._texture.isReady = !0), mm._lodTextureMid && mm._lodTextureMid._texture && (mm._lodTextureMid._texture.isReady = !0), mm._lodTextureLow && mm._lodTextureLow._texture && (mm._lodTextureLow._texture.isReady = !0))
    }

    function wm(mm, Hm) {
      const Um = (Hm = gm(Hm)).irradiance;
      if (!Um) return;
      const dm = new Dm.f;
      xm.m.FromArrayToRef(Um.x, 0, dm.x), xm.m.FromArrayToRef(Um.y, 0, dm.y), xm.m.FromArrayToRef(Um.z, 0, dm.z), xm.m.FromArrayToRef(Um.xx, 0, dm.xx), xm.m.FromArrayToRef(Um.yy, 0, dm.yy), xm.m.FromArrayToRef(Um.zz, 0, dm.zz), xm.m.FromArrayToRef(Um.yz, 0, dm.yz), xm.m.FromArrayToRef(Um.zx, 0, dm.zx), xm.m.FromArrayToRef(Um.xy, 0, dm.xy), mm._sphericalPolynomial = dm
    }
    var Ym = Um(55784);
    let im = !1;
    class mH {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, Hm, Um, dm, xm) {
        if (Array.isArray(mm)) return;
        const Am = rm(mm);
        if (Am) {
          Hm.width = Am.width, Hm.height = Am.width;
          try {
            im || (im = !0, Pm.e.prototype._sphericalPolynomialTargetSize = 0, Pm.e.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Pm.e.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ym.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((mm => {
                    this._texture._sphericalPolynomial = mm, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(mm) {
                this._texture && (this._texture._sphericalPolynomial = mm)
              },
              enumerable: !0,
              configurable: !0
            })), wm(Hm, Am), Vm(Hm, mm, Am).then((() => {
              Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), dm && dm()
            }), (mm => {
              xm?.("Can not upload environment levels", mm)
            }))
          } catch (Dm) {
            xm?.("Can not upload environment file", Dm)
          }
        } else xm && xm("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55819: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      g: () => Fm
    });
    var dm = Um(44380),
      xm = Um(44466),
      Am = Um(44085),
      Dm = Um(44105),
      Bm = Um(44509);
    const Pm = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Lm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
        this._fullscreenViewport = new xm.c(0, 0, 1, 1);
        const Um = Hm.positions ?? Pm.positions,
          Am = Hm.indices ?? Pm.indices;
        this.engine = mm, this._vertexBuffers = {
          [dm.e.PositionKind]: new dm.e(mm, Um, dm.e.PositionKind, !1, !1, 2)
        }, this._indexBuffer = mm.createIndexBuffer(Am), this._indexBufferLength = Am.length, this._onContextRestoredObserver = mm.onContextRestoredObservable.add((() => {
          this._indexBuffer = mm.createIndexBuffer(Am);
          for (const mm in this._vertexBuffers) {
            this._vertexBuffers[mm]._rebuild()
          }
        }))
      }
      setViewport() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(mm)
      }
      bindBuffers(mm) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, mm)
      }
      applyEffectWrapper(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Hm, this.engine.stencilState.stencilTest = Um, this.engine.enableEffect(mm.drawWrapper), this.bindBuffers(mm.effect), mm.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(mm) {
        return void 0 !== mm.renderTarget
      }
      render(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!mm.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Um = null === Hm ? null : this._isRenderTargetTexture(Hm) ? Hm.renderTarget : Hm;
        Um && this.engine.bindFramebuffer(Um), this.applyEffectWrapper(mm), this.draw(), Um && this.engine.unBindFramebuffer(Um), this.restoreStates()
      }
      dispose() {
        const mm = this._vertexBuffers[dm.e.PositionKind];
        mm && (mm.dispose(), delete this._vertexBuffers[dm.e.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Fm {
      static RegisterShaderCodeProcessing(mm, Hm) {
        Hm ? Fm._CustomShaderCodeProcessing[mm ?? ""] = Hm : delete Fm._CustomShaderCodeProcessing[mm ?? ""]
      }
      static _GetShaderCodeProcessing(mm) {
        return Fm._CustomShaderCodeProcessing[mm] ?? Fm._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(mm) {
        this.options.name = mm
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
      set effect(mm) {
        this._drawWrapper.effect = mm
      }
      constructor(mm) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new Am.c(void 0, !0), this.onApplyObservable = new Am.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...mm,
          name: mm.name || "effectWrapper",
          engine: mm.engine,
          uniforms: mm.uniforms || mm.uniformNames || [],
          uniformNames: void 0,
          samplers: mm.samplers || mm.samplerNames || [],
          samplerNames: void 0,
          attributeNames: mm.attributeNames || ["position"],
          uniformBuffers: mm.uniformBuffers || [],
          defines: mm.defines || "",
          useShaderStore: mm.useShaderStore || !1,
          vertexUrl: mm.vertexUrl || mm.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: mm.fragmentShader || "pass",
          indexParameters: mm.indexParameters,
          blockCompilation: mm.blockCompilation || !1,
          shaderLanguage: mm.shaderLanguage || 0,
          onCompiled: mm.onCompiled || void 0,
          extraInitializations: mm.extraInitializations || void 0,
          extraInitializationsAsync: mm.extraInitializationsAsync || void 0,
          useAsPostProcess: mm.useAsPostProcess ?? !1,
          allowEmptySourceTexture: mm.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), mm.vertexUrl || mm.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.onContextRestoredObservable.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new Bm.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Hm = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Hm, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          dm = arguments.length > 2 ? arguments[2] : void 0,
          xm = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, xm && this._importPromises.push(...xm);
        const Am = this.options.engine.isWebGPU && !Fm.ForceGLSL;
        this._gatherImports(Am, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Am && this._webGPUReady ? Um.e(398).then((() => Um(66967))) : Um.e(399).then((() => Um(66970)))), void 0 !== dm && dm(Am, this._importPromises), Am && this._webGPUReady && (this.options.shaderLanguage = 1), mm || this.updateEffect(Hm)
      }
      updateEffect() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dm = arguments.length > 3 ? arguments[3] : void 0,
          xm = arguments.length > 4 ? arguments[4] : void 0,
          Am = arguments.length > 5 ? arguments[5] : void 0,
          Bm = arguments.length > 6 ? arguments[6] : void 0,
          Pm = arguments.length > 7 ? arguments[7] : void 0;
        const Lm = Fm._GetShaderCodeProcessing(this.name);
        if (Lm?.defineCustomBindings) {
          const dm = Hm?.slice() ?? [];
          dm.push(...this.options.uniforms);
          const xm = Um?.slice() ?? [];
          xm.push(...this.options.samplers), mm = Lm.defineCustomBindings(this.name, mm, dm, xm), Hm = dm, Um = xm
        }
        this.options.defines = mm || "";
        const hm = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let bm;
        bm = this.options.extraInitializationsAsync ? async () => {
          await (hm?.()), await this.options.extraInitializationsAsync()
        }: hm, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: Bm ?? this._shaderPath.vertex,
          fragment: Pm ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Hm || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Um || this.options.samplers,
          defines: null !== mm ? mm : "",
          fallbacks: null,
          onCompiled: xm ?? this.options.onCompiled,
          onError: Am ?? null,
          indexParameters: dm || this.options.indexParameters,
          processCodeAfterIncludes: Lm?.processCodeAfterIncludes ? (mm, Hm) => Lm.processCodeAfterIncludes(this.name, mm, Hm) : null,
          processFinalCode: Lm?.processFinalCode ? (mm, Hm) => Lm.processFinalCode(this.name, mm, Hm) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: bm
        }, this.options.engine) : this._drawWrapper.effect = new Dm.b(this._shaderPath, this.options.attributeNames, Hm || this.options.uniforms, Um || this.options.samplerNames, this.options.engine, mm, void 0, xm || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, bm), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !mm && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Fm._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.JR().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Fm.ForceGLSL = !1, Fm._CustomShaderCodeProcessing = {}
  },
  55784: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm
    });
    var dm = Um(44226),
      xm = Um(44246),
      Am = Um(44219),
      Dm = Um(44234),
      Bm = Um(44287);
    class Pm {
      constructor(mm, Hm, Um, dm) {
        this.name = mm, this.worldAxisForNormal = Hm, this.worldAxisForFileX = Um, this.worldAxisForFileY = dm
      }
    }
    class Lm {
      static _NearestPow2Floor(mm) {
        return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(mm) {
        if (!mm.isCube) return null;
        mm.xUm()?.JR().flushFramebuffer();
        const Hm = mm.getSize().width,
          Um = mm._sphericalPolynomialTargetSize,
          dm = Um > 0 ? this._NearestPow2Floor(Um) : 0,
          xm = !mm.noMipmap && !0 === mm._texture?.generateMipMaps,
          Am = dm > 0 && dm < Hm && xm,
          Dm = Am ? Math.max(0, Math.round(Math.log2(Hm / dm))) : 0,
          Bm = Am ? Math.max(1, Math.floor(Hm / Math.pow(2, Dm))) : Hm,
          Pm = mm.readPixels(0, Dm, void 0, !1),
          Lm = mm.readPixels(1, Dm, void 0, !1);
        let Fm, hm;
        mm.isRenderTarget ? (Fm = mm.readPixels(3, Dm, void 0, !1), hm = mm.readPixels(2, Dm, void 0, !1)) : (Fm = mm.readPixels(2, Dm, void 0, !1), hm = mm.readPixels(3, Dm, void 0, !1));
        const bm = mm.readPixels(4, Dm, void 0, !1),
          am = mm.readPixels(5, Dm, void 0, !1),
          km = mm.gammaSpace,
          Rm = dm > 0 && dm < Hm && !Am;
        return new Promise((mm => {
          Promise.all([Lm, Pm, Fm, hm, bm, am]).then((Um => {
            let [xm, Am, Dm, Pm, Lm, Fm] = Um, hm = Bm;
            if (Rm) {
              const mm = 4;
              xm = this._DownsampleFace(xm, Hm, dm, mm), Am = this._DownsampleFace(Am, Hm, dm, mm), Dm = this._DownsampleFace(Dm, Hm, dm, mm), Pm = this._DownsampleFace(Pm, Hm, dm, mm), Lm = this._DownsampleFace(Lm, Hm, dm, mm), Fm = this._DownsampleFace(Fm, Hm, dm, mm), hm = dm
            }
            const bm = {
              size: hm,
              right: Am,
              left: xm,
              up: Dm,
              down: Pm,
              front: Lm,
              back: Fm,
              format: 5,
              type: xm instanceof Float32Array ? 1 : 0,
              gammaSpace: km
            };
            mm(this.ConvertCubeMapToSphericalPolynomial(bm))
          }))
        }))
      }
      static _AreaElement(mm, Hm) {
        return Math.atan2(mm * Hm, Math.sqrt(mm * mm + Hm * Hm + 1))
      }
      static _DownsampleFace(mm, Hm, Um, dm) {
        const xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
          Am = Um * Um * dm,
          Dm = new Float32Array(Am),
          Bm = Hm / Um,
          Pm = 1 / (Bm * Bm);
        for (let Fm = 0; Fm < Um; Fm++) {
          const mm = Math.floor(Fm * Bm),
            Am = Math.floor((Fm + 1) * Bm);
          for (let Lm = 0; Lm < Um; Lm++) {
            const hm = Math.floor(Lm * Bm),
              bm = Math.floor((Lm + 1) * Bm),
              am = (Fm * Um + Lm) * dm;
            for (let Um = 0; Um < dm; Um++) {
              let Bm = 0;
              for (let Dm = mm; Dm < Am; Dm++)
                for (let mm = hm; mm < bm; mm++) Bm += xm[(Dm * Hm + mm) * dm + Um];
              Dm[am + Um] = Bm * Pm
            }
          }
        }
        if (mm instanceof Float32Array) return Dm;
        const Lm = new(0, mm.constructor)(Am);
        for (let Fm = 0; Fm < Am; Fm++) Lm[Fm] = Dm[Fm] + .5 | 0;
        return Lm
      }
      static ConvertCubeMapToSphericalPolynomial(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Um = Hm > 0 ? this._NearestPow2Floor(Hm) : 0;
        if (Um > 0 && mm.size > Um) {
          const Hm = 5 === mm.format ? 4 : 3,
            dm = ["right", "left", "up", "down", "front", "back"],
            xm = {};
          for (const Am of dm) xm[Am] = this._DownsampleFace(mm[Am], mm.size, Um, Hm);
          mm = {
            ...mm,
            ...xm,
            size: Um
          }
        }
        const dm = new Am.d;
        let Pm = 0;
        const Lm = 2 / mm.size,
          Fm = Lm,
          hm = .5 * Lm,
          bm = hm - 1;
        for (let Am = 0; Am < 6; Am++) {
          const Hm = this._FileFaces[Am],
            Um = mm[Hm.name];
          let am = bm;
          const km = 5 === mm.format ? 4 : 3;
          for (let Am = 0; Am < mm.size; Am++) {
            let Rm = bm;
            for (let Fm = 0; Fm < mm.size; Fm++) {
              const bm = Hm.worldAxisForFileX.scale(Rm).add(Hm.worldAxisForFileY.scale(am)).add(Hm.worldAxisForNormal);
              bm.normalize();
              const lm = this._AreaElement(Rm - hm, am - hm) - this._AreaElement(Rm - hm, am + hm) - this._AreaElement(Rm + hm, am - hm) + this._AreaElement(Rm + hm, am + hm);
              let Im = Um[Am * mm.size * km + Fm * km + 0],
                Nm = Um[Am * mm.size * km + Fm * km + 1],
                sm = Um[Am * mm.size * km + Fm * km + 2];
              isNaN(Im) && (Im = 0), isNaN(Nm) && (Nm = 0), isNaN(sm) && (sm = 0), 0 === mm.type && (Im /= 255, Nm /= 255, sm /= 255), mm.gammaSpace && (Im = Math.pow((0, xm.c)(Im), Dm.j), Nm = Math.pow((0, xm.c)(Nm), Dm.j), sm = Math.pow((0, xm.c)(sm), Dm.j));
              const pm = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const mm = Math.max(Im, Nm, sm);
                if (mm > pm) {
                  const Hm = pm / mm;
                  Im *= Hm, Nm *= Hm, sm *= Hm
                }
              } else Im = (0, xm.c)(Im, 0, pm), Nm = (0, xm.c)(Nm, 0, pm), sm = (0, xm.c)(sm, 0, pm);
              const Mm = new Bm.c(Im, Nm, sm);
              dm.addLight(bm, Mm, lm), Pm += lm, Rm += Lm
            }
            am += Fm
          }
        }
        const am = 6 * (4 * Math.PI) / 6 / Pm;
        return dm.scaleInPlace(am), dm.convertIncidentRadianceToIrradiance(), dm.convertIrradianceToLambertianRadiance(), Am.f.FromHarmonics(dm)
      }
    }
    Lm._FileFaces = [new Pm("right", new dm.m(1, 0, 0), new dm.m(0, 0, -1), new dm.m(0, -1, 0)), new Pm("left", new dm.m(-1, 0, 0), new dm.m(0, 0, 1), new dm.m(0, -1, 0)), new Pm("up", new dm.m(0, 1, 0), new dm.m(1, 0, 0), new dm.m(0, 0, 1)), new Pm("down", new dm.m(0, -1, 0), new dm.m(1, 0, 0), new dm.m(0, 0, -1)), new Pm("front", new dm.m(0, 0, 1), new dm.m(1, 0, 0), new dm.m(0, -1, 0)), new Pm("back", new dm.m(0, 0, -1), new dm.m(-1, 0, 0), new dm.m(0, -1, 0))], Lm.MAX_HDRI_VALUE = 4096, Lm.PRESERVE_CLAMPED_COLORS = !1
  },
  55825: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Dispose: () => Nm,
      DumpData: () => Im,
      DumpDataAsync: () => lm,
      DumpFramebuffer: () => Rm,
      DumpTools: () => sm,
      EncodeImageAsync: () => km,
      RegisterDumpTools: () => Mm
    });
    var dm = Um(44259),
      xm = Um(55819),
      Am = Um(44330),
      Dm = Um(44246),
      Bm = Um(44094),
      Pm = Um(44114),
      Lm = Um(44299),
      Fm = Um(44264);
    let hm = null;
    async function bm() {
      return hm || (hm = async function() {
        const mm = Bm.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        mm instanceof OffscreenCanvas && Pm.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Hm
        } = await Promise.resolve().then((() => Um(44097)));
        if (!Hm.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const dm = new Hm(mm, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        Bm.e.Instances.pop(), Bm.e.OnEnginesDisposedObservable.add((mm => {
          dm && mm !== dm && !dm.BUm && 0 === Bm.e.Instances.length && Nm()
        })), dm.getCaps().parallelShaderCompile = void 0;
        const Am = new xm.c(dm),
          {
            passPixelShader: Dm
          } = await Um.e(407).then((() => Um(67033))),
          Lm = new xm.g({
            engine: dm,
            name: Dm.name,
            fragmentShader: Dm.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: mm,
          dumpEngine: {
            engine: dm,
            renderer: Am,
            wrapper: Lm
          }
        }
      }()), await hm
    }
    let am = (() => {
      var mm;
      let Hm, Um = [];
      return mm = class {
        static async EncodeImageAsync(mm, Hm, Um, dm, xm, Dm) {
          const Bm = await bm(),
            Pm = Bm.dumpEngine;
          Pm.engine.setSize(Hm, Um, !0);
          const Lm = Pm.engine.createRawTexture(mm, Hm, Um, 5, !1, !xm, 1);
          return Pm.renderer.setViewport(), Pm.renderer.applyEffectWrapper(Pm.wrapper), Pm.wrapper.effect._bindTexture("textureSampler", Lm), Pm.renderer.draw(), Lm.dispose(), await new Promise(((mm, Hm) => {
            Am.g.ToBlob(Bm.canvas, (Um => {
              Um ? mm(Um) : Hm(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), dm, Dm)
          }))
        }
      }, (() => {
        const xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hm = [Fm.e], (0, dm.h)(mm, null, Hm, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: mm => "EncodeImageAsync" in mm,
            get: mm => mm.EncodeImageAsync
          },
          metadata: xm
        }, null, Um), xm && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xm
        }), (0, dm.i)(mm, Um)
      })(), mm
    })();
    const km = am.EncodeImageAsync;
    async function Rm(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Am = arguments.length > 5 ? arguments[5] : void 0,
        Dm = arguments.length > 6 ? arguments[6] : void 0;
      const Bm = await Um.readPixels(0, 0, mm, Hm);
      Im(mm, Hm, new Uint8Array(Bm.buffer), dm, xm, Am, !0, void 0, Dm)
    }
    async function lm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        xm = arguments.length > 4 ? arguments[4] : void 0,
        Bm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Fm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        hm = arguments.length > 7 ? arguments[7] : void 0;
      if (Um instanceof Float32Array) {
        const mm = new Uint8Array(Um.length);
        let Hm = Um.length;
        for (; Hm--;) {
          const dm = Um[Hm];
          mm[Hm] = Math.round(255 * (0, Dm.c)(dm))
        }
        Um = mm
      }
      const bm = await am.EncodeImageAsync(Um, mm, Hm, dm, Bm, hm);
      void 0 !== xm && Am.g.DownloadBlob(bm, xm), bm.type !== dm && Pm.c.Warn(`DumpData: The requested mimeType '${dm}' is not supported. The result has mimeType '${bm.type}' instead.`);
      const km = await bm.arrayBuffer();
      return Fm ? km : `data:${dm};base64,${(0,Lm.i)(km)}`
    }

    function Im(mm, Hm, Um, dm) {
      let xm = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== xm || dm || (xm = ""), lm(mm, Hm, Um, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", xm, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((mm => {
        dm && dm(mm)
      }))
    }

    function Nm() {
      hm && (hm?.then((mm => {
        mm.canvas instanceof HTMLCanvasElement && mm.canvas.remove(), mm.dumpEngine && (mm.dumpEngine.engine.dispose(), mm.dumpEngine.renderer.dispose(), mm.dumpEngine.wrapper.dispose())
      })), hm = null)
    }
    const sm = {
      DumpData: Im,
      DumpDataAsync: lm,
      DumpFramebuffer: Rm,
      Dispose: Nm
    };
    let pm = !1;

    function Mm() {
      if (pm) return;
      pm = !0;
      Am.g.DumpData = Im, Am.g.DumpDataAsync = lm, Am.g.DumpFramebuffer = Rm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);