export const id = 377;
export const ids = [377];
export const modules = {
  55532: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _ENVTextureLoader: () => mx
    });
    var am = Qm(43837),
      Xm = Qm(43874),
      Om = Qm(43891),
      nm = Qm(43868),
      gm = Qm(43734),
      Ym = Qm(43912),
      cm = (Qm(43994), Qm(43914)),
      Km = Qm(44014),
      ym = Qm(43736),
      em = Qm(43753),
      Fm = Qm(43921),
      bm = Qm(43934),
      Vm = Qm(43903),
      Dm = Qm(43796),
      um = Qm(55535);
    let Pm = (() => {
        var mm;
        let xm, Om, nm, gm, Ym, em, Dm, Pm, tm, Am, Zm, km, om, Sm, Tm, rm, dm = [],
          sm = [],
          Gm = [],
          fm = [],
          hm = [],
          Um = [],
          Nm = [],
          wm = [],
          Im = [],
          Em = [],
          Bm = [],
          pm = [],
          lm = [],
          Mm = [],
          im = [],
          Wm = [],
          jm = [],
          qm = [],
          zm = [],
          Lm = [],
          Cm = [],
          Rm = [],
          Hm = [],
          mx = [],
          xx = [],
          Qx = [],
          ax = [],
          Xx = [],
          Ox = [];
        return mm = class {
          static get ForceGLSL() {
            return um.e.ForceGLSL
          }
          static set ForceGLSL(mm) {
            um.e.ForceGLSL = mm
          }
          static RegisterShaderCodeProcessing(mm, xm) {
            um.e.RegisterShaderCodeProcessing(mm, xm)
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
          constructor(xm, Qm, am, Om, nm, gm) {
            let Ym = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              em = arguments.length > 7 ? arguments[7] : void 0,
              Fm = arguments.length > 8 ? arguments[8] : void 0,
              bm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Vm = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Dm = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Pm = arguments.length > 12 ? arguments[12] : void 0,
              tm = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              Am = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Zm = arguments.length > 15 ? arguments[15] : void 0,
              km = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, cm.j)(this, dm), null), this.uniqueId = (0, cm.j)(this, sm, void 0), this.width = ((0, cm.j)(this, Gm), (0, cm.j)(this, fm, -1)), this.height = ((0, cm.j)(this, hm), (0, cm.j)(this, Um, -1)), this.nodeMaterialSource = ((0, cm.j)(this, Nm), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, cm.j)(this, wm, void 0), this.clearColor = ((0, cm.j)(this, Im), (0, cm.j)(this, Em, void 0)), this.autoClear = ((0, cm.j)(this, Bm), (0, cm.j)(this, pm, !0)), this.forceAutoClearInAlphaMode = ((0, cm.j)(this, lm), (0, cm.j)(this, Mm, !1)), this.alphaConstants = ((0, cm.j)(this, im), (0, cm.j)(this, Wm, void 0)), this.animations = ((0, cm.j)(this, jm), []), this.enablePixelPerfectMode = (0, cm.j)(this, qm, !1), this.forceFullscreenViewport = ((0, cm.j)(this, zm), (0, cm.j)(this, Lm, !0)), this.inspectableCustomProperties = (0, cm.j)(this, Cm), this.scaleMode = (0, cm.j)(this, Rm, 1), this.alwaysForcePOT = ((0, cm.j)(this, Hm), (0, cm.j)(this, mx, !1)), this._samples = ((0, cm.j)(this, xx), (0, cm.j)(this, Qx, 1)), this.adaptScaleToCurrentViewport = ((0, cm.j)(this, ax), (0, cm.j)(this, Xx, !1)), this.doNotSerialize = ((0, cm.j)(this, Ox), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Km.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Xm.m(1, 1), this._texelSize = Xm.m.Zero(), this.onActivateObservable = new ym.b, this.onSizeChangedObservable = new ym.b, this.onApplyObservable = new ym.b, this.onBeforeRenderObservable = new ym.b, this.onAfterRenderObservable = new ym.b, this.Dxm = new ym.b, Jm();
            let om, Sm = 1,
              Tm = null;
            if (am && !Array.isArray(am)) {
              const mm = am;
              am = mm.uniforms ?? null, Om = mm.samplers ?? null, Sm = mm.size ?? 1, gm = mm.camera ?? null, Ym = mm.samplingMode ?? 1, em = mm.engine, Fm = mm.reusable, bm = Array.isArray(mm.defines) ? mm.defines.join("\n") : mm.defines ?? null, Vm = mm.textureType ?? 0, Dm = mm.vertexUrl ?? "postprocess", Pm = mm.indexParameters, tm = mm.blockCompilation ?? !1, Am = mm.textureFormat ?? 5, Zm = mm.shaderLanguage ?? 0, Tm = mm.uniformBuffers ?? null, km = mm.extraInitializations, om = mm.effectWrapper
            } else nm && (Sm = "number" === typeof nm ? nm : {
              width: nm.width,
              height: nm.height
            });
            if (this._useExistingThinPostProcess = !!om, this._effectWrapper = om ?? new um.e({
                name: xm,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Qm,
                engine: em || gm?.Vxm().mD(),
                uniforms: am,
                samplers: Om,
                uniformBuffers: Tm,
                defines: bm,
                vertexUrl: Dm,
                indexParameters: Pm,
                blockCompilation: !0,
                shaderLanguage: Zm,
                extraInitializations: void 0
              }), this.name = xm, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != gm ? (this._camera = gm, this._scene = gm.Vxm(), gm.attachPostProcess(this), this._engine = this._scene.mD(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : em && (this._engine = em, this._engine.postProcesses.push(this)), this._options = Sm, this.renderTargetSamplingMode = Ym || 1, this._reusable = Fm || !1, this._textureType = Vm, this._textureFormat = Am, this._shaderLanguage = Zm || 0, this._samplers = Om || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Qm, this._vertexUrl = Dm, this._parameters = am || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = Tm || [], this._indexParameters = Pm, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const xm = [];
              this._gatherImports(this._engine.isWebGPU && !mm.ForceGLSL, xm), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(tm, bm, km, xm)
            }
          }
          _gatherImports() {
            let mm = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? mm.push(Promise.all([Qm.e(400).then((() => Qm(66732)))])) : mm.push(Promise.all([Qm.e(401).then((() => Qm(66734)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          mD() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(mm) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = mm, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Km.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              am = arguments.length > 3 ? arguments[3] : void 0,
              Xm = arguments.length > 4 ? arguments[4] : void 0,
              Om = arguments.length > 5 ? arguments[5] : void 0,
              nm = arguments.length > 6 ? arguments[6] : void 0,
              gm = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(mm, xm, Qm, am, Xm, Om, nm, gm), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Xm = 0; Xm < this._textureCache.length; Xm++)
              if (this._textureCache[Xm].texture.width === mm.width && this._textureCache[Xm].texture.height === mm.height && this._textureCache[Xm].postProcessChannel === Qm && this._textureCache[Xm].texture._generateDepthBuffer === xm.generateDepthBuffer && this._textureCache[Xm].texture.samples === xm.samples) return this._textureCache[Xm].texture;
            const am = this._engine.createRenderTargetTexture(mm, xm);
            return this._textureCache.push({
              texture: am,
              postProcessChannel: Qm,
              lastUsedRenderId: -1
            }), am
          }
          _flushTextureCache() {
            const mm = this._renderId;
            for (let xm = this._textureCache.length - 1; xm >= 0; xm--)
              if (mm - this._textureCache[xm].lastUsedRenderId > 100) {
                let mm = !1;
                for (let Qm = 0; Qm < this._textures.length; Qm++)
                  if (this._textures.data[Qm] === this._textureCache[xm].texture) {
                    mm = !0;
                    break
                  } mm || (this._textureCache[xm].texture.dispose(), this._textureCache.splice(xm, 1))
              }
          }
          resize(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = mm, this.height = xm;
            let Om = null;
            if (Qm)
              for (let Ym = 0; Ym < Qm._postProcesses.length; Ym++)
                if (null !== Qm._postProcesses[Ym]) {
                  Om = Qm._postProcesses[Ym];
                  break
                } const nm = {
                width: this.width,
                height: this.height
              },
              gm = {
                generateMipMaps: am,
                generateDepthBuffer: Xm || Om === this,
                generateStencilBuffer: (Xm || Om === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(nm, gm, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(nm, gm, 1)), this._texelSize.copyFromFloats(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let mm;
            if (this._shareOutputWithPostProcess) mm = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) mm = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let xm;
              mm = this.inputTexture;
              for (let Qm = 0; Qm < this._textureCache.length; Qm++)
                if (this._textureCache[Qm].texture === mm) {
                  xm = this._textureCache[Qm];
                  break
                } xm && (xm.lastUsedRenderId = this._renderId)
            }
            return mm
          }
          activate(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Qm = arguments.length > 2 ? arguments[2] : void 0;
            const Xm = null === mm || void 0 !== mm.cameraRigMode ? mm || this._camera : null,
              Om = Xm?.Vxm() ?? mm,
              nm = Om.mD(),
              gm = nm.getCaps().maxTextureSize,
              Ym = (xm ? xm.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              cm = (xm ? xm.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Km = this._options.width || Ym,
              ym = this._options.height || cm;
            const em = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Fm = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const mm = nm.currentViewport;
                mm && (Km *= mm.width, ym *= mm.height)
              }(em || this.alwaysForcePOT) && (this._options.width || (Km = nm.needPOTTextures ? (0, am.f)(Km, gm, this.scaleMode) : Km), this._options.height || (ym = nm.needPOTTextures ? (0, am.f)(ym, gm, this.scaleMode) : ym)), this.width === Km && this.height === ym && (Fm = this._getTarget()) || this.resize(Km, ym, Xm, em, Qm), this._textures.forEach((mm => {
                mm.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(mm, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Fm || (Fm = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.copyFromFloats(Ym / Km, cm / ym), this._engine.bindFramebuffer(Fm, 0, Ym, cm, this.forceFullscreenViewport)) : (this._scaleRatio.copyFromFloats(1, 1), this._engine.bindFramebuffer(Fm, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Xm), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : Om.clearColor, Om._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Fm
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
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.mD().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), mm = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", mm?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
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
            let xm;
            if (mm = mm || this._camera, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (xm = this._parentContainer.postProcesses.indexOf(this), xm > -1 && this._parentContainer.postProcesses.splice(xm, 1), this._parentContainer = null), xm = this._engine.postProcesses.indexOf(this), -1 !== xm && this._engine.postProcesses.splice(xm, 1), this.Dxm.notifyObservers(), mm) {
              if (mm.detachPostProcess(this), xm = mm._postProcesses.indexOf(this), 0 === xm && mm._postProcesses.length > 0) {
                const mm = this._camera._getFirstPostProcess();
                mm && mm.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const mm = bm.d.Serialize(this),
              xm = this.getCamera() || this._scene && this._scene.activeCamera;
            return mm.customType = "BABYLON." + this.getClassName(), mm.cameraId = xm ? xm.id : null, mm.reusable = this._reusable, mm.textureType = this._textureType, mm.fragmentUrl = this._fragmentUrl, mm.parameters = this._parameters, mm.samplers = this._samplers, mm.uniformBuffers = this._uniformBuffers, mm.options = this._options, mm.defines = this._postProcessDefines, mm.textureFormat = this._textureFormat, mm.vertexUrl = this._vertexUrl, mm.indexParameters = this._indexParameters, mm
          }
          clone() {
            const xm = this.serialize();
            xm._engine = this._engine, xm.cameraId = null;
            const Qm = mm.Parse(xm, this._scene, "");
            return Qm ? (Qm.onActivateObservable = this.onActivateObservable.clone(), Qm.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Qm.onApplyObservable = this.onApplyObservable.clone(), Qm.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Qm.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Qm._prePassEffectConfiguration = this._prePassEffectConfiguration, Qm) : null
          }
          static Parse(mm, xm, Qm) {
            const am = (0, Vm.e)(mm.customType);
            if (!am || !am._Parse) return null;
            const Xm = xm ? xm.getCameraById(mm.cameraId) : null;
            return am._Parse(mm, Xm, xm, Qm)
          }
          static _Parse(xm, Qm, am, Xm) {
            return bm.d.Parse((() => new mm(xm.name, xm.fragmentUrl, xm.parameters, xm.samplers, xm.options, Qm, xm.renderTargetSamplingMode, xm._engine, xm.reusable, xm.defines, xm.textureType, xm.vertexUrl, xm.indexParameters, !1, xm.textureFormat)), xm, am, Xm)
          }
        }, (() => {
          const Qm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          xm = [(0, Fm.D)()], Om = [(0, Fm.D)()], nm = [(0, Fm.D)()], gm = [(0, Fm.D)()], Ym = [(0, Fm.D)()], em = [(0, Fm.k)()], Dm = [(0, Fm.D)()], Pm = [(0, Fm.D)()], tm = [(0, Fm.D)()], Am = [(0, Fm.D)()], Zm = [(0, Fm.D)()], km = [(0, Fm.D)()], om = [(0, Fm.D)()], Sm = [(0, Fm.D)()], Tm = [(0, Fm.D)("samples")], rm = [(0, Fm.D)()], (0, cm.i)(mm, null, Om, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: mm => "name" in mm,
              get: mm => mm.name
            },
            metadata: Qm
          }, null, dm), (0, cm.i)(mm, null, tm, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "alphaMode" in mm,
              get: mm => mm.alphaMode
            },
            metadata: Qm
          }, null, dm), (0, cm.i)(null, null, xm, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: mm => "uniqueId" in mm,
              get: mm => mm.uniqueId,
              set: (mm, xm) => {
                mm.uniqueId = xm
              }
            },
            metadata: Qm
          }, sm, Gm), (0, cm.i)(null, null, nm, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: mm => "width" in mm,
              get: mm => mm.width,
              set: (mm, xm) => {
                mm.width = xm
              }
            },
            metadata: Qm
          }, fm, hm), (0, cm.i)(null, null, gm, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: mm => "height" in mm,
              get: mm => mm.height,
              set: (mm, xm) => {
                mm.height = xm
              }
            },
            metadata: Qm
          }, Um, Nm), (0, cm.i)(null, null, Ym, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "renderTargetSamplingMode" in mm,
              get: mm => mm.renderTargetSamplingMode,
              set: (mm, xm) => {
                mm.renderTargetSamplingMode = xm
              }
            },
            metadata: Qm
          }, wm, Im), (0, cm.i)(null, null, em, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: mm => "clearColor" in mm,
              get: mm => mm.clearColor,
              set: (mm, xm) => {
                mm.clearColor = xm
              }
            },
            metadata: Qm
          }, Em, Bm), (0, cm.i)(null, null, Dm, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: mm => "autoClear" in mm,
              get: mm => mm.autoClear,
              set: (mm, xm) => {
                mm.autoClear = xm
              }
            },
            metadata: Qm
          }, pm, lm), (0, cm.i)(null, null, Pm, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "forceAutoClearInAlphaMode" in mm,
              get: mm => mm.forceAutoClearInAlphaMode,
              set: (mm, xm) => {
                mm.forceAutoClearInAlphaMode = xm
              }
            },
            metadata: Qm
          }, Mm, im), (0, cm.i)(null, null, Am, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: mm => "alphaConstants" in mm,
              get: mm => mm.alphaConstants,
              set: (mm, xm) => {
                mm.alphaConstants = xm
              }
            },
            metadata: Qm
          }, Wm, jm), (0, cm.i)(null, null, Zm, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "enablePixelPerfectMode" in mm,
              get: mm => mm.enablePixelPerfectMode,
              set: (mm, xm) => {
                mm.enablePixelPerfectMode = xm
              }
            },
            metadata: Qm
          }, qm, zm), (0, cm.i)(null, null, km, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: mm => "forceFullscreenViewport" in mm,
              get: mm => mm.forceFullscreenViewport,
              set: (mm, xm) => {
                mm.forceFullscreenViewport = xm
              }
            },
            metadata: Qm
          }, Lm, Cm), (0, cm.i)(null, null, om, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: mm => "scaleMode" in mm,
              get: mm => mm.scaleMode,
              set: (mm, xm) => {
                mm.scaleMode = xm
              }
            },
            metadata: Qm
          }, Rm, Hm), (0, cm.i)(null, null, Sm, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: mm => "alwaysForcePOT" in mm,
              get: mm => mm.alwaysForcePOT,
              set: (mm, xm) => {
                mm.alwaysForcePOT = xm
              }
            },
            metadata: Qm
          }, mx, xx), (0, cm.i)(null, null, Tm, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: mm => "_samples" in mm,
              get: mm => mm._samples,
              set: (mm, xm) => {
                mm._samples = xm
              }
            },
            metadata: Qm
          }, Qx, ax), (0, cm.i)(null, null, rm, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: mm => "adaptScaleToCurrentViewport" in mm,
              get: mm => mm.adaptScaleToCurrentViewport,
              set: (mm, xm) => {
                mm.adaptScaleToCurrentViewport = xm
              }
            },
            metadata: Qm
          }, Xx, Ox), Qm && Object.defineProperty(mm, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qm
          })
        })(), mm
      })(),
      tm = !1;

    function Jm() {
      tm || (tm = !0, Dm.d.prototype.setTextureFromPostProcess = function(mm, xm, Qm) {
        let am = null;
        xm && (xm._forcedOutputTexture ? am = xm._forcedOutputTexture : xm._textures.data[xm._currentRenderTextureInd] && (am = xm._textures.data[xm._currentRenderTextureInd])), this._bindTexture(mm, am?.texture ?? null, Qm)
      }, Dm.d.prototype.setTextureFromPostProcessOutput = function(mm, xm, Qm) {
        this._bindTexture(mm, xm?._outputTexture?.texture ?? null, Qm)
      }, em.b.prototype.setTextureFromPostProcess = function(mm, xm) {
        this._engine.setTextureFromPostProcess(this._samplers[mm], xm, mm)
      }, em.b.prototype.setTextureFromPostProcessOutput = function(mm, xm) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[mm], xm, mm)
      }, (0, Vm.g)("BABYLON.PostProcess", Pm))
    }
    var Am = Qm(43756),
      Zm = Qm(55524),
      km = Qm(44039),
      om = Qm(44022),
      Sm = Qm(44053),
      Tm = Qm(43888),
      rm = Qm(43791),
      dm = Qm(44101);
    class sm {
      get renderList() {
        return this._renderList
      }
      set renderList(mm) {
        this._renderList !== mm && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), mm && (this._unObserveRenderList = (0, Tm.j)(mm, this._renderListHasChanged)), this._renderList = mm)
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
              const xm = this._renderPassIds[mm];
              this._engine._renderPassNames[xm] = `${this._name}#${mm}`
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
      setMaterialForRendering(mm, xm) {
        let Qm;
        Qm = Array.isArray(mm) ? mm : [mm];
        for (let am = 0; am < Qm.length; ++am)
          for (let mm = 0; mm < this.options.numPasses; ++mm) {
            let Xm = Qm[am];
            Qm[am].isAnInstance && (Xm = Qm[am].sourceMesh), Xm.setMaterialForRenderPass(this._renderPassIds[mm], void 0 !== xm ? Array.isArray(xm) ? xm[mm] : xm : void 0)
          }
      }
      _freezeActiveMeshes(mm) {
        this._freezeActiveMeshesCancel = (0, rm.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, mm)
            for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((mm, xm) => {
          this._freezeActiveMeshesCancel = null, xm ? (Am.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), mm && Am.c.Error(mm)) : (Am.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), mm && (Am.c.Error(mm), mm.stack && Am.c.Error(mm.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._unFreeze();
        this._isFrozen = !1
      }
      constructor(mm, xm, Qm) {
        this._unObserveRenderList = null, this._renderListHasChanged = (mm, xm) => {
          const Qm = this._renderList ? this._renderList.length : 0;
          if (0 === xm && Qm > 0 || 0 === Qm)
            for (const am of this._scene.meshes) am._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new ym.b, this.onAfterRenderObservable = new ym.b, this.onBeforeRenderingManagerRenderObservable = new ym.b, this.onAfterRenderingManagerRenderObservable = new ym.b, this.onInitRenderingObservable = new ym.b, this.onFinishRenderingObservable = new ym.b, this.onFastPathRenderObservable = new ym.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Km.h(256), this._activeBoundingBoxes = new Km.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = mm, this._scene = xm, this._engine = this._scene.mD(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Qm
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Sm.c(xm), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const mm of this._scene.lights) mm.getTypeID() === dm.c.LIGHTTYPEID_CLUSTERED_CONTAINER && mm.isSupported && mm._updateBatches(this.activeCamera).render()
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
      _createSceneUBO(mm, xm) {
        const Qm = this._scene.mD(),
          am = new om.c(Qm, void 0, xm, mm, void 0, !1);
        return am.addUniform("viewProjection", 16), xm && am.addUniform("viewProjectionR", 16), am.addUniform("view", 16), am.addUniform("projection", 16), am.addUniform("vEyePosition", 4), am.addUniform("inverseProjection", 16), am
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const mm = this._engine._currentRenderTarget,
          xm = !(!mm || !mm.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const mm = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${mm} for ${this.name}`, xm)), this._sceneUBOIsMultiview.push(xm)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== xm && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, xm), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = xm);
        const Qm = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Qm.unbindEffect(), Qm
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
      isReadyForRendering(mm, xm) {
        this.prepareRenderList(), this.initRender(mm, xm);
        const Qm = this._checkReadiness();
        return this.finishRender(), Qm
      }
      prepareRenderList() {
        const mm = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let xm = 0; xm < this._waitingRenderList.length; xm++) {
              const Qm = this._waitingRenderList[xm],
                am = mm.getMeshById(Qm);
              am && this.renderList.push(am)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const mm = this._scene.meshes;
          for (let xm = 0; xm < mm.length; xm++) {
            const Qm = mm[xm];
            this.renderListPredicate(Qm) && this.renderList.push(Qm)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(mm, xm) {
        const Qm = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Qm && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Qm.getViewMatrix(), Qm.getProjectionMatrix(!0)), this._scene._activeCamera = Qm, this._engine.setViewport(Qm.rigParent ? Qm.rigParent.viewport : Qm.viewport, mm, xm)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const mm = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (mm.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), mm._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== mm.activeCamera && mm.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), mm.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[mm], this.onBeforeRenderObservable.notifyObservers(mm);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(mm);
        else {
          const xm = this._prepareRenderingManager(mm),
            Qm = this._scene.getOutlineRenderer?.(),
            am = Qm?.enabled;
          Qm && (Qm.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(mm), this._renderingManager.render(this.customRenderFunction, xm, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(mm), Qm && (Qm.enabled = am)
        }
        xm || this.onAfterRenderObservable.notifyObservers(mm), this._engine.currentRenderPassId = Qm
      }
      _checkReadiness() {
        const mm = this._scene,
          xm = this._engine.currentRenderPassId;
        let Qm = !0;
        mm.getViewMatrix() || mm.updateTransformMatrix();
        const am = this.options.numPasses;
        for (let Xm = 0; Xm < am && Qm; Xm++) {
          const xm = this.renderList ? this.renderList : mm.frameGraph ? mm.meshes : mm.getActiveMeshes().data,
            Om = this.renderList || mm.frameGraph ? xm.length : mm.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Xm], this.onBeforeRenderObservable.notifyObservers(Xm);
          let nm = null,
            gm = Om;
          this.getCustomRenderList && (nm = this.getCustomRenderList(Xm, xm, Om), nm && (gm = nm.length)), nm || (nm = xm), this.options.doNotChangeAspectRatio || mm.updateTransformMatrix(!0);
          for (let mm = 0; mm < gm && Qm; ++mm) {
            const xm = nm[mm];
            if (!xm.isEnabled() || xm.isBlocked || !xm.isVisible || !xm.uxm) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(xm, this.refreshRate, !0)) {
                Qm = !1;
                continue
              }
            } else if (!xm.isReady(!0)) {
              Qm = !1;
              continue
            }
            let am = xm._edgesRenderer,
              Xm = xm.hasThinInstances;
            if (xm.isAnInstance) {
              const mm = xm.sourceMesh;
              mm.edgesShareWithInstances && mm._edgesRenderer?.isEnabled && (am = mm._edgesRenderer, Xm = !0)
            } else xm.hasInstances && xm.edgesShareWithInstances && (Xm = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && am?.isEnabled && (am.isReady(Xm) || (Qm = !1))
          }
          if (this.renderParticles && mm.particlesEnabled) {
            const xm = this.particleSystemList || mm.particleSystems;
            for (const mm of xm) mm.isReady() || (Qm = !1)
          }
          if (this.renderSprites && mm.spritesEnabled) {
            const xm = this.spriteManagerList || mm.spriteManagers;
            if (xm)
              for (const am of xm) mm.activeCamera && 0 === (am.layerMask & mm.activeCamera.layerMask) || am.isReady && !am.isReady() && (Qm = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Xm), am > 1 && (mm.incrementRenderId(), mm.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = xm, Qm
      }
      _prepareRenderingManager() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this._scene;
        let am, Xm, Om = null;
        const nm = this.renderList ? this.renderList : Qm.frameGraph ? Qm.meshes : Qm.getActiveMeshes().data,
          gm = this.renderList || Qm.frameGraph ? nm.length : Qm.getActiveMeshes().length;
        if (this.getCustomRenderList && (Om = this.getCustomRenderList(mm, nm, gm)), Om) am = Om.length, Xm = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !xm && !this._engine.isWebGPU) return nm;
          this._defaultRenderListPrepared = !0, Om = nm, am = gm, Xm = !this.renderList || this.forceLayerMaskCheck
        }
        const Ym = Qm.activeCamera,
          cm = this.cameraForLOD ?? Ym,
          Km = Qm.getBoundingBoxRenderer?.();
        if (Qm._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Km) {
            Km.reset();
            for (let mm = 0; mm < this._activeBoundingBoxes.length; mm++) {
              const xm = this._activeBoundingBoxes.data[mm];
              Km.renderList.push(xm)
            }
          }
          return Om
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Km && Km.reset(), this.renderMeshes) {
          const mm = Qm.getRenderId(),
            xm = Qm.getFrameId();
          for (let nm = 0; nm < am; nm++) {
            const am = Om[nm];
            if (am && !am.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(am, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!am.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let Om, nm;
              if (cm) {
                const mm = am._internalAbstractMeshDataInfo._currentLOD.get(cm);
                mm && mm[1] === xm ? Om = mm[0] : (Om = Qm.customLODSelector ? Qm.customLODSelector(am, cm) : am.getLOD(cm), mm ? (mm[0] = Om, mm[1] = xm) : am._internalAbstractMeshDataInfo._currentLOD.set(cm, [Om, xm]))
              } else Om = am;
              if (!Om) continue;
              if (Om !== am && 0 !== Om.billboardMode && Om.computeWorldMatrix(), Om._preActivateForIntermediateRendering(mm), nm = !(!Xm || !Ym) && 0 === (am.layerMask & Ym.layerMask), am.isEnabled() && am.isVisible && am.uxm && !nm) {
                if (this._activeMeshes.push(am), Om._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Om !== am && Om._activate(mm, !0), this.enableBoundingBoxRendering && Km && Km._preActiveMesh(am), am._activate(mm, !0) && am.uxm.length) {
                  am.isAnInstance ? am._internalAbstractMeshDataInfo._actAsRegularMesh && (Om = am) : Om._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Om._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Qm._prepareSkeleton(Om);
                  for (let mm = 0; mm < Om.uxm.length; mm++) {
                    const xm = Om.uxm[mm];
                    this.enableBoundingBoxRendering && Km && Km._evaluateSubMesh(am, xm), this._renderingManager.dispatch(xm, Om)
                  }
                }
                am._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Km && xm)
          for (let ym = 0; ym < Km.renderList.length; ym++) {
            const mm = Km.renderList.data[ym];
            this._activeBoundingBoxes.push(mm)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const mm = this.particleSystemList || Qm.particleSystems;
          for (let xm = 0; xm < mm.length; xm++) {
            const Qm = mm[xm],
              am = Qm.emitter;
            Qm.isStarted() && am && (!am.position || am.isEnabled()) && this._renderingManager.dispatchParticles(Qm)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return Om
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(mm, xm, Qm, am)
      }
      setRenderingAutoClearDepthStencil(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(mm, xm, Qm, am), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const mm = new sm(this.name, this._scene, this.options);
        return this.renderList && (mm.renderList = this.renderList.slice(0)), mm
      }
      dispose() {
        const mm = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          xm = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Qm = 0; Qm < xm; Qm++) {
          const xm = mm[Qm];
          xm && void 0 !== xm.getMaterialForRenderPass(this.renderPassId) && xm.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Qm of this._sceneUBOs) Qm.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === sm.REFRESHRATE_RENDER_ONCE && (this.refreshRate = sm.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    sm.REFRESHRATE_RENDER_ONCE = 0, sm.REFRESHRATE_RENDER_ONEVERYFRAME = 1, sm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Gm = Qm(43785);
    class fm extends Zm.d {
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
      setMaterialForRendering(mm, xm) {
        this._objectRenderer.setMaterialForRendering(mm, xm)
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
        const xm = this.Vxm();
        xm && xm.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(mm, xm, Qm) {
        let am, Om, nm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ym = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Km = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Zm.d.TRILINEAR_SAMPLINGMODE,
          em = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Fm = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          bm = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Vm = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Dm = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          um = arguments.length > 13 ? arguments[13] : void 0,
          Pm = arguments.length > 14 ? arguments[14] : void 0,
          tm = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          Jm = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          km = !0,
          om = !1;
        if ("object" === typeof nm) {
          const mm = nm;
          nm = !!mm.generateMipMaps, gm = mm.doNotChangeAspectRatio ?? !0, Ym = mm.type ?? 0, cm = !!mm.isCube, Km = mm.samplingMode ?? Zm.d.TRILINEAR_SAMPLINGMODE, em = mm.generateDepthBuffer ?? !0, Fm = !!mm.generateStencilBuffer, bm = !!mm.isMulti, Vm = mm.format ?? 5, Dm = !!mm.delayAllocation, um = mm.samples, Pm = mm.creationFlags, tm = !!mm.noColorAttachment, Jm = !!mm.useSRGBBuffer, am = mm.colorAttachment, km = mm.gammaSpace ?? km, Om = mm.existingObjectRenderer, om = !!mm.enableClusteredLights
        }
        if (super(null, Qm, !nm, void 0, Km, void 0, void 0, void 0, void 0, Vm), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new ym.b, this.onAfterUnbindObservable = new ym.b, this.onClearObservable = new ym.b, this.onResizeObservable = new ym.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Xm.n.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Qm = this.Vxm())) return;
        const Sm = this.Vxm().mD();
        this._gammaSpace = km, this._coordinatesMode = Zm.d.PROJECTION_MODE, this.name = mm, this.isRenderTarget = !0, this._initialSizeParameter = xm, this._dontDisposeObjectRenderer = !!Om, this._processSizeParameter(xm), this._objectRenderer = Om ?? new sm(mm, Qm, {
          numPasses: cm ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: gm,
          enableClusteredLights: om
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const mm = this._scene;
          if (!this._disableEngineStages)
            for (const xm of mm._beforeRenderTargetClearStage) xm.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Sm) : this.skipInitialClear || Sm.clear(this.clearColor ?? mm.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || mm.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const xm of mm._beforeRenderTargetDrawStage) xm.action(this, this._currentFaceIndex, this._currentLayer);
          Sm._debugPushGroup && Sm._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Sm._debugPopGroup && Sm._debugPopGroup(), !this._disableEngineStages)
            for (const xm of this._scene._afterRenderTargetDrawStage) xm.action(this, this._currentFaceIndex, this._currentLayer);
          const mm = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const xm of this._scene._afterRenderTargetPostProcessStage) xm.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = mm), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Sm) : Am.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Sm) : this.skipInitialClear || Sm.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Sm.onResizeObservable.add((() => {})), this._generateMipMaps = !!nm, this._doNotChangeAspectRatio = gm, bm || (this._renderTargetOptions = {
          generateMipMaps: nm,
          type: Ym,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: em,
          generateStencilBuffer: Fm,
          samples: um,
          creationFlags: Pm,
          noColorAttachment: tm,
          useSRGBBuffer: Jm,
          colorAttachment: am,
          label: this.name
        }, this.samplingMode === Zm.d.NEAREST_SAMPLINGMODE && (this.wrapU = Zm.d.CLAMP_ADDRESSMODE, this.wrapV = Zm.d.CLAMP_ADDRESSMODE), Dm || (cm ? (this._renderTarget = Qm.mD().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Zm.d.INVCUBIC_MODE, this._textureMatrix = Xm.b.Identity()) : this._renderTarget = Qm.mD().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== um && (this.samples = um)))
      }
      createDepthStencilTexture() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Om = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(mm, xm, Qm, am, Xm, Om)
      }
      _processSizeParameter(mm) {
        if (mm.ratio) {
          this._sizeRatio = mm.ratio;
          const xm = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(xm.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(xm.getRenderHeight(), this._sizeRatio)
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
          const mm = this.Vxm();
          if (!mm) return;
          this._postProcessManager = new km.c(mm), this._postProcesses = new Array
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
        const xm = this._postProcesses.indexOf(mm); - 1 !== xm && (this._postProcesses.splice(xm, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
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
        const xm = this._size.depth;
        return xm || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(mm) {
        const xm = Math.max(1, this.getRenderSize() * mm);
        this.resize(xm)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(mm) {
        const xm = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Qm = this.Vxm();
        Qm && (this._processSizeParameter(mm), this._renderTarget = xm ? Qm.mD().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Qm.mD().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(mm, xm)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Qm(55541))).then((mm => this._dumpTools = mm))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const mm = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), mm
      }
      _render() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = this.Vxm();
        if (!Qm) return;
        void 0 !== this.useCameraPostProcesses && (mm = this.useCameraPostProcesses);
        const am = Qm.mD();
        if (am._debugPushGroup && am._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Xm = 0; Xm < 6; Xm++) this._renderToTarget(Xm, mm, xm), Qm.incrementRenderId(), Qm.resetCachedMaterial();
          else this._renderToTarget(0, mm, xm);
        else
          for (let Xm = 0; Xm < this.getRenderLayers(); Xm++) this._renderToTarget(0, mm, xm, Xm), Qm.incrementRenderId(), Qm.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), am._debugPopGroup && am._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(mm, xm) {
        const Qm = mm * xm,
          Xm = (0, am.k)(Qm + 16384 / (128 + Qm));
        return Math.min((0, am.e)(mm), Xm)
      }
      _bindFrameBuffer() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qm = this.Vxm();
        if (!Qm) return;
        const am = Qm.mD();
        this._renderTarget && am.bindFramebuffer(this._renderTarget, this.isCube ? mm : void 0, void 0, void 0, this.ignoreCameraViewport, 0, xm)
      }
      _unbindFrameBuffer(mm, xm) {
        this._renderTarget && mm.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(xm)
        }))
      }
      _prepareFrame(mm, xm, Qm, am) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(xm, Qm) : am && mm.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(xm, Qm)
      }
      _renderToTarget(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Xm = this.Vxm();
        if (!Xm) return;
        const Om = Xm.mD();
        this._currentFaceIndex = mm, this._currentLayer = am, this._currentUseCameraPostProcess = xm, this._currentDumpForDebug = Qm, this._prepareFrame(Xm, mm, am, xm), this._objectRenderer.render(mm + am, !0), this._unbindFrameBuffer(Om, mm), this._texture && this.isCube && 5 === mm && Om.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(mm, xm, Qm, am)
      }
      setRenderingAutoClearDepthStencil(mm, xm) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(mm, xm)
      }
      clone() {
        const mm = this.getSize(),
          xm = new fm(this.name, mm, this.Vxm(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return xm.hasAlpha = this.hasAlpha, xm.level = this.level, xm.coordinatesMode = this.coordinatesMode, this.renderList && (xm.renderList = this.renderList.slice(0)), xm
      }
      serialize() {
        if (!this.name) return null;
        const mm = super.serialize();
        if (mm.renderTargetSize = this.getRenderSize(), mm.renderList = [], this.renderList)
          for (let xm = 0; xm < this.renderList.length; xm++) mm.renderList.push(this.renderList[xm].id);
        return mm
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.Vxm().mD().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const mm = this.Vxm();
        if (!mm) return;
        let xm = mm.customRenderTargets.indexOf(this);
        xm >= 0 && mm.customRenderTargets.splice(xm, 1);
        for (const Qm of mm.cameras) xm = Qm.customRenderTargets.indexOf(this), xm >= 0 && Qm.customRenderTargets.splice(xm, 1);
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
    fm.REFRESHRATE_RENDER_ONCE = sm.REFRESHRATE_RENDER_ONCE, fm.REFRESHRATE_RENDER_ONEVERYFRAME = sm.REFRESHRATE_RENDER_ONEVERYFRAME, fm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = sm.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(fm.prototype, "noPrePassRenderer") || Object.defineProperty(fm.prototype, "noPrePassRenderer", (0, Gm.f)("RenderTargetTexture", "noPrePassRenderer"));
    var hm = Qm(43742);
    class Um extends um.e {
      _gatherImports(mm, xm) {
        mm ? (this._webGPUReady = !0, xm.push(Promise.all([Qm.e(408).then((() => Qm(66798)))]))) : xm.push(Promise.all([Qm.e(409).then((() => Qm(66803)))])), super._gatherImports(mm, xm)
      }
      constructor(mm) {
        let xm = arguments.length > 2 ? arguments[2] : void 0;
        const Qm = {
          name: mm,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || hm.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Um.FragmentUrl,
          ...xm
        };
        Qm.engine || (Qm.engine = hm.b.LastCreatedEngine), super(Qm)
      }
    }
    Um.FragmentUrl = "pass";
    class Nm extends um.e {
      _gatherImports(mm, xm) {
        mm ? (this._webGPUReady = !0, xm.push(Promise.all([Qm.e(410).then((() => Qm(66805)))]))) : xm.push(Promise.all([Qm.e(411).then((() => Qm(66811)))])), super._gatherImports(mm, xm)
      }
      constructor(mm) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: mm,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || hm.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Nm.FragmentUrl,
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
    Nm.FragmentUrl = "passCube";
    (() => {
      var mm;
      let xm, Qm = Pm,
        am = [];
      mm = class extends Qm {
        get face() {
          return this._effectWrapper.face
        }
        set face(mm) {
          this._effectWrapper.face = mm
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(mm, xm) {
          let Qm = arguments.length > 4 ? arguments[4] : void 0;
          const Xm = {
            size: "number" === typeof xm ? xm : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Qm,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...xm
          };
          super(mm, Um.FragmentUrl, {
            effectWrapper: "number" !== typeof xm && xm.effectWrapper ? void 0 : new Nm(mm, Qm, Xm),
            ...Xm
          }), (0, cm.j)(this, am)
        }
        static _Parse(xm, Qm, am, Xm) {
          return bm.d.Parse((() => new mm(xm.name, xm.options, Qm, xm.renderTargetSamplingMode, xm._engine, xm.reusable)), xm, am, Xm)
        }
      }, (() => {
        const Xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qm[Symbol.metadata] ?? null) : void 0;
        xm = [(0, Fm.D)()], (0, cm.i)(mm, null, xm, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: mm => "face" in mm,
            get: mm => mm.face
          },
          metadata: Xm
        }, null, am), Xm && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Xm
        })
      })()
    })();
    var wm = Qm(43987);
    wm.h, wm.e;
    Qm(55541);
    var Im = Qm(43982);
    const Em = "image/png",
      Bm = [134, 22, 135, 150, 246, 214, 150, 54];

    function pm(mm) {
      const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      let Qm = 0;
      for (let nm = 0; nm < Bm.length; nm++)
        if (xm.getUint8(Qm++) !== Bm[nm]) return Am.c.Error("Not a babylon environment map"), null;
      let am, Xm = "";
      for (; am = xm.getUint8(Qm++);) Xm += String.fromCharCode(am);
      let Om = JSON.parse(Xm);
      return Om = lm(Om), Om.binaryDataPosition = Qm, Om.specular && (Om.specular.lodGenerationScale = Om.specular.lodGenerationScale || .8), Om
    }

    function lm(mm) {
      if (mm.version > 2) throw new Error(`Unsupported babylon environment map version "${mm.version}". Latest supported version is "2".`);
      return 2 === mm.version ? mm : mm = {
        ...mm,
        version: 2,
        imageType: Em
      }
    }

    function Mm(mm, xm) {
      const Qm = (xm = lm(xm)).specular;
      let am = Math.log2(xm.width);
      if (am = Math.round(am) + 1, Qm.mipmaps.length !== 6 * am) throw new Error(`Unsupported specular mipmaps number "${Qm.mipmaps.length}"`);
      const Xm = new Array(am);
      for (let Om = 0; Om < am; Om++) {
        Xm[Om] = new Array(6);
        for (let am = 0; am < 6; am++) {
          const nm = Qm.mipmaps[6 * Om + am];
          Xm[Om][am] = new Uint8Array(mm.buffer, mm.byteOffset + xm.binaryDataPosition + nm.position, nm.length)
        }
      }
      return Xm
    }

    function im(mm, xm) {
      xm = lm(xm);
      const Qm = new Array(6),
        am = xm.irradiance?.irradianceTexture;
      if (am) {
        if (6 !== am.faces.length) throw new Error(`Incorrect irradiance texture faces number "${am.faces.length}"`);
        for (let Xm = 0; Xm < 6; Xm++) {
          const Om = am.faces[Xm];
          Qm[Xm] = new Uint8Array(mm.buffer, mm.byteOffset + xm.binaryDataPosition + Om.position, Om.length)
        }
      }
      return Qm
    }

    function Wm(mm, xm, Qm) {
      const am = (Qm = lm(Qm)).specular;
      if (!am) return Promise.resolve([]);
      mm._lodGenerationScale = am.lodGenerationScale;
      const Om = [],
        nm = Mm(xm, Qm);
      Om.push(qm(mm, nm, Qm.imageType));
      const gm = Qm.irradiance?.irradianceTexture;
      if (gm) {
        const am = im(xm, Qm);
        let nm = null;
        Qm.irradiance?.irradianceTexture?.dominantDirection && (nm = Xm.n.FromArray(Qm.irradiance.irradianceTexture.dominantDirection)), Om.push(zm(mm, am, gm.size, Qm.imageType, nm))
      }
      return Promise.all(Om)
    }
    async function jm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
      return await new Promise(((ym, em) => {
        if (Qm) {
          const Qm = xm.createTexture(null, !0, !0, null, 1, null, (mm => {
            em(mm)
          }), mm);
          am?.onEffectCreatedObservable.addOnce((gm => {
            gm.executeWhenCompiled((() => {
              am.externalTextureSamplerBinding = !0, am.onApply = am => {
                am._bindTexture("textureSampler", Qm), am.setFloat2("scale", 1, xm._features.needsInvertingBitmap && mm instanceof ImageBitmap ? -1 : 1)
              }, xm.scenes.length && (xm.scenes[0].postProcessManager.directRender([am], cm, !0, Om, nm), xm.restoreDefaultFramebuffer(), Qm.dispose(), URL.revokeObjectURL(Xm), ym())
            }))
          }))
        } else {
          if (xm._uploadImageToTexture(Km, mm, Om, nm), gm) {
            const Qm = Ym[nm];
            Qm && xm._uploadImageToTexture(Qm._texture, mm, Om, 0)
          }
          ym()
        }
      }))
    }
    async function qm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Em;
      const am = mm.mD();
      mm.format = 5, mm.type = 0, mm.generateMipMaps = !0, mm._cachedAnisotropicFilteringLevel = null, am.updateTextureSamplingMode(3, mm), await Lm(mm, xm, !0, Qm), mm.isReady = !0
    }
    async function zm(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em,
        Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Om = mm.mD(),
        nm = new gm.c(Om, 5),
        cm = new Ym.d(Om, nm);
      mm._irradianceTexture = cm, cm._dominantDirection = Xm, nm.isCube = !0, nm.format = 5, nm.type = 0, nm.generateMipMaps = !0, nm._cachedAnisotropicFilteringLevel = null, nm.generateMipMaps = !0, nm.width = Qm, nm.height = Qm, Om.updateTextureSamplingMode(3, nm), await Lm(nm, [xm], !1, am), Om.generateMipMapsForCubemap(nm), nm.isReady = !0
    }
    async function Lm(mm, xm, Xm) {
      let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em;
      if (!(0, am.h)(mm.width)) throw new Error("Texture size must be a power of two");
      const cm = (0, Om.f)(mm.width) + 1,
        Km = mm.mD();
      let ym = !1,
        em = !1,
        Fm = null,
        bm = null,
        Vm = null;
      const Dm = Km.getCaps();
      Dm.textureLOD ? Km._features.supportRenderAndCopyToLodForFloatTextures ? Dm.textureHalfFloatRender && Dm.textureHalfFloatLinearFiltering ? (ym = !0, mm.type = 2) : Dm.textureFloatRender && Dm.textureFloatLinearFiltering && (ym = !0, mm.type = 1) : ym = !1 : (ym = !1, em = Xm);
      let um = 0;
      if (ym) Km.isWebGPU ? (um = 1, await Qm.e(393).then((() => Qm(66718)))) : await Qm.e(387).then((() => Qm(66727))), Fm = new Pm("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Km, !1, void 0, mm.type, void 0, null, !1, void 0, um), mm._isRGBD = !1, mm.invertY = !1, bm = Km.createRenderTargetCubeTexture(mm.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: mm.type,
        format: 5
      });
      else if (mm._isRGBD = !0, mm.invertY = !0, em) {
        const xm = 3;
        Vm = {};
        const Qm = mm._lodGenerationScale,
          am = mm._lodGenerationOffset;
        for (let Xm = 0; Xm < xm; Xm++) {
          const Om = (cm - 1) * Qm + am,
            nm = am + (Om - am) * (1 - Xm / (xm - 1)),
            ym = Math.round(Math.min(Math.max(nm, 0), Om)),
            em = new gm.c(Km, 2);
          em.isCube = !0, em.invertY = !0, em.generateMipMaps = !1, Km.updateTextureSamplingMode(2, em);
          const Fm = new Ym.d(null);
          switch (Fm._isCube = !0, Fm._texture = em, Vm[ym] = Fm, Xm) {
            case 0:
              mm._lodTextureLow = Fm;
              break;
            case 1:
              mm._lodTextureMid = Fm;
              break;
            case 2:
              mm._lodTextureHigh = Fm
          }
        }
      }
      const tm = [];
      for (let Qm = 0; Qm < xm.length; Qm++)
        for (let am = 0; am < 6; am++) {
          const Xm = xm[Qm][am],
            Om = (0, Im.k)(Xm),
            gm = new Blob([Om], {
              type: nm
            }),
            Ym = URL.createObjectURL(gm);
          let cm;
          if (Km._features.forceBitmapOverHTMLImageElement) cm = Km.createImageBitmap(gm, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async xm => await jm(xm, Km, ym, Fm, Ym, am, Qm, em, Vm, bm, mm)));
          else {
            const xm = new Image;
            xm.src = Ym, cm = new Promise(((Xm, Om) => {
              xm.onload = () => {
                jm(xm, Km, ym, Fm, Ym, am, Qm, em, Vm, bm, mm).then((() => Xm())).catch((mm => {
                  Om(mm)
                }))
              }, xm.onerror = mm => {
                Om(mm)
              }
            }))
          }
          tm.push(cm)
        }
      if (await Promise.all(tm), xm.length < cm) {
        let Qm;
        const am = Math.pow(2, cm - 1 - xm.length),
          Xm = am * am * 4;
        switch (mm.type) {
          case 0:
            Qm = new Uint8Array(Xm);
            break;
          case 2:
            Qm = new Uint16Array(Xm);
            break;
          case 1:
            Qm = new Float32Array(Xm)
        }
        for (let Om = xm.length; Om < cm; Om++)
          for (let xm = 0; xm < 6; xm++) Km._uploadArrayBufferViewToTexture(bm?.texture || mm, Qm, xm, Om)
      }
      if (bm) {
        const xm = mm._irradianceTexture;
        mm._irradianceTexture = null, Km._releaseTexture(mm), bm._swapAndDie(mm), mm._irradianceTexture = xm
      }
      Fm && Fm.dispose(), em && (mm._lodTextureHigh && mm._lodTextureHigh._texture && (mm._lodTextureHigh._texture.isReady = !0), mm._lodTextureMid && mm._lodTextureMid._texture && (mm._lodTextureMid._texture.isReady = !0), mm._lodTextureLow && mm._lodTextureLow._texture && (mm._lodTextureLow._texture.isReady = !0))
    }

    function Cm(mm, xm) {
      const Qm = (xm = lm(xm)).irradiance;
      if (!Qm) return;
      const am = new nm.h;
      Xm.n.FromArrayToRef(Qm.x, 0, am.x), Xm.n.FromArrayToRef(Qm.y, 0, am.y), Xm.n.FromArrayToRef(Qm.z, 0, am.z), Xm.n.FromArrayToRef(Qm.xx, 0, am.xx), Xm.n.FromArrayToRef(Qm.yy, 0, am.yy), Xm.n.FromArrayToRef(Qm.zz, 0, am.zz), Xm.n.FromArrayToRef(Qm.yz, 0, am.yz), Xm.n.FromArrayToRef(Qm.zx, 0, am.zx), Xm.n.FromArrayToRef(Qm.xy, 0, am.xy), mm._sphericalPolynomial = am
    }
    var Rm = Qm(55502);
    let Hm = !1;
    class mx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, xm, Qm, am, Xm) {
        if (Array.isArray(mm)) return;
        const Om = pm(mm);
        if (Om) {
          xm.width = Om.width, xm.height = Om.width;
          try {
            Hm || (Hm = !0, Ym.d.prototype._sphericalPolynomialTargetSize = 0, Ym.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(Ym.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Rm.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((mm => {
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
            })), Cm(xm, Om), Wm(xm, mm, Om).then((() => {
              xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
            }), (mm => {
              Xm?.("Can not upload environment levels", mm)
            }))
          } catch (nm) {
            Xm?.("Can not upload environment file", nm)
          }
        } else Xm && Xm("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55535: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      e: () => Km
    });
    var am = Qm(44033),
      Xm = Qm(44124),
      Om = Qm(43736),
      nm = Qm(43753),
      gm = Qm(44168);
    const Ym = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class cm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym;
        this._fullscreenViewport = new Xm.b(0, 0, 1, 1);
        const Qm = xm.positions ?? Ym.positions,
          Om = xm.indices ?? Ym.indices;
        this.engine = mm, this._vertexBuffers = {
          [am.j.PositionKind]: new am.j(mm, Qm, am.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = mm.createIndexBuffer(Om), this._indexBufferLength = Om.length, this._onContextRestoredObserver = mm.onContextRestoredObservable.add((() => {
          this._indexBuffer = mm.createIndexBuffer(Om);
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = xm, this.engine.stencilState.stencilTest = Qm, this.engine.enableEffect(mm.drawWrapper), this.bindBuffers(mm.effect), mm.onApplyObservable.notifyObservers({})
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!mm.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Qm = null === xm ? null : this._isRenderTargetTexture(xm) ? xm.renderTarget : xm;
        Qm && this.engine.bindFramebuffer(Qm), this.applyEffectWrapper(mm), this.draw(), Qm && this.engine.unBindFramebuffer(Qm), this.restoreStates()
      }
      dispose() {
        const mm = this._vertexBuffers[am.j.PositionKind];
        mm && (mm.dispose(), delete this._vertexBuffers[am.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Km {
      static RegisterShaderCodeProcessing(mm, xm) {
        xm ? Km._CustomShaderCodeProcessing[mm ?? ""] = xm : delete Km._CustomShaderCodeProcessing[mm ?? ""]
      }
      static _GetShaderCodeProcessing(mm) {
        return Km._CustomShaderCodeProcessing[mm] ?? Km._CustomShaderCodeProcessing[""]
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
        this.alphaMode = 0, this.onEffectCreatedObservable = new Om.b(void 0, !0), this.onApplyObservable = new Om.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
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
        }))), this._drawWrapper = new gm.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const xm = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, xm, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          am = arguments.length > 2 ? arguments[2] : void 0,
          Xm = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Xm && this._importPromises.push(...Xm);
        const Om = this.options.engine.isWebGPU && !Km.ForceGLSL;
        this._gatherImports(Om, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(Om && this._webGPUReady ? Qm.e(400).then((() => Qm(66732))) : Qm.e(401).then((() => Qm(66734)))), void 0 !== am && am(Om, this._importPromises), Om && this._webGPUReady && (this.options.shaderLanguage = 1), mm || this.updateEffect(xm)
      }
      updateEffect() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          am = arguments.length > 3 ? arguments[3] : void 0,
          Xm = arguments.length > 4 ? arguments[4] : void 0,
          Om = arguments.length > 5 ? arguments[5] : void 0,
          gm = arguments.length > 6 ? arguments[6] : void 0,
          Ym = arguments.length > 7 ? arguments[7] : void 0;
        const cm = Km._GetShaderCodeProcessing(this.name);
        if (cm?.defineCustomBindings) {
          const am = xm?.slice() ?? [];
          am.push(...this.options.uniforms);
          const Xm = Qm?.slice() ?? [];
          Xm.push(...this.options.samplers), mm = cm.defineCustomBindings(this.name, mm, am, Xm), xm = am, Qm = Xm
        }
        this.options.defines = mm || "";
        const ym = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let em;
        em = this.options.extraInitializationsAsync ? async () => {
          await (ym?.()), await this.options.extraInitializationsAsync()
        }: ym, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: gm ?? this._shaderPath.vertex,
          fragment: Ym ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: xm || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Qm || this.options.samplers,
          defines: null !== mm ? mm : "",
          fallbacks: null,
          onCompiled: Xm ?? this.options.onCompiled,
          onError: Om ?? null,
          indexParameters: am || this.options.indexParameters,
          processCodeAfterIncludes: cm?.processCodeAfterIncludes ? (mm, xm) => cm.processCodeAfterIncludes(this.name, mm, xm) : null,
          processFinalCode: cm?.processFinalCode ? (mm, xm) => cm.processFinalCode(this.name, mm, xm) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: em
        }, this.options.engine) : this._drawWrapper.effect = new nm.b(this._shaderPath, this.options.attributeNames, xm || this.options.uniforms, Qm || this.options.samplerNames, this.options.engine, mm, void 0, Xm || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, em), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !mm && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Km._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.mD().onContextRestoredObservable.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Km.ForceGLSL = !1, Km._CustomShaderCodeProcessing = {}
  },
  55502: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(43874),
      Xm = Qm(43891),
      Om = Qm(43868),
      nm = Qm(43881),
      gm = Qm(43950);
    class Ym {
      constructor(mm, xm, Qm, am) {
        this.name = mm, this.worldAxisForNormal = xm, this.worldAxisForFileX = Qm, this.worldAxisForFileY = am
      }
    }
    class cm {
      static _NearestPow2Floor(mm) {
        return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(mm) {
        if (!mm.isCube) return null;
        mm.Vxm()?.mD().flushFramebuffer();
        const xm = mm.getSize().width,
          Qm = mm._sphericalPolynomialTargetSize,
          am = Qm > 0 ? this._NearestPow2Floor(Qm) : 0,
          Xm = !mm.noMipmap && !0 === mm._texture?.generateMipMaps,
          Om = am > 0 && am < xm && Xm,
          nm = Om ? Math.max(0, Math.round(Math.log2(xm / am))) : 0,
          gm = Om ? Math.max(1, Math.floor(xm / Math.pow(2, nm))) : xm,
          Ym = mm.readPixels(0, nm, void 0, !1),
          cm = mm.readPixels(1, nm, void 0, !1);
        let Km, ym;
        mm.isRenderTarget ? (Km = mm.readPixels(3, nm, void 0, !1), ym = mm.readPixels(2, nm, void 0, !1)) : (Km = mm.readPixels(2, nm, void 0, !1), ym = mm.readPixels(3, nm, void 0, !1));
        const em = mm.readPixels(4, nm, void 0, !1),
          Fm = mm.readPixels(5, nm, void 0, !1),
          bm = mm.gammaSpace,
          Vm = am > 0 && am < xm && !Om;
        return new Promise((mm => {
          Promise.all([cm, Ym, Km, ym, em, Fm]).then((Qm => {
            let [Xm, Om, nm, Ym, cm, Km] = Qm, ym = gm;
            if (Vm) {
              const mm = 4;
              Xm = this._DownsampleFace(Xm, xm, am, mm), Om = this._DownsampleFace(Om, xm, am, mm), nm = this._DownsampleFace(nm, xm, am, mm), Ym = this._DownsampleFace(Ym, xm, am, mm), cm = this._DownsampleFace(cm, xm, am, mm), Km = this._DownsampleFace(Km, xm, am, mm), ym = am
            }
            const em = {
              size: ym,
              right: Om,
              left: Xm,
              up: nm,
              down: Ym,
              front: cm,
              back: Km,
              format: 5,
              type: Xm instanceof Float32Array ? 1 : 0,
              gammaSpace: bm
            };
            mm(this.ConvertCubeMapToSphericalPolynomial(em))
          }))
        }))
      }
      static _AreaElement(mm, xm) {
        return Math.atan2(mm * xm, Math.sqrt(mm * mm + xm * xm + 1))
      }
      static _DownsampleFace(mm, xm, Qm, am) {
        const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
          Om = Qm * Qm * am,
          nm = new Float32Array(Om),
          gm = xm / Qm,
          Ym = 1 / (gm * gm);
        for (let Km = 0; Km < Qm; Km++) {
          const mm = Math.floor(Km * gm),
            Om = Math.floor((Km + 1) * gm);
          for (let cm = 0; cm < Qm; cm++) {
            const ym = Math.floor(cm * gm),
              em = Math.floor((cm + 1) * gm),
              Fm = (Km * Qm + cm) * am;
            for (let Qm = 0; Qm < am; Qm++) {
              let gm = 0;
              for (let nm = mm; nm < Om; nm++)
                for (let mm = ym; mm < em; mm++) gm += Xm[(nm * xm + mm) * am + Qm];
              nm[Fm + Qm] = gm * Ym
            }
          }
        }
        if (mm instanceof Float32Array) return nm;
        const cm = new(0, mm.constructor)(Om);
        for (let Km = 0; Km < Om; Km++) cm[Km] = nm[Km] + .5 | 0;
        return cm
      }
      static ConvertCubeMapToSphericalPolynomial(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qm = xm > 0 ? this._NearestPow2Floor(xm) : 0;
        if (Qm > 0 && mm.size > Qm) {
          const xm = 5 === mm.format ? 4 : 3,
            am = ["right", "left", "up", "down", "front", "back"],
            Xm = {};
          for (const Om of am) Xm[Om] = this._DownsampleFace(mm[Om], mm.size, Qm, xm);
          mm = {
            ...mm,
            ...Xm,
            size: Qm
          }
        }
        const am = new Om.e;
        let Ym = 0;
        const cm = 2 / mm.size,
          Km = cm,
          ym = .5 * cm,
          em = ym - 1;
        for (let Om = 0; Om < 6; Om++) {
          const xm = this._FileFaces[Om],
            Qm = mm[xm.name];
          let Fm = em;
          const bm = 5 === mm.format ? 4 : 3;
          for (let Om = 0; Om < mm.size; Om++) {
            let Vm = em;
            for (let Km = 0; Km < mm.size; Km++) {
              const em = xm.worldAxisForFileX.scale(Vm).add(xm.worldAxisForFileY.scale(Fm)).add(xm.worldAxisForNormal);
              em.normalize();
              const Dm = this._AreaElement(Vm - ym, Fm - ym) - this._AreaElement(Vm - ym, Fm + ym) - this._AreaElement(Vm + ym, Fm - ym) + this._AreaElement(Vm + ym, Fm + ym);
              let um = Qm[Om * mm.size * bm + Km * bm + 0],
                Pm = Qm[Om * mm.size * bm + Km * bm + 1],
                tm = Qm[Om * mm.size * bm + Km * bm + 2];
              isNaN(um) && (um = 0), isNaN(Pm) && (Pm = 0), isNaN(tm) && (tm = 0), 0 === mm.type && (um /= 255, Pm /= 255, tm /= 255), mm.gammaSpace && (um = Math.pow((0, Xm.c)(um), nm.h), Pm = Math.pow((0, Xm.c)(Pm), nm.h), tm = Math.pow((0, Xm.c)(tm), nm.h));
              const Jm = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const mm = Math.max(um, Pm, tm);
                if (mm > Jm) {
                  const xm = Jm / mm;
                  um *= xm, Pm *= xm, tm *= xm
                }
              } else um = (0, Xm.c)(um, 0, Jm), Pm = (0, Xm.c)(Pm, 0, Jm), tm = (0, Xm.c)(tm, 0, Jm);
              const Am = new gm.e(um, Pm, tm);
              am.addLight(em, Am, Dm), Ym += Dm, Vm += cm
            }
            Fm += Km
          }
        }
        const Fm = 6 * (4 * Math.PI) / 6 / Ym;
        return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
      }
    }
    cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), new am.n(1, 0, 0), new am.n(0, 0, -1)), new Ym("front", new am.n(0, 0, 1), new am.n(1, 0, 0), new am.n(0, -1, 0)), new Ym("back", new am.n(0, 0, -1), new am.n(-1, 0, 0), new am.n(0, -1, 0))], cm.MAX_HDRI_VALUE = 4096, cm.PRESERVE_CLAMPED_COLORS = !1
  },
  55541: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      Dispose: () => Pm,
      DumpData: () => um,
      DumpDataAsync: () => Dm,
      DumpFramebuffer: () => Vm,
      DumpTools: () => tm,
      EncodeImageAsync: () => bm,
      RegisterDumpTools: () => Am
    });
    var am = Qm(43914),
      Xm = Qm(55535),
      Om = Qm(44001),
      nm = Qm(43891),
      gm = Qm(43742),
      Ym = Qm(43756),
      cm = Qm(43977),
      Km = Qm(43921);
    let ym = null;
    async function em() {
      return ym || (ym = async function() {
        const mm = gm.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        mm instanceof OffscreenCanvas && Ym.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: xm
        } = await Promise.resolve().then((() => Qm(43745)));
        if (!xm.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const am = new xm(mm, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        gm.b.Instances.pop(), gm.b.OnEnginesDisposedObservable.add((mm => {
          am && mm !== am && !am.Pxm && 0 === gm.b.Instances.length && Pm()
        })), am.getCaps().parallelShaderCompile = void 0;
        const Om = new Xm.c(am),
          {
            passPixelShader: nm
          } = await Qm.e(409).then((() => Qm(66803))),
          cm = new Xm.e({
            engine: am,
            name: nm.name,
            fragmentShader: nm.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: mm,
          dumpEngine: {
            engine: am,
            renderer: Om,
            wrapper: cm
          }
        }
      }()), await ym
    }
    let Fm = (() => {
      var mm;
      let xm, Qm = [];
      return mm = class {
        static async EncodeImageAsync(mm, xm, Qm, am, Xm, nm) {
          const gm = await em(),
            Ym = gm.dumpEngine;
          Ym.engine.setSize(xm, Qm, !0);
          const cm = Ym.engine.createRawTexture(mm, xm, Qm, 5, !1, !Xm, 1);
          return Ym.renderer.setViewport(), Ym.renderer.applyEffectWrapper(Ym.wrapper), Ym.wrapper.effect._bindTexture("textureSampler", cm), Ym.renderer.draw(), cm.dispose(), await new Promise(((mm, xm) => {
            Om.f.ToBlob(gm.canvas, (Qm => {
              Qm ? mm(Qm) : xm(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), am, nm)
          }))
        }
      }, (() => {
        const Xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        xm = [Km.f], (0, am.i)(mm, null, xm, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: mm => "EncodeImageAsync" in mm,
            get: mm => mm.EncodeImageAsync
          },
          metadata: Xm
        }, null, Qm), Xm && Object.defineProperty(mm, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Xm
        }), (0, am.j)(mm, Qm)
      })(), mm
    })();
    const bm = Fm.EncodeImageAsync;
    async function Vm(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Om = arguments.length > 5 ? arguments[5] : void 0,
        nm = arguments.length > 6 ? arguments[6] : void 0;
      const gm = await Qm.readPixels(0, 0, mm, xm);
      um(mm, xm, new Uint8Array(gm.buffer), am, Xm, Om, !0, void 0, nm)
    }
    async function Dm(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Xm = arguments.length > 4 ? arguments[4] : void 0,
        gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Km = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ym = arguments.length > 7 ? arguments[7] : void 0;
      if (Qm instanceof Float32Array) {
        const mm = new Uint8Array(Qm.length);
        let xm = Qm.length;
        for (; xm--;) {
          const am = Qm[xm];
          mm[xm] = Math.round(255 * (0, nm.c)(am))
        }
        Qm = mm
      }
      const em = await Fm.EncodeImageAsync(Qm, mm, xm, am, gm, ym);
      void 0 !== Xm && Om.f.DownloadBlob(em, Xm), em.type !== am && Ym.c.Warn(`DumpData: The requested mimeType '${am}' is not supported. The result has mimeType '${em.type}' instead.`);
      const bm = await em.arrayBuffer();
      return Km ? bm : `data:${am};base64,${(0,cm.g)(bm)}`
    }

    function um(mm, xm, Qm, am) {
      let Xm = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Xm || am || (Xm = ""), Dm(mm, xm, Qm, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Xm, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((mm => {
        am && am(mm)
      }))
    }

    function Pm() {
      ym && (ym?.then((mm => {
        mm.canvas instanceof HTMLCanvasElement && mm.canvas.remove(), mm.dumpEngine && (mm.dumpEngine.engine.dispose(), mm.dumpEngine.renderer.dispose(), mm.dumpEngine.wrapper.dispose())
      })), ym = null)
    }
    const tm = {
      DumpData: um,
      DumpDataAsync: Dm,
      DumpFramebuffer: Vm,
      Dispose: Pm
    };
    let Jm = !1;

    function Am() {
      if (Jm) return;
      Jm = !0;
      Om.f.DumpData = um, Om.f.DumpDataAsync = Dm, Om.f.DumpFramebuffer = Vm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);