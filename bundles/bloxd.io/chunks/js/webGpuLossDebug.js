export const id = 96;
export const ids = [96];
export const modules = {
  42673: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      noteWasmJoin: () => qw,
      noteWasmPick: () => hw,
      noteWebGpuLoss: () => uw,
      startWebGpuLossDebug: () => jw
    });
    var sw = xw(486),
      Kw = xw(14),
      ow = xw(6396),
      vw = xw(106),
      Ow = xw(113),
      Ww = xw(1074),
      Sw = xw(30),
      Cw = xw(842),
      Hw = xw(858),
      bw = xw(855),
      mw = xw(1049),
      Dw = xw(1061),
      Yw = xw(1089),
      tw = xw(2482),
      Mw = xw(161),
      nw = xw(1079);
    const Vw = 40,
      Iw = 160;

    function Nw(ww, dw) {
      return `"${(ww.length>dw?`${ww.slice(0,dw)}...`:ww).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Pw(ww) {
      return ww ? "yes" : "no"
    }

    function yw(ww) {
      var dw, xw;
      const sw = ww.storedRenderer;
      return [`loss holds ${Pw(ww.lossHolds)}`, `stops packs ${Pw(ww.lossStopsPack)}`, `any loss ${Pw(ww.anyLoss)}`, `old intel ${Pw(ww.oldIntelDriver)}`, `few wasm memories ${Pw(ww.fewWasmMemories)}`, `default off for packs ${Pw(ww.defaultOffForPacks)}`, `default off reason ${null!==(dw=ww.defaultOffReason)&&void 0!==dw?dw:"none"}`, `setting ${ww.setting?"on":"off"} (stored ${null===ww.settingStored?"unset":ww.settingStored?"on":"off"})`, `renderer url ${null===ww.urlRenderer?"none":Nw(ww.urlRenderer,12)}, stored ${null===sw||void 0===sw?"none":Nw(String(sw),12)}`, `old intel arm ${ww.oldIntelArm.arm} (seen ${Pw(ww.oldIntelArm.seen)}, check ${null!==(xw=ww.oldIntelArm.check)&&void 0!==xw?xw:"none"})`].join(", ")
    }

    function Ew(ww) {
      var dw, xw, sw;
      return `pick (wasm): backend ${null!==(dw=ww.backend)&&void 0!==dw?dw:"none"}, webgpu fallback ${null!==(xw=ww.reason)&&void 0!==xw?xw:"none"}, from ${null!==(sw=ww.source)&&void 0!==sw?sw:"none"}, storage pull breaks ${Pw(ww.storagePullBreaks)}; packs run ${Pw("webgpu"===ww.backend&&"compatibility_mode"!==ww.reason)}, else ${ww.noWebGpu}`
    }

    function fw(ww, dw, xw) {
      return `pack ${null===ww?"(name not read)":Nw(ww,Vw)} ${dw}${null===xw?"":`, ${xw} variants`}`
    }
    const Jw = "shaderPack:failedWebGpuOff",
      pw = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ww = !this.noPackSaid;
          return this.noPackSaid = !0, ww
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Tw = null,
      Uw = 0;

    function iw(ww) {
      (0, tw.h)("webgpuloss", ww)
    }

    function aw() {
      return {
        lossHolds: (0, Dw.z)(),
        lossStopsPack: (0, Dw.F)(),
        anyLoss: (0, Dw.i)(),
        oldIntelDriver: !0 === Sw.k.getItem(Cw.I),
        oldIntelArm: {
          seen: (0, bw.n)(),
          arm: Hw.c.old_intel_webgpu_v1,
          check: (0, bw.l)()
        },
        fewWasmMemories: (0, mw.d)(),
        defaultOffForPacks: Kw.c.isWebGpuDefaultOff(),
        defaultOffReason: Kw.c.webGpuDefaultOffReason(),
        settingStored: Sw.k.getItem(sw.gd),
        setting: Kw.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Ow.currentUrl.getSearchParam(Ww.d),
        storedRenderer: Sw.k.getItem(Ww.g)
      }
    }

    function Aw(ww) {
      return function(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ww || void 0 === ww) return "none";
        if ("object" !== typeof ww) return `unreadable (${typeof ww})`;
        const Kw = ww,
          ow = "number" === typeof Kw.at ? Kw.at : null,
          vw = ["browser " + (dw ? "this one" : "another"), null === ow ? "no time" : `set ${((xw-ow)/Mw.j).toFixed(1)} h ago`, `losses ${"number"===typeof Kw.losses?Kw.losses:"unset (1)"}${null!==ow&&xw-ow<Mw.h?", the last within a day":""}`, `first page ${"hidden"===Kw.firstPage||"visible"===Kw.firstPage?Kw.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Kw.holdStep?Kw.holdStep:"unset (1)"}${sw?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Kw.reason || void 0 !== Kw.message) {
          const ww = "string" === typeof Kw.reason ? Nw(Kw.reason, nw.d) : "no reason";
          vw.push(`cause ${ww} ${!0===Kw.causeSent?"reported":"unreported"}`)
        }
        return vw.join(", ")
      }(ww, function(ww) {
        try {
          return "object" === typeof ww && null !== ww && ww.browser === (0, Dw.g)()
        } catch {
          return !1
        }
      }(ww), Date.now(), "ios" === (0, vw.getOperatingSystem)())
    }

    function jw() {
      const {
        atLoad: ww,
        now: dw,
        unreported: xw
      } = (0, Dw.o)(), sw = JSON.stringify(ww) === JSON.stringify(dw) ? "Vb" : `now ${Aw(dw)}`;
      iw(`load (wasm, os ${(0,vw.getOperatingSystem)()}): stored loss ${Aw(ww)}; ${sw}; cause kept apart ${function(ww,dw){if(null===ww||void 0===ww)return"none";const{reason:xw,at:sw}="object"===typeof ww?ww:{},Kw="number"===typeof sw?`
        set $ {
          ((dw - sw) / Mw.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof xw ? Nw(xw, nw.d) : "no reason"
        }, $ {
          Kw
        }
        `}((0,Yw.i)(),Date.now())}; unreported ${function(ww,dw){if(null===ww||void 0===ww||"object"!==typeof ww)return"none";const xw=ww;return dw.map((ww=>`${ww} ${"number"===typeof xw[ww]?xw[ww]:0}`)).join(", ")}(xw,Dw.d)}; webgpu_loss_page ${Dw.A}`), iw(`load: ${yw(aw())}; pack expected ${(0,ow.e)(vw.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function hw(ww) {
      Tw = ww, iw(Ew(ww))
    }
    async function qw(ww, dw, sw) {
      const Kw = ++Uw,
        ow = await async function(ww) {
          var dw, sw, Kw, ow, vw;
          const [{
            shaderPackPage: Ow,
            harnessShaderPackMode: Ww
          }, {
            getShaderPackPolicy: Sw
          }, {
            packRunsIn: Cw,
            pagePackRunsIn: Hw
          }] = await Promise.all([xw.e(166).then((() => xw(42738))), xw.e(329).then((() => xw(54757))), xw.e(208).then((() => xw(55041)))]), bw = await Ow.load();
          if ("none" === bw.status) return null;
          const mw = null !== (dw = Ww()) && void 0 !== dw ? dw : Sw(ww),
            Dw = "active" === bw.status ? Hw(bw.pack, mw) : Cw(bw.variants, mw);
          return {
            text: `${"active"===bw.status?fw(bw.pack.name,void 0===bw.pack.builtIn?"active":`active (built in: ${bw.pack.builtIn})`,null!==(sw=null===(Kw=bw.pack.variants)||void 0===Kw?void 0:Kw.length)&&void 0!==sw?sw:null):fw(null,`blocked (${bw.messageKey})`,null!==(ow=null===(vw=bw.variants)||void 0===vw?void 0:vw.length)&&void 0!==ow?ow:null)}; game policy ${mw}, runs in it ${Dw?"yes":"no"}`,
            runs: Dw
          }
        }(ww);
      if (null === ow) return void(pw.noPack() && iw(`join ${Kw}: no shader pack on this page (further joins without one not logged)`));
      const Ow = pw.join();
      if ("none" === Ow) return;
      if ("cap" === Ow) return void iw(`join ${Kw}: further joins not logged`);
      const Ww = function(ww, dw) {
          return null !== ww ? `failed: ${ww}` : null === dw ? "joined" : `joined without the pack: ${dw}`
        }(dw, sw),
        Sw = (null !== dw && void 0 !== dw ? dw : sw) === Jw ? `; cause: ${function(ww,dw,xw,sw){var Kw,ow,vw,Ow;return null===ww?"pick not seen":"off_after_loss"===ww.reason?`off after a loss, ${"pack"===ww.source?function(ww,dw){return ww?`stopping packs: iOS, ${null!==dw&&void 0!==dw?dw:1} losses in a row within a day`:"stopping packs"}(xw,sw):`from ${null!==(Ow=ww.source)&&void 0!==Ow?Ow:"none"}`
    }
    `:"not_requested"===ww.reason?`
    not requested, from $ {
      null !== (vw = ww.source) && void 0 !== vw ? vw : "none"
    }(setting $ {
      dw.setting ? "on" : "off"
    })`:`
    $ {
      null !== (Kw = ww.reason) && void 0 !== Kw ? Kw : "none"
    }, from $ {
      null !== (ow = ww.source) && void 0 !== ow ? ow : "none"
    }
    `}(Tw,aw(),"ios"===(0,vw.getOperatingSystem)(),function(){const ww=(0,Dw.o)().now;return"number"===typeof(null===ww||void 0===ww?void 0:ww.losses)?ww.losses:null}())}`: "";
    "outcome" !== Ow ? (iw(`join ${Kw}: ${ow.text}`), ow.runs && (iw(`join ${Kw}: needs WebGPU; ${null===Tw?"pick not seen":Ew(Tw)}`), iw(`join ${Kw}: ${yw(aw())}`)), iw(`join ${Kw}: ${Ww}${Sw}`)) : iw(`join ${Kw}: ${Ww}${Sw}`)
  }

  function uw(ww, dw) {
    const xw = pw.loss();
    if ("none" === xw) return;
    if ("cap" === xw) return void iw("further losses not logged");
    const sw = aw();
    iw(function(ww, dw, xw) {
      return `loss (wasm): ${ww}${null===dw?"":` ${Nw(dw,Iw)}`}; ${xw}`
    }(ww, dw, `stored ${Aw((0,Dw.o)().now)}; holds ${sw.lossHolds?"yes":"no"}, stops packs ${sw.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);