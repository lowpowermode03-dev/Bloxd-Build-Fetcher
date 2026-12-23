export const id = 94;
export const ids = [94];
export const modules = {
    42023: (VV, GV, FV) => {
      FV.r(GV), FV.d(GV, {
        noteWasmJoin: () => EV,
        noteWasmPick: () => JV,
        noteWebGpuLoss: () => uV,
        startWebGpuLossDebug: () => UV
      });
      var kV = FV(481),
        iV = FV(21),
        lV = FV(5834),
        fV = FV(116),
        KV = FV(130),
        yV = FV(41656),
        IV = FV(36),
        dV = FV(817),
        XV = FV(838),
        MV = FV(831),
        LV = FV(1021),
        jV = FV(1035),
        RV = FV(1061),
        eV = FV(1754),
        gV = FV(169),
        YV = FV(1044);
      const wV = 40,
        oV = 160;

      function OV(VV, GV) {
        return `"${(VV.length>GV?`${VV.slice(0,GV)}...`:VV).replace(/[^ -~]|["\\]/g,"?")}"`
      }

      function tV(VV) {
        return VV ? "yes" : "no"
      }

      function qV(VV) {
        var GV, FV;
        const kV = VV.storedRenderer;
        return [`loss holds ${tV(VV.lossHolds)}`, `stops packs ${tV(VV.lossStopsPack)}`, `any loss ${tV(VV.anyLoss)}`, `old intel ${tV(VV.oldIntelDriver)}`, `few wasm memories ${tV(VV.fewWasmMemories)}`, `default off for packs ${tV(VV.defaultOffForPacks)}`, `default off reason ${null!==(GV=VV.defaultOffReason)&&void 0!==GV?GV:"none"}`, `setting ${VV.setting?"on":"off"} (stored ${null===VV.settingStored?"unset":VV.settingStored?"on":"off"})`, `renderer url ${null===VV.urlRenderer?"none":OV(VV.urlRenderer,12)}, stored ${null===kV||void 0===kV?"none":OV(String(kV),12)}`, `old intel arm ${VV.oldIntelArm.arm} (seen ${tV(VV.oldIntelArm.seen)}, check ${null!==(FV=VV.oldIntelArm.check)&&void 0!==FV?FV:"none"})`].join(", ")
      }

      function AV(VV) {
        var GV, FV, kV;
        return `pick (wasm): backend ${null!==(GV=VV.backend)&&void 0!==GV?GV:"none"}, webgpu fallback ${null!==(FV=VV.reason)&&void 0!==FV?FV:"none"}, from ${null!==(kV=VV.source)&&void 0!==kV?kV:"none"}, storage pull breaks ${tV(VV.storagePullBreaks)}; packs run ${tV("webgpu"===VV.backend)}, else ${VV.noWebGpu}`
      }

      function TV(VV, GV, FV) {
        return `pack ${null===VV?"(name not read)":OV(VV,wV)} ${GV}${null===FV?"":`, ${FV} variants`}`
      }
      const cV = "shaderPack:failedWebGpuOff",
        pV = new class {
          constructor() {
            this.joins = 0, this.losses = 0, this.noPackSaid = !1
          }
          join() {
            return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
          }
          noPack() {
            const VV = !this.noPackSaid;
            return this.noPackSaid = !0, VV
          }
          loss() {
            return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
          }
        };
      let aV = null,
        BV = 0;

      function mV(VV) {
        (0, eV.l)("webgpuloss", VV)
      }

      function DV() {
        return {
          lossHolds: (0, jV.E)(),
          lossStopsPack: (0, jV.M)(),
          anyLoss: (0, jV.l)(),
          oldIntelDriver: !0 === IV.j.getItem(dV.R),
          oldIntelArm: {
            seen: (0, MV.p)(),
            arm: XV.e.old_intel_webgpu_v1,
            check: (0, MV.n)()
          },
          fewWasmMemories: (0, LV.e)(),
          defaultOffForPacks: iV.e.isWebGpuDefaultOff(),
          defaultOffReason: iV.e.webGpuDefaultOffReason(),
          settingStored: IV.j.getItem(kV._c),
          setting: iV.e.get("clientEscMenuOptions").useWebGpu,
          urlRenderer: KV.currentUrl.getSearchParam(yV.e),
          storedRenderer: IV.j.getItem(yV.i)
        }
      }

      function CV(VV) {
        return function(VV, GV, FV) {
          let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          if (null === VV || void 0 === VV) return "none";
          if ("object" !== typeof VV) return `unreadable (${typeof VV})`;
          const iV = VV,
            lV = "number" === typeof iV.at ? iV.at : null,
            fV = ["browser " + (GV ? "this one" : "another"), null === lV ? "no time" : `set ${((FV-lV)/gV.g).toFixed(1)} h ago`, `losses ${"number"===typeof iV.losses?iV.losses:"unset (1)"}${null!==lV&&FV-lV<gV.f?", the last within a day":""}`, `first page ${"hidden"===iV.firstPage||"visible"===iV.firstPage?iV.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof iV.holdStep?iV.holdStep:"unset (1)"}${kV?" (not read on iOS: a kept loss holds its whole life)":""}`];
          if (void 0 !== iV.reason || void 0 !== iV.message) {
            const VV = "string" === typeof iV.reason ? OV(iV.reason, YV.d) : "no reason";
            fV.push(`cause ${VV} ${!0===iV.causeSent?"reported":"unreported"}`)
          }
          return fV.join(", ")
        }(VV, function(VV) {
          try {
            return "object" === typeof VV && null !== VV && VV.browser === (0, jV.j)()
          } catch {
            return !1
          }
        }(VV), Date.now(), "ios" === (0, fV.getOperatingSystem)())
      }

      function UV() {
        const {
          atLoad: VV,
          now: GV,
          unreported: FV
        } = (0, jV.w)(), kV = JSON.stringify(VV) === JSON.stringify(GV) ? "tX" : `now ${CV(GV)}`;
        mV(`load (wasm, os ${(0,fV.getOperatingSystem)()}): stored loss ${CV(VV)}; ${kV}; cause kept apart ${function(VV,GV){if(null===VV||void 0===VV)return"none";const{reason:FV,at:kV}="object"===typeof VV?VV:{},iV="number"===typeof kV?`
          set $ {
            ((GV - kV) / gV.g).toFixed(1)
          }
          h ago`:"no time";return`
          $ {
            "string" === typeof FV ? OV(FV, YV.d) : "no reason"
          }, $ {
            iV
          }
          `}((0,RV.i)(),Date.now())}; unreported ${function(VV,GV){if(null===VV||void 0===VV||"object"!==typeof VV)return"none";const FV=VV;return GV.map((VV=>`${VV} ${"number"===typeof FV[VV]?FV[VV]:0}`)).join(", ")}(FV,jV.f)}; webgpu_loss_page ${jV.I}`), mV(`load: ${qV(DV())}; pack expected ${(0,lV.f)(fV.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
      }

      function JV(VV) {
        aV = VV, mV(AV(VV))
      }
      async function EV(VV, GV, kV) {
        const iV = ++BV,
          lV = await async function(VV) {
            var GV, kV, iV, lV, fV;
            const [{
              shaderPackPage: KV,
              harnessShaderPackMode: yV
            }, {
              getShaderPackPolicy: IV
            }, {
              packRunsIn: dV,
              pagePackRunsIn: XV
            }] = await Promise.all([FV.e(164).then((() => FV(42096))), FV.e(323).then((() => FV(54041))), FV.e(205).then((() => FV(54377)))]), MV = await KV.load();
            if ("none" === MV.status) return null;
            const LV = null !== (GV = yV()) && void 0 !== GV ? GV : IV(VV),
              jV = "active" === MV.status ? XV(MV.pack, LV) : dV(MV.variants, LV);
            return {
              text: `${"active"===MV.status?TV(MV.pack.name,void 0===MV.pack.builtIn?"active":`active (built in: ${MV.pack.builtIn})`,null!==(kV=null===(iV=MV.pack.variants)||void 0===iV?void 0:iV.length)&&void 0!==kV?kV:null):TV(null,`blocked (${MV.messageKey})`,null!==(lV=null===(fV=MV.variants)||void 0===fV?void 0:fV.length)&&void 0!==lV?lV:null)}; game policy ${LV}, runs in it ${jV?"yes":"no"}`,
              runs: jV
            }
          }(VV);
        if (null === lV) return void(pV.noPack() && mV(`join ${iV}: no shader pack on this page (further joins without one not logged)`));
        const KV = pV.join();
        if ("none" === KV) return;
        if ("cap" === KV) return void mV(`join ${iV}: further joins not logged`);
        const yV = function(VV, GV) {
            return null !== VV ? `failed: ${VV}` : null === GV ? "joined" : `joined without the pack: ${GV}`
          }(GV, kV),
          IV = (null !== GV && void 0 !== GV ? GV : kV) === cV ? `; cause: ${function(VV,GV,FV,kV){var iV,lV,fV,KV;return null===VV?"pick not seen":"off_after_loss"===VV.reason?`off after a loss, ${"pack"===VV.source?function(VV,GV){return VV?`stopping packs: iOS, ${null!==GV&&void 0!==GV?GV:1} losses in a row within a day`:"stopping packs"}(FV,kV):`from ${null!==(KV=VV.source)&&void 0!==KV?KV:"none"}`
      }
      `:"not_requested"===VV.reason?`
      not requested, from $ {
        null !== (fV = VV.source) && void 0 !== fV ? fV : "none"
      }(setting $ {
        GV.setting ? "on" : "off"
      })`:`
      $ {
        null !== (iV = VV.reason) && void 0 !== iV ? iV : "none"
      }, from $ {
        null !== (lV = VV.source) && void 0 !== lV ? lV : "none"
      }
      `}(aV,DV(),"ios"===(0,fV.getOperatingSystem)(),function(){const VV=(0,jV.w)().now;return"number"===typeof(null===VV||void 0===VV?void 0:VV.losses)?VV.losses:null}())}`: "";
      "outcome" !== KV ? (mV(`join ${iV}: ${lV.text}`), lV.runs && (mV(`join ${iV}: needs WebGPU; ${null===aV?"pick not seen":AV(aV)}`), mV(`join ${iV}: ${qV(DV())}`)), mV(`join ${iV}: ${yV}${IV}`)) : mV(`join ${iV}: ${yV}${IV}`)
    }

    function uV(VV, GV) {
      const FV = pV.loss();
      if ("none" === FV) return;
      if ("cap" === FV) return void mV("further losses not logged");
      const kV = DV();
      mV(function(VV, GV, FV) {
        return `loss (wasm): ${VV}${null===GV?"":` ${OV(GV,oV)}`}; ${FV}`
      }(VV, GV, `stored ${CV((0,jV.w)().now)}; holds ${kV.lossHolds?"yes":"no"}, stops packs ${kV.lossStopsPack?"yes":"no"}`))
    }
  },
  41656: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      i: () => iV
    });
    const kV = "renderer",
      iV = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);