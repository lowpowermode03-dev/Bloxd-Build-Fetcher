export const id = 95;
export const ids = [95];
export const modules = {
    42200: (tt, rt, Bt) => {
      Bt.r(rt), Bt.d(rt, {
        noteWasmJoin: () => Vt,
        noteWasmPick: () => Ct,
        noteWebGpuLoss: () => Tt,
        startWebGpuLossDebug: () => st
      });
      var kt = Bt(471),
        St = Bt(13),
        Nt = Bt(6002),
        gt = Bt(112),
        Lt = Bt(122),
        Yt = Bt(41817),
        Dt = Bt(31),
        dt = Bt(814),
        xt = Bt(831),
        nt = Bt(827),
        Ut = Bt(992),
        Mt = Bt(1003),
        it = Bt(1015),
        Wt = Bt(1652),
        ft = Bt(155),
        Kt = Bt(1008);
      const Zt = 40,
        Xt = 160;

      function Qt(tt, rt) {
        return `"${(tt.length>rt?`${tt.slice(0,rt)}...`:tt).replace(/[^ -~]|["\\]/g,"?")}"`
      }

      function wt(tt) {
        return tt ? "yes" : "no"
      }

      function ht(tt) {
        var rt, Bt;
        const kt = tt.storedRenderer;
        return [`loss holds ${wt(tt.lossHolds)}`, `stops packs ${wt(tt.lossStopsPack)}`, `any loss ${wt(tt.anyLoss)}`, `old intel ${wt(tt.oldIntelDriver)}`, `few wasm memories ${wt(tt.fewWasmMemories)}`, `default off for packs ${wt(tt.defaultOffForPacks)}`, `default off reason ${null!==(rt=tt.defaultOffReason)&&void 0!==rt?rt:"none"}`, `setting ${tt.setting?"on":"off"} (stored ${null===tt.settingStored?"unset":tt.settingStored?"on":"off"})`, `renderer url ${null===tt.urlRenderer?"none":Qt(tt.urlRenderer,12)}, stored ${null===kt||void 0===kt?"none":Qt(String(kt),12)}`, `old intel arm ${tt.oldIntelArm.arm} (seen ${wt(tt.oldIntelArm.seen)}, check ${null!==(Bt=tt.oldIntelArm.check)&&void 0!==Bt?Bt:"none"})`].join(", ")
      }

      function Ot(tt) {
        var rt, Bt, kt;
        return `pick (wasm): backend ${null!==(rt=tt.backend)&&void 0!==rt?rt:"none"}, webgpu fallback ${null!==(Bt=tt.reason)&&void 0!==Bt?Bt:"none"}, from ${null!==(kt=tt.source)&&void 0!==kt?kt:"none"}, storage pull breaks ${wt(tt.storagePullBreaks)}; packs run ${wt("webgpu"===tt.backend&&"compatibility_mode"!==tt.reason)}, else ${tt.noWebGpu}`
      }

      function jt(tt, rt, Bt) {
        return `pack ${null===tt?"(name not read)":Qt(tt,Zt)} ${rt}${null===Bt?"":`, ${Bt} variants`}`
      }
      const Pt = "shaderPack:failedWebGpuOff",
        ct = new class {
          constructor() {
            this.joins = 0, this.losses = 0, this.noPackSaid = !1
          }
          join() {
            return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
          }
          noPack() {
            const tt = !this.noPackSaid;
            return this.noPackSaid = !0, tt
          }
          loss() {
            return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
          }
        };
      let bt = null,
        mt = 0;

      function yt(tt) {
        (0, Wt.l)("webgpuloss", tt)
      }

      function Ft() {
        return {
          lossHolds: (0, Mt.B)(),
          lossStopsPack: (0, Mt.I)(),
          anyLoss: (0, Mt.l)(),
          oldIntelDriver: !0 === Dt.i.getItem(dt.J),
          oldIntelArm: {
            seen: (0, nt.u)(),
            arm: xt.d.old_intel_webgpu_v1,
            check: (0, nt.o)()
          },
          fewWasmMemories: (0, Ut.d)(),
          defaultOffForPacks: St.e.isWebGpuDefaultOff(),
          defaultOffReason: St.e.webGpuDefaultOffReason(),
          settingStored: Dt.i.getItem(kt.Vc),
          setting: St.e.get("clientEscMenuOptions").useWebGpu,
          urlRenderer: Lt.currentUrl.getSearchParam(Yt.d),
          storedRenderer: Dt.i.getItem(Yt.h)
        }
      }

      function pt(tt) {
        return function(tt, rt, Bt) {
          let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          if (null === tt || void 0 === tt) return "none";
          if ("object" !== typeof tt) return `unreadable (${typeof tt})`;
          const St = tt,
            Nt = "number" === typeof St.at ? St.at : null,
            gt = ["browser " + (rt ? "this one" : "another"), null === Nt ? "no time" : `set ${((Bt-Nt)/ft.h).toFixed(1)} h ago`, `losses ${"number"===typeof St.losses?St.losses:"unset (1)"}${null!==Nt&&Bt-Nt<ft.d?", the last within a day":""}`, `first page ${"hidden"===St.firstPage||"visible"===St.firstPage?St.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof St.holdStep?St.holdStep:"unset (1)"}${kt?" (not read on iOS: a kept loss holds its whole life)":""}`];
          if (void 0 !== St.reason || void 0 !== St.message) {
            const tt = "string" === typeof St.reason ? Qt(St.reason, Kt.e) : "no reason";
            gt.push(`cause ${tt} ${!0===St.causeSent?"reported":"unreported"}`)
          }
          return gt.join(", ")
        }(tt, function(tt) {
          try {
            return "object" === typeof tt && null !== tt && tt.browser === (0, Mt.i)()
          } catch {
            return !1
          }
        }(tt), Date.now(), "ios" === (0, gt.getOperatingSystem)())
      }

      function st() {
        const {
          atLoad: tt,
          now: rt,
          unreported: Bt
        } = (0, Mt.u)(), kt = JSON.stringify(tt) === JSON.stringify(rt) ? "Vx" : `now ${pt(rt)}`;
        yt(`load (wasm, os ${(0,gt.getOperatingSystem)()}): stored loss ${pt(tt)}; ${kt}; cause kept apart ${function(tt,rt){if(null===tt||void 0===tt)return"none";const{reason:Bt,at:kt}="object"===typeof tt?tt:{},St="number"===typeof kt?`
          set $ {
            ((rt - kt) / ft.h).toFixed(1)
          }
          h ago`:"no time";return`
          $ {
            "string" === typeof Bt ? Qt(Bt, Kt.e) : "no reason"
          }, $ {
            St
          }
          `}((0,it.f)(),Date.now())}; unreported ${function(tt,rt){if(null===tt||void 0===tt||"object"!==typeof tt)return"none";const Bt=tt;return rt.map((tt=>`${tt} ${"number"===typeof Bt[tt]?Bt[tt]:0}`)).join(", ")}(Bt,Mt.e)}; webgpu_loss_page ${Mt.C}`), yt(`load: ${ht(Ft())}; pack expected ${(0,Nt.i)(gt.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
      }

      function Ct(tt) {
        bt = tt, yt(Ot(tt))
      }
      async function Vt(tt, rt, kt) {
        const St = ++mt,
          Nt = await async function(tt) {
            var rt, kt, St, Nt, gt;
            const [{
              shaderPackPage: Lt,
              harnessShaderPackMode: Yt
            }, {
              getShaderPackPolicy: Dt
            }, {
              packRunsIn: dt,
              pagePackRunsIn: xt
            }] = await Promise.all([Bt.e(166).then((() => Bt(42281))), Bt.e(325).then((() => Bt(54189))), Bt.e(207).then((() => Bt(54506)))]), nt = await Lt.load();
            if ("none" === nt.status) return null;
            const Ut = null !== (rt = Yt()) && void 0 !== rt ? rt : Dt(tt),
              Mt = "active" === nt.status ? xt(nt.pack, Ut) : dt(nt.variants, Ut);
            return {
              text: `${"active"===nt.status?jt(nt.pack.name,void 0===nt.pack.builtIn?"active":`active (built in: ${nt.pack.builtIn})`,null!==(kt=null===(St=nt.pack.variants)||void 0===St?void 0:St.length)&&void 0!==kt?kt:null):jt(null,`blocked (${nt.messageKey})`,null!==(Nt=null===(gt=nt.variants)||void 0===gt?void 0:gt.length)&&void 0!==Nt?Nt:null)}; game policy ${Ut}, runs in it ${Mt?"yes":"no"}`,
              runs: Mt
            }
          }(tt);
        if (null === Nt) return void(ct.noPack() && yt(`join ${St}: no shader pack on this page (further joins without one not logged)`));
        const Lt = ct.join();
        if ("none" === Lt) return;
        if ("cap" === Lt) return void yt(`join ${St}: further joins not logged`);
        const Yt = function(tt, rt) {
            return null !== tt ? `failed: ${tt}` : null === rt ? "joined" : `joined without the pack: ${rt}`
          }(rt, kt),
          Dt = (null !== rt && void 0 !== rt ? rt : kt) === Pt ? `; cause: ${function(tt,rt,Bt,kt){var St,Nt,gt,Lt;return null===tt?"pick not seen":"off_after_loss"===tt.reason?`off after a loss, ${"pack"===tt.source?function(tt,rt){return tt?`stopping packs: iOS, ${null!==rt&&void 0!==rt?rt:1} losses in a row within a day`:"stopping packs"}(Bt,kt):`from ${null!==(Lt=tt.source)&&void 0!==Lt?Lt:"none"}`
      }
      `:"not_requested"===tt.reason?`
      not requested, from $ {
        null !== (gt = tt.source) && void 0 !== gt ? gt : "none"
      }(setting $ {
        rt.setting ? "on" : "off"
      })`:`
      $ {
        null !== (St = tt.reason) && void 0 !== St ? St : "none"
      }, from $ {
        null !== (Nt = tt.source) && void 0 !== Nt ? Nt : "none"
      }
      `}(bt,Ft(),"ios"===(0,gt.getOperatingSystem)(),function(){const tt=(0,Mt.u)().now;return"number"===typeof(null===tt||void 0===tt?void 0:tt.losses)?tt.losses:null}())}`: "";
      "outcome" !== Lt ? (yt(`join ${St}: ${Nt.text}`), Nt.runs && (yt(`join ${St}: needs WebGPU; ${null===bt?"pick not seen":Ot(bt)}`), yt(`join ${St}: ${ht(Ft())}`)), yt(`join ${St}: ${Yt}${Dt}`)) : yt(`join ${St}: ${Yt}${Dt}`)
    }

    function Tt(tt, rt) {
      const Bt = ct.loss();
      if ("none" === Bt) return;
      if ("cap" === Bt) return void yt("further losses not logged");
      const kt = Ft();
      yt(function(tt, rt, Bt) {
        return `loss (wasm): ${tt}${null===rt?"":` ${Qt(rt,Xt)}`}; ${Bt}`
      }(tt, rt, `stored ${pt((0,Mt.u)().now)}; holds ${kt.lossHolds?"yes":"no"}, stops packs ${kt.lossStopsPack?"yes":"no"}`))
    }
  },
  41817: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      h: () => St
    });
    const kt = "renderer",
      St = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);