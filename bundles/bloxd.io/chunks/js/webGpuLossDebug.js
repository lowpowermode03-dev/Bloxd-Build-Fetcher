export const id = 95;
export const ids = [95];
export const modules = {
    42107: (ii, ui, Ui) => {
      Ui.r(ui), Ui.d(ui, {
        noteWasmJoin: () => yi,
        noteWasmPick: () => Ni,
        noteWebGpuLoss: () => Ki,
        startWebGpuLossDebug: () => fi
      });
      var ei = Ui(476),
        Ri = Ui(22),
        Wi = Ui(6140),
        mi = Ui(121),
        li = Ui(135),
        Gi = Ui(41764),
        Ii = Ui(45),
        vi = Ui(792),
        Si = Ui(812),
        Pi = Ui(810),
        Di = Ui(1004),
        Zi = Ui(1017),
        Xi = Ui(1037),
        Qi = Ui(1653),
        zi = Ui(171),
        Yi = Ui(1026);
      const di = 40,
        si = 160;

      function Oi(ii, ui) {
        return `"${(ii.length>ui?`${ii.slice(0,ui)}...`:ii).replace(/[^ -~]|["\\]/g,"?")}"`
      }

      function ti(ii) {
        return ii ? "yes" : "no"
      }

      function Ti(ii) {
        var ui, Ui;
        const ei = ii.storedRenderer;
        return [`loss holds ${ti(ii.lossHolds)}`, `stops packs ${ti(ii.lossStopsPack)}`, `any loss ${ti(ii.anyLoss)}`, `old intel ${ti(ii.oldIntelDriver)}`, `few wasm memories ${ti(ii.fewWasmMemories)}`, `default off for packs ${ti(ii.defaultOffForPacks)}`, `default off reason ${null!==(ui=ii.defaultOffReason)&&void 0!==ui?ui:"none"}`, `setting ${ii.setting?"on":"off"} (stored ${null===ii.settingStored?"unset":ii.settingStored?"on":"off"})`, `renderer url ${null===ii.urlRenderer?"none":Oi(ii.urlRenderer,12)}, stored ${null===ei||void 0===ei?"none":Oi(String(ei),12)}`, `old intel arm ${ii.oldIntelArm.arm} (seen ${ti(ii.oldIntelArm.seen)}, check ${null!==(Ui=ii.oldIntelArm.check)&&void 0!==Ui?Ui:"none"})`].join(", ")
      }

      function qi(ii) {
        var ui, Ui, ei;
        return `pick (wasm): backend ${null!==(ui=ii.backend)&&void 0!==ui?ui:"none"}, webgpu fallback ${null!==(Ui=ii.reason)&&void 0!==Ui?Ui:"none"}, from ${null!==(ei=ii.source)&&void 0!==ei?ei:"none"}, storage pull breaks ${ti(ii.storagePullBreaks)}; packs run ${ti("webgpu"===ii.backend&&"compatibility_mode"!==ii.reason)}, else ${ii.noWebGpu}`
      }

      function gi(ii, ui, Ui) {
        return `pack ${null===ii?"(name not read)":Oi(ii,di)} ${ui}${null===Ui?"":`, ${Ui} variants`}`
      }
      const ri = "shaderPack:failedWebGpuOff",
        ki = new class {
          constructor() {
            this.joins = 0, this.losses = 0, this.noPackSaid = !1
          }
          join() {
            return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
          }
          noPack() {
            const ii = !this.noPackSaid;
            return this.noPackSaid = !0, ii
          }
          loss() {
            return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
          }
        };
      let ji = null,
        ni = 0;

      function Vi(ii) {
        (0, Qi.m)("webgpuloss", ii)
      }

      function Hi() {
        return {
          lossHolds: (0, Zi.z)(),
          lossStopsPack: (0, Zi.H)(),
          anyLoss: (0, Zi.k)(),
          oldIntelDriver: !0 === Ii.i.getItem(vi.M),
          oldIntelArm: {
            seen: (0, Pi.s)(),
            arm: Si.c.old_intel_webgpu_v1,
            check: (0, Pi.n)()
          },
          fewWasmMemories: (0, Di.d)(),
          defaultOffForPacks: Ri.c.isWebGpuDefaultOff(),
          defaultOffReason: Ri.c.webGpuDefaultOffReason(),
          settingStored: Ii.i.getItem(ei._c),
          setting: Ri.c.get("clientEscMenuOptions").useWebGpu,
          urlRenderer: li.currentUrl.getSearchParam(Gi.d),
          storedRenderer: Ii.i.getItem(Gi.h)
        }
      }

      function Ei(ii) {
        return function(ii, ui, Ui) {
          let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          if (null === ii || void 0 === ii) return "none";
          if ("object" !== typeof ii) return `unreadable (${typeof ii})`;
          const Ri = ii,
            Wi = "number" === typeof Ri.at ? Ri.at : null,
            mi = ["browser " + (ui ? "this one" : "another"), null === Wi ? "no time" : `set ${((Ui-Wi)/zi.g).toFixed(1)} h ago`, `losses ${"number"===typeof Ri.losses?Ri.losses:"unset (1)"}${null!==Wi&&Ui-Wi<zi.f?", the last within a day":""}`, `first page ${"hidden"===Ri.firstPage||"visible"===Ri.firstPage?Ri.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Ri.holdStep?Ri.holdStep:"unset (1)"}${ei?" (not read on iOS: a kept loss holds its whole life)":""}`];
          if (void 0 !== Ri.reason || void 0 !== Ri.message) {
            const ii = "string" === typeof Ri.reason ? Oi(Ri.reason, Yi.b) : "no reason";
            mi.push(`cause ${ii} ${!0===Ri.causeSent?"reported":"unreported"}`)
          }
          return mi.join(", ")
        }(ii, function(ii) {
          try {
            return "object" === typeof ii && null !== ii && ii.browser === (0, Zi.g)()
          } catch {
            return !1
          }
        }(ii), Date.now(), "ios" === (0, mi.getOperatingSystem)())
      }

      function fi() {
        const {
          atLoad: ii,
          now: ui,
          unreported: Ui
        } = (0, Zi.t)(), ei = JSON.stringify(ii) === JSON.stringify(ui) ? "OS" : `now ${Ei(ui)}`;
        Vi(`load (wasm, os ${(0,mi.getOperatingSystem)()}): stored loss ${Ei(ii)}; ${ei}; cause kept apart ${function(ii,ui){if(null===ii||void 0===ii)return"none";const{reason:Ui,at:ei}="object"===typeof ii?ii:{},Ri="number"===typeof ei?`
          set $ {
            ((ui - ei) / zi.g).toFixed(1)
          }
          h ago`:"no time";return`
          $ {
            "string" === typeof Ui ? Oi(Ui, Yi.b) : "no reason"
          }, $ {
            Ri
          }
          `}((0,Xi.h)(),Date.now())}; unreported ${function(ii,ui){if(null===ii||void 0===ii||"object"!==typeof ii)return"none";const Ui=ii;return ui.map((ii=>`${ii} ${"number"===typeof Ui[ii]?Ui[ii]:0}`)).join(", ")}(Ui,Zi.f)}; webgpu_loss_page ${Zi.D}`), Vi(`load: ${Ti(Hi())}; pack expected ${(0,Wi.e)(mi.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
      }

      function Ni(ii) {
        ji = ii, Vi(qi(ii))
      }
      async function yi(ii, ui, ei) {
        const Ri = ++ni,
          Wi = await async function(ii) {
            var ui, ei, Ri, Wi, mi;
            const [{
              shaderPackPage: li,
              harnessShaderPackMode: Gi
            }, {
              getShaderPackPolicy: Ii
            }, {
              packRunsIn: vi,
              pagePackRunsIn: Si
            }] = await Promise.all([Ui.e(166).then((() => Ui(42198))), Ui.e(325).then((() => Ui(54346))), Ui.e(207).then((() => Ui(54656)))]), Pi = await li.load();
            if ("none" === Pi.status) return null;
            const Di = null !== (ui = Gi()) && void 0 !== ui ? ui : Ii(ii),
              Zi = "active" === Pi.status ? Si(Pi.pack, Di) : vi(Pi.variants, Di);
            return {
              text: `${"active"===Pi.status?gi(Pi.pack.name,void 0===Pi.pack.builtIn?"active":`active (built in: ${Pi.pack.builtIn})`,null!==(ei=null===(Ri=Pi.pack.variants)||void 0===Ri?void 0:Ri.length)&&void 0!==ei?ei:null):gi(null,`blocked (${Pi.messageKey})`,null!==(Wi=null===(mi=Pi.variants)||void 0===mi?void 0:mi.length)&&void 0!==Wi?Wi:null)}; game policy ${Di}, runs in it ${Zi?"yes":"no"}`,
              runs: Zi
            }
          }(ii);
        if (null === Wi) return void(ki.noPack() && Vi(`join ${Ri}: no shader pack on this page (further joins without one not logged)`));
        const li = ki.join();
        if ("none" === li) return;
        if ("cap" === li) return void Vi(`join ${Ri}: further joins not logged`);
        const Gi = function(ii, ui) {
            return null !== ii ? `failed: ${ii}` : null === ui ? "joined" : `joined without the pack: ${ui}`
          }(ui, ei),
          Ii = (null !== ui && void 0 !== ui ? ui : ei) === ri ? `; cause: ${function(ii,ui,Ui,ei){var Ri,Wi,mi,li;return null===ii?"pick not seen":"off_after_loss"===ii.reason?`off after a loss, ${"pack"===ii.source?function(ii,ui){return ii?`stopping packs: iOS, ${null!==ui&&void 0!==ui?ui:1} losses in a row within a day`:"stopping packs"}(Ui,ei):`from ${null!==(li=ii.source)&&void 0!==li?li:"none"}`
      }
      `:"not_requested"===ii.reason?`
      not requested, from $ {
        null !== (mi = ii.source) && void 0 !== mi ? mi : "none"
      }(setting $ {
        ui.setting ? "on" : "off"
      })`:`
      $ {
        null !== (Ri = ii.reason) && void 0 !== Ri ? Ri : "none"
      }, from $ {
        null !== (Wi = ii.source) && void 0 !== Wi ? Wi : "none"
      }
      `}(ji,Hi(),"ios"===(0,mi.getOperatingSystem)(),function(){const ii=(0,Zi.t)().now;return"number"===typeof(null===ii||void 0===ii?void 0:ii.losses)?ii.losses:null}())}`: "";
      "outcome" !== li ? (Vi(`join ${Ri}: ${Wi.text}`), Wi.runs && (Vi(`join ${Ri}: needs WebGPU; ${null===ji?"pick not seen":qi(ji)}`), Vi(`join ${Ri}: ${Ti(Hi())}`)), Vi(`join ${Ri}: ${Gi}${Ii}`)) : Vi(`join ${Ri}: ${Gi}${Ii}`)
    }

    function Ki(ii, ui) {
      const Ui = ki.loss();
      if ("none" === Ui) return;
      if ("cap" === Ui) return void Vi("further losses not logged");
      const ei = Hi();
      Vi(function(ii, ui, Ui) {
        return `loss (wasm): ${ii}${null===ui?"":` ${Oi(ui,si)}`}; ${Ui}`
      }(ii, ui, `stored ${Ei((0,Zi.t)().now)}; holds ${ei.lossHolds?"yes":"no"}, stops packs ${ei.lossStopsPack?"yes":"no"}`))
    }
  },
  41764: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri
    });
    const ei = "renderer",
      Ri = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);