export const id = 96;
export const ids = [96];
export const modules = {
  42588: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      noteWasmJoin: () => fK,
      noteWasmPick: () => dK,
      noteWebGpuLoss: () => eK,
      startWebGpuLossDebug: () => OK
    });
    var pK = iK(438),
      aK = iK(26),
      AK = iK(6452),
      XK = iK(96),
      VK = iK(102),
      rK = iK(986),
      QK = iK(36),
      WK = iK(739),
      UK = iK(755),
      vK = iK(750),
      sK = iK(956),
      jK = iK(970),
      tK = iK(1e3),
      RK = iK(2373),
      cK = iK(146),
      PK = iK(990);
    const uK = 40,
      YK = 160;

    function qK(KK, wK) {
      return `"${(KK.length>wK?`${KK.slice(0,wK)}...`:KK).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function gK(KK) {
      return KK ? "yes" : "no"
    }

    function IK(KK) {
      var wK, iK;
      const pK = KK.storedRenderer;
      return [`loss holds ${gK(KK.lossHolds)}`, `stops packs ${gK(KK.lossStopsPack)}`, `any loss ${gK(KK.anyLoss)}`, `old intel ${gK(KK.oldIntelDriver)}`, `few wasm memories ${gK(KK.fewWasmMemories)}`, `default off for packs ${gK(KK.defaultOffForPacks)}`, `default off reason ${null!==(wK=KK.defaultOffReason)&&void 0!==wK?wK:"none"}`, `setting ${KK.setting?"on":"off"} (stored ${null===KK.settingStored?"unset":KK.settingStored?"on":"off"})`, `renderer url ${null===KK.urlRenderer?"none":qK(KK.urlRenderer,12)}, stored ${null===pK||void 0===pK?"none":qK(String(pK),12)}`, `old intel arm ${KK.oldIntelArm.arm} (seen ${gK(KK.oldIntelArm.seen)}, check ${null!==(iK=KK.oldIntelArm.check)&&void 0!==iK?iK:"none"})`].join(", ")
    }

    function LK(KK) {
      var wK, iK, pK;
      return `pick (wasm): backend ${null!==(wK=KK.backend)&&void 0!==wK?wK:"none"}, webgpu fallback ${null!==(iK=KK.reason)&&void 0!==iK?iK:"none"}, from ${null!==(pK=KK.source)&&void 0!==pK?pK:"none"}, storage pull breaks ${gK(KK.storagePullBreaks)}; packs run ${gK("webgpu"===KK.backend&&"compatibility_mode"!==KK.reason)}, else ${KK.noWebGpu}`
    }

    function HK(KK, wK, iK) {
      return `pack ${null===KK?"(name not read)":qK(KK,uK)} ${wK}${null===iK?"":`, ${iK} variants`}`
    }
    const hK = "shaderPack:failedWebGpuOff",
      NK = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const KK = !this.noPackSaid;
          return this.noPackSaid = !0, KK
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let bK = null,
      CK = 0;

    function DK(KK) {
      (0, RK.l)("webgpuloss", KK)
    }

    function JK() {
      return {
        lossHolds: (0, jK.E)(),
        lossStopsPack: (0, jK.N)(),
        anyLoss: (0, jK.h)(),
        oldIntelDriver: !0 === QK.f.getItem(WK.L),
        oldIntelArm: {
          seen: (0, vK.s)(),
          arm: UK.c.old_intel_webgpu_v1,
          check: (0, vK.n)()
        },
        fewWasmMemories: (0, sK.c)(),
        defaultOffForPacks: aK.e.isWebGpuDefaultOff(),
        defaultOffReason: aK.e.webGpuDefaultOffReason(),
        settingStored: QK.f.getItem(pK.Xc),
        setting: aK.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: VK.currentUrl.getSearchParam(rK.e),
        storedRenderer: QK.f.getItem(rK.g)
      }
    }

    function MK(KK) {
      return function(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === KK || void 0 === KK) return "none";
        if ("object" !== typeof KK) return `unreadable (${typeof KK})`;
        const aK = KK,
          AK = "number" === typeof aK.at ? aK.at : null,
          XK = ["browser " + (wK ? "this one" : "another"), null === AK ? "no time" : `set ${((iK-AK)/cK.h).toFixed(1)} h ago`, `losses ${"number"===typeof aK.losses?aK.losses:"unset (1)"}${null!==AK&&iK-AK<cK.d?", the last within a day":""}`, `first page ${"hidden"===aK.firstPage||"visible"===aK.firstPage?aK.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof aK.holdStep?aK.holdStep:"unset (1)"}${pK?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== aK.reason || void 0 !== aK.message) {
          const KK = "string" === typeof aK.reason ? qK(aK.reason, PK.e) : "no reason";
          XK.push(`cause ${KK} ${!0===aK.causeSent?"reported":"unreported"}`)
        }
        return XK.join(", ")
      }(KK, function(KK) {
        try {
          return "object" === typeof KK && null !== KK && KK.browser === (0, jK.g)()
        } catch {
          return !1
        }
      }(KK), Date.now(), "ios" === (0, XK.getOperatingSystem)())
    }

    function OK() {
      const {
        atLoad: KK,
        now: wK,
        unreported: iK
      } = (0, jK.t)(), pK = JSON.stringify(KK) === JSON.stringify(wK) ? "fU" : `now ${MK(wK)}`;
      DK(`load (wasm, os ${(0,XK.getOperatingSystem)()}): stored loss ${MK(KK)}; ${pK}; cause kept apart ${function(KK,wK){if(null===KK||void 0===KK)return"none";const{reason:iK,at:pK}="object"===typeof KK?KK:{},aK="number"===typeof pK?`
        set $ {
          ((wK - pK) / cK.h).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof iK ? qK(iK, PK.e) : "no reason"
        }, $ {
          aK
        }
        `}((0,tK.i)(),Date.now())}; unreported ${function(KK,wK){if(null===KK||void 0===KK||"object"!==typeof KK)return"none";const iK=KK;return wK.map((KK=>`${KK} ${"number"===typeof iK[KK]?iK[KK]:0}`)).join(", ")}(iK,jK.c)}; webgpu_loss_page ${jK.I}`), DK(`load: ${IK(JK())}; pack expected ${(0,AK.f)(XK.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function dK(KK) {
      bK = KK, DK(LK(KK))
    }
    async function fK(KK, wK, pK) {
      const aK = ++CK,
        AK = await async function(KK) {
          var wK, pK, aK, AK, XK;
          const [{
            shaderPackPage: VK,
            harnessShaderPackMode: rK
          }, {
            getShaderPackPolicy: QK
          }, {
            packRunsIn: WK,
            pagePackRunsIn: UK
          }] = await Promise.all([iK.e(166).then((() => iK(42657))), iK.e(329).then((() => iK(54871))), iK.e(208).then((() => iK(55190)))]), vK = await VK.load();
          if ("none" === vK.status) return null;
          const sK = null !== (wK = rK()) && void 0 !== wK ? wK : QK(KK),
            jK = "active" === vK.status ? UK(vK.pack, sK) : WK(vK.variants, sK);
          return {
            text: `${"active"===vK.status?HK(vK.pack.name,void 0===vK.pack.builtIn?"active":`active (built in: ${vK.pack.builtIn})`,null!==(pK=null===(aK=vK.pack.variants)||void 0===aK?void 0:aK.length)&&void 0!==pK?pK:null):HK(null,`blocked (${vK.messageKey})`,null!==(AK=null===(XK=vK.variants)||void 0===XK?void 0:XK.length)&&void 0!==AK?AK:null)}; game policy ${sK}, runs in it ${jK?"yes":"no"}`,
            runs: jK
          }
        }(KK);
      if (null === AK) return void(NK.noPack() && DK(`join ${aK}: no shader pack on this page (further joins without one not logged)`));
      const VK = NK.join();
      if ("none" === VK) return;
      if ("cap" === VK) return void DK(`join ${aK}: further joins not logged`);
      const rK = function(KK, wK) {
          return null !== KK ? `failed: ${KK}` : null === wK ? "joined" : `joined without the pack: ${wK}`
        }(wK, pK),
        QK = (null !== wK && void 0 !== wK ? wK : pK) === hK ? `; cause: ${function(KK,wK,iK,pK){var aK,AK,XK,VK;return null===KK?"pick not seen":"off_after_loss"===KK.reason?`off after a loss, ${"pack"===KK.source?function(KK,wK){return KK?`stopping packs: iOS, ${null!==wK&&void 0!==wK?wK:1} losses in a row within a day`:"stopping packs"}(iK,pK):`from ${null!==(VK=KK.source)&&void 0!==VK?VK:"none"}`
    }
    `:"not_requested"===KK.reason?`
    not requested, from $ {
      null !== (XK = KK.source) && void 0 !== XK ? XK : "none"
    }(setting $ {
      wK.setting ? "on" : "off"
    })`:`
    $ {
      null !== (aK = KK.reason) && void 0 !== aK ? aK : "none"
    }, from $ {
      null !== (AK = KK.source) && void 0 !== AK ? AK : "none"
    }
    `}(bK,JK(),"ios"===(0,XK.getOperatingSystem)(),function(){const KK=(0,jK.t)().now;return"number"===typeof(null===KK||void 0===KK?void 0:KK.losses)?KK.losses:null}())}`: "";
    "outcome" !== VK ? (DK(`join ${aK}: ${AK.text}`), AK.runs && (DK(`join ${aK}: needs WebGPU; ${null===bK?"pick not seen":LK(bK)}`), DK(`join ${aK}: ${IK(JK())}`)), DK(`join ${aK}: ${rK}${QK}`)) : DK(`join ${aK}: ${rK}${QK}`)
  }

  function eK(KK, wK) {
    const iK = NK.loss();
    if ("none" === iK) return;
    if ("cap" === iK) return void DK("further losses not logged");
    const pK = JK();
    DK(function(KK, wK, iK) {
      return `loss (wasm): ${KK}${null===wK?"":` ${qK(wK,YK)}`}; ${iK}`
    }(KK, wK, `stored ${MK((0,jK.t)().now)}; holds ${pK.lossHolds?"yes":"no"}, stops packs ${pK.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);