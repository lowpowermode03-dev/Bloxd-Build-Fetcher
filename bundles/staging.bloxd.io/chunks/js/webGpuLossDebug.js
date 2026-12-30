export const id = 96;
export const ids = [96];
export const modules = {
  42902: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      noteWasmJoin: () => RD,
      noteWasmPick: () => JD,
      noteWebGpuLoss: () => XD,
      startWebGpuLossDebug: () => BD
    });
    var cD = aD(442),
      mD = aD(25),
      kD = aD(6482),
      TD = aD(104),
      vD = aD(117),
      nD = aD(1001),
      sD = aD(44),
      ID = aD(765),
      uD = aD(785),
      yD = aD(779),
      SD = aD(967),
      CD = aD(979),
      FD = aD(1020),
      jD = aD(2381),
      VD = aD(148),
      eD = aD(1004);
    const bD = 40,
      WD = 160;

    function wD(DD, ED) {
      return `"${(DD.length>ED?`${DD.slice(0,ED)}...`:DD).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function MD(DD) {
      return DD ? "yes" : "no"
    }

    function AD(DD) {
      var ED, aD;
      const cD = DD.storedRenderer;
      return [`loss holds ${MD(DD.lossHolds)}`, `stops packs ${MD(DD.lossStopsPack)}`, `any loss ${MD(DD.anyLoss)}`, `old intel ${MD(DD.oldIntelDriver)}`, `few wasm memories ${MD(DD.fewWasmMemories)}`, `default off for packs ${MD(DD.defaultOffForPacks)}`, `default off reason ${null!==(ED=DD.defaultOffReason)&&void 0!==ED?ED:"none"}`, `setting ${DD.setting?"on":"off"} (stored ${null===DD.settingStored?"unset":DD.settingStored?"on":"off"})`, `renderer url ${null===DD.urlRenderer?"none":wD(DD.urlRenderer,12)}, stored ${null===cD||void 0===cD?"none":wD(String(cD),12)}`, `old intel arm ${DD.oldIntelArm.arm} (seen ${MD(DD.oldIntelArm.seen)}, check ${null!==(aD=DD.oldIntelArm.check)&&void 0!==aD?aD:"none"})`].join(", ")
    }

    function PD(DD) {
      var ED, aD, cD;
      return `pick (wasm): backend ${null!==(ED=DD.backend)&&void 0!==ED?ED:"none"}, webgpu fallback ${null!==(aD=DD.reason)&&void 0!==aD?aD:"none"}, from ${null!==(cD=DD.source)&&void 0!==cD?cD:"none"}, storage pull breaks ${MD(DD.storagePullBreaks)}; packs run ${MD("webgpu"===DD.backend&&"compatibility_mode"!==DD.reason)}, else ${DD.noWebGpu}`
    }

    function ND(DD, ED, aD) {
      return `pack ${null===DD?"(name not read)":wD(DD,bD)} ${ED}${null===aD?"":`, ${aD} variants`}`
    }
    const GD = "shaderPack:failedWebGpuOff",
      tD = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const DD = !this.noPackSaid;
          return this.noPackSaid = !0, DD
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let KD = null,
      HD = 0;

    function QD(DD) {
      (0, jD.k)("webgpuloss", DD)
    }

    function rD() {
      return {
        lossHolds: (0, CD.E)(),
        lossStopsPack: (0, CD.K)(),
        anyLoss: (0, CD.l)(),
        oldIntelDriver: !0 === sD.h.getItem(ID.H),
        oldIntelArm: {
          seen: (0, yD.o)(),
          arm: uD.b.old_intel_webgpu_v1,
          check: (0, yD.k)()
        },
        fewWasmMemories: (0, SD.e)(),
        defaultOffForPacks: mD.d.isWebGpuDefaultOff(),
        defaultOffReason: mD.d.webGpuDefaultOffReason(),
        settingStored: sD.h.getItem(cD.Fc),
        setting: mD.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: vD.currentUrl.getSearchParam(nD.d),
        storedRenderer: sD.h.getItem(nD.f)
      }
    }

    function qD(DD) {
      return function(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === DD || void 0 === DD) return "none";
        if ("object" !== typeof DD) return `unreadable (${typeof DD})`;
        const mD = DD,
          kD = "number" === typeof mD.at ? mD.at : null,
          TD = ["browser " + (ED ? "this one" : "another"), null === kD ? "no time" : `set ${((aD-kD)/VD.i).toFixed(1)} h ago`, `losses ${"number"===typeof mD.losses?mD.losses:"unset (1)"}${null!==kD&&aD-kD<VD.g?", the last within a day":""}`, `first page ${"hidden"===mD.firstPage||"visible"===mD.firstPage?mD.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof mD.holdStep?mD.holdStep:"unset (1)"}${cD?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== mD.reason || void 0 !== mD.message) {
          const DD = "string" === typeof mD.reason ? wD(mD.reason, eD.e) : "no reason";
          TD.push(`cause ${DD} ${!0===mD.causeSent?"reported":"unreported"}`)
        }
        return TD.join(", ")
      }(DD, function(DD) {
        try {
          return "object" === typeof DD && null !== DD && DD.browser === (0, CD.k)()
        } catch {
          return !1
        }
      }(DD), Date.now(), "ios" === (0, TD.getOperatingSystem)())
    }

    function BD() {
      const {
        atLoad: DD,
        now: ED,
        unreported: aD
      } = (0, CD.u)(), cD = JSON.stringify(DD) === JSON.stringify(ED) ? "Dy" : `now ${qD(ED)}`;
      QD(`load (wasm, os ${(0,TD.getOperatingSystem)()}): stored loss ${qD(DD)}; ${cD}; cause kept apart ${function(DD,ED){if(null===DD||void 0===DD)return"none";const{reason:aD,at:cD}="object"===typeof DD?DD:{},mD="number"===typeof cD?`
        set $ {
          ((ED - cD) / VD.i).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof aD ? wD(aD, eD.e) : "no reason"
        }, $ {
          mD
        }
        `}((0,FD.j)(),Date.now())}; unreported ${function(DD,ED){if(null===DD||void 0===DD||"object"!==typeof DD)return"none";const aD=DD;return ED.map((DD=>`${DD} ${"number"===typeof aD[DD]?aD[DD]:0}`)).join(", ")}(aD,CD.i)}; webgpu_loss_page ${CD.I}`), QD(`load: ${AD(rD())}; pack expected ${(0,kD.d)(TD.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function JD(DD) {
      KD = DD, QD(PD(DD))
    }
    async function RD(DD, ED, cD) {
      const mD = ++HD,
        kD = await async function(DD) {
          var ED, cD, mD, kD, TD;
          const [{
            shaderPackPage: vD,
            harnessShaderPackMode: nD
          }, {
            getShaderPackPolicy: sD
          }, {
            packRunsIn: ID,
            pagePackRunsIn: uD
          }] = await Promise.all([aD.e(167).then((() => aD(42967))), aD.e(331).then((() => aD(55114))), aD.e(209).then((() => aD(55433)))]), yD = await vD.load();
          if ("none" === yD.status) return null;
          const SD = null !== (ED = nD()) && void 0 !== ED ? ED : sD(DD),
            CD = "active" === yD.status ? uD(yD.pack, SD) : ID(yD.variants, SD);
          return {
            text: `${"active"===yD.status?ND(yD.pack.name,void 0===yD.pack.builtIn?"active":`active (built in: ${yD.pack.builtIn})`,null!==(cD=null===(mD=yD.pack.variants)||void 0===mD?void 0:mD.length)&&void 0!==cD?cD:null):ND(null,`blocked (${yD.messageKey})`,null!==(kD=null===(TD=yD.variants)||void 0===TD?void 0:TD.length)&&void 0!==kD?kD:null)}; game policy ${SD}, runs in it ${CD?"yes":"no"}`,
            runs: CD
          }
        }(DD);
      if (null === kD) return void(tD.noPack() && QD(`join ${mD}: no shader pack on this page (further joins without one not logged)`));
      const vD = tD.join();
      if ("none" === vD) return;
      if ("cap" === vD) return void QD(`join ${mD}: further joins not logged`);
      const nD = function(DD, ED) {
          return null !== DD ? `failed: ${DD}` : null === ED ? "joined" : `joined without the pack: ${ED}`
        }(ED, cD),
        sD = (null !== ED && void 0 !== ED ? ED : cD) === GD ? `; cause: ${function(DD,ED,aD,cD){var mD,kD,TD,vD;return null===DD?"pick not seen":"off_after_loss"===DD.reason?`off after a loss, ${"pack"===DD.source?function(DD,ED){return DD?`stopping packs: iOS, ${null!==ED&&void 0!==ED?ED:1} losses in a row within a day`:"stopping packs"}(aD,cD):`from ${null!==(vD=DD.source)&&void 0!==vD?vD:"none"}`
    }
    `:"not_requested"===DD.reason?`
    not requested, from $ {
      null !== (TD = DD.source) && void 0 !== TD ? TD : "none"
    }(setting $ {
      ED.setting ? "on" : "off"
    })`:`
    $ {
      null !== (mD = DD.reason) && void 0 !== mD ? mD : "none"
    }, from $ {
      null !== (kD = DD.source) && void 0 !== kD ? kD : "none"
    }
    `}(KD,rD(),"ios"===(0,TD.getOperatingSystem)(),function(){const DD=(0,CD.u)().now;return"number"===typeof(null===DD||void 0===DD?void 0:DD.losses)?DD.losses:null}())}`: "";
    "outcome" !== vD ? (QD(`join ${mD}: ${kD.text}`), kD.runs && (QD(`join ${mD}: needs WebGPU; ${null===KD?"pick not seen":PD(KD)}`), QD(`join ${mD}: ${AD(rD())}`)), QD(`join ${mD}: ${nD}${sD}`)) : QD(`join ${mD}: ${nD}${sD}`)
  }

  function XD(DD, ED) {
    const aD = tD.loss();
    if ("none" === aD) return;
    if ("cap" === aD) return void QD("further losses not logged");
    const cD = rD();
    QD(function(DD, ED, aD) {
      return `loss (wasm): ${DD}${null===ED?"":` ${wD(ED,WD)}`}; ${aD}`
    }(DD, ED, `stored ${qD((0,CD.u)().now)}; holds ${cD.lossHolds?"yes":"no"}, stops packs ${cD.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);