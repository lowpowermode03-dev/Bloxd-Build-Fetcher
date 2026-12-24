export const id = 144;
export const ids = [144];
export const modules = {
  54686: (ii, ui, Ui) => {
    Ui.d(ui, {
      startHarnessShaderPack: () => Si
    });
    var ei = Ui(8217),
      Ri = Ui(8383),
      Wi = Ui(6185),
      mi = Ui(10607),
      li = Ui(8378),
      Gi = Ui(42198),
      Ii = Ui(10630),
      vi = Ui(10641);
    async function Si(ii, ui) {
      const {
        stored: Ui,
        info: Si
      } = await async function(ii, ui) {
        const Ui = await async function(ii) {
          const ui = await fetch(ii);
          if (!ui.ok) throw new Error(`Couldn't fetch the shader pack at ${ii}: HTTP ${ui.status}`);
          const Ui = await ui.json();
          if (!(0, ei.o)(Ui)) throw new Error(`The shader pack at ${ii} isn't a shader pack listing source`);
          return Ui
        }(ii);
        if (!(0, li.i)(Ui.apiVersion)) throw new Error(`The pack is for shader pack API version ${Ui.apiVersion}; this build runs version ${li.c}`);
        const Gi = {
            manifest: {
              apiVersion: Ui.apiVersion,
              name: Ui.name,
              author: Ui.author,
              description: null,
              keepCircleShadows: !0 === Ui.keepCircleShadows
            },
            files: Ui.files,
            validation: null
          },
          Si = {
            url: ii,
            name: Ui.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Pi = (0, Ri.w)(Ui.files);
        if ("string" === typeof Pi) return Si.errors = [{
          file: null,
          line: 0,
          message: Pi
        }], {
          stored: Gi,
          info: Si
        };
        const Di = await (0, mi.loadPageShaderPackCompiler)();
        if (!Di) throw new Error("The shader pack compiler couldn't load");
        const Zi = await (0, vi.i)(Di, Pi);
        if (!Zi) throw new Error("No WebGPU device could validate the shader pack");
        if (Si.errors = [...Zi.errors], Zi.ok) {
          const ii = Di.JF(Pi, (0, Ii.shaderPackTextures)());
          Si.features = (0, Ri.s)(ii), Si.runsInMode = (0, Wi.u)(ii.variants, ui), Si.programsInMode = Wi.e.filter((Ui => (0, Wi.u)(ii.variants.filter((ii => ii.key.program === Ui)), ui)))
        }
        return {
          stored: {
            ...Gi,
            validation: Zi
          },
          info: Si
        }
      }(ii, ui), [Pi] = Si.errors;
      if (Pi) {
        const ii = null === Pi.file ? "" : `${Pi.file}:${Pi.line}: `,
          ui = Si.errors.length > 1 ? ` (${Si.errors.length-1} more)` : "";
        return {
          info: Si,
          problem: `The shader pack doesn't compile: ${ii}${Pi.message}${ui}`
        }
      }
      return Si.runsInMode ? ((0, Gi.setHarnessUrlShaderPack)(Ui, ui), {
        info: Si,
        problem: null
      }) : {
        info: Si,
        problem: `The shader pack runs nothing in ${ui} mode`
      }
    }
  },
  10641: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      g: () => Di,
      i: () => Si
    });
    var ei = Ui(6174),
      Ri = Ui(10646),
      Wi = Ui(10652),
      mi = Ui(10630),
      li = Ui(792);
    const Gi = 100,
      Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
        ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
      return ei ? {
        forWarnings: ei,
        errors: Ui,
        warnings: []
      } : {
        forWarnings: ei,
        errors: ii.errors,
        warnings: Ui
      }
    }

    function Si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
      return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
    }
    async function Pi(ii, ui, Ui, Ri) {
      if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
      const Wi = await
      function(ii) {
        return (0, li.d)(ii, "validate the shader pack")
      }(Ri);
      if (!Wi) return null;
      if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
      const mi = await async function(ii) {
        try {
          return await ii.requestDevice()
        } catch (ui) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
        }
      }(Wi);
      if (!mi) return null;
      let Gi = !1;
      mi.lost.then((() => {
        Gi = !0
      }));
      try {
        const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
          ui.pushErrorScope("validation");
          const ei = ui.createShaderModule({
              code: Ui.code
            }),
            Ri = ui.popErrorScope(),
            {
              messages: Wi
            } = await ei.getCompilationInfo(),
            mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
            li = await Ri;
          li && 0 === mi.length && mi.push({
            file: null,
            line: 0,
            message: li.message,
            variants: [Ui.key]
          });
          return mi
        }(ii, mi, ui))));
        return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
      } catch (Ii) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ii), null
      } finally {
        mi.destroy()
      }
    }
    async function Di(ii, ui) {
      var Ui, ei;
      let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
      if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
      const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
      if (!Ii) return ii;
      const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
        Si = {
          ...ii,
          validation: vi ? Ii : {
            ...Ii,
            fromRecheck: !0
          }
        };
      return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
    }

    function Zi(ii, ui, Ui) {
      return {
        headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
        ok: 0 === ui.length,
        errors: ui.slice(0, Gi),
        moreErrors: Math.max(0, ui.length - Gi),
        offInStrict: Ui.offInStrict,
        warnings: Ui.warnings
      }
    }
  },
  8217: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Ri,
      G: () => ti,
      K: () => Wi,
      L: () => li,
      N: () => mi,
      Q: () => ei,
      S: () => Pi,
      U: () => vi,
      Y: () => Oi,
      Z: () => Si,
      _: () => Ii,
      c: () => Xi,
      g: () => zi,
      k: () => Qi,
      o: () => Di,
      p: () => si,
      s: () => Zi,
      v: () => Ti,
      z: () => Gi
    });
    const ei = ["forest", "desert", "water", "night", "cave"];
    const Ri = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Wi = ["popular", "updated", "newest"],
      mi = 3,
      li = 32,
      Gi = 300;

    function Ii(ii, ui) {
      return ii.slice(0, ui).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vi = 64,
      Si = 512,
      Pi = 18e5;

    function Di(ii) {
      const ui = ii,
        Ui = null === ui || void 0 === ui ? void 0 : ui.files;
      return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof Ui && null !== Ui && Object.values(Ui).every((ii => "string" === typeof ii))
    }

    function Zi(ii, ui) {
      return {
        apiVersion: ui.apiVersion,
        name: ii.name,
        author: ii.ownerName,
        description: ii.description || null,
        keepCircleShadows: !0 === ui.keepCircleShadows
      }
    }
    const Xi = "Bloxdhub",
      Qi = "https://bloxdhub.com/shaders";

    function zi(ii) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
    }
    const Yi = "Screenshot generation failed.",
      di = "Its screenshots couldn't be generated:";

    function si(ii) {
      var ui;
      return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
    }

    function Oi(ii, ui) {
      return `shaderPacks/${ii}/${ui}.json`
    }

    function ti(ii, ui, Ui, ei) {
      return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
    }

    function Ti(ii, ui, Ui, ei) {
      return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);