export const id = 96;
export const ids = [96];
export const modules = {
  42885: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      noteWasmJoin: () => sC,
      noteWasmPick: () => lC,
      noteWebGpuLoss: () => jC,
      startWebGpuLossDebug: () => LC
    });
    var IC = zC(481),
      wC = zC(29),
      cC = zC(6599),
      gC = zC(119),
      yC = zC(125),
      kC = zC(1101),
      GC = zC(53),
      vC = zC(871),
      pC = zC(895),
      nC = zC(886),
      MC = zC(1066),
      NC = zC(1080),
      iC = zC(1120),
      tC = zC(2370),
      JC = zC(169),
      fC = zC(1104);
    const UC = 40,
      SC = 160;

    function PC(CC, FC) {
      return `"${(CC.length>FC?`${CC.slice(0,FC)}...`:CC).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function WC(CC) {
      return CC ? "yes" : "no"
    }

    function VC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (null === CC || void 0 === CC) return "none";
      if ("object" !== typeof CC) return `unreadable (${typeof CC})`;
      const wC = CC,
        cC = "number" === typeof wC.at ? wC.at : null,
        gC = ["browser " + (FC ? "this one" : "another"), null === cC ? "no time" : `set ${((zC-cC)/JC.l).toFixed(1)} h ago`, `losses ${"number"===typeof wC.losses?wC.losses:"unset (1)"}${null!==cC&&zC-cC<JC.h?", the last within a day":""}`, `first page ${"hidden"===wC.firstPage||"visible"===wC.firstPage?wC.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof wC.holdStep?wC.holdStep:"unset (1)"}${IC?" (not read on iOS: a kept loss holds its whole life)":""}`];
      if (void 0 !== wC.reason || void 0 !== wC.message) {
        const CC = "string" === typeof wC.reason ? PC(wC.reason, fC.d) : "no reason";
        gC.push(`cause ${CC} ${!0===wC.causeSent?"reported":"unreported"}`)
      }
      return gC.join(", ")
    }

    function aC(CC, FC) {
      if (null === CC || void 0 === CC) return "none";
      const {
        reason: zC,
        at: IC
      } = "object" === typeof CC ? CC : {}, wC = "number" === typeof IC ? `set ${((FC-IC)/JC.l).toFixed(1)} h ago` : "no time";
      return `${"string"===typeof zC?PC(zC,fC.d):"no reason"}, ${wC}`
    }

    function HC(CC, FC) {
      if (null === CC || void 0 === CC || "object" !== typeof CC) return "none";
      const zC = CC;
      return FC.map((CC => `${CC} ${"number"===typeof zC[CC]?zC[CC]:0}`)).join(", ")
    }

    function RC(CC) {
      var FC, zC;
      const IC = CC.storedRenderer;
      return [`loss holds ${WC(CC.lossHolds)}`, `stops packs ${WC(CC.lossStopsPack)}`, `any loss ${WC(CC.anyLoss)}`, `old intel ${WC(CC.oldIntelDriver)}`, `few wasm memories ${WC(CC.fewWasmMemories)}`, `default off for packs ${WC(CC.defaultOffForPacks)}`, `default off reason ${null!==(FC=CC.defaultOffReason)&&void 0!==FC?FC:"none"}`, `setting ${CC.setting?"on":"off"} (stored ${null===CC.settingStored?"unset":CC.settingStored?"on":"off"})`, `renderer url ${null===CC.urlRenderer?"none":PC(CC.urlRenderer,12)}, stored ${null===IC||void 0===IC?"none":PC(String(IC),12)}`, `old intel arm ${CC.oldIntelArm.arm} (seen ${WC(CC.oldIntelArm.seen)}, check ${null!==(zC=CC.oldIntelArm.check)&&void 0!==zC?zC:"none"})`].join(", ")
    }

    function OC(CC, FC) {
      return CC ? `stopping packs: iOS, ${null!==FC&&void 0!==FC?FC:1} losses in a row within a day` : "stopping packs"
    }

    function bC(CC, FC) {
      return null !== CC ? `failed: ${CC}` : null === FC ? "joined" : `joined without the pack: ${FC}`
    }

    function xC(CC) {
      var FC, zC, IC;
      return `pick (wasm): backend ${null!==(FC=CC.backend)&&void 0!==FC?FC:"none"}, webgpu fallback ${null!==(zC=CC.reason)&&void 0!==zC?zC:"none"}, from ${null!==(IC=CC.source)&&void 0!==IC?IC:"none"}, storage pull breaks ${WC(CC.storagePullBreaks)}; packs run ${WC("webgpu"===CC.backend&&"compatibility_mode"!==CC.reason)}, else ${CC.noWebGpu}`
    }

    function ZC(CC, FC, zC, IC) {
      var wC, cC, gC;
      if (null === CC) return "pick not seen";
      if ("off_after_loss" === CC.reason) {
        var yC;
        return `off after a loss, ${"pack"===CC.source?OC(zC,IC):`from ${null!==(yC=CC.source)&&void 0!==yC?yC:"none"}`}`
      }
      return "not_requested" === CC.reason ? `not requested, from ${null!==(gC=CC.source)&&void 0!==gC?gC:"none"} (setting ${FC.setting?"on":"off"})` : `${null!==(wC=CC.reason)&&void 0!==wC?wC:"none"}, from ${null!==(cC=CC.source)&&void 0!==cC?cC:"none"}`
    }

    function EC(CC, FC, zC) {
      return `pack ${null===CC?"(name not read)":PC(CC,UC)} ${FC}${null===zC?"":`, ${zC} variants`}`
    }

    function QC(CC, FC, zC) {
      return `loss (wasm): ${CC}${null===FC?"":` ${PC(FC,SC)}`}; ${zC}`
    }
    const DC = "shaderPack:failedWebGpuOff",
      uC = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const CC = !this.noPackSaid;
          return this.noPackSaid = !0, CC
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let qC = null,
      dC = 0;

    function hC(CC) {
      (0, tC.l)("webgpuloss", CC)
    }

    function TC() {
      return {
        lossHolds: (0, NC.y)(),
        lossStopsPack: (0, NC.J)(),
        anyLoss: (0, NC.k)(),
        oldIntelDriver: !0 === GC.k.getItem(vC.fb),
        oldIntelArm: {
          seen: (0, nC.r)(),
          arm: pC.d.old_intel_webgpu_v1,
          check: (0, nC.m)()
        },
        fewWasmMemories: (0, MC.d)(),
        defaultOffForPacks: wC.b.isWebGpuDefaultOff(),
        defaultOffReason: wC.b.webGpuDefaultOffReason(),
        settingStored: GC.k.getItem(IC.Lc),
        setting: wC.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: yC.currentUrl.getSearchParam(kC.e),
        storedRenderer: GC.k.getItem(kC.f)
      }
    }

    function BC(CC) {
      try {
        return "object" === typeof CC && null !== CC && CC.browser === (0, NC.j)()
      } catch {
        return !1
      }
    }

    function XC(CC) {
      return VC(CC, BC(CC), Date.now(), "ios" === (0, gC.getOperatingSystem)())
    }

    function mC() {
      const CC = (0, NC.p)().now;
      return "number" === typeof(null === CC || void 0 === CC ? void 0 : CC.losses) ? CC.losses : null
    }

    function LC() {
      const {
        atLoad: CC,
        now: FC,
        unreported: zC
      } = (0, NC.p)(), IC = JSON.stringify(CC) === JSON.stringify(FC) ? "Kp" : `now ${XC(FC)}`;
      hC(`load (wasm, os ${(0,gC.getOperatingSystem)()}): stored loss ${XC(CC)}; ${IC}; cause kept apart ${aC((0,iC.i)(),Date.now())}; unreported ${HC(zC,NC.g)}; webgpu_loss_page ${NC.C}`), hC(`load: ${RC(TC())}; pack expected ${(0,cC.c)(gC.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function lC(CC) {
      qC = CC, hC(xC(CC))
    }
    async function eC(CC) {
      var FC, IC, wC, cC, gC;
      const [{
        shaderPackPage: yC,
        harnessShaderPackMode: kC
      }, {
        getShaderPackPolicy: GC
      }, {
        packRunsIn: vC,
        pagePackRunsIn: pC
      }] = await Promise.all([zC.e(166).then((() => zC(42955))), zC.e(333).then((() => zC(54945))), zC.e(210).then((() => zC(55256)))]), nC = await yC.load();
      if ("none" === nC.status) return null;
      const MC = null !== (FC = kC()) && void 0 !== FC ? FC : GC(CC),
        NC = "active" === nC.status ? pC(nC.pack, MC) : vC(nC.variants, MC);
      return {
        text: `${"active"===nC.status?EC(nC.pack.name,void 0===nC.pack.builtIn?"active":`active (built in: ${nC.pack.builtIn})`,null!==(IC=null===(wC=nC.pack.variants)||void 0===wC?void 0:wC.length)&&void 0!==IC?IC:null):EC(null,`blocked (${nC.messageKey})`,null!==(cC=null===(gC=nC.variants)||void 0===gC?void 0:gC.length)&&void 0!==cC?cC:null)}; game policy ${MC}, runs in it ${NC?"yes":"no"}`,
        runs: NC
      }
    }
    async function sC(CC, FC, zC) {
      const IC = ++dC,
        wC = await eC(CC);
      if (null === wC) return void(uC.noPack() && hC(`join ${IC}: no shader pack on this page (further joins without one not logged)`));
      const cC = uC.join();
      if ("none" === cC) return;
      if ("cap" === cC) return void hC(`join ${IC}: further joins not logged`);
      const yC = bC(FC, zC),
        kC = (null !== FC && void 0 !== FC ? FC : zC) === DC ? `; cause: ${ZC(qC,TC(),"ios"===(0,gC.getOperatingSystem)(),mC())}` : "";
      "outcome" !== cC ? (hC(`join ${IC}: ${wC.text}`), wC.runs && (hC(`join ${IC}: needs WebGPU; ${null===qC?"pick not seen":xC(qC)}`), hC(`join ${IC}: ${RC(TC())}`)), hC(`join ${IC}: ${yC}${kC}`)) : hC(`join ${IC}: ${yC}${kC}`)
    }

    function jC(CC, FC) {
      const zC = uC.loss();
      if ("none" === zC) return;
      if ("cap" === zC) return void hC("further losses not logged");
      const IC = TC();
      hC(QC(CC, FC, `stored ${XC((0,NC.p)().now)}; holds ${IC.lossHolds?"yes":"no"}, stops packs ${IC.lossStopsPack?"yes":"no"}`))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);