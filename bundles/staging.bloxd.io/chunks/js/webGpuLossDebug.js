export const id = 94;
export const ids = [94];
export const modules = {
  42136: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      noteWasmJoin: () => cF,
      noteWasmPick: () => WF,
      noteWebGpuLoss: () => mF,
      startWebGpuLossDebug: () => DF
    });
    var EF = yF(430),
      VF = yF(15),
      UF = yF(5824),
      ZF = yF(104),
      pF = yF(113),
      uF = yF(41752),
      HF = yF(36),
      NF = yF(740),
      rF = yF(761),
      AF = yF(752),
      CF = yF(952),
      JF = yF(965),
      GF = yF(976),
      eF = yF(1669),
      bF = yF(439),
      vF = yF(970);
    const QF = 40,
      MF = 160;

    function wF(FF, LF) {
      return `"${(FF.length>LF?`${FF.slice(0,LF)}...`:FF).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function aF(FF) {
      return FF ? "yes" : "no"
    }

    function RF(FF) {
      var LF, yF;
      const EF = FF.storedRenderer;
      return [`loss holds ${aF(FF.lossHolds)}`, `stops packs ${aF(FF.lossStopsPack)}`, `any loss ${aF(FF.anyLoss)}`, `old intel ${aF(FF.oldIntelDriver)}`, `few wasm memories ${aF(FF.fewWasmMemories)}`, `default off for packs ${aF(FF.defaultOffForPacks)}`, `default off reason ${null!==(LF=FF.defaultOffReason)&&void 0!==LF?LF:"none"}`, `setting ${FF.setting?"on":"off"} (stored ${null===FF.settingStored?"unset":FF.settingStored?"on":"off"})`, `renderer url ${null===FF.urlRenderer?"none":wF(FF.urlRenderer,12)}, stored ${null===EF||void 0===EF?"none":wF(String(EF),12)}`, `old intel arm ${FF.oldIntelArm.arm} (seen ${aF(FF.oldIntelArm.seen)}, check ${null!==(yF=FF.oldIntelArm.check)&&void 0!==yF?yF:"none"})`].join(", ")
    }

    function qF(FF) {
      var LF, yF, EF;
      return `pick (wasm): backend ${null!==(LF=FF.backend)&&void 0!==LF?LF:"none"}, webgpu fallback ${null!==(yF=FF.reason)&&void 0!==yF?yF:"none"}, from ${null!==(EF=FF.source)&&void 0!==EF?EF:"none"}, storage pull breaks ${aF(FF.storagePullBreaks)}; packs run ${aF("webgpu"===FF.backend)}, else ${FF.noWebGpu}`
    }

    function gF(FF, LF, yF) {
      return `pack ${null===FF?"(name not read)":wF(FF,QF)} ${LF}${null===yF?"":`, ${yF} variants`}`
    }
    const fF = "shaderPack:failedWebGpuOff",
      tF = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const FF = !this.noPackSaid;
          return this.noPackSaid = !0, FF
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let XF = null,
      kF = 0;

    function PF(FF) {
      (0, eF.i)("webgpuloss", FF)
    }

    function nF() {
      return {
        lossHolds: (0, JF.A)(),
        lossStopsPack: (0, JF.G)(),
        anyLoss: (0, JF.i)(),
        oldIntelDriver: !0 === HF.g.getItem(NF.H),
        oldIntelArm: {
          seen: (0, AF.p)(),
          arm: rF.e.old_intel_webgpu_v1,
          check: (0, AF.j)()
        },
        fewWasmMemories: (0, CF.c)(),
        defaultOffForPacks: VF.b.isWebGpuDefaultOff(),
        defaultOffReason: VF.b.webGpuDefaultOffReason(),
        settingStored: HF.g.getItem(EF.Lc),
        setting: VF.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: pF.currentUrl.getSearchParam(uF.b),
        storedRenderer: HF.g.getItem(uF.d)
      }
    }

    function IF(FF) {
      return function(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === FF || void 0 === FF) return "none";
        if ("object" !== typeof FF) return `unreadable (${typeof FF})`;
        const VF = FF,
          UF = "number" === typeof VF.at ? VF.at : null,
          ZF = ["browser " + (LF ? "this one" : "another"), null === UF ? "no time" : `set ${((yF-UF)/bF.i).toFixed(1)} h ago`, `losses ${"number"===typeof VF.losses?VF.losses:"unset (1)"}${null!==UF&&yF-UF<bF.e?", the last within a day":""}`, `first page ${"hidden"===VF.firstPage||"visible"===VF.firstPage?VF.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof VF.holdStep?VF.holdStep:"unset (1)"}${EF?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== VF.reason || void 0 !== VF.message) {
          const FF = "string" === typeof VF.reason ? wF(VF.reason, vF.c) : "no reason";
          ZF.push(`cause ${FF} ${!0===VF.causeSent?"reported":"unreported"}`)
        }
        return ZF.join(", ")
      }(FF, function(FF) {
        try {
          return "object" === typeof FF && null !== FF && FF.browser === (0, JF.e)()
        } catch {
          return !1
        }
      }(FF), Date.now(), "ios" === (0, ZF.getOperatingSystem)())
    }

    function DF() {
      const {
        atLoad: FF,
        now: LF,
        unreported: yF
      } = (0, JF.p)(), EF = JSON.stringify(FF) === JSON.stringify(LF) ? "Ar" : `now ${IF(LF)}`;
      PF(`load (wasm, os ${(0,ZF.getOperatingSystem)()}): stored loss ${IF(FF)}; ${EF}; cause kept apart ${function(FF,LF){if(null===FF||void 0===FF)return"none";const{reason:yF,at:EF}="object"===typeof FF?FF:{},VF="number"===typeof EF?`
        set $ {
          ((LF - EF) / bF.i).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof yF ? wF(yF, vF.c) : "no reason"
        }, $ {
          VF
        }
        `}((0,GF.j)(),Date.now())}; unreported ${function(FF,LF){if(null===FF||void 0===FF||"object"!==typeof FF)return"none";const yF=FF;return LF.map((FF=>`${FF} ${"number"===typeof yF[FF]?yF[FF]:0}`)).join(", ")}(yF,JF.d)}; webgpu_loss_page ${JF.B}`), PF(`load: ${RF(nF())}; pack expected ${(0,UF.e)(ZF.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function WF(FF) {
      XF = FF, PF(qF(FF))
    }
    async function KF(FF, LF, EF, VF) {
      const UF = ++kF,
        ZF = await async function(FF) {
          var LF, EF, VF, UF, ZF;
          const [{
            shaderPackPage: pF,
            harnessShaderPackMode: uF
          }, {
            getShaderPackPolicy: HF
          }, {
            packRunsIn: NF,
            pagePackRunsIn: rF
          }] = await Promise.all([yF.e(162).then((() => yF(42202))), yF.e(324).then((() => yF(54251))), yF.e(204).then((() => yF(54525)))]), AF = await pF.load();
          if ("none" === AF.status) return null;
          const CF = null !== (LF = uF()) && void 0 !== LF ? LF : HF(FF),
            JF = "active" === AF.status ? rF(AF.pack, CF) : NF(AF.variants, CF);
          return {
            text: `${"active"===AF.status?gF(AF.pack.name,void 0===AF.pack.builtIn?"active":`active (built in: ${AF.pack.builtIn})`,null!==(EF=null===(VF=AF.pack.variants)||void 0===VF?void 0:VF.length)&&void 0!==EF?EF:null):gF(null,`blocked (${AF.messageKey})`,null!==(UF=null===(ZF=AF.variants)||void 0===ZF?void 0:ZF.length)&&void 0!==UF?UF:null)}; game policy ${CF}, runs in it ${JF?"yes":"no"}`,
            runs: JF
          }
        }(FF);
      if (null === ZF) return void(tF.noPack() && PF(`join ${UF}: no shader pack on this page (further joins without one not logged)`));
      const pF = tF.join();
      if ("none" === pF) return;
      if ("cap" === pF) return void PF(`join ${UF}: further joins not logged`);
      const uF = function(FF) {
          switch (FF.status) {
            case "ok":
              return void 0 === FF.couldntRun ? "joined" : `joined without the pack: ${FF.couldntRun}`;
            case "hL":
              return "hL";
            case "failed":
              return `failed: ${FF.messageKey}`
          }
        }(LF),
        HF = ("ok" === LF.status ? LF.couldntRun : "failed" === LF.status ? LF.messageKey : void 0) === fF ? `; cause: ${VF()}` : "";
      "outcome" !== pF ? (PF(`join ${UF}: ${ZF.text}`), ZF.runs && (PF(`join ${UF}: needs WebGPU; ${EF()}`), PF(`join ${UF}: ${RF(nF())}`)), PF(`join ${UF}: ${uF}${HF}`)) : PF(`join ${UF}: ${uF}${HF}`)
    }

    function cF(FF, LF, yF) {
      return KF(FF, null !== LF ? {
        status: "failed",
        messageKey: LF
      } : {
        status: "ok",
        couldntRun: null !== yF && void 0 !== yF ? yF : void 0
      }, (() => null === XF ? "pick not seen" : qF(XF)), (() => function(FF, LF, yF, EF) {
        var VF, UF, ZF, pF;
        return null === FF ? "pick not seen" : "off_after_loss" === FF.reason ? `off after a loss, ${"pack"===FF.source?function(FF,LF){return FF?`stopping packs: iOS, ${null!==LF&&void 0!==LF?LF:1} losses in a row within a day`:"stopping packs"}(yF,EF):`
        from $ {
          null !== (pF = FF.source) && void 0 !== pF ? pF : "none"
        }
        `}`: "not_requested" === FF.reason ? `not requested, from ${null!==(ZF=FF.source)&&void 0!==ZF?ZF:"none"} (setting ${LF.setting?"on":"off"})` : `${null!==(VF=FF.reason)&&void 0!==VF?VF:"none"}, from ${null!==(UF=FF.source)&&void 0!==UF?UF:"none"}`
      }(XF, nF(), "ios" === (0, ZF.getOperatingSystem)(), function() {
        const FF = (0, JF.p)().now;
        return "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.losses) ? FF.losses : null
      }())))
    }

    function mF(FF, LF, yF) {
      const EF = tF.loss();
      if ("none" === EF) return;
      if ("cap" === EF) return void PF("further losses not logged");
      const VF = nF();
      PF(function(FF, LF, yF, EF) {
        return `loss (${FF}): ${LF}${null===yF?"":` ${wF(yF,MF)}`}; ${EF}`
      }(FF, LF, yF, `stored ${IF((0,JF.p)().now)}; holds ${VF.lossHolds?"yes":"no"}, stops packs ${VF.lossStopsPack?"yes":"no"}`))
    }
  },
  41752: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      d: () => VF
    });
    const EF = "renderer",
      VF = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);