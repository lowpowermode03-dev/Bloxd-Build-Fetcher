export const id = 95;
export const ids = [95];
export const modules = {
    42652: (ZZ, fZ, QZ) => {
      QZ.r(fZ), QZ.d(fZ, {
        noteWasmJoin: () => HZ,
        noteWasmPick: () => iZ,
        noteWebGpuLoss: () => PZ,
        startWebGpuLossDebug: () => tZ
      });
      var aZ = QZ(481),
        sZ = QZ(20),
        GZ = QZ(6240),
        pZ = QZ(116),
        yZ = QZ(128),
        rZ = QZ(42259),
        NZ = QZ(34),
        gZ = QZ(781),
        IZ = QZ(806),
        CZ = QZ(801),
        KZ = QZ(1003),
        vZ = QZ(1018),
        uZ = QZ(1043),
        qZ = QZ(2275),
        zZ = QZ(167),
        hZ = QZ(1030);
      const oZ = 40,
        nZ = 160;

      function JZ(ZZ, fZ) {
        return `"${(ZZ.length>fZ?`${ZZ.slice(0,fZ)}...`:ZZ).replace(/[^ -~]|["\\]/g,"?")}"`
      }

      function cZ(ZZ) {
        return ZZ ? "yes" : "no"
      }

      function bZ(ZZ) {
        var fZ, QZ;
        const aZ = ZZ.storedRenderer;
        return [`loss holds ${cZ(ZZ.lossHolds)}`, `stops packs ${cZ(ZZ.lossStopsPack)}`, `any loss ${cZ(ZZ.anyLoss)}`, `old intel ${cZ(ZZ.oldIntelDriver)}`, `few wasm memories ${cZ(ZZ.fewWasmMemories)}`, `default off for packs ${cZ(ZZ.defaultOffForPacks)}`, `default off reason ${null!==(fZ=ZZ.defaultOffReason)&&void 0!==fZ?fZ:"none"}`, `setting ${ZZ.setting?"on":"off"} (stored ${null===ZZ.settingStored?"unset":ZZ.settingStored?"on":"off"})`, `renderer url ${null===ZZ.urlRenderer?"none":JZ(ZZ.urlRenderer,12)}, stored ${null===aZ||void 0===aZ?"none":JZ(String(aZ),12)}`, `old intel arm ${ZZ.oldIntelArm.arm} (seen ${cZ(ZZ.oldIntelArm.seen)}, check ${null!==(QZ=ZZ.oldIntelArm.check)&&void 0!==QZ?QZ:"none"})`].join(", ")
      }

      function AZ(ZZ) {
        var fZ, QZ, aZ;
        return `pick (wasm): backend ${null!==(fZ=ZZ.backend)&&void 0!==fZ?fZ:"none"}, webgpu fallback ${null!==(QZ=ZZ.reason)&&void 0!==QZ?QZ:"none"}, from ${null!==(aZ=ZZ.source)&&void 0!==aZ?aZ:"none"}, storage pull breaks ${cZ(ZZ.storagePullBreaks)}; packs run ${cZ("webgpu"===ZZ.backend&&"compatibility_mode"!==ZZ.reason)}, else ${ZZ.noWebGpu}`
      }

      function WZ(ZZ, fZ, QZ) {
        return `pack ${null===ZZ?"(name not read)":JZ(ZZ,oZ)} ${fZ}${null===QZ?"":`, ${QZ} variants`}`
      }
      const SZ = "shaderPack:failedWebGpuOff",
        LZ = new class {
          constructor() {
            this.joins = 0, this.losses = 0, this.noPackSaid = !1
          }
          join() {
            return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
          }
          noPack() {
            const ZZ = !this.noPackSaid;
            return this.noPackSaid = !0, ZZ
          }
          loss() {
            return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
          }
        };
      let eZ = null,
        MZ = 0;

      function XZ(ZZ) {
        (0, qZ.i)("webgpuloss", ZZ)
      }

      function dZ() {
        return {
          lossHolds: (0, vZ.C)(),
          lossStopsPack: (0, vZ.M)(),
          anyLoss: (0, vZ.k)(),
          oldIntelDriver: !0 === NZ.j.getItem(gZ.N),
          oldIntelArm: {
            seen: (0, CZ.n)(),
            arm: IZ.c.old_intel_webgpu_v1,
            check: (0, CZ.i)()
          },
          fewWasmMemories: (0, KZ.b)(),
          defaultOffForPacks: sZ.e.isWebGpuDefaultOff(),
          defaultOffReason: sZ.e.webGpuDefaultOffReason(),
          settingStored: NZ.j.getItem(aZ.Kc),
          setting: sZ.e.get("clientEscMenuOptions").useWebGpu,
          urlRenderer: yZ.currentUrl.getSearchParam(rZ.c),
          storedRenderer: NZ.j.getItem(rZ.d)
        }
      }

      function EZ(ZZ) {
        return function(ZZ, fZ, QZ) {
          let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          if (null === ZZ || void 0 === ZZ) return "none";
          if ("object" !== typeof ZZ) return `unreadable (${typeof ZZ})`;
          const sZ = ZZ,
            GZ = "number" === typeof sZ.at ? sZ.at : null,
            pZ = ["browser " + (fZ ? "this one" : "another"), null === GZ ? "no time" : `set ${((QZ-GZ)/zZ.f).toFixed(1)} h ago`, `losses ${"number"===typeof sZ.losses?sZ.losses:"unset (1)"}${null!==GZ&&QZ-GZ<zZ.e?", the last within a day":""}`, `first page ${"hidden"===sZ.firstPage||"visible"===sZ.firstPage?sZ.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof sZ.holdStep?sZ.holdStep:"unset (1)"}${aZ?" (not read on iOS: a kept loss holds its whole life)":""}`];
          if (void 0 !== sZ.reason || void 0 !== sZ.message) {
            const ZZ = "string" === typeof sZ.reason ? JZ(sZ.reason, hZ.d) : "no reason";
            pZ.push(`cause ${ZZ} ${!0===sZ.causeSent?"reported":"unreported"}`)
          }
          return pZ.join(", ")
        }(ZZ, function(ZZ) {
          try {
            return "object" === typeof ZZ && null !== ZZ && ZZ.browser === (0, vZ.j)()
          } catch {
            return !1
          }
        }(ZZ), Date.now(), "ios" === (0, pZ.getOperatingSystem)())
      }

      function tZ() {
        const {
          atLoad: ZZ,
          now: fZ,
          unreported: QZ
        } = (0, vZ.q)(), aZ = JSON.stringify(ZZ) === JSON.stringify(fZ) ? "ZC" : `now ${EZ(fZ)}`;
        XZ(`load (wasm, os ${(0,pZ.getOperatingSystem)()}): stored loss ${EZ(ZZ)}; ${aZ}; cause kept apart ${function(ZZ,fZ){if(null===ZZ||void 0===ZZ)return"none";const{reason:QZ,at:aZ}="object"===typeof ZZ?ZZ:{},sZ="number"===typeof aZ?`
          set $ {
            ((fZ - aZ) / zZ.f).toFixed(1)
          }
          h ago`:"no time";return`
          $ {
            "string" === typeof QZ ? JZ(QZ, hZ.d) : "no reason"
          }, $ {
            sZ
          }
          `}((0,uZ.k)(),Date.now())}; unreported ${function(ZZ,fZ){if(null===ZZ||void 0===ZZ||"object"!==typeof ZZ)return"none";const QZ=ZZ;return fZ.map((ZZ=>`${ZZ} ${"number"===typeof QZ[ZZ]?QZ[ZZ]:0}`)).join(", ")}(QZ,vZ.f)}; webgpu_loss_page ${vZ.G}`), XZ(`load: ${bZ(dZ())}; pack expected ${(0,GZ.f)(pZ.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
      }

      function iZ(ZZ) {
        eZ = ZZ, XZ(AZ(ZZ))
      }
      async function HZ(ZZ, fZ, aZ) {
        const sZ = ++MZ,
          GZ = await async function(ZZ) {
            var fZ, aZ, sZ, GZ, pZ;
            const [{
              shaderPackPage: yZ,
              harnessShaderPackMode: rZ
            }, {
              getShaderPackPolicy: NZ
            }, {
              packRunsIn: gZ,
              pagePackRunsIn: IZ
            }] = await Promise.all([QZ.e(165).then((() => QZ(42725))), QZ.e(326).then((() => QZ(54711))), QZ.e(207).then((() => QZ(55014)))]), CZ = await yZ.load();
            if ("none" === CZ.status) return null;
            const KZ = null !== (fZ = rZ()) && void 0 !== fZ ? fZ : NZ(ZZ),
              vZ = "active" === CZ.status ? IZ(CZ.pack, KZ) : gZ(CZ.variants, KZ);
            return {
              text: `${"active"===CZ.status?WZ(CZ.pack.name,void 0===CZ.pack.builtIn?"active":`active (built in: ${CZ.pack.builtIn})`,null!==(aZ=null===(sZ=CZ.pack.variants)||void 0===sZ?void 0:sZ.length)&&void 0!==aZ?aZ:null):WZ(null,`blocked (${CZ.messageKey})`,null!==(GZ=null===(pZ=CZ.variants)||void 0===pZ?void 0:pZ.length)&&void 0!==GZ?GZ:null)}; game policy ${KZ}, runs in it ${vZ?"yes":"no"}`,
              runs: vZ
            }
          }(ZZ);
        if (null === GZ) return void(LZ.noPack() && XZ(`join ${sZ}: no shader pack on this page (further joins without one not logged)`));
        const yZ = LZ.join();
        if ("none" === yZ) return;
        if ("cap" === yZ) return void XZ(`join ${sZ}: further joins not logged`);
        const rZ = function(ZZ, fZ) {
            return null !== ZZ ? `failed: ${ZZ}` : null === fZ ? "joined" : `joined without the pack: ${fZ}`
          }(fZ, aZ),
          NZ = (null !== fZ && void 0 !== fZ ? fZ : aZ) === SZ ? `; cause: ${function(ZZ,fZ,QZ,aZ){var sZ,GZ,pZ,yZ;return null===ZZ?"pick not seen":"off_after_loss"===ZZ.reason?`off after a loss, ${"pack"===ZZ.source?function(ZZ,fZ){return ZZ?`stopping packs: iOS, ${null!==fZ&&void 0!==fZ?fZ:1} losses in a row within a day`:"stopping packs"}(QZ,aZ):`from ${null!==(yZ=ZZ.source)&&void 0!==yZ?yZ:"none"}`
      }
      `:"not_requested"===ZZ.reason?`
      not requested, from $ {
        null !== (pZ = ZZ.source) && void 0 !== pZ ? pZ : "none"
      }(setting $ {
        fZ.setting ? "on" : "off"
      })`:`
      $ {
        null !== (sZ = ZZ.reason) && void 0 !== sZ ? sZ : "none"
      }, from $ {
        null !== (GZ = ZZ.source) && void 0 !== GZ ? GZ : "none"
      }
      `}(eZ,dZ(),"ios"===(0,pZ.getOperatingSystem)(),function(){const ZZ=(0,vZ.q)().now;return"number"===typeof(null===ZZ||void 0===ZZ?void 0:ZZ.losses)?ZZ.losses:null}())}`: "";
      "outcome" !== yZ ? (XZ(`join ${sZ}: ${GZ.text}`), GZ.runs && (XZ(`join ${sZ}: needs WebGPU; ${null===eZ?"pick not seen":AZ(eZ)}`), XZ(`join ${sZ}: ${bZ(dZ())}`)), XZ(`join ${sZ}: ${rZ}${NZ}`)) : XZ(`join ${sZ}: ${rZ}${NZ}`)
    }

    function PZ(ZZ, fZ) {
      const QZ = LZ.loss();
      if ("none" === QZ) return;
      if ("cap" === QZ) return void XZ("further losses not logged");
      const aZ = dZ();
      XZ(function(ZZ, fZ, QZ) {
        return `loss (wasm): ${ZZ}${null===fZ?"":` ${JZ(fZ,nZ)}`}; ${QZ}`
      }(ZZ, fZ, `stored ${EZ((0,vZ.q)().now)}; holds ${aZ.lossHolds?"yes":"no"}, stops packs ${aZ.lossStopsPack?"yes":"no"}`))
    }
  },
  42259: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      d: () => sZ
    });
    const aZ = "renderer",
      sZ = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);