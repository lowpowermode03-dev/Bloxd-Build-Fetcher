export const id = 94;
export const ids = [94];
export const modules = {
  42001: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      noteWasmJoin: () => Ok,
      noteWasmPick: () => Ek,
      noteWebGpuLoss: () => Kk,
      startWebGpuLossDebug: () => wk
    });
    var Qk = Gk(439),
      hk = Gk(19),
      ck = Gk(5853),
      xk = Gk(110),
      Hk = Gk(119),
      Jk = Gk(41633),
      dk = Gk(39),
      Zk = Gk(787),
      jk = Gk(808),
      Mk = Gk(802),
      nk = Gk(980),
      ek = Gk(990),
      Xk = Gk(1011),
      Uk = Gk(1612),
      gk = Gk(450),
      lk = Gk(1001);
    const pk = 40,
      qk = 160;

    function Ck(kk, mk) {
      return `"${(kk.length>mk?`${kk.slice(0,mk)}...`:kk).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Rk(kk) {
      return kk ? "yes" : "no"
    }

    function Pk(kk) {
      var mk, Gk;
      const Qk = kk.storedRenderer;
      return [`loss holds ${Rk(kk.lossHolds)}`, `stops packs ${Rk(kk.lossStopsPack)}`, `any loss ${Rk(kk.anyLoss)}`, `old intel ${Rk(kk.oldIntelDriver)}`, `few wasm memories ${Rk(kk.fewWasmMemories)}`, `default off for packs ${Rk(kk.defaultOffForPacks)}`, `default off reason ${null!==(mk=kk.defaultOffReason)&&void 0!==mk?mk:"none"}`, `setting ${kk.setting?"on":"off"} (stored ${null===kk.settingStored?"unset":kk.settingStored?"on":"off"})`, `renderer url ${null===kk.urlRenderer?"none":Ck(kk.urlRenderer,12)}, stored ${null===Qk||void 0===Qk?"none":Ck(String(Qk),12)}`, `old intel arm ${kk.oldIntelArm.arm} (seen ${Rk(kk.oldIntelArm.seen)}, check ${null!==(Gk=kk.oldIntelArm.check)&&void 0!==Gk?Gk:"none"})`].join(", ")
    }

    function Lk(kk) {
      var mk, Gk, Qk;
      return `pick (wasm): backend ${null!==(mk=kk.backend)&&void 0!==mk?mk:"none"}, webgpu fallback ${null!==(Gk=kk.reason)&&void 0!==Gk?Gk:"none"}, from ${null!==(Qk=kk.source)&&void 0!==Qk?Qk:"none"}, storage pull breaks ${Rk(kk.storagePullBreaks)}; packs run ${Rk("webgpu"===kk.backend)}, else ${kk.noWebGpu}`
    }

    function ik(kk, mk, Gk) {
      return `pack ${null===kk?"(name not read)":Ck(kk,pk)} ${mk}${null===Gk?"":`, ${Gk} variants`}`
    }
    const Ik = "shaderPack:failedWebGpuOff",
      Tk = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const kk = !this.noPackSaid;
          return this.noPackSaid = !0, kk
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let vk = null,
      Sk = 0;

    function uk(kk) {
      (0, Uk.m)("webgpuloss", kk)
    }

    function Dk() {
      return {
        lossHolds: (0, ek.H)(),
        lossStopsPack: (0, ek.Q)(),
        anyLoss: (0, ek.m)(),
        oldIntelDriver: !0 === dk.j.getItem(Zk.L),
        oldIntelArm: {
          seen: (0, Mk.q)(),
          arm: jk.d.old_intel_webgpu_v1,
          check: (0, Mk.m)()
        },
        fewWasmMemories: (0, nk.b)(),
        defaultOffForPacks: hk.b.isWebGpuDefaultOff(),
        defaultOffReason: hk.b.webGpuDefaultOffReason(),
        settingStored: dk.j.getItem(Qk.Gc),
        setting: hk.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Hk.currentUrl.getSearchParam(Jk.d),
        storedRenderer: dk.j.getItem(Jk.e)
      }
    }

    function ak(kk) {
      return function(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || void 0 === kk) return "none";
        if ("object" !== typeof kk) return `unreadable (${typeof kk})`;
        const hk = kk,
          ck = "number" === typeof hk.at ? hk.at : null,
          xk = ["browser " + (mk ? "this one" : "another"), null === ck ? "no time" : `set ${((Gk-ck)/gk.j).toFixed(1)} h ago`, `losses ${"number"===typeof hk.losses?hk.losses:"unset (1)"}${null!==ck&&Gk-ck<gk.h?", the last within a day":""}`, `first page ${"hidden"===hk.firstPage||"visible"===hk.firstPage?hk.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof hk.holdStep?hk.holdStep:"unset (1)"}${Qk?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== hk.reason || void 0 !== hk.message) {
          const kk = "string" === typeof hk.reason ? Ck(hk.reason, lk.d) : "no reason";
          xk.push(`cause ${kk} ${!0===hk.causeSent?"reported":"unreported"}`)
        }
        return xk.join(", ")
      }(kk, function(kk) {
        try {
          return "object" === typeof kk && null !== kk && kk.browser === (0, ek.j)()
        } catch {
          return !1
        }
      }(kk), Date.now(), "ios" === (0, xk.getOperatingSystem)())
    }

    function wk() {
      const {
        atLoad: kk,
        now: mk,
        unreported: Gk
      } = (0, ek.v)(), Qk = JSON.stringify(kk) === JSON.stringify(mk) ? "Sj" : `now ${ak(mk)}`;
      uk(`load (wasm, os ${(0,xk.getOperatingSystem)()}): stored loss ${ak(kk)}; ${Qk}; cause kept apart ${function(kk,mk){if(null===kk||void 0===kk)return"none";const{reason:Gk,at:Qk}="object"===typeof kk?kk:{},hk="number"===typeof Qk?`
        set $ {
          ((mk - Qk) / gk.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Gk ? Ck(Gk, lk.d) : "no reason"
        }, $ {
          hk
        }
        `}((0,Xk.i)(),Date.now())}; unreported ${function(kk,mk){if(null===kk||void 0===kk||"object"!==typeof kk)return"none";const Gk=kk;return mk.map((kk=>`${kk} ${"number"===typeof Gk[kk]?Gk[kk]:0}`)).join(", ")}(Gk,ek.g)}; webgpu_loss_page ${ek.J}`), uk(`load: ${Pk(Dk())}; pack expected ${(0,ck.f)(xk.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ek(kk) {
      vk = kk, uk(Lk(kk))
    }
    async function Yk(kk, mk, Qk, hk) {
      const ck = ++Sk,
        xk = await async function(kk) {
          var mk, Qk, hk, ck, xk;
          const [{
            shaderPackPage: Hk,
            harnessShaderPackMode: Jk
          }, {
            getShaderPackPolicy: dk
          }, {
            packRunsIn: Zk,
            pagePackRunsIn: jk
          }] = await Promise.all([Gk.e(162).then((() => Gk(42072))), Gk.e(324).then((() => Gk(54234))), Gk.e(204).then((() => Gk(54510)))]), Mk = await Hk.load();
          if ("none" === Mk.status) return null;
          const nk = null !== (mk = Jk()) && void 0 !== mk ? mk : dk(kk),
            ek = "active" === Mk.status ? jk(Mk.pack, nk) : Zk(Mk.variants, nk);
          return {
            text: `${"active"===Mk.status?ik(Mk.pack.name,void 0===Mk.pack.builtIn?"active":`active (built in: ${Mk.pack.builtIn})`,null!==(Qk=null===(hk=Mk.pack.variants)||void 0===hk?void 0:hk.length)&&void 0!==Qk?Qk:null):ik(null,`blocked (${Mk.messageKey})`,null!==(ck=null===(xk=Mk.variants)||void 0===xk?void 0:xk.length)&&void 0!==ck?ck:null)}; game policy ${nk}, runs in it ${ek?"yes":"no"}`,
            runs: ek
          }
        }(kk);
      if (null === xk) return void(Tk.noPack() && uk(`join ${ck}: no shader pack on this page (further joins without one not logged)`));
      const Hk = Tk.join();
      if ("none" === Hk) return;
      if ("cap" === Hk) return void uk(`join ${ck}: further joins not logged`);
      const Jk = function(kk) {
          switch (kk.status) {
            case "ok":
              return void 0 === kk.couldntRun ? "joined" : `joined without the pack: ${kk.couldntRun}`;
            case "Nm":
              return "Nm";
            case "failed":
              return `failed: ${kk.messageKey}`
          }
        }(mk),
        dk = ("ok" === mk.status ? mk.couldntRun : "failed" === mk.status ? mk.messageKey : void 0) === Ik ? `; cause: ${hk()}` : "";
      "outcome" !== Hk ? (uk(`join ${ck}: ${xk.text}`), xk.runs && (uk(`join ${ck}: needs WebGPU; ${Qk()}`), uk(`join ${ck}: ${Pk(Dk())}`)), uk(`join ${ck}: ${Jk}${dk}`)) : uk(`join ${ck}: ${Jk}${dk}`)
    }

    function Ok(kk, mk, Gk) {
      return Yk(kk, null !== mk ? {
        status: "failed",
        messageKey: mk
      } : {
        status: "ok",
        couldntRun: null !== Gk && void 0 !== Gk ? Gk : void 0
      }, (() => null === vk ? "pick not seen" : Lk(vk)), (() => function(kk, mk, Gk, Qk) {
        var hk, ck, xk, Hk;
        return null === kk ? "pick not seen" : "off_after_loss" === kk.reason ? `off after a loss, ${"pack"===kk.source?function(kk,mk){return kk?`stopping packs: iOS, ${null!==mk&&void 0!==mk?mk:1} losses in a row within a day`:"stopping packs"}(Gk,Qk):`
        from $ {
          null !== (Hk = kk.source) && void 0 !== Hk ? Hk : "none"
        }
        `}`: "not_requested" === kk.reason ? `not requested, from ${null!==(xk=kk.source)&&void 0!==xk?xk:"none"} (setting ${mk.setting?"on":"off"})` : `${null!==(hk=kk.reason)&&void 0!==hk?hk:"none"}, from ${null!==(ck=kk.source)&&void 0!==ck?ck:"none"}`
      }(vk, Dk(), "ios" === (0, xk.getOperatingSystem)(), function() {
        const kk = (0, ek.v)().now;
        return "number" === typeof(null === kk || void 0 === kk ? void 0 : kk.losses) ? kk.losses : null
      }())))
    }

    function Kk(kk, mk, Gk) {
      const Qk = Tk.loss();
      if ("none" === Qk) return;
      if ("cap" === Qk) return void uk("further losses not logged");
      const hk = Dk();
      uk(function(kk, mk, Gk, Qk) {
        return `loss (${kk}): ${mk}${null===Gk?"":` ${Ck(Gk,qk)}`}; ${Qk}`
      }(kk, mk, Gk, `stored ${ak((0,ek.v)().now)}; holds ${hk.lossHolds?"yes":"no"}, stops packs ${hk.lossStopsPack?"yes":"no"}`))
    }
  },
  41633: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = "renderer",
      hk = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);