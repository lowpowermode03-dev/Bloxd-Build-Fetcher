export const id = 96;
export const ids = [96];
export const modules = {
  43147: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      noteWasmJoin: () => yU,
      noteWasmPick: () => tU,
      noteWebGpuLoss: () => kU,
      startWebGpuLossDebug: () => QU
    });
    var EU = aU(467),
      cU = aU(28),
      XU = aU(6593),
      dU = aU(106),
      HU = aU(116),
      sU = aU(1058),
      hU = aU(43),
      DU = aU(829),
      vU = aU(851),
      AU = aU(843),
      nU = aU(1030),
      MU = aU(1041),
      KU = aU(1072),
      VU = aU(2387),
      bU = aU(153),
      CU = aU(1064);
    const rU = 40,
      TU = 160;

    function fU(UU, pU) {
      return `"${(UU.length>pU?`${UU.slice(0,pU)}...`:UU).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function WU(UU) {
      return UU ? "yes" : "no"
    }

    function qU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (null === UU || void 0 === UU) return "none";
      if ("object" !== typeof UU) return `unreadable (${typeof UU})`;
      const cU = UU,
        XU = "number" === typeof cU.at ? cU.at : null,
        dU = ["browser " + (pU ? "this one" : "another"), null === XU ? "no time" : `set ${((aU-XU)/bU.i).toFixed(1)} h ago`, `losses ${"number"===typeof cU.losses?cU.losses:"unset (1)"}${null!==XU&&aU-XU<bU.h?", the last within a day":""}`, `first page ${"hidden"===cU.firstPage||"visible"===cU.firstPage?cU.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof cU.holdStep?cU.holdStep:"unset (1)"}${EU?" (not read on iOS: a kept loss holds its whole life)":""}`];
      if (void 0 !== cU.reason || void 0 !== cU.message) {
        const UU = "string" === typeof cU.reason ? fU(cU.reason, CU.e) : "no reason";
        dU.push(`cause ${UU} ${!0===cU.causeSent?"reported":"unreported"}`)
      }
      return dU.join(", ")
    }

    function lU(UU, pU) {
      if (null === UU || void 0 === UU) return "none";
      const {
        reason: aU,
        at: EU
      } = "object" === typeof UU ? UU : {}, cU = "number" === typeof EU ? `set ${((pU-EU)/bU.i).toFixed(1)} h ago` : "no time";
      return `${"string"===typeof aU?fU(aU,CU.e):"no reason"}, ${cU}`
    }

    function RU(UU, pU) {
      if (null === UU || void 0 === UU || "object" !== typeof UU) return "none";
      const aU = UU;
      return pU.map((UU => `${UU} ${"number"===typeof aU[UU]?aU[UU]:0}`)).join(", ")
    }

    function FU(UU) {
      var pU, aU;
      const EU = UU.storedRenderer;
      return [`loss holds ${WU(UU.lossHolds)}`, `stops packs ${WU(UU.lossStopsPack)}`, `any loss ${WU(UU.anyLoss)}`, `old intel ${WU(UU.oldIntelDriver)}`, `few wasm memories ${WU(UU.fewWasmMemories)}`, `default off for packs ${WU(UU.defaultOffForPacks)}`, `default off reason ${null!==(pU=UU.defaultOffReason)&&void 0!==pU?pU:"none"}`, `setting ${UU.setting?"on":"off"} (stored ${null===UU.settingStored?"unset":UU.settingStored?"on":"off"})`, `renderer url ${null===UU.urlRenderer?"none":fU(UU.urlRenderer,12)}, stored ${null===EU||void 0===EU?"none":fU(String(EU),12)}`, `old intel arm ${UU.oldIntelArm.arm} (seen ${WU(UU.oldIntelArm.seen)}, check ${null!==(aU=UU.oldIntelArm.check)&&void 0!==aU?aU:"none"})`].join(", ")
    }

    function PU(UU, pU) {
      return UU ? `stopping packs: iOS, ${null!==pU&&void 0!==pU?pU:1} losses in a row within a day` : "stopping packs"
    }

    function IU(UU, pU) {
      return null !== UU ? `failed: ${UU}` : null === pU ? "joined" : `joined without the pack: ${pU}`
    }

    function ZU(UU) {
      var pU, aU, EU;
      return `pick (wasm): backend ${null!==(pU=UU.backend)&&void 0!==pU?pU:"none"}, webgpu fallback ${null!==(aU=UU.reason)&&void 0!==aU?aU:"none"}, from ${null!==(EU=UU.source)&&void 0!==EU?EU:"none"}, storage pull breaks ${WU(UU.storagePullBreaks)}; packs run ${WU("webgpu"===UU.backend&&"compatibility_mode"!==UU.reason)}, else ${UU.noWebGpu}`
    }

    function xU(UU, pU, aU, EU) {
      var cU, XU, dU;
      if (null === UU) return "pick not seen";
      if ("off_after_loss" === UU.reason) {
        var HU;
        return `off after a loss, ${"pack"===UU.source?PU(aU,EU):`from ${null!==(HU=UU.source)&&void 0!==HU?HU:"none"}`}`
      }
      return "not_requested" === UU.reason ? `not requested, from ${null!==(dU=UU.source)&&void 0!==dU?dU:"none"} (setting ${pU.setting?"on":"off"})` : `${null!==(cU=UU.reason)&&void 0!==cU?cU:"none"}, from ${null!==(XU=UU.source)&&void 0!==XU?XU:"none"}`
    }

    function zU(UU, pU, aU) {
      return `pack ${null===UU?"(name not read)":fU(UU,rU)} ${pU}${null===aU?"":`, ${aU} variants`}`
    }

    function BU(UU, pU, aU) {
      return `loss (wasm): ${UU}${null===pU?"":` ${fU(pU,TU)}`}; ${aU}`
    }
    const uU = "shaderPack:failedWebGpuOff",
      YU = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const UU = !this.noPackSaid;
          return this.noPackSaid = !0, UU
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let NU = null,
      LU = 0;

    function GU(UU) {
      (0, VU.h)("webgpuloss", UU)
    }

    function SU() {
      return {
        lossHolds: (0, MU.B)(),
        lossStopsPack: (0, MU.H)(),
        anyLoss: (0, MU.i)(),
        oldIntelDriver: !0 === hU.g.getItem(DU.P),
        oldIntelArm: {
          seen: (0, AU.s)(),
          arm: vU.b.old_intel_webgpu_v1,
          check: (0, AU.m)()
        },
        fewWasmMemories: (0, nU.d)(),
        defaultOffForPacks: cU.e.isWebGpuDefaultOff(),
        defaultOffReason: cU.e.webGpuDefaultOffReason(),
        settingStored: hU.g.getItem(EU.Nc),
        setting: cU.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: HU.currentUrl.getSearchParam(sU.e),
        storedRenderer: hU.g.getItem(sU.i)
      }
    }

    function iU(UU) {
      try {
        return "object" === typeof UU && null !== UU && UU.browser === (0, MU.h)()
      } catch {
        return !1
      }
    }

    function jU(UU) {
      return qU(UU, iU(UU), Date.now(), "ios" === (0, dU.getOperatingSystem)())
    }

    function eU() {
      const UU = (0, MU.r)().now;
      return "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.losses) ? UU.losses : null
    }

    function QU() {
      const {
        atLoad: UU,
        now: pU,
        unreported: aU
      } = (0, MU.r)(), EU = JSON.stringify(UU) === JSON.stringify(pU) ? "pA" : `now ${jU(pU)}`;
      GU(`load (wasm, os ${(0,dU.getOperatingSystem)()}): stored loss ${jU(UU)}; ${EU}; cause kept apart ${lU((0,KU.i)(),Date.now())}; unreported ${RU(aU,MU.d)}; webgpu_loss_page ${MU.C}`), GU(`load: ${FU(SU())}; pack expected ${(0,XU.i)(dU.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function tU(UU) {
      NU = UU, GU(ZU(UU))
    }
    async function JU(UU) {
      var pU, EU, cU, XU, dU;
      const [{
        shaderPackPage: HU,
        harnessShaderPackMode: sU
      }, {
        getShaderPackPolicy: hU
      }, {
        packRunsIn: DU,
        pagePackRunsIn: vU
      }] = await Promise.all([aU.e(166).then((() => aU(43220))), aU.e(333).then((() => aU(55292))), aU.e(210).then((() => aU(55611)))]), AU = await HU.load();
      if ("none" === AU.status) return null;
      const nU = null !== (pU = sU()) && void 0 !== pU ? pU : hU(UU),
        MU = "active" === AU.status ? vU(AU.pack, nU) : DU(AU.variants, nU);
      return {
        text: `${"active"===AU.status?zU(AU.pack.name,void 0===AU.pack.builtIn?"active":`active (built in: ${AU.pack.builtIn})`,null!==(EU=null===(cU=AU.pack.variants)||void 0===cU?void 0:cU.length)&&void 0!==EU?EU:null):zU(null,`blocked (${AU.messageKey})`,null!==(XU=null===(dU=AU.variants)||void 0===dU?void 0:dU.length)&&void 0!==XU?XU:null)}; game policy ${nU}, runs in it ${MU?"yes":"no"}`,
        runs: MU
      }
    }
    async function yU(UU, pU, aU) {
      const EU = ++LU,
        cU = await JU(UU);
      if (null === cU) return void(YU.noPack() && GU(`join ${EU}: no shader pack on this page (further joins without one not logged)`));
      const XU = YU.join();
      if ("none" === XU) return;
      if ("cap" === XU) return void GU(`join ${EU}: further joins not logged`);
      const HU = IU(pU, aU),
        sU = (null !== pU && void 0 !== pU ? pU : aU) === uU ? `; cause: ${xU(NU,SU(),"ios"===(0,dU.getOperatingSystem)(),eU())}` : "";
      "outcome" !== XU ? (GU(`join ${EU}: ${cU.text}`), cU.runs && (GU(`join ${EU}: needs WebGPU; ${null===NU?"pick not seen":ZU(NU)}`), GU(`join ${EU}: ${FU(SU())}`)), GU(`join ${EU}: ${HU}${sU}`)) : GU(`join ${EU}: ${HU}${sU}`)
    }

    function kU(UU, pU) {
      const aU = YU.loss();
      if ("none" === aU) return;
      if ("cap" === aU) return void GU("further losses not logged");
      const EU = SU();
      GU(BU(UU, pU, `stored ${jU((0,MU.r)().now)}; holds ${EU.lossHolds?"yes":"no"}, stops packs ${EU.lossStopsPack?"yes":"no"}`))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);