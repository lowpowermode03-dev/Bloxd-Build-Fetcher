export const id = 159;
export const ids = [159, 293];
export const modules = {
  39385: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(70);
    const VF = 2e3,
      UF = 10;

    function ZF(FF) {
      let {
        waiting: LF,
        store: yF,
        data: ZF,
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      } = FF;
      const NF = (0, EF.useRef)({
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      });
      NF.current = {
        arrived: pF,
        onArrived: uF,
        onGaveUp: HF
      }, (0, EF.useEffect)((() => {
        LF && NF.current.arrived(ZF) && NF.current.onArrived()
      }), [LF, ZF]), (0, EF.useEffect)((() => {
        if (!LF) return;
        let FF, EF = !1,
          ZF = 0;
        const pF = () => {
            FF = setTimeout((() => {
              uF()
            }), VF)
          },
          uF = async () => {
            ZF++, await yF.refresh(), EF || NF.current.arrived(yF.getState().data) || (ZF >= UF ? NF.current.onGaveUp() : pF())
          };
        return pF(), () => {
          EF = !0, clearTimeout(FF)
        }
      }), [LF, yF])
    }
  },
  39050: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      EverythingMenu: () => Ve
    });
    var EF = yF(70),
      VF = yF(87),
      UF = yF(1374),
      ZF = yF(1115),
      pF = yF(4224),
      uF = yF(104),
      HF = yF(1469),
      NF = yF(2639),
      rF = yF(6907),
      AF = yF(1859),
      CF = yF(15),
      JF = yF(1309),
      GF = yF(1325),
      eF = yF(1920),
      bF = yF(430),
      vF = yF(698),
      QF = yF(784),
      MF = yF(39052),
      wF = yF(2589),
      aF = yF(5114),
      RF = yF(1842),
      qF = yF(36),
      gF = yF(6759);
    const fF = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function tF(FF) {
      return fF.has(FF) ? NF.gameBridge.lookup("bR", null) : null
    }

    function XF(FF) {
      if (!(0, vF.J)(CF.b.get("clientEscMenuOptions")[FF])) return CF.b.get("clientEscMenuOptions")[FF];
      const LF = tF(FF);
      return null !== LF ? LF[fF.get(FF)] : qF.g.getItem(FF)
    }

    function kF(FF, LF, yF) {
      return null !== yF && FF >= LF && yF > FF
    }

    function PF(FF) {
      let LF, yF = null;
      const EF = {
        own(EF) {
          const VF = function(FF, LF) {
            if ((0, vF.J)(qF.g.getItem(FF))) return null;
            const yF = "vertical" === fF.get(FF) ? 1 : 0;
            return (0, wF.e)((0, rF.g)()[yF], LF[yF], (0, MF.d)(LF)[yF])
          }(FF, EF);
          return void 0 !== LF && VF === LF || (yF = VF), yF
        },
        toSave(FF, yF, VF) {
          const UF = EF.own(VF);
          return LF = kF(FF, yF, UF) ? UF : FF, LF
        }
      };
      return EF
    }

    function nF(FF, LF, yF) {
      return EF => {
        const VF = LF.own(yF);
        return kF(EF, FF, VF) ? `\u2066${`${VF}\xa0\u2192\xa0${EF}`}\u2069` : String(EF)
      }
    }

    function IF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
      if ("useTouchControls" === FF) return void(0, gF.e)(LF);
      FF in CF.b.get("clientEscMenuOptions") && CF.b.setClientEscMenuOptions({
        [FF]: LF
      });
      const EF = tF(FF);
      null !== EF && NF.gameBridge.send("setChunkAddDistance", {
        ...EF,
        [fF.get(FF)]: LF
      }), qF.g.setItem(FF, yF)
    }
    var DF = yF(865),
      WF = yF(1965);
    const KF = /party\s*voice/i;
    let cF = !1;

    function mF(FF) {
      return Object.keys(FF).some((FF => FF.startsWith("__reactFiber$")))
    }
    const hF = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function zF(FF) {
      var LF;
      return (null !== (LF = FF.textContent) && void 0 !== LF ? LF : "").replace(/\s+/g, " ").trim()
    }

    function BF(FF) {
      for (const LF of function(FF) {
          const LF = new Set;
          for (const yF of FF.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) LF.add(yF);
          for (const yF of [FF, ...FF.querySelectorAll(hF)])
            for (const FF of yF.children) LF.add(FF);
          return [...LF]
        }(FF))
        if (!mF(LF) || !LF.matches(hF) && KF.test(zF(LF))) return LF;
      return null
    }

    function oF(FF) {
      return FF.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const sF = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function SF(FF) {
      const LF = document.createTreeWalker(FF, NodeFilter.SHOW_TEXT, {
        acceptNode: FF => {
          var LF, yF;
          return sF.has(null !== (LF = null === (yF = FF.parentElement) || void 0 === yF ? void 0 : yF.tagName.toUpperCase()) && void 0 !== LF ? LF : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let UF = LF.nextNode(); null !== UF; UF = LF.nextNode()) {
        var yF;
        const FF = (null !== (yF = UF.textContent) && void 0 !== yF ? yF : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== FF) {
          var EF, VF;
          return (null !== (EF = null === (VF = FF.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === VF ? void 0 : VF[0]) && void 0 !== EF ? EF : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function lF(FF, LF) {
      const yF = oF(LF).slice(0, 40) || "blank";
      return `${(oF(FF.toLowerCase())||"none").slice(0,Math.max(23,DF.mb-1-yF.length))}:${yF}`.slice(0, DF.mb)
    }
    const OF = ["bug", "feedback"],
      jF = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      YF = ["idea", "balance", "like", "dislike", "other"],
      xF = {
        bug: jF,
        feedback: YF
      },
      TF = ["minor", "moderate", "urgent"];
    const iF = ["image/png", "image/jpeg", "image/webp"],
      dF = [...iF, "video/mp4", "video/webm"];
    const FL = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      LL = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var yL = yF(39056),
      EL = yF(683),
      VL = yF(1494),
      UL = yF(1484),
      ZL = yF(1379);
    const pL = 1024 * Number.parseInt("32KB", 10),
      uL = ["recentErrors", "deviceLines"];

    function HL(FF) {
      var LF;
      return (new TextEncoder).encode(null !== (LF = JSON.stringify(FF)) && void 0 !== LF ? LF : "").length
    }

    function NL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var FF, LF;
          const yF = null !== (FF = null === (LF = ZL.userContextManager.peekCurrentUserContext()) || void 0 === LF ? void 0 : LF.getMetricsCookies()) && void 0 !== FF ? FF : null;
          return pL - (null === yF ? 4096 : HL(yF) + 512)
        }(),
        yF = FF;
      for (const EF of uL) {
        if (HL(yF) <= LF) break;
        const FF = {
          ...yF.context
        };
        delete FF[EF], yF = {
          ...yF,
          context: FF
        }
      }
      return yF
    }
    var rL = yF(705),
      AL = yF(419),
      CL = yF(1968),
      JL = yF(2309),
      GL = yF(7270),
      eL = yF(2484),
      bL = yF(1765),
      vL = yF(1175),
      QL = yF(1516),
      ML = yF(2369),
      wL = yF(1153),
      aL = yF(1768),
      RL = yF(1904);

    function qL(FF, LF) {
      const yF = 10 ** LF;
      return Math.round(FF * yF) / yF
    }

    function gL(FF, LF) {
      return `${qL(FF,1)}x${qL(LF,1)}`
    }

    function fL(FF, LF, yF, EF) {
      return `${gL(FF,LF)}+${qL(yF,1)}+${qL(EF,1)}`
    }

    function tL() {
      var FF, LF;
      const yF = [`inner ${gL(window.innerWidth,window.innerHeight)}`, `screen ${gL(window.screen.width,window.screen.height)}`],
        EF = window.visualViewport;
      EF && yF.push(`visual ${fL(EF.width,EF.height,EF.offsetLeft,EF.offsetTop)}@${qL(EF.scale,2)}`), yF.push(`dpr ${qL(window.devicePixelRatio,2)}`, "fullscreen " + ((0, RL.n)() ? "yes" : "no"));
      const VF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.type;
      VF && yF.push(`orientation ${VF}`);
      const UF = null !== (LF = document.getElementById("wasm-game-canvas")) && void 0 !== LF ? LF : document.getElementById("noa-canvas");
      if (UF) {
        const FF = UF.getBoundingClientRect(),
          LF = "hidden" === getComputedStyle(UF).visibility ? " hidden" : "";
        yF.push(`canvas ${fL(FF.width,FF.height,FF.left,FF.top)}${LF}`)
      } else yF.push("canvas none");
      return yF.join(" ")
    }
    let XL = null;
    var kL = yF(2452);
    async function PL(FF) {
      const LF = FL,
        EF = (0, vL.c)(),
        VF = {
          build: "" === EF ? String(rL.d) : `${rL.d}+${EF}`,
          client: eL.p.client,
          site: QF.siteUsed,
          userAgent: navigator.userAgent.slice(0, LF.userAgentLength),
          language: QL.f.get().getCurrentLanguageCode()
        },
        UF = (0, wL.peekVisitSessionId)();
      null !== UF && (VF.visitSessionId = UF);
      const ZF = (0, CL.d)().route.slice(0, LF.routeLength);
      "" !== ZF && (VF.route = ZF), VF.viewport = function() {
        var FF;
        return null !== (FF = XL) && void 0 !== FF ? FF : tL()
      }().slice(0, LF.stringLength);
      const pF = (0, GL.g)();
      null !== pF && (VF.replayRecordingId = pF);
      const uF = JL.appBridge.appHello;
      if (uF) {
        VF.app = {
          platform: uF.platform
        };
        const FF = [uF.appVersion, "" === uF.build ? "" : `(${uF.build})`].filter(Boolean).join(" ");
        "" !== FF && (VF.app.version = FF.slice(0, LF.stringLength))
      }
      const HF = (0, aL.j)();
      null !== HF.renderBackend && (VF.renderBackend = HF.renderBackend.slice(0, LF.stringLength));
      const NF = (0, bL.b)();
      if (null !== NF.gameNameWithVariation) {
        VF.game = NF.gameNameWithVariation, null !== NF.lobbyName && (VF.lobby = (0, AL.v)(NF.lobbyName) ? String(NF.lobbyName) : "private");
        const FF = function(FF) {
          if (null !== FF) try {
            return new URL(FF).host || void 0
          } catch {
            return
          }
        }(NF.websocketUrl);
        void 0 !== FF && (VF.serverId = FF.slice(0, LF.stringLength)), null !== HF.fps && (VF.fps = Math.round(10 * HF.fps) / 10), null !== HF.pingMs && (VF.pingMs = Math.round(HF.pingMs))
      } else void 0 !== FF && "" !== FF && (VF.game = FF.slice(0, LF.stringLength));
      const rF = function() {
        const FF = FL.recentErrorFieldLength;
        return (0, kL.k)().slice(-FL.recentErrors).map((LF => {
          let {
            atMs: yF,
            kind: EF,
            code: VF,
            message: UF,
            fingerprint: ZF
          } = LF;
          const pF = {
            atMs: Math.round(yF),
            kind: EF.slice(0, FF),
            code: VF.slice(0, FF),
            message: UF
          };
          return null !== ZF && (pF.fingerprint = ZF), pF
        }))
      }();
      rF.length > 0 && (VF.recentErrors = rF);
      const AF = await async function() {
        let FF;
        return await (0, ML.e)((async () => {
          const LF = await yF.e(38).then((() => yF(10413)));
          await (0, ML.e)(LF.clientHintsRead, 300), FF = LF.debugDeviceLines().slice(0, FL.deviceLines).map((FF => FF.slice(0, FL.deviceLineLength)))
        })().catch((FF => {
          console.warn("The player report's device lines didn't load", FF)
        })), 1500), FF
      }();
      return void 0 !== AF && (VF.deviceLines = AF), VF
    }
    var nL = yF(1745),
      IL = yF(1715);
    let DL = null,
      WL = null,
      KL = !1,
      cL = null,
      mL = 0;
    const hL = new Set;

    function zL() {
      var FF;
      return !0 === (null !== (FF = DL) && void 0 !== FF ? FF : WL) && !KL
    }

    function BL() {
      for (const LF of [...hL]) try {
        LF()
      } catch (FF) {
        console.warn("A player report listener threw", FF)
      }
    }

    function oL() {
      return null !== cL || null !== DL || performance.now() < mL || (cL = (0, IL.j)(nL.ab).catch((FF => (console.warn("The player reports flag couldn't be read", FF), null))).then((FF => {
        cL = null;
        const LF = zL();
        var yF;
        null === FF || FF.Ar ? (mL = performance.now() + 6e4, WL = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.on) && void 0 !== yF ? yF : null) : DL = FF.on, zL() !== LF && BL()
      }))), zL()
    }

    function sL(FF) {
      const {
        maxAttachments: LF,
        contentTypes: yF
      } = function(FF) {
        return FF ? {
          maxAttachments: 2,
          contentTypes: iF
        } : {
          maxAttachments: 5,
          contentTypes: dF
        }
      }(FF);
      return {
        maxFiles: LF,
        contentTypes: yF,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function SL() {
      return sL(function() {
        var FF;
        const LF = null === (FF = ZL.userContextManager.peekCurrentUserContext()) || void 0 === FF ? void 0 : FF.signedInAccountId();
        return void 0 === LF || null === LF
      }())
    }

    function lL(FF, LF) {
      let {
        kind: yF,
        category: EF,
        severity: VF,
        text: UF,
        files: ZF
      } = FF;
      if (!(yF in xF)) return "invalid";
      if (!xF[yF].includes(EF)) return "badCategory";
      if (! function(FF, LF) {
          return void 0 === LF || null === LF ? "bug" !== FF : TF.includes(LF)
        }(yF, VF)) return "badSeverity";
      if (UF.length < LF.minTextLength) return "textTooShort";
      if (UF.length > LF.maxTextLength) return "textTooLong";
      if (ZF.length > LF.maxFiles) return "tooManyAttachments";
      for (const pF of ZF) {
        if (!LF.contentTypes.includes(pF.type)) return "attachmentTypeNotAllowed";
        if (pF.size < 1) return "invalid";
        if (pF.size > LF.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function OL(FF, LF) {
      const yF = new Set,
        EF = new Set;
      return await Promise.all(FF.map((async FF => {
        const VF = LF[FF.index];
        void 0 === VF || EF.has(FF.index) || (EF.add(FF.index), await async function(FF, LF) {
          try {
            const yF = await fetch(FF.uploadUrl, {
                method: "PUT",
                headers: FF.headers,
                body: LF,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, VL.C)(yL.s + (0, yL.v)(LF.size))
              }),
              EF = yF.ok || 412 === yF.status;
            return EF || console.warn(`A player report attachment's upload was answered ${yF.status}`), EF
          } catch (yF) {
            return console.warn("A player report attachment didn't upload", yF instanceof Error ? yF.name : ""), !1
          }
        }(FF, VF) && yF.add(FF.index))
      }))), LF.flatMap(((FF, LF) => yF.has(LF) ? [] : [LF]))
    }

    function jL(FF) {
      if (!(FF instanceof EL.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === FF.httpCode) {
        const LF = FF.responseBody,
          yF = function(FF) {
            return "string" === typeof FF && LL.includes(FF)
          }(null === LF || void 0 === LF ? void 0 : LF.reason) ? LF.reason : "invalid";
        return "disabled" === yF ? (function() {
          const FF = zL();
          KL = !0, FF && BL()
        }(), {
          ok: !1,
          reason: yF
        }) : "rateLimited" === yF ? {
          ok: !1,
          reason: yF
        } : {
          ok: !1,
          reason: "refused",
          refusal: yF
        }
      }
      return 429 === FF.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === FF.httpCode || 400 === FF.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function YL(FF) {
      return (0, ZL.postJsonWithMetricsCookiesAndJsonResponse)(`${UL.clientSideServerUrls.indexUrl}/index/player-report/submit`, FF, {
        retries: 0
      })
    }
    async function xL(FF) {
      try {
        if (!1 === DL || KL) return {
          ok: !1,
          reason: "disabled"
        };
        const yF = {
            ...FF,
            text: FF.text.trim(),
            files: [...FF.files]
          },
          EF = lL(yF, SL());
        if (null !== EF) return {
          ok: !1,
          reason: "refused",
          refusal: EF
        };
        const VF = yF.files.map((FF => ({
            contentType: FF.type,
            byteLength: FF.size
          }))),
          UF = await PL(yF.game).catch((FF => (console.warn("A player report's context couldn't be read", FF), {}))),
          ZF = {
            kind: yF.kind,
            category: yF.category,
            text: yF.text,
            attachments: VF,
            context: UF
          };
        let pF;
        void 0 !== yF.severity && (ZF.severity = yF.severity);
        try {
          pF = await async function(FF) {
            const LF = NL(FF);
            try {
              return await YL(LF)
            } catch (yF) {
              const EF = NL(FF, 0);
              if (!(yF instanceof EL.d) || 413 !== yF.httpCode || JSON.stringify(EF) === JSON.stringify(LF)) throw yF;
              return await YL(EF)
            }
          }(ZF)
        } catch (LF) {
          return jL(LF)
        }
        const uF = !0 === pF.attachmentsRefused,
          HF = uF ? [] : await OL(Array.isArray(pF.uploads) ? pF.uploads : [], yF.files);
        return {
          ok: !0,
          reportId: String(pF.reportId),
          attachmentsFailed: HF.length,
          attachmentsRefused: uF
        }
      } catch (yF) {
        return console.warn("A player report couldn't be sent", yF instanceof Error ? yF.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function TL() {
      const [FF, LF] = (0, EF.useState)(oL);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF(oL())
        };
        return FF(), yF = FF, hL.add(yF), () => {
          hL.delete(yF)
        };
        var yF
      }), []), FF
    }
    var iL = yF(39066),
      dL = yF(39073),
      Fy = yF(1936),
      Ly = yF(1824),
      yy = yF(1945),
      Ey = yF(2289),
      Vy = yF(10365),
      Uy = yF(39109),
      Zy = yF(4447),
      py = yF(1343);

    function uy(FF) {
      let {
        setApplySettingsCallback: LF
      } = FF;
      const {
        clientEscMenuOptions: yF
      } = (0, CF.k)(["clientEscMenuOptions"]), [VF, UF] = (0, EF.useState)(!1), [ZF, pF] = (0, EF.useState)(!1), [uF, HF] = (0, EF.useState)(6400), [NF, rF] = (0, EF.useState)(3600), [AF, JF] = (0, EF.useState)(!1), [GF, eF] = (0, EF.useState)(!1);

      function bF(FF) {
        const LF = "screenshot" === FF ? pF : UF;
        LF(!0);
        const yF = AF ? "normals" : GF ? "depth" : null;
        Uy.devTools.downloadScene(FF, {
          width: uF,
          height: NF,
          colouring: yF
        }).catch((FF => {
          console.error("Couldn't download the scene", FF)
        })).finally((() => {
          LF(!1)
        }))
      }
      return (0, py.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, py.jsx)(Fy.d, {
            onClick: Zy.h,
            children: "Open Console"
          })]
        }), (0, py.jsx)(Vy.e, {
          label: "Disable Ambient Occlusion",
          checked: yF.disableAmbientOcclusion,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              disableAmbientOcclusion: FF
            }), LF(Vy.l)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Uy.devTools.supports("ambientLight") && (0, py.jsx)(Vy.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: yF.ambientLightIntensity,
          onChange: FF => {
            Uy.devTools.setAmbientLightIntensity(FF).then((() => {
              CF.b.setClientEscMenuOptions({
                ambientLightIntensity: FF
              })
            })).catch((FF => {
              console.error("Couldn't set the ambient light", FF)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Uy.devTools.supports("weaponRaycasts") && (0, py.jsx)(Vy.e, {
          label: "Show Weapon Raycasts",
          checked: yF.showWeaponRaycasts,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              showWeaponRaycasts: FF
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, py.jsx)(Vy.e, {
          label: "Hide Nametags",
          checked: yF.hideNametags,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              hideNametags: FF
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Uy.devTools.supports("sceneDownload") && (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.e, {
            label: "Apply normal-based coloring",
            checked: AF,
            onClick: FF => {
              JF(FF), FF && eF(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, py.jsx)(Vy.e, {
            label: "Apply depth-based coloring",
            checked: GF,
            onClick: FF => {
              eF(FF), FF && JF(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, py.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, py.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, py.jsx)(Ey.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (FF, LF) => {
                const yF = parseInt(FF) || 6400;
                HF(yF)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: uF.toString()
            }), (0, py.jsx)("span", {
              children: "X"
            }), (0, py.jsx)(Ey.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (FF, LF) => {
                const yF = parseInt(FF) || 3600;
                rF(yF)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: NF.toString()
            }), (0, py.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, py.jsxs)(Fy.d, {
                onClick: () => {
                  bF("screenshot")
                },
                disabled: ZF,
                children: [ZF && (0, py.jsx)(yy.c, {}), "Download Screenshot"]
              }), (0, py.jsxs)(Fy.d, {
                onClick: () => {
                  bF("glb")
                },
                disabled: VF,
                children: [VF && (0, py.jsx)(yy.c, {}), "Download GLB"]
              })]
            })]
          }), (0, py.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Hy = yF(3907),
      Ny = yF(5728),
      ry = yF(38956),
      Ay = yF(4857),
      Cy = yF(4877),
      Jy = yF(1533),
      Gy = yF(725),
      ey = yF(2001),
      by = yF(4535);

    function vy() {
      const {
        t: FF
      } = (0, HF.H)(), {
        userContext: LF
      } = (0, UF.e)(), yF = (0, ey.useNavigatePreserveSearch)();
      return (0, py.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, py.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, Jy.e)(LF.getPlayerName(), !uF.featureFlags.canSeeRealPlayerNames)
        }), (0, py.jsxs)(Fy.R, {
          className: "AccountSettingsEditName",
          title: FF("playerProfile:changeName"),
          onClick: () => {
            (0, by.j)(), yF((0, Gy.g)({
              name: LF.getPlayerName()
            }), {
              state: by.c
            })
          },
          children: [(0, py.jsx)(Ly.b, {
            name: "pen"
          }), " ", FF("general:edit")]
        })]
      })
    }
    var Qy = yF(4466),
      My = yF(2832),
      wy = yF(2946),
      ay = yF(38934),
      Ry = yF(1984),
      qy = yF(439),
      gy = yF(669),
      fy = yF(4100),
      ty = yF(2763),
      Xy = yF(6721),
      ky = yF(1496),
      Py = yF(4697),
      ny = yF(1789),
      Iy = yF(4648),
      Dy = yF(5099);

    function Wy(FF) {
      let {
        preview: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), EF = (0, Dy.f)(LF, "store:retiredRankRefundText"), VF = LF.premiumCurrency.toLocaleString();
      return (0, py.jsx)(py.Fragment, {
        children: yF("store:retiredRankRefundText", {
          time: EF,
          amount: VF,
          superFriendLimit: (0, ky.b)([gy.v.rank]),
          friendLimit: (0, ky.b)([])
        })
      })
    }

    function Ky(FF, LF) {
      ny.NotificationProvider.showAlertPopup({
        title: FF,
        textOpts: LF,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function cy(FF, LF, yF) {
      const EF = LF instanceof EL.d ? LF.errorMessageForUser : null;
      null === EF && console.error(`Retired rank refund: ${FF} failed:`, LF), Ky(null !== EF && void 0 !== EF ? EF : yF)
    }

    function my(FF) {
      let {
        className: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), [VF, UF] = (0, EF.useState)(!1);
      return (0, py.jsx)(Fy.e, {
        className: LF,
        loading: VF,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          UF(!0), async function() {
            let FF;
            try {
              FF = await (0, Py.h)()
            } catch (LF) {
              return void cy("loading the preview", LF, "store:rankCheckFailed")
            }
            if (!0 === await ny.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, py.jsx)(Wy, {
                  preview: FF
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const FF = await (0, Py.l)();
              (await ZL.userContextManager.getCurrentUserContext()).setRanks(FF.ranks), Iy.premiumCurrencyWalletStore.refresh(), Ky("store:retiredRankRefunded", {
                title: {
                  amount: FF.premiumCurrency.toLocaleString()
                }
              })
            } catch (LF) {
              cy("refunding", LF, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            UF(!1)
          }))
        },
        children: yF("store:retiredRankRefund")
      })
    }
    var hy = yF(4713),
      zy = yF(6705),
      By = yF(6713);
    var oy = yF(6579),
      sy = yF(4865),
      Sy = yF(4760),
      ly = yF(2753),
      Oy = yF(9972);
    var jy = yF(5092);

    function Yy(FF) {
      var LF;
      let {
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = function() {
        const {
          userContext: FF
        } = (0, UF.e)(), {
          superRankInfo: LF
        } = FF, yF = (0, qy.oc)(LF) ? LF.tier : null, EF = null === yF ? null : (0, gy.k)(yF), VF = null === EF ? null : {
          entitlementId: EF,
          placementId: (0, fy.k)(gy.f.id).placementId,
          renewalPlacementIdOf: FF => (0, Sy.c)({
            productId: FF
          }) ? ly.t : null
        }, ZF = (0, Oy.e)(VF, null !== yF || FF.ranksMayChange);
        return {
          ...ZF,
          tierId: null === ZF.subscription ? null : yF
        }
      }(), ZF = null === VF.tierId ? "" : EF((0, fy.k)(VF.tierId).nameKey), pF = null === (LF = VF.subscription) || void 0 === LF ? void 0 : LF.info, uF = void 0 !== pF && (0, Sy.c)({
        productId: (0, Oy.c)(pF)
      });
      return (0, py.jsx)(jy.f, {
        management: VF,
        name: ZF,
        weeklyName: uF ? EF("store:weeklyPlan", {
          rank: ZF
        }) : null,
        className: yF
      })
    }
    var xy = yF(5079),
      Ty = yF(3234),
      iy = yF(4678),
      dy = yF(2718),
      FE = yF(4735),
      LE = yF(4656),
      yE = yF(2184),
      EE = yF(4779),
      VE = yF(5081),
      UE = yF(5073);

    function ZE(FF) {
      const {
        t: LF,
        selectedLanguage: yF
      } = (0, HF.H)(), {
        userContext: VF
      } = (0, UF.e)(), {
        superRankInfo: ZF
      } = VF, pF = (0, dy.usePurchasesAllowed)(), uF = FF && ((0, qy.oc)(ZF) || VF.ranksMayChange) && pF, {
        accountId: NF,
        data: rF
      } = (0, LE.h)(EE.b, uF);
      if ((0, EF.useEffect)((() => {
          if (uF) return EE.b.watchAccount(), EE.b.refreshOnPush(yE.e, "billing")
        }), [uF]), !uF || !(0, qy.oc)(ZF) || null === rF || NF !== VF.whamm) return null;
      const AF = (0, gy.k)(ZF.tier),
        CF = null === AF ? null : (0, UE.d)(rF, AF, Date.now());
      if (null === CF) return null;
      const JF = CF.renews ? "store:renewsOn" : "store:endsOn",
        GF = (0, HF.f)(yF.code, JF, CF.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        eF = (0, dy.getBillingStore)(),
        bF = null !== eF && (0, FE.j)(eF) ? (0, VE.j)(rF, eF) : null;
      return {
        text: LF(JF, {
          date: GF
        }),
        manageUrl: bF
      }
    }
    var pE = yF(5202),
      uE = yF(5295),
      HE = yF(1302),
      NE = yF.n(HE);

    function rE(FF) {
      let {
        subscribable: LF,
        days: yF,
        price: VF,
        buying: UF,
        onBuyDays: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), [uF, NF] = (0, EF.useState)(dy.subscriptionsSold), rF = (0, pE.g)(LF && uF), AF = LF && uF && !rF;
      return (0, py.jsxs)(py.Fragment, {
        children: [LF && (0, py.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, py.jsx)(uE.d, {
            onOfferedChange: NF,
            source: "accountSettings"
          })
        }), AF && (0, py.jsx)(pE.d, {
          days: yF,
          price: VF,
          disabled: UF,
          onClick: ZF
        }), !AF && (0, py.jsxs)(Fy.i, {
          className: NE()("AccountSettingsHyperRankProlong", {
            GemSalientB: rF
          }),
          loading: UF,
          onClick: ZF,
          children: [(0, py.jsx)(fy.d, {}), pF("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: yF,
            price: VF
          })]
        })]
      })
    }
    var AE = yF(1546),
      CE = yF(38960),
      JE = yF(5662),
      GE = yF(4175);

    function eE() {
      const {
        t: FF
      } = (0, HF.H)(), {
        data: LF,
        failed: yF
      } = (0, LE.h)(JE.e, !0);
      return 0 === (null === LF || void 0 === LF ? void 0 : LF.length) || null === LF && !yF ? null : (0, py.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, py.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FF("paymentHistory:title")
        }), null === LF && yF && (0, py.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: FF("paymentHistory:loadFailed")
        }), null !== LF && (0, py.jsx)("ul", {
          className: "PaymentHistoryList",
          children: LF.map((LF => (0, py.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, py.jsx)(GE.b, {
              entry: LF
            }), (0, py.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, py.jsx)("div", {
                children: (0, GE.e)(FF, LF)
              }), (0, py.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(LF.at).toLocaleDateString(), "number" === typeof LF.orderId && ` \xb7 ${FF("paymentHistory:order",{orderId:LF.orderId})}`]
              })]
            })]
          }, (0, JE.c)(LF))))
        })]
      })
    }
    var bE = yF(2749),
      vE = yF(5062),
      QE = yF(9951),
      ME = yF(9953),
      wE = yF(9964),
      aE = yF(9996),
      RE = yF(3187),
      qE = yF(9974),
      gE = yF(4183),
      fE = yF(9994);

    function tE() {
      return bE.f ? (0, py.jsx)(XE, {}) : null
    }

    function XE() {
      var FF, LF;
      const {
        t: yF
      } = (0, HF.H)(), {
        data: EF,
        failed: VF
      } = (0, QE.i)(), UF = (0, Oy.e)(ME.h, !0), ZF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.active) && void 0 !== FF ? FF : [], pF = (0, wE.f)(UF), uF = (0, ME.g)(UF.subscription, null !== (LF = null === pF || void 0 === pF ? void 0 : pF.movingTo) && void 0 !== LF ? LF : null, ZF), NF = null !== EF && (EF.ownedCores > 0 || ZF.length > 0) || null !== UF.subscription && (null !== EF || VF), rF = null !== EF && UF.loaded && !NF, AF = (0, fE.h)(rF);
      return NF || null !== AF ? (0, py.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, py.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, py.jsx)(gE.h, {}), yF("memberCores:planName"), null !== EF && EF.ownedCores > 0 && (0, py.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", yF("memberCores:freeCount", {
              free: String(EF.freeCores),
              owned: String(EF.ownedCores)
            }), ")"]
          })]
        }), null !== AF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)("div", {
            className: "SettingNote",
            children: yF("memberCores:getNote")
          }), (0, py.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, py.jsxs)(Fy.i, {
              className: "AccountSettingsMemberCoresAction",
              to: RE.i,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: JF.d,
              children: [(0, py.jsx)(gE.h, {}), yF("memberCores:fromPrice", {
                price: (0, vE.f)(yF, AF.smallestPlan, "long")
              })]
            })
          })]
        }), NF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(qE.b, {
            management: UF,
            backsMemberships: null === EF || ZF.length > 0
          }), null === EF && (0, py.jsx)("div", {
            className: "SettingNote",
            children: yF("memberCores:loadFailed")
          }), ZF.length > 0 && (0, py.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, QE.g)(EF, UF) && (0, py.jsx)("div", {
              className: "SettingNote",
              children: yF("memberCores:coresEnded")
            }), ZF.map((FF => {
              var LF;
              return (0, py.jsx)(aE.e, {
                delegation: FF,
                endsAt: null !== (LF = uF.get(FF.delegationId)) && void 0 !== LF ? LF : null,
                compact: !0
              }, FF.delegationId)
            }))]
          }), (0, py.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, py.jsx)(Fy.e, {
              className: "AccountSettingsMemberCoresAction",
              to: RE.i,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: JF.d,
              children: yF("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var kE = yF(2950),
      PE = yF(39118),
      nE = yF(39125);

    function IE() {
      ny.NotificationProvider.showCustomPopup({
        body: FF => (0, py.jsx)(nE.d, {
          initialCode: null,
          onSpend: () => {
            FF(), (0, Ty.p)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function DE() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, PE.h)() ? (0, py.jsxs)("div", {
        className: "SettingBox",
        children: [(0, py.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FF("giftCardRedeem:settingsLabel")
        }), (0, py.jsx)(kE.e, {
          onClick: IE,
          children: FF("giftCardRedeem:link")
        })]
      }) : null
    }
    var WE = yF(5312),
      KE = yF(1512),
      cE = yF(7210),
      mE = yF(1059),
      hE = yF(1750),
      zE = yF(2992),
      BE = yF(4396);
    const oE = {
      appStore: {
        name: VE.m.appStore,
        ...bF.tc.appStore
      },
      googlePlay: {
        name: VE.m.googlePlay,
        ...bF.tc.googlePlay
      },
      discord: {
        name: VE.m.discord,
        ...bF.tc.discord
      }
    };

    function sE(FF) {
      let {
        warnings: LF,
        subscriptions: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [LF.map((FF => (0, py.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: EF(FF)
        }, FF))), null === yF && (0, py.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: EF("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== yF && yF.length > 0 && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: EF("auth:deleteAccountStoreSubscriptions")
          }), (0, py.jsx)(BE.d, {
            className: "DeleteAccountSubtitleLinks",
            links: yF.map((FF => {
              let {
                store: LF,
                managementUrl: yF
              } = FF;
              return {
                ...oE[LF],
                url: yF
              }
            }))
          })]
        })]
      })
    }

    function SE(FF) {
      let {
        deletion: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, HF.H)(), VF = FF => null === FF ? "" : (0, HF.f)(EF.code, LF.message, FF, {
        dateStyle: "medium"
      });
      return (0, py.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [yF(LF.message, {
          date: VF(LF.erasesAt),
          until: VF(LF.keptUntil),
          reviewDate: VF(LF.reviewAt)
        }), (0, py.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: yF("auth:accountDeletionFooter")
        })]
      })
    }
    var lE = yF(7233);

    function OE() {
      const {
        userContext: FF,
        isUserContextUpdating: LF
      } = (0, UF.e)(), {
        t: yF
      } = (0, HF.H)(), [VF, ZF] = (0, EF.useState)(!1), [pF, NF] = (0, EF.useState)(null), [rF, AF] = (0, EF.useState)(null), JF = (0, zE.c)(), GF = LF || VF, eF = VF || LF && (null === rF || void 0 === rF ? void 0 : rF.account) === FF.whamm;
      return (0, py.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, py.jsxs)(kE.e, {
          onClick: async function() {
            if (!VF) {
              ZF(!0);
              try {
                const LF = await async function() {
                  const [LF, EF] = await Promise.all([(0, VE.c)(), YE(FF)]);
                  if (!JF.current) return KE.d.ok();
                  const VF = (0, Jy.e)(FF.getPlayerName(), !uF.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await ny.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: VF
                        }
                      },
                      subtitle: (0, py.jsx)(sE, {
                        warnings: jE(FF.hasLogin(), EF),
                        subscriptions: LF
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: EF ? yF("auth:deleteAccountTypedConfirm", {
                        playerName: VF
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return KE.d.ok();
                  const UF = await (0, ZL.postJsonWithMetricsCookiesAndJsonResponse)(`${UL.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: CF.b.get("gameState")
                  }, {
                    retries: 3
                  }, FF.getMetricsCookies());
                  if (UF.error) return KE.d.error(UF.error);
                  const {
                    deletion: ZF
                  } = UF;
                  return await ny.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, py.jsx)(SE, {
                      deletion: ZF
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, QF.isDiscordClient)() && (0, hE.p)("User deleted their account"), lE.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), AF({
                    account: FF.whamm
                  }), (0, cE.h)(FF.whamm, {
                    keepStoredGuest: !0
                  }), KE.d.ok()
                }(), EF = LF.isError() ? LF.asError().message : null;
                NF(EF)
              } catch (LF) {
                console.error("Failed to delete account:", LF), NF(yF("auth:genericDeleteAccountError"))
              }
              ZF(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: GF,
          children: [yF("auth:deleteAccount"), eF ? (0, py.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, py.jsx)(yy.c, {})
          }) : (0, py.jsx)(Ly.b, {
            name: "arrow-up-right-from-square"
          })]
        }), pF && (0, py.jsx)("div", {
          className: "DeleteAccountError",
          children: pF
        })]
      })
    }

    function jE(FF, LF) {
      const yF = FF ? ["auth:deleteAccountPromptWarning"] : [LF ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, QF.isDiscordClient)() ? [...yF, "auth:discordActivityKickWarning"] : yF
    }
    async function YE(FF) {
      try {
        const {
          accountCreatedAt: LF
        } = await (0, mE.f)(Ry.b.getPlayerProfile(FF, {
          lowerCaseName: FF.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== LF && Date.now() - LF >= 7 * qy.e
      } catch (LF) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", LF), !0
      }
    }
    var xE = yF(5411),
      TE = yF(6549),
      iE = yF(6547);

    function dE() {
      const {
        t: FF
      } = (0, HF.H)(), {
        blockNonFriends: LF
      } = (0, CF.k)(["blockNonFriends"]), {
        userContext: yF
      } = (0, UF.e)(), [VF, ZF] = (0, EF.useState)(!1), [pF, uF] = (0, EF.useState)(!1);
      return (0, py.jsx)(Vy.e, {
        label: FF("settingsMenu:blockNonFriends"),
        circleInfoText: FF("settingsMenu:blockNonFriendsInfo"),
        note: pF ? FF("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: LF,
        disabled: VF,
        onClick: FF => {
          (0, WF.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: FF ? "on" : "off"
          }), ZF(!0), uF(!1), Ry.b.setBlockNonFriends(yF, FF).then((() => {
            CF.b.set({
              blockNonFriends: FF
            })
          })).catch((FF => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", FF), uF(!0)
          })).finally((() => {
            ZF(!1)
          }))
        }
      })
    }

    function FV() {
      const {
        t: FF
      } = (0, HF.H)(), {
        data: LF,
        failed: yF
      } = (0, LE.h)(xE.d, !0), EF = null === LF ? null : (0, xE.f)(LF);
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(dE, {}), (0, py.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, py.jsx)("div", {
            className: "AccountSettingsLabel",
            children: FF("settingsMenu:blockedAndIgnoredPlayers")
          }), null === EF && !yF && (0, py.jsx)(yy.c, {}), null === EF && yF && (0, py.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [FF("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, py.jsx)(Fy.d, {
              className: "SmallTextLight",
              onClick: () => {
                xE.d.refresh()
              },
              children: FF("general:tryAgain")
            })]
          }), 0 === (null === EF || void 0 === EF ? void 0 : EF.length) && (0, py.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: FF("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== EF && EF.length > 0 && (0, py.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: EF.map((LF => {
              let {
                name: yF,
                exclusion: EF
              } = LF;
              const VF = iE.f[EF];
              return (0, py.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, py.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: yF
                }), (0, py.jsx)(Fy.e, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, TE.g)(VF, yF, {
                      chatMessage: null
                    })
                  },
                  children: FF(iE.j[VF].text)
                })]
              }, yF)
            }))
          })]
        })]
      })
    }
    const LV = (0, EF.memo)((function(FF) {
      var LF;
      let {
        inGame: yF
      } = FF;
      const {
        t: VF,
        selectedLanguage: ZF
      } = (0, HF.H)(), {
        hideSocialLocationFrom: pF
      } = (0, CF.k)(["hideSocialLocationFrom"]), NF = (0, dy.usePurchasesAllowed)(), rF = (0, WE.g)();
      (0, sy.j)();
      const AF = (0, Hy.e)(),
        {
          userContext: JF,
          isUserContextUpdating: GF
        } = (0, UF.e)();
      (0, Qy.h)();
      const eF = (0, qy._b)((0, HF.q)(ZF.code, "general:timeLeft"), JF.superRankInfo),
        bF = null === (LF = ZE(!0)) || void 0 === LF ? void 0 : LF.text,
        vF = Date.now(),
        QF = (0, ty.g)(vF),
        MF = (0, fy.t)(vF),
        wF = (0, ty.e)(vF),
        aF = (0, fy.k)(QF.id),
        {
          purchasing: RF,
          error: qF,
          purchase: gF
        } = (0, Ay.e)(Cy.e),
        fF = wF && (0, py.jsxs)(Fy.i, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, iy.c)({
              productId: MF.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, py.jsx)(fy.d, {}), VF(aF.giftKey)]
        }),
        tF = (0, fy.h)(JF.getPlayerRanks(), vF),
        XF = (0, fy.o)(JF.superRankInfo, vF),
        kF = function() {
          var FF;
          return (0, hy.b)(nL.ob, (null !== (FF = (0, By.f)()) && void 0 !== FF ? FF : zy.o).settingsLine)
        }(),
        PF = (0, oy.e)(null !== XF && void 0 !== XF ? XF : vF, "superRankEnds:settingsLine"),
        nF = QF.id !== gy.v.id || (0, qy.oc)(JF.superRankInfo),
        IF = nF && !tF && (0, qy.oc)(JF.superRankInfo) ? JF.superRankInfo : null,
        DF = eF ? VF("general:timeLeft", {
          time: eF
        }) : !(nF && NF) && bF,
        [KF, cF] = (0, EF.useState)(!1),
        mF = (0, EF.useRef)(null);
      (0, Ny.d)(mF, yF);
      const hF = (0, My.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        zF = JF !== ZL.NULL_USER_CONTEXT && !JF.isLoggedIn() && 0 !== (null === hF || void 0 === hF ? void 0 : hF.length),
        [BF, oF] = (0, EF.useState)([]),
        [sF, SF] = (0, EF.useState)(!1),
        lF = JF.playerHasRank("youtuber"),
        OF = (0, EF.useCallback)((() => Ry.b.getPlayerProfile(JF, {
          lowerCaseName: JF.getPlayerName().toLowerCase()
        }).then((FF => {
          oF(FF.socialLinks)
        })).catch((FF => {
          console.error("Failed to refresh social links", FF)
        }))), [JF]);
      (0, EF.useEffect)((() => {
        const FF = setInterval(AF, 1e3);
        return () => {
          clearInterval(FF)
        }
      }), [AF]), (0, EF.useEffect)((() => {
        if (!lF || GF) return;
        let FF = !1;
        return SF(!0), oF([]), Ry.b.getPlayerProfile(JF, {
          lowerCaseName: JF.getPlayerName().toLowerCase()
        }).then((LF => {
          FF || oF(LF.socialLinks)
        })).catch((FF => {
          console.error("Failed to load social links", FF)
        })).finally((() => {
          FF || SF(!1)
        })), () => {
          FF = !0
        }
      }), [lF, GF, JF]);
      const jF = (0, py.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [VF("homePage:discordNamePopupTitle"), (0, py.jsxs)(ey.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Gy.g)({
            name: JF.getPlayerName()
          }),
          showPress: !0,
          ...(0, Qy.c)(JF, {
            closeMenus: !yF,
            plainClicksOnly: !0
          }),
          children: [(0, py.jsx)(Ly.b, {
            name: "arrow-up-right-from-square"
          }), " ", VF(yF ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [yF && (0, py.jsx)(AE.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: VF("settingsMenu:accountSettingsInGameWarning")
        }), yF && (0, py.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [jF, (0, py.jsx)(vy, {})]
        }), (0, py.jsxs)("div", {
          ref: mF,
          className: NE()("AccountSettingsLockable", {
            AccountSettingsLocked: yF
          }),
          "data-pad-ignore": yF || void 0,
          children: [!yF && (0, py.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [jF, (0, py.jsx)(ay.b, {})]
          }), (0, py.jsx)(Vy.e, {
            label: (() => {
              if ((0, ky.h)(pF)) {
                const FF = (0, HF.q)(ZF.code, "general:timeLeft"),
                  LF = (0, qy.T)(FF, Date.now(), pF + ky.f);
                return `${VF("settingsMenu:hideSocialLocation")} (${VF("general:timeLeft",{time:LF})})`
              }
              return VF("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const FF = !(0, ky.h)(pF);
              (0, WF.reportAnalyticsClick)({
                id: "social.hide_location",
                value: FF ? "on" : "off"
              }), cF(!0), Ry.b.setHideSocialLocation(JF, FF).then((() => {
                CF.b.set({
                  hideSocialLocationFrom: FF ? Date.now() : null
                })
              })).finally((() => {
                cF(!1)
              }))
            },
            checked: (0, ky.h)(pF),
            disabled: KF
          }), lF && (0, py.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, py.jsx)("div", {
              className: "AccountSettingsLabel",
              children: VF("settingsMenu:socialLinks")
            }), sF && (0, py.jsx)(yy.c, {}), !sF && (0, py.jsx)(CE.b, {
              socialLinks: BF,
              editable: !0,
              userContext: JF,
              onLinksUpdated: OF
            })]
          }), !yF && (0, py.jsxs)("div", {
            className: "SettingBox",
            children: [(0, py.jsx)("div", {
              className: "AccountSettingsLabel",
              children: VF(zF ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, py.jsx)(wy.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, ry.f)(JF) && (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, py.jsx)(ry.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, py.jsx)(OE, {})]
          }), yF && (0, py.jsx)(OE, {}), null !== IF && (0, py.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, py.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, py.jsx)(fy.c, {
                tierId: IF.tier
              })
            }), (0, py.jsx)(Yy, {})]
          }), !tF && NF && (0, py.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, py.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, py.jsx)(fy.c, {
                tierId: QF.id
              })
            }), null !== XF && (0, py.jsx)(Xy.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: XF,
              timeLeft: kF ? PF : void 0
            }), (0, py.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, py.jsxs)(Fy.i, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Ty.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, py.jsx)(fy.d, {}), VF(null !== XF ? "store:upgradeToHyperRank" : aF.getKey)]
              }), null !== XF && (0, py.jsx)(my, {
                className: "AccountSettingsHyperRankProlong"
              }), fF]
            }), (0, py.jsx)(WE.b, {
              ...rF
            })]
          }), tF && (0, py.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, py.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, py.jsx)(fy.c, {
                tierId: QF.id
              }), DF && (0, py.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", DF, ")"]
              })]
            }), nF && (0, py.jsx)(Yy, {}), NF && wF && (0, py.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, qy.oc)(JF.superRankInfo) && (0, py.jsx)(rE, {
                subscribable: QF.id === gy.f.id,
                days: MF.product.days,
                price: MF.price,
                buying: RF,
                onBuyDays: () => {
                  gF(MF.id, "accountSettings")
                }
              }), fF]
            }), qF && (0, py.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: VF(qF)
            }), (0, py.jsx)(WE.b, {
              ...rF
            })]
          }), (0, py.jsx)(xy.d, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, py.jsx)(tE, {}), (0, py.jsx)(DE, {}), (0, py.jsx)(eE, {}), uF.featureFlags.useSocialFeatures && (0, py.jsx)(FV, {})]
        })]
      })
    }));
    var yV = yF(39152),
      EV = yF(5245),
      VV = yF(39167),
      UV = yF(2687),
      ZV = yF(12989),
      pV = yF(39174);

    function uV() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, UV.i)("localPlayerAlive") ? (0, py.jsx)(ZV.b, {
        icon: "camera-alt",
        title: FF("screenshotMode:title"),
        sub: FF("screenshotMode:entrySub"),
        onClick: pV.h
      }) : null
    }
    var HV = yF(39184),
      NV = yF(39191);
    const rV = [.8, .9, 1, 1.1, 1.25];

    function AV(FF, LF) {
      if (null !== FF && "site" !== FF) return LF("disableChat" === FF ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const CV = (0, EF.memo)((function(FF) {
      let {
        inGame: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, HF.H)(), {
        clientEscMenuOptions: VF,
        showDebugOverlay: UF,
        isTouchScreen: ZF
      } = (0, CF.k)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), NF = (0, pF.j)("hideCoordinates"), rF = (0, VV.k)(), AF = (0, NV.d)(VF, ZF);
      let JF = "settingsMenu:showCoordinates",
        GF = "settingsMenu:showChunkCoordinates";

      function eF(FF) {
        const LF = new Intl.DisplayNames([FF], {
          type: "language"
        }).of(FF);
        return LF.charAt(0).toUpperCase() + LF.slice(1)
      }
      return NF && (JF = "settingsMenu:showCoordinatesHidden", GF = "settingsMenu:showChunkCoordinatesHidden"), (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [LF && uF.featureFlags.canUseInviteLinks && (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: yF("settingsMenu:inviteLink")
          }), (0, py.jsx)(yV.f, {})]
        }), (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: yF("settingsMenu:language")
          }), (0, py.jsx)(EV.b, {
            options: Object.entries(HF.j).map((FF => {
              let [LF, yF] = FF;
              return {
                label: (0, py.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, py.jsx)("img", {
                    src: yF.flagImg,
                    alt: "flag"
                  }), (0, py.jsxs)("span", {
                    children: [eF(LF), " ", (0, py.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", LF, ")"]
                    })]
                  })]
                }),
                value: LF
              }
            })),
            value: EF.code,
            onChange: FF => {
              QL.f.get().setCurrentLanguage(FF.value)
            }
          })]
        }), (0, py.jsx)(Vy.f, {
          label: yF("settingsMenu:uiSize"),
          options: rV.map((FF => ({
            value: String(FF),
            label: `${Math.round(100*FF)}%`
          }))),
          value: String(VF.uiSize),
          onChange: FF => {
            CF.b.setClientEscMenuOptions({
              uiSize: Number(FF)
            })
          },
          circleInfoText: yF("settingsMenu:uiSizeInfo")
        }), LF && ZF && (0, HV.e)() && (0, py.jsx)(uV, {}), !(0, uF.isMobileApp)() && (0, RL.h)() && uF.featureFlags.useForceRotateForceFullscreenOverlay && (0, py.jsx)(Vy.e, {
          label: yF("settingsMenu:disableFullscreenMode"),
          checked: VF.disableFullscreen,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              disableFullscreen: FF
            })
          }
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.e, {
            label: yF(JF),
            checked: VF.showCoordinates,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showCoordinates: FF
              })
            },
            disabled: NF
          }), (0, py.jsx)(Vy.e, {
            label: yF(GF),
            checked: VF.showChunkCoordinates,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showChunkCoordinates: FF
              })
            },
            disabled: NF
          }), (0, py.jsx)(Vy.e, {
            label: yF("settingsMenu:showFps"),
            checked: VF.showFPS,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showFPS: FF
              })
            }
          }), VF.experimentalNewHud && (0, py.jsx)(Vy.f, {
            label: yF("hudInfo:position"),
            options: bF.Eb.filter((FF => (0, NV.c)(FF, ZF))).map((FF => ({
              value: FF,
              label: yF(`hudInfo:${FF}`)
            }))),
            value: AF,
            onChange: FF => {
              !async function(FF) {
                if ("topRight" === FF) {
                  const FF = ny.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await FF.getResult()) return
                }
                CF.b.setClientEscMenuOptions({
                  hudInfoPosition: FF
                })
              }(FF)
            },
            circleInfoText: yF("hudInfo:positionInfo"),
            note: "topRight" === AF ? yF("hudInfo:topRightNote") : void 0
          }), "site" !== rF && (0, py.jsx)(Vy.e, {
            label: yF("settingsMenu:showChat"),
            checked: null === rF && VF.showChat,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showChat: FF
              })
            },
            disabled: null !== rF,
            note: AV(rF, yF)
          }), (0, py.jsx)(Vy.e, {
            label: yF("settingsMenu:showDebugOverlay"),
            checked: UF,
            onClick: FF => {
              CF.b.set({
                showDebugOverlay: FF
              })
            }
          }), (0, py.jsx)(Vy.e, {
            label: yF("settingsMenu:showNewItemIndicator"),
            checked: VF.showNewItemIndicator,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showNewItemIndicator: FF
              })
            }
          }), (0, py.jsx)(Vy.e, {
            label: yF("settingsMenu:showTeamSymbols"),
            checked: VF.showTeamSymbols,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showTeamSymbols: FF
              })
            },
            circleInfoText: yF("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, py.jsx)(Vy.e, {
          label: yF("settingsMenu:legacyNavigationBar"),
          checked: VF.legacyNavigationBar,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              legacyNavigationBar: FF
            })
          },
          circleInfoText: yF("settingsMenu:legacyNavigationBarInfo")
        }), (0, py.jsx)(Vy.e, {
          label: yF("newHud:setting"),
          checked: VF.experimentalNewHud,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              experimentalNewHud: FF
            }), (0, WF.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: FF ? "on" : "off"
            })
          },
          circleInfoText: yF("newHud:settingInfo")
        })]
      })
    }));

    function JV(FF) {
      return `${Math.round(100*FF)}%`
    }
    const GV = (0, EF.memo)((function() {
      const {
        t: FF
      } = (0, HF.H)(), {
        soundVolume: LF,
        musicVolume: yF,
        clientEscMenuOptions: EF
      } = (0, CF.k)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.i, {
            name: FF("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: yF,
            onChange: FF => {
              CF.b.set({
                musicVolume: Math.round(100 * FF) / 100
              })
            },
            format: JV
          }), (0, py.jsx)(Vy.i, {
            name: FF("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: LF,
            onChange: FF => {
              CF.b.set({
                soundVolume: Math.round(100 * FF) / 100
              })
            },
            format: JV
          })]
        }), (0, py.jsx)(Vy.e, {
          label: FF("settingsMenu:showSoundDirections"),
          checked: EF.showSoundDirections,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              showSoundDirections: FF
            })
          },
          circleInfoText: FF("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var eV = yF(1045),
      bV = yF(3198),
      vV = yF(3192);
    const QV = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function MV() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, zE.c)(), {
        mobilePushNotificationsCanAsk: yF
      } = (0, CF.k)(["mobilePushNotificationsCanAsk"]), [VF, UF] = (0, EF.useState)(null), [ZF, pF] = (0, EF.useState)(!1), [uF, NF] = (0, EF.useState)(null), [rF, AF] = (0, EF.useState)(!1), JF = (0, EF.useCallback)((() => {
        (0, bV.d)().then((FF => {
          LF.current && (UF(FF), pF(!1))
        })).catch((FF => {
          console.error("Failed to load push notification targets:", FF), LF.current && pF(!0)
        }))
      }), [LF]), GF = (0, EF.useCallback)((() => {
        (0, vV.g)().then((FF => {
          LF.current && NF((() => FF))
        }))
      }), [LF]);
      (0, EF.useEffect)((() => {
        JF()
      }), [JF]), (0, EF.useEffect)((() => {
        GF()
      }), [GF, yF]), (0, eF.f)(bV.k, JF);
      const bF = null === VF ? [] : Object.keys(QV).filter((FF => VF[FF] > 0));
      return (0, py.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, py.jsx)("div", {
          className: "SliderText",
          children: FF("notificationSettings:pushNotifications")
        }), null === VF && ZF && (0, py.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsLoadFailed")
        }), null !== VF && 0 === bF.length && (0, py.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsNone")
        }), bF.length > 0 && (0, py.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: bF.map((LF => {
            var yF;
            return (0, py.jsx)("li", {
              children: FF(QV[LF], {
                count: null !== (yF = null === VF || void 0 === VF ? void 0 : VF[LF]) && void 0 !== yF ? yF : 0
              })
            }, LF)
          }))
        }), null !== uF && (0, py.jsx)(Fy.d, {
          className: "PushNotificationSettingsButton",
          loading: rF,
          onClick: () => {
            AF(!0), uF().catch((FF => {
              console.error("Failed to turn on push notifications:", FF)
            })).finally((() => {
              LF.current && (AF(!1), GF())
            }))
          },
          children: FF("notificationSettings:pushTurnOn")
        })]
      })
    }
    var wV = yF(4562),
      aV = yF(3171),
      RV = yF(2194);
    async function qV() {
      return "dailyDropReminderAsked_" + (await ZL.userContextManager.getCurrentUserContext()).whamm
    }

    function gV(FF) {
      return async function(FF) {
        if (FF.remindersOn || (0, CF.e)(CF.b.get("gameState"))) return null;
        const LF = await qV();
        if (null !== qF.g.getItem(LF)) return null;
        const [yF, EF] = await Promise.all([(0, vV.g)().catch((FF => (console.error("Couldn't tell whether this device can take push notifications:", FF), null))), fV()]);
        if (null === yF && !EF) return null;
        if (null !== yF && ((0, aV.b)() || (0, vV.h)())) return null;
        return {
          askedKey: LF,
          requester: yF
        }
      }(FF).catch((FF => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", FF), null)))
    }

    function fV() {
      return (0, bV.d)().then((FF => FF.app + FF.browser + FF.msnPlay > 0), (FF => (console.error("Couldn't tell where push notifications reach this account:", FF), !0)))
    }
    async function tV(FF) {
      const LF = (0, wV.u)({
          remindersOn: !0
        }),
        yF = null === FF ? Promise.resolve() : FF(),
        [EF, VF] = await Promise.allSettled([LF, yF]);
      "rejected" === EF.status && console.error("Failed to turn on Lucky Skin Block reminders:", EF.reason), "rejected" === VF.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", VF.reason), "rejected" !== EF.status && "rejected" !== VF.status || RV.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const XV = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      kV = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function PV(FF) {
      let {
        setting: LF,
        value: yF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), UF = (0, zE.c)(), [ZF, pF] = (0, EF.useState)(null), [uF, NF] = (0, EF.useState)(!1), [rF, AF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        "remindersOn" === LF && (0, vV.g)().then((FF => {
          UF.current && AF((() => FF))
        }), (FF => {
          console.error("Couldn't tell whether this device can take push notifications:", FF)
        }))
      }), [LF, UF]), (0, py.jsx)(Vy.e, {
        className: NE()({
          DailyDropSettingFailed: uF
        }),
        label: VF(kV[LF].label),
        checked: null !== ZF && void 0 !== ZF ? ZF : yF,
        note: uF ? VF("dailyDrop:settingFailed") : void 0,
        onClick: FF => {
          null === ZF && (pF(FF), NF(!1), FF && null !== rF && rF().catch((FF => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", FF)
          })), (0, wV.q)("daily_drop.setting", `${kV[LF].reportAs}_${FF?"on":"off"}`), "remindersOn" === LF && qV().then((FF => {
            qF.g.setItem(FF, !0)
          }), (FF => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", FF)
          })), (0, wV.u)("hidden" === LF ? {
            hidden: FF
          } : {
            remindersOn: FF
          }).catch((FF => {
            console.error(`Failed to save the Lucky Skin Block's ${LF} setting:`, FF), UF.current && NF(!0)
          })).finally((() => {
            UF.current && pF(null)
          })))
        }
      })
    }
    const nV = (0, EF.memo)((function() {
      const {
        t: FF
      } = (0, HF.H)(), {
        clientEscMenuOptions: LF
      } = (0, CF.k)(["clientEscMenuOptions"]), {
        userContext: yF
      } = (0, UF.e)(), EF = yF.dailyDrop;
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [uF.featureFlags.useSocialFeatures && (0, py.jsx)(Vy.f, {
          label: FF("notificationSettings:friendRequests"),
          options: eV.b.map((LF => ({
            value: LF,
            label: FF(XV[LF].label)
          }))),
          value: LF.friendRequestNotifications,
          onChange: FF => {
            CF.b.setClientEscMenuOptions({
              friendRequestNotifications: FF
            })
          },
          circleInfoText: (0, py.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: eV.b.map((LF => (0, py.jsxs)("div", {
              children: [(0, py.jsx)("b", {
                children: FF(XV[LF].label)
              }), ": ", FF(XV[LF].info)]
            }, LF)))
          })
        }), uF.featureFlags.useSocialFeatures && (0, py.jsx)(Vy.e, {
          label: FF("settingsMenu:showFriendOnlineToasts"),
          checked: LF.showFriendOnlineToasts,
          onClick: FF => {
            CF.b.setClientEscMenuOptions({
              showFriendOnlineToasts: FF
            })
          }
        }), null !== EF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(PV, {
            setting: "remindersOn",
            value: EF.remindersOn
          }), (0, py.jsx)(PV, {
            setting: "hidden",
            value: EF.hidden
          })]
        }), (0, py.jsx)(MV, {})]
      })
    }));
    var IV = yF(870),
      DV = yF(965),
      WV = yF(1e3),
      KV = yF(10338),
      cV = yF(5824),
      mV = yF(22),
      hV = yF(1070),
      zV = yF(1095),
      BV = yF(1078);

    function oV() {
      const {
        t: FF
      } = (0, HF.H)(), {
        clientEscMenuOptions: LF
      } = (0, CF.k)(["clientEscMenuOptions"]), yF = (0, BV.l)(hV.p), VF = (0, EF.useRef)({
        landscape: !1,
        portrait: !1
      });
      VF.current.landscape ||= (0, zV.e)(), VF.current.portrait ||= (0, zV.g)();
      const UF = function(FF, LF, yF) {
        return FF ? LF ? ["portrait", "landscape"] : ["portrait"] : yF ? ["landscape", "portrait"] : ["landscape"]
      }(yF, VF.current.landscape, VF.current.portrait);
      return (0, py.jsx)(py.Fragment, {
        children: UF.map((yF => {
          const EF = function(FF) {
              return "portrait" === FF ? "cameraFOVPortrait" : "cameraFOV"
            }(yF),
            VF = "portrait" === yF || UF.length > 1,
            ZF = FF("portrait" === yF ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, py.jsx)(Vy.i, {
            name: VF ? `${FF("settingsMenu:fieldOfView")} (${ZF})` : FF("settingsMenu:fieldOfView"),
            min: hV.h,
            max: hV.f,
            step: 1,
            initValue: LF[EF],
            onChange: FF => {
              CF.b.setClientEscMenuOptions("cameraFOVPortrait" === EF ? {
                cameraFOVPortrait: FF
              } : {
                cameraFOV: FF
              })
            }
          }, yF)
        }))
      })
    }
    var sV = yF(6916),
      SV = yF(39197);

    function lV() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), {
        clientEscMenuOptions: yF
      } = (0, CF.k)(["clientEscMenuOptions"]), [VF, UF] = (0, EF.useState)(!1), [ZF, pF] = (0, EF.useState)(!1), uF = () => {
        UF((0, SV.r)()), pF((0, sV.g)("pixelScale"))
      };
      (0, EF.useEffect)((() => (uF(), (0, SV.y)(uF))), []), (0, eF.f)("appManagerUpdated|clientEscMenuOptions", uF);
      const NF = yF.pixelSmoothing && (ZF || VF) ? (0, py.jsx)(OV, {
        on: !ZF
      }) : null;
      return (0, py.jsx)(Vy.i, {
        name: LF("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (FF = yF.pixelScale) && void 0 !== FF ? FF : 1,
        onChange: FF => {
          const LF = FF !== CF.b.get("clientEscMenuOptions").pixelScale || (0, SV.q)();
          LF && (0, sV.h)("pixelScale"), CF.b.setClientEscMenuOptions({
            pixelScale: FF
          }), LF && (0, SV.g)()
        },
        circleInfoText: LF("settingsMenu:pixelScaleInfo"),
        note: VF ? LF("settingsMenu:pixelScaleLowered") : void 0,
        format: FF => `${FF}x`,
        labelAction: NF
      })
    }

    function OV(FF) {
      let {
        on: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)();
      return (0, py.jsx)(Fy.R, {
        ariaLabel: yF("settingsMenu:pixelScaleAutoLabel"),
        active: LF,
        pressed: LF,
        onClick: () => {
          LF ? (0, sV.h)("pixelScale") : ((0, sV.d)("pixelScale"), CF.b.setClientEscMenuOptions({
            pixelScale: (0, uF.getDeviceDefaultPixelScale)()
          })), (0, SV.g)()
        },
        children: yF("settingsMenu:pixelScaleAuto")
      })
    }
    var jV = yF(39205),
      YV = yF(39208),
      xV = yF(39215);

    function TV(FF) {
      var LF, VF, UF;
      let {
        minChunkAddDist: ZF,
        getValue: NF,
        onChange: rF,
        setApplySettingsCallback: AF
      } = FF;
      const {
        t: JF
      } = (0, HF.H)(), {
        clientEscMenuOptions: GF
      } = (0, CF.k)(["clientEscMenuOptions", "showDistantNametags"]), [, QF] = (0, EF.useReducer)((FF => FF + 1), 0);
      (0, eF.f)("updatedChunkLoadDist", QF);
      const wF = (0, EF.useRef)(GF.antiAliasing),
        aF = (0, EF.useRef)(GF.useWebGpu),
        [RF, gF] = (0, EF.useState)(null),
        [fF, tF] = (0, EF.useState)(!1),
        [XF, kF] = (0, EF.useState)((() => (0, cV.e)(uF.featureFlags.settings.canUseShaderPacks))),
        [IF] = (0, EF.useState)((() => CF.b.isWebGpuDefaultOff())),
        [DF] = (0, EF.useState)(DV.i),
        [WF] = (0, EF.useState)(WV.l),
        [KF] = (0, EF.useState)((() => !0 === qF.g.getItem(bF.Lc)));
      (0, EF.useEffect)((() => {
        let FF = !1;
        return (0, uF.hasUsableWebGpuAdapter)().then((async LF => {
          const yF = !LF && await (0, xV.g)();
          FF || (gF(LF || yF), tF(yF))
        })), (0, cV.k)(uF.featureFlags.settings.canUseShaderPacks) && (0, KV.h)().then((async LF => {
          const EF = null !== LF && await async function(FF) {
            const [{
              isShaderPackActive: LF
            }, {
              loadPageShaderPackCompiler: EF
            }] = await Promise.all([yF.e(202).then((() => yF(10329))), Promise.all([yF.e(104), yF.e(198), yF.e(201)]).then((() => yF(10297)))]);
            return LF(FF, await EF())
          }(LF);
          FF || kF(EF)
        })), () => {
          FF = !0
        }
      }), []);
      const cF = (!(XF && !KF) || !fF) && RF,
        mF = function(FF, LF, yF, EF, VF, UF) {
          return UF ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(FF, LF) {
            return FF && !LF
          }(yF, EF) && !0 === LF ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== LF ? "settingsMenu:newWebGpu" : VF ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: FF && !1 !== LF,
            disabled: !0 !== LF
          }
        }(GF.useWebGpu, cF, XF, IF, DF, WF),
        hF = (0, pF.j)("lightingOverride"),
        zF = !(0, vF.J)(hF);
      let BF = "settingsMenu:enableLighting";
      zF && (BF = hF ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const oF = FF => {
          var LF, yF;
          const EF = null !== (LF = FF.antiAliasing) && void 0 !== LF ? LF : GF.antiAliasing,
            VF = null !== (yF = FF.useWebGpu) && void 0 !== yF ? yF : GF.useWebGpu,
            UF = EF !== wF.current || VF !== aF.current;
          AF(UF ? Vy.l : null)
        },
        sF = (0, pF.j)("fogChunkDistanceOverride"),
        SF = (0, pF.j)("fogBlockDistanceOverride"),
        lF = !(0, vF.J)(sF) || !(0, vF.J)(SF),
        OF = lF ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [jF, YF] = (0, MF.d)(ZF),
        [xF, TF] = (0, YV.b)(ZF),
        iF = JF("settingsMenu:chunkLoadDistanceDeviceLimit"),
        dF = Math.min(null !== (LF = NF("chunkHorizAddDist")) && void 0 !== LF ? LF : ZF[0], xF),
        [FL] = (0, EF.useState)((() => PF("chunkHorizAddDist"))),
        [LL] = (0, EF.useState)((() => PF("chunkVertAddDist"))),
        yL = !lF && function(FF, LF) {
          return !0 === FF.showFog && FF.fogChunkDistance > LF
        }(GF, dF);
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.i, {
            name: JF("settingsMenu:horizontalChunkLoadDistance"),
            min: ZF[0],
            max: jF,
            selectableMax: xF,
            cappedNote: iF,
            cappedNoteOnPush: !0,
            formatLabel: nF(xF, FL, ZF),
            step: 1,
            initValue: dF,
            onChange: FF => {
              !0 === NF("showFog") && FF < NF("fogChunkDistance") && rF("fogChunkDistance", FF), rF("chunkHorizAddDist", FF, FL.toSave(FF, xF, ZF)), mV.j.Hr("updatedChunkLoadDist")
            },
            circleInfoText: JF("settingsMenu:chunkLoadDistanceInfo")
          }), (0, py.jsx)(Vy.i, {
            name: JF("settingsMenu:verticalChunkLoadDistance"),
            min: ZF[1],
            max: YF,
            selectableMax: TF,
            cappedNote: iF,
            cappedNoteOnPush: !0,
            formatLabel: nF(TF, LL, ZF),
            step: 1,
            initValue: Math.min(null !== (VF = NF("chunkVertAddDist")) && void 0 !== VF ? VF : ZF[1], TF),
            onChange: FF => {
              rF("chunkVertAddDist", FF, LL.toSave(FF, TF, ZF)), mV.j.Hr("updatedChunkLoadDist")
            },
            circleInfoText: JF("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.e, {
            label: JF(OF),
            checked: GF.showFog,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showFog: FF
              })
            },
            disabled: lF,
            className: NE()({
              SettingBoxWarning: yL
            })
          }), (0, py.jsx)(Vy.i, {
            name: JF("settingsMenu:fogChunkDistance"),
            min: ZF[0],
            max: IV.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (UF = GF.fogChunkDistance) && void 0 !== UF ? UF : ZF[0],
            onChange: FF => {
              CF.b.setClientEscMenuOptions({
                fogChunkDistance: FF
              }), mV.j.Hr("fogChunkDistanceChanged", FF)
            },
            circleInfoText: JF("settingsMenu:fogChunkDistanceInfo"),
            disabled: lF || !1 === NF("showFog"),
            className: NE()({
              SettingBoxWarning: yL
            })
          }), yL && (0, py.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: JF("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(oV, {}), (0, py.jsx)(lV, {})]
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:chunkFadeIn"),
            checked: GF.chunkFadeIn,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                chunkFadeIn: FF
              })
            },
            circleInfoText: JF("settingsMenu:chunkFadeInInfo")
          }), Uy.devTools.supports("chunkBorders") && (0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:showChunkBorders"),
            checked: GF.showChunkBorders,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                showChunkBorders: FF
              })
            },
            circleInfoText: JF("settingsMenu:showChunkBordersInfo")
          }), (0, py.jsx)(Vy.e, {
            label: JF(BF),
            checked: GF.enableLighting,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                enableLighting: FF
              })
            },
            disabled: zF
          }), (0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:disableViewBobbing"),
            checked: GF.disableBobbing,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                disableBobbing: FF
              })
            },
            circleInfoText: JF("settingsMenu:disableViewBobbingInfo")
          }), (0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:antiAliasing"),
            checked: GF.antiAliasing,
            onClick: FF => {
              oF({
                antiAliasing: FF
              }), (0, sV.h)("antiAliasing"), CF.b.setClientEscMenuOptions({
                antiAliasing: FF
              })
            },
            circleInfoText: JF("settingsMenu:antiAliasingInfo")
          }), (0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:pixelSmoothing"),
            checked: GF.pixelSmoothing,
            onClick: FF => {
              CF.b.setClientEscMenuOptions({
                pixelSmoothing: FF
              })
            },
            circleInfoText: JF("settingsMenu:pixelSmoothingInfo")
          }), (0, py.jsx)(Vy.e, {
            label: JF("settingsMenu:distantNametags"),
            checked: (0, jV.c)(),
            onClick: FF => {
              CF.b.set({
                showDistantNametags: FF
              })
            },
            circleInfoText: JF("settingsMenu:distantNametagsInfo")
          }), (0, py.jsx)(Vy.e, {
            label: JF(mF.translationKey),
            checked: mF.checked,
            onClick: FF => {
              oF({
                useWebGpu: FF
              }), CF.b.setWebGpuSettingByToggle(FF)
            },
            circleInfoText: JF("settingsMenu:newWebGpuInfo"),
            disabled: mF.disabled
          })]
        })]
      })
    }
    var iV = yF(12950),
      dV = yF(39218),
      FU = yF(12963),
      LU = yF(13056),
      yU = yF(39226);
    const EU = {
        color: 16777215,
        name: "white"
      },
      VU = {
        color: 0,
        name: "black"
      },
      UU = [EU, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, VU],
      ZU = [VU, EU];

    function pU(FF) {
      return `${FF} px`
    }

    function uU(FF) {
      return `${FF}%`
    }

    function HU(FF) {
      let {
        settings: LF,
        onChange: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = (FF, EF) => {
        yF((0, yU.s)(LF, FF, EF))
      }, UF = function(FF, yF) {
        let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
        const {
          min: UF,
          max: ZF,
          step: pF
        } = yU.b[FF];
        return (0, py.jsx)(Vy.i, {
          name: yF,
          min: UF,
          max: ZF,
          step: pF,
          initValue: LF[FF],
          format: EF,
          onChange: LF => {
            VF(FF, LF)
          }
        }, FF)
      }, ZF = (FF, yF, UF) => (0, py.jsx)(LU.e, {
        label: FF,
        value: (0, yU.j)(LF[yF]),
        swatches: UF.map((FF => {
          let {
            color: LF,
            name: yF
          } = FF;
          return {
            colour: (0, yU.j)(LF),
            label: EF(`crosshairSettings:color_${yF}`)
          }
        })),
        customLabel: EF("crosshairSettings:customColor"),
        onChange: FF => {
          const LF = (0, yU.o)(FF);
          null !== LF && VF(yF, LF)
        }
      }), pF = ["lines", "dot", "circle"].filter((FF => LF[FF])), uF = (FF, yF, EF) => (0, py.jsx)(Vy.e, {
        label: yF,
        checked: LF[FF],
        disabled: 1 === pF.length && pF[0] === FF,
        circleInfoText: EF,
        onClick: LF => {
          VF(FF, LF)
        }
      }, FF), NF = "shapes" === LF.style;
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(Vy.f, {
          label: EF("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: EF("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: EF("crosshairSettings:styleShapes")
          }],
          value: LF.style,
          onChange: FF => {
            VF("style", FF)
          }
        }), ZF(EF("crosshairSettings:color"), "color", UU), UF("opacity", EF("crosshairSettings:opacity"), uU), !NF && UF("size", EF("crosshairSettings:size"), uU), NF && (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [uF("lines", EF("crosshairSettings:lines")), LF.lines && UF("lineLength", EF("crosshairSettings:lineLength")), LF.lines && UF("lineThickness", EF("crosshairSettings:lineThickness")), LF.lines && UF("gap", EF("crosshairSettings:gap")), LF.lines && uF("tStyle", EF("crosshairSettings:tStyle"))]
        }), NF && (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [uF("dot", EF("crosshairSettings:dot")), LF.dot && UF("dotSize", EF("crosshairSettings:dotSize"))]
        }), NF && (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [uF("circle", EF("crosshairSettings:circle")), LF.circle && UF("circleRadius", EF("crosshairSettings:circleRadius")), LF.circle && UF("circleThickness", EF("crosshairSettings:circleThickness"))]
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [UF("outline", EF("crosshairSettings:outline"), (FF => FF > 0 ? pU(FF) : EF("crosshairSettings:off"))), LF.outline > 0 && ZF(EF("crosshairSettings:outlineColor"), "outlineColor", ZU)]
        }), uF("growOnClick", EF("crosshairSettings:growOnClick")), NF && uF("forGuns", EF("crosshairSettings:forGuns"), EF("crosshairSettings:forGunsInfo"))]
      })
    }
    var NU = yF(1563),
      rU = yF(7336),
      AU = yF(7450),
      CU = yF(7483),
      JU = yF(7495);
    const GU = ["sky", "grass", "stone", "sand", "snow", "night"],
      eU = "4rem";

    function bU(FF) {
      return {
        backgroundImage: `url(${FF})`,
        backgroundSize: `${eU} ${eU}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function vU(FF) {
      return {
        ...(() => {
          switch (FF) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return bU(rU);
            case "stone":
              return bU(AU);
            case "sand":
              return bU(CU);
            case "snow":
              return bU(JU);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function QU(FF) {
      return Object.freeze({
        ...yU.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...FF
      })
    }
    const MU = [{
        id: "default",
        settings: yU.e
      }, {
        id: "cross",
        settings: QU({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: QU({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: QU({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: QU({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: QU({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: QU({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: QU({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      wU = ["growOnClick", "forGuns"];
    var aU = yF(39230);

    function RU(FF) {
      let {
        label: LF,
        selected: yF,
        onClick: EF,
        className: VF,
        style: UF,
        children: ZF
      } = FF;
      return (0, py.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": yF,
        title: LF,
        "aria-label": LF,
        "data-pad-focusable": !0,
        className: NE()("CrosshairBackdropSwatch", VF, {
          Selected: yF
        }),
        style: UF,
        onClick: EF,
        children: ZF
      })
    }

    function qU(FF) {
      let {
        backdrop: LF,
        onChange: yF,
        game: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": VF("crosshairSettings:background"),
        children: [EF && (0, py.jsx)(RU, {
          label: VF("crosshairSettings:bg_game"),
          selected: EF.selected,
          onClick: EF.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, py.jsx)(Ly.b, {
            name: "cube"
          })
        }), GU.map((FF => (0, py.jsx)(RU, {
          label: VF(`crosshairSettings:bg_${FF}`),
          selected: !(null !== EF && void 0 !== EF && EF.selected) && FF === LF,
          style: vU(FF),
          onClick: () => {
            yF(FF)
          }
        }, FF)))]
      })
    }

    function gU(FF) {
      let {
        settings: LF,
        touch: yF,
        backdrop: EF,
        onChange: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), ZF = function(FF) {
        var LF;
        return null !== (LF = MU.find((LF => (0, yU.q)(LF.settings, FF, wU)))) && void 0 !== LF ? LF : null
      }(LF);
      return (0, py.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": UF("crosshairSettings:presets"),
        children: MU.map((FF => {
          const pF = (null === ZF || void 0 === ZF ? void 0 : ZF.id) === FF.id;
          return (0, py.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": pF,
            "data-pad-focusable": !0,
            className: NE()("CrosshairPreset", {
              Selected: pF
            }),
            onClick: () => {
              VF(function(FF, LF) {
                return {
                  ...LF.settings,
                  growOnClick: FF.growOnClick,
                  forGuns: FF.forGuns
                }
              }(LF, FF))
            },
            children: [(0, py.jsx)("div", {
              className: "CrosshairPresetStage",
              style: vU(EF),
              children: (0, py.jsx)(aU.e, {
                settings: FF.settings,
                touch: yF,
                inPreview: !0
              })
            }), (0, py.jsx)("div", {
              className: "CrosshairPresetName",
              children: UF(`crosshairSettings:preset_${FF.id}`)
            })]
          }, FF.id)
        }))
      })
    }
    var fU = yF(2275);

    function tU(FF, LF) {
      const [yF, VF] = (0, EF.useState)(!1), UF = () => {
        VF(!1)
      }, [ZF, pF] = (0, EF.useState)(!1), uF = (0, EF.useRef)({
        growOnClick: FF.growOnClick,
        forGuns: FF.forGuns
      });
      (0, EF.useEffect)((() => {
        const LF = uF.current;
        uF.current = {
          growOnClick: FF.growOnClick,
          forGuns: FF.forGuns
        }, (FF.growOnClick && !LF.growOnClick || FF.forGuns && !LF.forGuns) && pF(!0)
      }), [FF.growOnClick, FF.forGuns]), (0, EF.useEffect)((() => {
        if (!ZF) return;
        const FF = setTimeout((() => {
          pF(!1)
        }), 600);
        return () => {
          clearTimeout(FF)
        }
      }), [ZF]);
      const HF = yF || ZF;
      return {
        view: {
          pressed: HF,
          spread: HF && FF.forGuns && !FF.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: FF => {
            !FF.target.closest(LF) && (0, fU.d)(FF.currentTarget, FF.pointerId) && VF(!0)
          },
          onPointerUp: UF,
          onPointerCancel: UF,
          onLostPointerCapture: UF
        }
      }
    }

    function XU(FF) {
      let {
        settings: LF,
        touch: yF,
        backdrop: EF,
        className: VF,
        children: UF,
        label: ZF
      } = FF;
      const pF = tU(LF, ".CrosshairStageControls");
      return (0, py.jsxs)(AE.d, {
        level: 2,
        className: NE()("CrosshairStage", VF),
        style: vU(EF),
        ...pF.handlers,
        children: [(0, py.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": ZF,
          children: (0, py.jsx)(aU.e, {
            settings: LF,
            touch: yF,
            inPreview: !0,
            ...pF.view
          })
        }), UF]
      })
    }
    const kU = "crosshairFullScreen";

    function PU(FF) {
      let {
        settings: LF,
        touch: yF,
        backdrop: UF,
        onBackdrop: ZF,
        inGame: pF,
        onChange: uF,
        onClose: NF
      } = FF;
      const {
        t: rF
      } = (0, HF.H)(), AF = (0, EF.useRef)(null);
      (0, NU.p)("popup", AF, NF),
      function(FF) {
        const LF = (0, EF.useRef)(FF);
        LF.current = FF, (0, EF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [kU]: !0
          }, "");
          let FF = !1;
          const yF = () => {
            FF = !0, LF.current()
          };
          return window.addEventListener("popstate", yF), () => {
            var LF;
            window.removeEventListener("popstate", yF), !FF && null !== (LF = window.history.state) && void 0 !== LF && LF[kU] && window.history.back()
          }
        }), [])
      }(NF);
      const JF = (0, EF.useRef)(NF);
      JF.current = NF, (0, EF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), JF.current())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), []);
      const GF = tU(LF, ".CrosshairFullScreenPanel"),
        [eF, bF] = (0, EF.useState)(!0),
        vF = eF && pF;
      (0, EF.useEffect)((() => {
        if (vF) return CF.b.set({
          crosshairGameView: !0
        }), () => {
          CF.b.set({
            crosshairGameView: !1
          })
        }
      }), [vF]);
      const [QF, MF] = (0, EF.useState)(!0);
      return (0, VF.createPortal)((0, py.jsxs)("div", {
        ref: AF,
        className: "CrosshairFullScreen",
        style: vF ? void 0 : vU(UF),
        ...GF.handlers,
        children: [(0, py.jsx)(aU.e, {
          settings: LF,
          touch: yF,
          inEditor: !0,
          ...GF.view
        }), (0, py.jsxs)(AE.d, {
          level: 2,
          className: NE()("CrosshairFullScreenPanel", {
            Collapsed: !QF
          }),
          children: [(0, py.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, py.jsx)(qU, {
              backdrop: UF,
              onChange: FF => {
                bF(!1), ZF(FF)
              },
              game: pF ? {
                selected: vF,
                onSelect: () => {
                  bF(!0)
                }
              } : void 0
            }), (0, py.jsx)(Fy.R, {
              className: "CrosshairPanelToggle",
              ariaLabel: rF(QF ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                MF(!QF)
              },
              children: (0, py.jsx)(Ly.b, {
                name: QF ? "caret-up" : "pen"
              })
            }), (0, py.jsx)(Fy.d, {
              className: "CrosshairFullScreenDone",
              onClick: NF,
              padDefaultFocus: !0,
              children: rF("crosshairSettings:done")
            })]
          }), QF && (0, py.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, py.jsx)(gU, {
              settings: LF,
              touch: yF,
              backdrop: UF,
              onChange: uF
            }), (0, py.jsx)(HU, {
              settings: LF,
              onChange: uF
            })]
          })]
        })]
      }), document.body)
    }
    var nU = yF(5446),
      IU = yF(39240);

    function DU(FF) {
      let {
        settings: LF,
        onChange: yF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), UF = (0, IU.h)(LF), [ZF, pF] = (0, nU.n)(), [uF, NF] = (0, EF.useState)(!1), rF = (0, EF.useRef)(null), [AF, CF] = (0, nU.n)(), [JF, GF] = (0, EF.useState)(!1);
      return (0, py.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, py.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, py.jsxs)(Fy.R, {
            className: NE()("CrosshairCopy", {
              ActiveSecondaryButton: ZF
            }),
            onClick: () => {
              (0, nU.j)(UF, {
                useShareSheet: !1,
                onOutcome: FF => {
                  NF("failed" === FF), "copied" === FF && pF()
                }
              })
            },
            children: [(0, py.jsx)(Ly.b, {
              name: ZF ? "check" : "copy"
            }), " ", VF(ZF ? "general:copied" : "crosshairSettings:copy")]
          }), (0, py.jsx)(Ey.e, {
            className: "CrosshairPaste",
            domRef: rF,
            ariaLabel: VF("crosshairSettings:paste"),
            placeholderText: VF("crosshairSettings:paste"),
            onValueChange: FF => {
              const LF = (0, IU.d)(FF);
              GF(!LF && FF.trim().length >= IU.c), LF && (yF(LF), rF.current.value = "", CF())
            }
          })]
        }), uF && (0, py.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: UF,
          "aria-label": VF("crosshairSettings:copy"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, py.jsxs)("div", {
          "aria-live": "polite",
          children: [JF && (0, py.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: VF("crosshairSettings:pasteInvalid")
          }), AF && !JF && (0, py.jsx)("div", {
            className: "CrosshairShareNote",
            children: VF("crosshairSettings:applied")
          })]
        })]
      })
    }
    var WU = yF(39246);
    let KU = "sky";

    function cU() {
      const {
        t: FF
      } = (0, HF.H)(), {
        isTouchScreen: LF,
        gameState: yF,
        clientEscMenuOptions: VF
      } = (0, CF.k)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), UF = (0, WU.j)(), [ZF, pF] = (0, EF.useState)(KU), uF = FF => {
        KU = FF, pF(FF)
      }, [NF, rF] = (0, EF.useState)(!1);
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, py.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, py.jsx)(XU, {
            className: "CrosshairPreviewStage",
            settings: UF,
            touch: LF,
            backdrop: ZF,
            label: FF("crosshairSettings:preview"),
            children: (0, py.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, py.jsx)(qU, {
                backdrop: ZF,
                onChange: uF
              }), (0, py.jsxs)(Fy.R, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  rF(!0)
                },
                children: [(0, py.jsx)(Ly.b, {
                  name: "expand"
                }), " ", FF("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, py.jsx)("div", {
          className: "SettingBox",
          children: (0, py.jsx)(gU, {
            settings: UF,
            touch: LF,
            backdrop: ZF,
            onChange: WU.d
          })
        }), (0, py.jsx)(DU, {
          settings: UF,
          onChange: WU.d
        }), LF && (0, py.jsx)(FU.c, {
          note: (0, dV.f)(LF, VF.touchActionButtons) ? FF("crosshairSettings:touchNote") : void 0
        }), (0, py.jsx)(HU, {
          settings: UF,
          onChange: WU.d
        }), NF && (0, py.jsx)(PU, {
          settings: UF,
          touch: LF,
          backdrop: ZF,
          onBackdrop: uF,
          inGame: "inGame" === yF,
          onChange: WU.d,
          onClose: () => {
            rF(!1)
          }
        })]
      })
    }
    var mU = yF(12958),
      hU = yF(7995),
      zU = yF(39249),
      BU = yF(6571),
      oU = yF(2605),
      sU = yF(39257),
      SU = yF(10131),
      lU = yF(1048);
    const OU = (0, EF.memo)((function() {
      const {
        clientEscMenuOptions: FF
      } = (0, CF.k)(["clientEscMenuOptions"]), {
        recording: LF,
        clipping: yF,
        hasClipBuffer: VF
      } = (0, UV.i)("replayRecorder"), UF = (0, UV.f)("connectedGame", (FF => FF.replay)), ZF = (0, BU.j)(), uF = !1 === (0, pF.j)("canRecordReplays"), HF = !(0, sU.g)();
      (0, EF.useEffect)((() => {
        NF.gameBridge.send("setRecorderPrefs", {
          clipping: FF.enableClipping,
          clipSeconds: FF.clipDurationSeconds
        })
      }), [FF.enableClipping, FF.clipDurationSeconds]);
      const rF = ZF || UF,
        AF = !rF && !uF && !HF,
        GF = LF || AF,
        eF = AF,
        bF = eF && yF && !LF;

      function vF() {
        GF && NF.gameBridge.send("toggleRecording", null)
      }
      return (0, py.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: LF ? (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsxs)(Fy.I, {
                className: "ReplayViewerCategoryButton",
                onClick: vF,
                disabled: !GF,
                children: [(0, py.jsx)("span", {
                  children: "Stop Recording"
                }), (0, py.jsx)(oU.c, {
                  noaAction: "recordGame"
                })]
              }), (0, py.jsx)(zU.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, py.jsxs)(Fy.d, {
              className: "ReplayViewerCategoryButton",
              onClick: vF,
              disabled: !GF,
              children: [(0, py.jsx)("span", {
                children: "Start Recording"
              }), (0, py.jsx)(oU.c, {
                noaAction: "recordGame"
              })]
            })
          }), HF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: SU.b.appCantSave.text
          }), uF && !HF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), rF && !LF && !HF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, py.jsx)(Vy.e, {
            label: "Enable clipping",
            checked: FF.enableClipping,
            disabled: !eF,
            onClick: function(FF) {
              eF && CF.b.setClientEscMenuOptions({
                enableClipping: FF
              })
            },
            className: NE()({
              SettingBoxDisabled: !eF
            })
          }), (0, py.jsx)(Vy.i, {
            name: "Clip duration (seconds)",
            min: lU.l,
            max: lU.i,
            step: lU.d,
            initValue: FF.clipDurationSeconds,
            onChange: function(FF) {
              CF.b.setClientEscMenuOptions({
                clipDurationSeconds: FF
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !eF || !FF.enableClipping
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsxs)(Fy.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              bF && NF.gameBridge.send("saveClip", null)
            },
            disabled: !bF,
            children: [(0, py.jsx)("span", {
              children: "Record clip"
            }), (0, py.jsx)(oU.c, {
              noaAction: "recordClip"
            })]
          }), FF.enableClipping && !VF && eF && !LF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), LF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsxs)(Fy.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, BU.h)(!0), JF.e.close()
            },
            disabled: ZF,
            children: [(0, py.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, py.jsx)(oU.c, {
              noaAction: "replayViewerOpen"
            })]
          }), ZF && (0, py.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, py.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var jU = yF(5022);
    const YU = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let xU = YU,
      TU = null,
      iU = 0;

    function dU() {
      var FF;
      const LF = ZL.userContextManager.peekCurrentUserContextOwner();
      return null === LF ? null : null !== (FF = LF.signedInAccountId()) && void 0 !== FF ? FF : "guest"
    }

    function FZ(FF, LF) {
      return FF.kind === LF.kind && FF.categories.bug === LF.categories.bug && FF.categories.feedback === LF.categories.feedback && FF.severities.bug === LF.severities.bug && FF.severities.feedback === LF.severities.feedback && FF.text === LF.text && FF.game === LF.game
    }

    function LZ() {
      const FF = dU();
      return null !== FF && null !== TU && FF !== TU && EZ(), {
        opened: xU,
        owner: null !== FF && void 0 !== FF ? FF : TU,
        confirmedSends: iU
      }
    }

    function yZ(FF, LF) {
      xU = function(FF) {
        let {
          categories: LF,
          text: yF,
          game: EF
        } = FF;
        return null === LF.bug && null === LF.feedback && "" === yF && "" === EF
      }(FF) ? YU : FF, TU = null !== LF && void 0 !== LF ? LF : dU()
    }

    function EZ() {
      xU = YU, TU = null
    }
    const VZ = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      UZ = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      ZZ = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      pZ = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      uZ = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      HZ = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      NZ = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      rZ = 1048576;

    function AZ(FF) {
      return FF.contentTypes.some((FF => FF.startsWith("video/")))
    }

    function CZ(FF) {
      return {
        min: String(FF.minTextLength),
        max: String(FF.maxFiles),
        size: String(Math.floor(FF.maxFileBytes / rZ))
      }
    }
    const JZ = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function GZ(FF, LF) {
      return "attachmentTypeNotAllowed" !== FF || AZ(LF) ? JZ[FF] : "feedback:fileTypeImages"
    }
    var eZ = yF(6084);
    const bZ = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function vZ(FF) {
      var LF;
      const yF = null === (LF = /\.([a-z0-9]+)$/i.exec(FF.name)) || void 0 === LF ? void 0 : LF[1].toLowerCase(),
        EF = "" === FF.type && void 0 !== yF ? bZ[yF] : void 0;
      return void 0 === EF ? FF : new File([FF], FF.name, {
        type: EF,
        lastModified: FF.lastModified
      })
    }

    function QZ(FF, LF) {
      return FF.contentTypes.some((FF => FF === LF))
    }

    function MZ(FF) {
      let {
        files: LF,
        onChange: yF,
        limits: VF,
        disabled: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), pF = (0, EF.useRef)(null), [uF, NF] = (0, EF.useState)(null), rF = CZ(VF);
      return (0, py.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, py.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, py.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [AZ(VF) && ZF("feedback:attachHintClips", rF), !AZ(VF) && ZF("feedback:attachHintImages", rF)]
          }), (0, py.jsx)("input", {
            ref: pF,
            type: "file",
            accept: VF.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: FF => {
              var EF;
              const UF = Array.from(null !== (EF = FF.target.files) && void 0 !== EF ? EF : []);
              FF.target.value = "";
              const ZF = function(FF, LF, yF) {
                const EF = [...FF];
                let VF = null;
                for (const UF of LF.map(vZ)) {
                  let FF = null;
                  QZ(yF, UF.type) ? 0 === UF.size ? FF = "invalid" : UF.size > yF.maxFileBytes ? FF = "attachmentTooLarge" : EF.length >= yF.maxFiles && (FF = "tooManyAttachments") : FF = "attachmentTypeNotAllowed", null === FF ? EF.push(UF) : VF ??= FF
                }
                return {
                  files: EF,
                  refusal: VF
                }
              }(LF, UF, VF);
              NF(ZF.refusal), yF(ZF.files)
            }
          }), (0, py.jsx)(Fy.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: UF || LF.length >= VF.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, eZ.h)(pF.current)
            },
            children: ZF("feedback:attach")
          })]
        }), LF.length > 0 && (0, py.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: LF.map(((FF, EF) => {
            return (0, py.jsxs)(AE.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, py.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: FF.name
              }), (0, py.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (VF = FF.size, VF >= rZ ? `${(VF/rZ).toFixed(1)} MB` : `${Math.max(1,Math.round(VF/1024))} KB`)
              }), (0, py.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": ZF("feedback:removeFile", {
                  name: FF.name
                }),
                onClick: () => {
                  NF(null), yF(LF.filter(((FF, LF) => LF !== EF)))
                },
                children: (0, py.jsx)(Ly.b, {
                  name: "xmark"
                })
              })]
            }, `${EF}:${FF.name}`);
            var VF
          }))
        }), null !== uF && (0, py.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: ZF(GZ(uF, VF), rF)
        })]
      })
    }

    function wZ(FF, LF, yF) {
      return FF.attachmentsRefused && LF > 0 ? "feedback:sentWithoutAttachments" : FF.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : NZ[yF]
    }

    function aZ(FF) {
      let {
        onSent: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), {
        gameState: VF
      } = (0, CF.k)(["gameState"]), UF = SL(), [ZF] = (0, EF.useState)(LZ), {
        opened: pF
      } = ZF, [NF, rF] = (0, EF.useState)(pF.kind), [AF, GF] = (0, EF.useState)(pF.categories), [eF, vF] = (0, EF.useState)(pF.severities), [QF, MF] = (0, EF.useState)(pF.text), [wF, aF] = (0, EF.useState)(pF.game), [RF, qF] = (0, EF.useState)([]), [gF, fF] = (0, EF.useState)(!1), [tF, XF] = (0, EF.useState)(null), [kF, PF] = (0, EF.useState)(0), nF = (0, EF.useRef)(!0), IF = (0, EF.useRef)(!1), DF = (0, EF.useRef)(pF);
      DF.current = {
        kind: NF,
        categories: AF,
        severities: eF,
        text: QF,
        game: wF
      }, (0, EF.useEffect)((() => () => {
        nF.current = !1, IF.current || function(FF, LF) {
          LF.confirmedSends !== iU && FZ(FF, LF.opened) || yZ(FF, LF.owner)
        }(DF.current, ZF)
      }), [ZF]);
      const WF = "bug" === NF,
        KF = AF[NF],
        cF = eF[NF],
        mF = QF.trim(),
        hF = mF.length >= UF.minTextLength,
        zF = null !== KF && hF && !gF,
        BF = "inGame" !== VF,
        oF = !(0, uF.isMobileApp)(),
        sF = CZ(UF),
        SF = async () => {
          if (null === KF || !zF) return;
          fF(!0), XF(null);
          const FF = wF.trim(),
            yF = {
              kind: NF,
              category: KF,
              ...null === cF ? {} : {
                severity: cF
              },
              text: mF,
              files: RF,
              ...BF && "" !== FF ? {
                game: FF
              } : {}
            },
            EF = DF.current;
          let VF;
          IF.current = !0, yZ(EF, ZF.owner);
          try {
            VF = await xL(yF)
          } catch (uF) {
            console.warn("The feedback form's report threw", uF), VF = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === VF.ok) return iU++, FZ(xU, EF) && EZ(), RV.g.showMessage({
            translationKey: wZ(VF, RF.length, NF)
          }), void LF();
          if (!nF.current) {
            const FF = "disabled" === VF.reason ? "feedback:disabled" : function(FF) {
              const LF = dU();
              return FZ(xU, FF) && (null === LF || null === TU || LF === TU)
            }(EF) ? "feedback:failedKept" : "feedback:failed";
            return void RV.g.showMessage({
              translationKey: FF
            })
          }
          const pF = function(FF, LF) {
            switch (FF.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return GZ(FF.refusal, LF);
              default:
                return "feedback:failed"
            }
          }(VF, UF);
          IF.current = !1, fF(!1), XF(pF)
        }, lF = WF ? jF.map((FF => ({
          value: FF,
          label: yF(UZ[FF])
        }))) : YF.map((FF => ({
          value: FF,
          label: yF(ZZ[FF])
        })));
      return (0, py.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, py.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: gF,
          children: (0, py.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, py.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, py.jsx)(jU.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: yF("feedback:title"),
                options: OF.map((FF => ({
                  value: FF,
                  label: yF(VZ[FF])
                }))),
                value: NF,
                onChange: rF
              })
            }), (0, py.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, py.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yF("feedback:type")
              }), (0, py.jsx)(EV.b, {
                options: lF,
                value: null !== KF && void 0 !== KF ? KF : "",
                placeholder: yF("feedback:chooseType"),
                disabled: gF,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: FF => {
                  if (WF && "social" === FF.value) return PF(kF + 1), void
                  function(FF) {
                    "inGame" === FF ? (JF.e.openPage(bF.m.LOBBY_LEADERBOARD), RV.g.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : uF.featureFlags.useSocialFeatures ? (JF.e.openPage(bF.m.SOCIAL), RV.g.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : RV.g.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(VF);
                  GF(WF ? {
                    ...AF,
                    bug: FF.value
                  } : {
                    ...AF,
                    feedback: FF.value
                  })
                }
              }, `${NF}-${kF}`)]
            }), (0, py.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, py.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yF(pZ[NF])
              }), (0, py.jsx)(jU.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: yF(pZ[NF]),
                options: TF.map((FF => ({
                  value: FF,
                  label: yF(uZ[NF][FF])
                }))),
                value: cF,
                onChange: FF => {
                  vF({
                    ...eF,
                    [NF]: FF
                  })
                }
              })]
            }), BF && (0, py.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, py.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yF("general:game")
              }), (0, py.jsx)(Ey.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: pF.game,
                placeholderText: yF("feedback:gamePlaceholder"),
                ariaLabel: yF("feedback:gamePlaceholder"),
                onValueChange: aF
              })]
            }), (0, py.jsx)(Ey.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: UF.maxTextLength,
              defaultValue: pF.text,
              placeholderText: yF(HZ[NF]),
              ariaLabel: yF(HZ[NF]),
              onValueChange: MF
            }), (0, py.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, py.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!hF && yF("feedback:tooShort", sF), hF && null === KF && yF("feedback:chooseTypeToSend")]
              }), (0, py.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${QF.length} / ${UF.maxTextLength}`
              })]
            }), oF && (0, py.jsx)(MZ, {
              files: RF,
              onChange: qF,
              limits: UF,
              disabled: gF
            }), WF && (0, py.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: yF("feedback:playerReportNote")
            })]
          })
        }), null !== tF && (0, py.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: yF(tF, sF)
        }), (0, py.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, py.jsx)(Fy.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              SF()
            },
            disabled: !zF,
            loading: gF,
            children: yF("feedback:send")
          })
        })]
      })
    }

    function RZ() {
      const [FF, LF] = (0, EF.useState)(0);
      return (0, EF.useEffect)((() => {
        ! function() {
          try {
            XL = tL()
          } catch (FF) {
            XL = null, console.warn("The player report's viewport wasn't read", FF)
          }
        }()
      }), []), (0, py.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, py.jsx)(aZ, {
          onSent: () => {
            LF((FF => FF + 1))
          }
        }, FF)
      })
    }
    var qZ = yF(4094),
      gZ = yF(4087);

    function fZ() {
      JF.e.close()
    }

    function tZ() {
      const [FF, LF] = (0, EF.useState)([]);
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return (0, qZ.d)().then((yF => {
          FF || LF(yF)
        })).catch((FF => {
          console.warn("Failed to load the update logs", FF)
        })), () => {
          FF = !0
        }
      }), []), (0, py.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, py.jsx)("div", {
          className: "UpdateLogsContainer",
          children: FF.map(((FF, LF) => (0, py.jsx)(gZ.e, {
            updateLog: FF,
            index: LF,
            close: fZ
          }, LF)))
        })
      })
    }

    function XZ() {
      return Promise.all([yF.e(104), yF.e(197), yF.e(198), yF.e(137)]).then((() => yF(44658))).then((FF => ({
        default: FF.ShaderPackCategory
      })), (FF => (console.error("Failed to load the shader pack settings", FF), {
        default: kZ
      })))
    }

    function kZ() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, py.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: FF("shaderPack:tabLoadFailed")
      })
    }
    const PZ = (0, EF.lazy)((() => yF.e(351).then((() => yF(44651))).then((FF => ({
        default: FF.BloxdInformation
      }))))),
      nZ = (0, EF.lazy)(XZ);

    function IZ() {
      const FF = new Date,
        LF = 6 * (FF.getMonth() + FF.getDate()) % bF.E.length;
      return [...bF.E, ...bF.E].slice(LF, LF + 6)
    }

    function DZ() {
      const {
        t: FF
      } = (0, HF.H)(), [LF] = (0, EF.useState)(IZ);
      return (0, py.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, py.jsxs)("div", {
          className: "SettingBox",
          children: [(0, py.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: FF("settingsMenu:unblockedDomainsDescription")
          }), (0, py.jsx)("div", {
            className: "AlternativeDomainsList",
            children: LF.map((FF => (0, py.jsxs)(Fy.d, {
              onClick: () => {
                window.open(`https://${FF}`)
              },
              children: [(0, py.jsx)(Ly.b, {
                name: "arrow-up-right-from-square"
              }), " ", FF]
            }, FF)))
          })]
        })
      })
    }
    const WZ = (0, EF.memo)((function(FF) {
      let {
        tab: LF,
        inGame: yF,
        minChunkAddDist: VF,
        setApplySettingsCallback: UF
      } = FF;
      switch (LF) {
        case "account":
          return (0, py.jsx)(LV, {
            inGame: yF
          });
        case "general":
          return (0, py.jsx)(CV, {
            inGame: yF
          });
        case "audio":
          return (0, py.jsx)(GV, {});
        case "notifications":
          return (0, py.jsx)(nV, {});
        case "graphics":
          return (0, py.jsx)(TV, {
            minChunkAddDist: VF,
            getValue: XF,
            onChange: IF,
            setApplySettingsCallback: UF
          });
        case "texturePack":
          return (0, py.jsx)(hU.e, {});
        case "QC":
          return (0, py.jsx)(EF.Suspense, {
            fallback: (0, py.jsx)(yy.c, {}),
            children: (0, py.jsx)(nZ, {
              setApplySettingsCallback: UF
            })
          });
        case "controls":
          return (0, py.jsx)(iV.h, {});
        case "crosshair":
          return (0, py.jsx)(cU, {});
        case "controller":
          return (0, py.jsx)(mU.b, {});
        case "updateLog":
          return (0, py.jsx)(tZ, {});
        case "information":
          return (0, py.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, py.jsx)("div", {
              className: "SettingBox",
              children: (0, py.jsx)(EF.Suspense, {
                fallback: null,
                children: (0, py.jsx)(PZ, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, py.jsx)(DZ, {});
        case "replayViewer":
          return (0, py.jsx)(OU, {});
        case "developerTools":
          return (0, py.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, py.jsx)(uy, {
              setApplySettingsCallback: UF
            })
          });
        case "feedback":
          return (0, py.jsx)(RZ, {})
      }
    }));

    function KZ(FF) {
      return FF ? "general" : "account"
    }
    const cZ = new Map,
      mZ = [2, 2],
      hZ = (0, EF.memo)((function(FF) {
        let {
          show: LF
        } = FF;
        const {
          gameState: yF,
          openSettingsCategory: VF
        } = (0, CF.k)(["gameState", "openSettingsCategory"]), {
          userContext: qF
        } = (0, UF.e)(), {
          t: gF
        } = (0, HF.H)(), fF = TL(), tF = (0, EF.useContext)(iL.g).tabs, [kF, PF] = (0, EF.useState)(null), nF = (0, EF.useRef)(null), DF = (0, pF.j)("minChunkAddDist"), KF = "inGame" === yF, [mF, hF] = (0, EF.useState)({
          tab: KZ(KF),
          seq: 0
        }), zF = (0, EF.useRef)(0), [oF, sF] = (0, EF.useState)(null), OF = (0, EF.useRef)(oF);
        OF.current = oF;
        const [jF, YF] = (0, EF.useState)(!1), xF = (0, EF.useRef)(null), TF = (0, eF.g)(AF.k, (0, AF.e)()), iF = (FF, LF, yF) => {
          switch (FF) {
            case "replayViewer":
              return KF;
            case "developerTools":
              return (0, ZF.g)(qF);
            case "texturePack":
              return uF.featureFlags.settings.canChangeTexturePack;
            case "QC":
              return uF.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return uF.featureFlags.useSocialFeatures || null !== qF.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== QF.siteUsed;
            case "controller":
              return uF.featureFlags.useControllerSupport && (TF || "controller" === LF);
            case "feedback":
              return yF;
            default:
              return !0
          }
        }, dF = mF.tab, FL = Object.keys(aF.b).filter((FF => iF(FF, dF, fF || jF))), LL = FL.includes(dF) ? dF : KZ(KF), [yL, EL] = (0, EF.useState)(!1), VL = (0, EF.useRef)(null);
        if (yL !== LF)
          if (EL(LF), zF.current++, LF) {
            var UL;
            const FF = CF.b.get("openSettingsCategory");
            xF.current = FF, YF(fF);
            const LF = (0, RF.m)() ? cZ.get(KF) : void 0,
              yF = VL.current,
              EF = yF && JF.e.stack().includes(yF.screen) ? yF.tab : null,
              VF = null !== (UL = null !== FF && void 0 !== FF ? FF : EF) && void 0 !== UL ? UL : LF;
            VL.current = null, hF({
              tab: void 0 !== VF && iF(VF, VF, fF) ? VF : KZ(KF),
              seq: mF.seq + 1
            }), sF(null)
          } else {
            const FF = JF.e.stack().find((FF => "page" === FF.kind && FF.page === bF.m.SETTINGS));
            VL.current = FF ? {
              tab: LL,
              screen: FF
            } : null
          }(0, eF.f)("toggleFullCoordinateOverlay", (() => {
            const FF = XF("showCoordinates") && XF("showChunkCoordinates") && XF("showFPS");
            IF("showCoordinates", !FF), IF("showChunkCoordinates", !FF), IF("showFPS", !FF)
          }));
        const ZL = null !== kF && void 0 !== kF ? kF : tF;
        (0, EF.useEffect)((() => {
          if (LF && null !== ZL) return function(FF) {
            if (cF) return () => {};
            let LF = null,
              yF = null;
            const EF = () => {
                var FF;
                null !== yF && (clearTimeout(yF), yF = null), null === (FF = LF) || void 0 === FF || FF.disconnect(), LF = null
              },
              VF = () => {
                const LF = BF(FF);
                null !== LF && (cF = !0, EF(), (0, WF.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: lF(window.location.hostname, SF(LF))
                }))
              };
            return yF = setTimeout((() => {
              yF = null, VF(), cF || (LF = new MutationObserver(VF), LF.observe(FF, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), EF
          }(ZL)
        }), [LF, ZL]), (0, EF.useLayoutEffect)((() => {
          null !== nF.current && (nF.current.scrollTop = 0)
        }), [mF.seq]), (0, EF.useEffect)((() => {
          if ((0, vF.J)(DF)) return;
          const [FF, LF] = (0, rF.g)(), [yF, EF] = (0, MF.d)(DF), VF = (0, wF.e)(DF[0], FF, yF), UF = (0, wF.e)(DF[1], LF, EF);
          NF.gameBridge.send("setChunkAddDistance", {
            horizontal: VF,
            vertical: UF
          })
        }), [DF]);
        const pL = (0, EF.useCallback)((FF => {
            sF((() => FF))
          }), []),
          uL = (0, EF.useRef)(!1),
          HL = (0, EF.useRef)(null),
          NL = (0, EF.useCallback)((async () => {
            const FF = OF.current;
            if (null !== FF) {
              OF.current = null, sF(null), uL.current = !0;
              try {
                await FF()
              } finally {
                uL.current = !1;
                const FF = HL.current;
                HL.current = null, FF && (0, GF.A)(JF.e.stack()) === bF.m.SETTINGS && FF()
              }
            }
          }), []),
          rL = (0, EF.useCallback)((async FF => {
            cZ.set(KF, FF);
            const LF = ++zF.current;
            FF !== LL && await NL(), LF === zF.current && hF((LF => ({
              tab: FF,
              seq: LF.seq + 1
            })))
          }), [KF, LL, NL]);
        return (0, EF.useEffect)((() => {
          if (null !== VF) {
            if (CF.b.set({
                openSettingsCategory: null
              }), xF.current === VF) return xF.current = null, void cZ.set(KF, VF);
            rL(VF)
          }
        }), [VF, KF, rL]), (0, EF.useEffect)((() => {
          if (!LF) return;
          const FF = JF.e.registerHold((FF => uL.current ? (HL.current = FF, !0) : null !== OF.current && (HL.current = FF, NL(), !0)));
          return () => {
            FF(), HL.current = null, NL()
          }
        }), [LF, NL]), LF ? (0, py.jsx)(dL.g, {
          tabs: FL.map((FF => ({
            value: FF,
            icon: aF.b[FF].icon,
            label: gF(aF.b[FF].displayName)
          }))),
          value: LL,
          ariaLabel: gF("general:settings"),
          swipeable: !0,
          tabsRef: PF,
          tallTabs: !0,
          onChange: FF => {
            rL(FF)
          },
          children: (0, py.jsx)("div", {
            ref: nF,
            className: "SettingsMenu",
            children: (0, py.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, py.jsx)(WZ, {
                tab: LL,
                inGame: KF,
                minChunkAddDist: null !== DF && void 0 !== DF ? DF : mZ,
                setApplySettingsCallback: pL
              }, LL), null !== oF && (0, py.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, py.jsx)(Fy.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    NL()
                  },
                  children: gF("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var zZ = yF(4474);

    function BZ() {
      const {
        userContext: FF
      } = (0, UF.e)();
      return (0, py.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, py.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, py.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, py.jsx)(zZ.c, {
            outfit: FF.getPlayerCosmetics()
          })
        })]
      })
    }
    var oZ = yF(4496),
      sZ = yF(3298),
      SZ = yF(39261),
      lZ = yF(5356);
    const OZ = (0, EF.lazy)((() => (0, oZ.c)((FF => FF.loadCharacterCustomisationUI()), (FF => FF.CharacterCustomisationUI)))),
      jZ = "openCustomisationTab";

    function YZ(FF) {
      var LF, yF, VF;
      let {
        show: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), {
        userContext: uF
      } = (0, UF.e)(), NF = (0, dy.usePurchasesAllowed)(), rF = (0, EF.useRef)(null);
      var AF, CF;
      uF !== ZL.NULL_USER_CONTEXT && (null === (LF = rF.current) || void 0 === LF ? void 0 : LF.whamm) !== uF.whamm && (rF.current = {
        whamm: uF.whamm,
        mountKey: (null !== (AF = null === (CF = rF.current) || void 0 === CF ? void 0 : CF.mountKey) && void 0 !== AF ? AF : -1) + 1
      });
      const [JF, GF] = (0, EF.useState)("characters"), [vF, QF] = (0, EF.useState)({
        tab: "characters",
        seq: 0
      }), MF = FF => {
        QF((LF => ({
          tab: FF,
          seq: LF.seq + 1
        })))
      };
      (0, eF.f)(jZ, MF);
      const wF = null !== (0, lZ.j)(),
        aF = uF.getOwnedCosmeticPacks(),
        RF = bF.kc.filter((FF => "pet" === FF || "aura" === FF || "hands" === FF || "walk" === FF ? wF || (0, sZ.s)(FF).some((LF => LF !== `${FF}_none` && (0, sZ.H)(FF, LF, aF))) : "cape" !== FF && "nameColour" !== FF || ((0, gy.e)(uF.getPlayerRanks()) || NF || "cape" === FF && (0, sZ.s)(FF).some((LF => !(0, sZ.w)(FF, LF) && (0, sZ.H)(FF, LF, aF)))))).join(),
        qF = (0, EF.useMemo)((() => RF.split(",")), [RF]);
      return ZF ? (0, py.jsx)(dL.g, {
        tabs: qF.map((FF => ({
          value: FF,
          icon: bF.L[FF],
          label: pF(bF.O[FF])
        }))),
        value: JF,
        ariaLabel: pF("general:customize"),
        reselectable: !0,
        onChange: MF,
        children: (0, py.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, py.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, py.jsx)(EF.Suspense, {
              fallback: (0, py.jsx)(BZ, {}),
              children: (0, py.jsx)(OZ, {
                sections: qF,
                jump: vF,
                onSectionShown: GF
              }, null !== (yF = null === (VF = rF.current) || void 0 === VF ? void 0 : VF.mountKey) && void 0 !== yF ? yF : 0)
            })
          })
        })
      }) : null
    }
    var xZ = yF(39270),
      TZ = yF(6983),
      iZ = yF(6395),
      dZ = yF(6452),
      Fp = yF(12816),
      Lp = yF(39276),
      yp = yF(39287),
      Ep = yF(9670),
      Vp = yF(2783),
      Up = yF(7892);

    function Zp(FF) {
      let {
        item: LF,
        size: yF
      } = FF;
      const {
        image: EF,
        schematicId: VF,
        imageColour: UF
      } = LF;
      if (VF) return (0, py.jsx)("div", {
        className: "ShopSchematic",
        style: yF && {
          width: `${yF.width}rem`,
          height: `${yF.height}rem`
        },
        children: (0, py.jsx)(Up.c, {
          game: {
            schematicId: VF
          }
        })
      });
      if ((0, Ep.j)(EF)) {
        const FF = yF && `${yF.height}rem`;
        return (0, py.jsx)("img", {
          src: gE.q[EF],
          style: yF && {
            width: FF,
            height: FF
          },
          alt: EF,
          draggable: !1
        })
      }
      var ZF, pF, uF;
      if ((0, Vp.g)(EF)) return yF ? (0, py.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${yF.width}rem`,
          height: "0",
          minHeight: `${yF.height}rem`
        },
        children: (0, py.jsx)(Vp.d, {
          itemName: EF,
          amount: null !== (ZF = LF.amount) && void 0 !== ZF ? ZF : 0,
          amountFontSize: yF.height / 4 + "rem",
          enchantmentTier: null === (pF = LF.enchant) || void 0 === pF ? void 0 : pF.tier
        })
      }) : (0, py.jsx)(Vp.d, {
        itemName: EF,
        amount: 0,
        enchantmentTier: null === (uF = LF.enchant) || void 0 === uF ? void 0 : uF.tier
      });
      const HF = EF.slice(-4);
      return ".jpg" === HF || ".png" === HF ? (0, py.jsx)(pp, {
        image: EF,
        width: null === yF || void 0 === yF ? void 0 : yF.width
      }) : (0, py.jsx)(Ly.b, {
        name: EF,
        className: "SelectedItemImage",
        style: {
          color: UF
        }
      })
    }

    function pp(FF) {
      let {
        image: LF,
        width: yF
      } = FF;
      const {
        gameNameWithVariation: EF
      } = (0, UV.i)("connectedGame"), VF = LF.endsWith(".jpg");
      return (0, py.jsx)("img", {
        className: NE()({
          ShopPixelImage: !VF
        }),
        style: void 0 === yF ? void 0 : {
          width: `${VF?1.6*yF:yF}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,qy.Cb)(EF)}/${LF}`,
        alt: LF,
        draggable: !1
      })
    }
    var Hp = yF(2878),
      Np = yF(39102),
      rp = yF(2597),
      Ap = yF(39296),
      Cp = yF(1527),
      Jp = yF(2269),
      Gp = yF(12931),
      ep = yF(4246),
      bp = yF(4253),
      vp = yF(39304);
    const Qp = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Mp(FF) {
      for (const {
          threshold: LF,
          suffix: yF
        }
        of Qp)
        if (FF >= LF) {
          const EF = FF / LF;
          return EF >= 100 ? `${Math.floor(EF)}${yF}` : EF >= 10 ? `${EF.toFixed(1).replace(/\.0$/,"")}${yF}` : `${EF.toFixed(2).replace(/\.?0+$/,"")}${yF}`
        } return String(FF)
    }
    const wp = {
        normal: "0.8em",
        big: "1em"
      },
      ap = (0, EF.memo)((function(FF) {
        let {
          item: LF,
          amount: yF = 0,
          size: EF = "normal",
          tier: VF = null
        } = FF;
        return (0, py.jsx)("div", {
          className: NE()("SmpSlot", `SmpSlot-${EF}`),
          children: LF && (0, py.jsx)(Vp.d, {
            itemName: LF,
            amount: yF > 1 ? yF : 0,
            amountFontSize: wp[EF],
            enchantmentTier: VF
          })
        })
      }));

    function Rp(FF) {
      let {
        enchant: LF
      } = FF;
      const yF = LF ? (0, Lp.j)(LF.enchantments) : [];
      return 0 === yF.length ? null : (0, py.jsx)("small", {
        className: "SmpEnchantments",
        children: yF.map((FF => {
          let [yF, EF] = FF;
          return (0, py.jsxs)("span", {
            children: [(0, py.jsx)(rp.b, {
              text: [{
                icon: (0, Lp.d)(yF, null === LF || void 0 === LF ? void 0 : LF.enchantmentData)
              }]
            }), (0, Lp.f)(yF, EF)]
          }, yF)
        }))
      })
    }

    function qp(FF) {
      let {
        amount: LF,
        exact: yF = !1,
        className: EF
      } = FF;
      return (0, py.jsxs)("span", {
        className: NE()("SmpGold", EF),
        children: [(0, py.jsx)("span", {
          className: "SmpCoin",
          children: (0, py.jsx)(Vp.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), yF ? LF.toLocaleString("en-US") : Mp(LF)]
      })
    }

    function gp(FF) {
      let {
        className: LF,
        children: yF
      } = FF;
      return (0, py.jsx)(AE.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: LF,
        children: yF
      })
    }

    function fp(FF) {
      let {
        className: LF,
        children: yF,
        ...EF
      } = FF;
      return (0, py.jsx)(AE.d, {
        ...EF,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: LF,
        children: yF
      })
    }

    function tp(FF) {
      let {
        count: LF = 5,
        grid: yF = !1
      } = FF;
      return (0, py.jsx)("div", {
        className: yF ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: LF
        }, ((FF, LF) => (0, py.jsxs)(gp, {
          className: NE()(yF ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, py.jsx)("div", {
            className: NE()("SmpSlot", yF ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, py.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, py.jsx)("b", {}), (0, py.jsx)("small", {})]
          }), (0, py.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, LF)))
      })
    }

    function Xp(FF) {
      let {
        title: LF,
        children: yF
      } = FF;
      return (0, py.jsxs)(AE.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, py.jsx)("b", {
          children: LF
        }), yF && (0, py.jsx)("small", {
          children: yF
        })]
      })
    }

    function kp(FF) {
      let {
        entry: LF
      } = FF;
      return (0, py.jsx)(Xp, {
        title: (0, py.jsx)(rp.b, {
          text: LF.item.customTitle
        }),
        children: (0, py.jsx)(rp.b, {
          text: LF.item.description
        })
      })
    }

    function Pp(FF) {
      return 0 === FF.options.length ? null : (0, py.jsx)(jU.b, {
        ...FF,
        className: NE()("SmpChoice", FF.className),
        reselectable: !0
      })
    }

    function np() {
      return (0, py.jsx)("span", {
        className: "SmpLoader",
        children: (0, py.jsx)(yy.c, {})
      })
    }

    function Ip(FF) {
      let {
        value: LF,
        onChange: yF,
        min: VF = 1,
        max: UF,
        step: ZF = 1,
        label: pF
      } = FF;
      const uF = (0, EF.useRef)(null),
        HF = (0, EF.useRef)(LF);
      HF.current = LF;
      const [NF, rF] = (0, EF.useState)(null), AF = FF => Math.max(VF, Math.min(UF, Math.floor(FF))), CF = FF => {
        const LF = HF.current,
          EF = "function" === typeof ZF ? ZF(LF, FF) : ZF,
          VF = AF(LF + EF * FF);
        HF.current = VF, yF(VF)
      };
      (0, EF.useEffect)((() => {
        if (null === NF) return;
        let FF;
        const LF = () => {
            rF(null)
          },
          yF = setTimeout((() => {
            FF = setInterval((() => {
              CF(NF);
              const FF = HF.current;
              (NF > 0 ? FF >= UF : FF <= VF) && LF()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", LF), window.addEventListener("pointercancel", LF), window.addEventListener("blur", LF), () => {
          clearTimeout(yF), clearInterval(FF), window.removeEventListener("pointerup", LF), window.removeEventListener("pointercancel", LF), window.removeEventListener("blur", LF)
        }
      }), [NF]), (0, EF.useEffect)((() => {
        const FF = uF.current;
        FF && document.activeElement !== FF && FF.value !== String(LF) && (FF.value = String(LF))
      }), [LF]), (0, EF.useEffect)((() => {
        const FF = uF.current;
        if (!FF) return;
        const LF = () => {
          FF.value = String(HF.current)
        };
        return FF.addEventListener("blur", LF), () => {
          FF.removeEventListener("blur", LF)
        }
      }), []);
      const JF = FF => (0, py.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${FF>0?"More":"Less"} ${pF}`,
        disabled: FF > 0 ? LF >= UF : LF <= VF,
        onPointerDown: LF => {
          0 === LF.button && (CF(FF), rF(FF))
        },
        onKeyDown: LF => {
          "Enter" !== LF.key && " " !== LF.key || CF(FF)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        children: FF > 0 ? "+" : "\u2212"
      });
      return (0, py.jsxs)("div", {
        className: "SmpStepper",
        children: [JF(-1), (0, py.jsx)(Ey.e, {
          className: "SmpStepperInput",
          domRef: uF,
          defaultValue: String(LF),
          ariaLabel: pF,
          type: "text",
          blurOnEnter: !0,
          onValueChange: FF => {
            const LF = FF.replace(/[^\d]/g, "");
            uF.current && LF !== FF && (uF.current.value = LF), "" !== LF && yF(AF(Number(LF)))
          }
        }), JF(1)]
      })
    }

    function Dp(FF) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, FF))) - 1))
    }
    var Wp = yF(39312),
      Kp = yF(727);
    const cp = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Kp.s, qy.tc.length;
    new Map;
    var mp = yF(6283);

    function hp(FF, LF) {
      var yF;
      return LF && (null === (yF = FF[LF]) || void 0 === yF ? void 0 : yF.smp) || null
    }

    function zp(FF, LF) {
      const yF = [];
      for (const VF of (0, vp.m)(FF)) {
        var EF;
        const UF = FF[VF];
        (null === (EF = UF.smp) || void 0 === EF ? void 0 : EF.kind) === LF && yF.push({
          key: VF,
          item: UF,
          meta: UF.smp
        })
      }
      return yF
    }

    function Bp(FF, LF) {
      var yF;
      return null !== (yF = zp(FF, LF)[0]) && void 0 !== yF ? yF : null
    }
    const op = "50% 0% 50% 0%",
      sp = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function Sp(FF) {
      const LF = FF - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: yF,
          suffix: EF
        }
        of sp)
        if (LF >= yF) return `${Math.floor(LF/yF)}${EF}`;
      return "<1s"
    }

    function lp(FF) {
      const LF = FF.map(Fp.f),
        yF = [];
      return LF.forEach(((FF, EF) => {
        const VF = function(FF) {
            const LF = FF.match(/\d+/);
            return LF ? Number(LF[0]) : 0
          }(FF),
          UF = EF === LF.length - 1;
        (UF || 1 === VF || 10 === VF || 100 === VF) && yF.push({
          label: FF,
          quantity: VF,
          isAll: UF
        })
      })), yF
    }
    let Op = null;

    function jp(FF, LF) {
      const yF = LF.trim().toLowerCase();
      if (!yF) return [];
      const EF = FF => {
          if (FF === yF) return 0;
          if (FF.startsWith(yF)) return 1;
          const LF = FF.indexOf(yF);
          return -1 === LF ? -1 : 2 + LF
        },
        VF = [];
      for (const pF of FF) {
        const FF = [EF(pF.lowerLabel), EF(pF.lowerName)].filter((FF => -1 !== FF));
        FF.length && VF.push({
          item: pF,
          rank: Math.min(...FF)
        })
      }
      if (VF.length > 0) return VF.sort(((FF, LF) => FF.rank - LF.rank)).map((FF => FF.item));
      const UF = [...yF],
        ZF = FF => {
          let LF = 0;
          for (const yF of UF) {
            if (LF = FF.indexOf(yF, LF), -1 === LF) return !1;
            LF++
          }
          return !0
        };
      return FF.filter((FF => ZF(FF.lowerLabel) || ZF(FF.lowerName)))
    }

    function Yp(FF, LF) {
      var yF;
      return null !== (yF = null === FF || void 0 === FF ? void 0 : FF[LF]) && void 0 !== yF ? yF : LF
    }

    function xp(FF, LF) {
      const yF = FF.userInput;
      return void 0 !== LF && "dropdown" === (null === yF || void 0 === yF ? void 0 : yF.type) && yF.dropdownOptions.map(Fp.f).includes(LF) ? LF : function(FF) {
        const LF = FF.userInput;
        if ("dropdown" !== (null === LF || void 0 === LF ? void 0 : LF.type) || 0 === LF.dropdownOptions.length) return null;
        const yF = LF.dropdownOptions.map(Fp.f);
        return LF.initialValue && yF.includes(LF.initialValue) ? LF.initialValue : yF[yF.length - 1]
      }(FF)
    }

    function Tp(FF) {
      return void 0 === FF ? "" : JSON.stringify(FF)
    }
    const ip = (0, EF.createContext)(null);

    function dp() {
      return (0, EF.useContext)(ip)
    }
    var Fu = yF(5544);
    const Lu = (0, EF.memo)((function(FF) {
        let {
          name: LF,
          label: yF,
          onPick: EF
        } = FF;
        return (0, py.jsxs)(fp, {
          className: "SmpCatalogueTile",
          title: yF,
          onClick: () => {
            EF(LF)
          },
          children: [(0, py.jsx)(ap, {
            item: LF,
            size: "big"
          }), (0, py.jsx)("span", {
            children: yF
          })]
        })
      })),
      yu = (0, EF.memo)((function(FF) {
        let {
          items: LF,
          query: yF,
          onPick: VF
        } = FF;
        const {
          t: UF
        } = (0, HF.H)(), [ZF, pF] = (0, EF.useState)(new Set), uF = (0, EF.useMemo)((() => function(FF) {
          const LF = new Map;
          for (const yF of FF) {
            let FF = LF.get(yF.category);
            FF || (FF = [], LF.set(yF.category, FF)), FF.push(yF)
          }
          return [...cp, "other"].filter((FF => LF.has(FF))).map((FF => ({
            category: FF,
            items: LF.get(FF)
          })))
        }(LF)), [LF]), NF = (0, EF.useMemo)((() => jp(LF, yF).slice(0, 60)), [LF, yF]);
        return yF.trim() ? 0 === NF.length ? (0, py.jsx)(Xp, {
          title: UF("smpShop:noItemsFound", {
            query: yF.trim()
          }),
          children: UF("smpShop:tryShorterName")
        }) : (0, py.jsx)(Fu.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: op,
          observerUpdateDeps: [yF],
          children: NF.map((FF => (0, py.jsx)(Lu, {
            name: FF.name,
            label: FF.label,
            onPick: VF
          }, FF.name)))
        }) : (0, py.jsx)(py.Fragment, {
          children: uF.map((FF => {
            let {
              category: LF,
              items: yF
            } = FF;
            const EF = ZF.has(LF) || yF.length <= 48,
              uF = EF ? yF : yF.slice(0, 48);
            return (0, py.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, py.jsxs)("h4", {
                children: [UF("other" === LF ? "smpShop:otherItems" : `creativeInventory:${LF}`), !EF && (0, py.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    pF(new Set([...ZF, LF]))
                  },
                  children: UF("smpShop:showAll", {
                    count: yF.length
                  })
                })]
              }), (0, py.jsx)(Fu.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: op,
                observerUpdateDeps: [EF],
                children: uF.map((FF => (0, py.jsx)(Lu, {
                  name: FF.name,
                  label: FF.label,
                  onPick: VF
                }, FF.name)))
              })]
            }, LF)
          }))
        })
      }));

    function Eu(FF, LF) {
      const {
        searched: yF,
        shown: VF,
        searchFor: UF,
        loading: ZF
      } = function(FF, LF) {
        var yF;
        const VF = dp(),
          [UF, ZF] = (0, EF.useState)(void 0),
          pF = (0, EF.useRef)(void 0),
          uF = (0, EF.useRef)(0),
          HF = (0, EF.useRef)(void 0),
          NF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.meta.item) && void 0 !== yF ? yF : null,
          rF = !!FF && VF.isPending(FF.key);
        (0, EF.useEffect)((() => {
          if (!FF || rF || !LF || void 0 === UF || UF === NF) return;
          const yF = UF === pF.current && VF.gaveUpAt(FF.key) > uF.current && HF.current !== UF;
          (UF !== pF.current || yF) && VF.act(FF.key, null !== UF && void 0 !== UF ? UF : "*", yF) && (yF && (HF.current = UF), pF.current = UF, uF.current = Date.now())
        }), [FF, rF, LF, UF, NF, VF]);
        const AF = (0, EF.useCallback)((FF => {
            pF.current = void 0, HF.current = void 0, ZF(FF)
          }), []),
          CF = void 0 !== UF && UF !== NF && (rF || pF.current !== UF);
        return {
          searched: NF,
          shown: CF ? UF : NF,
          searchFor: AF,
          loading: CF || rF || null !== NF && !LF
        }
      }(FF, LF), pF = (0, EF.useMemo)((() => function() {
        var FF;
        let LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const VF = `${(0,mp.l)()}\x1f${LF.join("\x1e")}\x1f${yF.join("\x1e")}\x1f${JSON.stringify(EF)}`;
        if ((null === (FF = Op) || void 0 === FF ? void 0 : FF.key) === VF) return Op.items;
        const UF = new Set(yF),
          ZF = new Set,
          pF = [],
          uF = (FF, LF) => {
            var yF;
            if (!FF || ZF.has(FF) || UF.has(FF)) return;
            ZF.add(FF);
            const VF = null !== (yF = EF[FF]) && void 0 !== yF ? yF : FF;
            pF.push({
              name: FF,
              label: VF,
              lowerLabel: VF.toLowerCase(),
              lowerName: FF.toLowerCase(),
              category: LF
            })
          };
        for (const NF of (0, Wp.creativeItemIds)()) {
          var HF;
          (0, Wp.itemIsDisabled)(NF, !0, !0, !1) || (0, Wp.showOnlyInCreativeSearch)(NF) || uF((0, mp.h)(NF), null !== (HF = (0, Wp.creativeCategoryOf)(NF)) && void 0 !== HF ? HF : "other")
        }
        for (const NF of LF) uF(NF, "other");
        return Op = {
          key: VF,
          items: pF
        }, pF
      }(null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names)), [null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names]), [uF, HF] = (0, EF.useState)(""), [NF, rF] = (0, EF.useState)(0), [AF, CF] = (0, EF.useState)("recent"), JF = (0, EF.useCallback)((FF => {
        HF(""), rF((FF => FF + 1)), UF(FF)
      }), [UF]), GF = "browse" === AF || "" !== uF.trim();
      return {
        searched: yF,
        shown: VF,
        searchFor: UF,
        loading: ZF,
        catalogue: pF,
        names: null === FF || void 0 === FF ? void 0 : FF.meta.names,
        query: uF,
        setQuery: HF,
        searchBoxKey: NF,
        pickItem: JF,
        setView: CF,
        browsing: GF
      }
    }

    function Vu(FF) {
      let {
        browser: LF,
        children: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = dp();
      return (0, py.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, py.jsx)("div", {
          className: "SmpSearch",
          children: (0, py.jsx)(Ey.e, {
            className: "SmpSearchInput",
            placeholderText: EF("smpShop:searchPlaceholder"),
            defaultValue: LF.query,
            onValueChange: FF => {
              LF.setQuery(FF), LF.searched && FF.trim() && LF.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const FF = jp(LF.catalogue, LF.query)[0];
              FF ? LF.pickItem(FF.name) : LF.query.trim() && VF.notify(EF("smpShop:noItemsFound", {
                query: LF.query.trim()
              }))
            }
          }, LF.searchBoxKey)
        }), yF]
      })
    }

    function Uu(FF) {
      let {
        browser: LF,
        recentLabel: yF,
        children: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, py.jsx)(Pp, {
          options: [{
            value: "recent",
            label: yF
          }, {
            value: "browse",
            label: VF("smpShop:browseItems")
          }],
          value: LF.browsing ? "browse" : "recent",
          onChange: LF.setView,
          ariaLabel: VF("smpShop:show")
        }), !LF.browsing && EF]
      })
    }

    function Zu(FF) {
      let {
        item: LF,
        names: yF,
        summary: EF,
        onBack: VF,
        children: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, py.jsx)(Fy.c, {
          className: "SmpBackButton",
          onClick: VF,
          children: ZF("general:back")
        }), (0, py.jsx)(ap, {
          item: LF,
          size: "big"
        }), (0, py.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, py.jsx)("b", {
            children: Yp(yF, LF)
          }), EF && (0, py.jsx)("small", {
            children: EF
          })]
        }), UF]
      })
    }

    function pu(FF) {
      let {
        browser: LF,
        className: yF,
        action: EF,
        above: VF,
        list: UF,
        summary: ZF,
        recentLabel: pF,
        listControls: uF,
        onBack: HF
      } = FF;
      return (0, py.jsxs)("div", {
        className: NE()("SmpScreen", yF),
        children: [(0, py.jsx)(Vu, {
          browser: LF,
          children: EF
        }), LF.shown && (0, py.jsx)(Zu, {
          item: LF.shown,
          names: LF.names,
          summary: !LF.loading && ZF,
          onBack: () => {
            null === HF || void 0 === HF || HF(), LF.searchFor(null)
          },
          children: uF
        }), VF, LF.shown ? UF : (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(Uu, {
            browser: LF,
            recentLabel: pF,
            children: uF
          }), LF.browsing ? (0, py.jsx)(yu, {
            items: LF.catalogue,
            query: LF.query,
            onPick: LF.pickItem
          }) : UF]
        })]
      })
    }

    function uu(FF, LF) {
      const yF = FF.map((FF => {
        let {
          meta: LF
        } = FF;
        return LF.pricePerItem
      }));
      return "min" === LF ? Math.min(...yF) : Math.max(...yF)
    }
    var Hu = yF(10250);
    const Nu = (0, EF.memo)((function(FF) {
      var LF, yF, EF;
      const {
        t: VF
      } = (0, HF.H)(), UF = null === FF.seller, ZF = FF.quantity * FF.pricePerItem;
      return (0, py.jsxs)(gp, {
        className: FF.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, py.jsx)(ap, {
          item: FF.item,
          amount: FF.quantity,
          size: FF.grid ? "big" : "normal",
          tier: null !== (LF = null === (yF = FF.enchant) || void 0 === yF ? void 0 : yF.tier) && void 0 !== LF ? LF : null
        }), (0, py.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, py.jsx)("b", {
            children: (0, py.jsx)(rp.b, {
              text: null !== (EF = FF.title) && void 0 !== EF ? EF : `${FF.quantity}x ${FF.item}`
            })
          }), (0, py.jsx)(Rp, {
            enchant: FF.enchant
          }), (0, py.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, py.jsx)("span", {
              children: UF ? VF("smpShop:you") : (0, py.jsx)(rp.b, {
                text: [{
                  entityName: FF.seller
                }]
              })
            }), (0, py.jsx)("span", {
              children: VF("smpShop:timeLeft", {
                time: Sp(FF.expiresAt)
              })
            })]
          })]
        }), (0, py.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, py.jsx)(qp, {
            amount: FF.pricePerItem
          }), (0, py.jsx)("small", {
            children: VF("smpShop:each")
          })]
        }), (0, py.jsx)(Fy.d, {
          className: "SmpBuyButton",
          disabled: UF || !FF.canAfford && !FF.busy,
          loading: FF.busy,
          onClick: () => {
            FF.onBuy(FF.itemKey)
          },
          children: UF ? VF("smpShop:yours") : (0, py.jsx)(qp, {
            amount: ZF
          })
        })]
      })
    }));

    function ru(FF) {
      let {
        view: LF,
        onChange: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, py.jsx)(jU.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: EF("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, py.jsx)(Ly.b, {
            name: "list"
          }),
          ariaLabel: EF("smpShop:listView")
        }, {
          value: "grid",
          label: (0, py.jsx)(Ly.b, {
            name: "grid-2"
          }),
          ariaLabel: EF("smpShop:gridView")
        }],
        value: LF,
        onChange: yF
      })
    }

    function Au(FF) {
      let {
        entries: LF,
        view: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = dp(), UF = "grid" === yF;
      return (0, py.jsxs)(py.Fragment, {
        children: [!UF && (0, py.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, py.jsx)("span", {}), (0, py.jsx)("span", {
            children: EF("smpShop:columnItem")
          }), (0, py.jsx)("span", {
            children: EF("smpShop:columnPriceEach")
          }), (0, py.jsx)("span", {
            children: EF("smpShop:columnTotal")
          })]
        }), (0, py.jsx)(Fu.c, {
          lazyLoadedClassName: UF ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: op,
          observerUpdateDeps: [LF.length],
          children: LF.map((FF => {
            let {
              key: LF,
              item: yF,
              meta: EF
            } = FF;
            const ZF = EF.quantity * EF.pricePerItem;
            return (0, py.jsx)(Nu, {
              itemKey: LF,
              item: EF.item,
              title: yF.customTitle,
              quantity: EF.quantity,
              pricePerItem: EF.pricePerItem,
              seller: EF.seller,
              expiresAt: EF.expiresAt,
              enchant: yF.enchant,
              busy: VF.isPending(LF) || null !== EF.seller && !1 === yF.canBuy,
              canAfford: VF.canAfford(yF, ZF),
              grid: UF,
              onBuy: VF.act
            }, LF)
          }))
        }, yF)]
      })
    }
    const Cu = [1, 10, 100],
      Ju = [1, 10, 100, 999];

    function Gu(FF) {
      var LF, yF, VF, UF, ZF, pF, uF, NF, rF, AF;
      const {
        t: CF
      } = (0, HF.H)(), JF = dp(), {
        creator: GF,
        mode: eF
      } = FF, [bF, vF] = (0, EF.useState)(null !== (LF = null === GF || void 0 === GF ? void 0 : GF.meta.item) && void 0 !== LF ? LF : null), [QF, MF] = (0, EF.useState)(1), [wF, aF] = (0, EF.useState)(0), [RF, qF] = (0, EF.useState)(""), [gF, fF] = (0, EF.useState)(0), tF = (0, EF.useRef)(bF), XF = (0, EF.useRef)(!1), [kF, PF] = (0, EF.useState)(!1), nF = null !== (yF = null === GF || void 0 === GF ? void 0 : GF.meta.item) && void 0 !== yF ? yF : null, IF = null !== (VF = null === GF || void 0 === GF ? void 0 : GF.meta.owned) && void 0 !== VF ? VF : 0;
      (0, EF.useEffect)((() => {
        FF.searching || null === nF || nF === tF.current || (tF.current = nF, XF.current = !1, vF(nF), aF(0), MF("list" === eF ? Math.max(1, IF) : 1))
      }), [nF, FF.searching]);
      const DF = !!GF && !!bF && GF.meta.item === bF,
        WF = DF ? GF.meta.owned : null !== (UF = null === (ZF = FF.inventory) || void 0 === ZF || null === (pF = ZF.find((FF => FF.item === bF))) || void 0 === pF ? void 0 : pF.quantity) && void 0 !== UF ? UF : 0,
        KF = "list" === eF ? Math.max(1, WF) : 45954,
        cF = null !== (uF = FF.prices[0]) && void 0 !== uF ? uF : null,
        mF = FF.prices.length ? Math.round(FF.prices.reduce(((FF, LF) => FF + LF), 0) / FF.prices.length) : null,
        hF = null === (NF = FF.inventory) || void 0 === NF || null === (rF = NF.find((FF => FF.item === bF))) || void 0 === rF ? void 0 : rF.sellPrice;
      (0, EF.useEffect)((() => {
        var FF;
        DF && (MF((FF => "list" === eF ? Math.min(Math.max(1, FF), Math.max(1, WF)) : FF)), XF.current || aF(null !== (FF = null !== cF && void 0 !== cF ? cF : mF) && void 0 !== FF ? FF : Math.max(1, null !== hF && void 0 !== hF ? hF : 1)))
      }), [DF, WF, bF, cF, mF]);
      const zF = FF => {
          XF.current = !0, aF(FF)
        },
        BF = LF => {
          var yF, EF, VF;
          tF.current = LF, XF.current = !1, PF(!1), qF(""), fF((FF => FF + 1)), vF(LF), aF(0), MF("list" === eF && null !== (yF = null === (EF = FF.inventory) || void 0 === EF || null === (VF = EF.find((FF => FF.item === LF))) || void 0 === VF ? void 0 : VF.quantity) && void 0 !== yF ? yF : 1), (null === GF || void 0 === GF ? void 0 : GF.meta.item) !== LF && FF.onPickItem(LF)
        },
        oF = QF * wF,
        sF = "list" === eF && null !== GF && void 0 !== GF && GF.meta.fee ? function(FF, LF) {
          const yF = Math.max(0, LF - FF.taxFreeAllowance);
          return Math.ceil(Math.round(yF * FF.rate * 1e6) / 1e6)
        }(GF.meta.fee, oF) : 0,
        SF = !!GF && JF.isPending(GF.key),
        lF = DF && !FF.searching && QF >= 1 && wF >= 1 && ("order" === eF || WF >= QF) && !SF,
        OF = !!bF && !DF && !FF.searching && QF >= 1 && wF >= 1,
        jF = () => {
          lF ? JF.act(GF.key, `${QF}|${wF}`) : OF && (FF.onPickItem(bF), PF(!0))
        };
      (0, EF.useEffect)((() => {
        kF && DF && !FF.searching && (PF(!1), jF())
      }), [kF, DF, FF.searching]);
      const YF = !!bF && !DF && (FF.searching || kF),
        xF = bF ? Yp(FF.names, bF) : "",
        TF = (0, EF.useMemo)((() => jp(FF.catalogue, RF).slice(0, 8)), [FF.catalogue, RF]),
        iF = ("list" === eF ? Cu.filter((FF => FF < WF)) : Ju).map((FF => ({
          value: FF,
          label: String(FF)
        })));
      "list" === eF && WF > 0 && iF.push({
        value: WF,
        label: CF("smpShop:all", {
          count: WF
        })
      });
      const dF = [];
      return null !== cF && (cF > 1 && dF.push({
        value: cF - 1,
        label: CF("smpShop:undercut", {
          price: Mp(cF - 1)
        })
      }), dF.push({
        value: cF,
        label: CF("smpShop:lowest", {
          price: Mp(cF)
        })
      })), null !== mF && mF !== cF && dF.push({
        value: mF,
        label: CF("smpShop:average", {
          price: Mp(mF)
        })
      }), (0, py.jsxs)(AE.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, py.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, py.jsx)("b", {
            children: CF("list" === eF ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, py.jsx)(fp, {
            className: "SmpIconButton",
            "aria-label": CF("smpShop:close"),
            onClick: FF.onClose,
            children: (0, py.jsx)(Ly.b, {
              name: "xmark"
            })
          })]
        }), "list" === eF && (0, py.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (AF = FF.inventory) && void 0 !== AF && AF.length ? FF.inventory.map((FF => {
            let {
              item: LF,
              quantity: yF
            } = FF;
            return (0, py.jsx)(fp, {
              title: LF,
              className: NE()("SmpPickerSlot", {
                SmpPickerSlotOn: LF === bF
              }),
              onClick: () => {
                BF(LF)
              },
              children: (0, py.jsx)(ap, {
                item: LF,
                amount: yF
              })
            }, LF)
          })) : (0, py.jsx)("span", {
            className: "SmpMuted",
            children: CF("smpShop:nothingToList")
          })
        }), ("list" === eF || !bF) && (0, py.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, py.jsx)(Ey.e, {
            className: "SmpSearchInput",
            placeholderText: CF("list" === eF ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: RF,
            onValueChange: qF,
            blurOnEnter: !0,
            onEnter: () => {
              TF[0] && BF(TF[0].name)
            }
          }, gF), TF.length > 0 && (0, py.jsx)("div", {
            className: "SmpPicker",
            children: TF.map((FF => {
              let {
                name: LF
              } = FF;
              return (0, py.jsx)(fp, {
                title: LF,
                className: NE()("SmpPickerSlot", {
                  SmpPickerSlotOn: LF === bF
                }),
                onClick: () => {
                  BF(LF)
                },
                children: (0, py.jsx)(ap, {
                  item: LF
                })
              }, LF)
            }))
          })]
        }), bF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsxs)("div", {
            className: "SmpPickedName",
            children: [xF, YF && (0, py.jsx)(np, {})]
          }), (0, py.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, py.jsxs)("div", {
              className: "SmpField",
              children: [(0, py.jsxs)("span", {
                children: [CF("smpShop:quantity"), "list" === eF && DF && (0, py.jsx)("small", {
                  children: CF("smpShop:youHave", {
                    count: WF
                  })
                })]
              }), (0, py.jsx)(Ip, {
                value: QF,
                onChange: MF,
                max: KF,
                label: CF("smpShop:quantity")
              }), (0, py.jsx)(Pp, {
                options: iF,
                value: QF,
                onChange: MF,
                ariaLabel: CF("smpShop:quantity")
              })]
            }), (0, py.jsxs)("div", {
              className: "SmpField",
              children: [(0, py.jsx)("span", {
                children: CF("smpShop:pricePerItem")
              }), (0, py.jsx)(Ip, {
                value: Math.max(1, wF),
                onChange: zF,
                max: 9999999,
                step: Dp,
                label: CF("smpShop:pricePerItem")
              }), (0, py.jsx)(Pp, {
                options: dF,
                value: wF,
                onChange: zF,
                ariaLabel: CF("smpShop:pricePerItem")
              })]
            })]
          }), "list" === eF && (0, py.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, py.jsxs)("span", {
              children: [CF("smpShop:youGet"), " ", (0, py.jsx)(qp, {
                amount: Math.max(0, oF - sF),
                exact: !0
              })]
            }), (0, py.jsx)("small", {
              children: sF > 0 ? CF("smpShop:listingFee", {
                fee: sF.toLocaleString("en-US")
              }) : CF("smpShop:listingRules")
            })]
          }), (0, py.jsx)(Fy.l, {
            className: "SmpSubmit",
            disabled: !lF && !OF && !SF,
            loading: SF || YF || DF && FF.searching,
            onClick: jF,
            children: "list" === eF ? CF("smpShop:listButton", {
              count: QF,
              item: xF
            }) : (0, py.jsxs)(py.Fragment, {
              children: [CF("smpShop:orderButton", {
                count: QF,
                item: xF
              }), " ", wF >= 1 && (0, py.jsx)(qp, {
                amount: oF
              })]
            })
          })]
        })]
      })
    }

    function eu() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = dp(), VF = null === (FF = yF.shopInfo[yF.categoryKey]) || void 0 === FF ? void 0 : FF.items, UF = Bp(VF, "search"), ZF = Bp(VF, "creator"), pF = zp(VF, "enchantedCreator"), uF = zp(VF, "listing"), NF = Bp(VF, "empty"), rF = Eu(UF, uF.length > 0 || null !== NF), {
        searched: AF,
        shown: CF,
        loading: JF
      } = rF, [GF, eF] = (0, EF.useState)(!1), [bF, vF] = function() {
        const [FF, LF] = (0, Hu.c)("smpMarketView", "list");
        return ["grid" === FF ? "grid" : "list", LF]
      }(), QF = "grid" === bF, MF = (0, EF.useMemo)((() => uF.filter((FF => {
        let {
          meta: LF
        } = FF;
        return null !== LF.seller && LF.item === AF
      })).map((FF => {
        let {
          meta: LF
        } = FF;
        return LF.pricePerItem
      })).sort(((FF, LF) => FF - LF))), [uF, AF]), wF = (0, EF.useMemo)((() => {
        const FF = new Set(rF.catalogue.map((FF => {
          let {
            name: LF
          } = FF;
          return LF
        })));
        return function(FF) {
          for (const LF in FF)
            if ("sell" === FF[LF].smp) return zp(FF[LF].items, "sell").filter((FF => {
              let {
                item: LF
              } = FF;
              return !LF.enchant
            })).map((FF => {
              let {
                meta: LF
              } = FF;
              return {
                item: LF.item,
                quantity: LF.quantity,
                sellPrice: LF.pricePerItem
              }
            }));
          return []
        }(yF.shopInfo).filter((LF => {
          let {
            item: yF
          } = LF;
          return FF.has(yF)
        }))
      }), [yF.shopInfo, rF.catalogue]);
      return (0, py.jsx)(pu, {
        browser: rF,
        className: "SmpMarketTab",
        recentLabel: LF("smpShop:recentlyListed"),
        action: (0, py.jsx)(Fy.l, {
          className: "SmpSellButton",
          onClick: () => {
            eF((FF => !FF))
          },
          children: LF("smpShop:sell")
        }),
        above: GF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(Gu, {
            mode: "list",
            creator: ZF,
            inventory: wF,
            catalogue: rF.catalogue,
            names: rF.names,
            searching: JF,
            prices: MF,
            onPickItem: rF.searchFor,
            onClose: () => {
              eF(!1)
            }
          }), pF.length > 0 && (0, py.jsx)(bu, {
            entries: pF
          })]
        }),
        listControls: (0, py.jsx)(ru, {
          view: bF,
          onChange: vF
        }),
        summary: CF && (uF.length > 0 ? LF(1 === uF.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: uF.length,
          price: Mp(uu(uF, "min"))
        }) : LF("smpShop:noOneSelling", {
          item: Yp(rF.names, CF)
        })),
        list: JF ? (0, py.jsx)(tp, {
          grid: QF
        }) : uF.length > 0 ? (0, py.jsx)(Au, {
          entries: uF,
          view: bF
        }) : NF ? (0, py.jsx)(kp, {
          entry: NF
        }) : (0, py.jsx)(tp, {
          count: 3,
          grid: QF
        })
      })
    }

    function bu(FF) {
      let {
        entries: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), VF = dp(), [UF, ZF] = (0, EF.useState)({});
      return (0, py.jsx)("div", {
        className: "SmpList",
        children: LF.map((FF => {
          var LF, EF, pF;
          let {
            key: uF,
            item: HF,
            meta: NF
          } = FF;
          const rF = null !== (LF = UF[uF]) && void 0 !== LF ? LF : 1;
          return (0, py.jsxs)(gp, {
            className: "SmpRow",
            children: [(0, py.jsx)(ap, {
              item: NF.item,
              amount: NF.quantity,
              tier: null !== (EF = null === (pF = HF.enchant) || void 0 === pF ? void 0 : pF.tier) && void 0 !== EF ? EF : null
            }), (0, py.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, py.jsx)("b", {
                children: (0, py.jsx)(rp.b, {
                  text: HF.customTitle
                })
              }), (0, py.jsx)(Rp, {
                enchant: HF.enchant
              })]
            }), (0, py.jsx)(Ip, {
              value: rF,
              onChange: FF => {
                ZF({
                  ...UF,
                  [uF]: FF
                })
              },
              max: 9999999,
              step: Dp,
              label: yF("smpShop:pricePerItem")
            }), (0, py.jsxs)(Fy.l, {
              loading: VF.isPending(uF),
              onClick: () => {
                VF.act(uF, String(rF))
              },
              children: [yF("smpShop:list"), " ", (0, py.jsx)(qp, {
                amount: rF
              })]
            })]
          }, uF)
        }))
      })
    }
    const vu = (0, EF.memo)((function(FF) {
      let {
        itemKey: LF,
        item: yF,
        quantity: EF,
        pricePerItem: VF,
        tier: UF,
        selected: ZF,
        onSelect: pF
      } = FF;
      return (0, py.jsxs)(fp, {
        className: NE()("SmpInventorySlot", {
          SmpInventorySlotOn: ZF
        }),
        title: yF,
        onClick: () => {
          pF(LF)
        },
        children: [(0, py.jsx)(ap, {
          item: yF,
          amount: EF,
          tier: UF
        }), (0, py.jsx)(qp, {
          amount: VF
        })]
      })
    }));

    function Qu() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = dp(), VF = null === (FF = yF.shopInfo[yF.categoryKey]) || void 0 === FF ? void 0 : FF.items, UF = zp(VF, "sell"), ZF = Bp(VF, "empty"), [pF, uF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)({}), AF = UF.find((FF => {
        let {
          key: LF
        } = FF;
        return LF === pF
      }));
      return 0 === UF.length ? (0, py.jsx)("div", {
        className: "SmpScreen",
        children: (0, py.jsx)(Xp, {
          title: ZF ? (0, py.jsx)(rp.b, {
            text: ZF.item.customTitle
          }) : LF("smpShop:nothingToSell"),
          children: ZF && (0, py.jsx)(rp.b, {
            text: ZF.item.description
          })
        })
      }) : (0, py.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, py.jsx)("div", {
          className: "SmpInventoryGrid",
          children: UF.map((FF => {
            var LF, yF;
            let {
              key: EF,
              item: VF,
              meta: UF
            } = FF;
            return (0, py.jsx)(vu, {
              itemKey: EF,
              item: UF.item,
              quantity: UF.quantity,
              pricePerItem: UF.pricePerItem,
              tier: null !== (LF = null === (yF = VF.enchant) || void 0 === yF ? void 0 : yF.tier) && void 0 !== LF ? LF : null,
              selected: EF === pF,
              onSelect: uF
            }, EF)
          }))
        }), (0, py.jsx)(AE.d, {
          level: 3,
          surface: "panel",
          className: NE()("SmpSellBar", {
            SmpSellBarIdle: !AF
          }),
          children: AF ? (0, py.jsx)(Mu, {
            entry: AF,
            choice: xp(AF.item, NF[AF.key]),
            onChoose: FF => {
              rF({
                ...NF,
                [AF.key]: FF
              })
            }
          }) : (0, py.jsx)("span", {
            className: "SmpMuted",
            children: LF("smpShop:tapToSell")
          })
        })]
      })
    }

    function Mu(FF) {
      var LF, yF, EF, VF;
      let {
        entry: UF,
        choice: ZF,
        onChoose: pF
      } = FF;
      const {
        t: uF
      } = (0, HF.H)(), NF = dp(), {
        key: rF,
        item: AF,
        meta: CF
      } = UF, JF = lp("dropdown" === (null === (LF = AF.userInput) || void 0 === LF ? void 0 : LF.type) ? AF.userInput.dropdownOptions : []), GF = null === ZF ? 0 : -(0, Fp.e)(AF, ZF);
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(ap, {
          item: CF.item,
          amount: CF.quantity,
          tier: null !== (yF = null === (EF = AF.enchant) || void 0 === EF ? void 0 : EF.tier) && void 0 !== yF ? yF : null
        }), (0, py.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, py.jsx)("b", {
            children: (0, py.jsx)(rp.b, {
              text: null !== (VF = AF.customTitle) && void 0 !== VF ? VF : CF.item
            })
          }), (0, py.jsx)(Rp, {
            enchant: AF.enchant
          }), (0, py.jsx)("small", {
            children: uF("smpShop:sellEach", {
              count: CF.quantity
            })
          })]
        }), (0, py.jsx)(Pp, {
          options: JF.map((FF => {
            let {
              label: LF,
              quantity: yF,
              isAll: EF
            } = FF;
            return {
              value: LF,
              label: EF ? uF("smpShop:all", {
                count: yF
              }) : String(yF)
            }
          })),
          value: ZF,
          onChange: pF,
          ariaLabel: uF("smpShop:quantity")
        }), (0, py.jsxs)(Fy.l, {
          loading: NF.isPending(rF),
          disabled: null === ZF,
          onClick: () => {
            NF.act(rF, ZF)
          },
          children: [uF("smpShop:sellButton"), " ", (0, py.jsx)(qp, {
            amount: GF
          })]
        })]
      })
    }
    var wu = yF(3913),
      au = yF(2811),
      Ru = yF(2713),
      qu = yF(3909);

    function gu(FF) {
      let {
        count: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), EF = (0, UF.e)().userContext.getPlayerRanks().includes(gy.f.rank), VF = (0, Ru.h)(), ZF = EF ? wu.j : wu.h;
      return (0, py.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [yF(LF > ZF ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: LF,
          limit: ZF
        }), !EF && VF && (0, py.jsxs)(fp, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, qu.s)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, py.jsx)(au.e, {}), " ", yF("smpShop:hyperRankUpTo", {
            count: wu.j
          })]
        })]
      })
    }

    function fu() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = dp(), EF = null === (FF = yF.shopInfo[yF.categoryKey]) || void 0 === FF ? void 0 : FF.items, VF = zp(EF, "collect"), UF = zp(EF, "myListing"), ZF = (FF, LF) => yF.isPending(FF) || !1 === LF.canBuy;
      return (0, py.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, py.jsx)("h3", {
          className: "SmpSectionTitle",
          children: LF("smpShop:readyToCollect")
        }), VF.length > 0 ? (0, py.jsx)("div", {
          className: "SmpList",
          children: VF.map((FF => {
            var EF, VF;
            let {
              key: UF,
              item: pF,
              meta: uF
            } = FF;
            return (0, py.jsxs)(gp, {
              className: "SmpRow",
              children: [(0, py.jsx)(ap, {
                item: "sold" === uF.type ? "Gold Coin" : uF.item,
                amount: "sold" === uF.type ? 0 : uF.quantity,
                tier: null !== (EF = null === (VF = pF.enchant) || void 0 === VF ? void 0 : VF.tier) && void 0 !== EF ? EF : null
              }), (0, py.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, py.jsx)("b", {
                  children: (0, py.jsx)(rp.b, {
                    text: pF.customTitle
                  })
                }), (0, py.jsx)(Rp, {
                  enchant: pF.enchant
                }), (0, py.jsx)("small", {
                  children: (0, py.jsx)(rp.b, {
                    text: pF.description
                  })
                })]
              }), (0, py.jsx)(Fy.i, {
                loading: ZF(UF, pF),
                onClick: () => {
                  yF.act(UF)
                },
                children: LF("smpShop:collect")
              })]
            }, UF)
          }))
        }) : (0, py.jsx)(Xp, {
          title: LF("smpShop:nothingToCollect"),
          children: LF("smpShop:nothingToCollectHint")
        }), (0, py.jsx)(gu, {
          count: UF.length
        }), UF.length > 0 ? (0, py.jsx)("div", {
          className: "SmpList",
          children: UF.map((FF => {
            var EF, VF;
            let {
              key: UF,
              item: pF,
              meta: uF
            } = FF;
            return (0, py.jsxs)(gp, {
              className: "SmpRow",
              children: [(0, py.jsx)(ap, {
                item: uF.item,
                amount: uF.quantity,
                tier: null !== (EF = null === (VF = pF.enchant) || void 0 === VF ? void 0 : VF.tier) && void 0 !== EF ? EF : null
              }), (0, py.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, py.jsx)("b", {
                  children: (0, py.jsx)(rp.b, {
                    text: pF.customTitle
                  })
                }), (0, py.jsx)(Rp, {
                  enchant: pF.enchant
                }), (0, py.jsx)("small", {
                  children: LF("smpShop:timeLeft", {
                    time: Sp(uF.expiresAt)
                  })
                })]
              }), (0, py.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, py.jsx)(qp, {
                  amount: uF.pricePerItem
                }), (0, py.jsx)("small", {
                  children: LF("smpShop:each")
                })]
              }), (0, py.jsx)(Fy.I, {
                loading: ZF(UF, pF),
                onClick: () => {
                  yF.act(UF)
                },
                children: LF("smpShop:cancel")
              })]
            }, UF)
          }))
        }) : (0, py.jsx)(Xp, {
          title: LF("smpShop:noActiveListings"),
          children: LF("smpShop:noActiveListingsHint")
        })]
      })
    }

    function tu(FF) {
      let {
        done: LF,
        of: yF
      } = FF;
      return (0, py.jsx)("span", {
        className: "SmpProgress",
        children: (0, py.jsx)("i", {
          style: {
            width: `${Math.min(100,LF/Math.max(1,yF)*100)}%`
          }
        })
      })
    }

    function Xu(FF) {
      var LF, yF, EF;
      let {
        entry: VF,
        choice: UF,
        onChoose: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = dp(), {
        key: NF,
        item: rF,
        meta: AF
      } = VF, CF = "dropdown" === (null === (LF = rF.userInput) || void 0 === LF ? void 0 : LF.type) ? rF.userInput.dropdownOptions : [], JF = !0 === AF.processing, GF = null !== AF.creator && (AF.owned > 0 || JF), eF = GF && AF.owned > 0 ? lp(CF) : [], bF = null === UF ? 0 : null !== (yF = null === (EF = eF.find((FF => FF.label === UF))) || void 0 === EF ? void 0 : EF.quantity) && void 0 !== yF ? yF : 0;
      return (0, py.jsxs)(gp, {
        className: "SmpRow SmpOrderRow",
        children: [(0, py.jsx)(ap, {
          item: AF.item
        }), (0, py.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, py.jsx)("b", {
            children: (0, py.jsx)(rp.b, {
              text: rF.customTitle
            })
          }), (0, py.jsxs)("small", {
            children: [(0, py.jsx)(qp, {
              amount: AF.pricePerItem
            }), " ", pF("smpShop:each"), " \xb7", " ", null === AF.creator ? pF("smpShop:you") : (0, py.jsx)(rp.b, {
              text: [{
                entityName: AF.creator
              }]
            })]
          }), (0, py.jsx)(tu, {
            done: AF.delivered,
            of: AF.wanted
          })]
        }), GF ? (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(Pp, {
            options: eF.map((FF => {
              let {
                label: LF,
                quantity: yF,
                isAll: EF
              } = FF;
              return {
                value: LF,
                label: EF ? pF("smpShop:max", {
                  count: yF
                }) : String(yF)
              }
            })),
            value: UF,
            onChange: ZF,
            ariaLabel: pF("smpShop:quantity")
          }), (0, py.jsxs)(Fy.l, {
            loading: uF.isPending(NF) || JF,
            disabled: null === UF,
            onClick: () => {
              uF.act(NF, UF)
            },
            children: [pF("smpShop:deliver"), " ", (0, py.jsx)(qp, {
              amount: bF * AF.pricePerItem
            })]
          })]
        }) : (0, py.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === AF.creator ? pF("smpShop:yourOrder") : pF("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function ku() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = dp(), VF = null === (FF = yF.shopInfo[yF.categoryKey]) || void 0 === FF ? void 0 : FF.items, UF = Bp(VF, "search"), ZF = Bp(VF, "creator"), pF = zp(VF, "order"), uF = Bp(VF, "empty"), NF = Eu(UF, pF.length > 0 || null !== uF), [rF, AF] = (0, EF.useState)(!1), [CF, JF] = (0, EF.useState)({});
      return (0, py.jsx)(pu, {
        browser: NF,
        recentLabel: LF("smpShop:recentOrders"),
        action: (0, py.jsx)(Fy.l, {
          onClick: () => {
            AF((FF => !FF))
          },
          children: LF("smpShop:createOrder")
        }),
        above: rF && (0, py.jsx)(Gu, {
          mode: "order",
          creator: ZF,
          catalogue: NF.catalogue,
          names: NF.names,
          searching: NF.loading,
          prices: [],
          onPickItem: NF.searchFor,
          onClose: () => {
            AF(!1)
          }
        }),
        onBack: () => {
          AF(!1)
        },
        summary: pF.length > 0 && LF(1 === pF.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: pF.length,
          price: Mp(uu(pF, "max"))
        }),
        list: NF.loading ? (0, py.jsx)(tp, {}) : pF.length > 0 ? (0, py.jsx)(Fu.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: op,
          observerUpdateDeps: [pF.length],
          children: pF.map((FF => (0, py.jsx)(Xu, {
            entry: FF,
            choice: xp(FF.item, CF[FF.key]),
            onChoose: LF => {
              JF({
                ...CF,
                [FF.key]: LF
              })
            }
          }, FF.key)))
        }) : uF ? (0, py.jsx)(kp, {
          entry: uF
        }) : (0, py.jsx)(tp, {
          count: 3
        })
      })
    }

    function Pu() {
      var FF;
      const {
        t: LF
      } = (0, HF.H)(), yF = dp(), EF = zp(null === (FF = yF.shopInfo[yF.categoryKey]) || void 0 === FF ? void 0 : FF.items, "myOrder");
      return 0 === EF.length ? (0, py.jsx)("div", {
        className: "SmpScreen",
        children: (0, py.jsx)(Xp, {
          title: LF("smpShop:noOrders"),
          children: LF("smpShop:noOrdersHint")
        })
      }) : (0, py.jsx)("div", {
        className: "SmpScreen",
        children: (0, py.jsx)("div", {
          className: "SmpList",
          children: EF.map((FF => {
            let {
              key: EF,
              item: VF,
              meta: UF
            } = FF;
            const ZF = yF.isPending(EF) || !1 === VF.canBuy;
            return (0, py.jsxs)(gp, {
              className: "SmpRow",
              children: [(0, py.jsx)(ap, {
                item: UF.item,
                amount: UF.collectable
              }), (0, py.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, py.jsx)("b", {
                  children: (0, py.jsx)(rp.b, {
                    text: VF.customTitle
                  })
                }), (0, py.jsxs)("small", {
                  children: [(0, py.jsx)(qp, {
                    amount: UF.pricePerItem
                  }), " ", LF("smpShop:each"), UF.collectable > 0 && ` \xb7 ${LF("smpShop:readyCount",{count:UF.collectable})}`]
                }), (0, py.jsx)(tu, {
                  done: UF.delivered,
                  of: UF.wanted
                })]
              }), UF.collectable > 0 ? (0, py.jsx)(Fy.i, {
                loading: ZF,
                onClick: () => {
                  yF.act(EF)
                },
                children: LF("smpShop:collectCount", {
                  count: UF.collectable
                })
              }) : (0, py.jsx)(Fy.I, {
                loading: ZF,
                onClick: () => {
                  yF.act(EF)
                },
                children: LF("smpShop:cancel")
              })]
            }, EF)
          }))
        })
      })
    }
    const nu = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Iu = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Du(FF, LF) {
      let yF = !1;
      const EF = {};
      for (const VF in FF) LF(VF, FF[VF]) ? EF[VF] = FF[VF] : yF = !0;
      return yF ? EF : FF
    }

    function Wu(FF) {
      var LF, yF, VF, UF;
      const {
        show: ZF,
        shopInfo: pF,
        selectedCategoryKey: uF
      } = FF, {
        t: NF
      } = (0, HF.H)(), rF = null !== uF && void 0 !== uF ? uF : "", AF = hp(pF, rF), CF = null === (LF = pF[rF]) || void 0 === LF ? void 0 : LF.items, JF = null !== AF, [GF, eF] = (0, EF.useState)({}), [bF, vF] = (0, EF.useState)([]), [QF, MF] = (0, EF.useState)(!1), [wF, aF] = (0, EF.useState)(null), [, RF] = (0, EF.useState)(0), qF = (0, EF.useRef)(0), gF = (0, EF.useRef)({}), fF = (0, EF.useRef)({
        items: CF,
        pending: GF,
        shopInfo: pF,
        active: JF,
        show: ZF,
        canAfford: FF.canAfford,
        buy: FF.buy
      });
      fF.current = {
        items: CF,
        pending: GF,
        shopInfo: pF,
        active: JF,
        show: ZF,
        canAfford: FF.canAfford,
        buy: FF.buy
      };
      const tF = (0, EF.useCallback)((FF => {
        qF.current++;
        const LF = qF.current;
        vF((yF => [{
          id: LF,
          text: FF
        }, ...yF].slice(0, 8))), aF(LF)
      }), []);
      (0, EF.useEffect)((() => {
        if (null === wF) return;
        const FF = setTimeout((() => {
          aF(null)
        }), vp.c);
        return () => {
          clearTimeout(FF)
        }
      }), [wF]), (0, EF.useEffect)((() => {
        const LF = FF.message;
        if (!LF) return;
        const {
          shopInfo: yF,
          active: EF,
          items: VF
        } = fF.current, UF = null !== LF.categoryKey ? null !== hp(yF, LF.categoryKey) : EF;
        (UF || EF) && tF(LF.text), UF && eF((FF => Du(FF, (FF => {
          var LF, yF;
          return !nu.has(null === VF || void 0 === VF || null === (LF = VF[FF]) || void 0 === LF || null === (yF = LF.smp) || void 0 === yF ? void 0 : yF.kind)
        }))))
      }), [FF.message, tF]), (0, EF.useEffect)((() => {
        eF((FF => Du(FF, ((FF, LF) => Tp(null === CF || void 0 === CF ? void 0 : CF[FF]) === LF.snapshot))))
      }), [pF, CF]);
      const XF = Object.keys(GF).length > 0;
      (0, EF.useEffect)((() => {
        if (!XF) return;
        const FF = setInterval((() => {
          const {
            pending: FF,
            items: LF,
            show: yF
          } = fF.current;
          if (!yF) return;
          RF((FF => FF + 1));
          const EF = Date.now(),
            VF = Object.keys(FF).filter((yF => EF - FF[yF].at >= 12e3 && Tp(null === LF || void 0 === LF ? void 0 : LF[yF]) === FF[yF].snapshot));
          if (0 === VF.length) return;
          const UF = VF.some((yF => {
            var EF, VF;
            return "search" !== (null === LF || void 0 === LF || null === (EF = LF[yF]) || void 0 === EF || null === (VF = EF.smp) || void 0 === VF ? void 0 : VF.kind) || FF[yF].resend
          }));
          for (const ZF of VF) gF.current[ZF] = EF;
          eF((FF => Du(FF, (FF => !VF.includes(FF))))), UF && tF(NF("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(FF)
        }
      }), [XF]), (0, EF.useEffect)((() => {
        eF({})
      }), [rF]), (0, EF.useEffect)((() => {
        ZF || MF(!1)
      }), [ZF]);
      const kF = (0, EF.useCallback)((function(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: EF,
            pending: VF,
            canAfford: UF,
            buy: ZF
          } = fF.current, pF = null === EF || void 0 === EF ? void 0 : EF[FF];
          if (!pF || FF in VF || !1 === pF.canBuy) return !1;
          if (!UF(pF, (0, Fp.e)(pF, LF))) return !1;
          ZF(FF, pF, LF);
          const uF = {
            snapshot: Tp(pF),
            at: Date.now(),
            resend: yF
          };
          return fF.current.pending = {
            ...fF.current.pending,
            [FF]: uF
          }, eF((LF => ({
            ...LF,
            [FF]: uF
          }))), !0
        }), []),
        PF = (0, EF.useMemo)((() => ({
          shopInfo: pF,
          categoryKey: rF,
          canAfford: FF.canAfford,
          isPending: FF => FF in GF,
          gaveUpAt: FF => {
            var LF;
            return null !== (LF = gF.current[FF]) && void 0 !== LF ? LF : 0
          },
          act: kF,
          notify: tF
        })), [pF, rF, FF.canAfford, GF, kF, tF]),
        nF = Math.min(...Object.values(GF).map((FF => FF.at))),
        IF = XF && Date.now() - nF > 1500,
        DF = bF.length > 1,
        WF = null !== (yF = null === (VF = pF[rF]) || void 0 === VF ? void 0 : VF.customTitle) && void 0 !== yF ? yF : rF,
        KF = null === (UF = pF[rF]) || void 0 === UF ? void 0 : UF.description;
      let cF = null;
      return "market" === AF ? cF = (0, py.jsx)(eu, {}) : "sell" === AF ? cF = (0, py.jsx)(Qu, {}) : "collect" === AF ? cF = (0, py.jsx)(fu, {}) : "orders" === AF ? cF = (0, py.jsx)(ku, {}) : "myOrders" === AF && (cF = (0, py.jsx)(Pu, {})), (0, py.jsx)(ip.Provider, {
        value: PF,
        children: (0, py.jsx)("div", {
          className: "SmpShopHost",
          hidden: !JF,
          children: (0, py.jsxs)("div", {
            className: "SmpShop",
            children: [(0, py.jsx)("header", {
              className: "SmpHeader",
              children: (0, py.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, py.jsxs)("h2", {
                  children: [AF && (0, py.jsx)(Ly.b, {
                    name: Iu[AF]
                  }), NF(WF)]
                }), KF && (0, py.jsx)("p", {
                  children: (0, py.jsx)(rp.b, {
                    text: KF
                  })
                })]
              })
            }), (0, py.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: ZF && cF
            }), (0, py.jsxs)("button", {
              type: "button",
              className: NE()("SmpStatus", {
                SmpStatusWaiting: XF,
                SmpStatusFresh: !XF && null !== wF,
                SmpStatusHasHistory: DF
              }),
              "aria-live": "polite",
              "aria-expanded": DF ? QF : void 0,
              onClick: () => {
                DF && MF((FF => !FF))
              },
              children: [XF ? (0, py.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, py.jsx)(np, {}), NF(IF ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : bF[0] ? (0, py.jsx)("span", {
                className: "SmpStatusText",
                children: (0, py.jsx)(rp.b, {
                  text: bF[0].text
                })
              }, bF[0].id) : (0, py.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: NF("smpShop:ready")
              }), DF && (0, py.jsx)("small", {
                children: NF("smpShop:recentMessages", {
                  count: bF.length
                })
              })]
            }), QF && DF && (0, py.jsx)(AE.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: bF.map((FF => (0, py.jsx)("div", {
                children: (0, py.jsx)(rp.b, {
                  text: FF.text
                })
              }, FF.id)))
            })]
          })
        })
      })
    }
    var Ku = yF(2669),
      cu = yF(9817);
    const mu = "\x1floadout";

    function hu(FF) {
      const LF = [];
      for (const yF in FF) {
        const EF = FF[yF].loadout;
        EF && LF.push({
          categoryKey: yF,
          config: EF
        })
      }
      return LF.sort(((FF, LF) => zu(FF.config) - zu(LF.config)))
    }

    function zu(FF) {
      return "gun" === FF.slot ? 0 : FF.tier
    }

    function Bu(FF) {
      const LF = [];
      for (const yF of (0, vp.m)(FF)) FF[yF].loadout ? LF.includes(mu) || LF.push(mu) : LF.push(yF);
      return LF
    }

    function ou(FF, LF) {
      const yF = [];
      for (const EF in FF) {
        const VF = FF[EF].loadout;
        (null === VF || void 0 === VF ? void 0 : VF.kind) === LF && yF.push({
          key: EF,
          item: FF[EF],
          meta: VF
        })
      }
      return yF.sort(((FF, LF) => {
        const yF = Su(FF.meta) - Su(LF.meta);
        return 0 !== yF ? yF : FF.meta.free !== LF.meta.free ? FF.meta.free ? -1 : 1 : FF.key.localeCompare(LF.key)
      }))
    }
    const su = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Su(FF) {
      return "gun" === FF.kind ? su.indexOf(FF.gunClass) : 0
    }
    const lu = ["damage", "fireRate", "accuracy"];

    function Ou(FF, LF) {
      var yF, EF, VF;
      const UF = cu.c[FF];
      if (!UF) return null;
      const ZF = {
        ...UF,
        ...LF
      };
      return {
        damage: ZF.damage * (null !== (yF = ZF.shotPelletCount) && void 0 !== yF ? yF : 1),
        fireRate: ju(ZF.fireRate, null !== (EF = ZF.burstCount) && void 0 !== EF ? EF : 1, null !== (VF = ZF.burstDelay) && void 0 !== VF ? VF : 0),
        accuracy: -(ZF.altInaccuracyStanding + ZF.altInaccuracyFromShot),
        clipSize: ZF.clipSize
      }
    }

    function ju(FF, LF, yF) {
      return 6e4 * LF / (6e4 / FF + (LF - 1) * yF)
    }

    function Yu(FF, LF, yF, EF) {
      if ("accuracy" !== FF) return yF <= 0 ? 1 : LF / yF;
      const VF = Math.sqrt(-EF) - Math.sqrt(-yF);
      return VF <= 0 ? 1 : 1 - (Math.sqrt(-LF) - Math.sqrt(-yF)) / VF * .94
    }

    function xu(FF) {
      let {
        iconName: LF
      } = FF;
      return NF.gameBridge.lookup("isItemName", LF) ? (0, py.jsx)(Vp.d, {
        itemName: LF,
        amount: 1
      }) : (0, py.jsx)(Ly.b, {
        name: LF,
        className: "2x"
      })
    }

    function Tu(FF) {
      let {
        currency: LF,
        className: yF,
        iconRef: EF
      } = FF;
      return (0, py.jsx)("span", {
        ref: EF,
        className: yF,
        style: {
          color: LF.iconColour
        },
        children: (0, py.jsx)(xu, {
          iconName: LF.icon
        })
      })
    }
    const iu = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function du(FF) {
      let {
        entry: LF,
        stats: yF,
        bars: EF,
        compared: VF,
        buy: UF,
        canAfford: ZF,
        currency: pF
      } = FF;
      const {
        t: uF
      } = (0, HF.H)(), {
        meta: NF
      } = LF;
      return (0, py.jsxs)("div", {
        className: NE()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: NF.equipped,
          LoadoutCardLocked: !NF.unlocked
        }),
        children: [!NF.unlocked && (0, py.jsx)(Ly.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, py.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, py.jsx)(Vp.d, {
            itemName: NF.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, py.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, py.jsx)("b", {
            children: LF.key
          }), (0, py.jsxs)("small", {
            children: [uF(iu[NF.gunClass]), yF && (0, py.jsxs)(py.Fragment, {
              children: [" \xb7 ", uF("loadoutShop:rounds", {
                count: yF.clipSize
              })]
            })]
          })]
        }), yF && EF && (0, py.jsx)("div", {
          className: "LoadoutStats",
          children: lu.map((FF => {
            const LF = VF ? function(FF, LF) {
              const yF = Math.max(Math.abs(FF), Math.abs(LF), 1);
              return Math.abs(FF - LF) / yF < .05 ? null : FF > LF ? "better" : "worse"
            }(yF[FF], VF[FF]) : null;
            return (0, py.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, py.jsx)("span", {
                children: uF(`loadoutShop:${FF}`)
              }), (0, py.jsx)("div", {
                className: "LoadoutBar",
                children: (0, py.jsx)("i", {
                  className: NE()({
                    LoadoutBarBetter: "better" === LF,
                    LoadoutBarWorse: "worse" === LF
                  }),
                  style: {
                    width: 100 * EF[FF] + "%"
                  }
                })
              })]
            }, FF)
          }))
        }), (0, py.jsx)(LH, {
          entry: LF,
          buy: UF,
          canAfford: ZF,
          currency: pF
        })]
      })
    }

    function FH(FF) {
      let {
        entry: LF,
        buy: yF,
        canAfford: EF,
        currency: VF
      } = FF;
      const {
        meta: UF
      } = LF;
      return (0, py.jsxs)("div", {
        className: NE()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: UF.equipped,
          LoadoutCardLocked: !UF.unlocked
        }),
        children: [!UF.unlocked && (0, py.jsx)(Ly.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, py.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, py.jsx)(Ly.b, {
            name: UF.icon
          })
        }), (0, py.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, py.jsx)("b", {
            children: LF.key
          }), (0, py.jsx)("small", {
            children: UF.description
          })]
        }), (0, py.jsx)(LH, {
          entry: LF,
          buy: yF,
          canAfford: EF,
          currency: VF
        })]
      })
    }

    function LH(FF) {
      let {
        entry: LF,
        buy: yF,
        canAfford: EF,
        currency: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), {
        meta: ZF,
        item: pF
      } = LF, uF = () => {
        yF(LF.key, pF)
      };
      return (0, py.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [ZF.equipped && (0, py.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), UF("loadoutShop:equipped")]
        }), ZF.unlocked && !ZF.equipped && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)("span", {
            className: "LoadoutCardState",
            children: ZF.free ? UF("loadoutShop:free") : UF("loadoutShop:owned")
          }), (0, py.jsx)(Fy.d, {
            className: "LoadoutCardButton",
            disabled: !EF,
            onClick: uF,
            children: UF("loadoutShop:equip")
          })]
        }), !ZF.unlocked && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsxs)("span", {
            className: NE()("LoadoutPrice", {
              LoadoutPriceShort: !EF
            }),
            children: [VF && (0, py.jsx)(Tu, {
              currency: VF,
              className: "LoadoutPriceIcon"
            }), pF.cost]
          }), (0, py.jsx)(Fy.i, {
            className: "LoadoutCardButton",
            disabled: !EF,
            onClick: uF,
            children: UF("loadoutShop:unlock")
          })]
        })]
      })
    }

    function yH(FF) {
      let {
        shopInfo: LF,
        selectedCategoryKey: yF,
        selectCategory: VF,
        buy: UF,
        canAfford: ZF,
        currencyAmounts: pF
      } = FF;
      const {
        t: uF
      } = (0, HF.H)(), NF = hu(LF), {
        loadout: rF,
        items: AF
      } = LF[yF], CF = FF => ZF(FF, (0, Fp.e)(FF, null)), JF = {
        buy: (FF, LF) => {
          CF(LF) && UF(FF, LF)
        },
        affordable: CF,
        currencyAmounts: pF
      };
      return (0, py.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, py.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, py.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, py.jsx)("h2", {
              children: uF("loadoutShop:title")
            }), (0, py.jsx)("p", {
              children: uF("loadoutShop:subtitle")
            })]
          }), (0, py.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: NF.map((FF => {
              var UF, ZF;
              const {
                config: uF
              } = FF;
              return (0, py.jsxs)(EF.Fragment, {
                children: ["perk" === uF.slot && (0, py.jsx)(VH, {
                  points: uF.points,
                  reached: (null !== (UF = null === pF || void 0 === pF || null === (ZF = pF[uF.pointsCurrency]) || void 0 === ZF ? void 0 : ZF.amount) && void 0 !== UF ? UF : 0) >= uF.points
                }), (0, py.jsx)(UH, {
                  slot: FF,
                  items: LF[FF.categoryKey].items,
                  selected: FF.categoryKey === yF,
                  onClick: () => {
                    VF(FF.categoryKey)
                  }
                })]
              }, FF.categoryKey)
            }))
          }), (0, py.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === rF || void 0 === rF ? void 0 : rF.slot) && (0, py.jsx)(pH, {
              items: AF,
              ...JF
            }), "perk" === (null === rF || void 0 === rF ? void 0 : rF.slot) && (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)("p", {
                className: "LoadoutPickerNote",
                children: uF("loadoutShop:tierPicker", {
                  tier: rF.tier,
                  points: rF.points
                })
              }), (0, py.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: ou(AF, "perk").map((FF => (0, py.jsx)(FH, {
                  entry: FF,
                  buy: JF.buy,
                  canAfford: CF(FF.item),
                  currency: EH(pF, FF.item)
                }, FF.key)))
              })]
            })]
          })]
        })
      })
    }

    function EH(FF, LF) {
      return LF.currency ? null === FF || void 0 === FF ? void 0 : FF[LF.currency] : void 0
    }

    function VH(FF) {
      let {
        points: LF,
        reached: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: NE()("LoadoutStep", {
          LoadoutStepReached: yF
        }),
        title: EF("loadoutShop:pointsTooltip", {
          points: LF
        }),
        children: [(0, py.jsx)(Ly.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, py.jsxs)("span", {
          children: [yF && (0, py.jsx)(Ly.b, {
            name: "check"
          }), EF("loadoutShop:points", {
            points: LF
          })]
        })]
      })
    }

    function UH(FF) {
      let {
        slot: LF,
        items: yF,
        selected: EF,
        onClick: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), {
        config: ZF
      } = LF, pF = "gun" === ZF.slot ? ZH(ou(yF, "gun")) : ZH(ou(yF, "perk")), uF = "gun" === ZF.slot ? UF("loadoutShop:gun") : UF("loadoutShop:tier", {
        tier: ZF.tier
      });
      return (0, py.jsxs)("button", {
        type: "button",
        className: NE()("LoadoutSlot", {
          LoadoutSlotSelected: EF,
          LoadoutSlotEmpty: !pF
        }),
        "data-pad-tab": !0,
        "data-pad-selected": EF ? "true" : void 0,
        "aria-pressed": EF,
        onClick: VF,
        children: [(0, py.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === pF || void 0 === pF ? void 0 : pF.meta.kind) && (0, py.jsx)(Vp.d, {
            itemName: pF.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === pF || void 0 === pF ? void 0 : pF.meta.kind) && (0, py.jsx)(Ly.b, {
            name: pF.meta.icon
          }), !pF && (0, py.jsx)(Ly.b, {
            name: "plus"
          })]
        }), (0, py.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, py.jsx)("small", {
            children: uF
          }), (0, py.jsx)("b", {
            children: pF ? pF.key : UF("gun" === ZF.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function ZH(FF) {
      var LF;
      return null !== (LF = FF.find((FF => FF.meta.equipped))) && void 0 !== LF ? LF : null
    }

    function pH(FF) {
      let {
        items: LF,
        buy: yF,
        affordable: EF,
        currencyAmounts: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), ZF = ou(LF, "gun"), pF = ZH(ZF), uF = {};
      for (const {
          meta: HF
        }
        of ZF) {
        const FF = Ku.c.get(`${HF.gun}GunStats`),
          LF = Ou(HF.gun, FF);
        LF && (uF[HF.gun] = LF)
      }
      const NF = function(FF) {
          const LF = {},
            yF = {};
          for (const VF of lu) {
            LF[VF] = -1 / 0, yF[VF] = 1 / 0;
            for (const EF in FF) LF[VF] = Math.max(LF[VF], FF[EF][VF]), yF[VF] = Math.min(yF[VF], FF[EF][VF])
          }
          const EF = {};
          for (const VF in FF) {
            EF[VF] = {};
            for (const UF of lu) EF[VF][UF] = Math.max(.06, Yu(UF, FF[VF][UF], LF[UF], yF[UF]))
          }
          return EF
        }(uF),
        rF = pF ? uF[pF.meta.gun] : void 0,
        [AF, CF] = UF("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, py.jsxs)(py.Fragment, {
        children: [pF && (0, py.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [AF, (0, py.jsx)("b", {
            className: "LoadoutGold",
            children: pF.key
          }), CF]
        }), (0, py.jsx)("div", {
          className: "LoadoutGunGrid",
          children: ZF.map((FF => (0, py.jsx)(du, {
            entry: FF,
            stats: uF[FF.meta.gun],
            bars: NF[FF.meta.gun],
            compared: FF.meta.equipped ? void 0 : rF,
            buy: yF,
            canAfford: EF(FF.item),
            currency: EH(VF, FF.item)
          }, FF.key)))
        })]
      })
    }
    var uH = yF(2378);
    const HH = (0, EF.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var NH = yF(6114),
      rH = yF(39321);

    function AH(FF, LF, yF) {
      const EF = FF.filter((FF => FF !== LF));
      return EF.splice(yF, 0, LF), EF
    }

    function CH(FF, LF) {
      return FF.length === LF.length && FF.every(((FF, yF) => FF === LF[yF]))
    }
    var JH = yF(39327);

    function GH(FF) {
      let {
        count: LF,
        max: yF,
        canReset: VF,
        onReset: UF,
        onDone: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), [uF, NF] = (0, EF.useState)(!1);
      return (0, EF.useEffect)((() => {
        if (!uF) return;
        const FF = window.setTimeout((() => {
          NF(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(FF)
        }
      }), [uF]), (0, py.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, py.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: pF("bedwarsShop:editing")
        }), (0, py.jsxs)(AE.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: NE()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: LF >= yF
          }),
          title: pF("bedwarsShop:pinnedCount", {
            pinned: LF,
            max: yF
          }),
          children: [(0, py.jsx)(Ly.b, {
            name: "thumbs-up"
          }), LF, "/", yF]
        }), (0, py.jsxs)(AE.d, {
          level: 3,
          surface: "raised",
          interactive: VF,
          as: "button",
          type: "button",
          className: NE()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: uF
          }),
          disabled: !VF,
          "aria-label": pF("bedwarsShop:resetQuickBuy"),
          title: pF("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            uF ? (NF(!1), UF()) : NF(!0)
          },
          children: [(0, py.jsx)(Ly.b, {
            name: "rotate-left"
          }), uF && pF("bedwarsShop:resetConfirm")]
        }), (0, py.jsxs)(AE.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: ZF,
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), pF("bedwarsShop:done")]
        })]
      })
    }
    var eH = yF(39335),
      bH = yF(1958);

    function vH(FF) {
      let {
        item: LF,
        state: yF,
        currency: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)();
      if ((0, rH.x)(yF)) {
        var UF;
        const FF = null === (UF = LF.bedwars) || void 0 === UF ? void 0 : UF.tiers,
          EF = void 0 !== FF && FF.owned >= FF.total;
        return (0, py.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, py.jsx)(Ly.b, {
            name: "done" === yF ? "check" : "xmark"
          }), EF && VF("bedwarsShop:max"), !EF && LF.buyButtonText && (0, py.jsx)(rp.b, {
            text: LF.buyButtonText
          })]
        })
      }
      return (0, py.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [EF && (0, py.jsx)(Tu, {
          currency: EF,
          className: "BedwarsTilePriceIcon"
        }), (0, py.jsx)("b", {
          children: (0, Fp.e)(LF, null)
        }), "short" === yF && (0, py.jsx)(Ly.b, {
          name: "lock"
        })]
      })
    }

    function QH(FF) {
      let {
        paid: LF,
        price: yF
      } = FF;
      return (0, py.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, py.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * LF / yF + "%"
          }
        }), (0, py.jsxs)("b", {
          children: [LF, "/", yF]
        })]
      })
    }

    function MH(FF) {
      var LF;
      let {
        item: yF
      } = FF;
      return (0, py.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, py.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [yF.image && (0, py.jsx)(Zp, {
            item: yF
          }), (null !== (LF = yF.amount) && void 0 !== LF ? LF : 0) > 1 && (0, py.jsx)("b", {
            className: "BedwarsTileAmount",
            children: yF.amount
          })]
        })
      })
    }

    function wH(FF) {
      var LF, yF, VF, UF, ZF, pF;
      let {
        itemKey: uF,
        keyCode: NF,
        touch: rF,
        item: AF,
        state: CF,
        currency: JF,
        waiting: GF,
        actions: eF
      } = FF;
      const {
        t: bF
      } = (0, HF.H)(), vF = (0, EF.useRef)(null), QF = (0, EF.useRef)({
        itemKey: uF,
        state: CF,
        actions: eF
      });
      QF.current = {
        itemKey: uF,
        state: CF,
        actions: eF
      };
      const MF = (0, EF.useRef)(null),
        wF = (0, EF.useRef)(0),
        aF = (0, EF.useRef)(0),
        RF = (0, EF.useRef)(null),
        qF = (0, EF.useRef)(!1),
        gF = !0 === (null === (LF = AF.bedwars) || void 0 === LF ? void 0 : LF.stackable),
        fF = null === (yF = AF.bedwars) || void 0 === yF ? void 0 : yF.board,
        tF = () => {
          var FF, LF;
          window.clearTimeout(wF.current), window.clearInterval(aF.current), null === (FF = RF.current) || void 0 === FF || FF.abort(), RF.current = null, MF.current = null, null === (LF = vF.current) || void 0 === LF || LF.classList.remove("BedwarsTileHolding")
        };
      (0, EF.useEffect)((() => tF), []);
      const XF = (0, rH.x)(CF);
      return (0, py.jsxs)(AE.d, {
        as: "button",
        level: 3,
        interactive: !XF,
        ref: vF,
        type: "button",
        className: NE()("BedwarsTile", `BedwarsTile-${CF}`),
        "data-key-code": null !== NF && void 0 !== NF ? NF : void 0,
        "aria-disabled": XF || void 0,
        "data-pad-repeat": null !== (VF = (0, Gp.d)(AF)) && void 0 !== VF ? VF : void 0,
        "data-pad-repeat-wait": GF || void 0,
        onPointerDown: FF => {
          if (FF.button > 0 || (0, Jp.t)(FF.nativeEvent)) return;
          tF(), qF.current = !1, MF.current = {
            x: FF.clientX,
            y: FF.clientY
          };
          const LF = "mouse" !== FF.pointerType;
          wF.current = window.setTimeout((() => {
            (FF => {
              const LF = vF.current;
              if (!MF.current || !LF) return;
              const yF = gF && "buy" === QF.current.state;
              if ((yF || FF) && (qF.current = !0, FF && QF.current.actions.showTip(QF.current.itemKey, LF), yF && QF.current.actions.attempt(QF.current.itemKey, LF, !1))) {
                LF.classList.add("BedwarsTileHolding");
                const FF = new AbortController;
                window.addEventListener("pointerdown", tF, {
                  capture: !0,
                  signal: FF.signal
                }), window.addEventListener("blur", tF, {
                  signal: FF.signal
                }), document.addEventListener("visibilitychange", tF, {
                  signal: FF.signal
                }), RF.current = FF;
                let yF = 0;
                aF.current = window.setInterval((() => {
                  (++yF > 16 || !QF.current.actions.attempt(QF.current.itemKey, LF, !0)) && tF()
                }), 250)
              }
            })(LF)
          }), 380)
        },
        onPointerMove: FF => {
          const LF = MF.current;
          !LF || qF.current || (0, bH.b)(LF, FF) || window.clearTimeout(wF.current)
        },
        onPointerUp: tF,
        onPointerCancel: tF,
        onPointerLeave: FF => {
          tF(), "mouse" === FF.pointerType && eF.showTip(null, null)
        },
        onPointerEnter: FF => {
          "mouse" === FF.pointerType && vF.current && eF.showTip(uF, vF.current)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        onClick: FF => {
          const LF = qF.current && FF.detail > 0;
          FF.detail > 0 && (qF.current = !1), LF || vF.current && eF.attempt(uF, vF.current, !1)
        },
        children: [(NF || rF || AF.badge) && (0, py.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [NF && (0, py.jsx)(oU.c, {
            keyCode: NF,
            padHidesKey: !0
          }), rF && (0, py.jsx)(AE.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: FF => {
              FF.stopPropagation()
            },
            onClick: FF => {
              FF.stopPropagation(), eF.showTip(uF, vF.current)
            },
            children: (0, py.jsx)(Ly.b, {
              name: "circle-info"
            })
          }), AF.badge && (0, py.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, py.jsx)(rp.b, {
              text: AF.badge.text
            })
          })]
        }), (null === (UF = AF.bedwars) || void 0 === UF ? void 0 : UF.tiers) && (0, py.jsx)(eH.d, {
          owned: AF.bedwars.tiers.owned,
          total: AF.bedwars.tiers.total
        }), (0, py.jsx)(MH, {
          item: AF
        }), (0, py.jsxs)("span", {
          className: "BedwarsTileName",
          children: [fF && bF(`bedwarsShop:${fF}`), !fF && (0, py.jsx)(rp.b, {
            text: null !== (ZF = AF.customTitle) && void 0 !== ZF ? ZF : uF
          })]
        }), fF && (0, py.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, py.jsx)(rp.b, {
            text: AF.description
          })
        }), (null === (pF = AF.bedwars) || void 0 === pF ? void 0 : pF.chipIn) && (0, py.jsx)(QH, {
          paid: AF.bedwars.chipIn.paid,
          price: AF.bedwars.chipIn.price
        }), (0, py.jsx)(vH, {
          item: AF,
          state: CF,
          currency: JF
        })]
      })
    }

    function aH(FF) {
      FF.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function RH(FF) {
      var LF, yF;
      let {
        itemKey: EF,
        item: VF,
        className: UF,
        corner: ZF,
        extra: pF,
        bar: uF,
        ...HF
      } = FF;
      return (0, py.jsxs)(AE.d, {
        as: "button",
        level: 3,
        type: "button",
        className: NE()("BedwarsTile", "BedwarsEditTile", UF),
        onContextMenu: FF => {
          FF.preventDefault()
        },
        ...HF,
        children: [(0, py.jsx)("span", {
          className: "BedwarsTileCorner",
          children: ZF
        }), pF, (null === (LF = VF.bedwars) || void 0 === LF ? void 0 : LF.tiers) && (0, py.jsx)(eH.d, {
          owned: VF.bedwars.tiers.owned,
          total: VF.bedwars.tiers.total
        }), (0, py.jsx)(MH, {
          item: VF
        }), (0, py.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, py.jsx)(rp.b, {
            text: null !== (yF = VF.customTitle) && void 0 !== yF ? yF : EF
          })
        }), uF]
      })
    }

    function qH(FF) {
      let {
        shopInfo: LF,
        categoryKey: yF,
        editable: VF,
        draft: UF,
        setDraft: ZF,
        touch: pF,
        tileStateOf: uF,
        currencyOf: NF,
        keyCodes: rF
      } = FF;
      const {
        t: AF
      } = (0, HF.H)(), CF = VF.maxPins, [JF, GF] = (0, EF.useState)(null), eF = null !== JF && UF.includes(JF) ? JF : null, bF = function(FF) {
        const [LF, yF] = (0, EF.useState)(null), VF = (0, EF.useRef)(null), UF = (0, EF.useRef)(null), ZF = (0, EF.useRef)(!1), pF = (0, EF.useRef)(FF);
        return pF.current = FF, (0, EF.useEffect)((() => () => {
          var FF;
          null === (FF = UF.current) || void 0 === FF || FF.abort()
        }), []), {
          dragging: LF,
          ghostRef: VF,
          onPointerDown: (FF, LF) => {
            var EF;
            if (ZF.current = !1, LF.button > 0 || (0, Jp.t)(LF.nativeEvent)) return;
            null === (EF = UF.current) || void 0 === EF || EF.abort();
            const uF = new AbortController;
            UF.current = uF;
            const HF = {
                x: LF.clientX,
                y: LF.clientY
              },
              NF = LF.pointerId;
            let rF = !1;
            window.addEventListener("pointermove", (LF => {
              if (LF.pointerId !== NF || !rF && (0, bH.b)(HF, LF)) return;
              rF || (rF = !0, yF({
                pin: FF,
                x: LF.clientX,
                y: LF.clientY
              }));
              const EF = VF.current;
              EF && (EF.style.left = `${LF.clientX}px`, EF.style.top = `${LF.clientY}px`), pF.current(FF, LF.clientX, LF.clientY)
            }), {
              signal: uF.signal
            });
            const AF = FF => {
              FF.pointerId === NF && (uF.abort(), rF && (ZF.current = !0, yF(null)))
            };
            window.addEventListener("pointerup", AF, {
              signal: uF.signal
            }), window.addEventListener("pointercancel", AF, {
              signal: uF.signal
            })
          },
          endsDrag: () => {
            const FF = ZF.current;
            return ZF.current = !1, FF
          }
        }
      }(((FF, LF, yF) => {
        var EF;
        const VF = null === (EF = document.elementFromPoint(LF, yF)) || void 0 === EF ? void 0 : EF.closest("[data-qb-slot]"),
          pF = VF ? Math.min(Number(VF.dataset.qbSlot), UF.length - 1) : -1; - 1 !== pF && UF[pF] !== FF && ZF(AH(UF, FF, pF))
      })), vF = LF[yF].items;
      if (yF !== VF.categoryKey) return (0, py.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, rH.E)(vF).map((FF => {
          var LF;
          const yF = vF[FF],
            EF = null === (LF = yF.bedwars) || void 0 === LF ? void 0 : LF.pin,
            VF = void 0 !== EF && UF.includes(EF);
          return (0, py.jsx)(RH, {
            itemKey: FF,
            item: yF,
            className: NE()({
              BedwarsEditTilePinned: VF,
              BedwarsEditTileOff: void 0 === EF || !VF && UF.length >= CF
            }),
            "aria-disabled": void 0 === EF || void 0,
            "aria-pressed": VF,
            corner: null,
            bar: (0, py.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, py.jsx)(Ly.b, {
                name: VF ? "check" : "plus"
              }), AF(VF ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: FF => {
              const LF = void 0 === EF ? null : function(FF, LF, yF) {
                return FF.includes(LF) ? FF.filter((FF => FF !== LF)) : FF.length < yF ? [...FF, LF] : null
              }(UF, EF, CF);
              LF ? ZF(LF) : aH(FF.currentTarget)
            }
          }, FF)
        }))
      });
      const QF = function(FF) {
          const LF = new Map;
          for (const {
              categoryKey: EF,
              tab: VF
            }
            of(0, rH.h)(FF)) {
            if (null === VF || "quickBuy" === VF) continue;
            const UF = FF[EF].items;
            for (const FF in UF) {
              var yF;
              const VF = null === (yF = UF[FF].bedwars) || void 0 === yF ? void 0 : yF.pin;
              void 0 === VF || LF.has(VF) || LF.set(VF, {
                categoryKey: EF,
                itemKey: FF
              })
            }
          }
          return LF
        }(LF),
        MF = UF.flatMap((FF => {
          const yF = QF.get(FF);
          return yF ? [{
            pin: FF,
            ...yF,
            item: LF[yF.categoryKey].items[yF.itemKey]
          }] : []
        })),
        wF = function(FF) {
          return (0, rH.E)(FF).filter((LF => {
            var yF;
            return void 0 === (null === (yF = FF[LF].bedwars) || void 0 === yF ? void 0 : yF.pin)
          }))
        }(vF),
        aF = Math.max(0, CF - MF.length),
        RF = bF.dragging && QF.get(bF.dragging.pin),
        qF = FF => {
          null !== eF && ZF(AH(UF, eF, Math.min(FF, UF.length - 1))), GF(null)
        };
      return (0, py.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [MF.map(((FF, LF) => {
          var yF, EF;
          let {
            pin: VF,
            itemKey: HF,
            item: CF
          } = FF;
          const JF = pF ? null : null !== (yF = rF[LF]) && void 0 !== yF ? yF : null;
          return (0, py.jsx)(RH, {
            itemKey: HF,
            item: CF,
            className: NE()("BedwarsEditTileMovable", `BedwarsTile-${uF(CF)}`, {
              BedwarsEditTileSelected: eF === VF,
              BedwarsEditTileDragging: (null === (EF = bF.dragging) || void 0 === EF ? void 0 : EF.pin) === VF
            }),
            "data-qb-slot": LF,
            "data-pad-key": `quickBuy-${VF}`,
            "aria-pressed": eF === VF,
            corner: (0, py.jsxs)(py.Fragment, {
              children: [JF && (0, py.jsx)(oU.c, {
                keyCode: JF,
                padHidesKey: !0
              }), pF && (0, py.jsx)(Ly.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, py.jsx)(AE.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": AF("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: FF => {
                FF.stopPropagation()
              },
              onClick: FF => {
                FF.stopPropagation(), GF(null), ZF(UF.filter((FF => FF !== VF)))
              },
              children: (0, py.jsx)(Ly.b, {
                name: "xmark"
              })
            }),
            bar: (0, py.jsx)(vH, {
              item: CF,
              state: uF(CF),
              currency: NF(CF)
            }),
            onPointerDown: FF => {
              bF.onPointerDown(VF, FF)
            },
            onClick: () => {
              bF.endsDrag() || (null === eF || eF === VF ? GF(eF === VF ? null : VF) : qF(LF))
            }
          }, VF)
        })), wF.map(((FF, LF) => {
          var yF;
          const EF = vF[FF],
            VF = pF ? null : null !== (yF = rF[MF.length + LF]) && void 0 !== yF ? yF : null;
          return (0, py.jsx)(RH, {
            itemKey: FF,
            item: EF,
            className: NE()("BedwarsEditTileLocked", `BedwarsTile-${uF(EF)}`),
            "data-qb-slot": MF.length + LF,
            title: AF("bedwarsShop:luckyLocked"),
            corner: (0, py.jsxs)(py.Fragment, {
              children: [VF && (0, py.jsx)(oU.c, {
                keyCode: VF,
                padHidesKey: !0
              }), EF.badge && (0, py.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, py.jsx)(rp.b, {
                  text: EF.badge.text
                })
              })]
            }),
            extra: (0, py.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, py.jsx)(Ly.b, {
                name: "lock"
              })
            }),
            bar: (0, py.jsx)(vH, {
              item: EF,
              state: uF(EF),
              currency: NF(EF)
            }),
            onClick: FF => {
              null === eF ? aH(FF.currentTarget) : qF(UF.length - 1)
            }
          }, FF)
        })), Array.from({
          length: aF
        }, ((FF, LF) => (0, py.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": MF.length + wF.length + LF,
          children: (0, py.jsx)(Ly.b, {
            name: "plus"
          })
        }, LF))), bF.dragging && RF && (0, py.jsx)("span", {
          ref: bF.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: bF.dragging.x,
            top: bF.dragging.y
          },
          children: (0, py.jsx)(Zp, {
            item: LF[RF.categoryKey].items[RF.itemKey]
          })
        })]
      })
    }
    var gH = yF(2674);
    const fH = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      tH = new Map([
        [gH.i, "shield-halved"],
        [gH.j, "gavel"],
        [gH.l, "hammer"]
      ]);

    function XH(FF) {
      let {
        tabs: LF,
        labels: yF,
        named: EF,
        selectedCategoryKey: VF,
        selectCategory: UF,
        traderDot: ZF,
        disabled: pF,
        editKey: uF,
        manageLobby: NF
      } = FF;
      const {
        t: rF
      } = (0, HF.H)();
      return (0, py.jsxs)("nav", {
        className: NE()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: EF
        }),
        "data-pad-tabs": "2",
        children: [LF.map(((FF, LF) => {
          var uF;
          const {
            categoryKey: HF,
            tab: NF
          } = FF, rF = HF === VF, AF = yF[LF], CF = pF(FF);
          return (0, py.jsxs)(AE.d, {
            level: 3,
            surface: "raised",
            interactive: !CF,
            as: "button",
            type: "button",
            className: NE()("BedwarsShopTab", {
              BedwarsShopTabSelected: rF
            }),
            "aria-label": EF ? void 0 : AF,
            title: EF ? void 0 : AF,
            "aria-pressed": rF,
            disabled: CF,
            "data-pad-tab": !0,
            "data-pad-selected": rF ? "true" : void 0,
            "data-pad-default-focus": rF && (0, Gp.e)(HF) || void 0,
            onClick: () => {
              UF(HF)
            },
            children: [(0, py.jsx)(Ly.b, {
              name: null === NF ? null !== (uF = tH.get(HF)) && void 0 !== uF ? uF : "list" : fH[NF]
            }), EF && (0, py.jsx)("span", {
              className: "BedwarsShopTabName",
              children: AF
            }), (0, rH.z)(NF) && !rF && ZF && (0, py.jsx)(Hp.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, HF)
        })), uF && (0, py.jsx)(AE.d, {
          level: 3,
          surface: "raised",
          interactive: !uF.disabled,
          as: "button",
          type: "button",
          className: NE()("BedwarsShopTab", {
            BedwarsShopTabSelected: uF.editing
          }),
          "aria-label": rF(uF.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: rF(uF.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": uF.editing,
          disabled: uF.disabled,
          onClick: uF.toggle,
          children: (0, py.jsx)(Ly.b, {
            name: uF.editing ? "check" : "pen"
          })
        }), NF && (0, py.jsx)(AE.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": rF("lobbyManageEntry:manageLobby"),
          title: rF("lobbyManageEntry:manageLobby"),
          onClick: NF,
          "data-pad-destructive": !0,
          children: (0, py.jsx)(Ly.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function kH(FF) {
      var LF;
      const yF = function(FF) {
          var LF;
          const yF = (0, rH.h)(FF).find((FF => {
              let {
                tab: LF
              } = FF;
              return "quickBuy" === LF
            })),
            EF = yF && (null === (LF = FF[yF.categoryKey].bedwars) || void 0 === LF ? void 0 : LF.quickBuy);
          return yF && EF ? {
            categoryKey: yF.categoryKey,
            ...EF
          } : null
        }(FF),
        [VF, UF] = (0, EF.useState)(null),
        ZF = (0, EF.useRef)(VF);
      ZF.current = VF;
      const pF = null === yF || void 0 === yF ? void 0 : yF.pins,
        uF = (0, EF.useRef)(pF);
      uF.current = pF;
      const [HF, rF] = (0, EF.useState)(null), AF = () => {
        var FF;
        const LF = ZF.current;
        if (!LF) return null;
        const yF = null !== (FF = uF.current) && void 0 !== FF ? FF : LF.from;
        return CH(LF.pins, LF.from) || CH(LF.pins, yF) ? null : (NF.gameBridge.send("saveBedwarsQuickBuy", {
          pins: LF.pins
        }), yF)
      }, CF = () => {
        const FF = AF();
        FF && rF(FF), UF(null)
      }, JF = null !== yF;
      (0, EF.useEffect)((() => {
        !JF && ZF.current && CF()
      }), [JF]), (0, EF.useEffect)((() => () => {
        AF()
      }), []);
      const GF = null !== HF && void 0 !== pF && CH(pF, HF);
      return HF && !GF && rF(null), {
        editable: yF,
        saving: GF,
        draft: null !== (LF = null === VF || void 0 === VF ? void 0 : VF.pins) && void 0 !== LF ? LF : null,
        setDraft: FF => {
          UF((LF => LF && {
            from: LF.from,
            pins: FF
          }))
        },
        start: () => {
          yF && UF({
            from: yF.pins,
            pins: [...yF.pins]
          })
        },
        finish: CF
      }
    }

    function PH(FF) {
      let {
        scrollerRef: LF
      } = FF;
      const yF = (0, EF.useRef)(null),
        VF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        const FF = LF.current,
          EF = yF.current,
          UF = VF.current;
        if (!FF || !EF || !UF) return;
        const ZF = () => {
          const LF = FF.clientHeight / Math.max(1, FF.scrollHeight);
          EF.classList.toggle("BedwarsShopScrollbarIdle", FF.scrollHeight - FF.clientHeight <= 1);
          const yF = Math.max(28, Math.round(EF.clientHeight * Math.min(1, LF))),
            VF = Math.max(1, FF.scrollHeight - FF.clientHeight);
          UF.style.height = `${yF}px`, UF.style.transform = `translateY(${Math.round((EF.clientHeight-yF)*FF.scrollTop/VF)}px)`
        };
        ZF(), FF.addEventListener("scroll", ZF, {
          passive: !0
        });
        const pF = new ResizeObserver(ZF);
        return pF.observe(FF), FF.firstElementChild && pF.observe(FF.firstElementChild), () => {
          FF.removeEventListener("scroll", ZF), pF.disconnect()
        }
      }), [LF]);
      return (0, py.jsx)("div", {
        ref: yF,
        className: "BedwarsShopScrollbar",
        onPointerDown: FF => {
          const yF = LF.current,
            EF = VF.current;
          if (!yF || !EF || FF.target !== FF.currentTarget) return;
          const UF = FF.clientY < EF.getBoundingClientRect().top;
          yF.scrollBy({
            top: (UF ? -1 : 1) * yF.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, py.jsx)(AE.d, {
          level: 2,
          surface: "control",
          ref: VF,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: FF => {
            const EF = LF.current,
              UF = yF.current,
              ZF = VF.current;
            if (!EF || !UF || !ZF) return;
            FF.preventDefault(), FF.stopPropagation(), ZF.setPointerCapture(FF.pointerId);
            const pF = FF.clientY,
              uF = EF.scrollTop,
              HF = (EF.scrollHeight - EF.clientHeight) / Math.max(1, UF.clientHeight - ZF.offsetHeight),
              NF = FF => {
                EF.scrollTop = uF + (FF.clientY - pF) * HF
              },
              rF = () => {
                ZF.removeEventListener("pointermove", NF), ZF.removeEventListener("pointerup", rF), ZF.removeEventListener("pointercancel", rF)
              };
            ZF.addEventListener("pointermove", NF), ZF.addEventListener("pointerup", rF), ZF.addEventListener("pointercancel", rF)
          }
        })
      })
    }
    var nH = yF(9862),
      IH = yF(4658),
      DH = yF(39343);

    function WH(FF) {
      let {
        currencyAmounts: LF,
        fx: yF,
        onFxEnd: EF
      } = FF;
      return (0, py.jsx)("div", {
        className: "BedwarsShopWallet",
        children: LF && KH(Object.keys(LF)).map((FF => {
          const VF = LF[FF];
          return VF.hidden ? null : (0, py.jsx)(cH, {
            currency: FF,
            info: VF,
            fx: yF.filter((LF => LF.currency === FF)),
            onFxEnd: EF
          }, FF)
        }))
      })
    }

    function KH(FF) {
      const LF = FF => {
        const LF = DH.d.indexOf(FF);
        return -1 === LF ? DH.d.length : LF
      };
      return [...FF].sort(((FF, yF) => LF(FF) - LF(yF)))
    }

    function cH(FF) {
      var LF;
      let {
        currency: yF,
        info: VF,
        fx: UF,
        onFxEnd: ZF
      } = FF;
      const pF = (0, EF.useRef)(null),
        uF = (0, EF.useRef)(null);
      (0, IH.f)(yF, uF);
      const HF = (0, IH.h)(yF, VF.amount),
        NF = null === (LF = UF.findLast((FF => null === FF.amount))) || void 0 === LF ? void 0 : LF.id;
      return (0, EF.useEffect)((() => {
        var FF;
        void 0 !== NF && (null === (FF = pF.current) || void 0 === FF || FF.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [NF]), (0, py.jsxs)(AE.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: pF,
        className: NE()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === HF
        }),
        title: yF,
        children: [(0, py.jsx)(Tu, {
          currency: VF,
          className: "BedwarsShopChipIcon",
          iconRef: uF
        }), (0, py.jsx)("b", {
          children: (0, nH.b)(HF, 4)
        }), UF.map((FF => (0, py.jsx)("i", {
          className: null === FF.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            ZF(FF.id)
          },
          children: null !== FF.amount && `-${FF.amount}`
        }, FF.id)))]
      })
    }
    const mH = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const hH = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let zH = !1;

    function BH() {
      return !zH
    }
    const oH = ["upgrades", "luckyUpgrades"],
      sH = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function SH(FF) {
      var LF, yF, VF;
      const {
        shopInfo: UF,
        selectedCategoryKey: ZF,
        selectCategory: pF,
        canAfford: uF,
        currencyAmounts: NF,
        awaitingPurchase: rF,
        message: AF,
        renderCategoryRows: JF,
        manageLobby: GF
      } = FF, {
        t: eF
      } = (0, HF.H)(), {
        isTouchScreen: bF
      } = (0, CF.k)(["isTouchScreen"]), vF = !0 === (null === (LF = (0, JH.d)()) || void 0 === LF ? void 0 : LF.goldDot), QF = (0, EF.useContext)(HH), MF = (0, BV.l)(rH.g), wF = (0, rH.e)(UF, MF), aF = (0, rH.B)(UF, wF), RF = (0, rH.N)(UF, wF, MF), qF = (0, EF.useRef)(null), gF = (0, EF.useRef)(null), fF = (0, EF.useRef)(null), tF = (0, EF.useRef)(0), [XF, kF] = (0, EF.useState)(null), [PF, nF] = (0, EF.useState)([]), [IF, DF] = (0, EF.useState)([]), WF = kH(UF), KF = WF.draft, cF = (0, rH.h)(UF), mF = (0, EF.useRef)(null), hF = cF.map((FF => {
        var LF;
        let {
          categoryKey: yF,
          tab: EF
        } = FF;
        return eF(null === EF ? null !== (LF = UF[yF].customTitle) && void 0 !== LF ? LF : yF : `bedwarsShop:${EF}`)
      })), zF = [...hF, GF && "manageLobby", WF.editable && "editQuickBuy", KF && "editing"].join(), BF = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)(""), [UF, ZF] = (0, EF.useState)("measureIcons"), pF = (0, EF.useRef)(0), [uF, HF] = (0, EF.useState)(""), NF = `${yF}|${LF}`, rF = (0, EF.useRef)(null);
        return (0, EF.useLayoutEffect)((() => {
          const LF = FF.current;
          if (!LF) return;
          const yF = new ResizeObserver((() => {
            var FF, yF;
            const EF = LF.querySelector(mH);
            VF(`${LF.offsetWidth}:${null!==(FF=null===EF||void 0===EF?void 0:EF.offsetWidth)&&void 0!==FF?FF:0}x${null!==(yF=null===EF||void 0===EF?void 0:EF.offsetHeight)&&void 0!==yF?yF:0}`)
          }));
          return yF.observe(LF), rF.current = yF, () => {
            yF.disconnect(), rF.current = null
          }
        }), [FF]), (0, EF.useLayoutEffect)((() => {
          var LF;
          const yF = rF.current,
            EF = null === (LF = FF.current) || void 0 === LF ? void 0 : LF.querySelector(mH);
          if (yF && EF) return yF.observe(EF), () => {
            yF.unobserve(EF)
          }
        }), [FF, LF]), (0, EF.useLayoutEffect)((() => {
          ZF("measureIcons")
        }), [yF, LF]), (0, EF.useLayoutEffect)((() => {
          const LF = FF.current;
          if (LF && 0 !== LF.offsetWidth)
            if ("measureIcons" === UF) pF.current = LF.offsetHeight, ZF("measureNames");
            else if ("measureNames" === UF) {
            HF(NF);
            const FF = LF.querySelector(".BedwarsShopTabs"),
              yF = LF.getBoundingClientRect().right - parseFloat(getComputedStyle(LF).paddingRight),
              EF = LF.scrollWidth > LF.clientWidth + 1 || null !== FF && FF.getBoundingClientRect().right > yF + 1;
            ZF(LF.offsetHeight > pF.current || EF ? "icons" : "names")
          }
        }), [UF, yF, FF, NF]), {
          named: "names" === UF || "measureNames" === UF,
          settled: ("names" === UF || "icons" === UF) && uF === NF
        }
      }(mF, zF), oF = function(FF, LF, yF, VF, UF) {
        const [ZF, pF] = (0, EF.useState)(""), [uF, HF] = (0, EF.useState)(!1);
        return (0, EF.useLayoutEffect)((() => {
          const LF = FF.current;
          if (!LF) return;
          const yF = new ResizeObserver((() => {
            pF(`${LF.offsetWidth}x${LF.offsetHeight}`)
          }));
          return yF.observe(LF), () => {
            yF.disconnect()
          }
        }), [FF]), (0, EF.useLayoutEffect)((() => {
          HF(!1)
        }), [ZF, VF]), (0, EF.useLayoutEffect)((() => {
          const FF = LF.current,
            EF = yF.current;
          !uF && UF && FF && EF && FF.offsetHeight > 0 && EF.offsetHeight > FF.offsetHeight + 1 && HF(!0)
        }), [LF, yF, uF, UF, ZF, VF]), uF
      }(qF, gF, fF, `${RF}|${zF}`, BF.settled), sF = null === (yF = cF.find((FF => FF.categoryKey === ZF))) || void 0 === yF ? void 0 : yF.tab, SF = (0, rH.v)(null !== sF && void 0 !== sF ? sF : null), lF = UF[ZF].items, OF = (0, rH.l)(lF), jF = (0, rH.E)(lF), YF = (0, rH.J)(UF, ZF, MF), xF = FF => uF(FF, (0, Fp.e)(FF, null)), TF = FF => FF.currency ? null === NF || void 0 === NF ? void 0 : NF[FF.currency] : void 0, iF = (0, EF.useRef)({
        props: FF,
        items: lF,
        selectedTab: sF
      });
      iF.current = {
        props: FF,
        items: lF,
        selectedTab: sF
      }, (0, EF.useEffect)((() => {
        var FF;
        null === (FF = gF.current) || void 0 === FF || FF.scrollTo({
          top: 0
        }), kF(null)
      }), [ZF]), (0, NH.c)((FF => !bF && sH.includes(FF.code) && !FF.ctrlKey && !FF.altKey && !FF.metaKey && !(0, uH.isTypingInInput)()), (FF => {
        var LF, yF;
        (FF.stopPropagation(), FF.repeat) || (null === (LF = gF.current) || void 0 === LF || null === (yF = LF.querySelector(`.BedwarsTile[data-key-code="${FF.code}"]`)) || void 0 === yF || yF.click())
      }));
      const dF = FF => {
          nF((LF => [...LF, FF]))
        },
        FL = {
          attempt: (FF, LF, yF) => {
            const {
              props: EF,
              items: VF,
              selectedTab: UF
            } = iF.current, ZF = VF[FF];
            if (!ZF) return !1;
            if (yF && EF.awaitingPurchase) return !0;
            const pF = (0, Fp.e)(ZF, null),
              uF = (0, rH.G)(ZF, EF.canAfford(ZF, pF));
            if ("buy" !== uF) return LF.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === uF && ZF.currency && dF({
              id: tF.current++,
              currency: ZF.currency,
              amount: null
            }), !1;
            EF.buy(FF, ZF), LF.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), ZF.currency && pF > 0 && dF({
              id: tF.current++,
              currency: ZF.currency,
              amount: pF
            });
            const HF = LF.querySelector(".BedwarsTileArtBox");
            if (HF && UF && !oH.includes(UF)) {
              const FF = HF.getBoundingClientRect(),
                LF = {
                  id: tF.current++,
                  item: ZF,
                  left: FF.left,
                  top: FF.top,
                  size: FF.width,
                  drop: window.innerHeight - FF.top
                };
              DF((FF => [...FF, LF]))
            }
            return !0
          },
          showTip: (FF, LF) => {
            if (null === FF || null === LF) return void kF(null);
            const yF = LF.getBoundingClientRect();
            kF({
              itemKey: FF,
              left: yF.left + yF.width / 2,
              top: yF.top,
              bottom: yF.bottom
            })
          }
        },
        LL = (FF, LF, yF) => {
          var EF;
          const VF = lF[LF];
          return (0, py.jsx)(wH, {
            itemKey: LF,
            keyCode: null !== (EF = sH[yF]) && void 0 !== EF ? EF : null,
            touch: bF,
            item: VF,
            state: (0, rH.G)(VF, xF(VF)),
            currency: TF(VF),
            waiting: rF,
            actions: FL
          }, FF)
        },
        yL = WF.editable,
        EL = yL && {
          editing: null !== KF,
          disabled: WF.saving,
          toggle: () => {
            null === KF ? WF.start() : WF.finish(), pF(yL.categoryKey)
          }
        },
        VL = XF ? lF[XF.itemKey] : void 0;
      ! function(FF, LF) {
        const yF = (0, EF.useRef)(FF);
        yF.current = FF, (0, EF.useEffect)((() => {
          const FF = () => {
            zH = yF.current, LF(null)
          };
          return window.addEventListener("pointerdown", FF, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", FF, {
              capture: !0
            }), zH = !1
          }
        }), [LF])
      }(void 0 !== VL, kF);
      const UL = {
        "--bwRows": aF,
        "--bwCols": wF.columns,
        "--bwTileMinW": `${wF.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, py.jsxs)("div", {
        ref: qF,
        className: NE()("BedwarsShopHost", {
          BedwarsShopTouch: bF,
          BedwarsShopScrolls: oF,
          BedwarsShopFullTiles: wF.fullTiles
        }),
        style: UL,
        children: [(0, py.jsxs)(AE.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: NE()("BedwarsShop", {
            BedwarsShopEditing: KF
          }),
          children: [(0, py.jsxs)("header", {
            ref: mF,
            className: "BedwarsShopHead",
            children: [(0, py.jsx)(XH, {
              tabs: cF,
              labels: hF,
              named: BF.named,
              selectedCategoryKey: ZF,
              selectCategory: pF,
              traderDot: vF,
              disabled: FF => {
                let {
                  categoryKey: LF,
                  tab: yF
                } = FF;
                return null !== KF && ! function(FF, LF) {
                  return "quickBuy" === FF || Object.values(LF).some((FF => {
                    var LF;
                    return void 0 !== (null === (LF = FF.bedwars) || void 0 === LF ? void 0 : LF.pin)
                  }))
                }(yF, UF[LF].items)
              },
              editKey: EL,
              manageLobby: GF
            }), KF && yL && EL && (0, py.jsx)(GH, {
              count: KF.length,
              max: yL.maxPins,
              canReset: !CH(KF, yL.defaults),
              onReset: () => {
                WF.setDraft([...yL.defaults])
              },
              onDone: EL.toggle
            }), !KF && (0, py.jsx)(WH, {
              currencyAmounts: NF,
              fx: PF,
              onFxEnd: FF => {
                nF((LF => LF.filter((LF => LF.id !== FF))))
              }
            }), (0, py.jsx)("div", {
              ref: QF,
              className: "BedwarsShopClose"
            })]
          }), (0, py.jsxs)(AE.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": RF
            },
            children: [(0, py.jsx)("div", {
              ref: fF,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, py.jsx)("div", {
              ref: gF,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                kF(null)
              },
              children: (0, py.jsxs)("div", {
                className: NE()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, rH.r)(lF)
                }),
                children: [SF && (0, py.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: JF()
                }), OF.length > 0 && (0, py.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": OF.length
                  },
                  children: OF.map(((FF, LF) => {
                    let {
                      stat: yF,
                      itemKey: EF
                    } = FF;
                    return LL(yF, EF, LF)
                  }))
                }), KF && yL && !SF && (0, py.jsx)(qH, {
                  shopInfo: UF,
                  categoryKey: ZF,
                  editable: yL,
                  draft: KF,
                  setDraft: WF.setDraft,
                  touch: bF,
                  tileStateOf: FF => (0, rH.G)(FF, xF(FF)),
                  currencyOf: TF,
                  keyCodes: sH
                }, ZF), !KF && !SF && (0, py.jsx)("div", {
                  className: NE()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== YF
                  }),
                  style: null === YF ? void 0 : {
                    "--bwGridRows": YF
                  },
                  children: jF.map(((FF, LF) => LL(FF, FF, OF.length + LF)))
                })]
              })
            }), (0, py.jsx)(PH, {
              scrollerRef: gF
            })]
          }), AF]
        }), XF && VL && (0, py.jsxs)(AE.d, {
          level: 3,
          surface: "page",
          className: NE()("BedwarsShopTip", {
            BedwarsShopTipBelow: XF.top < 120
          }),
          style: {
            "--bwTipX": `${XF.left}px`,
            top: XF.top < 120 ? XF.bottom : XF.top
          },
          children: [(0, py.jsx)("b", {
            children: (0, py.jsx)(rp.b, {
              text: null !== (VF = VL.customTitle) && void 0 !== VF ? VF : XF.itemKey
            })
          }), (0, py.jsx)(rp.b, {
            text: VL.description
          })]
        }), IF.map((FF => (0, py.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: FF.left,
            top: FF.top,
            width: FF.size,
            height: FF.size,
            "--bwDrop": `${FF.drop}px`
          },
          onAnimationEnd: () => {
            DF((LF => LF.filter((LF => LF.id !== FF.id))))
          },
          children: FF.item.image && (0, py.jsx)(Zp, {
            item: FF.item
          })
        }, FF.id)))]
      })
    }

    function lH(FF) {
      let {
        currency: LF,
        info: yF,
        smaller: VF,
        show: UF
      } = FF;
      const ZF = (0, EF.useRef)(null);
      (0, IH.f)(LF, ZF, UF);
      const pF = (0, IH.h)(LF, yF.amount);
      return (0, py.jsxs)("div", {
        className: NE()("ShopCurrencyDiv", {
          SmallText: VF
        }),
        children: [(0, py.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, py.jsx)("div", {
            ref: ZF,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: yF.iconColour
            },
            children: (0, py.jsx)(xu, {
              iconName: yF.icon
            })
          }), "\xa0", (0, nH.b)(pF, 6)]
        }), void 0 !== yF.subtext && yF.subtext.length > 0 && (0, py.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, py.jsx)(rp.b, {
            text: yF.subtext
          })
        })]
      })
    }
    class OH {
      constructor(FF) {
        this.info = FF
      }
      static fromShopInfo(FF) {
        const LF = {};
        for (const yF in FF) {
          const EF = !0 === FF[yF].redDot && !0 !== FF[yF].forceRemoveRedDot;
          LF[yF] = {
            redDot: EF,
            items: {}
          };
          for (const VF in FF[yF].items) {
            const EF = FF[yF].items[VF],
              UF = !0 === EF.redDot && !0 !== EF.forceRemoveRedDot;
            LF[yF].items[VF] = {
              redDot: UF
            }
          }
        }
        return new OH(LF)
      }
      anyCategoryHasRedDots() {
        for (const FF in this.info)
          if (this.categoryHasRedDot(FF)) return !0;
        return !1
      }
      doesCategoryExist(FF) {
        return !(0, vF.J)(this.info[FF])
      }
      categoryHasRedDot(FF) {
        return !0 === this.info[FF].redDot
      }
      updateCategoryRedDot(FF, LF) {
        this.info[FF].redDot = LF
      }
      doesItemExist(FF, LF) {
        return this.doesCategoryExist(FF) && !(0, vF.J)(this.info[FF].items[LF])
      }
      itemHasRedDot(FF, LF) {
        return !0 === this.info[FF].items[LF].redDot
      }
      updateItemRedDot(FF, LF, yF) {
        this.info[FF].items[LF].redDot = yF
      }
      shallowCopy() {
        return new OH(this.info)
      }
    }

    function jH(FF, LF) {
      return `${FF}\x1f${LF}`
    }

    function YH(FF, LF, yF) {
      const EF = OH.fromShopInfo(FF);
      for (const pF in FF) {
        var VF;
        if (yF.doesCategoryExist(pF)) {
          (null === (VF = LF[pF]) || void 0 === VF ? void 0 : VF.redDot) === FF[pF].redDot && EF.updateCategoryRedDot(pF, yF.categoryHasRedDot(pF));
          for (const VF in FF[pF].items) {
            var UF, ZF;
            yF.doesItemExist(pF, VF) && ((null === (UF = LF[pF]) || void 0 === UF || null === (ZF = UF.items[VF]) || void 0 === ZF ? void 0 : ZF.redDot) === FF[pF].items[VF].redDot && EF.updateItemRedDot(pF, VF, yF.itemHasRedDot(pF, VF)))
          }
        }
      }
      return EF
    }

    function xH(FF, LF, yF, EF, VF) {
      if (null !== LF && !EF) return LF;
      if (null === yF || !FF[yF] || VF && !EF) {
        const LF = (0, rH.o)(FF);
        return LF.length > 0 ? LF[0] : null
      }
      return yF
    }

    function TH(FF, LF, yF) {
      if ((0, vF.J)(FF) || 0 === Object.keys(FF).length) return {
        shopInfo: {},
        redDotInfo: OH.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: EF,
        autoSelectCategory: VF
      } = function(FF) {
        const LF = QF.siteUsedData[QF.siteUsed].adConfig.showRewardedAds,
          yF = {};
        let EF = null;
        for (const VF in FF) {
          const UF = FF[VF],
            ZF = {};
          let pF = !1;
          for (const FF in UF.items) {
            const yF = UF.items[FF];
            (0, Fp.j)(yF, LF) && (ZF[FF] = yF, pF = !0)
          }
          pF && (yF[VF] = {
            ...UF,
            items: ZF
          }, !0 === UF.autoSelectCategory && (EF = VF))
        }
        return {
          shopInfo: yF,
          autoSelectCategory: EF
        }
      }(FF);
      return {
        shopInfo: EF,
        redDotInfo: YH(EF, LF.shopInfo, LF.redDotInfo),
        selectedCategoryKey: xH(EF, VF, LF.selectedCategoryKey, yF, (0, rH.u)(EF) && !(0, rH.u)(LF.shopInfo))
      }
    }

    function iH(FF, LF, yF, EF, VF) {
      const UF = {},
        ZF = (FF, LF, ZF, pF) => {
          var uF, HF;
          const NF = jH(FF, LF),
            rF = null !== (uF = yF[NF]) && void 0 !== uF ? uF : yF[LF];
          if (null !== (HF = pF.userInput) && void 0 !== HF && HF.type) switch (pF.userInput.type) {
            case "dropdown": {
              var AF;
              const FF = !rF || !pF.userInput.dropdownOptions.some((FF => (0, Fp.f)(FF) === rF)),
                LF = pF.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === ZF || void 0 === ZF || null === (AF = ZF.userInput) || void 0 === AF ? void 0 : AF.type) || JSON.stringify(ZF.userInput.dropdownOptions) !== JSON.stringify(pF.userInput.dropdownOptions)),
                yF = pF.userInput,
                EF = !(0, vF.J)(yF.initialValue) && yF.dropdownOptions.some((FF => (0, Fp.f)(FF) === yF.initialValue));
              var CF;
              if (FF || LF)
                if (EF) UF[NF] = null !== (CF = pF.userInput.initialValue) && void 0 !== CF ? CF : null;
                else pF.userInput.dropdownOptions.length > 0 ? UF[NF] = (0, Fp.f)(pF.userInput.dropdownOptions[0]) : UF[NF] = null;
              else UF[NF] = rF;
              return
            }
            case "text":
            case "number":
              var JF, GF, eF;
              if ((null === ZF || void 0 === ZF ? void 0 : ZF.userInput) !== pF.userInput) UF[NF] = null !== (JF = null !== (GF = pF.userInput.initialValue) && void 0 !== GF ? GF : rF) && void 0 !== JF ? JF : "";
              else UF[NF] = null !== (eF = null !== rF && void 0 !== rF ? rF : pF.userInput.initialValue) && void 0 !== eF ? eF : "";
              return;
            case "color":
              var bF, QF, MF;
              if ((null === ZF || void 0 === ZF ? void 0 : ZF.userInput) !== pF.userInput) UF[NF] = null !== (bF = null !== (QF = pF.userInput.initialValue) && void 0 !== QF ? QF : rF) && void 0 !== bF ? bF : "#000000";
              else UF[NF] = null !== (MF = null !== rF && void 0 !== rF ? rF : pF.userInput.initialValue) && void 0 !== MF ? MF : "#000000";
              return;
            case "player": {
              const FF = (0, Fp.h)(EF, VF, pF.userInput);
              return void(rF && FF.includes(rF) ? UF[NF] = rF : UF[NF] = FF.length > 0 ? FF[0] : null)
            }
          }
        };
      for (const uF in FF)
        for (const yF in FF[uF].items) {
          var pF;
          const EF = FF[uF].items[yF];
          ZF(uF, yF, null === (pF = LF[uF]) || void 0 === pF ? void 0 : pF.items[yF], EF)
        }
      return UF
    }
    var dH = yF(894);
    const FN = (0, EF.memo)((function(FF) {
      let {
        show: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), VF = (0, UV.f)("players", VN), UF = (0, UV.f)("players", UN), ZF = (0, ep.b)(), [uF, rF] = (0, EF.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: OH.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), AF = (0, EF.useRef)(""), CF = (0, EF.useRef)(null), GF = (0, EF.useRef)(0), vF = (0, EF.useRef)(void 0), QF = (0, EF.useRef)(null), MF = (0, EF.useRef)(uF), wF = (0, EF.useRef)(null), aF = (0, EF.useRef)(!1), RF = uF.redDotInfo.anyCategoryHasRedDots(), [qF, gF] = (0, EF.useState)(null), fF = (0, EF.useRef)(!1);
      let tF = !1,
        XF = 0,
        kF = 0;
      if (uF.currencyAmounts) {
        for (const FF in uF.currencyAmounts) {
          var PF;
          const LF = uF.currencyAmounts[FF];
          LF.hidden || (XF++, (null === (PF = LF.subtext) || void 0 === PF ? void 0 : PF.length) > 0 && kF++)
        }
        tF = XF + kF > 4
      }(0, EF.useEffect)((() => {
        mV.j.Hr("showShopIconRedDot", RF, !0)
      }), [RF]), (0, EF.useEffect)((() => {
        NF.gameBridge.send("setShopOpen", LF), LF || (clearTimeout(vF.current), rF((FF => FF.awaitingPurchase ? {
          ...FF,
          awaitingPurchase: !1
        } : FF)))
      }), [LF]), (0, EF.useEffect)((() => () => {
        NF.gameBridge.send("setShopOpen", !1), clearTimeout(vF.current)
      }), []), (0, EF.useEffect)((() => {
        var FF;
        MF.current = uF, (0, JH.b)((null !== (FF = wF.current) && void 0 !== FF ? FF : uF).shopInfo, uF.currencyAmounts)
      }), [uF]), (0, EF.useEffect)((() => {
        if (null === qF) return;
        return (0, Jp.d)("pointerdown", (FF => {
          const LF = FF.target;
          null !== LF && void 0 !== LF && LF.closest(".ShopItem") || gF(null)
        }))
      }), [qF]);
      const nF = FF => {
          rF((LF => ({
            ...LF,
            ...FF
          })))
        },
        IF = FF => {
          var LF;
          clearTimeout(null === (LF = uF.onBoughtInfo) || void 0 === LF ? void 0 : LF.timeout);
          const yF = setTimeout((() => {
            nF({
              onBoughtInfo: null
            })
          }), vp.c);
          AF.current = FF, nF({
            onBoughtInfo: {
              text: FF,
              timeout: yF,
              categoryKey: CF.current
            }
          })
        },
        DF = FF => {
          const LF = TH(FF, uF, !0);
          return (0 === Object.keys(LF.shopInfo).length || aF.current && !(0, rH.u)(LF.shopInfo)) && JF.e.closePage(bF.m.SHOP), {
            ...LF,
            userInputsPerItem: iH(LF.shopInfo, uF.shopInfo, uF.userInputsPerItem, VF, UF)
          }
        },
        WF = () => {
          var FF;
          return null !== (FF = wF.current) && void 0 !== FF ? FF : uF
        },
        KF = FF => {
          const LF = WF(),
            yF = TH(FF, LF, !1);
          wF.current = yF, mF(), (0, JH.b)(yF.shopInfo, MF.current.currencyAmounts);
          const EF = yF.redDotInfo.anyCategoryHasRedDots();
          EF !== LF.redDotInfo.anyCategoryHasRedDots() && mV.j.Hr("showShopIconRedDot", EF, !0)
        },
        cF = () => {
          const FF = wF.current;
          null !== FF && (wF.current = null, rF((LF => {
            const yF = iH(FF.shopInfo, LF.shopInfo, LF.userInputsPerItem, VF, UF);
            return {
              ...LF,
              ...FF,
              userInputsPerItem: yF
            }
          })))
        },
        {
          schedulePremount: mF,
          itemsToDraw: hF
        } = function(FF, LF) {
          const yF = (0, EF.useRef)(null),
            VF = (0, EF.useRef)(null),
            UF = (0, UV.f)("connectedGame", (FF => FF.gameNameWithVariation)),
            ZF = (0, EF.useRef)(UF),
            pF = (0, EF.useRef)(0),
            [uF, HF] = (0, EF.useState)(null),
            NF = (0, EF.useRef)(null);
          var rF;
          ZF.current !== UF && (ZF.current = UF, pF.current++, yF.current = null, null === (rF = NF.current) || void 0 === rF || rF.call(NF), NF.current = null);
          const AF = uF === pF.current;
          return (0, EF.useEffect)((() => () => {
            var FF;
            null === (FF = NF.current) || void 0 === FF || FF.call(NF)
          }), []), (0, EF.useEffect)((() => {
            const LF = VF.current;
            if (FF || null === LF) return;
            (0, EV.c)(LF), document.activeElement instanceof HTMLElement && LF.contains(document.activeElement) && document.activeElement.blur();
            const yF = LF.closest(".ShopItemsWrapper");
            null !== yF && (yF.scrollTop = 0)
          }), [FF]), (0, EF.useLayoutEffect)((() => {
            AF && LF()
          }), [AF]), {
            schedulePremount: () => {
              if (AF || null !== NF.current || !(0, dH.e)()) return;
              const FF = pF.current;
              NF.current = (0, dH.i)((() => {
                HF(FF)
              }))
            },
            itemsToDraw: (LF, UF) => {
              if (null !== yF.current && (!LF || !FF)) return yF.current;
              if (!FF && (!LF || !AF)) return null;
              const ZF = (0, EF.cloneElement)(UF(), {
                ref: VF
              });
              return yF.current = ZF, ZF
            }
          }
        }(LF, cF),
        zF = (FF, LF, yF) => {
          const EF = uF.selectedCategoryKey,
            VF = jH(EF, FF),
            UF = null !== yF && void 0 !== yF ? yF : uF.userInputsPerItem[VF],
            ZF = {
              categoryKey: EF,
              itemKey: FF,
              userInput: UF
            };
          if (CF.current = EF, LF.isRewardedAd) {
            if (Date.now() - GF.current < 5e3) return;
            (0, hE.kb)((() => {
              var yF, EF, UF;
              console.log("bought rewarded ad");
              const pF = wF.current,
                uF = (null !== pF && void 0 !== pF ? pF : MF.current).shopInfo,
                HF = ZF.categoryKey ? null === (yF = uF[ZF.categoryKey]) || void 0 === yF ? void 0 : yF.items[FF] : null;
              if (!HF || !HF.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (EF = LF.userInput) || void 0 === EF ? void 0 : EF.type) === (null === HF || void 0 === HF || null === (UF = HF.userInput) || void 0 === UF ? void 0 : UF.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: rF,
                userInputsPerItem: AF
              } = MF.current, CF = sF.current;
              ZF.userInput = (null === pF ? AF : iH(pF.shopInfo, rF, AF, CF.playerIds, CF.localPlayerId))[VF], NF.gameBridge.send("buyShopItem", ZF), LF.onBoughtMessage && IF(LF.onBoughtMessage)
            })), GF.current = Date.now()
          } else {
            NF.gameBridge.send("buyShopItem", ZF), nF({
              awaitingPurchase: !0
            }), clearTimeout(vF.current), vF.current = setTimeout((() => {
              QF.current = null, nF({
                awaitingPurchase: !1
              })
            }), 1e3);
            const FF = (0, Fp.e)(LF, UF);
            if (QF.current = null, !isNaN(FF) && (0, vp.i)(uF.currencyAmounts, LF.currency)) {
              0 !== FF && (QF.current = {
                currency: LF.currency,
                amountBefore: uF.currencyAmounts[LF.currency].amount
              });
              const yF = {
                ...uF.currencyAmounts
              };
              yF[LF.currency].amount -= FF, nF({
                currencyAmounts: yF
              })
            }
            LF.onBoughtMessage && IF(LF.onBoughtMessage)
          }
        },
        BF = (FF, LF) => {
          if (null === LF || !FF.shopInfo[LF]) return FF;
          let yF = FF.redDotInfo;
          return yF.categoryHasRedDot(LF) && (yF.updateCategoryRedDot(LF, !1), yF = yF.shallowCopy()), {
            ...FF,
            selectedCategoryKey: LF,
            redDotInfo: yF
          }
        },
        oF = FF => {
          cF(), rF((LF => BF(LF, FF)))
        };
      (0, eF.f)(Gp.h, (() => {
        cF(), rF((FF => {
          const LF = (0, Gp.j)((0, rH.o)(FF.shopInfo), FF.selectedCategoryKey, (LF => (0, Gp.g)(FF.shopInfo[LF].items)));
          return LF === FF.selectedCategoryKey ? FF : BF(FF, LF)
        }))
      })), (0, eF.f)("showShopFromServer", (FF => {
        let {
          toggle: yF,
          TF: EF
        } = FF;
        const VF = 0 !== Object.keys(WF().shopInfo).length;
        EF && oF(EF), !VF || yF && LF ? JF.e.closePage(bF.m.SHOP) : JF.e.openPage(bF.m.SHOP)
      })), (0, eF.f)(vp.l, (FF => {
        oF(FF), JF.e.openPage(bF.m.SHOP)
      })), (0, eF.f)("closeShopOnDamaged", (() => {
        LF && JF.e.close()
      })), (0, eF.f)("overShopInfo", (FF => {
        IF(FF)
      })), (0, pF.g)("currencyAmounts", (FF => {
        var LF;
        const yF = QF.current;
        yF && (null === FF || void 0 === FF || null === (LF = FF[yF.currency]) || void 0 === LF ? void 0 : LF.amount) === yF.amountBefore ? nF({
          currencyAmounts: FF
        }) : (QF.current = null, nF({
          currencyAmounts: FF,
          awaitingPurchase: !1
        }))
      })), (0, pF.g)("shopInfo", (FF => {
        LF ? nF({
          ...DF(FF),
          awaitingPurchase: !1
        }) : KF(FF)
      })), (0, EF.useLayoutEffect)((() => {
        LF && (aF.current = (0, rH.u)(WF().shopInfo), cF())
      }), [LF]);
      const sF = (0, EF.useRef)({
        playerIds: VF,
        localPlayerId: UF
      });
      (0, EF.useEffect)((() => {
        sF.current.playerIds === VF && sF.current.localPlayerId === UF || (sF.current = {
          playerIds: VF,
          localPlayerId: UF
        }, LF ? rF((FF => {
          const LF = DF(FF.shopInfo);
          return {
            ...FF,
            ...LF
          }
        })) : KF(WF().shopInfo))
      }), [VF, UF]);
      const SF = uF.selectedCategoryKey,
        lF = (0, Ru.h)(),
        OF = (FF, LF) => (0, vp.g)(uF.currencyAmounts, FF, LF),
        jF = (FF, LF) => {
          var yF, EF, VF;
          const UF = jH(SF, FF),
            ZF = uF.shopInfo[SF].items[FF],
            pF = lF ? ZF : function(FF) {
              var LF, yF, EF, VF, UF;
              const ZF = FF.ifHyperRankUnsold;
              if (!ZF) return FF;
              return {
                ...FF,
                canBuy: null !== (LF = ZF.canBuy) && void 0 !== LF ? LF : FF.canBuy,
                buyButtonText: null !== (yF = ZF.buyButtonText) && void 0 !== yF ? yF : FF.buyButtonText,
                customTitle: null !== (EF = ZF.customTitle) && void 0 !== EF ? EF : FF.customTitle,
                description: null !== (VF = ZF.description) && void 0 !== VF ? VF : FF.description,
                hidden: null !== (UF = ZF.hidden) && void 0 !== UF ? UF : FF.hidden
              }
            }(ZF);
          if (pF.hidden) return null;
          const HF = uF.userInputsPerItem[UF],
            NF = (0, Fp.e)(pF, HF),
            rF = OF(pF, NF),
            AF = pF.enchant,
            CF = AF ? (0, qy.kb)(null !== (yF = pF.customTitle) && void 0 !== yF ? yF : FF, {
              colour: qy.fb[AF.tier]
            }) : null !== (EF = pF.customTitle) && void 0 !== EF ? EF : FF,
            JF = LF => {
              const yF = null !== LF && void 0 !== LF ? LF : HF,
                EF = void 0 !== LF ? (0, Fp.e)(pF, LF) : NF;
              OF(pF, EF) && null !== yF && zF(FF, pF, LF);
              let VF = uF.redDotInfo;
              VF.itemHasRedDot(SF, FF) && (VF.updateItemRedDot(SF, FF, !1), VF = VF.shallowCopy()), nF({
                redDotInfo: VF
              })
            };
          return pF.hyperRankOffer && !pF.userInput ? (0, py.jsx)(Ap.b, {
            title: CF,
            buttonText: pF.buyButtonText,
            onClick: () => {
              JF()
            }
          }, UF) : (0, py.jsxs)(AE.d, {
            level: 3,
            size: "medium",
            interactive: !pF.userInput && rF,
            className: NE()("ShopItem", {
              ShopItemNoInput: !pF.userInput,
              ShopItemNoInputCanBuy: !pF.userInput && rF,
              ShopItemNoInputSelected: pF.isSelected,
              ShopItemEnchant: !!AF
            }),
            "data-pad-focusable": !pF.userInput || void 0,
            "data-pad-unavailable": !pF.userInput && !rF || void 0,
            "data-pad-repeat": null !== (VF = (0, Gp.d)(pF)) && void 0 !== VF ? VF : void 0,
            "data-pad-repeat-wait": uF.awaitingPurchase || void 0,
            onClick: () => {
              if (AF && fF.current) {
                if (qF !== UF) return void gF(UF);
                gF(null)
              }
              pF.userInput || JF()
            },
            onPointerDown: FF => {
              AF && (fF.current = (0, yp.q)(FF))
            },
            onPointerEnter: FF => {
              AF && !(0, yp.q)(FF) && gF(UF)
            },
            onPointerLeave: FF => {
              AF && !(0, yp.q)(FF) && gF((FF => FF === UF ? null : FF))
            },
            style: {
              zIndex: Object.keys(uF.shopInfo[SF].items).length - LF
            },
            children: [uF.redDotInfo.itemHasRedDot(SF, FF) && (0, py.jsx)(Hp.d, {
              top: "-6px",
              right: "-6px"
            }), pF.badge && (0, py.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, py.jsx)("div", {
                className: NE()("ShopBadgeMain", pF.badge.type),
                children: (0, py.jsx)(rp.b, {
                  text: pF.badge.text
                })
              })
            }), (0, py.jsx)("div", {
              className: "ShopItemLeft",
              children: pF.image && (0, py.jsx)(Zp, {
                item: pF,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, py.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, py.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, py.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, py.jsx)(rp.b, {
                    text: CF
                  })
                }), (0, py.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, py.jsx)(rp.b, {
                    text: pF.description
                  })
                })]
              }), pF.userInput && (0, py.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: FF => {
                  FF.stopPropagation()
                },
                children: [(0, py.jsx)(yN, {
                  item: pF,
                  currInput: HF,
                  updateInput: LF => {
                    ((FF, LF, yF) => {
                      const EF = jH(FF, LF),
                        VF = {
                          ...uF.userInputsPerItem
                        };
                      VF[EF] = yF, nF({
                        userInputsPerItem: VF
                      })
                    })(SF, FF, LF)
                  },
                  onSubmit: FF => {
                    JF(FF)
                  }
                }), ("dropdown" !== pF.userInput.type || !pF.userInput.autoSubmit) && (0, py.jsx)(Fy.d, {
                  className: "ItemCostButton",
                  disabled: !rF && null !== HF,
                  onClick: () => {
                    JF()
                  },
                  children: (0, py.jsx)(LN, {
                    item: pF,
                    cost: NF,
                    currencyAmounts: uF.currencyAmounts
                  })
                })]
              })]
            }), !pF.userInput && (0, py.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, py.jsx)(LN, {
                item: pF,
                cost: NF,
                currencyAmounts: uF.currencyAmounts
              })
            }), AF && qF === UF && (0, py.jsxs)(AE.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, py.jsx)(rp.b, {
                text: CF
              }), (0, py.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, py.jsx)(rp.b, {
                  text: (0, Lp.b)("", AF.enchantments, AF.enchantmentData)
                })
              })]
            })]
          }, UF)
        },
        YF = function(FF) {
          for (const LF in FF)
            if (FF[LF].smp) return !0;
          return !1
        }(uF.shopInfo),
        xF = hp(uF.shopInfo, SF),
        TF = function(FF, LF) {
          var yF;
          return !!LF && !(null === (yF = FF[LF]) || void 0 === yF || !yF.loadout)
        }(uF.shopInfo, SF),
        iF = () => {
          (0, bp.e)({
            page: (0, bp.d)(),
            source: "shop"
          })
        },
        dF = (0, rH.u)(uF.shopInfo),
        FL = dF && LF,
        LL = () => {
          var FF;
          return (0, py.jsxs)(py.Fragment, {
            children: [(null === (FF = uF.shopInfo[SF]) || void 0 === FF ? void 0 : FF.description) && (0, py.jsx)(AE.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, py.jsx)(rp.b, {
                text: uF.shopInfo[SF].description
              })
            }), hF(null === wF.current, (() => {
              var FF;
              return (0, py.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, vp.m)(null === (FF = uF.shopInfo[SF]) || void 0 === FF ? void 0 : FF.items).map(((FF, LF) => jF(FF, LF)))
              })
            }))]
          })
        },
        yL = (0, py.jsx)("div", {
          className: NE()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== uF.onBoughtInfo
          }),
          children: (0, py.jsx)(rp.b, {
            text: AF.current
          })
        });
      return (0, py.jsxs)(iZ.c, {
        className: NE()("Menu ShopBody", {
          ShopBodyBedwars: FL
        }),
        show: LF,
        children: [FL && uF.shopInfo[SF] && (0, py.jsx)(SH, {
          shopInfo: uF.shopInfo,
          selectedCategoryKey: SF,
          selectCategory: oF,
          buy: zF,
          canAfford: OF,
          currencyAmounts: uF.currencyAmounts,
          awaitingPurchase: uF.awaitingPurchase,
          message: yL,
          renderCategoryRows: LL,
          manageLobby: ZF ? iF : null
        }), 0 !== Object.keys(uF.shopInfo).length && !dF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, py.jsx)(Np.d, {
              items: Bu(uF.shopInfo).map((FF => {
                var LF;
                return FF === mu ? {
                  id: FF,
                  title: yF("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: FF,
                  title: yF(null !== (LF = uF.shopInfo[FF].customTitle) && void 0 !== LF ? LF : FF),
                  redDot: uF.redDotInfo.categoryHasRedDot(FF)
                }
              })),
              link: ZF ? {
                faIcon: "users-gear",
                title: yF("lobbyManageEntry:manageLobby"),
                onClick: iF
              } : void 0,
              selectedItemId: TF ? mu : SF,
              onClick: FF => {
                FF !== mu ? oF(FF) : TF || oF(hu(uF.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Gp.e)(SF)
            }), (0, py.jsx)("div", {
              className: "MenuSideBarFooter",
              children: uF.currencyAmounts && Object.keys(uF.currencyAmounts).map((FF => {
                const yF = uF.currencyAmounts[FF];
                return yF.hidden ? null : (0, py.jsx)(lH, {
                  currency: FF,
                  info: yF,
                  smaller: tF,
                  show: LF
                }, FF)
              }))
            })]
          }), (0, py.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [YF && (0, py.jsx)(Wu, {
              show: LF,
              shopInfo: uF.shopInfo,
              selectedCategoryKey: SF,
              buy: (FF, LF, yF) => {
                zF(FF, LF, yF)
              },
              canAfford: OF,
              message: uF.onBoughtInfo
            }), TF && LF && (0, py.jsxs)(py.Fragment, {
              children: [yL, (0, py.jsx)(yH, {
                shopInfo: uF.shopInfo,
                selectedCategoryKey: SF,
                selectCategory: oF,
                buy: zF,
                canAfford: OF,
                currencyAmounts: uF.currencyAmounts
              })]
            }), null === xF && !TF && (0, py.jsxs)(py.Fragment, {
              children: [yL, (0, py.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, py.jsx)("div", {
                  className: "ShopItemsInner",
                  children: LL()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function LN(FF) {
      let {
        item: LF,
        cost: yF,
        currencyAmounts: EF
      } = FF;
      const VF = !isNaN(yF) && 0 !== yF && (0, vp.i)(EF, LF.currency);
      let UF = null;
      return LF.buyButtonText ? UF = LF.buyButtonText : VF ? (UF = yF, LF.sell && (UF = -1 * yF), UF = UF.toString()) : 0 === yF ? UF = "Free" : LF.isRewardedAd && (UF = "Watch ad"), (0, vF.J)(UF) || " " === UF ? null : (0, py.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [VF && (0, py.jsx)("div", {
          style: {
            color: EF[LF.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, py.jsx)(xu, {
            iconName: EF[LF.currency].icon
          })
        }), (0, py.jsx)("div", {
          className: "BuyItemCost",
          children: (0, py.jsx)(rp.b, {
            text: UF
          })
        })]
      })
    }

    function yN(FF) {
      let {
        item: LF,
        currInput: yF,
        updateInput: VF,
        onSubmit: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), pF = (0, EF.useRef)(null);
      if ((0, EF.useEffect)((() => {
          const FF = pF.current;
          FF && FF.value !== yF && document.activeElement !== FF && (FF.value = null !== yF && void 0 !== yF ? yF : "")
        }), [yF]), !LF.userInput) return null;
      let NF = LF.userInput;
      if (uF.featureFlags.sanitizeShopInput && "text" === LF.userInput.type && (NF = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === NF.type || "number" === NF.type) {
        var rF, AF;
        console.assert(void 0 !== yF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(LF)}`);
        const FF = "text" === NF.type && NF.wordCharsOnly;
        return (0, py.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, py.jsx)(Ey.e, {
            className: "ShopItemUserInputText",
            placeholderText: ZF(NF.placeholderText),
            defaultValue: yF,
            domRef: pF,
            onValueChange: (LF, yF) => {
              !0 === FF && (LF = (0, AL.S)(LF)), pF.current.value = LF, VF(LF)
            },
            onEnter: UF,
            type: NF.type
          }, (null !== (rF = NF.initialValue) && void 0 !== rF ? rF : "") + (null !== (AF = NF.placeholderText) && void 0 !== AF ? AF : ""))
        })
      }
      if ("dropdown" === NF.type) {
        console.assert(void 0 !== yF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(LF)}`);
        const FF = NF.autoSubmit;
        return (0, py.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, py.jsx)(EV.b, {
            revealOnOpen: !0,
            options: NF.dropdownOptions.map((FF => (0, Fp.f)(FF))),
            value: yF,
            onChange: LF => {
              let {
                value: yF
              } = LF;
              VF(yF), FF && UF(yF)
            }
          })
        })
      }
      return "player" === NF.type ? (0, py.jsx)(EN, {
        userInput: NF,
        currInput: yF,
        updateInput: VF
      }) : "color" === NF.type ? (0, py.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, py.jsx)("input", {
          type: "color",
          value: yF,
          onChange: FF => {
            VF(FF.target.value)
          }
        })
      }) : null
    }

    function EN(FF) {
      let {
        userInput: LF,
        currInput: yF,
        updateInput: EF
      } = FF;
      const VF = (0, UV.i)("players"),
        UF = (0, UV.i)("hiddenPlayerNames"),
        ZF = (0, Fp.h)(VF.ids, VF.localId, LF);
      return (0, py.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, py.jsx)(EV.b, {
          revealOnOpen: !0,
          options: ZF.map((FF => {
            const {
              name: LF
            } = VF.byId[FF];
            return {
              value: FF,
              label: null === LF ? "" : (0, Cp.g)(LF, UF)
            }
          })),
          value: yF,
          onChange: FF => {
            let {
              value: LF
            } = FF;
            EF(LF)
          }
        })
      })
    }

    function VN(FF) {
      let {
        ids: LF
      } = FF;
      return LF
    }

    function UN(FF) {
      let {
        localId: LF
      } = FF;
      return LF
    }
    var ZN = yF(39345),
      pN = yF(39078);
    const uN = (0, EF.lazy)((() => Promise.resolve().then((() => yF(7212))).then((FF => FF.inGameUiLoaded().then((() => ({
        default: FF.Lobbyleaderboard
      }))))))),
      HN = (0, EF.lazy)((() => yF.e(325).then((() => yF(44667))).then((FF => ({
        default: FF.LobbyManageView
      })))));

    function NN(FF) {
      let {
        show: LF
      } = FF;
      return LF ? (0, py.jsx)(rN, {}) : null
    }

    function rN() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, ep.b)(), yF = (0, pF.j)("lobbyTeamColumns"), [VF, UF] = (0, EF.useState)(yF ? "teams" : "lobby"), ZF = [{
        value: "lobby",
        icon: "trophy",
        label: FF(yF ? "lobbyManage:allStats" : "general:lobby")
      }];
      return yF && ZF.unshift({
        value: "teams",
        icon: "user-group",
        label: FF("lobbyManage:teams")
      }), (0, py.jsxs)(EF.Suspense, {
        fallback: (0, py.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, py.jsx)(yy.c, {})
        }),
        children: [LF && (0, py.jsx)(HN, {
          leaderboard: (0, py.jsx)(uN, {})
        }), !LF && (0, py.jsxs)(dL.c, {
          bleed: !0,
          children: [(0, py.jsx)(pN.b, {
            tabs: ZF,
            value: VF,
            ariaLabel: FF("general:lobby"),
            onChange: UF
          }), (0, py.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, py.jsx)(ZN.e, {}), (0, py.jsx)(uN, {
              fillsPage: !0,
              teamColumns: "teams" === VF ? yF : null
            })]
          })]
        })]
      })
    }
    var AN = yF(1591),
      CN = yF(4430);
    const JN = (0, CN.b)() ? {
      Label: (0, EF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(349), yF.e(350)]).then((() => yF(44636))).then((FF => ({
        default: FF.AchievementsTabLabel
      }))))),
      Shown: (0, EF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(349), yF.e(350)]).then((() => yF(44636))).then((FF => ({
        default: FF.AchievementsTabShown
      })))))
    } : null;
    const GN = JN && {
      Label: function(FF) {
        let {
          nameClassName: LF,
          short: yF
        } = FF;
        const {
          Label: VF
        } = JN;
        return (0, py.jsx)(EF.Suspense, {
          fallback: null,
          children: (0, py.jsx)(VF, {
            nameClassName: LF,
            short: yF
          })
        })
      },
      Shown: function(FF) {
        let {
          children: LF
        } = FF;
        const {
          Shown: yF
        } = JN;
        return (0, py.jsx)(EF.Suspense, {
          fallback: LF,
          children: (0, py.jsx)(yF, {
            children: LF
          })
        })
      }
    };
    var eN = yF(6103),
      bN = yF(39100),
      vN = yF(681),
      QN = yF(4485),
      MN = yF(4469),
      wN = yF(5678),
      aN = yF(4166),
      RN = yF(7178),
      qN = yF(1087),
      gN = yF(39350);
    const fN = {
      radius: 50,
      min: 36,
      max: 70
    };

    function tN() {
      const {
        userContext: FF
      } = (0, UF.e)(), LF = (0, EF.useRef)(null), yF = (0, wN.d)("pauseMenu"), VF = (0, qN.f)("(max-aspect-ratio: 2/3)"), [ZF, pF] = (0, EF.useState)(!1), uF = (0, RN.b)(), HF = (0, EF.useMemo)((() => {
        var LF;
        return {
          name: FF === ZL.NULL_USER_CONTEXT ? "" : FF.getPlayerName(),
          ranks: FF.getPlayerRanks(),
          nameColour: null !== (LF = FF.getPlayerCosmetics().nameColour) && void 0 !== LF ? LF : vN.b
        }
      }), [FF]), NF = FF.getPlayerCosmetics(), rF = JSON.stringify(NF);
      (0, EF.useEffect)((() => {
        var FF;
        null !== (FF = LF.current) && void 0 !== FF && FF.isReady() && LF.current.setAllCosmetics(NF)
      }), [rF]);
      const AF = (0, py.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, py.jsx)(aN.b, {
          cosmetics: NF
        })
      });
      if (yF || ZF) return (0, py.jsx)("div", {
        className: "PauseMenuCharacter",
        children: AF
      });
      const CF = VF ? void 0 : fN;
      return uF ? (0, py.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, py.jsx)(MN.b, {
          ref: LF,
          owner: "pauseMenu",
          nametag: HF,
          zoom: CF,
          loadingOutfit: NF,
          still: !(0, gN.B)(NF),
          onReady: () => {
            LF.current.setAllCosmetics(NF)
          },
          onSetupFailed: () => {
            pF(!0)
          }
        })
      }) : (0, py.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, py.jsx)(zZ.c, {
          zoom: CF,
          outfit: (0, QN.t)(NF, void 0)
        })
      })
    }
    var XN = yF(1336),
      kN = yF(3966),
      PN = yF(1357);

    function nN() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, QF.isDiscordClient)() ? (0, py.jsx)(Fy.I, {
        onClick: () => {
          (0, hE.p)()
        },
        children: (0, py.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, py.jsx)(Ly.b, {
            name: "right-from-bracket"
          }), FF("settingsMenu:exitGame")]
        })
      }) : null
    }

    function IN() {
      const {
        t: FF
      } = (0, HF.H)(), {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, UF.e)(), EF = (0, My.g)({
        enabled: !yF && !LF.isLoggedIn()
      });
      return null === EF || 0 === EF.length ? null : (0, py.jsx)(Fy.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          JF.e.openAccountSettings()
        },
        children: (0, py.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, py.jsx)(Ly.b, {
            name: "triangle-exclamation"
          }), FF("auth:login")]
        })
      })
    }

    function DN() {
      const {
        t: FF
      } = (0, HF.H)(), {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, UF.e)();
      if ((0, Qy.h)(), yF) return null;
      const {
        onPointerDownCapture: EF,
        onClick: VF
      } = (0, Qy.c)(LF, {
        holdsPress: !1
      });
      return (0, py.jsx)(Fy.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: EF,
        touchPressOn: "pointerup",
        onClick: VF,
        children: (0, py.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, py.jsx)(Ly.b, {
            name: "user"
          }), (0, py.jsx)("span", {
            className: "PauseMenuIconName",
            children: FF("general:profile")
          })]
        })
      })
    }

    function WN() {
      const {
        userContext: FF
      } = (0, UF.e)(), LF = FF.getPlayerCosmetics().profileEffect, yF = LF ? kN.g[LF] : void 0;
      return (0, py.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [yF && (0, py.jsx)(yF, {
          simple: !0
        }), (0, PN.c)().motion && (0, py.jsx)(XN.c, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var KN = yF(4276),
      cN = yF(39355);

    function mN(FF) {
      let {
        canInvite: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), {
        shownLobbyName: EF
      } = (0, UV.i)("connectedGame"), VF = (0, cN.d)();
      return (0, py.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, py.jsx)(hN, {
          gameTitle: VF,
          lobbyName: EF
        }), LF && (0, py.jsxs)(Fy.R, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: KN.i,
          children: [(0, py.jsx)(Ly.b, {
            name: "user-plus"
          }), yF("general:invite")]
        })]
      })
    }

    function hN(FF) {
      let {
        gameTitle: LF,
        lobbyName: yF
      } = FF;
      const VF = (0, EF.useRef)(null),
        [UF, ZF] = (0, EF.useState)("closed"),
        [pF, uF] = (0, EF.useState)(!1);
      (0, EF.useLayoutEffect)((() => {
        const FF = VF.current,
          LF = new ResizeObserver((() => {
            const LF = Array.from(FF.children).some((FF => FF.scrollWidth > FF.clientWidth));
            uF(LF), LF || ZF("closed")
          }));
        return LF.observe(FF), () => {
          LF.disconnect()
        }
      }), [LF, yF]);
      const HF = "closed" !== UF && pF;
      return (0, py.jsxs)("div", {
        className: NE()("PauseMenuGameNames", {
          Expandable: pF
        }),
        ...pF ? (0, Fy.cb)() : {},
        "aria-expanded": pF ? "open" === UF : void 0,
        onClick: pF ? () => {
          ZF("open" === UF ? "closing" : "open")
        } : void 0,
        children: [(0, py.jsxs)("div", {
          ref: VF,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === UF || void 0,
          children: [(0, py.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === LF && (0, py.jsx)(yy.c, {}), LF]
          }), yF && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, py.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: yF
            })]
          })]
        }), HF && (0, py.jsxs)("div", {
          className: NE()("PauseMenuGameNamesFull", {
            Closing: "closing" === UF
          }),
          onAnimationEnd: () => {
            "closing" === UF && ZF("closed")
          },
          children: [(0, py.jsxs)("div", {
            children: [null === LF && (0, py.jsx)(yy.c, {}), LF]
          }), yF && (0, py.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: yF
          })]
        })]
      })
    }

    function zN() {
      return (0, py.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function BN() {
      const FF = (0, Ty.L)(),
        {
          view: LF
        } = (0, wV.y)();
      return {
        shown: (0, wV.p)(LF),
        badge: null !== FF && void 0 !== FF ? FF : "ready" === (null === LF || void 0 === LF ? void 0 : LF.kind) ? "dot" : null
      }
    }

    function oN(FF) {
      let {
        badge: LF
      } = FF;
      return (0, py.jsxs)(py.Fragment, {
        children: ["new" === LF && (0, py.jsx)(zN, {}), "dot" === LF && (0, py.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var sN = yF(4210),
      SN = yF(4288),
      lN = yF(4492),
      ON = yF(7620);

    function jN(FF) {
      let {
        icon: LF,
        name: yF,
        shortName: EF = yF,
        padKey: VF,
        className: UF,
        analyticsClick: ZF,
        onClick: pF,
        badges: uF,
        children: HF
      } = FF;
      return (0, py.jsx)(Fy.R, {
        className: NE()("PauseMenuIconButton", UF),
        title: yF,
        analyticsClick: ZF,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: VF,
        onClick: pF,
        children: (0, py.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, py.jsx)(Ly.b, {
            name: LF
          }), EF && (0, py.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, py.jsx)("span", {
              children: EF
            })
          }), HF, uF && (0, py.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: uF
          })]
        })
      })
    }

    function YN(FF) {
      let {
        labelled: LF,
        open: yF,
        children: VF
      } = FF;
      const UF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (LF || !yF) return;
        const FF = UF.current;
        let EF = 1;
        const VF = new ResizeObserver((() => {
            const LF = FF.querySelectorAll(".PauseMenuIconButton");
            if (0 === LF.length || 0 === FF.clientWidth) return;
            const yF = getComputedStyle(LF[0]),
              VF = parseFloat(yF.fontSize),
              UF = parseFloat(yF.paddingLeft) + parseFloat(yF.paddingRight),
              ZF = parseFloat(getComputedStyle(LF[0].querySelector(".PauseMenuIconFace")).columnGap),
              pF = [];
            for (const FF of LF) {
              const LF = FF.querySelector(".PauseMenuIconName");
              if (!LF) continue;
              const yF = FF.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              pF.push({
                box: LF,
                width: LF.firstElementChild.getBoundingClientRect().width / EF,
                room: FF.clientWidth - UF - yF - ZF - 1
              })
            }
            let uF = Math.max(Math.min(1, ON.c.minText / VF), Math.min(1, ...pF.map((FF => FF.room / FF.width))));
            const HF = (0, lN.b)() ? 1 : 4 / 3,
              NF = pF.every((FF => FF.room / FF.width * HF >= uF));
            FF.dataset.iconWords = NF ? "shown" : "none", NF || (uF = 1), Math.abs(uF - EF) > .001 && (EF = uF, FF.style.setProperty("--pauseMenuIconWordScale", String(EF)));
            for (const FF of pF) {
              const LF = FF.width * EF - FF.room,
                yF = NF && LF > .5;
              FF.box.toggleAttribute("data-scrolls", yF), yF && FF.box.style.setProperty("--pauseMenuIconWordShift", `${LF}px`)
            }
          })),
          ZF = () => {
            VF.disconnect(), VF.observe(FF);
            for (const LF of FF.querySelectorAll(".PauseMenuIconFace > :first-child")) VF.observe(LF)
          };
        ZF();
        const pF = new MutationObserver(ZF);
        return pF.observe(FF, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", ZF), () => {
          VF.disconnect(), pF.disconnect(), document.fonts.removeEventListener("loadingdone", ZF), delete FF.dataset.iconWords, FF.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [LF, yF]), (0, py.jsx)("div", {
        ref: UF,
        className: NE()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: LF
        }),
        children: VF
      })
    }

    function xN(FF) {
      let {
        action: LF
      } = FF;
      const {
        isTouchScreen: yF
      } = (0, CF.k)(["isTouchScreen"]), EF = (0, RF.D)();
      return yF && !EF ? null : (0, py.jsx)(oU.c, {
        className: "PauseMenuKey",
        noaAction: LF,
        padHidesKey: !0
      })
    }

    function TN(FF) {
      let {
        page: LF,
        icon: yF,
        Button: EF = Fy.d,
        className: VF,
        title: UF,
        analyticsClick: ZF,
        padDefaultFocus: pF,
        children: uF
      } = FF;
      return (0, py.jsx)(EF, {
        className: VF,
        title: UF,
        analyticsClick: ZF,
        padDefaultFocus: pF,
        padKey: `pauseMenu-${LF}`,
        touchPressOn: "pointerup",
        onClick: () => {
          JF.e.openPage(LF)
        },
        children: (0, py.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, py.jsx)(Ly.b, {
            name: yF
          }), uF]
        })
      })
    }

    function iN(FF) {
      let {
        page: LF,
        labelled: yF = !1,
        ...EF
      } = FF;
      return yF ? (0, py.jsxs)(TN, {
        page: LF,
        icon: EF.icon,
        className: EF.className,
        title: EF.name,
        analyticsClick: EF.analyticsClick,
        children: [EF.name && (0, py.jsx)("span", {
          className: "PauseMenuIconName",
          children: EF.name
        }), EF.children, EF.badges]
      }) : (0, py.jsx)(jN, {
        ...EF,
        padKey: `pauseMenu-${LF}`,
        onClick: () => {
          JF.e.openPage(LF)
        }
      })
    }

    function dN() {
      const {
        t: FF
      } = (0, HF.H)(), LF = BN();
      return LF.shown ? (0, py.jsxs)(TN, {
        page: bF.m.COSMETIC_SHOP,
        icon: "store",
        Button: Fy.z,
        children: [FF("store:title"), (0, py.jsx)(oN, {
          badge: LF.badge
        })]
      }) : null
    }

    function Fr(FF) {
      let {
        inGame: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)();
      return (0, lZ.j)() ? (0, py.jsx)(iN, {
        page: bF.m.SEASON_PASS,
        icon: "ticket-perforated",
        name: yF("seasonPass:title"),
        shortName: yF("seasonPass:titleShort"),
        className: NE()({
          PauseMenuChristmasButton: !LF && (0, PN.c)().theme
        }),
        labelled: !LF
      }) : null
    }

    function Lr() {
      const FF = (0, sN.o)().length > 0;
      return (0, py.jsx)(mN, {
        canInvite: FF
      })
    }

    function yr(FF) {
      let {
        inGame: LF,
        keyBadge: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = !!(0, pF.j)("canCustomiseChar");
      return LF && !VF ? null : (0, py.jsxs)(TN, {
        page: bF.m.CUSTOMISATION,
        icon: "shirt",
        children: [EF("general:customize"), yF && (0, py.jsx)(xN, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function Er() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, SN.c)() ? (0, py.jsx)(jN, {
        icon: sN.i.icon,
        name: FF("general:lobby"),
        padKey: `pauseMenu-${bF.m.LOBBY_LEADERBOARD}`,
        onClick: sN.i.open
      }) : null
    }

    function Vr() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, sN.r)();
      return null === LF ? null : (0, py.jsx)(jN, {
        icon: sN.j.icon,
        name: FF("general:tasksAndLeaderboards"),
        shortName: FF("tasks" === LF ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: sN.j.open
      })
    }

    function Ur() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, sN.n)();
      return LF ? (0, py.jsx)(jN, {
        icon: LF.icon,
        name: FF("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: LF.open
      }) : null
    }
    var Zr = yF(4542),
      pr = yF(39362);

    function ur(FF) {
      let {
        show: LF,
        open: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), {
        gameState: VF
      } = (0, CF.k)(["gameState"]), UF = "inGame" === VF, ZF = GN && (0, py.jsx)(iN, {
        page: bF.A,
        icon: "trophy",
        labelled: !UF,
        children: (0, py.jsx)(GN.Label, {
          nameClassName: "PauseMenuIconName",
          short: UF
        })
      }), pF = yF && ZF && GN && (0, py.jsx)(GN.Shown, {
        children: ZF
      });
      return (0, py.jsxs)("div", {
        className: NE()("PauseMenuScroll", {
          PauseMenuHub: !UF
        }),
        style: LF ? void 0 : {
          display: "none"
        },
        children: [!UF && (0, py.jsx)(WN, {}), (0, py.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, py.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, py.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, py.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, py.jsx)(yy.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), UF && yF && (0, py.jsx)(Lr, {})]
            }), UF && (0, py.jsx)(Fy.i, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                JF.e.close(), (0, AN.v)(AN.d), mV.j.Hr(eN.g)
              },
              children: (0, py.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, py.jsx)(Ly.b, {
                  name: "play"
                }), EF("general:resume")]
              })
            }), yF && (0, py.jsx)(dN, {}), (0, py.jsxs)(TN, {
              page: bF.m.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !UF,
              children: [EF("general:settings"), yF && (0, py.jsx)(xN, {
                action: "OpenSettingsPage"
              })]
            }), UF && (0, py.jsx)(bN.c, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !UF && (0, py.jsx)(IN, {}), !UF && (0, py.jsx)(nN, {}), (0, py.jsxs)(YN, {
              labelled: !UF,
              open: yF,
              children: [!UF && pF, UF && uF.featureFlags.useSocialFeatures && (0, py.jsx)(iN, {
                page: bF.m.SOCIAL,
                icon: "user-group",
                name: EF("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: yF && (0, py.jsx)(Zr.c, {})
              }), yF && (0, py.jsx)(Fr, {
                inGame: UF
              }), UF && pF, !UF && (0, py.jsx)(DN, {}), (0, py.jsx)(Er, {}), UF && (0, py.jsx)(Vr, {}), UF && (0, py.jsx)(Ur, {})]
            })]
          }), (0, py.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [LF && (0, py.jsx)(tN, {}), (0, py.jsx)(yr, {
              inGame: UF,
              keyBadge: yF
            })]
          })]
        })]
      })
    }
    const Hr = (0, EF.memo)((function(FF) {
      let {
        open: LF,
        show: yF
      } = FF;
      return (0, pr.e)(LF, {
        idleOnly: !0
      }) ? (0, py.jsx)(ur, {
        show: yF,
        open: LF
      }) : null
    }));
    yF(4681);
    var Nr = yF(4973),
      rr = yF(2055),
      Ar = yF(4106),
      Cr = yF(4699),
      Jr = yF(1938),
      Gr = yF(4849),
      er = yF(4706),
      br = yF(5027),
      vr = yF(3315),
      Qr = yF(5274),
      Mr = yF(3312),
      wr = yF(3127),
      ar = yF(7219),
      Rr = yF(4720);
    const qr = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function gr(FF, LF) {
      const [VF] = (0, EF.useState)(wr.j), [UF, ZF] = (0, EF.useState)(!1);
      VF && LF && !UF && ZF(!0),
        function(FF) {
          const LF = (0, RF.D)(),
            VF = FF && !LF;
          (0, EF.useEffect)((() => {
            if (!VF) return;
            let FF = null,
              LF = null,
              EF = null;
            const UF = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Rr.getBillingClient)().purchaseUnderWay,
              ZF = () => {
                var yF;
                null === (yF = EF) || void 0 === yF || yF(), EF = null, null !== FF && (clearTimeout(FF), FF = null), null !== LF && (clearTimeout(LF), LF = null)
              },
              pF = () => {
                (0, ar.l)(!1), (0, ar.j)(!1), ZF(), FF = setTimeout((() => {
                  FF = null, EF = (0, dH.i)((() => {
                    EF = null, UF() ? pF() : ((0, ar.l)(!0), LF = setTimeout((() => {
                      LF = null, EF = (0, dH.i)((() => {
                        EF = null, UF() ? pF() : (0, ar.j)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => yF(7212))).then((FF => {
                      FF.startBackgroundGameSetup()
                    }), (FF => {
                      console.warn("Background game setup: its chunk failed to load", FF)
                    })))
                  }))
                }), 2e3)
              };
            for (const yF of qr) window.addEventListener(yF, pF, {
              capture: !0,
              passive: !0
            });
            return pF(), () => {
              for (const FF of qr) window.removeEventListener(FF, pF, {
                capture: !0
              });
              ZF(), (0, ar.l)(!1), (0, ar.j)(!1)
            }
          }), [VF])
        }(VF && UF && FF)
    }
    var fr = yF(3239),
      tr = yF(5218),
      Xr = yF(5236),
      kr = yF(5263),
      Pr = yF(5272);

    function nr(FF) {
      let {
        giftRecipient: LF,
        selfName: yF,
        inputRef: EF,
        pickerRef: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), ZF = (0, Pr.g)(), {
        suggestions: pF,
        loaded: uF
      } = (0, Pr.k)({
        selfName: yF,
        max: ZF ? void 0 : 0
      }), {
        query: NF,
        via: rF,
        recipient: AF,
        recipientCosmetics: CF
      } = LF, JF = NF.trim().toLowerCase(), GF = "search" !== rF && JF ? pF.find((FF => FF.name.toLowerCase() === JF)) : void 0, eF = "" !== JF && !GF, {
        showPicker: bF,
        showChooseFriendLink: vF,
        typeNameInstead: QF,
        chooseFriendInstead: MF
      } = (0, Pr.f)({
        pickerOn: ZF,
        suggestions: pF,
        loaded: uF,
        typedName: eF,
        friendChosen: void 0 !== GF,
        inputRef: EF
      }), wF = (0, py.jsx)(Xr.d, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: UF("socialBar:enterPlayerName"),
        giftRecipient: LF,
        inputRef: EF,
        text: NF
      });
      return ZF ? bF ? (0, py.jsx)(kr.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: VF,
        suggestions: pF,
        loaded: uF,
        chosenName: null !== (aF = null === GF || void 0 === GF ? void 0 : GF.name) && void 0 !== aF ? aF : null,
        chosenCosmetics: GF ? CF : null,
        pending: void 0 !== GF && "pending" === AF.status,
        onChoose: FF => {
          "gift" !== (0, vr.j)(NF) && (0, WF.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), LF.choose(FF.name, FF.kind)
        },
        onTypeNameInstead: QF
      }) : (0, py.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [wF, vF && (0, py.jsx)(kr.d, {
          onClick: () => {
            MF(), eF && LF.clear()
          }
        })]
      }) : wF;
      var aF
    }
    var Ir = yF(5194),
      Dr = yF(4978),
      Wr = yF(2069),
      Kr = yF(6541),
      cr = yF(6056),
      mr = yF(5668);

    function hr(FF) {
      let {
        wearer: LF
      } = FF;
      return (0, py.jsx)(mr.c, {
        className: "HyperRankShowcase",
        wearer: LF,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var zr = yF(5168),
      Br = yF(3245);
    const or = yF.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function sr() {
      (0, Br.h)(or, {
        lowPriority: !1
      })
    }

    function Sr() {
      const {
        t: FF
      } = (0, HF.H)(), [LF, yF] = (0, EF.useState)("starting"), VF = (0, EF.useRef)(null), UF = (0, zE.c)(), ZF = (0, EF.useRef)(null), pF = (0, EF.useCallback)((() => {
        const FF = VF.current;
        null !== FF.error && FF.load();
        const LF = FF.play();
        ZF.current = LF, LF.catch((FF => {
          (0, Kr.e)("Failed to play Super Rank video", FF), UF.current && ZF.current === LF && yF("failed")
        }))
      }), [UF]);
      return (0, EF.useEffect)((() => {
        const FF = VF.current;
        let LF;

        function yF() {
          clearTimeout(LF), LF = setTimeout(pF, 3e3)
        }
        return pF(), FF.addEventListener("ended", yF), () => {
          clearTimeout(LF), FF.removeEventListener("ended", yF)
        }
      }), [pF]), (0, py.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, py.jsx)("video", {
          ref: VF,
          src: `${UL.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: or,
          muted: !0,
          playsInline: !0,
          controls: "playing" === LF,
          onPlaying: () => {
            yF("playing")
          },
          onError: () => {
            yF("failed")
          }
        }), ("failed" === LF || "loading" === LF) && (0, py.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, py.jsx)(Fy.d, {
            ariaLabel: FF("general:play"),
            loading: "loading" === LF,
            onClick: () => {
              yF("loading"), pF()
            },
            touchPressOn: "pointerup",
            children: (0, py.jsx)(Ly.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function lr(FF) {
      let {
        tierId: LF,
        wearer: yF,
        onBack: EF,
        cta: VF,
        recipient: UF,
        afterCta: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = "hyper" === (0, fy.k)(LF).look;
      return (0, py.jsxs)("div", {
        className: NE()("StoreSuperRankDetail", {
          StoreHyperRankDetail: uF
        }),
        children: [(0, py.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, py.jsx)(Fy.c, {
            className: "StoreDetailBackButton",
            onClick: EF,
            padBack: !0,
            showPress: !0,
            children: pF("general:back")
          }), (0, py.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, py.jsx)(fy.c, {
              tierId: LF
            })
          }), UF]
        }), (0, py.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [uF && (0, py.jsx)(hr, {
            wearer: yF
          }), !uF && (0, py.jsx)(Sr, {}), (0, py.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [uF && (0, py.jsx)(zr.d, {}), !uF && (0, py.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, py.jsx)(cr.e, {
                tierId: LF
              })
            }), (0, py.jsxs)("div", {
              className: "StoreTileActions",
              children: [VF, ZF]
            })]
          })]
        })]
      })
    }
    const Or = (0, EF.createContext)(!1);
    var jr = yF(4989);

    function Yr() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, py.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, py.jsxs)("li", {
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), (0, py.jsx)(Ir.g, {
            text: FF("store:colourfulNames")
          })]
        }), (0, py.jsxs)("li", {
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), FF("store:perkCapes")]
        }), (0, py.jsxs)("li", {
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), FF("store:perkNoAdverts")]
        }), (0, py.jsxs)("li", {
          children: [(0, py.jsx)(Ly.b, {
            name: "check"
          }), FF("store:perkFriends", {
            count: (0, ky.b)(["super"])
          })]
        })]
      })
    }

    function xr(FF, LF) {
      return 1 === LF ? FF("store:oneDayLeft") : FF("store:daysLeft", {
        days: LF
      })
    }

    function Tr(FF) {
      let {
        daysLeft: LF,
        totalDays: yF,
        urgent: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), UF = yF > 0 ? Math.min(1, Math.max(.03, LF / yF)) : 1;
      return (0, py.jsxs)("div", {
        className: NE()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: EF
        }),
        children: [(0, py.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: xr(VF, LF)
        }), (0, py.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, py.jsx)("i", {
            style: {
              width: 100 * UF + "%"
            }
          })
        })]
      })
    }

    function ir(FF) {
      var LF;
      let {
        state: yF,
        urgent: VF,
        daysLeft: UF,
        totalDays: ZF,
        recipientHasSuperRank: pF,
        busy: uF,
        highlight: NF,
        onOpen: rF,
        onAct: AF,
        onNeedRecipient: CF,
        wearer: JF,
        live: GF,
        portrait: eF,
        half: bF = !1
      } = FF;
      const {
        t: vF
      } = (0, HF.H)(), QF = Date.now(), MF = (0, fy.s)(QF), wF = "hyper" === MF.look, aF = wF ? void 0 : sr, RF = (0, Ir.l)(yF), qF = (0, fy.t)(QF), {
        days: gF
      } = qF.product, fF = vF("store:recipientHasSuperRank", {
        giftDays: gF
      }), tF = null === (LF = ZE("subscribed" === yF)) || void 0 === LF ? void 0 : LF.text, XF = wF && !RF && "subscribed" !== yF && "pending" !== yF && (0, dy.subscriptionsSold)(), [kF, PF] = (0, EF.useState)(!0), [nF, IF] = (0, EF.useState)(!1), DF = (0, EF.useContext)(Or), WF = (0, EF.useRef)(null);
      return (0, jr.d)(WF), (0, py.jsx)(AE.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: NE()("StoreTile StoreSuperRankTile", {
          StoreTileGift: RF,
          BoxLiftByOffset: RF,
          StoreSuperRankTileUrgent: "recharge" === yF && VF,
          StoreSuperRankTileWithChip: pF,
          StoreSuperRankTileGiftReady: "gift" === yF,
          StoreHyperRankTile: wF,
          StoreHyperRankTileHalf: bF,
          StoreHyperRankTileWeekly: XF && nF
        }),
        ...(0, Ir.k)(vF(MF.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: aF,
        onFocus: aF,
        onClick: rF,
        children: (0, py.jsxs)("div", {
          className: "StoreTileClip",
          children: [wF && (0, py.jsx)(mr.c, {
            className: "StoreHyperRankTileStage",
            wearer: JF,
            active: GF && !DF,
            turnable: !0
          }), !wF && (0, py.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${MF.artUrl})`
            }
          }), RF && (0, py.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, py.jsxs)("div", {
            className: "StoreTileContent",
            children: [pF && (0, py.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: fF,
              children: fF
            }), (0, py.jsx)("div", {
              ref: WF,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, py.jsx)(fy.c, {
                tierId: (0, ty.g)(QF).id
              })
            }), RF && (0, py.jsx)("div", {
              className: "StoreTilePitch",
              children: vF("store:giftPitch", {
                days: gF
              })
            }), "recharge" === yF && (0, py.jsx)(Tr, {
              daysLeft: UF,
              totalDays: ZF,
              urgent: VF
            }), tF && (0, py.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, py.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: tF
              })
            }), wF && (0, py.jsx)(zr.h, {
              portrait: eF,
              summary: bF
            }), !wF && (0, py.jsx)(Yr, {}), (0, py.jsxs)("div", {
              className: "StoreTileActions",
              children: [XF && (0, py.jsx)(uE.d, {
                onOfferedChange: PF,
                onWeeklyShownChange: IF
              }), (0, Wr.e)(qF.product.tierId, QF) && (0, py.jsx)(Ir.j, {
                state: yF,
                item: "superRank",
                price: qF.price,
                busy: uF,
                highlight: NF,
                quiet: XF && kF,
                onAct: AF,
                onNeedRecipient: CF
              }), "needsRecipient" === yF && (0, py.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: vF("store:pickRecipientFirst")
              }), "recharge" === yF && VF && (0, py.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === UF ? vF("store:endsInOneDay") : vF("store:endsInDays", {
                  days: UF
                })
              })]
            })]
          })]
        })
      })
    }
    var dr = yF(2049),
      FA = yF(1317),
      LA = yF(5120),
      yA = yF(1952),
      EA = yF(2063),
      VA = yF(39377);

    function UA(FF) {
      let {
        character: LF,
        drawn: yF,
        onDrawn: VF
      } = FF;
      const UF = (0, EF.useRef)(null);
      if ((0, EF.useContext)(Or)) return null;
      const ZF = (0, VA.d)(LF);
      return (0, py.jsx)("div", {
        className: NE()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: yF
        }),
        children: (0, py.jsx)(MN.b, {
          ref: UF,
          framing: "store",
          turntableFromYaw: yF ? ZF.yaw : null,
          loadingCover: yF,
          onReady: () => {
            var FF, yF;
            null === (FF = UF.current) || void 0 === FF || FF.setOrbit(ZF), null === (yF = UF.current) || void 0 === yF || yF.setAllCosmetics(EA.b[LF].cosmetics)
          },
          onDrawn: VF
        })
      })
    }
    var ZA = yF(4942),
      pA = yF(4951),
      uA = yF(5131);
    const HA = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      NA = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function rA(FF) {
      var LF;
      let {
        tile: yF,
        seasonPass: VF,
        canGoLive: UF,
        live: ZF,
        busy: pF,
        highlight: uF,
        onLiveStart: NF,
        onLiveEnd: rF,
        onOpen: AF,
        onAct: CF,
        onNeedRecipient: JF
      } = FF;
      const {
        t: GF
      } = (0, HF.H)(), {
        pack: eF,
        state: bF
      } = yF, vF = rr.b[eF], QF = (0, rr.d)(eF), MF = (0, fr.m)(eF), wF = Gr.l[MF], aF = NA.has(MF), {
        tier: RF
      } = vF, qF = (0, pA.i)(eF), gF = "legendary" === RF || "mythic" === RF || "ultra" === RF, fF = (0, EF.useRef)(null);
      (0, yA.e)(fF, "epic" === RF || gF || aF);
      const [tF, XF] = (0, EF.useState)(!1);
      return !ZF && tF && XF(!1), (0, py.jsx)(AE.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: fF,
        className: NE()("StoreCharacterCard", HA[RF], {
          StoreCharacterCardOwned: "owned" === bF || "recipientOwns" === bF,
          StoreCharacterCardGift: (0, Ir.l)(bF),
          BoxLiftByOffset: (0, Ir.l)(bF),
          StoreCharacterCardItem: void 0 === QF
        }),
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || !UF || ZF || void 0 === QF || NF()
        },
        onPointerLeave: rF,
        children: (0, py.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, py.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: wF && (0, py.jsx)(wF, {
              simple: !0
            })
          }), gF && (0, py.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, py.jsxs)(ey.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, dr.d)({
              kind: "pack",
              pack: eF
            }, Date.now()),
            "data-store-item": eF,
            onClick: FF => {
              (0, FA.c)(FF) && (FF.preventDefault(), AF())
            },
            children: [(0, py.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, py.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, py.jsx)("div", {
                className: NE()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: tF
                }),
                style: {
                  backgroundImage: `url(${(0,fr.w)(eF)})`
                }
              }), ZF && void 0 !== QF && (0, py.jsx)(UA, {
                character: QF,
                drawn: tF,
                onDrawn: () => {
                  XF(!0)
                }
              })]
            }), (0, py.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (LF = vF.displayName) && void 0 !== LF ? LF : eF
            }), (0, py.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, py.jsx)(ZA.b, {
                tier: RF
              }), qF.length > 0 && (0, py.jsx)("span", {
                className: NE()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: qF.length > 1
                }),
                children: qF.map((FF => {
                  let {
                    icon: LF,
                    label: yF
                  } = FF;
                  return (0, py.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, py.jsx)(Ly.b, {
                      name: LF,
                      className: "StoreCharacterAnimatedIcon"
                    }), yF]
                  }, LF)
                }))
              }), null !== VF && (0, LA.K)(VF, eF) && (0, py.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: GF("store:inBlockPass", {
                  emoji: VF.emoji
                })
              })]
            })]
          }), (0, py.jsx)("div", {
            className: "StoreCharacterScrim"
          }), aF && (0, py.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, py.jsx)(zN, {})
          }), (0, py.jsx)(pA.e, {
            labels: qF,
            iconOnly: !0,
            className: NE()({
              PackAnimationBadgesBelowOwned: "owned" === bF
            })
          }), "owned" === bF && (0, py.jsx)("span", {
            className: "StoreCharacterOwned",
            title: GF("general:owned"),
            "aria-label": GF("general:owned"),
            children: (0, py.jsx)(Ly.b, {
              name: "check"
            })
          }), (0, py.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, py.jsx)(Ir.j, {
              state: bF,
              item: eF,
              price: (0, Ar.g)(eF),
              busy: pF,
              highlight: uF,
              onAct: CF,
              onNeedRecipient: JF
            })
          })]
        })
      })
    }

    function AA(FF) {
      let {
        tiles: LF,
        busy: yF,
        highlightItem: VF,
        onOpen: UF,
        onAct: ZF,
        onNeedRecipient: pF,
        livePack: uF,
        setLivePack: HF
      } = FF;
      const [NF] = (0, EF.useState)(wr.j), rF = (0, uA.e)();
      return (0, py.jsx)("div", {
        className: "StoreCharacterGrid",
        children: LF.map((FF => (0, py.jsx)(rA, {
          tile: FF,
          seasonPass: rF,
          canGoLive: !NF,
          live: uF === FF.pack,
          busy: yF,
          highlight: VF === FF.pack,
          onLiveStart: () => {
            HF(FF.pack)
          },
          onLiveEnd: () => {
            HF((LF => LF === FF.pack ? null : LF))
          },
          onOpen: () => {
            UF(FF.pack)
          },
          onAct: () => {
            ZF(FF.pack)
          },
          onNeedRecipient: pF
        }, FF.pack)))
      })
    }
    const CA = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      JA = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var GA = yF(761);
    const eA = new URLSearchParams(window.location.search).has("storeFeatured"),
      bA = eA || "featured" === GA.e.store_featured_v1;
    var vA = yF(39385),
      QA = yF(10021),
      MA = yF(10037),
      wA = yF(10013),
      aA = yF(4188);
    const RA = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function qA(FF) {
      let {
        count: LF,
        lit: yF = LF
      } = FF;
      const EF = RA[Math.min(LF, 10) - 1];
      let VF = 0;
      return (0, py.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": EF.length,
          "--clusterWidest": Math.max(...EF)
        },
        "aria-hidden": !0,
        children: EF.map(((FF, LF) => (0, py.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: FF
          }, (() => {
            const FF = VF++;
            return (0, py.jsx)("img", {
              className: NE()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: FF >= yF
              }),
              style: {
                "--coreIndex": FF
              },
              src: aA.d,
              alt: "",
              draggable: !1
            }, FF)
          }))
        }, LF)))
      })
    }

    function gA() {
      return (0, py.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((FF, LF) => (0, py.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * LF + 22.5 + "deg"
          }
        }, LF)))
      })
    }
    var fA = yF(9980);

    function tA(FF) {
      let {
        cluster: LF,
        burstFrom: yF = null,
        children: EF
      } = FF;
      return (0, py.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, py.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, py.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== yF && performance.now() - yF < 1200 && (0, py.jsx)(gA, {}, yF), (0, py.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((FF, LF) => (0, py.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, LF)))
          }), LF]
        }), (0, py.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: EF
        })]
      })
    }

    function XA(FF, LF) {
      return yF => {
        let {
          game: EF,
          fewestCores: VF
        } = yF;
        return VF <= FF && !LF.some((FF => {
          let {
            schematicId: LF
          } = FF;
          return LF === EF.schematicId
        }))
      }
    }

    function kA(FF) {
      let {
        games: LF,
        joinable: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return 0 === LF.length ? null : (0, py.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, py.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: EF("memberCores:storeGames")
        }), (0, py.jsx)(fA.c, {
          games: LF,
          layout: "card",
          joinable: yF,
          analyticsValue: "game",
          onClick: JF.d
        })]
      })
    }

    function PA(FF) {
      var LF, yF;
      let {
        offer: {
          games: VF,
          levels: UF
        },
        active: ZF,
        waiting: pF,
        onSubscribed: uF,
        onNoneSold: NF
      } = FF;
      const {
        t: rF
      } = (0, HF.H)(), {
        plans: AF,
        loadFailed: CF,
        retry: JF,
        purchaseUnderWay: GF,
        subscribeHeld: eF,
        notice: bF,
        subscribePlan: vF
      } = (0, wE.c)(Cy.e), [QF, MF] = (0, EF.useState)(null), wF = 0 === (null === AF || void 0 === AF ? void 0 : AF.length) && null === bF;
      (0, EF.useEffect)((() => {
        wF && NF()
      }), [wF, NF]);
      const aF = null !== (LF = null === (yF = (0, QA.g)(AF, QF)) || void 0 === yF ? void 0 : yF.cores) && void 0 !== LF ? LF : UF[0];
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(tA, {
          cluster: (0, py.jsx)(qA, {
            count: aF
          }, aF),
          children: (0, ly.I)(aF)
        }), (0, py.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [CF && (0, py.jsx)(QA.f, {
            retry: JF
          }), !CF && (0, py.jsx)(QA.e, {
            plans: pF ? null : AF,
            loadingLevels: UF,
            EJ: {
              cores: QF,
              set: MF
            },
            actionLabel: FF => rF("payments:subscribe", {
              price: FF
            }),
            busy: GF,
            paymentPending: eF,
            notice: bF,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: FF => {
              vF(FF, "memberCores").then((FF => {
                "completed" === (null === FF || void 0 === FF ? void 0 : FF.kind) && uF()
              }))
            }
          })]
        }), (0, py.jsx)(kA, {
          games: VF,
          joinable: XA(aF, ZF)
        })]
      })
    }

    function nA(FF) {
      var LF, yF, VF;
      let {
        games: UF,
        mine: ZF,
        subscription: pF,
        awaitingCores: uF,
        arrivedAt: NF,
        canJoin: rF
      } = FF;
      const {
        t: AF
      } = (0, HF.H)(), CF = (0, wE.h)(pF), [GF, eF] = (0, EF.useState)(null), bF = null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.ownedCores) && void 0 !== LF ? LF : 0, vF = null !== (yF = null === ZF || void 0 === ZF ? void 0 : ZF.freeCores) && void 0 !== yF ? yF : 0, QF = bF > 0 && null !== GF && GF > bF && null !== CF && void 0 !== CF && CF.levels.includes(GF) ? GF : null, MF = null === QF ? 0 : QF - bF, wF = null !== (VF = null === ZF || void 0 === ZF ? void 0 : ZF.active) && void 0 !== VF ? VF : [], aF = (0, py.jsx)(kA, {
        games: UF,
        joinable: XA(vF + MF, wF)
      }, "games");
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsxs)(tA, {
          burstFrom: NF,
          cluster: (0, py.jsx)(qA, {
            count: null !== QF && void 0 !== QF ? QF : Math.max(bF, 1),
            lit: vF + MF
          }, `${bF}/${vF}/${QF}`),
          children: [null !== QF && (0, ly.I)(QF), null === QF && null !== ZF && bF > 0 && (0, py.jsx)(wA.c, {
            mine: ZF,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === bF && uF && AF("creatorPurchase:awaitingCores")]
        }), rF && aF, (0, py.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== CF && (0, py.jsx)(MA.b, {
            upgrading: CF,
            quiet: rF,
            EJ: {
              cores: GF,
              set: eF
            }
          }), (0, py.jsx)(Fy.e, {
            className: "StoreMemberCoresMine",
            to: RE.i,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: JF.d,
            children: AF("memberCores:title")
          })]
        }), !rF && aF]
      })
    }
    const IA = (0, EF.memo)((function(FF) {
      var LF, yF, VF, ZF;
      let {
        offer: pF,
        onNoneSold: uF
      } = FF;
      const {
        t: NF
      } = (0, HF.H)(), rF = (0, EF.useRef)(null);
      (0, yA.e)(rF);
      const {
        data: AF,
        failed: CF
      } = (0, QE.i)(), JF = function(FF) {
        const [LF, yF] = (0, EF.useState)(null), VF = (0, EF.useRef)(null);
        return (0, EF.useEffect)((() => {
          null === FF ? yF(null) : null !== VF.current && FF > VF.current && yF(performance.now()), VF.current = FF
        }), [FF]), LF
      }(null === AF ? null : AF.ownedCores), GF = (0, Oy.e)(ME.h, !0), {
        userContext: eF
      } = (0, UF.e)(), bF = (0, EF.useRef)(eF.whamm);
      bF.current = eF.whamm;
      const [vF, QF] = (0, EF.useState)(void 0), MF = vF === eF.whamm;
      (0, vA.c)({
        waiting: MF,
        store: QE.c,
        data: AF,
        arrived: FF => {
          var LF;
          return (null !== (LF = null === FF || void 0 === FF ? void 0 : FF.ownedCores) && void 0 !== LF ? LF : 0) > 0
        },
        onArrived: () => {
          QF(void 0)
        },
        onGaveUp: () => {
          QF(void 0)
        }
      });
      const wF = (null !== (LF = null === AF || void 0 === AF ? void 0 : AF.ownedCores) && void 0 !== LF ? LF : 0) > 0 || null !== GF.subscription || MF,
        aF = pF.games.some(XA(null !== (yF = null === AF || void 0 === AF ? void 0 : AF.freeCores) && void 0 !== yF ? yF : 0, null !== (VF = null === AF || void 0 === AF ? void 0 : AF.active) && void 0 !== VF ? VF : []));
      return (0, py.jsxs)(AE.d, {
        ref: rF,
        level: 3,
        size: "medium",
        surface: "content",
        className: NE()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: aF
        }),
        "data-store-item": "memberCores",
        children: [(0, py.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, py.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, py.jsx)(Ly.b, {
              name: "gamepad"
            }), NF("memberCores:stepJoin")]
          }), (0, py.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, py.jsx)(Ly.b, {
              name: "star"
            }), NF("memberCores:stepPerks")]
          })]
        }), !wF && (0, py.jsx)(PA, {
          offer: pF,
          active: null !== (ZF = null === AF || void 0 === AF ? void 0 : AF.active) && void 0 !== ZF ? ZF : [],
          waiting: !GF.loaded && !GF.loadFailed || null === AF && !CF,
          onSubscribed: () => {
            QF(bF.current), GF.reload()
          },
          onNoneSold: uF
        }), wF && (0, py.jsx)(nA, {
          games: pF.games,
          mine: AF,
          subscription: GF,
          awaitingCores: MF,
          arrivedAt: JF,
          canJoin: aF
        })]
      })
    }));
    var DA = yF(39387),
      WA = yF(4144),
      KA = yF(39393),
      cA = yF(4120),
      mA = yF(4131);

    function hA() {
      (0, mA.l)(), IE()
    }

    function zA() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, py.jsxs)(AE.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, py.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, py.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: KA.g,
            alt: "",
            draggable: !1
          }), (0, py.jsx)(Ly.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, py.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: FF("giftCard:subline")
        }), (0, py.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, py.jsxs)(Fy.i, {
            className: "GiftCardStoreTileBuy",
            onClick: cA.e,
            ariaLabel: FF("giftCard:storeTileBuyLabel"),
            children: [FF("general:buy"), " ", (0, py.jsx)(Ly.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, py.jsx)(Fy.R, {
            className: "GiftCardStoreTileRedeem",
            onClick: hA,
            children: FF("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var BA = yF(3241);

    function oA() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, fE.h)(), [yF, VF] = (0, EF.useState)(!1), UF = (0, EF.useCallback)((() => {
        VF(!0)
      }), []);
      return null === LF || yF ? null : (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(DA.b, {
          title: FF("memberCores:planName")
        }), (0, py.jsx)(IA, {
          offer: LF,
          onNoneSold: UF
        })]
      })
    }

    function sA(FF) {
      let {
        mountAtOnce: LF,
        children: yF
      } = FF;
      const VF = (0, EF.useRef)(null),
        [UF, ZF] = (0, EF.useState)(LF),
        pF = (0, RN.b)();
      return (0, EF.useLayoutEffect)((() => {
        const FF = VF.current;
        FF && FF.getBoundingClientRect().top < FF.parentElement.getBoundingClientRect().bottom && ZF(!0)
      }), []), UF || pF ? (0, py.jsx)(py.Fragment, {
        children: yF
      }) : (0, py.jsx)("div", {
        ref: VF
      })
    }

    function SA(FF) {
      const [LF, yF] = (0, EF.useState)(null), [VF, UF] = (0, EF.useState)(FF.hidden);
      VF !== FF.hidden && (UF(FF.hidden), FF.hidden || yF(null));
      const ZF = (0, RN.b)(),
        pF = (0, EF.useRef)(!1);
      return (ZF || FF.mountAtOnce || FF.hidden) && (pF.current = !0), pF.current ? (0, py.jsx)(Or.Provider, {
        value: FF.hidden,
        children: (0, py.jsx)(YA, {
          ...FF,
          livePack: LF,
          setLivePack: yF
        })
      }) : (0, py.jsx)(OA, {
        layout: FF.layout,
        portrait: FF.portrait,
        bundlesShown: null === FF.bundleGift || !(0, uF.isMobileApp)(),
        dailyDrop: !!FF.dailyDropTile,
        dealBanner: FF.dealBanner ? FF.dealPackCount : 0
      })
    }

    function lA(FF) {
      let {
        count: LF,
        className: yF
      } = FF;
      return (0, py.jsx)(py.Fragment, {
        children: Array.from({
          length: LF
        }, ((FF, LF) => (0, py.jsx)("div", {
          className: NE()("StoreSkeletonBlock", yF)
        }, LF)))
      })
    }

    function OA(FF) {
      let {
        layout: LF,
        portrait: yF,
        bundlesShown: EF,
        dailyDrop: VF,
        dealBanner: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), {
        packTiles: pF,
        featuredTiles: uF,
        otherCharacterTiles: NF,
        featuredBand: rF,
        rankHalf: AF
      } = jA(LF, yF), CF = EF ? (0, BA.e)().length : 0, JF = null !== LF.superRank && (0, py.jsx)("div", {
        className: NE()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, fy.s)(Date.now()).look,
          StoreSkeletonRankHalf: AF
        })
      }), GF = (0, py.jsx)(lA, {
        count: UF > 0 ? 1 : 0,
        className: NE()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: UF > 1
        })
      }), eF = (0, py.jsx)(lA, {
        count: CF,
        className: "StoreSkeletonBundle"
      });
      return (0, py.jsxs)(py.Fragment, {
        children: [(CF > 0 || VF || UF > 0) && (0, py.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!VF && GF, (CF > 0 || VF) && (0, py.jsxs)("div", {
            className: NE()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === CF
            }),
            children: [VF && (0, py.jsx)(lA, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), VF && UF > 0 && (0, py.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: GF
            }), CF > 0 && (0, py.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: eF
            })]
          })]
        }), JF && !AF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(DA.b, {
            title: ZF("store:rank")
          }), JF]
        }), rF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(DA.b, {
            title: ZF("store:featured")
          }), (0, py.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, py.jsxs)("div", {
              className: NE()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: AF
              }),
              style: {
                "--featuredCount": uF.length
              },
              children: [AF && JF, (0, py.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, py.jsx)(lA, {
                  count: uF.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), pF.length > 0 && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(DA.b, {
            title: ZF("store:bundles")
          }), (0, py.jsx)("div", {
            className: "StorePackGrid",
            children: (0, py.jsx)(lA, {
              count: pF.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, py.jsx)(DA.b, {
          title: ZF("store:characters")
        }), (0, py.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, py.jsx)(lA, {
            count: NF.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function jA(FF, LF) {
      const yF = FF.packs.filter((FF => void 0 === (0, rr.d)(FF.pack) && !(0, rr.h)(FF.pack))),
        EF = FF.packs.filter((FF => void 0 !== (0, rr.d)(FF.pack))),
        VF = FF.packs.filter((FF => (0, rr.h)(FF.pack))),
        {
          featured: UF,
          rest: ZF
        } = bA ? function(FF, LF) {
          const yF = new Map(FF.map((FF => [FF.pack, FF]))),
            EF = FF => FF.flatMap((FF => {
              const LF = yF.get(FF);
              return LF ? [LF] : []
            })),
            VF = EF(CA),
            UF = LF ? VF.slice(0, VF.length - VF.length % 2) : VF,
            ZF = new Set([...CA, ...JA]),
            pF = FF.filter((FF => !ZF.has(FF.pack)));
          return {
            featured: UF,
            rest: [...VF.slice(UF.length), ...EF(JA), ...pF]
          }
        }(EF, LF) : {
          featured: [],
          rest: EF
        },
        pF = UF.length > 0;
      return {
        packTiles: yF,
        itemTiles: VF,
        featuredTiles: UF,
        otherCharacterTiles: ZF,
        featuredBand: pF,
        rankHalf: pF && null !== FF.superRank && "hyper" === (0, fy.s)(Date.now()).look
      }
    }
    const YA = (0, EF.memo)(xA, ((FF, LF) => LF.hidden));

    function xA(FF) {
      let {
        layout: LF,
        livePack: yF,
        setLivePack: VF,
        mountAtOnce: UF,
        bundleGift: ZF,
        superRankTotalDays: pF,
        busy: uF,
        highlightItem: NF,
        onOpen: rF,
        onAct: AF,
        onNeedRecipient: CF,
        dailyDropTile: JF,
        dealBanner: GF,
        rankWearer: eF,
        portrait: bF,
        memberCoresShown: vF
      } = FF;
      const {
        t: QF
      } = (0, HF.H)(), MF = (0, WA.h)(), {
        packTiles: wF,
        itemTiles: aF,
        featuredTiles: RF,
        otherCharacterTiles: qF,
        featuredBand: gF,
        rankHalf: fF
      } = jA(LF, bF);
      (0, EF.useEffect)((() => {
        !eA && (0, GA.k)("store_featured_v1") && (0, GA.o)("store_featured_v1")
      }), []);
      const tF = null === yF,
        XF = null !== LF.superRank && (0, py.jsx)(ir, {
          state: LF.superRank.state,
          urgent: LF.superRank.urgent,
          daysLeft: LF.superRankDaysLeft,
          totalDays: pF,
          recipientHasSuperRank: LF.recipientHasSuperRank,
          wearer: eF,
          live: tF,
          portrait: bF,
          half: fF,
          busy: uF,
          highlight: "superRank" === NF,
          onOpen: () => {
            rF("superRank")
          },
          onAct: () => {
            AF("superRank")
          },
          onNeedRecipient: CF
        });
      return (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)(Dr.d, {
          className: "StoreSuperGems",
          gift: ZF,
          highlightSku: NF,
          leadingTile: JF,
          afterLeadingTile: GF
        }), XF && !fF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(DA.b, {
            title: QF("store:rank")
          }), XF]
        }), gF && (0, py.jsxs)(py.Fragment, {
          children: [(0, py.jsx)(DA.b, {
            title: QF("store:featured")
          }), (0, py.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, py.jsxs)("div", {
              className: NE()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: fF
              }),
              style: {
                "--featuredCount": RF.length
              },
              children: [fF && XF, (0, py.jsx)(AA, {
                tiles: RF,
                busy: uF,
                highlightItem: NF,
                onOpen: rF,
                onAct: AF,
                onNeedRecipient: CF,
                livePack: yF,
                setLivePack: VF
              })]
            })
          })]
        }), (0, py.jsxs)(sA, {
          mountAtOnce: UF,
          children: [wF.length > 0 && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(DA.b, {
              title: QF("store:bundles")
            }), (0, py.jsx)("div", {
              className: "StorePackGrid",
              children: wF.map((FF => (0, py.jsx)(Ir.d, {
                pack: FF.pack,
                state: FF.state,
                busy: uF,
                onOpen: () => {
                  rF(FF.pack)
                },
                onAct: () => {
                  AF(FF.pack)
                },
                onNeedRecipient: CF
              }, FF.pack)))
            })]
          }), (0, py.jsxs)(sA, {
            mountAtOnce: UF,
            children: [(0, py.jsx)(DA.b, {
              title: QF("store:characters")
            }), (0, py.jsx)(AA, {
              tiles: qF,
              busy: uF,
              highlightItem: NF,
              onOpen: rF,
              onAct: AF,
              onNeedRecipient: CF,
              livePack: yF,
              setLivePack: VF
            }), aF.length > 0 && (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)(DA.b, {
                title: QF("store:premiumItems")
              }), (0, py.jsx)(AA, {
                tiles: aF,
                busy: uF,
                highlightItem: NF,
                onOpen: rF,
                onAct: AF,
                onNeedRecipient: CF,
                livePack: yF,
                setLivePack: VF
              })]
            }), MF && (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)(DA.b, {
                title: QF("giftCard:storeTileTitle")
              }), (0, py.jsx)(zA, {})]
            }), vF && (0, py.jsx)(oA, {})]
          })]
        })]
      })
    }
    var TA = yF(38893),
      iA = yF(4129);

    function dA(FF) {
      let {
        giftName: LF,
        onChooseRecipient: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return LF ? (0, py.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: EF("store:giftFor", {
          name: LF
        }),
        children: [vr.b, " ", EF("store:giftFor", {
          name: LF
        })]
      }) : (0, py.jsxs)("div", {
        ...(0, Fy.cb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: yF,
        children: [vr.b, " ", EF("store:chooseRecipient")]
      })
    }

    function FC(FF) {
      return (0, ty.c)(Date.now()) ? (0, py.jsx)(yC, {
        ...FF
      }) : (0, py.jsx)(LC, {
        ...FF
      })
    }

    function LC(FF) {
      let {
        state: LF,
        wearer: yF,
        mode: EF,
        giftName: VF,
        busy: UF,
        highlight: ZF,
        purchaseError: pF,
        onBack: uF,
        onChooseRecipient: NF,
        onAct: rF
      } = FF;
      const {
        t: AF
      } = (0, HF.H)(), CF = ZE("gift" !== EF);
      return (0, py.jsx)(lr, {
        tierId: gy.v.id,
        wearer: yF,
        onBack: uF,
        recipient: "gift" === EF && (0, py.jsx)(dA, {
          giftName: VF,
          onChooseRecipient: NF
        }),
        cta: (0, py.jsx)(Ir.j, {
          state: LF,
          item: "superRank",
          price: (0, fy.t)(Date.now()).price,
          busy: UF,
          highlight: ZF,
          onAct: rF,
          onNeedRecipient: NF
        }),
        afterCta: (0, py.jsxs)(py.Fragment, {
          children: [CF && (0, py.jsx)("span", {
            className: "StoreTileNote",
            children: CF.text
          }), (null === CF || void 0 === CF ? void 0 : CF.manageUrl) && (0, py.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: CF.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: FF => {
              (0, iA.f)(FF, CF.manageUrl)
            },
            children: AF("payments:manageSubscription")
          }), pF && (0, py.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: AF(pF)
          })]
        })
      })
    }

    function yC(FF) {
      let {
        state: LF,
        daysLeft: yF,
        wearer: VF,
        mode: UF,
        giftName: ZF,
        busy: pF,
        highlight: uF,
        purchaseError: NF,
        onBack: rF,
        onChooseRecipient: AF,
        onAct: CF
      } = FF;
      const {
        t: JF
      } = (0, HF.H)(), GF = Date.now(), eF = "gift" !== UF, bF = eF && "subscribed" === LF, vF = eF && !bF && "pending" !== LF && (0, dy.subscriptionsSold)(), [QF, MF] = (0, EF.useState)(!0);
      return (0, py.jsx)(lr, {
        tierId: gy.f.id,
        wearer: VF,
        onBack: rF,
        recipient: !eF && (0, py.jsx)(dA, {
          giftName: ZF,
          onChooseRecipient: AF
        }),
        cta: (0, py.jsxs)(py.Fragment, {
          children: ["recharge" === LF && yF > 0 && (0, py.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: xr(JF, yF)
          }), vF && (0, py.jsx)(uE.d, {
            onOfferedChange: MF,
            prefetch: !0
          }), eF && (0, py.jsx)(Yy, {}), !bF && (0, Wr.e)(gy.f.id, GF) && (0, py.jsx)(Ir.j, {
            state: LF,
            item: "superRank",
            price: (0, fy.t)(GF).price,
            busy: pF,
            highlight: uF,
            quiet: vF && QF,
            onAct: CF,
            onNeedRecipient: AF
          })]
        }),
        afterCta: NF && (0, py.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: JF(NF)
        })
      })
    }
    var EC = yF(4870);
    var VC = yF(4606);

    function UC(FF) {
      let {
        state: LF,
        view: yF,
        claiming: VF,
        onOpen: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), pF = (0, EF.useRef)(null), uF = "ready" === yF.kind;
      return (0, yA.e)(pF, uF), (0, py.jsxs)(AE.d, {
        level: 3,
        ref: pF,
        className: NE()("DailyDropTile", {
          DailyDropTileReady: uF
        }),
        children: [uF && (0, py.jsx)(Hp.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, py.jsx)("div", {
          className: "DailyDropTileTitle",
          children: ZF("dailyDrop:name")
        }), (0, py.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, py.jsx)(VC.b, {
            className: "DailyDropTileBlock"
          }), (0, py.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, py.jsx)("span", {
              children: ZF("dailyDrop:basicItems")
            }), " ", (0, py.jsx)("span", {
              children: ZF("dailyDrop:collected", {
                count: LF.collected.length,
                total: LF.total
              })
            })]
          })]
        }), "ready" === yF.kind && (0, py.jsx)(Fy.i, {
          className: "DailyDropTileOpen",
          onClick: UF,
          loading: VF,
          children: ZF("dailyDrop:open")
        }), "waiting" === yF.kind && (0, py.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: ZF("dailyDrop:nextIn", {
            count: yF.hours
          })
        })]
      })
    }
    var ZC = yF(3302);
    const pC = Math.PI / 180;

    function uC(FF) {
      return FF / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function HC(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const EF = (FF / (2 * Math.PI / yF) % yF + yF) % yF;
      let VF = null,
        UF = 1 / 0;
      for (let ZF = 0; ZF < yF; ZF++) {
        if (!LF[ZF]) continue;
        const FF = Math.abs(ZF - EF),
          pF = Math.min(FF, yF - FF);
        pF < UF && (VF = ZF, UF = pF)
      }
      return VF
    }

    function NC(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const EF = HC(FF, LF, yF);
      if (null === EF) return FF;
      const VF = uC(EF, yF) - FF;
      return FF + VF - 2 * Math.PI * Math.round(VF / (2 * Math.PI))
    }
    const rC = 32;

    function AC(FF) {
      if (0 === FF.width || 0 === FF.height) return !0;
      const LF = document.createElement("canvas");
      LF.width = rC, LF.height = rC;
      const yF = LF.getContext("2d", {
        willReadFrequently: !0
      });
      if (!yF) return !0;
      yF.drawImage(FF, 0, 0, rC, rC);
      const {
        data: EF
      } = yF.getImageData(0, 0, rC, rC);
      for (let VF = 3; VF < EF.length; VF += 4)
        if (EF[VF] > 0) return !1;
      return !0
    }

    function CC(FF) {
      FF.width = 0, FF.height = 0
    }

    function JC() {
      return "hidden" === document.visibilityState
    }
    async function GC(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (JC() ? new Promise((FF => {
          const LF = () => {
            JC() || (document.removeEventListener("visibilitychange", LF), FF())
          };
          document.addEventListener("visibilitychange", LF)
        })) : Promise.resolve());
        const yF = Math.min(LF(), 1e3);
        if (yF <= 0) return null;
        const EF = await FF.captureFrame(yF);
        if (null !== EF || !JC()) return null !== EF && AC(EF) ? (CC(EF), null) : EF
      }
    }
    async function eC(FF, LF) {
      const yF = performance.now();
      let EF = 0,
        VF = JC() ? yF : null;
      const UF = () => {
          JC() ? VF ??= performance.now() : null !== VF && (EF += performance.now() - VF, VF = null)
        },
        ZF = () => {
          const FF = performance.now();
          return 3e3 - (FF - yF - EF - (null === VF ? 0 : FF - VF))
        };
      document.addEventListener("visibilitychange", UF);
      try {
        let yF = await GC(FF);
        for (; null === yF && LF() && ZF() > 0;) yF = await GC(FF, ZF);
        return yF
      } finally {
        document.removeEventListener("visibilitychange", UF)
      }
    }

    function bC(FF) {
      let {
        cosmetics: LF
      } = FF;
      return (0, py.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, py.jsx)(aN.b, {
          cosmetics: LF
        })
      })
    }

    function vC(FF) {
      let {
        worn: LF,
        SF: yF,
        lF: VF,
        prompting: UF,
        className: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = (0, EF.useRef)(null), [NF, rF] = (0, EF.useState)(null), [AF, CF] = (0, EF.useState)(!1), JF = (0, EF.useMemo)((() => ({
        ...LF,
        [yF]: VF
      })), [LF, yF, VF]), GF = (0, EF.useRef)([]), eF = (0, EF.useRef)(null), bF = (0, EF.useRef)(0), vF = (0, EF.useRef)(null), QF = (0, EF.useRef)(!0), MF = (0, EF.useCallback)((() => {
        const FF = eF.current,
          LF = GF.current,
          yF = HC(bF.current, LF),
          EF = null === yF ? null : LF[yF],
          VF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
        FF && EF && VF && (FF.width === EF.width && FF.height === EF.height || (FF.width = EF.width, FF.height = EF.height), VF.clearRect(0, 0, FF.width, FF.height), VF.drawImage(EF, 0, 0))
      }), []);
      async function wF(FF, LF) {
        const yF = performance.now(),
          EF = () => uF.current === FF;
        let VF = 0;
        for (const UF of function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const LF = [],
              yF = new Set;
            for (let EF = FF / 2; EF >= 1 && Number.isInteger(EF); EF /= 2)
              for (let VF = 0; VF < FF; VF += EF) yF.has(VF) || (yF.add(VF), LF.push(VF));
            for (let EF = 0; EF < FF; EF++) yF.has(EF) || LF.push(EF);
            return LF
          }()) {
          if (!EF()) break;
          FF.turnCamera(uC(UF));
          const yF = 0 === UF ? await eC(LF, EF) : await GC(LF);
          if (!EF()) {
            null !== yF && CC(yF);
            break
          }
          if (null !== yF) GF.current[UF] = yF, VF++, 0 === UF && rF("stills");
          else if (0 === UF) break
        }
        VF > 0 && console.info(`Lucky Skin Block's Before: ${VF} stills in ${Math.round(performance.now()-yF)} ms`)
      }

      function aF(FF) {
        var LF, yF;
        (null === (LF = vF.current) || void 0 === LF ? void 0 : LF.pointerId) === FF.pointerId && (vF.current = null, QF.current || (bF.current = NC(bF.current, GF.current), MF(), null === (yF = uF.current) || void 0 === yF || yF.turnCamera(bF.current)))
      }(0, EF.useEffect)((() => {
        "stills" === NF && MF()
      }), [NF, MF]), (0, EF.useEffect)((() => () => {
        for (const FF of GF.current) FF && CC(FF);
        GF.current = []
      }), []);
      const RF = UF,
        qF = RF ? {
          onPointerDown: FF => {
            null === vF.current && (FF.currentTarget.setPointerCapture(FF.pointerId), vF.current = {
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startTurn: bF.current
            })
          },
          onPointerMove: FF => {
            const LF = vF.current;
            var yF;
            null !== LF && LF.pointerId === FF.pointerId && (bF.current = LF.startTurn - (FF.clientX - LF.startX) * pC, MF(), QF.current || null === (yF = uF.current) || void 0 === yF || yF.turnCamera(bF.current))
          },
          onPointerUp: aF,
          onPointerCancel: aF
        } : {};
      return (0, py.jsxs)("div", {
        className: NE()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: RF
        }, ZF),
        children: [(0, py.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, py.jsxs)(AE.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...qF,
            children: ["stills" === NF && (0, py.jsx)("canvas", {
              ref: eF,
              className: "DailyDropRevealBeforeStill"
            }), "head" === NF && (0, py.jsx)(bC, {
              cosmetics: LF
            }), null === NF && (0, py.jsx)(zZ.d, {
              outfit: LF
            })]
          }), (0, py.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: pF("dailyDrop:before")
          })]
        }), (0, py.jsx)(Ly.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, py.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, py.jsxs)(AE.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, py.jsx)("div", {
              className: NE()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: AF
              }),
              children: (0, py.jsx)(MN.b, {
                ref: uF,
                loadingCover: !1,
                onReady: () => {
                  var FF, yF;
                  null === (FF = uF.current) || void 0 === FF || FF.resetCamera(), null === (yF = uF.current) || void 0 === yF || yF.setAllCosmetics(LF)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const FF = uF.current;
                      if (!FF) return;
                      const LF = FF.getDevTools();
                      try {
                        LF && await wF(FF, LF)
                      } catch (UF) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", UF)
                      } finally {
                        QF.current = !1
                      }
                      if (uF.current !== FF) return;
                      GF.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, wV.q)("daily_drop.before_head", "no_front_still"), rF("head")), null === vF.current && (bF.current = NC(bF.current, GF.current)), FF.turnCamera(bF.current), MF(), FF.updateCosmetic(yF, VF);
                      const EF = new Promise((FF => {
                        setTimeout(FF, 1e4)
                      }));
                      await Promise.race([FF.ensureReadyForCapture(yF), EF]).catch((FF => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", FF)
                      })), uF.current === FF && CF(!0)
                    }()
                  }))
                }
              })
            }), !AF && (0, py.jsx)(zZ.d, {
              outfit: JF
            }), (0, py.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...qF
            })]
          }), (0, py.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: pF("dailyDrop:after")
          })]
        })]
      })
    }
    const QC = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      MC = {
        opening: 900,
        shrinking: 700
      };

    function wC(FF) {
      let {
        drop: LF,
        onClose: yF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), {
        userContext: ZF
      } = (0, UF.e)(), {
        state: pF,
        view: uF
      } = (0, wV.y)(), [NF, rF] = (0, EF.useState)("closed"), [AF] = (0, EF.useState)((() => ({
        ...ZF.getPlayerCosmetics()
      }))), [GF] = (0, EF.useState)((() => (0, wV.h)(LF, AF))), [eF, vF] = (0, EF.useState)(!1), [QF, MF] = (0, EF.useState)(!1), [wF] = (0, EF.useState)((() => null === pF ? Promise.resolve(null) : gV(pF))), [aF, RF] = (0, EF.useState)(null), gF = (0, zE.c)(), {
        gameState: fF
      } = (0, CF.k)(["gameState"]);
      async function tF() {
        const FF = await wF;
        gF.current && (null === FF ? (yF(), async function(FF) {
          let LF = null;
          try {
            const yF = await qV();
            null === FF || FF.remindersOn || null !== qF.g.getItem(yF) || (LF = yF)
          } catch (EF) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", EF)
          }
          if (null === LF) return void await (0, aV.i)("dailyDrop");
          const yF = LF;
          await (0, aV.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              qF.g.setItem(yF, !0), tV(null)
            }
          })
        }(pF)) : ((0, aV.c)(), RF(FF), rF("remind")))
      }

      function XF(FF) {
        null !== aF && function(FF, LF) {
          qF.g.setItem(FF.askedKey, !0), (0, vV.i)(), (0, wV.q)("daily_drop.remind", LF ? "yes" : "no"), LF && tV(FF.requester)
        }(aF, FF), yF()
      }(0, EF.useEffect)((() => {
        (0, wV.q)("daily_drop.reveal_step", NF)
      }), [NF]), (0, EF.useEffect)((() => {
        const FF = MC[NF];
        if (void 0 === FF) return;
        const LF = setTimeout((() => {
          rF(QC[NF])
        }), FF);
        return () => {
          clearTimeout(LF)
        }
      }), [NF]);
      const kF = VF(`dailyDrop:kind_${GF.SF}`),
        PF = pF && VF("dailyDrop:collected", {
          count: pF.collected.length,
          total: pF.total
        }),
        nF = "revealed" === NF || "shrinking" === NF,
        IF = "equip" !== NF && "remind" !== NF;
      return (0, py.jsx)(TZ.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === NF ? () => {
          XF(!1)
        } : yF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, py.jsxs)(AE.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: NE()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === NF,
            DailyDropRevealShrinking: "shrinking" === NF,
            DailyDropRevealFiguresShown: "shrinking" === NF || "equip" === NF || "remind" === NF
          }),
          children: [(0, py.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, py.jsx)(vC, {
              className: "DailyDropRevealStageFigures",
              worn: AF,
              SF: GF.SF,
              lF: GF.lF,
              prompting: !IF
            }), ("closed" === NF || "opening" === NF) && (0, py.jsx)(VC.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === NF
            }), nF && (0, py.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, py.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,ZC.g)(GF.SF,GF.lF).previewTex}.png`,
                alt: kF,
                draggable: !1
              })
            })]
          }), IF && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, py.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: nF ? kF : VF("dailyDrop:name")
              }), "closed" === NF && (0, py.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: VF("dailyDrop:tapToOpen")
              }), "revealed" === NF && (0, py.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: VF("dailyDrop:tapToContinue")
              })]
            }), (0, py.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": VF("closed" === NF ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                rF(QC[NF])
              }
            })]
          }), "equip" === NF && (0, py.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, py.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: kF
            }), (0, py.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: VF("dailyDrop:equipQuestion")
            }), (0, py.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, py.jsx)(Fy.d, {
                className: "DailyDropRevealButton",
                disabled: eF,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, wV.q)("daily_drop.not_now", LF), tF()
                },
                children: VF("dailyDrop:notNow")
              }), (0, py.jsx)(Fy.d, {
                className: "DailyDropRevealButton",
                loading: eF,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, wV.q)("daily_drop.equip", LF), vF(!0), MF(!1);
                    try {
                      await (0, wV.f)(ZF, GF.SF, GF.lF)
                    } catch (FF) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", FF), vF(!1), void MF(!0)
                    }
                    await tF()
                  }()
                },
                children: VF("dailyDrop:equip")
              })]
            }), QF && (0, py.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: VF("dailyDrop:equipFailed")
            }), !(0, CF.e)(fF) && (0, py.jsxs)(kE.e, {
              disabled: eF,
              onClick: () => {
                var FF;
                (0, wV.q)("daily_drop.customise", LF), FF = GF.SF, (0, SZ.b)(), mV.j.Hr(jZ, FF), JF.e.openPage(bF.m.CUSTOMISATION), yF()
              },
              children: [VF("dailyDrop:customise"), " ", (0, py.jsx)(Ly.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), PF && (0, py.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [PF, "waiting" === (null === uF || void 0 === uF ? void 0 : uF.kind) && ` \xb7 ${VF("dailyDrop:nextInInline",{count:uF.hours})}`]
            })]
          }), "remind" === NF && (0, py.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, py.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: VF("dailyDrop:remindTitle")
            }), (0, py.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: VF("dailyDrop:remindSubtitle")
            }), (0, py.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, py.jsx)(Fy.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  XF(!1)
                },
                children: VF("dailyDrop:remindNo")
              }), (0, py.jsx)(Fy.i, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  XF(!0)
                },
                children: VF("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function aC() {
      return (0, hy.b)(nL.hb, null !== JL.appBridge.appHello && null === (0, dy.appHelloStore)())
    }

    function RC() {
      const {
        t: FF
      } = (0, HF.H)();
      return aC() ? (0, py.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: FF("dailyDrop:updateAppToBuy")
      }) : null
    }

    function qC(FF, LF) {
      const {
        t: yF
      } = (0, HF.H)(), VF = function(FF, LF) {
        const {
          state: yF,
          view: VF
        } = (0, wV.y)(), [UF, ZF] = (0, EF.useState)(!1), [pF, uF] = (0, EF.useState)(!1), [HF, NF] = (0, EF.useState)(null), rF = (0, EF.useRef)(null), AF = (0, EF.useRef)(!1), CF = LF && "ready" === (null === VF || void 0 === VF ? void 0 : VF.kind);
        (0, EF.useEffect)((() => {
          FF ? CF && !AF.current && (AF.current = !0, (0, wV.q)("daily_drop.shown", "tile")) : AF.current = !1
        }), [FF, CF]), (0, EF.useEffect)((() => {
          FF || (QF(), uF(!1))
        }), [FF]);
        const GF = FF && null === HF && !(0, wV.p)(VF);
        (0, EF.useEffect)((() => {
          GF && JF.e.openPage(bF.m.CUSTOMISATION)
        }), [GF]);
        const eF = (0, EF.useRef)(!1),
          vF = (0, EF.useRef)(FF);

        function QF() {
          null !== rF.current && (rF.current = null, NF(null))
        }
        return vF.current = FF, {
          state: yF,
          view: VF,
          claiming: UF,
          claimFailed: pF,
          reveal: HF,
          open: async function() {
            if (!eF.current) {
              eF.current = !0, ZF(!0), uF(!1);
              try {
                const {
                  state: FF,
                  drop: LF
                } = await (0, wV.d)();
                if (null === FF || null === LF) return;
                if (!vF.current) return;
                (0, wV.q)("daily_drop.open", LF), rF.current = {
                  state: FF,
                  drop: LF
                }, NF(rF.current)
              } catch (FF) {
                console.error("Failed to claim the Lucky Skin Block", FF), vF.current && uF(!0)
              } finally {
                eF.current = !1, ZF(!1)
              }
            }
          },
          closeReveal: QF
        }
      }(FF, LF);
      return {
        shown: (0, wV.p)(VF.view) || null !== VF.reveal,
        tile: VF.state && VF.view && (0, py.jsx)(UC, {
          state: VF.state,
          view: VF.view,
          claiming: VF.claiming,
          onOpen: VF.open
        }),
        claimFailed: VF.claimFailed && (0, py.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: yF("dailyDrop:claimFailed")
        }),
        reveal: VF.reveal && (0, py.jsx)(wC, {
          drop: VF.reveal.drop,
          onClose: VF.closeReveal
        })
      }
    }

    function gC(FF) {
      let {
        show: LF
      } = FF;
      const yF = qC(LF, LF);
      return (0, Ty.I)(LF && yF.shown, (0, Ty.J)(), (FF => {
        (0, wV.q)("daily_drop.store_only_open", FF)
      })), LF && yF.shown ? (0, py.jsx)(dL.c, {
        className: "Store",
        children: (0, py.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [yF.claimFailed, yF.tile && (0, py.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [yF.tile, (0, py.jsx)(RC, {})]
          }), yF.reveal]
        })
      }) : null
    }
    var fC = yF(2119),
      tC = yF(5438),
      XC = yF(6751),
      kC = yF(1583);

    function PC(FF) {
      let {
        close: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), [VF, UF] = (0, EF.useState)(!1), ZF = (pF = window.location.origin, uF = yF("giftCard:heading"), {
        link: `${pF}${fC.g}`,
        text: uF
      });
      var pF, uF;
      return (0, py.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, py.jsx)(kC.e, {
          children: yF("giftCardExitPrompt:title")
        }), (0, py.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: yF("giftCardExitPrompt:text")
        }), (0, py.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, py.jsxs)(Fy.i, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, cA.e)(), LF()
            },
            children: [yF("giftCardExitPrompt:view"), " ", (0, py.jsx)(Ly.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, py.jsx)(tC.b, {
            getLink: () => ZF.link,
            shareText: ZF.text,
            label: FF => FF ? (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)(Ly.b, {
                name: "up-from-bracket"
              }), " ", yF("giftCardExitPrompt:share")]
            }) : (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)(Ly.b, {
                name: "copy"
              }), " ", yF("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, py.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, py.jsx)(XC.e, {
            checked: VF,
            onChange: FF => {
              var LF;
              LF = FF.target.checked, UF(LF), (0, mA.q)(LF)
            }
          }), yF("giftCardExitPrompt:neverAgain")]
        }), (0, py.jsx)(Fy.I, {
          className: "GiftCardExitPromptCancel",
          onClick: LF,
          children: yF("general:cancel")
        })]
      })
    }

    function nC(FF) {
      const LF = (0, WA.h)(),
        yF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        if (FF) return void(yF.current = (0, mA.h)());
        const EF = yF.current;
        if (null === EF) return;
        yF.current = null;
        const VF = () => {
            var FF, LF;
            return "pause" === (null !== (FF = null === (LF = (0, GF.Q)(CF.b.get("menuStack"))) || void 0 === LF ? void 0 : LF.kind) && void 0 !== FF ? FF : "pause")
          },
          UF = () => (0, CF.e)(CF.b.get("gameState")),
          ZF = (0, mA.u)(Date.now());
        (0, mA.e)({
          giftCardsInStore: LF,
          menuClosed: VF(),
          inGame: UF(),
          idleVisit: (0, mA.v)(EF) && "giftCardRedeem" !== (0, Ty.h)(),
          ...(0, mA.m)(),
          today: ZF
        }) && function(FF) {
          if (!(0, dr.g)(window.location.pathname)) return void FF();
          let LF = 0;
          const yF = () => {
            LF++, (0, dr.g)(window.location.pathname) && LF < 60 ? requestAnimationFrame(yF) : ((0, dr.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(FF))
          };
          requestAnimationFrame(yF)
        }((() => {
          VF() && !UF() && (0, mA.m)().lastShownDay !== ZF && ((0, mA.r)(ZF), ny.NotificationProvider.showCustomPopup({
            body: FF => (0, py.jsx)(PC, {
              close: FF
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [FF])
    }
    var IC = yF(4616),
      DC = yF(4999),
      WC = yF(39424),
      KC = yF(39435);

    function cC(FF) {
      let {
        view: LF,
        highlight: yF,
        scrollSignal: VF,
        onScrolledIntoView: UF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), {
        purchaseUnderWay: pF,
        notice: uF,
        needsLogin: NF,
        buyPack: rF
      } = (0, KC.g)("banner");
      (0, IC.U)(LF.arm, "banner");
      const AF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        var FF;
        VF > 0 && (null === (FF = AF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }), UF())
      }), [VF]), (0, py.jsxs)(AE.d, {
        level: 3,
        size: "medium",
        ref: AF,
        className: "NewPlayerDealBanner",
        children: [(0, py.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, py.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: ZF("newPlayerDeal:title")
          }), (0, py.jsx)(WC.c, {
            endsAt: LF.endsAt
          })]
        }), (0, py.jsx)(WC.e, {
          view: LF,
          needsLogin: NF,
          busy: pF,
          highlight: yF,
          onBuy: FF => {
            rF(LF, FF)
          }
        }), (0, py.jsx)(DC.e, {
          notice: uF,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    yF(39429);
    var mC = yF(4619);

    function hC(FF) {
      let {
        wallet: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, py.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, py.jsx)("span", {
            children: EF("newPlayerDeal:giftable")
          }), (0, py.jsx)(gE.j, {
            amount: (0, Iy.getGiftableBalance)(LF)
          }), (0, py.jsx)("span", {
            children: EF("newPlayerDeal:ungiftable")
          }), (0, py.jsx)(gE.j, {
            amount: LF.ungiftable
          })]
        }), (0, py.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: EF("newPlayerDeal:ungiftableWhy")
        }), (0, py.jsx)(Fy.i, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: yF,
          children: EF("general:ok")
        })]
      })
    }

    function zC(FF) {
      ny.NotificationProvider.showCustomPopup({
        body: LF => (0, py.jsx)(hC, {
          wallet: FF,
          close: LF
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const BC = {
        kind: "board"
      },
      oC = {
        display: "none"
      };
    let sC = !1;
    (0, Ty.A)(TA.prefetchStoreOffers);
    const SC = (0, EF.memo)((function(FF) {
      var LF, yF;
      let {
        show: VF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), {
        userContext: pF
      } = (0, UF.e)(), uF = (0, dy.usePurchasesAllowed)(), NF = pF !== ZL.NULL_USER_CONTEXT, rF = (0, Qr.k)(pF, VF), [AF, GF] = (0, Nr.b)(), {
        pageTabs: eF
      } = (0, EF.useContext)(iL.g), {
        page: bF,
        urlMode: vF,
        goTo: QF
      } = (0, Mr.h)(), MF = function(FF) {
        return "superRank" === FF.kind ? "superRank" : "pack" === FF.kind ? FF.pack : null
      }(bF), {
        gameState: wF
      } = (0, CF.k)(["gameState"]), aF = (0, JF.i)(), RF = "landingPage" === wF;
      gr(VF && aF && RF, "pack" === bF.kind), (0, sy.j)(VF), nC(VF);
      const qF = (0, WA.h)();
      (0, EF.useEffect)((() => {
        aF && (0, TA.prefetchStoreOffers)(RF)
      }), [aF, RF]), (0, EF.useEffect)((() => {
        aF && !VF && RF && (0, fr.x)()
      }), [aF, VF, RF]);
      const [gF, fF] = (0, EF.useState)(0), tF = (0, EF.useRef)(0), [XF, kF] = (0, EF.useState)(null), [PF, nF] = (0, EF.useState)(null), [IF, DF] = (0, EF.useState)(null), [KF, cF] = (0, EF.useState)(null), [mF, hF] = (0, EF.useState)(0), zF = (0, EF.useRef)(null), BF = (0, EF.useRef)(null), [oF, sF] = (0, EF.useState)(!1), SF = (0, EF.useRef)(null), lF = (0, EF.useRef)(null), OF = (0, EF.useRef)(null), jF = (0, EF.useRef)(null), YF = (0, EF.useRef)(!1), xF = (0, Ty.J)(), TF = (0, EF.useRef)(0);

      function iF() {
        fF((FF => FF + 1))
      }(0, EF.useEffect)((() => {
        if (VF) {
          if (sC = !0, (0, Ty.l)(), xF && xF.seq !== TF.current) {
            var FF;
            TF.current = xF.seq, "loginResume" !== xF.source && (0, Ty.G)();
            const LF = (0, Ty.d)(xF);
            vF || QF(LF), cF(null !== (FF = xF.highlight) && void 0 !== FF ? FF : null);
            const yF = "newPlayerDeal" === xF.source || "loginResume" === xF.source && void 0 !== xF.highlight && (0, IC.g)(pF).includes(xF.highlight);
            hF((FF => yF ? FF + 1 : 0)), nF(null), "gift" === xF.mode && xF.giftRecipientName ? rF.choose(xF.giftRecipientName, "prefilled") : rF.clear(), "gift" !== xF.mode || xF.giftRecipientName || iF()
          }
        } else hF(0)
      }), [VF, xF]), (0, Ty.I)(VF, xF, (FF => {
        (0, WF.reportAnalyticsClick)({
          id: "store.open",
          value: FF
        })
      }));
      const dF = (0, IC.Q)(),
        FL = null !== KF && null === dF && null === (0, IC.h)((0, IC.c)(pF)) && (0, IC.g)(pF).includes(KF);
      (0, EF.useEffect)((() => {
        if (!KF) return;
        const FF = setTimeout((() => {
          cF(null)
        }), FL ? 15e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [KF, FL]), (0, EF.useLayoutEffect)((() => {
        if (!VF) return OF.current = null, void(jF.current = null);
        var FF, LF;
        if (MF) return OF.current = MF, void(null === (FF = BF.current) || void 0 === FF || null === (LF = FF.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === LF || LF.focus());
        const yF = zF.current;
        if (yF && OF.current) {
          const FF = jF.current;
          null !== FF && (yF.scrollTop = FF);
          const LF = yF.querySelector(`[data-store-item="${OF.current}"]`);
          if (LF) {
            const EF = LF.getBoundingClientRect(),
              VF = yF.getBoundingClientRect();
            LF.focus({
              preventScroll: null !== FF && EF.bottom > VF.top && EF.top < VF.bottom
            })
          }
          OF.current = null
        }
      }), [MF, VF]), (0, EF.useEffect)((() => {
        nF(null)
      }), [rF.query, MF]), (0, EF.useEffect)((() => {
        if (!IF) return;
        const FF = setTimeout((() => {
          DF(null)
        }), 8e3);
        return () => {
          clearTimeout(FF)
        }
      }), [IF]);
      const LL = pF.superRankInfo,
        yL = pF.getOwnedCosmeticPacks(),
        EL = (0, vr.j)(rF.query),
        VL = (0, vr.d)({
          mode: EL,
          playerKnown: NF,
          superRankInfo: LL,
          soldTierId: (0, fy.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: yL,
          packs: rr.p,
          recipient: rF.recipient
        }),
        UL = pF.isLoggedIn();
      (0, EF.useEffect)((() => {
        if (!UL || !VF) return;
        const FF = (0, IC.g)(pF),
          LF = (0, Ty.G)((LF => !0 !== LF.newPlayerDeal && !FF.includes(LF.item))),
          yF = LF && (0, vr.i)(LF, rr.p);
        LF && yF && ((0, WF.reportAnalyticsClick)({
          id: "store.login_resume",
          value: LF.item
        }), (0, Ty.p)(yF))
      }), [UL, VF]);
      const pL = VF && "gift" === EL,
        uL = (0, EF.useRef)(pL);
      uL.current = pL;
      const HL = "none" !== rF.recipient.status,
        NL = (0, EF.useRef)(!1);
      (0, EF.useEffect)((() => {
        pL ? HL && !NL.current && (NL.current = !0, async function(FF) {
          var LF;
          if ("gift" === (null === (LF = (0, mC.k)()) || void 0 === LF ? void 0 : LF.show)) return void zC(mC.c);
          const yF = await (0, Iy.getPremiumCurrencyWallet)();
          null !== yF && yF.ungiftable > 0 && FF() && zC(yF)
        }((() => uL.current))) : NL.current = !1
      }), [pL, HL]);
      const rL = (0, vr.m)({
        superRankDaysLeft: VL.superRankDaysLeft,
        openedThisSession: sC || VF,
        seenNewItems: (0, Ty.i)()
      });
      (0, EF.useEffect)((() => {
        (0, Ty.D)(rL)
      }), [rL]);
      const AL = "self" === EL,
        CL = qC(VF, VF && AL && "board" === bF.kind);
      if (!VF || !uF) return oF && sF(!1), null;
      const JL = GF > AF,
        GL = JL && AF <= 700,
        eL = !GL && GF <= 420,
        bL = "gift" === EL ? (0, vr.h)(rF.recipient) : null,
        vL = null !== XF,
        QL = "gift" === EL ? {
          name: bL,
          cosmetics: rF.recipientCosmetics,
          gift: !0
        } : {
          name: NF && pF.getPlayerName() || null,
          cosmetics: pF.getPlayerCosmetics(),
          gift: !1
        };

      function ML(FF, LF) {
        (0, WF.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${LF?"gift":"self"}:${FF}`
        }), LF && (rF.recordGift(LF.name, FF), wL(LF))
      }

      function wL(FF) {
        (0, Qr.h)({
          name: FF.name,
          cosmetics: FF.cosmetics
        }), QF(BC), DF((LF => {
          var yF;
          return {
            name: FF.name,
            seq: (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.seq) && void 0 !== yF ? yF : 0) + 1
          }
        }))
      }
      async function aL(FF) {
        var LF, yF;
        if (YF.current) return;
        nF(null), cF(null);
        const EF = "gift" === EL ? {
          name: (0, vr.h)(rF.recipient),
          cosmetics: rF.recipientCosmetics
        } : null;
        if (EF && !EF.name) return void iF();
        const VF = "superRank" === FF ? (0, fy.t)(Date.now()).id : (0, Ar.c)(FF),
          UF = (0, Ty.h)();
        YF.current = !0;
        const ZF = await (0, er.i)(VF, null !== (LF = null === EF || void 0 === EF ? void 0 : EF.name) && void 0 !== LF ? LF : null, Cy.i, UF);
        if (YF.current = !1, !ZF) return;
        kF(FF);
        const pF = await Iy.premiumCurrencyWalletStore.purchase(VF, null !== (yF = null === EF || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : null, ZF, UF);
        if (kF(null), pF) return pF === Cr.i.rankTierNotSold && (0, sy.c)(VF), void nF(pF);
        ML(FF, EF), EF ? (0, br.k)(ZF) : (0, EC.d)(VF)
      }
      const RL = NE()("Store", {
        StoreGift: "gift" === EL,
        StorePortrait: GL,
        StoreCompact: eL
      });
      let qL = null;
      if ("pack" === bF.kind) {
        const FF = bF.pack,
          LF = VL.packs.find((LF => LF.pack === FF)),
          yF = "error" === rF.recipient.status ? rF.recipient.error : null,
          EF = null !== PF && void 0 !== PF ? PF : yF;
        qL = (0, py.jsx)(dL.c, {
          ref: BF,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, py.jsx)(Gr.e, {
            pack: FF,
            onBack: () => {
              QF(BC)
            },
            onPurchased: () => {
              ML(FF, null)
            },
            giftCta: LF && (0, py.jsx)(Ir.j, {
              state: "gift" === EL ? LF.state : "needsRecipient",
              item: FF,
              price: (gL = FF, "superRank" === gL ? (0, fy.t)(Date.now()).price : (0, Ar.g)(gL)),
              busy: vL,
              onAct: () => {
                aL(FF)
              },
              onNeedRecipient: () => {
                SF.current ? SF.current.focus() : lF.current ? lF.current.open() : (QF(BC), iF())
              },
              highlight: KF === FF
            }),
            giftNote: EF && ZF(EF),
            recipientInput: (0, py.jsx)(nr, {
              giftRecipient: rF,
              selfName: NF ? pF.getPlayerName() : "",
              inputRef: SF,
              pickerRef: lF
            }),
            onBuyForYourself: rF.clear,
            ownedPacks: yL,
            startAsGift: "gift" === EL,
            highlightCta: KF === FF
          }, FF)
        })
      }
      var gL;
      "superRank" === bF.kind && null !== VL.superRank && (qL = (0, py.jsx)(dL.c, {
        ref: BF,
        className: NE()(RL, "StoreDetailView"),
        clearFoot: !0,
        children: (0, py.jsx)(FC, {
          state: VL.superRank.state,
          daysLeft: VL.superRankDaysLeft,
          wearer: QL,
          mode: EL,
          giftName: bL,
          busy: vL,
          highlight: "superRank" === KF,
          purchaseError: PF,
          onBack: () => {
            QF(BC)
          },
          onChooseRecipient: () => {
            QF(BC), iF()
          },
          onAct: () => {
            aL("superRank")
          }
        })
      }));
      const fL = null === qL;
      if (fL && !oF && sF(!0), !fL && !oF) return qL;
      const tL = (0, py.jsx)(tr.b, {
        selfName: NF ? pF.getPlayerName() : "",
        giftRecipient: rF,
        suggestionsVersion: null !== (LF = null === IF || void 0 === IF ? void 0 : IF.seq) && void 0 !== LF ? LF : 0,
        pulseSignal: fL ? gF : 0,
        focusedSignalRef: tF,
        disabled: vL || !NF,
        self: qF ? "menu" : "radio",
        onAskForName: iF
      });
      return (0, py.jsxs)(py.Fragment, {
        children: [qL, (0, py.jsx)(dL.c, {
          className: RL,
          style: fL ? void 0 : oC,
          children: (0, py.jsxs)("div", {
            ref: zF,
            className: "StoreScroller",
            onScroll: FF => {
              fL && (jF.current = FF.currentTarget.scrollTop)
            },
            children: [(JL || eF) && tL, !JL && !eF && fL && (0, py.jsx)(iL.e, {
              children: (0, py.jsx)("div", {
                className: NE()("StoreBarControls", {
                  StoreCompact: eL
                }),
                children: tL
              })
            }), IF && (0, py.jsxs)(AE.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                DF(null)
              },
              children: [(0, py.jsx)(Jr.b, {
                showSignal: IF.seq
              }), vr.b, " ", ZF("store:giftSent", {
                name: IF.name
              })]
            }, IF.seq), !IF && PF && (0, py.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: ZF(PF)
            }), AL && CL.claimFailed, (0, py.jsx)(SA, {
              layout: VL,
              hidden: !fL,
              mountAtOnce: null !== OF.current,
              bundleGift: "gift" === EL ? {
                recipientName: bL,
                lookingUp: "pending" === rF.recipient.status,
                busy: vL,
                onNeedRecipient: iF,
                onSent: FF => {
                  (0, WF.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), wL({
                    name: FF,
                    cosmetics: rF.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, vr.n)(LL),
              busy: vL,
              highlightItem: KF,
              onOpen: function(FF) {
                (0, WF.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: FF
                }), QF((0, Ty.g)(FF))
              },
              onAct: aL,
              onNeedRecipient: iF,
              dailyDropTile: AL && CL.tile,
              rankWearer: QL,
              portrait: GL,
              memberCoresShown: "self" === EL && RF,
              dealPackCount: null !== (yF = null === dF || void 0 === dF ? void 0 : dF.packs.length) && void 0 !== yF ? yF : 0,
              dealBanner: "self" === EL && null !== dF && (0, py.jsx)(cC, {
                view: dF,
                highlight: KF,
                scrollSignal: mF,
                onScrolledIntoView: () => {
                  hF(0)
                }
              })
            }), CL.reveal]
          })
        })]
      })
    }));
    var lC = yF(12701),
      OC = yF(5723),
      jC = yF(3113),
      YC = yF(4927),
      xC = yF(1803),
      TC = yF(5383),
      iC = yF(5651),
      dC = yF(5551);

    function FJ(FF) {
      let {
        children: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)();
      return (0, py.jsxs)(iC.e, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, py.jsx)(dC.f, {
          label: (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(Ly.b, {
              name: "user-group"
            }), " ", yF("socialBar:party")]
          })
        }), (0, py.jsx)(TC.d, {}), LF]
      })
    }
    var LJ = yF(5539),
      yJ = yF(5392),
      EJ = yF(5563),
      VJ = yF(5642),
      UJ = yF(5591),
      ZJ = yF(5415),
      pJ = yF(4150),
      uJ = yF(3052),
      HJ = yF(3155),
      NJ = yF(2698),
      rJ = yF(5533),
      AJ = yF(5526),
      CJ = yF(3216),
      JJ = yF(1221);

    function GJ(FF) {
      yE.e.removeFriendFromState(FF)
    }

    function eJ(FF) {
      let {
        friends: LF,
        loading: yF,
        followsLeader: EF,
        showHiddenLocationWarning: VF
      } = FF;
      const {
        t: ZF
      } = (0, HF.H)(), {
        userContext: pF
      } = (0, UF.e)();
      return (0, py.jsxs)(iC.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, py.jsx)(dC.f, {
          label: (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(Ly.b, {
              name: NJ.c
            }), " ", ZF("socialBar:friends")]
          }),
          meta: (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(dC.e, {
              count: LF.length
            }), LF.length >= (0, ky.b)(pF.getPlayerRanks()) && (0, py.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: ZF("socialBar:limitReached")
            })]
          })
        }), VF && (0, py.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, py.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, py.jsx)(Ly.b, {
              name: "info-circle"
            })
          }), (0, py.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: ZF("socialBar:locationIsHidden")
          })]
        }), yF && (0, py.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, py.jsx)(yy.c, {})
        }), !yF && 0 === LF.length && (0, py.jsx)(VJ.d, {
          icon: "user-plus",
          children: ZF("socialBar:noFriends")
        }), !yF && LF.length > 0 && (0, py.jsx)("div", {
          className: "PlayerRows",
          children: (0, py.jsx)(Fu.c, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [LF],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: LF.map(((FF, yF) => (0, py.jsx)(yJ.g, {
              playerSocialPreview: FF,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: GJ,
              zIndex: LF.length - yF,
              children: (0, py.jsx)(yJ.d, {
                friend: FF,
                followsLeader: EF,
                analyticsSurface: "social_menu"
              })
            }, `${FF.name}_${FF.isError}`)))
          })
        })]
      })
    }
    var bJ = yF(5513);

    function vJ(FF) {
      let {
        show: LF
      } = FF;
      return LF ? (0, py.jsx)(QJ, {}) : null
    }

    function QJ() {
      const {
        t: FF
      } = (0, HF.H)(), {
        followsLeader: LF,
        partyInformation: yF
      } = (0, jC.l)(), {
        loading: VF,
        friends: UF,
        requests: ZF,
        invites: pF,
        sameNetwork: uF
      } = (0, yE.l)(), {
        hideSocialLocationFrom: NF
      } = (0, CF.k)(["hideSocialLocationFrom"]), rF = JJ.h && (0, ky.h)(NF), [AF, JF] = (0, EF.useState)(CJ.m);
      (0, EF.useEffect)((() => {
        (0, CJ.e)()
      }), []);
      const GF = (0, YC.e)(),
        eF = ZF.map((FF => FF.name)),
        {
          state: bF,
          recentRequesters: vF
        } = (0, ZJ.h)(),
        QF = new Map([...("loaded" === bF.status ? bF.recentPlayers : []).map((FF => [FF.preview.name, FF])), ...vF.map((FF => [FF.name, FF]))]);
      return (0, py.jsx)(dL.c, {
        children: (0, py.jsx)("div", {
          className: "SocialMenu",
          ref: GF,
          children: (0, py.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, py.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, py.jsx)(FJ, {
                children: !(0, bJ.d)() && (0, py.jsx)(LJ.b, {
                  title: FF("socialBar:inviteFriendsToParty"),
                  players: (0, LJ.e)(UF, yF),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, py.jsxs)(iC.e, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, py.jsx)(dC.f, {
                  label: (0, py.jsxs)(py.Fragment, {
                    children: [(0, py.jsx)(Ly.b, {
                      name: "user-plus"
                    }), " ", FF("socialBar:addFriend")]
                  })
                }), (0, py.jsx)(AJ.e, {
                  analyticsValue: "social_menu"
                }), (0, py.jsx)(rJ.e, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), pF.length > 0 && (0, py.jsxs)(iC.e, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, py.jsx)(dC.f, {
                  label: (0, py.jsxs)(py.Fragment, {
                    children: [(0, py.jsx)(Ly.b, {
                      name: "bell"
                    }), " ", FF("socialBar:invites")]
                  }),
                  meta: (0, py.jsx)(dC.e, {
                    count: pF.length
                  })
                }), pF.map((LF => (0, py.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, py.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, py.jsx)(pJ.b, {
                      invite: LF
                    })
                  }), (0, py.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, py.jsx)(pJ.d, {
                      invite: LF
                    })
                  }), (0, py.jsx)(Fy.i, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, uJ.e)(LF)
                    },
                    analyticsClick: (0, uJ.f)(LF, !0, "social_menu"),
                    children: "playRequest" === LF.destination.kind ? FF("general:accept") : FF("general:join")
                  }), (0, py.jsx)(xC.e, {
                    tooltipInner: (0, py.jsx)(py.Fragment, {
                      children: FF("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, py.jsx)(Fy.e, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === AF || void 0 === AF ? void 0 : AF.kind) && AF.inviteId === LF.id,
                      onClick: () => {
                        yE.e.declineInvite(LF.id)
                      },
                      analyticsClick: (0, uJ.f)(LF, !1, "social_menu"),
                      children: (0, py.jsx)(Ly.b, {
                        name: "xmark"
                      })
                    })
                  })]
                }, LF.id)))]
              }), (0, py.jsxs)(iC.e, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, py.jsx)(dC.f, {
                  label: (0, py.jsxs)(py.Fragment, {
                    children: [(0, py.jsx)(Ly.b, {
                      name: NJ.e
                    }), " ", FF("socialBar:requests")]
                  }),
                  meta: (0, py.jsxs)(py.Fragment, {
                    children: [(0, py.jsx)(dC.e, {
                      count: ZF.length
                    }), ZF.length === ky.o && (0, py.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: FF("socialBar:limitReached")
                    })]
                  })
                }), VF && (0, py.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, py.jsx)(yy.c, {})
                }), !VF && 0 === ZF.length && (0, py.jsx)(VJ.d, {
                  icon: "user-check",
                  children: FF("socialBar:noFriendRequests")
                }), !VF && ZF.length > 0 && (0, py.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, py.jsx)(Fu.c, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [ZF],
                    children: ZF.map(((LF, yF) => {
                      const EF = QF.get(LF.name);
                      return (0, py.jsxs)(yJ.g, {
                        playerSocialPreview: LF,
                        zIndex: ZF.length - yF,
                        padDefaultFocus: (0, CJ.i)(AF, LF.name, yF),
                        status: EF && (0, py.jsx)(UJ.b, {
                          gameNameWithVariation: EF.gameNameWithVariation,
                          isPrivateLobby: EF.isPrivateLobby
                        }),
                        children: [(0, py.jsx)(xC.e, {
                          tooltipInner: (0, py.jsx)(py.Fragment, {
                            children: FF("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, py.jsx)(Fy.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              JF((0, CJ.f)(eF, yF)), (0, HJ.f)(LF.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, py.jsx)(Ly.b, {
                              name: "check"
                            })
                          })
                        }), (0, py.jsx)(xC.e, {
                          tooltipInner: (0, py.jsx)(py.Fragment, {
                            children: FF("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, py.jsx)(Fy.e, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              JF((0, CJ.f)(eF, yF)), (0, HJ.f)(LF.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, py.jsx)(Ly.b, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${LF.name}_${LF.isError}`)
                    }))
                  })
                })]
              }), (0, py.jsx)(UJ.f, {}), JJ.h && !VF && uF.length > 0 && (0, py.jsxs)(iC.e, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, py.jsx)(dC.f, {
                  label: (0, py.jsxs)(py.Fragment, {
                    children: [(0, py.jsx)(Ly.b, {
                      name: "wifi"
                    }), " ", FF("socialBar:sameNetwork")]
                  }),
                  meta: (0, py.jsx)(dC.e, {
                    count: uF.length
                  })
                }), (0, py.jsx)(EJ.b, {
                  players: uF,
                  friends: UF,
                  followsLeader: LF
                })]
              })]
            }), (0, py.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, py.jsx)(eJ, {
                friends: UF,
                loading: VF,
                followsLeader: LF,
                showHiddenLocationWarning: rF
              })
            })]
          })
        })
      })
    }
    var MJ = yF(5153),
      wJ = yF(3222),
      aJ = yF(5335),
      RJ = yF(2075);
    let qJ = null,
      gJ = 0;
    var fJ = yF(39442),
      tJ = yF(1121),
      XJ = yF(5124);

    function kJ(FF) {
      let {
        count: LF,
        claiming: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return 0 === LF ? null : (0, py.jsx)(Fy.i, {
        className: "SeasonPassClaimAllButton",
        loading: yF,
        onClick: () => {
          lZ.d.claimAll().catch((FF => {
            console.error("Failed to claim all season pass rewards", FF)
          }))
        },
        children: EF("seasonPass:claimAll", {
          count: LF
        })
      })
    }

    function PJ(FF) {
      let {
        view: LF,
        claiming: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), {
        userContext: VF
      } = (0, UF.e)(), {
        config: ZF,
        state: pF,
        tier: uF,
        xpIntoTier: NF,
        xpForNextTier: rF,
        placeholder: AF
      } = LF, CF = Date.now(), JF = (0, aJ.m)(LF, CF), GF = uF >= ZF.tierCount, eF = !AF && JF && !GF && rF > 0, bF = rF > 0 && !GF ? Math.min(100, NF / rF * 100) : 100, vF = (0, aJ.d)(LF, CF);
      return (0, py.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, py.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, py.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, py.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: EF("seasonPass:titleSeason", {
                season: (0, LA.F)(EF, pF.seasonId)
              })
            }), (0, py.jsx)(xC.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, py.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, py.jsx)("li", {
                  children: EF("seasonPass:infoEarnXp", {
                    xp: fJ.c
                  })
                }), (0, py.jsx)("li", {
                  children: EF("seasonPass:infoTiers", {
                    xp: ZF.xpPerTier,
                    tiers: ZF.tierCount
                  })
                }), (0, py.jsx)("li", {
                  children: EF("seasonPass:infoTracks")
                }), (0, py.jsx)("li", {
                  children: EF("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, py.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, py.jsx)(Ly.b, {
              name: "hourglass"
            }), " ", JF ? EF("seasonPass:endsIn", {
              time: (0, XJ.d)((LF.endsAtMs - CF) / 6e4)
            }) : (0, LA.d)(LF.claimEndsAtMs, EF, CF)]
          })]
        }), (0, py.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, py.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, py.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: EF("seasonPass:tier"),
              "aria-label": AF ? void 0 : `${EF("seasonPass:tier")} ${uF}`,
              children: !AF && uF
            }), (0, py.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": AF ? void 0 : Math.round(bF),
              "aria-busy": AF,
              children: [(0, py.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${bF}%`
                }
              }), (0, py.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!AF && GF && EF("seasonPass:passComplete"), eF && EF("seasonPass:xpProgress", {
                  xp: NF,
                  xpForNextTier: rF
                })]
              })]
            }), eF && (0, py.jsxs)(py.Fragment, {
              children: [(0, py.jsx)(Ly.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, py.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: uF + 1
              })]
            })]
          }), (0, py.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [JF && !GF && vF && (0, py.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, py.jsx)(Ly.b, {
                name: "angles-up"
              }), " ", EF("seasonPass:xpBoostActive", {
                multiplier: vF.multiplier,
                time: (0, XJ.d)(Math.ceil((vF.endsAtMs - CF) / 6e4))
              })]
            }), JF && !GF && !vF && (0, py.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: EF("seasonPass:playToEarn")
            }), VF.type === tJ.d.ANONYMOUS && (0, py.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: EF("seasonPass:logInToKeep")
            })]
          })]
        }), (0, py.jsx)(kJ, {
          count: LF.claimable.length,
          claiming: yF
        })]
      })
    }
    var nJ = yF(5170),
      IJ = yF(4997),
      DJ = yF(39447),
      WJ = yF(39461),
      KJ = yF(39453);

    function cJ(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: VF
      } = (0, HF.H)(), {
        config: UF,
        state: ZF
      } = LF, pF = UF.tierCount, uF = (0, aJ.m)(LF) ? (0, MJ.h)(UF, ZF.xp, pF) : null, [NF, rF] = (0, EF.useState)(null), AF = (0, EF.useRef)(!0);
      if ((0, EF.useEffect)((() => (AF.current = !0, () => {
          AF.current = !1
        })), []), null === uF && null === NF) return null;
      return (0, py.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, py.jsx)(xC.e, {
          tooltipInner: (0, py.jsx)("div", {
            className: "CircleInfoTooltip",
            children: yF(ZF.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, py.jsx)(Fy.i, {
            loading: null !== NF,
            onClick: () => {
              null !== uF && null === NF && (async FF => {
                const LF = (0, MJ.f)(UF, {
                  tier: pF,
                  track: ZF.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, KJ.c)(yF, VF.code, LF, pF, FF)) return;
                rF(FF);
                const EF = await (0, KJ.e)(pF, FF);
                AF.current && rF(null), null !== EF && RV.g.showMessage({
                  translationKey: EF
                })
              })(uF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${pF}:${uF}`
            },
            children: (0, py.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [yF("seasonPass:unlockAll"), (0, py.jsx)("span", {
                children: "\xb7"
              }), (0, py.jsx)(gE.j, {
                amount: null !== uF && void 0 !== uF ? uF : NF
              })]
            })
          })
        })
      })
    }
    var mJ = yF(39470),
      hJ = yF(39091),
      zJ = yF(7144);
    const BJ = {
      display: "none"
    };

    function oJ(FF) {
      const [LF, yF] = (0, EF.useState)({
        show: FF,
        key: 0,
        hiddenKeys: []
      });
      LF.show !== FF && yF(FF ? {
        ...LF,
        show: FF
      } : {
        show: FF,
        key: LF.key + 1,
        hiddenKeys: [...LF.hiddenKeys, LF.key]
      });
      const VF = LF.hiddenKeys.length > 0;
      return (0, EF.useEffect)((() => {
        if (VF) return (0, dH.i)((() => {
          yF((FF => ({
            ...FF,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [VF]), FF ? {
        keys: [...LF.hiddenKeys, LF.key],
        shownKey: LF.key
      } : {
        keys: LF.hiddenKeys,
        shownKey: null
      }
    }
    const sJ = {
        left: 1,
        right: 1
      },
      SJ = {
        left: 0,
        right: 0
      };

    function lJ(FF) {
      var LF, yF;
      let {
        view: VF,
        claimingKeys: ZF,
        hyperWaitingCount: pF,
        onClaim: uF,
        hidden: NF = !1
      } = FF;
      const {
        t: rF
      } = (0, HF.H)(), AF = (0, EF.useRef)(null), CF = (0, EF.useRef)(null);
      (0, yA.e)(CF);
      const {
        config: JF,
        tier: GF,
        xpIntoTier: eF,
        xpForNextTier: bF,
        state: vF
      } = VF, QF = (0, UF.e)().userContext.getOwnedCosmeticPacks(), MF = (0, aJ.m)(VF), wF = (0, WJ.f)(vF.hasHyperRank, MF), aF = (0, EF.useRef)(!1);
      (0, EF.useLayoutEffect)((() => {
        VF.placeholder || (aF.current = !1)
      }), [VF.placeholder]);
      const RF = null !== (LF = null === (yF = VF.claimable[0]) || void 0 === yF ? void 0 : yF.tier) && void 0 !== LF ? LF : Math.min(GF + 1, JF.tierCount),
        {
          drawn: qF,
          allDrawn: gF,
          show: fF,
          showAll: tF
        } = (0, zJ.i)(JF.tierCount, OJ, NF),
        XF = (0, EF.useRef)(null);
      (0, EF.useLayoutEffect)((() => {
        const FF = AF.current;
        if (!aF.current) {
          const LF = FF.querySelector(`[data-tier="${RF}"]`).getBoundingClientRect(),
            yF = FF.getBoundingClientRect();
          FF.scrollLeft += LF.left - yF.left - .3 * FF.clientWidth, FF.scrollTop += LF.top - yF.top - .3 * FF.clientHeight, XF.current = {
            left: FF.scrollLeft,
            top: FF.scrollTop
          }
        }
        gF || fF((0, zJ.c)(FF, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [RF, VF.placeholder]), (0, EF.useLayoutEffect)((() => {
        if (gF) return;
        const FF = AF.current;
        return (0, zJ.g)(FF, (() => {
          fF((0, zJ.c)(FF, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [gF, fF]), (0, hJ.d)(AF, {
        onWheel: () => {
          aF.current = !0
        }
      });
      const kF = bF > 0 ? eF / bF : 1;
      return (0, py.jsxs)("div", {
        className: NE()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !vF.hasHyperRank
        }),
        style: NF ? BJ : void 0,
        children: [(0, py.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, py.jsxs)("div", {
            className: NE()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !vF.hasHyperRank || wF
            }),
            ref: CF,
            children: [(0, py.jsx)(IJ.b, {
              track: "hyper",
              name: rF("seasonPass:hyperTrack"),
              locked: !vF.hasHyperRank
            }), (0, py.jsx)(WJ.b, {
              waitingCount: pF,
              hasHyperRank: vF.hasHyperRank,
              accruing: MF
            })]
          }), (0, py.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, py.jsx)(IJ.b, {
              track: "free",
              name: rF("seasonPass:freeTrack")
            })
          })]
        }), (0, py.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: AF,
          onPointerDown: () => {
            aF.current = !0
          },
          onScroll: FF => {
            const LF = XF.current,
              {
                scrollLeft: yF,
                scrollTop: EF
              } = FF.currentTarget;
            gF || (null === LF || void 0 === LF ? void 0 : LF.left) === yF && LF.top === EF || tF()
          },
          children: (0, py.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [JF.tiers.map((FF => {
              const LF = FF.tier,
                yF = function(FF, LF, yF) {
                  if (FF <= LF) return "reached";
                  return yF && FF === LF + 1 ? "earning" : "locked"
                }(LF, GF, MF),
                EF = "earning" === yF,
                UF = LF === JF.tierCount,
                pF = function(FF, LF, yF, EF, VF) {
                  const UF = Math.max(0, Math.min(1, VF));
                  if (FF < LF) return sJ;
                  const ZF = EF && LF < yF;
                  return FF === LF ? ZF ? {
                    left: 1,
                    right: Math.min(1, 2 * UF)
                  } : sJ : ZF && FF === LF + 1 ? {
                    left: 0 === LF ? UF : Math.max(0, 2 * UF - 1),
                    right: 0
                  } : SJ
                }(LF, GF, JF.tierCount, MF, kF);
              return (0, py.jsx)(jJ, {
                tierRewards: FF,
                final: UF,
                drawTiles: UF || LF >= qF.from && LF <= qF.to,
                nodeState: yF,
                roadFillLeft: pF.left,
                roadFillRight: pF.right,
                progress: EF ? kF : 0,
                freeState: VF.tileState({
                  tier: LF,
                  track: "free"
                }),
                hyperState: VF.tileState({
                  tier: LF,
                  track: "hyper"
                }),
                freeClaiming: ZF.has((0, aJ.q)({
                  tier: LF,
                  track: "free"
                })),
                hyperClaiming: ZF.has((0, aJ.q)({
                  tier: LF,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, LA.j)(JF, {
                  tier: LF,
                  track: "free"
                }, QF),
                hyperOwnedSuperGems: (0, LA.j)(JF, {
                  tier: LF,
                  track: "hyper"
                }, QF),
                hasHyperRank: vF.hasHyperRank,
                onClaim: uF
              }, LF)
            })), !VF.placeholder && (0, py.jsx)(cJ, {
              view: VF
            })]
          })
        })]
      })
    }
    const OJ = 2;
    const jJ = (0, EF.memo)((function(FF) {
      let {
        tierRewards: LF,
        final: yF,
        drawTiles: EF,
        nodeState: VF,
        roadFillLeft: UF,
        roadFillRight: ZF,
        progress: pF,
        freeState: uF,
        hyperState: HF,
        freeClaiming: NF,
        hyperClaiming: rF,
        freeOwnedSuperGems: AF,
        hyperOwnedSuperGems: CF,
        hasHyperRank: JF,
        onClaim: GF
      } = FF;
      const {
        tier: eF
      } = LF;
      return (0, py.jsxs)("div", {
        className: NE()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: yF
        }),
        "data-tier": eF,
        children: [(0, py.jsx)(TJ, {
          tier: eF,
          track: "hyper",
          reward: EF ? LF.hyper : null,
          tileState: HF,
          claiming: rF,
          ownedSuperGems: CF,
          hyperMark: xJ(JF, HF),
          final: yF,
          onClaim: GF
        }), (0, py.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, py.jsx)(YJ, {
            side: "left",
            fill: UF
          }), (0, py.jsx)(YJ, {
            side: "right",
            fill: ZF
          }), (0, py.jsx)(mJ.e, {
            tier: eF,
            state: VF,
            progress: pF
          })]
        }), (0, py.jsx)(TJ, {
          tier: eF,
          track: "free",
          reward: EF ? LF.free : null,
          tileState: uF,
          claiming: NF,
          ownedSuperGems: AF,
          hyperMark: null,
          final: yF,
          onClaim: GF
        })]
      })
    }));

    function YJ(FF) {
      let {
        side: LF,
        fill: yF
      } = FF;
      return (0, py.jsx)("span", {
        className: NE()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === LF,
          SeasonPassTrackRoadRight: "right" === LF,
          SeasonPassTrackRoadFilled: yF >= 1
        }),
        children: yF > 0 && yF < 1 && (0, py.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": yF
          }
        })
      })
    }

    function xJ(FF, LF) {
      return FF ? null : "claimed" === LF ? "bolt" : "padlock"
    }

    function TJ(FF) {
      let {
        tier: LF,
        track: yF,
        reward: EF,
        tileState: VF,
        claiming: UF,
        ownedSuperGems: ZF,
        hyperMark: pF,
        final: uF,
        onClaim: NF
      } = FF;
      const {
        t: rF
      } = (0, HF.H)();
      return EF ? (0, py.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${yF}`,
        children: (0, py.jsx)(nJ.f, {
          reward: EF,
          tileState: VF,
          track: yF,
          size: "large",
          onClaim: () => {
            NF({
              tier: LF,
              track: yF
            })
          },
          claiming: UF,
          hyperMark: pF,
          ownedSuperGems: ZF,
          onPreview: () => {
            (0, DJ.l)(EF, {
              tier: LF,
              track: yF
            })
          },
          children: uF && (0, py.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: rF("seasonPass:finalReward")
          })
        })
      }) : (0, py.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${yF}`
      })
    }
    var iJ = yF(5350),
      dJ = (yF(39479), yF(7113)),
      FG = yF(4963);

    function LG(FF, LF) {
      return null === FF ? {
        name: LF("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : yG(FF)
    }

    function yG(FF) {
      var LF;
      return {
        name: null !== (LF = rr.b[FF].displayName) && void 0 !== LF ? LF : FF,
        previewUrl: (0, FG.c)(FF)
      }
    }

    function EG(FF) {
      let {
        className: LF,
        onBeforeOpen: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, dy.usePurchasesAllowed)() ? (0, py.jsxs)(Fy.i, {
        className: LF,
        onClick: () => {
          null === yF || void 0 === yF || yF(), (0, Ty.p)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, py.jsx)(Ly.b, {
          name: "gift"
        }), " ", EF("store:sendGift")]
      }) : null
    }

    function VG(FF, LF, yF) {
      let EF = null;
      return null !== yF && (EF = yF.unlocked[LF] ? 0 : FF.superGems - yF.superGems), {
        pack: FF.pack,
        earnedBy: (0, py.jsx)(gE.j, {
          amount: FF.superGems
        }),
        toGo: EF
      }
    }

    function UG(FF, LF) {
      (0, DJ.i)((0, py.jsx)(ZG, {
        prize: FF,
        accruing: LF
      }))
    }

    function ZG(FF) {
      let {
        prize: {
          pack: LF,
          earnedBy: yF,
          toGo: VF,
          topPlaces: UF
        },
        accruing: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = LG(LF, pF), NF = (0, EF.useMemo)((() => null === LF ? null : (0, LA.k)(LF)), [LF]), rF = function(FF, LF, yF) {
        if (null === LF) return null;
        if (0 === LF) return FF("seasonPass:giftingUnlocked");
        return yF ? FF("seasonPass:giftingPreviewLocked", {
          superGems: LF.toLocaleString()
        }) : FF("seasonPass:seasonOver")
      }(pF, VF, ZF);
      return (0, py.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, py.jsx)(kC.e, {
          children: uF.name
        }), (0, py.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, py.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: yF
          }), (0, py.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, py.jsx)(Ly.b, {
              name: "gift"
            }), pF("seasonPass:giftingTab")]
          })]
        }), (0, py.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== NF && (0, py.jsx)(DJ.e, {
            outfit: NF
          }), null === NF && (0, py.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, py.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== uF.previewUrl && (0, py.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: uF.previewUrl,
                alt: "",
                draggable: !1
              }), null === uF.previewUrl && (0, py.jsx)(Ly.b, {
                name: "crown"
              })]
            })
          })]
        }), null === LF && (0, py.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: pF("seasonPass:giftingUltraCharacterText")
        }), null !== LF && void 0 !== UF && (0, py.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, py.jsx)(ZA.b, {
            tier: rr.b[LF].tier
          }), pF("seasonPass:giftingTopPrizeText", {
            places: UF
          })]
        }), null !== rF && (0, py.jsxs)("div", {
          className: NE()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === VF
          }),
          children: [(0, py.jsx)(Ly.b, {
            name: 0 === VF ? "check" : "lock"
          }), rF]
        }), 0 !== VF && ZF && (0, py.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, py.jsx)(EG, {
            onBeforeOpen: DJ.f
          })
        })]
      })
    }
    var pG = yF(5326);

    function uG(FF) {
      let {
        config: LF,
        own: yF,
        accruing: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), UF = (0, dy.usePurchasesAllowed)(), ZF = (0, pG.h)(EF && UF);
      return (0, py.jsxs)(AE.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, py.jsxs)("div", {
          children: [(0, py.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, py.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: VF("seasonPass:giftingExplainerTitle")
            }), (0, py.jsx)(xC.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, py.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, py.jsx)("li", {
                  children: VF("seasonPass:giftingUltraCharacterText")
                }), (0, py.jsx)("li", {
                  children: VF("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, py.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: VF("seasonPass:giftingExplainerText")
          })]
        }), (0, py.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [LF.tiers.map(((FF, LF) => (0, py.jsx)(HG, {
            prize: VG(FF, LF, yF),
            accruing: EF
          }, FF.pack))), (0, py.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), LF.topPacks.map(((FF, LF) => {
            let {
              pack: UF,
              places: ZF
            } = FF;
            return (0, py.jsx)(HG, {
              prize: {
                pack: UF,
                earnedBy: VF("seasonPass:giftingTopPlaces", {
                  places: ZF
                }),
                toGo: null !== yF && void 0 !== yF && yF.topPacksOwned[LF] ? 0 : null,
                topPlaces: ZF
              },
              accruing: EF
            }, UF)
          })), (0, py.jsx)(HG, {
            prize: {
              pack: null,
              earnedBy: VF("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: EF
          })]
        }), EF && (0, py.jsx)(EG, {
          className: "SeasonGiftingExplainerCta"
        }), ZF && (0, py.jsx)(pG.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function HG(FF) {
      let {
        prize: LF,
        accruing: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = LG(LF.pack, EF);
      return (0, py.jsxs)("button", {
        type: "button",
        className: NE()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === LF.pack
        }),
        onClick: () => {
          UG(LF, yF)
        },
        children: [(0, py.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== VF.previewUrl && (0, py.jsx)("img", {
            src: VF.previewUrl,
            alt: "",
            draggable: !1
          }), null === VF.previewUrl && (0, py.jsx)(Ly.b, {
            name: "crown"
          })]
        }), (0, py.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: VF.name
        }), (0, py.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: LF.earnedBy
        })]
      })
    }
    yF(39483);
    var NG = yF(7121),
      rG = yF(5144),
      AG = yF(4887);

    function CG(FF) {
      var LF, yF;
      let {
        leaderboard: EF,
        config: VF,
        accruing: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = (0, dJ.h)(EF), NF = (0, FG.c)((0, NG.f)(VF).pack), {
        userContext: rF
      } = (0, UF.e)(), AF = (0, NG.i)(VF.tiers, EF.own.superGems, rF.playerHasRank("developer"), !0 === EF.totalsForAll) ? EF.own.superGems : null, CF = VF.tiers.length, JF = void 0 !== EF.around && EF.around.length > 0 ? EF.around : null, GF = null !== JF && JF[0].rank > (null !== (LF = null === (yF = EF.entries.at(-1)) || void 0 === yF ? void 0 : yF.rank) && void 0 !== LF ? LF : 0) + 1;
      return (0, py.jsxs)(AE.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, py.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: pF("seasonPass:giftingLeaderboard")
        }), 0 === EF.entries.length && (0, py.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: pF("seasonPass:giftingEmpty")
        }), EF.entries.length > 0 && (0, py.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: EF.entries.map((FF => (0, py.jsx)(JG, {
            entry: FF,
            totalsForAll: !0 === EF.totalsForAll,
            config: VF,
            accruing: ZF,
            topPackUrl: NF,
            lastTier: CF
          }, FF.player.name)))
        }), null !== JF && (0, py.jsxs)("div", {
          className: NE()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === EF.totalsForAll
          }),
          children: [GF && (0, py.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, py.jsx)(Ly.b, {
              name: "ellipsis"
            })
          }), (0, py.jsx)("ol", {
            className: NE()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !GF
            }),
            role: "list",
            children: JF.map((FF => (0, py.jsx)(JG, {
              entry: FF,
              totalsForAll: !0 === EF.totalsForAll,
              config: VF,
              accruing: ZF,
              topPackUrl: NF,
              lastTier: CF
            }, FF.player.name)))
          })]
        }), null === JF && null !== uF && (0, py.jsxs)("div", {
          className: NE()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === EF.totalsForAll
          }),
          children: ["number" === typeof uF && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)("span", {
              className: "SeasonGiftingRank",
              children: uF.toLocaleString()
            }), (0, py.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: pF("seasonPass:giftingYou")
            })]
          }), "unnumbered" === uF && (0, py.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: pF("seasonPass:giftingYou")
          }), "unranked" === uF && (0, py.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: pF("seasonPass:giftingNotRanked", {
              places: rG.f.toLocaleString()
            })
          }), (0, py.jsx)(bG, {
            superGems: AF,
            lastTier: CF
          })]
        })]
      })
    }

    function JG(FF) {
      let {
        entry: LF,
        totalsForAll: yF,
        config: EF,
        accruing: VF,
        topPackUrl: UF,
        lastTier: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)();
      return (0, py.jsxs)("li", {
        className: NE()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: LF.isOwn,
          SeasonGiftingRowTop: null !== LF.topPlace
        }),
        children: [(0, py.jsx)("span", {
          className: "SeasonGiftingRank",
          children: LF.rank.toLocaleString()
        }), (0, py.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, py.jsx)(AG.i, {
            playerSocialPreview: {
              ...LF.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), yF && (0, py.jsx)(eG, {
          topPlace: LF.topPlace,
          config: EF,
          accruing: VF
        }), !yF && (0, py.jsxs)(py.Fragment, {
          children: [1 === LF.topPlace && (0, py.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: pF("seasonPass:giftingWinsCharacter"),
            "aria-label": pF("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, py.jsx)(Ly.b, {
              name: "crown"
            })
          }), null !== LF.topPlace && null !== UF && (0, py.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: UF,
            alt: pF("seasonPass:giftingWinsCape"),
            title: pF("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, py.jsx)(bG, {
          superGems: LF.superGems,
          lastTier: ZF
        })]
      })
    }
    const GG = {
      seasonGifting1GiftBot: "robot"
    };

    function eG(FF) {
      let {
        topPlace: LF,
        config: yF,
        accruing: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), ZF = (0, UF.e)().userContext.getOwnedCosmeticPacks();
      if (null === LF) return null;
      const pF = [];
      1 === LF && pF.push({
        key: "ultra",
        name: VF("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: VF("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const uF = [...yF.topPacks].sort(((FF, LF) => FF.places - LF.places));
      for (const {
          pack: UF,
          places: HF
        }
        of uF)
        if (LF <= HF) {
          var NF;
          const FF = yG(UF);
          pF.push({
            key: UF,
            name: FF.name,
            previewUrl: FF.previewUrl,
            icon: null !== (NF = GG[UF]) && void 0 !== NF ? NF : null,
            prize: {
              pack: UF,
              earnedBy: VF("seasonPass:giftingTopPlaces", {
                places: HF
              }),
              toGo: ZF.includes(UF) ? 0 : null,
              topPlaces: HF
            }
          })
        } return (0, py.jsx)(py.Fragment, {
        children: pF.map((FF => {
          let {
            key: LF,
            name: yF,
            previewUrl: VF,
            icon: UF,
            prize: ZF
          } = FF;
          return (0, py.jsxs)("button", {
            type: "button",
            className: NE()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === UF
            }),
            title: yF,
            "aria-label": yF,
            onClick: () => {
              UG(ZF, EF)
            },
            children: [null !== UF && (0, py.jsx)(Ly.b, {
              name: UF
            }), null === UF && null !== VF && (0, py.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: VF,
              alt: "",
              draggable: !1
            })]
          }, LF)
        }))
      })
    }

    function bG(FF) {
      let {
        superGems: LF,
        lastTier: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return null === LF ? (0, py.jsx)(xC.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: EF("seasonPass:giftingTotalsHidden", {
          tier: yF
        })
      }) : (0, py.jsx)(gE.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: LF
      })
    }

    function vG(FF) {
      var LF, yF;
      let {
        config: VF,
        own: UF,
        accruing: ZF
      } = FF;
      const {
        t: pF
      } = (0, HF.H)(), uF = null !== (LF = null === UF || void 0 === UF ? void 0 : UF.superGems) && void 0 !== LF ? LF : 0, NF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.unlocked) && void 0 !== yF ? yF : [], rF = VF.tiers[VF.tiers.length - 1], AF = null !== UF && NF.every(Boolean), CF = Math.min((0, NG.d)(VF.tiers, uF), VF.tiers.length - 1);
      return (0, py.jsxs)(AE.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, py.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, py.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: pF("seasonPass:giftingYourGifts")
          }), AF && ZF && (0, py.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: pF("seasonPass:giftingAllUnlocked")
          }), !ZF && (0, py.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: pF("seasonPass:seasonOver")
          })]
        }), null !== UF && (0, py.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": pF("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": rF.superGems,
          "aria-valuenow": Math.min(uF, rF.superGems),
          "aria-valuetext": pF("seasonPass:giftingTotalA11y", {
            superGems: uF.toLocaleString()
          })
        }), (0, py.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: VF.tiers.map(((FF, LF) => {
            const yF = yG(FF.pack),
              HF = (0, dJ.d)(VF.tiers, LF, uF);
            return (0, py.jsxs)(EF.Fragment, {
              children: [(0, py.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, py.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * HF + "%"
                  }
                }), null !== UF && LF === CF && (0, py.jsx)(AE.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": HF
                  },
                  children: (0, py.jsx)(gE.j, {
                    amount: uF
                  })
                })]
              }), (0, py.jsxs)("button", {
                type: "button",
                className: NE()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: NF[LF]
                }),
                onClick: () => {
                  UG(VG(FF, LF, UF), ZF)
                },
                children: [(0, py.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, py.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: pF("seasonPass:previewTier", {
                      tier: LF + 1
                    })
                  }), null !== yF.previewUrl && (0, py.jsx)("img", {
                    src: yF.previewUrl,
                    alt: "",
                    draggable: !1
                  }), NF[LF] && (0, py.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: pF("seasonPass:giftingUnlocked"),
                    children: (0, py.jsx)(Ly.b, {
                      name: "check"
                    })
                  })]
                }), (0, py.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: yF.name
                }), (0, py.jsx)(gE.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: FF.superGems
                })]
              })]
            }, FF.pack)
          }))
        })]
      })
    }

    function QG(FF) {
      let {
        message: LF,
        onRetry: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, py.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, py.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: LF
        }), (0, py.jsx)(Fy.d, {
          className: "SeasonPassScreenRetry",
          onClick: yF,
          children: EF("seasonPass:retry")
        })]
      })
    }
    var MG = yF(7123);

    function wG(FF) {
      let {
        seasonId: LF,
        config: yF,
        accruing: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), {
        state: ZF,
        retry: pF
      } = (0, MG.b)(LF, !0), uF = (0, UF.e)().userContext.getOwnedCosmeticPacks(), NF = "loaded" === ZF.status ? {
        superGems: ZF.leaderboard.own.superGems,
        unlocked: (0, dJ.l)(yF.tiers, ZF.leaderboard.own.superGems, uF),
        topPacksOwned: yF.topPacks.map((FF => {
          let {
            pack: LF
          } = FF;
          return uF.includes(LF)
        }))
      } : null;
      return (0, py.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, py.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === ZF.status && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(vG, {
              config: yF,
              own: null,
              accruing: EF
            }), (0, py.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, py.jsx)(yy.c, {})
            })]
          }), "error" === ZF.status && (0, py.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, py.jsx)(QG, {
              message: VF("seasonPass:errorLoadGifting"),
              onRetry: pF
            })
          }), "loaded" === ZF.status && null !== NF && (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(vG, {
              config: yF,
              own: NF,
              accruing: EF
            }), (0, py.jsx)(CG, {
              leaderboard: ZF.leaderboard,
              config: yF,
              accruing: EF
            })]
          })]
        }), (0, py.jsx)(uG, {
          config: yF,
          own: NF,
          accruing: EF
        })]
      })
    }
    var aG = yF(10395);

    function RG(FF) {
      let {
        show: LF
      } = FF;
      const {
        keys: yF,
        shownKey: EF
      } = oJ(LF);
      return (0, py.jsx)(py.Fragment, {
        children: yF.map((FF => (0, py.jsx)(qG, {
          show: FF === EF
        }, FF)))
      })
    }

    function qG(FF) {
      let {
        show: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), VF = (0, lZ.f)();
      (0, EF.useEffect)((() => LF ? DJ.f : void 0), [LF]);
      const [ZF, pF] = (0, wJ.c)(LF, (FF => {
        (0, WF.reportAnalyticsClick)({
          id: "season_pass.open",
          value: FF
        })
      })), {
        userContext: uF
      } = (0, UF.e)(), NF = "loaded" === VF.status ? VF.view : "noSeason" === VF.status ? null : function(FF) {
        var LF;
        let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const EF = (0, uA.C)(yF),
          VF = (0, RJ.i)(EF);
        if (null === VF) return null;
        if ((null === (LF = qJ) || void 0 === LF ? void 0 : LF.config) !== VF || qJ.state.hasHyperRank !== FF || gJ !== (0, uA.h)()) {
          gJ = (0, uA.h)();
          const LF = {
            seasonId: VF.seasonId,
            seasonNumber: VF.seasonNumber,
            xp: 0,
            endsInMs: VF.endsAtMs - EF,
            claimEndsInMs: VF.endsAtMs + VF.claimGraceMs - EF,
            hasHyperRank: FF,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          qJ = {
            ...(0, aJ.c)(VF, LF, yF),
            claimable: [],
            placeholder: !0
          }
        }
        return qJ
      }(uF.getPlayerRanks().includes("hyper"));
      return (0, py.jsxs)(dL.c, {
        className: "SeasonPassScreen",
        style: LF ? void 0 : BJ,
        bleed: !0,
        children: [null === NF && "loading" === VF.status && (0, py.jsx)(yy.c, {}), null === NF && "error" === VF.status && (0, py.jsx)(gG, {}), "noSeason" === VF.status && (0, py.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, py.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, LA.f)(yF)
          })
        }), null !== NF && (0, py.jsx)(tG, {
          show: LF,
          view: NF,
          claimingKeys: "loaded" === VF.status ? VF.claimingKeys : fG,
          loadFailed: "error" === VF.status,
          tab: ZF,
          onTabChange: pF
        })]
      })
    }

    function gG() {
      const {
        t: FF
      } = (0, HF.H)();
      return (0, py.jsx)(QG, {
        message: FF("seasonPass:errorLoad"),
        onRetry: () => {
          lZ.d.retry()
        }
      })
    }
    const fG = new Set;

    function tG(FF) {
      let {
        show: LF,
        view: yF,
        claimingKeys: VF,
        loadFailed: UF,
        tab: ZF,
        onTabChange: pF
      } = FF;
      const {
        t: uF
      } = (0, HF.H)(), NF = yF.config.gifting, rF = null !== NF && "gifting" === ZF, AF = yF.config.tiers.filter((FF => "needsHyper" === yF.tileState({
        tier: FF.tier,
        track: "hyper"
      }))).length, CF = VF.size > 0, JF = (0, iJ.B)(), GF = (0, EF.useRef)({
        view: yF,
        itemsEnabled: JF
      });
      GF.current = {
        view: yF,
        itemsEnabled: JF
      };
      const eF = (0, EF.useCallback)((FF => {
          const {
            view: LF,
            itemsEnabled: yF
          } = GF.current, EF = (0, MJ.f)(LF.config, FF);
          null !== EF && (0, aJ.p)(EF, LF, yF) ? (0, DJ.l)(EF, FF) : function(FF) {
            lZ.d.claim(FF).catch((FF => {
              console.error("Failed to claim season pass reward", FF)
            }))
          }(FF)
        }), []),
        {
          body: bF,
          pageTabs: vF
        } = (0, EF.useContext)(iL.g);
      (0, aG.f)(bF, LF && null !== NF && vF, (FF => {
        pF(1 === FF ? "gifting" : "pass")
      }));
      const {
        keys: QF,
        shownKey: MF
      } = oJ(!rF && !UF);
      return (0, py.jsxs)("div", {
        className: NE()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: rF,
          SeasonPassScreenPlaceholder: yF.placeholder
        }),
        children: [(0, py.jsx)(PJ, {
          view: yF,
          claiming: CF
        }), LF && null !== NF && !vF && (0, py.jsx)(pN.b, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: uF("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: uF("seasonPass:giftingTab")
          }],
          value: ZF,
          ariaLabel: uF("seasonPass:title"),
          onChange: pF,
          swipeable: !0
        }), rF && (0, py.jsx)(wG, {
          seasonId: yF.state.seasonId,
          config: NF,
          accruing: (0, aJ.m)(yF)
        }, yF.state.seasonId), !rF && UF && (0, py.jsx)(gG, {}), QF.map((FF => {
          const UF = !LF || FF !== MF;
          return (0, py.jsxs)(EF.Fragment, {
            children: [(0, py.jsx)(lJ, {
              view: yF,
              claimingKeys: VF,
              hyperWaitingCount: AF,
              onClaim: eF,
              hidden: UF
            }), (0, py.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: UF ? BJ : void 0,
              children: [(0, py.jsx)(kJ, {
                count: yF.claimable.length,
                claiming: CF
              }), (0, py.jsx)(WJ.b, {
                waitingCount: AF,
                hasHyperRank: yF.state.hasHyperRank,
                accruing: (0, aJ.m)(yF)
              })]
            })]
          }, FF)
        }))]
      })
    }
    var XG = yF(4640);

    function kG() {
      return (0, py.jsx)(XG.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var PG = yF(1555);

    function nG(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return yF => (0, py.jsxs)(py.Fragment, {
        children: [(0, py.jsx)("span", {
          className: yF,
          children: FF
        }), LF]
      })
    }

    function IG(FF) {
      return (0, GF.t)((0, GF.D)(FF))
    }

    function DG() {
      const {
        t: FF
      } = (0, HF.H)(), {
        gameState: LF
      } = (0, CF.k)(["gameState"]), yF = (0, lZ.j)(), EF = BN(), VF = !!(0, pF.j)("canCustomiseChar"), UF = (0, SN.c)(), ZF = "inGame" === LF, NF = FF => () => {
        JF.e.openPage(FF)
      }, rF = [{
        key: IG(bF.m.SETTINGS),
        page: bF.m.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: FF("general:settings"),
        name: nG(FF("general:settings")),
        open: NF(bF.m.SETTINGS),
        Shown: null
      }];
      if (ZF && !VF || rF.push({
          key: IG(bF.m.CUSTOMISATION),
          page: bF.m.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: FF("general:customize"),
          name: nG(FF("general:customize")),
          open: NF(bF.m.CUSTOMISATION),
          Shown: null
        }), uF.featureFlags.useSocialFeatures && rF.push({
          key: IG(bF.m.SOCIAL),
          page: bF.m.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: FF("socialBar:social"),
          name: nG(FF("socialBar:social"), (0, py.jsx)(Zr.c, {})),
          open: () => {
            (0, WF.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), JF.e.openPage(bF.m.SOCIAL)
          },
          Shown: null
        }), yF) {
        const LF = null !== yF.gifting;
        rF.push({
          key: IG(bF.m.SEASON_PASS),
          page: bF.m.SEASON_PASS,
          seasonPassTab: LF ? "pass" : null,
          icon: "ticket-perforated",
          title: FF("seasonPass:title"),
          name: nG(FF("seasonPass:title")),
          open: () => {
            (0, wJ.b)("menuTab")
          },
          Shown: null
        }), LF && rF.push({
          key: `${IG(bF.m.SEASON_PASS)}_gifting`,
          page: bF.m.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: FF("seasonPass:giftingTab"),
          name: nG(FF("seasonPass:giftingTab")),
          open: () => {
            (0, wJ.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (GN) {
        const {
          Label: FF,
          Shown: LF
        } = GN;
        rF.push({
          key: IG(bF.A),
          page: bF.A,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: LF => (0, py.jsx)(FF, {
            nameClassName: LF
          }),
          open: NF(bF.A),
          Shown: LF
        })
      }
      return EF.shown && rF.push({
        key: IG(bF.m.COSMETIC_SHOP),
        page: bF.m.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: FF("store:title"),
        name: nG(FF("store:title"), (0, py.jsx)(oN, {
          badge: EF.badge
        })),
        open: NF(bF.m.COSMETIC_SHOP),
        Shown: null
      }), UF && rF.push({
        key: IG(bF.m.LOBBY_LEADERBOARD),
        page: bF.m.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: sN.i.icon,
        title: FF("general:lobby"),
        name: nG(FF("general:lobby")),
        open: sN.i.open,
        Shown: null
      }), rF
    }

    function WG(FF) {
      let {
        entry: LF,
        children: yF
      } = FF;
      const {
        Shown: EF
      } = LF;
      return null === EF ? (0, py.jsx)(py.Fragment, {
        children: yF
      }) : (0, py.jsx)(EF, {
        children: yF
      })
    }

    function KG(FF, LF, yF) {
      return FF.page === LF && (null === FF.seasonPassTab || FF.seasonPassTab === yF)
    }
    var cG = yF(1368);
    const mG = ["full", "named", "compact", "icons"];

    function hG(FF) {
      var LF;
      let {
        entry: yF,
        open: EF,
        joined: VF,
        inGame: UF
      } = FF;
      const ZF = {
          ...UF ? {
            role: "button"
          } : (0, Fy.cb)({
            focusOnClick: !1
          }),
          ...PG.e
        },
        pF = (0, bH.f)((FF => {
          (0, Fy.X)(FF.currentTarget), EF || yF.open()
        }), "pointerup");
      return (0, py.jsxs)("div", {
        ...ZF,
        ...(0, WF.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: yF.key
        }, EF),
        onPointerDown: FF => {
          ZF.onPointerDown(FF), pF.onPointerDown(FF)
        },
        onPointerUp: FF => {
          ZF.onPointerUp(FF), pF.onPointerUp(FF)
        },
        onClick: pF.onClick,
        title: null !== (LF = yF.title) && void 0 !== LF ? LF : void 0,
        "aria-current": EF ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": EF ? "true" : void 0,
        className: NE()("MenuPageTab", {
          MenuPageTabOpen: EF,
          MenuPageTabJoined: VF
        }),
        children: [(0, py.jsx)(Ly.b, {
          name: yF.icon,
          fixedWidth: !0
        }), yF.name("MenuPageTabName")]
      })
    }

    function zG(FF) {
      let {
        page: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), {
        gameState: VF
      } = (0, CF.k)(["gameState"]), UF = DG(), ZF = (0, wJ.g)(), [pF, uF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(null);
      ! function(FF, LF) {
        (0, EF.useLayoutEffect)((() => {
          if (!FF || !LF) return;
          const yF = FF.parentElement,
            EF = () => LF.offsetWidth <= FF.clientWidth + 1,
            VF = new ResizeObserver((() => {
              var FF;
              if ((0, cG.u)(window.innerWidth, window.innerHeight)) return void(yF.dataset.pageTabs = "dropdown");
              let LF = mG.indexOf(null !== (FF = yF.dataset.pageTabs) && void 0 !== FF ? FF : "");
              if (-1 === LF && (LF = void 0 === yF.dataset.pageTabs ? 0 : mG.length - 1, yF.dataset.pageTabs = mG[LF]), EF()) {
                for (; LF > 0; LF--)
                  if (yF.dataset.pageTabs = mG[LF - 1], !EF()) return void(yF.dataset.pageTabs = mG[LF])
              } else {
                for (LF++; LF < mG.length; LF++)
                  if (yF.dataset.pageTabs = mG[LF], EF()) return;
                yF.dataset.pageTabs = "dropdown"
              }
            }));
          VF.observe(yF), VF.observe(FF), VF.observe(LF);
          for (const LF of yF.children)
            if (LF !== FF) {
              VF.observe(LF);
              for (const FF of LF.children) VF.observe(FF)
            } return () => {
            VF.disconnect(), delete yF.dataset.pageTabs
          }
        }), [FF, LF])
      }(pF, NF);
      const AF = "inGame" === VF;
      return (0, py.jsx)("div", {
        ref: uF,
        className: "MenuPageTabs",
        children: (0, py.jsx)("div", {
          ref: rF,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": yF("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: UF.map(((FF, yF) => (0, py.jsx)(WG, {
            entry: FF,
            children: (0, py.jsx)(hG, {
              entry: FF,
              open: KG(FF, LF, ZF),
              joined: yF > 0 && UF[yF - 1].page === FF.page,
              inGame: AF
            })
          }, FF.key)))
        })
      })
    }
    var BG = yF(2172);

    function oG(FF) {
      let {
        entryKey: LF,
        onCount: yF
      } = FF;
      return (0, EF.useEffect)((() => (yF(LF, 1), () => {
        yF(LF, -1)
      })), [LF, yF]), null
    }

    function sG(FF) {
      let {
        entry: LF,
        onTouchPick: yF
      } = FF;
      const EF = (0, bH.f)((() => {
        yF(LF)
      }), "pointerup");
      return (0, py.jsxs)("div", {
        ...PG.e,
        onPointerDown: FF => {
          PG.e.onPointerDown(FF), EF.onPointerDown(FF)
        },
        onPointerUp: FF => {
          PG.e.onPointerUp(FF), EF.onPointerUp(FF)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, py.jsx)(Ly.b, {
          name: LF.icon,
          fixedWidth: !0
        }), LF.name("MenuPageTabsDropdownRowName")]
      })
    }

    function SG(FF) {
      var LF, yF;
      let {
        page: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), {
        gameState: ZF
      } = (0, CF.k)(["gameState"]), pF = DG(), uF = (0, wJ.g)(), NF = (0, EF.useRef)(null), [rF, AF] = (0, EF.useState)((() => new Map)), JF = (0, EF.useCallback)(((FF, LF) => {
        AF((yF => {
          var EF;
          return new Map(yF).set(FF, (null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : 0) + LF)
        }))
      }), []);
      (0, EF.useEffect)((() => {
        const FF = NF.current;
        return (0, BG.b)((() => (0, BG.q)() && (0, EV.c)(FF)))
      }), []), (0, EF.useEffect)((() => {
        const FF = NF.current,
          LF = new ResizeObserver((LF => {
            let [yF] = LF;
            0 === yF.contentRect.height && (0, EV.c)(FF)
          }));
        return LF.observe(FF), () => {
          LF.disconnect()
        }
      }), []);
      const GF = pF.filter((FF => null !== FF.Shown)),
        eF = pF.filter((FF => {
          var LF;
          return null === FF.Shown || (null !== (LF = rF.get(FF.key)) && void 0 !== LF ? LF : 0) > 0
        })),
        bF = pF.find((FF => KG(FF, VF, uF))),
        vF = FF => {
          FF !== bF && ((0, WF.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: FF.key
          }), FF.open())
        },
        QF = FF => {
          (0, EV.c)(NF.current), vF(FF)
        };
      return (0, py.jsxs)("div", {
        ref: NF,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: FF => {
          (0, Fy.X)(FF.currentTarget)
        },
        children: [GF.map((FF => (0, py.jsx)(WG, {
          entry: FF,
          children: (0, py.jsx)(oG, {
            entryKey: FF.key,
            onCount: JF
          })
        }, FF.key))), (0, py.jsx)(EV.b, {
          options: eF.map((FF => ({
            value: FF.key,
            label: (0, py.jsx)(sG, {
              entry: FF,
              onTouchPick: QF
            })
          }))),
          value: null !== (LF = null === bF || void 0 === bF ? void 0 : bF.key) && void 0 !== LF ? LF : "",
          label: (0, py.jsxs)(py.Fragment, {
            children: [(0, py.jsx)(Ly.b, {
              name: null !== (yF = null === bF || void 0 === bF ? void 0 : bF.icon) && void 0 !== yF ? yF : "layer-group",
              fixedWidth: !0
            }), (0, py.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === bF || void 0 === bF ? void 0 : bF.name("MenuPageTabsDropdownName"), void 0 === bF && (0, py.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: UF("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== ZF,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: FF => {
            const LF = eF.find((LF => LF.key === FF.value));
            vF(LF)
          }
        })]
      })
    }
    var lG = yF(39492),
      OG = yF(4070),
      jG = yF(39499),
      YG = yF(39506),
      xG = yF(5934),
      TG = yF(39510),
      iG = yF(1327);
    const dG = (0, EF.lazy)((() => Promise.all([yF.e(147), yF.e(263), yF.e(265)]).then((() => yF(42580))).then((FF => ({
      default: FF.CodeEditor
    })))));

    function Fe() {
      JF.e.openPage(bF.m.WORLD_CODE)
    }

    function Le() {
      null === JF.e.topDialog() ? JF.e.close() : JF.e.closePage(bF.m.WORLD_CODE)
    }
    const ye = (0, EF.memo)((function(FF) {
        let {
          show: LF
        } = FF;
        const {
          gameState: yF
        } = (0, CF.k)(["gameState"]);
        return "inGame" === yF && (0, py.jsx)(EF.Suspense, {
          fallback: null,
          children: (0, py.jsx)(dG, {
            show: LF,
            onOpen: Fe,
            onClose: Le,
            isLobbyCode: !0
          })
        })
      })),
      Ee = (0, CN.b)() ? (0, EF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(349), yF.e(350)]).then((() => yF(44636))))) : null,
      Ve = (0, EF.memo)((function() {
        const {
          t: FF
        } = (0, HF.H)(), {
          gameState: LF,
          crosshairGameView: yF,
          everythingMenuOverLoadingScreen: ZF,
          worldPanelHud: pF
        } = (0, CF.k)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), NF = (0, lG.b)("legacyNavigationBar"), rF = (0, JF.l)(), AF = (0, iG.d)(rF), eF = (0, GF.A)(AF), vF = (0, GF.q)(AF), MF = (0, GF.n)(rF), wF = (0, GF.f)(rF), aF = "inGame" === LF, {
          userContext: RF
        } = (0, UF.e)(), qF = (0, dy.usePurchasesAllowed)(), [gF, fF] = (0, EF.useState)(null), tF = (0, EF.useRef)(null), XF = (0, GF.j)(rF, bF.m.CUSTOMISATION);
        (0, EF.useEffect)((() => {
          XF && (0, WF.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, OG.d)()
          })
        }), [XF]), (0, EF.useEffect)((() => {
          !wF && CF.b.get("everythingMenuOverLoadingScreen") && CF.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [wF]);
        const kF = eF === bF.m.SHOP,
          PF = (0, EF.useRef)(null),
          nF = (0, EF.useCallback)((() => null !== PF.current && (0, lC.f)(PF.current)), []);
        (0, EF.useEffect)((() => JF.e.registerStepBack(nF)), [nF]);
        const IF = wF && !yF && null === (0, GF.M)(rF),
          DF = !(0, uF.isMobileApp)() && (0, xG.n)() && (0, dZ.c)(RF.getPlayerRanks()),
          KF = DF && IF && eF !== bF.m.COSMETIC_SHOP && eF !== bF.m.WORLD_CODE,
          cF = !aF,
          mF = IF && cF;
        let hF = cF || eF === bF.A ? "1" : "0.85";
        null !== pF && (hF = "0"), (0, EF.useLayoutEffect)((() => {
          if (mF) return CF.b.set({
            menuCoversPage: !0
          }), () => {
            CF.b.set({
              menuCoversPage: !1
            })
          }
        }), [mF]), (0, YG.b)("EverythingMenuShown", IF), (0, YG.b)("EverythingMenuCoversPage", mF);
        const zF = (0, EF.useRef)(null),
          BF = IF && aF;
        (0, jG.d)(zF, BF && vF, ".PauseMenuLeave", "leave"), (0, jG.d)(zF, BF, ".EverythingMenuBody", "menu");
        const oF = null !== eF && !kF,
          sF = oF && eF !== bF.m.WORLD_CODE && NF,
          [SF, lF] = (0, EF.useState)(null),
          [OF, jF] = (0, EF.useState)(null),
          YF = (0, EF.useMemo)((() => ({
            page: SF,
            tabs: OF,
            body: PF,
            pageTabs: sF
          })), [SF, OF, sF]),
          [xF, TF] = (0, EF.useState)(0),
          iF = xF > 0;
        (0, jG.d)(zF, BF && oF, iF ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const dF = (0, py.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: jF
          }),
          FL = (0, py.jsx)("div", {
            className: NE()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== gF,
              EverythingMenuCloseButtonInBar: oF
            }),
            onClick: () => {
              JF.e.closeTop()
            },
            children: (0, py.jsx)(Fy.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === gF
            })
          });
        return (0, py.jsx)(xZ.b, {
          showing: wF,
          globallyUniqueKey: AN.d,
          alwaysMountChildren: !0,
          keepsMovement: kF,
          doGameplayStartStopOnShow: aF && eF !== bF.m.WORLD_CODE,
          children: (0, py.jsx)(iZ.c, {
            className: NE()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: ZF,
              EverythingMenuWorldTouchControl: "touchControls" === pF
            }),
            show: IF,
            children: (0, py.jsx)(TZ.c, {
              close: () => {
                JF.e.back()
              },
              escDoesExit: eF !== bF.m.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== gF ? hH : void 0,
              closeOnPressBackground: BH,
              children: (0, py.jsxs)("div", {
                className: NE()("EverythingMenu", {
                  EverythingMenuWithBar: oF && !iF,
                  EverythingMenuWithAd: KF
                }),
                ref: zF,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": hF
                },
                children: [(null !== eF && !oF || vF && !aF) && null === gF && FL, null !== eF && null !== gF && (0, VF.createPortal)(FL, gF), (0, py.jsx)("div", {
                  ref: PF,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, py.jsx)(iL.g.Provider, {
                    value: YF,
                    children: (0, py.jsxs)(iL.c.Provider, {
                      value: TF,
                      children: [(MF || aF) && (0, py.jsx)(Hr, {
                        open: MF,
                        show: vF
                      }), (0, py.jsx)(hZ, {
                        show: eF === bF.m.SETTINGS
                      }), (0, py.jsx)(YZ, {
                        show: eF === bF.m.CUSTOMISATION
                      }), (0, py.jsx)(HH.Provider, {
                        value: fF,
                        children: (0, py.jsx)(EF.Suspense, {
                          fallback: null,
                          children: (0, py.jsx)(FN, {
                            show: kF
                          })
                        })
                      }), (0, py.jsx)(NN, {
                        show: eF === bF.m.LOBBY_LEADERBOARD
                      }), qF && (0, py.jsx)(SC, {
                        show: eF === bF.m.COSMETIC_SHOP
                      }), !qF && (0, py.jsx)(gC, {
                        show: eF === bF.m.COSMETIC_SHOP
                      }), (0, py.jsx)(vJ, {
                        show: eF === bF.m.SOCIAL
                      }), (0, py.jsx)(RG, {
                        show: eF === bF.m.SEASON_PASS
                      }), (0, py.jsx)(ye, {
                        show: eF === bF.m.WORLD_CODE
                      }), Ee && eF === bF.A && (0, py.jsx)(EF.Suspense, {
                        fallback: null,
                        children: (0, py.jsx)(Ee, {})
                      })]
                    })
                  })
                }), oF && (0, py.jsxs)("div", {
                  className: NE()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: iF,
                    EverythingMenuBarWithPageTabs: sF
                  }),
                  "data-taps-while-playing": "touchControls" === pF ? "" : void 0,
                  children: [(0, py.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!iF && (0, py.jsx)(bN.d, {
                      place: "bar"
                    }), sF && (0, py.jsx)(SG, {
                      page: eF
                    }), sF && dF, (0, py.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: lF
                    })]
                  }), !sF && dF, sF && (0, py.jsx)(zG, {
                    page: eF
                  }), (0, py.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!aF && (0, QF.isDiscordClient)() && (0, py.jsx)(Fy.I, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, hE.p)()
                      },
                      children: FF("settingsMenu:exitGame")
                    }), qF && (0, py.jsx)(kG, {}), null === gF && FL]
                  })]
                }), (0, py.jsx)(EF.Suspense, {
                  fallback: null,
                  children: (0, py.jsx)(TG.d, {})
                }), DF && (0, py.jsx)(iZ.c, {
                  ref: tF,
                  className: NE()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: kF
                  }),
                  show: KF,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, py.jsx)(OC.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: tF
                    },
                    showing: KF,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39393: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF,
      g: () => NF
    });
    const EF = yF.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      VF = yF.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      UF = yF.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      ZF = yF.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      pF = yF.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      uF = new Map([
        [2100, EF],
        [5250, UF],
        [11e3, ZF],
        [22e3, pF]
      ]);

    function HF(FF) {
      return uF.get(FF)
    }
    const NF = VF
  },
  39424: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      e: () => bF
    });
    yF(39429);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(1936),
      HF = yF(4633),
      NF = yF(1824),
      rF = yF(4183),
      AF = yF(4978),
      CF = yF(3239),
      JF = yF(1343);

    function GF(FF) {
      let {
        endsAt: LF,
        className: yF,
        children: EF
      } = FF;
      return (0, JF.jsxs)(pF.d, {
        level: 2,
        as: "span",
        className: UF()("NewPlayerDealClock", yF),
        children: [(0, JF.jsx)(NF.b, {
          name: "hourglass"
        }), (0, JF.jsx)(HF.h, {
          toTime: LF
        }), EF]
      })
    }

    function eF(FF) {
      let {
        offered: LF,
        needsLogin: yF,
        busy: EF,
        highlight: VF,
        lit: HF,
        onBuy: NF
      } = FF;
      const {
        t: GF
      } = (0, ZF.H)(), {
        pack: eF
      } = LF, bF = (0, AF.g)(LF.package), vF = GF("newPlayerDeal:split", {
        usual: eF.usualGems.toLocaleString(),
        bonus: (eF.gems - eF.usualGems).toLocaleString()
      });
      return (0, JF.jsxs)(pF.d, {
        level: 2,
        className: UF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: VF
        }),
        children: [(0, JF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HF && (0, JF.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, JF.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, JF.jsx)("img", {
            src: CF.d[LF.tier],
            alt: "",
            draggable: !1
          }), (0, JF.jsx)(pF.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: GF("newPlayerDeal:tag")
          })]
        }), (0, JF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, JF.jsx)(rF.j, {
            className: "NewPlayerDealPackAmount",
            amount: eF.gems
          }), HF && (0, JF.jsx)(pF.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: vF
          }), !HF && (0, JF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vF
          })]
        }), (0, JF.jsx)(uF.i, {
          className: "NewPlayerDealBuy",
          loading: EF,
          onClick: NF,
          ariaLabel: GF("newPlayerDeal:buyLabel", {
            amount: eF.gems.toLocaleString(),
            price: bF
          }),
          children: GF(yF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bF
          })
        })]
      })
    }

    function bF(FF) {
      let {
        view: LF,
        needsLogin: yF,
        busy: VF,
        highlight: uF,
        lit: HF = !1,
        limitBelow: NF = !0,
        onBuy: rF
      } = FF;
      const {
        t: AF
      } = (0, ZF.H)();
      return (0, JF.jsxs)("div", {
        className: UF()("NewPlayerDealPacks", LF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [LF.packs.map(((FF, LF) => (0, JF.jsxs)(EF.Fragment, {
          children: [LF > 0 && (0, JF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, JF.jsx)("i", {})
          }), (0, JF.jsx)(eF, {
            offered: FF,
            needsLogin: yF,
            busy: VF,
            highlight: uF === FF.pack.packageId,
            lit: HF,
            onBuy: () => {
              rF(FF)
            }
          })]
        }, FF.pack.packageId))), NF && (0, JF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, JF.jsx)(pF.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39435: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => tF,
      g: () => kF,
      k: () => fF
    });
    yF(39429);
    var EF = yF(4699),
      VF = yF(1965),
      UF = yF(4693),
      ZF = yF(4744),
      pF = yF(4813),
      uF = yF(4799),
      HF = yF(4720),
      NF = yF(1469),
      rF = yF(1789),
      AF = yF(1374),
      CF = yF(1936),
      JF = yF(1824),
      GF = yF(4183),
      eF = yF(4648),
      bF = yF(4753),
      vF = yF(4616),
      QF = yF(4619),
      MF = yF(4622),
      wF = yF(1343);
    const aF = new pF.b(HF.getBillingClient, HF.addPurchaseRecordListener);

    function RF(FF, LF) {
      return (null === FF || !(0, vF.q)(FF)) && ((0, VF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${LF.pack.packageId}`
      }), null !== FF && (0, vF.u)(FF), (0, bF.o)() || tF(LF.pack.gems), !0)
    }
    const qF = "newPlayerDeal";

    function gF(FF, LF) {
      const yF = FF.packs[LF];
      return void 0 === yF ? null : {
        pkg: yF.package,
        hostInput: (0, uF.b)(qF, null)
      }
    }

    function fF(FF, LF) {
      const yF = null === (0, QF.k)() && !LF;
      (0, uF.h)(yF ? gF(FF, 0) : null), (0, uF.h)(yF ? gF(FF, 1) : null)
    }

    function tF(FF) {
      rF.NotificationProvider.showCustomPopup({
        body: LF => (0, wF.jsx)(XF, {
          gems: FF,
          close: LF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function XF(FF) {
      let {
        gems: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)();
      return (0, wF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, wF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, wF.jsx)(JF.b, {
            name: "circle-check"
          }), (0, wF.jsx)(GF.j, {
            amount: LF
          }), (0, wF.jsx)("span", {
            children: EF("newPlayerDeal:added")
          })]
        }), (0, wF.jsx)(CF.i, {
          className: "NewPlayerDealAddedOk",
          onClick: yF,
          children: EF("general:ok")
        })]
      })
    }

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: yF
      } = (0, AF.e)(), VF = (FF, yF) => {
        LF(), (0, UF.b)(FF, yF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: pF,
        notice: uF,
        buy: NF
      } = (0, ZF.b)(VF), rF = (0, HF.usePageBillingEligible)(yF), CF = (0, QF.k)(), JF = null === CF ? !rF : CF.guest && !yF.isLoggedIn();
      return {
        purchaseUnderWay: pF,
        notice: uF,
        needsLogin: JF,
        buyPack: function(LF, UF) {
          (0, vF.C)("new_player_deal.buy", (0, MF.d)(LF.arm, FF, UF.pack.packageId)), null === CF ? NF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(UF), null, qF, {
            followPending: !1
          }).then((FF => {
            ! function(FF, LF, yF) {
              const VF = (0, vF.c)(LF);
              switch (FF.kind) {
                case "completed":
                  RF(VF, yF);
                  break;
                case "pending":
                case "blocked":
                  aF.followForPage(FF.intentId, (() => {
                    eF.premiumCurrencyWalletStore.refresh(), RF(VF, yF)
                  }));
                  break;
                case "unknownPackage":
                  (0, vF.K)(LF, null);
                  break;
                case "failed":
                  FF.errorKey === EF.i.newPlayerDealUnavailable && (0, vF.K)(LF, null)
              }
            }(FF, yF, UF)
          })) : JF ? VF(UF.pack.packageId, null) : RF((0, vF.c)(yF), UF) && (0, bF.o)() && (0, bF.x)({
            amount: UF.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: UF.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39510: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => aF,
      h: () => qF,
      j: () => RF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(4224),
      ZF = yF(1546),
      pF = yF(1936),
      uF = yF(1824),
      HF = yF(1469),
      NF = yF(15),
      rF = yF(1325),
      AF = yF(39519),
      CF = yF(10120),
      JF = yF(39521);
    const GF = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function eF(FF, LF) {
      const yF = 0 === FF.kills ? null : LF(1 === FF.kills && FF.finalKill ? "postMatch:potgFinalKill" : GF[Math.min(FF.kills, GF.length - 1)]);
      if (0 === FF.beds) return null !== yF && void 0 !== yF ? yF : "";
      if (null === yF) return 1 === FF.beds ? LF("postMatch:potgBedBreak") : LF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      const EF = 1 === FF.beds ? LF("postMatch:potgBedBreakJoined") : LF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      return LF("postMatch:potgKillsAndBeds", {
        kills: yF,
        beds: EF
      })
    }
    var bF = yF(39525),
      vF = yF(1343);
    let QF = null;
    const MF = new Set;

    function wF() {
      const FF = RF(),
        LF = function() {
          const [FF, LF] = (0, EF.useState)(QF);
          return (0, EF.useEffect)((() => {
            const FF = () => {
              LF(QF)
            };
            return MF.add(FF), FF(), () => {
              MF.delete(FF)
            }
          }), []), FF
        }(),
        yF = (0, bF.g)(),
        VF = (0, AF.d)(),
        {
          isUiHidden: UF
        } = (0, NF.k)(["isUiHidden"]);
      return null === FF || LF === FF.key || yF || VF || UF ? null : FF
    }

    function aF() {
      const FF = wF(),
        LF = function() {
          const {
            isTouchScreen: FF,
            menuStack: LF
          } = (0, NF.k)(["isTouchScreen", "menuStack"]);
          return !FF && (0, rF.f)(LF) && !(0, rF.j)(LF, VF.m.SHOP) && !(0, rF.j)(LF, VF.m.WORLD_CODE)
        }(),
        {
          crosshairGameView: yF
        } = (0, NF.k)(["crosshairGameView"]);
      return null === FF || !LF || yF ? null : (0, vF.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, vF.jsx)(qF, {
          offer: FF,
          close: () => {
            ! function(FF) {
              QF = FF;
              for (const LF of MF) LF()
            }(FF.key)
          }
        })
      })
    }

    function RF() {
      const FF = (0, UF.j)("matchReplay");
      return null !== FF && (0, CF.c)(FF.key) ? null : FF
    }

    function qF(FF) {
      let {
        offer: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, vF.jsxs)(ZF.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== LF.play && (0, vF.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, vF.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: EF("postMatch:playOfTheGame", {
              name: LF.play.name
            })
          }), (0, vF.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: eF(LF.play, EF)
          })]
        }), (0, vF.jsxs)(pF.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var FF, yF;
            (0, CF.h)(LF.key, null !== (FF = null === (yF = LF.play) || void 0 === yF ? void 0 : yF.playerEntityId) && void 0 !== FF ? FF : null).catch(JF.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, vF.jsx)(uF.b, {
            name: "play"
          }), " ", null !== LF.play ? EF("postMatch:watch") : EF("postMatch:watchMatch")]
        }), void 0 !== yF && (0, vF.jsx)(pF.h, {
          className: "MatchReplayCardClose",
          onClick: yF,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38934: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => CF
    });
    var EF = yF(70),
      VF = yF(1533),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(38940),
      uF = yF(1374),
      HF = yF(1936),
      NF = yF(2289),
      rF = yF(1824),
      AF = yF(1343);

    function CF(FF) {
      var LF;
      let {
        onRenamed: yF,
        passEscape: CF = !1,
        autoFocus: JF = !1
      } = FF;
      const {
        t: GF
      } = (0, UF.H)(), {
        userContext: eF
      } = (0, uF.e)(), [bF, vF] = (0, EF.useState)(null !== (LF = eF.getPlayerName()) && void 0 !== LF ? LF : ""), [QF, MF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(!1), RF = (0, EF.useRef)(null), qF = (0, EF.useRef)(yF);
      qF.current = yF;
      const gF = (0, EF.useRef)(!0);

      function fF(FF) {
        FF !== bF && ((0, VF.r)(FF) ? (FF = (0, VF.v)(FF), MF(GF("homePage:nameCharacters"))) : MF(null), RF.current && (RF.current.value = FF), vF(FF))
      }
      return (0, EF.useEffect)((() => (gF.current = !0, () => {
        gF.current = !1
      })), []), (0, EF.useEffect)((() => {
        var FF;
        vF(null !== (FF = eF.getPlayerName()) && void 0 !== FF ? FF : "")
      }), [eF]), (0, EF.useEffect)((() => {
        const FF = RF.current;
        JF && FF && (FF.focus(), FF.setSelectionRange(FF.value.length, FF.value.length))
      }), []), (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AF.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [ZF.featureFlags.canChangeName && (0, AF.jsx)(NF.e, {
              className: "EnterName",
              placeholderText: GF("homePage:enterName"),
              maxLength: VF.j,
              defaultValue: bF,
              onValueChange: FF => {
                fF(FF)
              },
              forcedText: wF || !ZF.featureFlags.canChangeName ? bF : null,
              blurOnEnter: !0,
              passEscape: CF,
              domRef: RF
            }), (0, AF.jsx)(HF.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                fF((0, VF.i)())
              },
              children: (0, AF.jsx)(rF.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !ZF.featureFlags.canChangeName && (0, AF.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, VF.e)(bF, !ZF.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AF.jsx)(HF.d, {
            className: "ChooseNameButton",
            disabled: wF || bF === eF.getPlayerName(),
            onClick: () => {
              bF.length < VF.n ? MF(GF("homePage:changeNameMinLengthError", {
                length: VF.n
              })) : bF.length > VF.j ? MF(GF("homePage:changeNameMaxLengthError", {
                length: VF.j
              })) : (aF(!0), MF(null), (0, pF.i)(eF, bF).then((FF => {
                var LF;
                "changed" === FF.outcome && (null === (LF = qF.current) || void 0 === LF || LF.call(qF, FF.name));
                gF.current && (aF(!1), "taken" === FF.outcome ? MF(GF("homePage:nameTaken")) : "refused" === FF.outcome ? MF(FF.message) : "failed" === FF.outcome && MF(GF((0, pF.f)(FF.failure))))
              })))
            },
            children: GF("general:choose")
          })]
        }), QF && (0, AF.jsx)("div", {
          className: "ChooseAccNameError",
          children: QF
        })]
      })
    }
  },
  39296: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF
    });
    var EF = yF(1546),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1965),
      pF = yF(1958),
      uF = yF(2811),
      HF = yF(2597),
      NF = yF(1343);

    function rF(FF) {
      return Array.isArray(FF) ? FF.map((FF => "object" === typeof FF && "style" in FF && FF.style ? {
        ...FF,
        style: {
          ...FF.style,
          colour: void 0,
          color: void 0
        }
      } : FF)) : FF
    }

    function AF(FF) {
      var LF, yF;
      let {
        title: VF,
        buttonText: AF,
        onClick: CF,
        analyticsClick: JF,
        touchPressOn: GF,
        compact: eF = !1
      } = FF;
      return (0, NF.jsxs)(EF.d, {
        level: 2,
        className: UF()("ShopHyperOffer", {
          Compact: eF
        }),
        "data-pad-focusable": !0,
        ...(0, ZF.getAnalyticsClickAttributes)(JF),
        ...GF ? (0, pF.f)(CF, GF) : {
          onClick: CF
        },
        children: [(0, NF.jsx)(uF.e, {
          className: "ShopHyperOfferLogo"
        }), (0, NF.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, NF.jsx)(HF.b, {
            text: null !== (LF = rF(VF)) && void 0 !== LF ? LF : ""
          })
        }), !eF && void 0 !== AF && (0, NF.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, NF.jsx)(HF.b, {
            text: null !== (yF = rF(AF)) && void 0 !== yF ? yF : ""
          })
        })]
      })
    }
  },
  38956: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => rF,
      f: () => NF
    });
    var EF = yF(1469),
      VF = yF(104),
      UF = yF(7210),
      ZF = yF(1374),
      pF = yF(1936),
      uF = yF(1824),
      HF = yF(1343);

    function NF(FF) {
      return VF.featureFlags.useLogin && (null !== FF.loggedInInfo || FF.isLoggedIn())
    }

    function rF(FF) {
      let {
        className: LF
      } = FF;
      const {
        t: yF
      } = (0, EF.H)(), {
        userContext: VF
      } = (0, ZF.e)();
      return NF(VF) ? (0, HF.jsxs)(pF.I, {
        onClick: () => {
          (0, UF.h)(VF.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: VF.type
        },
        className: LF,
        children: [(0, HF.jsx)(uF.b, {
          name: "right-from-bracket"
        }), yF("auth:signOut")]
      }) : null
    }
  },
  38960: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7082),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1936),
      HF = yF(1984),
      NF = yF(1789),
      rF = yF(4400),
      AF = yF(1546),
      CF = yF(1343);
    const JF = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function GF(FF) {
      let {
        platform: LF
      } = FF;
      const yF = "youtube" === LF;
      return (0, CF.jsxs)("span", {
        className: VF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: yF
        }),
        children: [yF && (0, CF.jsx)(rF.e, {
          variant: "white"
        }), !yF && (0, CF.jsx)(pF.b, {
          name: JF[LF].icon,
          kit: "brands"
        })]
      })
    }

    function eF(FF) {
      let {
        platform: LF,
        link: yF,
        editable: EF,
        userContext: VF,
        onLinksUpdated: rF
      } = FF;
      const {
        t: eF
      } = (0, ZF.H)(), bF = JF[LF];
      if (!yF && !EF) return null;

      function vF() {
        var FF;
        if (!VF || !rF) return;
        NF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bF.name
            }
          },
          prefixText: UF.w[LF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === yF || void 0 === yF ? void 0 : yF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: yF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await HF.b.setSocialLink(VF, LF, FF.value) : await HF.b.clearSocialLink(VF, LF), rF()
          } catch (yF) {
            console.error("Failed to update social link", yF), NF.NotificationProvider.showAlertPopup({
              title: yF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (yF) {
        const FF = `@${yF.handle}`;
        return (0, CF.jsxs)(AF.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bF.color
          },
          href: yF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, CF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, CF.jsx)(GF, {
              platform: LF
            }), (0, CF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, CF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), EF && (0, CF.jsx)(AF.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, uF.cb)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), vF()
            },
            children: (0, CF.jsx)(pF.b, {
              name: "pen-to-square"
            })
          }), !EF && (0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, CF.jsx)(pF.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, CF.jsxs)(AF.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bF.color
        },
        ...(0, uF.cb)(),
        onClick: () => {
          vF()
        },
        children: [(0, CF.jsx)(GF, {
          platform: LF
        }), (0, CF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bF.name
          }), (0, CF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: eF("homePage:profileSocialLinkAdd")
          })]
        }), (0, CF.jsx)(AF.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, CF.jsx)(pF.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bF(FF) {
      let {
        socialLinks: LF,
        editable: yF = !1,
        userContext: EF,
        onLinksUpdated: VF
      } = FF;
      if (!yF && 0 === LF.length) return null;
      const ZF = new Map(LF.map((FF => [FF.platform, FF]))),
        pF = yF ? UF.t : LF.map((FF => FF.platform));
      return (0, CF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, CF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: pF.map((FF => (0, CF.jsx)(eF, {
            platform: FF,
            link: ZF.get(FF),
            editable: yF,
            userContext: EF,
            onLinksUpdated: VF
          }, FF)))
        })
      })
    }
  },
  39387: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(1343);

    function VF(FF) {
      let {
        title: LF
      } = FF;
      return (0, EF.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, EF.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: LF
        })
      })
    }
  },
  38893: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      prefetchStoreOffers: () => pF
    });
    var EF = yF(15),
      VF = yF(4718),
      UF = yF(2394),
      ZF = yF(9994);

    function pF(FF) {
      let LF = !1;
      (0, UF.e)((() => {
        (0, VF.j)();
        (LF || void 0 === FF ? "landingPage" === EF.b.get("gameState") : FF) && (0, ZF.b)()
      })), LF = !0
    }
  },
  39270: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(6991),
      VF = yF(6981);

    function UF(FF) {
      let {
        children: LF,
        showing: yF,
        globallyUniqueKey: UF,
        alwaysMountChildren: ZF = !1,
        doGameplayStartStopOnShow: pF = !0,
        keepsMovement: uF = !1
      } = FF;
      return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
    }
  },
  39335: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1343);

    function ZF(FF) {
      let {
        owned: LF,
        total: yF
      } = FF;
      return yF <= 1 ? null : (0, UF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: yF
        }, ((FF, yF) => (0, UF.jsx)("span", {
          className: VF()("TierPip", {
            Filled: yF < LF
          })
        }, yF)))
      })
    }
  },
  39261: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      d: () => GF,
      e: () => eF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(15),
      ZF = yF(1325),
      pF = yF(4570),
      uF = yF(4578),
      HF = yF(22);
    let NF = null;

    function rF() {
      NF = null
    }

    function AF(FF) {
      const LF = FF.getOwnedCosmeticPacks(),
        yF = (0, uF.e)(FF.dailyDrop, LF);
      return (FF, EF) => (0, pF.A)(FF, EF, LF) || (0, uF.i)(yF, FF, EF)
    }

    function CF(FF, LF) {
      const yF = {};
      for (const EF of Object.keys(FF)) {
        const VF = FF[EF];
        void 0 !== VF && LF(EF, VF) && (yF[EF] = VF)
      }
      return yF
    }

    function JF(FF, LF) {
      return null === NF || (0, ZF.A)(FF) !== VF.m.CUSTOMISATION || NF.account !== LF ? null : NF
    }

    function GF(FF) {
      (0, EF.useEffect)((() => {
        rF()
      }), []);
      const [LF] = (0, EF.useState)((() => {
        const LF = JF(UF.b.get("menuStack"), FF.whamm);
        if (null === LF) return null;
        const yF = function(FF, LF, yF, EF, VF) {
          const UF = {},
            ZF = {};
          let pF = !1,
            uF = !1;
          for (const NF of Object.keys(FF)) {
            const HF = FF[NF];
            if (void 0 === HF || yF[NF] !== EF[NF]) continue;
            const rF = VF(NF, HF);
            LF[NF] !== HF || rF ? (UF[NF] = HF, ZF[NF] = rF, pF ||= rF) : uF = !0
          }
          if (!pF) return {};
          if (!uF) return UF;
          const HF = {};
          for (const NF of Object.keys(UF)) ZF[NF] && (HF[NF] = UF[NF]);
          return HF
        }(LF.triedOn, LF.lockedThen, LF.worn, FF.getPlayerCosmetics(), AF(FF));
        return {
          ...LF,
          triedOn: yF
        }
      }));
      return LF
    }

    function eF(FF, LF, yF) {
      const pF = (0, EF.useRef)({
        userContext: FF,
        state: LF,
        scrollTop: yF
      });
      pF.current = {
        userContext: FF,
        state: LF,
        scrollTop: yF
      }, (0, EF.useEffect)((() => () => {
        const FF = pF.current;
        ! function(FF, LF) {
          const yF = (0, ZF.j)(FF, VF.m.CUSTOMISATION) && (0, ZF.A)(FF) !== VF.m.CUSTOMISATION;
          NF = yF ? LF : null
        }(UF.b.get("menuStack"), function(FF, LF, yF, EF) {
          return {
            ...LF,
            account: FF.whamm,
            scrollTop: yF,
            worn: {
              ...FF.getPlayerCosmetics()
            },
            lockedThen: CF(LF.triedOn, EF)
          }
        }(FF.userContext, FF.state, FF.scrollTop(), AF(FF.userContext)))
      }), [])
    }
    HF.j.subscribe("appManagerUpdated|menuStack", (FF => {
      ! function(FF) {
        null === NF || (0, ZF.j)(FF, VF.m.CUSTOMISATION) || (NF = null)
      }(FF)
    }))
  },
  39353: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      f: () => uF,
      i: () => pF
    });
    var EF = yF(144);
    const VF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ZF = VF;
    new Map, new Map, new Map;

    function pF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(UF, FF)) && void 0 !== LF ? LF : null
    }

    function uF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(ZF, FF)) && void 0 !== LF ? LF : null
    }

    function HF(FF, LF) {
      const yF = FF[LF];
      return void 0 === yF || null === ("pet" === LF ? pF(yF) : uF(yF)) ? null : yF
    }
  },
  39257: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => ZF,
      g: () => uF,
      k: () => HF,
      m: () => pF
    });
    var EF = yF(104),
      VF = yF(2389);
    const UF = ".bloxdreplay",
      ZF = "application/octet-stream";

    function pF() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UF}`
    }

    function uF() {
      return !(0, EF.isMobileApp)()
    }

    function HF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pF();
      return (0, VF.b)(new Blob([FF], {
        type: ZF
      }), LF), LF
    }
  },
  10144: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => UF
    });
    var EF = yF(10131);
    let VF = {
      open: async () => {
        throw new Error(EF.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function UF(FF) {
      VF = FF
    }

    function ZF() {
      return VF
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  39218: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      f: () => VF
    });
    var EF = yF(15);

    function VF(FF, LF) {
      return FF && !LF
    }

    function UF() {
      return VF(EF.b.get("isTouchScreen"), EF.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39345: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = (0, yF(1867).g)((FF => FF.PadLobbyShortcuts))
  },
  39343: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => eF,
      F: () => QF,
      I: () => CF,
      J: () => AF,
      L: () => uF,
      N: () => NF,
      O: () => vF,
      d: () => UF,
      h: () => VF,
      l: () => pF,
      p: () => rF,
      s: () => HF,
      v: () => ZF,
      z: () => GF
    });
    var EF = yF(439);
    const VF = "bedwarsHud:",
      UF = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function ZF(FF) {
      if ("" !== FF) return {
        "--team": (0, EF.K)(FF),
        "--teamText": (0, EF.M)(FF)
      }
    }

    function pF(FF) {
      return `${(0,EF.G)(FF)} Bed`
    }

    function uF(FF) {
      const LF = /^_?(\w+) Bed$/.exec(FF);
      return LF ? (0, EF.z)(LF[1]) : null
    }

    function HF(FF, LF) {
      return FF(`${VF}team_${LF}`)
    }

    function NF(FF, LF) {
      return [...FF.filter((FF => {
        let [yF] = FF;
        return yF === LF
      })), ...FF.filter((FF => {
        let [yF] = FF;
        return yF !== LF
      }))]
    }

    function rF(FF, LF) {
      return FF(`${VF}phase_${LF}`)
    }

    function AF(FF) {
      switch (FF) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function CF(FF) {
      return "slowerRespawns" === FF ? "hourglass" : "shield-halved"
    }
    const JF = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function GF(FF, LF, yF) {
      return JF.has(LF) ? FF(`${VF}upgrade_${LF}`, {
        level: (0, EF.B)(yF)
      }) : FF("alarm" === LF && yF >= 2 ? `${VF}upgrade_recallAlarm` : `${VF}upgrade_${LF}`)
    }

    function eF(FF) {
      return FF.chest ? null : UF.map((LF => {
        let yF = 0;
        for (const VF of FF.player) {
          var EF;
          if ((null === VF || void 0 === VF ? void 0 : VF.name) === LF) yF += null !== (EF = VF.amount) && void 0 !== EF ? EF : 1
        }
        return yF
      })).join(",")
    }

    function bF(FF) {
      return FF.split(",").map(Number)
    }

    function vF(FF, LF) {
      const yF = null === LF ? void 0 : bF(LF);
      return Object.fromEntries(UF.map(((LF, EF) => {
        var VF;
        const UF = FF[LF],
          ZF = null !== (VF = null === UF || void 0 === UF ? void 0 : UF.amount) && void 0 !== VF ? VF : 0,
          pF = null === UF || void 0 === UF ? void 0 : UF.inventoryAmount;
        return [LF, yF && void 0 !== pF ? Math.max(0, ZF + yF[EF] - pF) : ZF]
      })))
    }

    function QF(FF, LF) {
      const yF = bF(LF);
      return UF.every(((LF, EF) => {
        var VF;
        return (null === (VF = FF[LF]) || void 0 === VF ? void 0 : VF.inventoryAmount) === yF[EF]
      }))
    }
  },
  8013: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF.j,
      i: () => VF,
      m: () => EF.r
    });
    var EF = yF(8022);
    const VF = [!1, !0].flatMap((FF => ["terrain", "liquid", "model", "sky"].map((LF => ({
      strict: FF,
      program: LF
    })))))
  },
  10338: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      h: () => UF
    });
    var EF = yF(36);
    const VF = "shaderPack";
    async function UF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (FF = await EF.f.getItem(VF, LF)) && void 0 !== FF ? FF : null
    }
  },
  38940: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => vF,
      f: () => HF,
      i: () => GF,
      k: () => JF
    });
    var EF = yF(683),
      VF = yF(1533),
      UF = yF(1484),
      ZF = yF(1379),
      pF = yF(2376);
    const uF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function HF(FF) {
      return uF[FF]
    }

    function NF(FF) {
      return (0, pF.b)(FF) ? "outdated" : FF instanceof EF.d ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function rF(FF, LF, yF) {
      return (0, ZF.postJsonWithMetricsCookiesAndJsonResponse)(`${UF.clientSideServerUrls.indexUrl}${LF}`, yF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", LF, FF), {
        outcome: "failed",
        failure: NF(FF)
      })))
    }

    function AF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function CF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function JF(FF) {
      const LF = await rF(FF, "/index/name/random", {});
      return AF(LF) ? LF : "err" in LF ? CF(LF.err) : (FF.setPlayerName(LF.name), {
        outcome: "changed",
        name: LF.name
      })
    }
    async function GF(FF, LF) {
      const yF = await rF(FF, "/index/name/update", {
        name: LF
      });
      return AF(yF) ? yF : "err" in yF ? CF(yF.err) : yF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(LF), {
        outcome: "changed",
        name: LF
      })
    }

    function eF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EF = 1 === LF ? 1 : 10 ** (LF - 1),
        UF = String(EF + Math.floor(yF() * (10 ** LF - EF)));
      return `${FF.slice(0,VF.j-LF)}${UF}`
    }
    const bF = [1, 2, 3, 4];
    async function vF(FF, LF) {
      const yF = await GF(FF, LF);
      if ("taken" !== yF.outcome) return yF;
      for (const EF of bF) {
        const yF = eF(LF, EF),
          VF = await GF(FF, yF);
        if ("taken" !== VF.outcome) return VF
      }
      return {
        outcome: "taken"
      }
    }
  },
  39208: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => UF,
      f: () => ZF
    });
    var EF = yF(39052);
    let VF = null;

    function UF(FF) {
      VF = null === FF ? null : {
        ...FF
      }
    }

    function ZF(FF) {
      return null === VF ? FF : {
        horizontal: Math.min(FF.horizontal, VF.horizontal),
        vertical: Math.min(FF.vertical, VF.vertical)
      }
    }

    function pF(FF) {
      const [LF, yF] = (0, EF.d)(FF);
      return null === VF ? [LF, yF] : [Math.max(FF[0], Math.min(LF, VF.horizontal)), Math.max(FF[1], Math.min(yF, VF.vertical))]
    }
  },
  39205: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      f: () => uF
    });
    var EF = yF(15);
    const VF = 24,
      UF = "farNametags",
      ZF = 1e5;

    function pF() {
      var FF;
      return null === (FF = EF.b.get("showDistantNametags")) || void 0 === FF || FF
    }

    function uF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(UF),
          LF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(LF) && LF >= 0 ? Math.min(LF, ZF) : null
      }()) && void 0 !== FF ? FF : pF() ? 0 : VF
    }
  },
  39215: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      g: () => AF,
      i: () => rF
    });
    var EF = yF(909),
      VF = yF(5924),
      UF = yF(104),
      ZF = yF(742),
      pF = yF(986);
    const uF = new Set;

    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF;
      if (pF.e) return;
      const LF = (0, UF.pageOperatingSystem)();
      if ("android" !== LF && "windows" !== LF) return;
      if ("windows" === LF) {
        if ((0, pF.c)("webgl_default")) return;
        return FF => "qualcomm" === (0, UF.normaliseGpuVendor)((0, ZF.e)(FF).vendor)
      }
      const yF = (0, EF.w)();
      return null !== yF && FF.has(yF) ? FF => (0, EF.u)((0, ZF.e)(FF).vendor, yF) : "compat" === (0, VF.c)() ? function(FF) {
        if (null !== FF && VF.b.has(FF)) return;
        return LF => {
          const {
            vendor: yF,
            architecture: pF
          } = (0, ZF.e)(LF);
          return null !== FF ? function(FF, LF) {
            return (0, EF.u)(FF, LF) || (0, EF.k)(FF, "") === LF
          }(yF, FF) : !NF.has((0, UF.normaliseGpuVendor)(yF)) && !VF.b.has((0, EF.k)(yF, pF))
        }
      }(yF) : void 0
    }
    const NF = new Set(["arm", "powervr"]);

    function rF(FF, LF) {
      return "override" === FF ? () => !0 : LF()
    }
    async function AF() {
      try {
        const FF = HF(),
          LF = navigator.gpu;
        if (void 0 === FF || void 0 === LF) return !1;
        const yF = await (0, ZF.n)(LF, {
          seed: !1,
          compatibility: FF
        });
        return "string" !== typeof yF && yF.compatibility && !(0, ZF.i)(yF.adapter)
      } catch (FF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", FF), !1
      }
    }
  },
  9684: (FF, LF, yF) => {
    function EF(FF) {
      let LF = UF[FF];
      const yF = FF.split(" ");
      if (yF.splice(yF.length - 2, 2), yF.length > 0) {
        const FF = yF.join(" "),
          EF = VF[FF];
        EF && (LF = EF)
      }
      return LF
    }
    yF.d(LF, {
      e: () => UF,
      f: () => EF
    });
    const VF = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      UF = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9862: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      f: () => ZF
    });
    const EF = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function VF(FF) {
      let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const LF = FF < 0 ? "-" : "",
            yF = Math.abs(FF);
          return yF >= 10 ? `${LF}${yF.toFixed(1).replace(/\.0$/,"")}` : `${LF}${yF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LF = BigInt(Math.floor(FF))
      } else LF = FF;
      const VF = LF < 0n ? -LF : LF,
        UF = LF < 0n ? "-" : "",
        ZF = VF.toString();
      if (ZF.length <= yF) return `${UF}${ZF}`;
      const pF = 3 * Math.floor((ZF.length - 1) / 3);
      if (pF < 3) return `${UF}${ZF}`;
      if (pF > 3 * EF.length) {
        const FF = ZF[0],
          LF = ZF.slice(1, 3).replace(/0+$/, "");
        return `${UF}${LF?`${FF}.${LF}`:FF}e${ZF.length-1}`
      }
      const {
        threshold: uF,
        suffix: HF
      } = EF[EF.length - pF / 3], NF = VF / uF, rF = Number(1000n * (VF % uF) / uF), AF = Number(NF) + rF / 1e3;
      let CF;
      return CF = AF >= 100 ? Math.floor(AF).toString() : AF >= 10 ? AF.toFixed(1).replace(/\.0$/, "") : AF.toFixed(2).replace(/\.?0+$/, ""), `${UF}${CF}${HF}`
    }
    const UF = EF.map((FF => {
      let {
        threshold: LF,
        suffix: yF
      } = FF;
      return {
        threshold: Number(LF),
        suffix: yF
      }
    })).filter((FF => {
      let {
        threshold: LF
      } = FF;
      return Number.isFinite(LF)
    }));

    function ZF(FF) {
      const LF = Math.abs(FF),
        yF = FF < 0 ? "-" : "";
      for (const {
          threshold: EF,
          suffix: VF
        }
        of UF)
        if (LF >= EF) {
          const FF = LF / EF;
          if (FF >= 1e3) return `${yF}${LF.toExponential(2).replace("e+","e")}`;
          let UF;
          return UF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${yF}${UF}${VF}`
        } return `${yF}${LF}`
    }
  },
  39052: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(870);

    function VF(FF) {
      return [Math.max(EF.g.maxChunkHorizAddDistance, FF[0]), Math.max(EF.g.maxChunkVertAddDistance, FF[1])]
    }
  },
  9670: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      f: () => bF,
      j: () => JF,
      m: () => rF,
      q: () => AF
    });
    var EF = yF(9676),
      VF = yF(9686),
      UF = yF(9684),
      ZF = yF(144);
    const pF = new Set(["Air", "Unloaded", "temp"]),
      uF = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      HF = new Set(EF.e);

    function NF(FF) {
      var LF;
      return !pF.has(FF) && !uF.test(FF) && (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.name) === FF
    }

    function rF(FF) {
      return HF.has(FF)
    }

    function AF(FF) {
      return NF(FF) || rF(FF)
    }
    const CF = ["SuperGem", "MemberCore"];

    function JF(FF) {
      return CF.includes(FF)
    }
    let GF = null;

    function eF() {
      return GF ??= Object.keys(VF.g).filter(NF).sort(((FF, LF) => Number(void 0 === VF.g[FF].type) - Number(void 0 === VF.g[LF].type))), GF
    }

    function bF(FF) {
      var LF, yF;
      return ("GrayscaleArmour" === (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.type) || Object.hasOwn(UF.e, FF)) && null !== (yF = (0, UF.f)(FF)) && void 0 !== yF ? yF : null
    }
  },
  39278: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      h: () => ZF,
      l: () => HF,
      n: () => uF
    });
    var EF = yF(439);
    const VF = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      UF = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function ZF(FF) {
      var LF;
      return null !== (LF = UF[FF]) && void 0 !== LF ? LF : {
        translationKey: ""
      }
    }
    const pF = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function uF(FF) {
      return VF.includes(FF)
    }

    function HF(FF) {
      var LF;
      return !0 === (null === FF || void 0 === FF || null === (LF = FF.customAttributes) || void 0 === LF ? void 0 : LF.cannotEnchant)
    }

    function NF(FF) {
      const LF = Math.sin(FF / 80),
        yF = FF => {
          if (FF <= 0) return 0;
          if (FF > 1) return 1;
          let LF = 0;
          const yF = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let EF = 0; EF < yF.length; EF++) {
            LF += (EF % 2 === 0 ? 1 : -1) * yF[EF] * Math.pow(FF, 2 + EF) / (2 + EF)
          }
          return 72 * LF
        },
        EF = .3 - .78 * LF,
        VF = .5 - .78 * LF,
        UF = .6 - .7 * LF,
        ZF = .8 - .6 * LF;
      let pF = yF(EF),
        uF = yF(VF) - pF,
        HF = yF(UF) - uF - pF,
        NF = yF(ZF) - HF - uF - pF;
      EF < .041 && (uF /= 1 - pF, HF /= 1 - pF, NF /= 1 - pF, pF = 0), VF < .041 && (pF /= 1 - uF, HF /= 1 - uF, NF /= 1 - uF, uF = 0), UF < .041 && (pF /= 1 - HF, uF /= 1 - HF, NF /= 1 - HF, HF = 0), ZF < .041 && (pF /= 1 - NF, uF /= 1 - NF, HF /= 1 - NF, NF = 0);
      return {
        commonProb: pF,
        uncommonProb: uF,
        rareProb: HF,
        epicProb: NF,
        legendaryProb: 1 - (NF + HF + uF + pF)
      }
    }

    function rF(FF, LF) {
      const {
        min: yF,
        max: VF
      } = pF[FF][LF], UF = EF.b.sampleUniformIntDistribution(yF, VF, "includeMax");
      return {
        ...NF(UF),
        level: UF
      }
    }
  },
  9676: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      VF = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9810: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => UF
    });
    var EF = yF(9733);
    const VF = "Air",
      UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  },
  39061: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF,
      h: () => VF,
      i: () => pF,
      k: () => UF,
      l: () => ZF
    });
    const EF = 4194304,
      VF = 16777216,
      UF = 25,
      ZF = 4096,
      pF = 8192
  },
  39056: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => uF,
      g: () => VF,
      h: () => pF,
      l: () => ZF,
      o: () => NF,
      s: () => HF,
      v: () => rF
    });
    var EF = yF(39061);
    const VF = "/v1/part",
      UF = "/v1/finish",
      ZF = "/v1/release",
      pF = "/v1/relay",
      uF = EF.e,
      HF = 6e4,
      NF = 15e3;

    function rF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  39429: () => {},
  8022: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => AF,
      e: () => pF,
      f: () => ZF,
      j: () => EF,
      m: () => GF,
      o: () => rF,
      r: () => VF,
      u: () => UF,
      v: () => HF,
      x: () => NF
    });
    const EF = 5;

    function VF(FF) {
      return FF === EF
    }

    function UF(FF) {
      return [...FF.features]
    }
    const ZF = 262144,
      pF = 256,
      uF = 256;

    function HF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return "The pack has no files.";
      const LF = [];
      for (const [yF, EF] of Object.entries(FF)) {
        if ("string" !== typeof EF) return `${yF} isn't text.`;
        LF.push({
          path: yF,
          source: EF
        })
      }
      return LF.sort(((FF, LF) => rF(FF.path, LF.path))),
        function(FF) {
          if (0 === FF.length) return "The pack has no .wgsl files.";
          if (FF.length > pF) return `The pack has more than ${pF} .wgsl files.`;
          const LF = new Set;
          for (const {
              path: yF
            }
            of FF) {
            const FF = CF(yF);
            if (null !== FF) return FF;
            if (LF.has(yF)) return `The pack has two files at ${yF}.`;
            LF.add(yF)
          }
          return AF(FF) > ZF ? `The pack's .wgsl files are over ${ZF/1024} KB in total.` : null
        }(LF) ?? LF
    }

    function NF(FF) {
      const LF = {};
      for (const yF of FF) LF[yF.path] = yF.source;
      return LF
    }

    function rF(FF, LF) {
      return FF < LF ? -1 : FF > LF ? 1 : 0
    }

    function AF(FF) {
      const LF = new TextEncoder;
      let yF = 0;
      for (const {
          source: EF
        }
        of FF) yF += LF.encode(EF).byteLength;
      return yF
    }

    function CF(FF) {
      if (!FF.toLowerCase().endsWith(".wgsl")) return `${FF} isn't a .wgsl file.`;
      if (FF.length > uF) return `A file path is over ${uF} characters.`;
      if (FF.includes("\\") || /[\u0000-\u001f]/.test(FF)) return `${FF} isn't a valid file path.`;
      return FF.split("/").some((FF => "" === FF || "." === FF || ".." === FF)) ? `${FF} isn't a valid file path.` : null
    }
    const JF = /^(.*)\[rot\[([1-4])$/;

    function GF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EF = new Map;
      LF.forEach(((FF, LF) => {
        let {
          numAnimStates: yF,
          animStartIdx: VF
        } = FF;
        for (let UF = 1; UF < yF; UF++) EF.set(VF + UF - 1, LF)
      }));
      const VF = Object.entries(FF),
        UF = new Map;
      for (const [GF, eF] of VF) {
        const FF = JF.exec(GF);
        "1" === FF?.[2] && UF.set(FF[1], eF + 1)
      }
      const ZF = FF => {
          const LF = JF.exec(FF);
          return LF && UF.has(LF[1]) ? {
            root: LF[1],
            rotation: Number(LF[2]) - 1
          } : null
        },
        pF = new Set(VF.map((FF => {
          let [LF] = FF;
          return ZF(LF)?.root ?? LF
        }))),
        uF = (FF, yF) => {
          const EF = FF.replace(/_?0$/, "");
          return (LF[yF]?.numAnimStates ?? 0) > 1 && !pF.has(EF) ? EF : FF
        },
        HF = new Map;
      for (const [JF, GF] of VF) HF.set(GF, uF(ZF(JF)?.root ?? JF, GF));
      const NF = VF.reduce(((FF, LF) => {
          let [, yF] = LF;
          return Math.max(FF, yF + 1)
        }), 0),
        rF = Array.from({
          length: NF
        }, ((FF, LF) => ({
          id: LF + 1,
          rotation: 0
        }))),
        AF = new Map,
        CF = new Map;
      for (const [JF, GF] of VF) {
        const FF = ZF(JF),
          LF = EF.get(GF);
        if (void 0 !== LF) {
          const yF = HF.get(LF);
          CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "frame"
          }), FF && !CF.has(FF.root) && CF.set(FF.root, {
            name: FF.root,
            texture: yF,
            kind: "frame"
          });
          continue
        }
        const yF = HF.get(GF),
          VF = FF?.root ?? JF;
        if (yF !== VF && CF.set(VF, {
            name: VF,
            texture: yF,
            kind: "frame"
          }), FF) {
          const LF = UF.get(FF.root);
          rF[GF] = {
            id: LF,
            rotation: FF.rotation
          }, AF.set(yF, LF), CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "rotation"
          })
        } else AF.set(yF, GF + 1)
      }
      for (const JF of AF.keys()) CF.delete(JF);
      for (const [JF, GF] of yF) {
        const FF = AF.get(GF);
        void 0 === FF || AF.has(JF) || (AF.set(JF, FF), CF.delete(JF))
      }
      return {
        named: [...AF].sort(((FF, LF) => {
          let [yF] = FF, [EF] = LF;
          return yF < EF ? -1 : yF > EF ? 1 : 0
        })).map((FF => {
          let [LF, yF] = FF;
          return {
            name: LF,
            id: yF
          }
        })),
        aliases: [...CF.values()],
        layers: rF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);