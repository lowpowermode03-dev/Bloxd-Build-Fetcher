export const id = 96;
export const ids = [96];
export const modules = {
  42619: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      noteWasmJoin: () => Fh,
      noteWasmPick: () => gh,
      noteWebGpuLoss: () => sh,
      startWebGpuLossDebug: () => Nh
    });
    var xh = Bh(429),
      Vh = Bh(19),
      kh = Bh(6288),
      Oh = Bh(87),
      vh = Bh(93),
      Zh = Bh(987),
      Rh = Bh(34),
      nh = Bh(765),
      oh = Bh(790),
      Wh = Bh(785),
      Th = Bh(974),
      Hh = Bh(979),
      th = Bh(1003),
      fh = Bh(2275),
      Xh = Bh(133),
      Kh = Bh(995);
    const mh = 40,
      wh = 160;

    function lh(hh, bh) {
      return `"${(hh.length>bh?`${hh.slice(0,bh)}...`:hh).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Ch(hh) {
      return hh ? "yes" : "no"
    }

    function ih(hh) {
      var bh, Bh;
      const xh = hh.storedRenderer;
      return [`loss holds ${Ch(hh.lossHolds)}`, `stops packs ${Ch(hh.lossStopsPack)}`, `any loss ${Ch(hh.anyLoss)}`, `old intel ${Ch(hh.oldIntelDriver)}`, `few wasm memories ${Ch(hh.fewWasmMemories)}`, `default off for packs ${Ch(hh.defaultOffForPacks)}`, `default off reason ${null!==(bh=hh.defaultOffReason)&&void 0!==bh?bh:"none"}`, `setting ${hh.setting?"on":"off"} (stored ${null===hh.settingStored?"unset":hh.settingStored?"on":"off"})`, `renderer url ${null===hh.urlRenderer?"none":lh(hh.urlRenderer,12)}, stored ${null===xh||void 0===xh?"none":lh(String(xh),12)}`, `old intel arm ${hh.oldIntelArm.arm} (seen ${Ch(hh.oldIntelArm.seen)}, check ${null!==(Bh=hh.oldIntelArm.check)&&void 0!==Bh?Bh:"none"})`].join(", ")
    }

    function Yh(hh) {
      var bh, Bh, xh;
      return `pick (wasm): backend ${null!==(bh=hh.backend)&&void 0!==bh?bh:"none"}, webgpu fallback ${null!==(Bh=hh.reason)&&void 0!==Bh?Bh:"none"}, from ${null!==(xh=hh.source)&&void 0!==xh?xh:"none"}, storage pull breaks ${Ch(hh.storagePullBreaks)}; packs run ${Ch("webgpu"===hh.backend&&"compatibility_mode"!==hh.reason)}, else ${hh.noWebGpu}`
    }

    function Qh(hh, bh, Bh) {
      return `pack ${null===hh?"(name not read)":lh(hh,mh)} ${bh}${null===Bh?"":`, ${Bh} variants`}`
    }
    const Lh = "shaderPack:failedWebGpuOff",
      ph = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const hh = !this.noPackSaid;
          return this.noPackSaid = !0, hh
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let dh = null,
      Ih = 0;

    function Jh(hh) {
      (0, fh.h)("webgpuloss", hh)
    }

    function Sh() {
      return {
        lossHolds: (0, Hh.D)(),
        lossStopsPack: (0, Hh.J)(),
        anyLoss: (0, Hh.m)(),
        oldIntelDriver: !0 === Rh.e.getItem(nh.U),
        oldIntelArm: {
          seen: (0, Wh.v)(),
          arm: oh.d.old_intel_webgpu_v1,
          check: (0, Wh.o)()
        },
        fewWasmMemories: (0, Th.c)(),
        defaultOffForPacks: Vh.d.isWebGpuDefaultOff(),
        defaultOffReason: Vh.d.webGpuDefaultOffReason(),
        settingStored: Rh.e.getItem(xh.Nc),
        setting: Vh.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: vh.currentUrl.getSearchParam(Zh.b),
        storedRenderer: Rh.e.getItem(Zh.d)
      }
    }

    function ah(hh) {
      return function(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === hh || void 0 === hh) return "none";
        if ("object" !== typeof hh) return `unreadable (${typeof hh})`;
        const Vh = hh,
          kh = "number" === typeof Vh.at ? Vh.at : null,
          Oh = ["browser " + (bh ? "this one" : "another"), null === kh ? "no time" : `set ${((Bh-kh)/Xh.j).toFixed(1)} h ago`, `losses ${"number"===typeof Vh.losses?Vh.losses:"unset (1)"}${null!==kh&&Bh-kh<Xh.g?", the last within a day":""}`, `first page ${"hidden"===Vh.firstPage||"visible"===Vh.firstPage?Vh.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Vh.holdStep?Vh.holdStep:"unset (1)"}${xh?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Vh.reason || void 0 !== Vh.message) {
          const hh = "string" === typeof Vh.reason ? lh(Vh.reason, Kh.c) : "no reason";
          Oh.push(`cause ${hh} ${!0===Vh.causeSent?"reported":"unreported"}`)
        }
        return Oh.join(", ")
      }(hh, function(hh) {
        try {
          return "object" === typeof hh && null !== hh && hh.browser === (0, Hh.j)()
        } catch {
          return !1
        }
      }(hh), Date.now(), "ios" === (0, Oh.getOperatingSystem)())
    }

    function Nh() {
      const {
        atLoad: hh,
        now: bh,
        unreported: Bh
      } = (0, Hh.s)(), xh = JSON.stringify(hh) === JSON.stringify(bh) ? "ZW" : `now ${ah(bh)}`;
      Jh(`load (wasm, os ${(0,Oh.getOperatingSystem)()}): stored loss ${ah(hh)}; ${xh}; cause kept apart ${function(hh,bh){if(null===hh||void 0===hh)return"none";const{reason:Bh,at:xh}="object"===typeof hh?hh:{},Vh="number"===typeof xh?`
        set $ {
          ((bh - xh) / Xh.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Bh ? lh(Bh, Kh.c) : "no reason"
        }, $ {
          Vh
        }
        `}((0,th.k)(),Date.now())}; unreported ${function(hh,bh){if(null===hh||void 0===hh||"object"!==typeof hh)return"none";const Bh=hh;return bh.map((hh=>`${hh} ${"number"===typeof Bh[hh]?Bh[hh]:0}`)).join(", ")}(Bh,Hh.f)}; webgpu_loss_page ${Hh.H}`), Jh(`load: ${ih(Sh())}; pack expected ${(0,kh.i)(Oh.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function gh(hh) {
      dh = hh, Jh(Yh(hh))
    }
    async function Fh(hh, bh, xh) {
      const Vh = ++Ih,
        kh = await async function(hh) {
          var bh, xh, Vh, kh, Oh;
          const [{
            shaderPackPage: vh,
            harnessShaderPackMode: Zh
          }, {
            getShaderPackPolicy: Rh
          }, {
            packRunsIn: nh,
            pagePackRunsIn: oh
          }] = await Promise.all([Bh.e(166).then((() => Bh(42699))), Bh.e(329).then((() => Bh(54832))), Bh.e(208).then((() => Bh(55145)))]), Wh = await vh.load();
          if ("none" === Wh.status) return null;
          const Th = null !== (bh = Zh()) && void 0 !== bh ? bh : Rh(hh),
            Hh = "active" === Wh.status ? oh(Wh.pack, Th) : nh(Wh.variants, Th);
          return {
            text: `${"active"===Wh.status?Qh(Wh.pack.name,void 0===Wh.pack.builtIn?"active":`active (built in: ${Wh.pack.builtIn})`,null!==(xh=null===(Vh=Wh.pack.variants)||void 0===Vh?void 0:Vh.length)&&void 0!==xh?xh:null):Qh(null,`blocked (${Wh.messageKey})`,null!==(kh=null===(Oh=Wh.variants)||void 0===Oh?void 0:Oh.length)&&void 0!==kh?kh:null)}; game policy ${Th}, runs in it ${Hh?"yes":"no"}`,
            runs: Hh
          }
        }(hh);
      if (null === kh) return void(ph.noPack() && Jh(`join ${Vh}: no shader pack on this page (further joins without one not logged)`));
      const vh = ph.join();
      if ("none" === vh) return;
      if ("cap" === vh) return void Jh(`join ${Vh}: further joins not logged`);
      const Zh = function(hh, bh) {
          return null !== hh ? `failed: ${hh}` : null === bh ? "joined" : `joined without the pack: ${bh}`
        }(bh, xh),
        Rh = (null !== bh && void 0 !== bh ? bh : xh) === Lh ? `; cause: ${function(hh,bh,Bh,xh){var Vh,kh,Oh,vh;return null===hh?"pick not seen":"off_after_loss"===hh.reason?`off after a loss, ${"pack"===hh.source?function(hh,bh){return hh?`stopping packs: iOS, ${null!==bh&&void 0!==bh?bh:1} losses in a row within a day`:"stopping packs"}(Bh,xh):`from ${null!==(vh=hh.source)&&void 0!==vh?vh:"none"}`
    }
    `:"not_requested"===hh.reason?`
    not requested, from $ {
      null !== (Oh = hh.source) && void 0 !== Oh ? Oh : "none"
    }(setting $ {
      bh.setting ? "on" : "off"
    })`:`
    $ {
      null !== (Vh = hh.reason) && void 0 !== Vh ? Vh : "none"
    }, from $ {
      null !== (kh = hh.source) && void 0 !== kh ? kh : "none"
    }
    `}(dh,Sh(),"ios"===(0,Oh.getOperatingSystem)(),function(){const hh=(0,Hh.s)().now;return"number"===typeof(null===hh||void 0===hh?void 0:hh.losses)?hh.losses:null}())}`: "";
    "outcome" !== vh ? (Jh(`join ${Vh}: ${kh.text}`), kh.runs && (Jh(`join ${Vh}: needs WebGPU; ${null===dh?"pick not seen":Yh(dh)}`), Jh(`join ${Vh}: ${ih(Sh())}`)), Jh(`join ${Vh}: ${Zh}${Rh}`)) : Jh(`join ${Vh}: ${Zh}${Rh}`)
  }

  function sh(hh, bh) {
    const Bh = ph.loss();
    if ("none" === Bh) return;
    if ("cap" === Bh) return void Jh("further losses not logged");
    const xh = Sh();
    Jh(function(hh, bh, Bh) {
      return `loss (wasm): ${hh}${null===bh?"":` ${lh(bh,wh)}`}; ${Bh}`
    }(hh, bh, `stored ${ah((0,Hh.s)().now)}; holds ${xh.lossHolds?"yes":"no"}, stops packs ${xh.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);