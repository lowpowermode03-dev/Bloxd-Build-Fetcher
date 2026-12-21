export const id = 94;
export const ids = [94];
export const modules = {
  41617: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      noteJsEngine: () => wE,
      noteJsJoin: () => nE,
      noteWasmJoin: () => VE,
      noteWasmPick: () => GE,
      noteWebGpuLoss: () => YE,
      startWebGpuLossDebug: () => FE
    });
    var uE = XE(452),
      OE = XE(25),
      pE = XE(5722),
      lE = XE(5774),
      UE = XE(129),
      DE = XE(140),
      qE = XE(41273),
      CE = XE(51),
      IE = XE(803),
      cE = XE(831),
      LE = XE(826),
      ME = XE(1040),
      eE = XE(1048),
      AE = XE(1065),
      PE = XE(1726),
      oE = XE(460),
      JE = XE(1056),
      TE = XE(38722);
    const yE = 40,
      bE = 160;

    function HE(EE, mE) {
      return `"${(EE.length>mE?`${EE.slice(0,mE)}...`:EE).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function hE(EE) {
      return EE ? "yes" : "no"
    }

    function jE(EE) {
      var mE, XE;
      const uE = EE.storedRenderer;
      return [`loss holds ${hE(EE.lossHolds)}`, `stops packs ${hE(EE.lossStopsPack)}`, `any loss ${hE(EE.anyLoss)}`, `old intel ${hE(EE.oldIntelDriver)}`, `few wasm memories ${hE(EE.fewWasmMemories)}`, `default off for packs ${hE(EE.defaultOffForPacks)}`, `default off reason ${null!==(mE=EE.defaultOffReason)&&void 0!==mE?mE:"none"}`, `setting ${EE.setting?"on":"off"} (stored ${null===EE.settingStored?"unset":EE.settingStored?"on":"off"})`, `renderer url ${null===EE.urlRenderer?"none":HE(EE.urlRenderer,12)}, stored ${null===uE||void 0===uE?"none":HE(String(uE),12)}`, `old intel arm ${EE.oldIntelArm.arm} (seen ${hE(EE.oldIntelArm.seen)}, check ${null!==(XE=EE.oldIntelArm.check)&&void 0!==XE?XE:"none"})`].join(", ")
    }

    function zE(EE) {
      if (null === EE) return "no renderer settled";
      const {
        requested: mE,
        choice: XE,
        source: uE,
        fallbackReason: OE
      } = EE;
      return `renderer requested ${mE}, runs ${XE}, from ${uE}${null===OE?"":`, fell back: ${HE(OE,80)}`}`
    }

    function QE(EE, mE) {
      return EE ? `stopping packs: iOS, ${null!==mE&&void 0!==mE?mE:1} losses in a row within a day` : "stopping packs"
    }

    function SE(EE) {
      var mE, XE, uE;
      return `pick (wasm): backend ${null!==(mE=EE.backend)&&void 0!==mE?mE:"none"}, webgpu fallback ${null!==(XE=EE.reason)&&void 0!==XE?XE:"none"}, from ${null!==(uE=EE.source)&&void 0!==uE?uE:"none"}, storage pull breaks ${hE(EE.storagePullBreaks)}; packs run ${hE("webgpu"===EE.backend)}, else ${EE.noWebGpu}`
    }

    function iE(EE, mE, XE) {
      return `pack ${null===EE?"(name not read)":HE(EE,yE)} ${mE}${null===XE?"":`, ${XE} variants`}`
    }
    const sE = "shaderPack:failedWebGpuOff",
      RE = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const EE = !this.noPackSaid;
          return this.noPackSaid = !0, EE
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let BE = null,
      fE = null,
      KE = 0;

    function gE(EE) {
      (0, PE.f)("webgpuloss", EE)
    }

    function WE() {
      return {
        lossHolds: (0, eE.E)(),
        lossStopsPack: (0, eE.P)(),
        anyLoss: (0, eE.j)(),
        oldIntelDriver: !0 === CE.f.getItem(IE.K),
        oldIntelArm: {
          seen: (0, LE.q)(),
          arm: cE.b.old_intel_webgpu_v1,
          check: (0, LE.o)()
        },
        fewWasmMemories: (0, ME.d)(),
        defaultOffForPacks: OE.e.isWebGpuDefaultOff(),
        defaultOffReason: OE.e.webGpuDefaultOffReason(),
        settingStored: CE.f.getItem(uE.Sc),
        setting: OE.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: DE.currentUrl.getSearchParam(qE.c),
        storedRenderer: CE.f.getItem(qE.f)
      }
    }

    function xE(EE) {
      return function(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === EE || void 0 === EE) return "none";
        if ("object" !== typeof EE) return `unreadable (${typeof EE})`;
        const OE = EE,
          pE = "number" === typeof OE.at ? OE.at : null,
          lE = ["browser " + (mE ? "this one" : "another"), null === pE ? "no time" : `set ${((XE-pE)/oE.g).toFixed(1)} h ago`, `losses ${"number"===typeof OE.losses?OE.losses:"unset (1)"}${null!==pE&&XE-pE<oE.f?", the last within a day":""}`, `first page ${"hidden"===OE.firstPage||"visible"===OE.firstPage?OE.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof OE.holdStep?OE.holdStep:"unset (1)"}${uE?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== OE.reason || void 0 !== OE.message) {
          const EE = "string" === typeof OE.reason ? HE(OE.reason, JE.c) : "no reason";
          lE.push(`cause ${EE} ${!0===OE.causeSent?"reported":"unreported"}`)
        }
        return lE.join(", ")
      }(EE, function(EE) {
        try {
          return "object" === typeof EE && null !== EE && EE.browser === (0, eE.h)()
        } catch {
          return !1
        }
      }(EE), Date.now(), "ios" === (0, UE.getOperatingSystem)())
    }

    function NE() {
      const EE = (0, eE.s)().now;
      return "number" === typeof(null === EE || void 0 === EE ? void 0 : EE.losses) ? EE.losses : null
    }

    function FE() {
      const {
        atLoad: EE,
        now: mE,
        unreported: XE
      } = (0, eE.s)(), uE = JSON.stringify(EE) === JSON.stringify(mE) ? "II" : `now ${xE(mE)}`;
      gE(`load (wasm, os ${(0,UE.getOperatingSystem)()}): stored loss ${xE(EE)}; ${uE}; cause kept apart ${function(EE,mE){if(null===EE||void 0===EE)return"none";const{reason:XE,at:uE}="object"===typeof EE?EE:{},OE="number"===typeof uE?`
        set $ {
          ((mE - uE) / oE.g).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof XE ? HE(XE, JE.c) : "no reason"
        }, $ {
          OE
        }
        `}((0,AE.h)(),Date.now())}; unreported ${function(EE,mE){if(null===EE||void 0===EE||"object"!==typeof EE)return"none";const XE=EE;return mE.map((EE=>`${EE} ${"number"===typeof XE[EE]?XE[EE]:0}`)).join(", ")}(XE,eE.e)}; webgpu_loss_page ${eE.H}`), gE(`load: ${jE(WE())}; pack expected ${(0,lE.f)(UE.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function wE(EE) {
      BE = EE, gE(function(EE, mE, XE) {
        const uE = EE.setting ? "the setting is on" : (0, TE.e)(EE.packActive, EE.defaultOffForPacks) ? "the pack forces it" : EE.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${hE(EE.useWebGpu)} (${uE}); ${zE(mE)}; webgpu fallback ${null!==XE&&void 0!==XE?XE:"unset"}`
      }(EE, (0, pE.d)(), (0, UE.getWebGpuFallbackReason)()))
    }

    function GE(EE) {
      fE = EE, gE(SE(EE))
    }
    async function vE(EE, mE, uE, OE) {
      const pE = ++KE,
        lE = await async function(EE) {
          var mE, uE, OE, pE, lE;
          const [{
            shaderPackPage: UE,
            harnessShaderPackMode: DE
          }, {
            getShaderPackPolicy: qE
          }, {
            packRunsIn: CE,
            pagePackRunsIn: IE
          }] = await Promise.all([Promise.resolve().then((() => XE(5726))), XE.e(317).then((() => XE(53619))), XE.e(190).then((() => XE(53932)))]), cE = await UE.load();
          if ("none" === cE.status) return null;
          const LE = null !== (mE = DE()) && void 0 !== mE ? mE : qE(EE),
            ME = "active" === cE.status ? IE(cE.pack, LE) : CE(cE.variants, LE);
          return {
            text: `${"active"===cE.status?iE(cE.pack.name,void 0===cE.pack.builtIn?"active":`active (built in: ${cE.pack.builtIn})`,null!==(uE=null===(OE=cE.pack.variants)||void 0===OE?void 0:OE.length)&&void 0!==uE?uE:null):iE(null,`blocked (${cE.messageKey})`,null!==(pE=null===(lE=cE.variants)||void 0===lE?void 0:lE.length)&&void 0!==pE?pE:null)}; game policy ${LE}, runs in it ${ME?"yes":"no"}`,
            runs: ME
          }
        }(EE);
      if (null === lE) return void(RE.noPack() && gE(`join ${pE}: no shader pack on this page (further joins without one not logged)`));
      const UE = RE.join();
      if ("none" === UE) return;
      if ("cap" === UE) return void gE(`join ${pE}: further joins not logged`);
      const DE = function(EE) {
          switch (EE.status) {
            case "ok":
              return void 0 === EE.couldntRun ? "joined" : `joined without the pack: ${EE.couldntRun}`;
            case "zu":
              return "zu";
            case "failed":
              return `failed: ${EE.messageKey}`
          }
        }(mE),
        qE = ("ok" === mE.status ? mE.couldntRun : "failed" === mE.status ? mE.messageKey : void 0) === sE ? `; cause: ${OE()}` : "";
      "outcome" !== UE ? (gE(`join ${pE}: ${lE.text}`), lE.runs && (gE(`join ${pE}: needs WebGPU; ${uE()}`), gE(`join ${pE}: ${jE(WE())}`)), gE(`join ${pE}: ${DE}${qE}`)) : gE(`join ${pE}: ${DE}${qE}`)
    }

    function nE(EE, mE, XE) {
      var uE;
      const OE = null !== (uE = null === mE || void 0 === mE ? void 0 : mE.isRunning()) && void 0 !== uE && uE;
      return vE(EE, XE, (() => `Lite runtime ${null===mE?"no":"yes, running "+(OE?"yes":"no")}; ${zE((0,pE.d)())}`), (() => function(EE, mE, XE, uE) {
        if (null === EE) return "engine choice not seen";
        if (!EE.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (mE.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, TE.e)(EE.packActive, EE.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!mE.lossStopsPack) return (mE.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${QE(XE,uE)}`
      }(BE, WE(), "ios" === (0, UE.getOperatingSystem)(), NE())))
    }

    function VE(EE, mE, XE) {
      return vE(EE, null !== mE ? {
        status: "failed",
        messageKey: mE
      } : {
        status: "ok",
        couldntRun: null !== XE && void 0 !== XE ? XE : void 0
      }, (() => null === fE ? "pick not seen" : SE(fE)), (() => function(EE, mE, XE, uE) {
        var OE, pE, lE, UE;
        return null === EE ? "pick not seen" : "off_after_loss" === EE.reason ? `off after a loss, ${"pack"===EE.source?QE(XE,uE):`from ${null!==(UE=EE.source)&&void 0!==UE?UE:"none"}`}` : "not_requested" === EE.reason ? `not requested, from ${null!==(lE=EE.source)&&void 0!==lE?lE:"none"} (setting ${mE.setting?"on":"off"})` : `${null!==(OE=EE.reason)&&void 0!==OE?OE:"none"}, from ${null!==(pE=EE.source)&&void 0!==pE?pE:"none"}`
      }(fE, WE(), "ios" === (0, UE.getOperatingSystem)(), NE())))
    }

    function YE(EE, mE, XE) {
      const uE = RE.loss();
      if ("none" === uE) return;
      if ("cap" === uE) return void gE("further losses not logged");
      const OE = WE();
      gE(function(EE, mE, XE, uE) {
        return `loss (${EE}): ${mE}${null===XE?"":` ${HE(XE,bE)}`}; ${uE}`
      }(EE, mE, XE, `stored ${xE((0,eE.s)().now)}; holds ${OE.lossHolds?"yes":"no"}, stops packs ${OE.lossStopsPack?"yes":"no"}`))
    }
  },
  38722: (EE, mE, XE) => {
    function uE(EE, mE) {
      return EE && !mE
    }
    XE.d(mE, {
      e: () => uE
    })
  },
  41273: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      f: () => OE
    });
    const uE = "renderer",
      OE = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);