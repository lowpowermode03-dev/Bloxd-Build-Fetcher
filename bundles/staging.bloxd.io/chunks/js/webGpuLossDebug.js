export const id = 96;
export const ids = [96];
export const modules = {
  42941: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      noteWasmJoin: () => um,
      noteWasmPick: () => Jm,
      noteWebGpuLoss: () => Tm,
      startWebGpuLossDebug: () => zm
    });
    var dm = Um(483),
      xm = Um(14),
      Am = Um(6409),
      Dm = Um(92),
      Bm = Um(106),
      Pm = Um(996),
      Lm = Um(25),
      Fm = Um(807),
      hm = Um(825),
      bm = Um(816),
      am = Um(966),
      km = Um(977),
      Rm = Um(1011),
      lm = Um(2342),
      Im = Um(151),
      Nm = Um(998);
    const sm = 40,
      pm = 160;

    function Mm(mm, Hm) {
      return `"${(mm.length>Hm?`${mm.slice(0,Hm)}...`:mm).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Km(mm) {
      return mm ? "yes" : "no"
    }

    function Qm(mm) {
      var Hm, Um;
      const dm = mm.storedRenderer;
      return [`loss holds ${Km(mm.lossHolds)}`, `stops packs ${Km(mm.lossStopsPack)}`, `any loss ${Km(mm.anyLoss)}`, `old intel ${Km(mm.oldIntelDriver)}`, `few wasm memories ${Km(mm.fewWasmMemories)}`, `default off for packs ${Km(mm.defaultOffForPacks)}`, `default off reason ${null!==(Hm=mm.defaultOffReason)&&void 0!==Hm?Hm:"none"}`, `setting ${mm.setting?"on":"off"} (stored ${null===mm.settingStored?"unset":mm.settingStored?"on":"off"})`, `renderer url ${null===mm.urlRenderer?"none":Mm(mm.urlRenderer,12)}, stored ${null===dm||void 0===dm?"none":Mm(String(dm),12)}`, `old intel arm ${mm.oldIntelArm.arm} (seen ${Km(mm.oldIntelArm.seen)}, check ${null!==(Um=mm.oldIntelArm.check)&&void 0!==Um?Um:"none"})`].join(", ")
    }

    function qm(mm) {
      var Hm, Um, dm;
      return `pick (wasm): backend ${null!==(Hm=mm.backend)&&void 0!==Hm?Hm:"none"}, webgpu fallback ${null!==(Um=mm.reason)&&void 0!==Um?Um:"none"}, from ${null!==(dm=mm.source)&&void 0!==dm?dm:"none"}, storage pull breaks ${Km(mm.storagePullBreaks)}; packs run ${Km("webgpu"===mm.backend&&"compatibility_mode"!==mm.reason)}, else ${mm.noWebGpu}`
    }

    function cm(mm, Hm, Um) {
      return `pack ${null===mm?"(name not read)":Mm(mm,sm)} ${Hm}${null===Um?"":`, ${Um} variants`}`
    }
    const Xm = "shaderPack:failedWebGpuOff",
      tm = new class {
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
    let jm = null,
      Zm = 0;

    function Cm(mm) {
      (0, lm.j)("webgpuloss", mm)
    }

    function nm() {
      return {
        lossHolds: (0, km.B)(),
        lossStopsPack: (0, km.K)(),
        anyLoss: (0, km.f)(),
        oldIntelDriver: !0 === Lm.f.getItem(Fm.H),
        oldIntelArm: {
          seen: (0, bm.u)(),
          arm: hm.d.old_intel_webgpu_v1,
          check: (0, bm.p)()
        },
        fewWasmMemories: (0, am.c)(),
        defaultOffForPacks: xm.d.isWebGpuDefaultOff(),
        defaultOffReason: xm.d.webGpuDefaultOffReason(),
        settingStored: Lm.f.getItem(dm.Uc),
        setting: xm.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Bm.currentUrl.getSearchParam(Pm.e),
        storedRenderer: Lm.f.getItem(Pm.h)
      }
    }

    function om(mm) {
      return function(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === mm || void 0 === mm) return "none";
        if ("object" !== typeof mm) return `unreadable (${typeof mm})`;
        const xm = mm,
          Am = "number" === typeof xm.at ? xm.at : null,
          Dm = ["browser " + (Hm ? "this one" : "another"), null === Am ? "no time" : `set ${((Um-Am)/Im.j).toFixed(1)} h ago`, `losses ${"number"===typeof xm.losses?xm.losses:"unset (1)"}${null!==Am&&Um-Am<Im.g?", the last within a day":""}`, `first page ${"hidden"===xm.firstPage||"visible"===xm.firstPage?xm.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof xm.holdStep?xm.holdStep:"unset (1)"}${dm?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== xm.reason || void 0 !== xm.message) {
          const mm = "string" === typeof xm.reason ? Mm(xm.reason, Nm.c) : "no reason";
          Dm.push(`cause ${mm} ${!0===xm.causeSent?"reported":"unreported"}`)
        }
        return Dm.join(", ")
      }(mm, function(mm) {
        try {
          return "object" === typeof mm && null !== mm && mm.browser === (0, km.d)()
        } catch {
          return !1
        }
      }(mm), Date.now(), "ios" === (0, Dm.getOperatingSystem)())
    }

    function zm() {
      const {
        atLoad: mm,
        now: Hm,
        unreported: Um
      } = (0, km.q)(), dm = JSON.stringify(mm) === JSON.stringify(Hm) ? "Gh" : `now ${om(Hm)}`;
      Cm(`load (wasm, os ${(0,Dm.getOperatingSystem)()}): stored loss ${om(mm)}; ${dm}; cause kept apart ${function(mm,Hm){if(null===mm||void 0===mm)return"none";const{reason:Um,at:dm}="object"===typeof mm?mm:{},xm="number"===typeof dm?`
        set $ {
          ((Hm - dm) / Im.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Um ? Mm(Um, Nm.c) : "no reason"
        }, $ {
          xm
        }
        `}((0,Rm.g)(),Date.now())}; unreported ${function(mm,Hm){if(null===mm||void 0===mm||"object"!==typeof mm)return"none";const Um=mm;return Hm.map((mm=>`${mm} ${"number"===typeof Um[mm]?Um[mm]:0}`)).join(", ")}(Um,km.c)}; webgpu_loss_page ${km.C}`), Cm(`load: ${Qm(nm())}; pack expected ${(0,Am.f)(Dm.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Jm(mm) {
      jm = mm, Cm(qm(mm))
    }
    async function um(mm, Hm, dm) {
      const xm = ++Zm,
        Am = await async function(mm) {
          var Hm, dm, xm, Am, Dm;
          const [{
            shaderPackPage: Bm,
            harnessShaderPackMode: Pm
          }, {
            getShaderPackPolicy: Lm
          }, {
            packRunsIn: Fm,
            pagePackRunsIn: hm
          }] = await Promise.all([Um.e(166).then((() => Um(43023))), Um.e(329).then((() => Um(54940))), Um.e(208).then((() => Um(55276)))]), bm = await Bm.load();
          if ("none" === bm.status) return null;
          const am = null !== (Hm = Pm()) && void 0 !== Hm ? Hm : Lm(mm),
            km = "active" === bm.status ? hm(bm.pack, am) : Fm(bm.variants, am);
          return {
            text: `${"active"===bm.status?cm(bm.pack.name,void 0===bm.pack.builtIn?"active":`active (built in: ${bm.pack.builtIn})`,null!==(dm=null===(xm=bm.pack.variants)||void 0===xm?void 0:xm.length)&&void 0!==dm?dm:null):cm(null,`blocked (${bm.messageKey})`,null!==(Am=null===(Dm=bm.variants)||void 0===Dm?void 0:Dm.length)&&void 0!==Am?Am:null)}; game policy ${am}, runs in it ${km?"yes":"no"}`,
            runs: km
          }
        }(mm);
      if (null === Am) return void(tm.noPack() && Cm(`join ${xm}: no shader pack on this page (further joins without one not logged)`));
      const Bm = tm.join();
      if ("none" === Bm) return;
      if ("cap" === Bm) return void Cm(`join ${xm}: further joins not logged`);
      const Pm = function(mm, Hm) {
          return null !== mm ? `failed: ${mm}` : null === Hm ? "joined" : `joined without the pack: ${Hm}`
        }(Hm, dm),
        Lm = (null !== Hm && void 0 !== Hm ? Hm : dm) === Xm ? `; cause: ${function(mm,Hm,Um,dm){var xm,Am,Dm,Bm;return null===mm?"pick not seen":"off_after_loss"===mm.reason?`off after a loss, ${"pack"===mm.source?function(mm,Hm){return mm?`stopping packs: iOS, ${null!==Hm&&void 0!==Hm?Hm:1} losses in a row within a day`:"stopping packs"}(Um,dm):`from ${null!==(Bm=mm.source)&&void 0!==Bm?Bm:"none"}`
    }
    `:"not_requested"===mm.reason?`
    not requested, from $ {
      null !== (Dm = mm.source) && void 0 !== Dm ? Dm : "none"
    }(setting $ {
      Hm.setting ? "on" : "off"
    })`:`
    $ {
      null !== (xm = mm.reason) && void 0 !== xm ? xm : "none"
    }, from $ {
      null !== (Am = mm.source) && void 0 !== Am ? Am : "none"
    }
    `}(jm,nm(),"ios"===(0,Dm.getOperatingSystem)(),function(){const mm=(0,km.q)().now;return"number"===typeof(null===mm||void 0===mm?void 0:mm.losses)?mm.losses:null}())}`: "";
    "outcome" !== Bm ? (Cm(`join ${xm}: ${Am.text}`), Am.runs && (Cm(`join ${xm}: needs WebGPU; ${null===jm?"pick not seen":qm(jm)}`), Cm(`join ${xm}: ${Qm(nm())}`)), Cm(`join ${xm}: ${Pm}${Lm}`)) : Cm(`join ${xm}: ${Pm}${Lm}`)
  }

  function Tm(mm, Hm) {
    const Um = tm.loss();
    if ("none" === Um) return;
    if ("cap" === Um) return void Cm("further losses not logged");
    const dm = nm();
    Cm(function(mm, Hm, Um) {
      return `loss (wasm): ${mm}${null===Hm?"":` ${Mm(Hm,pm)}`}; ${Um}`
    }(mm, Hm, `stored ${om((0,km.q)().now)}; holds ${dm.lossHolds?"yes":"no"}, stops packs ${dm.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);