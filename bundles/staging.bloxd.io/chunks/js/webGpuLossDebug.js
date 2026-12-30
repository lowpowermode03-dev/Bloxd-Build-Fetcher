export const id = 96;
export const ids = [96];
export const modules = {
  42522: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      noteWasmJoin: () => wm,
      noteWasmPick: () => Nm,
      noteWebGpuLoss: () => Im,
      startWebGpuLossDebug: () => Um
    });
    var am = Qm(454),
      Xm = Qm(16),
      Om = Qm(6476),
      nm = Qm(89),
      gm = Qm(102),
      Ym = Qm(1004),
      cm = Qm(32),
      Km = Qm(774),
      ym = Qm(798),
      em = Qm(790),
      Fm = Qm(978),
      bm = Qm(989),
      Vm = Qm(1015),
      Dm = Qm(2338),
      um = Qm(135),
      Pm = Qm(1010);
    const tm = 40,
      Jm = 160;

    function Am(mm, xm) {
      return `"${(mm.length>xm?`${mm.slice(0,xm)}...`:mm).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Zm(mm) {
      return mm ? "yes" : "no"
    }

    function km(mm) {
      var xm, Qm;
      const am = mm.storedRenderer;
      return [`loss holds ${Zm(mm.lossHolds)}`, `stops packs ${Zm(mm.lossStopsPack)}`, `any loss ${Zm(mm.anyLoss)}`, `old intel ${Zm(mm.oldIntelDriver)}`, `few wasm memories ${Zm(mm.fewWasmMemories)}`, `default off for packs ${Zm(mm.defaultOffForPacks)}`, `default off reason ${null!==(xm=mm.defaultOffReason)&&void 0!==xm?xm:"none"}`, `setting ${mm.setting?"on":"off"} (stored ${null===mm.settingStored?"unset":mm.settingStored?"on":"off"})`, `renderer url ${null===mm.urlRenderer?"none":Am(mm.urlRenderer,12)}, stored ${null===am||void 0===am?"none":Am(String(am),12)}`, `old intel arm ${mm.oldIntelArm.arm} (seen ${Zm(mm.oldIntelArm.seen)}, check ${null!==(Qm=mm.oldIntelArm.check)&&void 0!==Qm?Qm:"none"})`].join(", ")
    }

    function om(mm) {
      var xm, Qm, am;
      return `pick (wasm): backend ${null!==(xm=mm.backend)&&void 0!==xm?xm:"none"}, webgpu fallback ${null!==(Qm=mm.reason)&&void 0!==Qm?Qm:"none"}, from ${null!==(am=mm.source)&&void 0!==am?am:"none"}, storage pull breaks ${Zm(mm.storagePullBreaks)}; packs run ${Zm("webgpu"===mm.backend&&"compatibility_mode"!==mm.reason)}, else ${mm.noWebGpu}`
    }

    function Sm(mm, xm, Qm) {
      return `pack ${null===mm?"(name not read)":Am(mm,tm)} ${xm}${null===Qm?"":`, ${Qm} variants`}`
    }
    const Tm = "shaderPack:failedWebGpuOff",
      rm = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const mm = !this.noPackSaid;
          return this.noPackSaid = !0, mm
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let dm = null,
      sm = 0;

    function Gm(mm) {
      (0, Dm.j)("webgpuloss", mm)
    }

    function fm() {
      return {
        lossHolds: (0, bm.A)(),
        lossStopsPack: (0, bm.I)(),
        anyLoss: (0, bm.k)(),
        oldIntelDriver: !0 === cm.f.getItem(Km.W),
        oldIntelArm: {
          seen: (0, em.r)(),
          arm: ym.e.old_intel_webgpu_v1,
          check: (0, em.n)()
        },
        fewWasmMemories: (0, Fm.b)(),
        defaultOffForPacks: Xm.e.isWebGpuDefaultOff(),
        defaultOffReason: Xm.e.webGpuDefaultOffReason(),
        settingStored: cm.f.getItem(am.Uc),
        setting: Xm.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: gm.currentUrl.getSearchParam(Ym.e),
        storedRenderer: cm.f.getItem(Ym.h)
      }
    }

    function hm(mm) {
      return function(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === mm || void 0 === mm) return "none";
        if ("object" !== typeof mm) return `unreadable (${typeof mm})`;
        const Xm = mm,
          Om = "number" === typeof Xm.at ? Xm.at : null,
          nm = ["browser " + (xm ? "this one" : "another"), null === Om ? "no time" : `set ${((Qm-Om)/um.f).toFixed(1)} h ago`, `losses ${"number"===typeof Xm.losses?Xm.losses:"unset (1)"}${null!==Om&&Qm-Om<um.e?", the last within a day":""}`, `first page ${"hidden"===Xm.firstPage||"visible"===Xm.firstPage?Xm.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Xm.holdStep?Xm.holdStep:"unset (1)"}${am?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Xm.reason || void 0 !== Xm.message) {
          const mm = "string" === typeof Xm.reason ? Am(Xm.reason, Pm.c) : "no reason";
          nm.push(`cause ${mm} ${!0===Xm.causeSent?"reported":"unreported"}`)
        }
        return nm.join(", ")
      }(mm, function(mm) {
        try {
          return "object" === typeof mm && null !== mm && mm.browser === (0, bm.i)()
        } catch {
          return !1
        }
      }(mm), Date.now(), "ios" === (0, nm.getOperatingSystem)())
    }

    function Um() {
      const {
        atLoad: mm,
        now: xm,
        unreported: Qm
      } = (0, bm.o)(), am = JSON.stringify(mm) === JSON.stringify(xm) ? "RK" : `now ${hm(xm)}`;
      Gm(`load (wasm, os ${(0,nm.getOperatingSystem)()}): stored loss ${hm(mm)}; ${am}; cause kept apart ${function(mm,xm){if(null===mm||void 0===mm)return"none";const{reason:Qm,at:am}="object"===typeof mm?mm:{},Xm="number"===typeof am?`
        set $ {
          ((xm - am) / um.f).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Qm ? Am(Qm, Pm.c) : "no reason"
        }, $ {
          Xm
        }
        `}((0,Vm.f)(),Date.now())}; unreported ${function(mm,xm){if(null===mm||void 0===mm||"object"!==typeof mm)return"none";const Qm=mm;return xm.map((mm=>`${mm} ${"number"===typeof Qm[mm]?Qm[mm]:0}`)).join(", ")}(Qm,bm.f)}; webgpu_loss_page ${bm.B}`), Gm(`load: ${km(fm())}; pack expected ${(0,Om.d)(nm.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Nm(mm) {
      dm = mm, Gm(om(mm))
    }
    async function wm(mm, xm, am) {
      const Xm = ++sm,
        Om = await async function(mm) {
          var xm, am, Xm, Om, nm;
          const [{
            shaderPackPage: gm,
            harnessShaderPackMode: Ym
          }, {
            getShaderPackPolicy: cm
          }, {
            packRunsIn: Km,
            pagePackRunsIn: ym
          }] = await Promise.all([Qm.e(167).then((() => Qm(42585))), Qm.e(331).then((() => Qm(54674))), Qm.e(209).then((() => Qm(54987)))]), em = await gm.load();
          if ("none" === em.status) return null;
          const Fm = null !== (xm = Ym()) && void 0 !== xm ? xm : cm(mm),
            bm = "active" === em.status ? ym(em.pack, Fm) : Km(em.variants, Fm);
          return {
            text: `${"active"===em.status?Sm(em.pack.name,void 0===em.pack.builtIn?"active":`active (built in: ${em.pack.builtIn})`,null!==(am=null===(Xm=em.pack.variants)||void 0===Xm?void 0:Xm.length)&&void 0!==am?am:null):Sm(null,`blocked (${em.messageKey})`,null!==(Om=null===(nm=em.variants)||void 0===nm?void 0:nm.length)&&void 0!==Om?Om:null)}; game policy ${Fm}, runs in it ${bm?"yes":"no"}`,
            runs: bm
          }
        }(mm);
      if (null === Om) return void(rm.noPack() && Gm(`join ${Xm}: no shader pack on this page (further joins without one not logged)`));
      const gm = rm.join();
      if ("none" === gm) return;
      if ("cap" === gm) return void Gm(`join ${Xm}: further joins not logged`);
      const Ym = function(mm, xm) {
          return null !== mm ? `failed: ${mm}` : null === xm ? "joined" : `joined without the pack: ${xm}`
        }(xm, am),
        cm = (null !== xm && void 0 !== xm ? xm : am) === Tm ? `; cause: ${function(mm,xm,Qm,am){var Xm,Om,nm,gm;return null===mm?"pick not seen":"off_after_loss"===mm.reason?`off after a loss, ${"pack"===mm.source?function(mm,xm){return mm?`stopping packs: iOS, ${null!==xm&&void 0!==xm?xm:1} losses in a row within a day`:"stopping packs"}(Qm,am):`from ${null!==(gm=mm.source)&&void 0!==gm?gm:"none"}`
    }
    `:"not_requested"===mm.reason?`
    not requested, from $ {
      null !== (nm = mm.source) && void 0 !== nm ? nm : "none"
    }(setting $ {
      xm.setting ? "on" : "off"
    })`:`
    $ {
      null !== (Xm = mm.reason) && void 0 !== Xm ? Xm : "none"
    }, from $ {
      null !== (Om = mm.source) && void 0 !== Om ? Om : "none"
    }
    `}(dm,fm(),"ios"===(0,nm.getOperatingSystem)(),function(){const mm=(0,bm.o)().now;return"number"===typeof(null===mm||void 0===mm?void 0:mm.losses)?mm.losses:null}())}`: "";
    "outcome" !== gm ? (Gm(`join ${Xm}: ${Om.text}`), Om.runs && (Gm(`join ${Xm}: needs WebGPU; ${null===dm?"pick not seen":om(dm)}`), Gm(`join ${Xm}: ${km(fm())}`)), Gm(`join ${Xm}: ${Ym}${cm}`)) : Gm(`join ${Xm}: ${Ym}${cm}`)
  }

  function Im(mm, xm) {
    const Qm = rm.loss();
    if ("none" === Qm) return;
    if ("cap" === Qm) return void Gm("further losses not logged");
    const am = fm();
    Gm(function(mm, xm, Qm) {
      return `loss (wasm): ${mm}${null===xm?"":` ${Am(xm,Jm)}`}; ${Qm}`
    }(mm, xm, `stored ${hm((0,bm.o)().now)}; holds ${am.lossHolds?"yes":"no"}, stops packs ${am.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);