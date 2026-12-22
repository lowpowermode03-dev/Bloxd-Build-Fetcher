export const id = 94;
export const ids = [94];
export const modules = {
  42013: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      noteWasmJoin: () => jI,
      noteWasmPick: () => NI,
      noteWebGpuLoss: () => QI,
      startWebGpuLossDebug: () => MI
    });
    var AI = eI(435),
      XI = eI(26),
      aI = eI(5691),
      KI = eI(121),
      SI = eI(131),
      fI = eI(41655),
      GI = eI(42),
      uI = eI(769),
      yI = eI(791),
      TI = eI(787),
      HI = eI(977),
      vI = eI(986),
      cI = eI(1008),
      JI = eI(1615),
      BI = eI(441),
      hI = eI(996);
    const pI = 40,
      zI = 160;

    function dI(II, LI) {
      return `"${(II.length>LI?`${II.slice(0,LI)}...`:II).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function CI(II) {
      return II ? "yes" : "no"
    }

    function wI(II) {
      var LI, eI;
      const AI = II.storedRenderer;
      return [`loss holds ${CI(II.lossHolds)}`, `stops packs ${CI(II.lossStopsPack)}`, `any loss ${CI(II.anyLoss)}`, `old intel ${CI(II.oldIntelDriver)}`, `few wasm memories ${CI(II.fewWasmMemories)}`, `default off for packs ${CI(II.defaultOffForPacks)}`, `default off reason ${null!==(LI=II.defaultOffReason)&&void 0!==LI?LI:"none"}`, `setting ${II.setting?"on":"off"} (stored ${null===II.settingStored?"unset":II.settingStored?"on":"off"})`, `renderer url ${null===II.urlRenderer?"none":dI(II.urlRenderer,12)}, stored ${null===AI||void 0===AI?"none":dI(String(AI),12)}`, `old intel arm ${II.oldIntelArm.arm} (seen ${CI(II.oldIntelArm.seen)}, check ${null!==(eI=II.oldIntelArm.check)&&void 0!==eI?eI:"none"})`].join(", ")
    }

    function mI(II) {
      var LI, eI, AI;
      return `pick (wasm): backend ${null!==(LI=II.backend)&&void 0!==LI?LI:"none"}, webgpu fallback ${null!==(eI=II.reason)&&void 0!==eI?eI:"none"}, from ${null!==(AI=II.source)&&void 0!==AI?AI:"none"}, storage pull breaks ${CI(II.storagePullBreaks)}; packs run ${CI("webgpu"===II.backend)}, else ${II.noWebGpu}`
    }

    function UI(II, LI, eI) {
      return `pack ${null===II?"(name not read)":dI(II,pI)} ${LI}${null===eI?"":`, ${eI} variants`}`
    }
    const sI = "shaderPack:failedWebGpuOff",
      WI = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const II = !this.noPackSaid;
          return this.noPackSaid = !0, II
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let FI = null,
      lI = 0;

    function nI(II) {
      (0, JI.l)("webgpuloss", II)
    }

    function DI() {
      return {
        lossHolds: (0, vI.z)(),
        lossStopsPack: (0, vI.I)(),
        anyLoss: (0, vI.i)(),
        oldIntelDriver: !0 === GI.g.getItem(uI.I),
        oldIntelArm: {
          seen: (0, TI.t)(),
          arm: yI.b.old_intel_webgpu_v1,
          check: (0, TI.m)()
        },
        fewWasmMemories: (0, HI.b)(),
        defaultOffForPacks: XI.e.isWebGpuDefaultOff(),
        defaultOffReason: XI.e.webGpuDefaultOffReason(),
        settingStored: GI.g.getItem(AI.Yc),
        setting: XI.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: SI.currentUrl.getSearchParam(fI.b),
        storedRenderer: GI.g.getItem(fI.c)
      }
    }

    function OI(II) {
      return function(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === II || void 0 === II) return "none";
        if ("object" !== typeof II) return `unreadable (${typeof II})`;
        const XI = II,
          aI = "number" === typeof XI.at ? XI.at : null,
          KI = ["browser " + (LI ? "this one" : "another"), null === aI ? "no time" : `set ${((eI-aI)/BI.g).toFixed(1)} h ago`, `losses ${"number"===typeof XI.losses?XI.losses:"unset (1)"}${null!==aI&&eI-aI<BI.f?", the last within a day":""}`, `first page ${"hidden"===XI.firstPage||"visible"===XI.firstPage?XI.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof XI.holdStep?XI.holdStep:"unset (1)"}${AI?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== XI.reason || void 0 !== XI.message) {
          const II = "string" === typeof XI.reason ? dI(XI.reason, hI.b) : "no reason";
          KI.push(`cause ${II} ${!0===XI.causeSent?"reported":"unreported"}`)
        }
        return KI.join(", ")
      }(II, function(II) {
        try {
          return "object" === typeof II && null !== II && II.browser === (0, vI.g)()
        } catch {
          return !1
        }
      }(II), Date.now(), "ios" === (0, KI.getOperatingSystem)())
    }

    function MI() {
      const {
        atLoad: II,
        now: LI,
        unreported: eI
      } = (0, vI.p)(), AI = JSON.stringify(II) === JSON.stringify(LI) ? "my" : `now ${OI(LI)}`;
      nI(`load (wasm, os ${(0,KI.getOperatingSystem)()}): stored loss ${OI(II)}; ${AI}; cause kept apart ${function(II,LI){if(null===II||void 0===II)return"none";const{reason:eI,at:AI}="object"===typeof II?II:{},XI="number"===typeof AI?`
        set $ {
          ((LI - AI) / BI.g).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof eI ? dI(eI, hI.b) : "no reason"
        }, $ {
          XI
        }
        `}((0,cI.g)(),Date.now())}; unreported ${function(II,LI){if(null===II||void 0===II||"object"!==typeof II)return"none";const eI=II;return LI.map((II=>`${II} ${"number"===typeof eI[II]?eI[II]:0}`)).join(", ")}(eI,vI.d)}; webgpu_loss_page ${vI.B}`), nI(`load: ${wI(DI())}; pack expected ${(0,aI.g)(KI.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function NI(II) {
      FI = II, nI(mI(II))
    }
    async function ZI(II, LI, AI, XI) {
      const aI = ++lI,
        KI = await async function(II) {
          var LI, AI, XI, aI, KI;
          const [{
            shaderPackPage: SI,
            harnessShaderPackMode: fI
          }, {
            getShaderPackPolicy: GI
          }, {
            packRunsIn: uI,
            pagePackRunsIn: yI
          }] = await Promise.all([eI.e(162).then((() => eI(42080))), eI.e(324).then((() => eI(54275))), eI.e(204).then((() => eI(54586)))]), TI = await SI.load();
          if ("none" === TI.status) return null;
          const HI = null !== (LI = fI()) && void 0 !== LI ? LI : GI(II),
            vI = "active" === TI.status ? yI(TI.pack, HI) : uI(TI.variants, HI);
          return {
            text: `${"active"===TI.status?UI(TI.pack.name,void 0===TI.pack.builtIn?"active":`active (built in: ${TI.pack.builtIn})`,null!==(AI=null===(XI=TI.pack.variants)||void 0===XI?void 0:XI.length)&&void 0!==AI?AI:null):UI(null,`blocked (${TI.messageKey})`,null!==(aI=null===(KI=TI.variants)||void 0===KI?void 0:KI.length)&&void 0!==aI?aI:null)}; game policy ${HI}, runs in it ${vI?"yes":"no"}`,
            runs: vI
          }
        }(II);
      if (null === KI) return void(WI.noPack() && nI(`join ${aI}: no shader pack on this page (further joins without one not logged)`));
      const SI = WI.join();
      if ("none" === SI) return;
      if ("cap" === SI) return void nI(`join ${aI}: further joins not logged`);
      const fI = function(II) {
          switch (II.status) {
            case "ok":
              return void 0 === II.couldntRun ? "joined" : `joined without the pack: ${II.couldntRun}`;
            case "VL":
              return "VL";
            case "failed":
              return `failed: ${II.messageKey}`
          }
        }(LI),
        GI = ("ok" === LI.status ? LI.couldntRun : "failed" === LI.status ? LI.messageKey : void 0) === sI ? `; cause: ${XI()}` : "";
      "outcome" !== SI ? (nI(`join ${aI}: ${KI.text}`), KI.runs && (nI(`join ${aI}: needs WebGPU; ${AI()}`), nI(`join ${aI}: ${wI(DI())}`)), nI(`join ${aI}: ${fI}${GI}`)) : nI(`join ${aI}: ${fI}${GI}`)
    }

    function jI(II, LI, eI) {
      return ZI(II, null !== LI ? {
        status: "failed",
        messageKey: LI
      } : {
        status: "ok",
        couldntRun: null !== eI && void 0 !== eI ? eI : void 0
      }, (() => null === FI ? "pick not seen" : mI(FI)), (() => function(II, LI, eI, AI) {
        var XI, aI, KI, SI;
        return null === II ? "pick not seen" : "off_after_loss" === II.reason ? `off after a loss, ${"pack"===II.source?function(II,LI){return II?`stopping packs: iOS, ${null!==LI&&void 0!==LI?LI:1} losses in a row within a day`:"stopping packs"}(eI,AI):`
        from $ {
          null !== (SI = II.source) && void 0 !== SI ? SI : "none"
        }
        `}`: "not_requested" === II.reason ? `not requested, from ${null!==(KI=II.source)&&void 0!==KI?KI:"none"} (setting ${LI.setting?"on":"off"})` : `${null!==(XI=II.reason)&&void 0!==XI?XI:"none"}, from ${null!==(aI=II.source)&&void 0!==aI?aI:"none"}`
      }(FI, DI(), "ios" === (0, KI.getOperatingSystem)(), function() {
        const II = (0, vI.p)().now;
        return "number" === typeof(null === II || void 0 === II ? void 0 : II.losses) ? II.losses : null
      }())))
    }

    function QI(II, LI, eI) {
      const AI = WI.loss();
      if ("none" === AI) return;
      if ("cap" === AI) return void nI("further losses not logged");
      const XI = DI();
      nI(function(II, LI, eI, AI) {
        return `loss (${II}): ${LI}${null===eI?"":` ${dI(eI,zI)}`}; ${AI}`
      }(II, LI, eI, `stored ${OI((0,vI.p)().now)}; holds ${XI.lossHolds?"yes":"no"}, stops packs ${XI.lossStopsPack?"yes":"no"}`))
    }
  },
  41655: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      c: () => XI
    });
    const AI = "renderer",
      XI = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);